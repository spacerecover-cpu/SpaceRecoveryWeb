// @ts-nocheck -- imperative three.js scene graph; untyped refs carry the render-loop state
import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { HDD_PARTS, INTERIOR_PART_IDS } from './hddPartsData';

const clamp01 = (v) => Math.min(1, Math.max(0, v));

/* ---------------------------------------------------------------------------
 * Model layout constants (drive is ~1.04 x 1.46 units, floor of chassis at y=0)
 * ------------------------------------------------------------------------- */
const SPINDLE = { x: -0.07, z: -0.16 }; // platter/motor axis
const PIVOT = { x: 0.28, z: 0.3 }; // actuator pivot axis
const WALL_H = 0.21;
const PLATTER_R = 0.4;
const PLATTER_YS = [0.07, 0.115, 0.16];

// Vertical travel of each exploded unit at explode = 1
const EXPLODE_Y = { cover: 0.9, platters: 0.5, spindle: 0.26, actuator: 0.18, flex: 0.28, chassis: 0, pcb: -0.36 };

function roundedRectShape(w, d, r) {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -d / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + d - r);
  s.quadraticCurveTo(x + w, y + d, x + w - r, y + d);
  s.lineTo(x + r, y + d);
  s.quadraticCurveTo(x, y + d, x, y + d - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

function sectorShape(rIn, rOut, halfAngle) {
  const s = new THREE.Shape();
  s.absarc(0, 0, rOut, -halfAngle, halfAngle, false);
  s.absarc(0, 0, rIn, halfAngle, -halfAngle, true);
  return s;
}

// Flat rounded-rect slab extruded along +y (used for chassis walls, cover, PCB)
function extrudeFlat(shape, depth, bevel = 0) {
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: bevel > 0,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 2,
    curveSegments: 16,
  });
  geo.rotateX(-Math.PI / 2);
  return geo;
}

// Thin vertical ribbon following a curve in plan view (the head-stack flex
// cable). A fixed vertical width axis avoids Frenet-frame twisting.
function ribbonGeometry(points, width, segments = 64) {
  const curve = new THREE.CatmullRomCurve3(points);
  const pos = [];
  const idx = [];
  const half = width / 2;
  for (let i = 0; i <= segments; i++) {
    const p = curve.getPointAt(i / segments);
    pos.push(p.x, p.y + half, p.z);
    pos.push(p.x, p.y - half, p.z);
  }
  for (let i = 0; i < segments; i++) {
    const a = i * 2;
    idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

function makePlatterTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 512;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(256, 256, 40, 256, 256, 256);
  grd.addColorStop(0, '#e4e9f0');
  grd.addColorStop(0.45, '#f2f5fa');
  grd.addColorStop(0.78, '#e6ebf2');
  grd.addColorStop(1, '#d4dbe4');
  g.fillStyle = grd;
  g.fillRect(0, 0, 512, 512);
  g.strokeStyle = 'rgba(70, 90, 120, 0.16)';
  for (let r = 80; r < 250; r += 7) {
    g.lineWidth = r % 21 === 3 ? 1.6 : 0.7;
    g.beginPath();
    g.arc(256, 256, r, 0, Math.PI * 2);
    g.stroke();
  }
  g.fillStyle = '#8b94a3';
  g.beginPath();
  g.arc(256, 256, 74, 0, Math.PI * 2);
  g.fill();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function makeGlowTexture() {
  const S = 512;
  const c = document.createElement('canvas');
  c.width = c.height = S;
  const g = c.getContext('2d');
  const cx = S / 2;
  const grd = g.createRadialGradient(cx, cx, 0, cx, cx, cx);
  grd.addColorStop(0, 'rgba(56, 189, 248, 0.28)');
  grd.addColorStop(0.4, 'rgba(37, 99, 235, 0.12)');
  grd.addColorStop(1, 'rgba(0, 0, 0, 0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, S, S);
  for (let ring = 1; ring <= 5; ring++) {
    const r = ring * 46;
    const n = ring * 24;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      g.fillStyle = `rgba(96, 165, 250, ${0.5 - ring * 0.08})`;
      g.beginPath();
      g.arc(cx + Math.cos(a) * r, cx + Math.sin(a) * r, 1.7, 0, Math.PI * 2);
      g.fill();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/* ---------------------------------------------------------------------------
 * Procedural hard-drive model. Returns everything the render loop needs.
 * ------------------------------------------------------------------------- */
function buildModel(scene) {
  const units = []; // groups translated vertically on explode
  const extras = []; // meshes with additional per-child explode offsets
  const anchors = {}; // partId -> Object3D marker anchor
  const partMeshes = {}; // partId -> mesh[]
  const pickMeshes = [];

  const root = new THREE.Group();
  scene.add(root);

  const unit = (explodeY) => {
    const g = new THREE.Group();
    root.add(g);
    units.push({ group: g, explodeY });
    return g;
  };

  const tag = (mesh, partId) => {
    mesh.castShadow = true;
    mesh.userData.partId = partId;
    (partMeshes[partId] ||= []).push(mesh);
    pickMeshes.push(mesh);
    return mesh;
  };

  const anchorAt = (partId, parent, x, y, z) => {
    const o = new THREE.Object3D();
    o.position.set(x, y, z);
    parent.add(o);
    anchors[partId] = o;
  };

  const mat = (color, opts = {}) =>
    new THREE.MeshStandardMaterial({ color, metalness: 0.85, roughness: 0.4, ...opts });

  /* ------------------------------- chassis ------------------------------- */
  const chassisG = unit(EXPLODE_Y.chassis);
  const chassisMat = mat(0x2e343d, { metalness: 0.55, roughness: 0.6 });
  const wallShape = roundedRectShape(1.04, 1.46, 0.07);
  wallShape.holes.push(roundedRectShape(0.95, 1.37, 0.055));
  const walls = new THREE.Mesh(extrudeFlat(wallShape, WALL_H, 0.012), chassisMat);
  chassisG.add(tag(walls, 'chassis'));
  const floor = new THREE.Mesh(new THREE.BoxGeometry(0.94, 0.028, 1.36), chassisMat);
  floor.position.set(0, 0.034, 0);
  chassisG.add(tag(floor, 'chassis'));
  anchorAt('chassis', chassisG, -0.5, 0.1, 0.42);

  /* ----------------------------- spindle motor --------------------------- */
  const spindleG = unit(EXPLODE_Y.spindle);
  const hubMat = mat(0x9aa2ae, { metalness: 0.95, roughness: 0.28 });
  const flange = new THREE.Mesh(new THREE.CylinderGeometry(0.155, 0.155, 0.018, 48), mat(0x555c66, { roughness: 0.45 }));
  flange.position.set(SPINDLE.x, 0.057, SPINDLE.z);
  spindleG.add(tag(flange, 'spindle'));
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.115, 0.142, 48), hubMat);
  hub.position.set(SPINDLE.x, 0.119, SPINDLE.z);
  spindleG.add(tag(hub, 'spindle'));
  anchorAt('spindle', spindleG, SPINDLE.x + 0.14, 0.12, SPINDLE.z);

  /* ------------------------------- platters ------------------------------ */
  const plattersG = unit(EXPLODE_Y.platters);
  const spinG = new THREE.Group();
  spinG.position.set(SPINDLE.x, 0, SPINDLE.z);
  plattersG.add(spinG);
  const platterTex = makePlatterTexture();
  const platterFace = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: platterTex,
    metalness: 1,
    roughness: 0.04,
    envMapIntensity: 2,
  });
  const platterSide = mat(0xcfd6df, { roughness: 0.22, envMapIntensity: 1.4 });
  const platterGeo = new THREE.CylinderGeometry(PLATTER_R, PLATTER_R, 0.011, 96);
  const platterExtra = [0, 0.1, 0.2]; // bottom -> top additional spread
  PLATTER_YS.forEach((y, i) => {
    const p = new THREE.Mesh(platterGeo, [platterSide, platterFace, platterFace]);
    p.position.set(0, y, 0);
    p.userData.baseY = y;
    p.userData.extraY = platterExtra[i];
    spinG.add(tag(p, 'platters'));
    extras.push(p);
  });
  const spacerGeo = new THREE.CylinderGeometry(0.135, 0.135, 0.03, 32);
  [
    { y: 0.0925, extra: 0.05 },
    { y: 0.1375, extra: 0.15 },
  ].forEach(({ y, extra }) => {
    const sp = new THREE.Mesh(spacerGeo, hubMat);
    sp.position.set(0, y, 0);
    sp.userData.baseY = y;
    sp.userData.extraY = extra;
    spinG.add(tag(sp, 'platters'));
    extras.push(sp);
  });
  const clampG = new THREE.Group();
  clampG.position.set(0, 0.196, 0);
  clampG.userData.baseY = 0.196;
  clampG.userData.extraY = 0.3;
  spinG.add(clampG);
  extras.push(clampG);
  const clamp = new THREE.Mesh(new THREE.CylinderGeometry(0.148, 0.148, 0.012, 48), mat(0xb7bfca, { roughness: 0.3 }));
  clampG.add(tag(clamp, 'platters'));
  const screwMat = mat(0x4c525b, { roughness: 0.35 });
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const s = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.013, 0.012, 16), screwMat);
    s.position.set(Math.cos(a) * 0.085, 0.01, Math.sin(a) * 0.085);
    clampG.add(tag(s, 'platters'));
  }
  anchorAt('platters', plattersG, SPINDLE.x - PLATTER_R + 0.02, 0.17, SPINDLE.z + 0.2);

  /* --------------------------- actuator assembly ------------------------- */
  const actuatorG = unit(EXPLODE_Y.actuator);
  const dir = new THREE.Vector2(SPINDLE.x - PIVOT.x, SPINDLE.z - PIVOT.z).normalize();
  const restAngle = Math.atan2(dir.y, -dir.x); // local -X of the arm points at the spindle
  const pivotG = new THREE.Group();
  pivotG.position.set(PIVOT.x, 0, PIVOT.z);
  pivotG.rotation.y = restAngle;
  actuatorG.add(pivotG);

  const armMat = mat(0xbfc7d2, { metalness: 0.9, roughness: 0.3, envMapIntensity: 1.15 });
  const armShape = new THREE.Shape();
  armShape.moveTo(0.07, 0.055);
  armShape.lineTo(-0.2, 0.03);
  armShape.lineTo(-0.4, 0.013);
  armShape.lineTo(-0.42, 0.006);
  armShape.lineTo(-0.42, -0.006);
  armShape.lineTo(-0.4, -0.013);
  armShape.lineTo(-0.2, -0.03);
  armShape.lineTo(0.07, -0.055);
  armShape.absarc(0, 0, 0.089, -0.66, 0.66, false);
  const armHole = new THREE.Path();
  armHole.moveTo(-0.1, 0.018);
  armHole.lineTo(-0.26, 0.007);
  armHole.lineTo(-0.26, -0.007);
  armHole.lineTo(-0.1, -0.018);
  armHole.closePath();
  armShape.holes.push(armHole);
  const armGeo = extrudeFlat(armShape, 0.011);
  const ARM_LEVELS = [0.048, 0.0925, 0.137, 0.1815];
  ARM_LEVELS.forEach((y) => {
    const a = new THREE.Mesh(armGeo, armMat);
    a.position.y = y - 0.0055;
    pivotG.add(tag(a, 'arm'));
  });
  const boss = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.088, 0.15, 32), mat(0x6a727d, { roughness: 0.4 }));
  boss.position.y = 0.117;
  pivotG.add(tag(boss, 'arm'));
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.16, 24), screwMat);
  shaft.position.y = 0.12;
  pivotG.add(tag(shaft, 'arm'));

  // suspensions + sliders (read/write heads)
  const suspMat = mat(0xd8dee6, { metalness: 0.7, roughness: 0.4 });
  const goldMat = mat(0xd4b153, { metalness: 1, roughness: 0.32 });
  const suspGeo = new THREE.BoxGeometry(0.1, 0.0025, 0.02);
  const sliderGeo = new THREE.BoxGeometry(0.018, 0.009, 0.014);
  ARM_LEVELS.forEach((y, i) => {
    const sides = i === 0 ? [1] : i === ARM_LEVELS.length - 1 ? [-1] : [1, -1];
    sides.forEach((s) => {
      const susp = new THREE.Mesh(suspGeo, suspMat);
      susp.position.set(-0.465, y + s * 0.007, 0);
      pivotG.add(tag(susp, 'heads'));
      const slider = new THREE.Mesh(sliderGeo, goldMat);
      slider.position.set(-0.5, y + s * 0.012, 0);
      pivotG.add(tag(slider, 'heads'));
    });
  });

  // voice-coil motor: copper coil (rotates with arm) between fixed magnet plates.
  // Sector geometry opens along local +X, which in pivot space points away from the arm.
  const coil = new THREE.Mesh(extrudeFlat(sectorShape(0.095, 0.165, 0.5), 0.018), mat(0xb06a2e, { metalness: 0.8, roughness: 0.42 }));
  coil.position.y = 0.096;
  pivotG.add(tag(coil, 'vcm'));
  const magnetMat = mat(0x171a20, { metalness: 0.7, roughness: 0.46 });
  const magnetGeo = extrudeFlat(sectorShape(0.1, 0.185, 0.66), 0.014);
  [0.072, 0.124].forEach((y) => {
    const m = new THREE.Mesh(magnetGeo, magnetMat);
    m.position.set(PIVOT.x, y, PIVOT.z);
    m.rotation.y = restAngle;
    actuatorG.add(tag(m, 'vcm'));
  });

  // arm/head anchors live on the rotating pivot so markers track the park swing
  anchorAt('arm', pivotG, -0.24, 0.16, 0);
  anchorAt('heads', pivotG, -0.48, 0.14, 0);
  anchorAt('vcm', actuatorG, PIVOT.x - dir.x * 0.15, 0.15, PIVOT.z - dir.y * 0.15);

  /* ------------------------------ flex cable ----------------------------- */
  const flexG = unit(EXPLODE_Y.flex);
  const flexGeo = ribbonGeometry(
    [
      new THREE.Vector3(0.3, 0.1, 0.42),
      new THREE.Vector3(0.42, 0.085, 0.3),
      new THREE.Vector3(0.46, 0.07, 0.14),
      new THREE.Vector3(0.42, 0.06, 0.04),
    ],
    0.09
  );
  const flex = new THREE.Mesh(
    flexGeo,
    mat(0xc9772b, { metalness: 0.35, roughness: 0.5, side: THREE.DoubleSide, emissive: 0x2a1503, emissiveIntensity: 0.25 })
  );
  flexG.add(tag(flex, 'flex'));
  anchorAt('flex', flexG, 0.46, 0.1, 0.2);

  /* ------------------------------- top cover ----------------------------- */
  const coverG = unit(EXPLODE_Y.cover);
  const coverMat = mat(0xc3cad4, { metalness: 0.9, roughness: 0.32 });
  const cover = new THREE.Mesh(extrudeFlat(roundedRectShape(1.04, 1.46, 0.07), 0.026, 0.01), coverMat);
  cover.position.y = WALL_H;
  coverG.add(tag(cover, 'cover'));
  const emboss = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.27, 0.012, 64), coverMat);
  emboss.position.set(SPINDLE.x, WALL_H + 0.036, SPINDLE.z);
  coverG.add(tag(emboss, 'cover'));
  const embossCap = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.01, 32), mat(0xaeb6c2, { roughness: 0.3 }));
  embossCap.position.set(SPINDLE.x, WALL_H + 0.044, SPINDLE.z);
  coverG.add(tag(embossCap, 'cover'));
  const label = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.004, 0.42), mat(0xf4f7fb, { metalness: 0, roughness: 0.9 }));
  label.position.set(0.05, WALL_H + 0.032, 0.38);
  coverG.add(tag(label, 'cover'));
  [[-0.46, -0.63], [0.46, -0.63], [-0.46, 0], [0.46, 0], [-0.46, 0.63], [0.46, 0.63]].forEach(([x, z]) => {
    const s = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.008, 16), screwMat);
    s.position.set(x, WALL_H + 0.03, z);
    coverG.add(tag(s, 'cover'));
  });
  anchorAt('cover', coverG, -0.44, WALL_H + 0.03, -0.44);

  /* ----------------------------- PCB + connectors ------------------------ */
  const pcbG = unit(EXPLODE_Y.pcb);
  const board = new THREE.Mesh(extrudeFlat(roundedRectShape(0.98, 1.34, 0.05), 0.02), mat(0x0d3d22, { metalness: 0.08, roughness: 0.68 }));
  board.position.y = -0.045;
  pcbG.add(tag(board, 'pcb'));
  // components sit on the upper face (they face the chassis in a real drive)
  const chipMat = mat(0x0b0f14, { metalness: 0.4, roughness: 0.5 });
  const chips = [
    [0.2, 0.014, 0.2, 0, -0.018, 0.02],
    [0.14, 0.012, 0.09, -0.24, -0.019, 0.14],
    [0.13, 0.012, 0.13, 0.14, -0.019, -0.28],
    [0.09, 0.012, 0.09, -0.2, -0.019, -0.38],
  ];
  chips.forEach(([w, h, d, x, y, z]) => {
    const chip = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), chipMat);
    chip.position.set(x, y, z);
    pcbG.add(tag(chip, 'pcb'));
  });
  const led = new THREE.Mesh(
    new THREE.BoxGeometry(0.022, 0.01, 0.022),
    mat(0x0e7490, { emissive: 0x22d3ee, emissiveIntensity: 1.6, metalness: 0.1, roughness: 0.4 })
  );
  led.position.set(0.3, -0.02, 0.24);
  pcbG.add(tag(led, 'pcb'));
  [[-0.44, -0.6], [0.44, -0.6], [-0.44, 0.52], [0.44, 0.52]].forEach(([x, z]) => {
    const s = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.01, 16), screwMat);
    s.position.set(x, -0.028, z);
    pcbG.add(tag(s, 'pcb'));
  });
  anchorAt('pcb', pcbG, -0.36, -0.05, -0.34);

  const connMat = mat(0x15181d, { metalness: 0.3, roughness: 0.55 });
  const sataBody = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.055, 0.09), connMat);
  sataBody.position.set(-0.13, -0.0625, 0.625);
  pcbG.add(tag(sataBody, 'sata'));
  const powerBody = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.055, 0.09), connMat);
  powerBody.position.set(0.13, -0.0625, 0.625);
  pcbG.add(tag(powerBody, 'sata'));
  const sataPins = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.02, 0.014), goldMat);
  sataPins.position.set(-0.13, -0.062, 0.665);
  pcbG.add(tag(sataPins, 'sata'));
  const powerPins = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.02, 0.014), goldMat);
  powerPins.position.set(0.13, -0.062, 0.665);
  pcbG.add(tag(powerPins, 'sata'));
  anchorAt('sata', pcbG, 0.02, -0.08, 0.68);

  /* ----------------------------- ground effects -------------------------- */
  const shadowPlane = new THREE.Mesh(new THREE.PlaneGeometry(7, 7), new THREE.ShadowMaterial({ opacity: 0.32 }));
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.y = -0.5;
  shadowPlane.receiveShadow = true;
  scene.add(shadowPlane);

  const glow = new THREE.Mesh(
    new THREE.CircleGeometry(1.4, 64),
    new THREE.MeshBasicMaterial({ map: makeGlowTexture(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })
  );
  glow.rotation.x = -Math.PI / 2;
  glow.position.y = -0.495;
  scene.add(glow);

  // store base emissive so highlight glow can blend back and forth
  pickMeshes.forEach((m) => {
    const mats = Array.isArray(m.material) ? m.material : [m.material];
    m.userData.baseEmissive = mats.map((mm) => (mm.emissive ? mm.emissive.clone() : new THREE.Color(0)));
    m.userData.baseEmissiveI = mats.map((mm) => mm.emissiveIntensity ?? 0);
  });

  return { root, units, extras, anchors, partMeshes, pickMeshes, spinG, pivotG, restAngle, led };
}

/* ---------------------------------------------------------------------------
 * React component
 * ------------------------------------------------------------------------- */
export default function HDDExploded3D({ explode, activeId, onSelect, autoRotate, resetKey, isRTL, onFail }) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const dotRefs = useRef({});
  const cardRef = useRef(null);
  const apiRef = useRef(null);
  const propsRef = useRef({});
  propsRef.current = { explode, activeId, autoRotate, onSelect, onFail };

  const [hoverId, setHoverId] = useState(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    } catch {
      propsRef.current.onFail?.();
      return undefined;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;

    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 30);
    camera.position.set(-2.1, 1.7, 2.75);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    pmrem.dispose();

    scene.add(new THREE.HemisphereLight(0x8fb7ff, 0x0a0f1a, 0.4));
    const key = new THREE.DirectionalLight(0xffffff, 1.9);
    key.position.set(2.4, 3.4, 1.8);
    key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048);
    key.shadow.camera.left = key.shadow.camera.bottom = -1.9;
    key.shadow.camera.right = key.shadow.camera.top = 1.9;
    key.shadow.camera.near = 0.5;
    key.shadow.camera.far = 10;
    key.shadow.bias = -0.0004;
    scene.add(key);

    const model = buildModel(scene);

    const controls = new OrbitControls(camera, canvas);
    controls.target.set(0, 0.3, 0);
    controls.enablePan = false;
    controls.enableZoom = false;
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.rotateSpeed = 0.85;
    controls.minPolarAngle = 0.35;
    controls.maxPolarAngle = 1.5;
    controls.autoRotateSpeed = 1.1;
    controls.update();
    controls.saveState();

    let interacting = false;
    let resumeTimer = 0;
    controls.addEventListener('start', () => {
      interacting = true;
      window.clearTimeout(resumeTimer);
      canvas.style.cursor = 'grabbing';
    });
    controls.addEventListener('end', () => {
      canvas.style.cursor = 'grab';
      resumeTimer = window.setTimeout(() => {
        interacting = false;
      }, 3500);
    });

    // part runtime state (highlight glow)
    const partsRt = HDD_PARTS.map((def) => ({
      id: def.id,
      accent: new THREE.Color(def.accent),
      meshes: model.partMeshes[def.id] || [],
      glow: 0,
    }));
    const applyGlow = (p) => {
      p.meshes.forEach((m) => {
        const mats = Array.isArray(m.material) ? m.material : [m.material];
        mats.forEach((mm, i) => {
          if (!mm.emissive) return;
          mm.emissive.copy(m.userData.baseEmissive[i]).lerp(p.accent, p.glow);
          mm.emissiveIntensity = m.userData.baseEmissiveI[i] + (0.85 - m.userData.baseEmissiveI[i]) * p.glow;
        });
      });
    };

    // pointer handling: hover raycast + click-vs-drag detection
    const raycaster = new THREE.Raycaster();
    const ndc = new THREE.Vector2();
    let pointerDirty = false;
    let pointerInside = false;
    let downInfo = null;
    let hoverCur = null;

    const updatePointer = (e) => {
      const r = canvas.getBoundingClientRect();
      ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    };
    const raycastPart = () => {
      raycaster.setFromCamera(ndc, camera);
      const hit = raycaster.intersectObjects(model.pickMeshes, false)[0];
      return hit ? hit.object.userData.partId : null;
    };
    const onMove = (e) => {
      updatePointer(e);
      pointerDirty = true;
      pointerInside = true;
    };
    const onLeave = () => {
      pointerInside = false;
      if (hoverCur) {
        hoverCur = null;
        setHoverId(null);
        canvas.style.cursor = 'grab';
      }
    };
    const onDown = (e) => {
      downInfo = { x: e.clientX, y: e.clientY, t: performance.now() };
    };
    const onUp = (e) => {
      if (!downInfo) return;
      const dx = e.clientX - downInfo.x;
      const dy = e.clientY - downInfo.y;
      const isClick = dx * dx + dy * dy < 49 && performance.now() - downInfo.t < 500;
      downInfo = null;
      if (!isClick) return;
      updatePointer(e);
      propsRef.current.onSelect?.(raycastPart());
    };
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerleave', onLeave);
    canvas.addEventListener('pointerdown', onDown);
    canvas.addEventListener('pointerup', onUp);

    const onLost = (e) => {
      e.preventDefault();
      stop();
      propsRef.current.onFail?.();
    };
    canvas.addEventListener('webglcontextlost', onLost);

    // sizing
    let W = 0;
    let H = 0;
    const resize = () => {
      W = wrap.clientWidth;
      H = wrap.clientHeight;
      if (!W || !H) return;
      camera.aspect = W / H;
      camera.updateProjectionMatrix();
      renderer.setSize(W, H, false);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    resize();

    // explode + marker projection
    let explodeCur = clamp01(propsRef.current.explode ?? 0);
    const tmpV = new THREE.Vector3();
    const applyExplode = (e) => {
      model.units.forEach((u) => {
        u.group.position.y = u.explodeY * e;
      });
      model.extras.forEach((c) => {
        c.position.y = c.userData.baseY + c.userData.extraY * e;
      });
    };
    applyExplode(explodeCur);

    const occRay = new THREE.Raycaster();
    const tmpDir = new THREE.Vector3();
    const updateMarkers = () => {
      const { activeId: act } = propsRef.current;
      let cardX = null;
      let cardY = null;
      let cardOp = 0;
      HDD_PARTS.forEach((def) => {
        const el = dotRefs.current[def.id];
        const anchor = model.anchors[def.id];
        if (!el || !anchor) return;
        anchor.getWorldPosition(tmpV);
        // dim markers whose anchor is hidden behind other parts
        const anchorDist = camera.position.distanceTo(tmpV);
        occRay.set(camera.position, tmpDir.copy(tmpV).sub(camera.position).normalize());
        const occHit = occRay.intersectObjects(model.pickMeshes, false)[0];
        const occluded = occHit && occHit.distance < anchorDist - 0.03 && occHit.object.userData.partId !== def.id;
        tmpV.project(camera);
        const x = (tmpV.x * 0.5 + 0.5) * W;
        const y = (-tmpV.y * 0.5 + 0.5) * H;
        let fade = INTERIOR_PART_IDS.has(def.id) ? clamp01(explodeCur * 3 - 0.35) : 1;
        if (occluded) fade *= 0.22;
        const op = tmpV.z > 1 ? 0 : fade;
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%)`;
        el.style.opacity = op.toFixed(2);
        el.style.pointerEvents = op > 0.35 ? 'auto' : 'none';
        if (def.id === act) {
          cardX = x;
          cardY = y;
          cardOp = op;
        }
      });
      const card = cardRef.current;
      if (!card) return;
      if (cardX == null) {
        card.style.opacity = '0';
      } else {
        const cw = card.offsetWidth;
        const ch = card.offsetHeight;
        const left = Math.min(Math.max(cardX, cw / 2 + 8), Math.max(cw / 2 + 8, W - cw / 2 - 8));
        let top = cardY - 20 - ch;
        if (top < 6) top = cardY + 24;
        card.style.opacity = String(cardOp);
        card.style.transform = `translate3d(${(left - cw / 2).toFixed(1)}px, ${top.toFixed(1)}px, 0)`;
      }
    };

    // render loop (paused while off-screen)
    const clock = new THREE.Clock();
    let raf = 0;
    let running = false;
    const tick = () => {
      if (!running) return;
      raf = requestAnimationFrame(tick);
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;
      const st = propsRef.current;

      explodeCur += (clamp01(st.explode) - explodeCur) * (1 - Math.exp(-dt * (reduced ? 14 : 5)));
      applyExplode(explodeCur);

      // arm swings out to a parked position as the drive explodes
      const seek = reduced ? 0 : (Math.sin(t * 0.9) * 0.45 + Math.sin(t * 2.3) * 0.35 + Math.sin(t * 4.1) * 0.2) * 0.1;
      model.pivotG.rotation.y = model.restAngle + 0.42 * explodeCur + seek * (1 - explodeCur * 0.6);
      if (!reduced) {
        model.spinG.rotation.y -= dt * THREE.MathUtils.lerp(5.5, 0.7, explodeCur);
        model.led.material.emissiveIntensity = 1.4 + Math.sin(t * 5) * 0.9;
      }

      if (pointerDirty && pointerInside && !interacting) {
        pointerDirty = false;
        const id = raycastPart();
        if (id !== hoverCur) {
          hoverCur = id;
          setHoverId(id);
          canvas.style.cursor = id ? 'pointer' : 'grab';
        }
      }

      partsRt.forEach((p) => {
        const target = p.id === st.activeId ? 0.8 : p.id === hoverCur ? 0.35 : 0;
        const next = p.glow + (target - p.glow) * Math.min(1, dt * 10);
        if (Math.abs(next - p.glow) > 0.002 || (target === 0 && p.glow !== 0 && next < 0.004)) {
          p.glow = target === 0 && next < 0.004 ? 0 : next;
          applyGlow(p);
        }
      });

      controls.autoRotate = !!st.autoRotate && !interacting && !reduced;
      controls.update();
      renderer.render(scene, camera);
      updateMarkers();
    };
    const start = () => {
      if (running) return;
      running = true;
      clock.getDelta();
      raf = requestAnimationFrame(tick);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };
    const io = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()), { threshold: 0.02 });
    io.observe(wrap);

    apiRef.current = { resetView: () => controls.reset() };

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      window.clearTimeout(resumeTimer);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerleave', onLeave);
      canvas.removeEventListener('pointerdown', onDown);
      canvas.removeEventListener('pointerup', onUp);
      canvas.removeEventListener('webglcontextlost', onLost);
      controls.dispose();
      scene.traverse((o) => {
        if (o.isMesh) {
          o.geometry?.dispose();
          (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => {
            m.map?.dispose();
            m.dispose();
          });
        }
      });
      scene.environment = null;
      envRT.dispose();
      renderer.dispose();
      apiRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (resetKey) apiRef.current?.resetView();
  }, [resetKey]);

  const activePart = HDD_PARTS.find((p) => p.id === activeId) || null;
  const hoverPart = HDD_PARTS.find((p) => p.id === hoverId) || null;
  const activeL = activePart ? (isRTL ? activePart.ar : activePart.en) : null;

  return (
    <div ref={wrapRef} className="relative h-full w-full select-none" dir="ltr">
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full touch-none" style={{ cursor: 'grab' }} />

      {HDD_PARTS.map((p) => {
        const L = isRTL ? p.ar : p.en;
        const isActive = p.id === activeId;
        const isHover = p.id === hoverId;
        return (
          <button
            key={p.id}
            type="button"
            ref={(el) => {
              dotRefs.current[p.id] = el;
            }}
            onClick={() => propsRef.current.onSelect?.(p.id)}
            aria-label={L.label}
            aria-pressed={isActive}
            className="absolute left-0 top-0 z-10 flex h-6 w-6 items-center justify-center rounded-full border text-[10px] font-bold opacity-0 backdrop-blur-sm transition-[background-color,box-shadow,border-color] duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
            style={{
              borderColor: isActive || isHover ? p.accent : `${p.accent}77`,
              background: isActive ? p.accent : 'rgba(4, 12, 28, 0.72)',
              color: isActive ? '#04101f' : '#e2e8f0',
              boxShadow: isActive ? `0 0 18px ${p.accent}99` : isHover ? `0 0 12px ${p.accent}55` : 'none',
            }}
          >
            {p.num}
          </button>
        );
      })}

      <div
        ref={cardRef}
        className="pointer-events-none absolute left-0 top-0 z-20 w-max max-w-[250px] rounded-xl border bg-[#081226]/95 px-3.5 py-2.5 opacity-0 shadow-2xl backdrop-blur-md"
        style={{ borderColor: activePart ? `${activePart.accent}66` : 'transparent' }}
        dir={isRTL ? 'rtl' : 'ltr'}
        aria-hidden="true"
      >
        {activeL && (
          <>
            <p className="mb-0.5 text-[13px] font-bold" style={{ color: activePart.accent }}>
              {activePart.num}. {activeL.label}
            </p>
            <p className="text-xs leading-relaxed text-slate-300">{activeL.desc}</p>
          </>
        )}
      </div>

      {hoverPart && !activePart && (
        <div
          className="pointer-events-none absolute bottom-3 left-3 z-10 rounded-full border border-white/10 bg-[#081226]/85 px-3 py-1 text-[11px] font-medium text-cyan-100 backdrop-blur-sm"
          dir={isRTL ? 'rtl' : 'ltr'}
        >
          {(isRTL ? hoverPart.ar : hoverPart.en).label}
        </div>
      )}
    </div>
  );
}
