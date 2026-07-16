import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { AlertTriangle, Box, HardDrive, Info, Layers, MousePointerClick, Orbit, RotateCcw } from 'lucide-react';
import { useLanguage } from '../common/LanguageContext';
import { HDD_PARTS, INTERIOR_PART_IDS } from './hddPartsData';

// three.js only loads when this section renders, in its own chunk
const HDDExploded3D = lazy(() => import('./HDDExploded3D'));

const commonProblems = [
  { icon: '🔊', en: 'Clicking Noise', ar: 'صوت طقطقة', descEn: 'Usually caused by head crash or actuator failure', descAr: 'يحدث عادةً بسبب تعطل الرأس أو المحرك' },
  { icon: '🔌', en: 'Drive Not Detected', ar: 'القرص غير مكتشف', descEn: 'Often related to PCB failure or connector problems', descAr: 'غالباً بسبب فشل لوحة الدوائر أو الموصلات' },
  { icon: '🐢', en: 'Slow Performance', ar: 'أداء بطيء', descEn: 'Caused by bad sectors, firmware issues or mechanical wear', descAr: 'بسبب قطاعات تالفة أو مشاكل البرامج الثابتة' },
  { icon: '🌡️', en: 'Overheating', ar: 'ارتفاع الحرارة', descEn: 'May occur due to motor issues or poor ventilation', descAr: 'قد يحدث بسبب مشاكل المحرك أو ضعف التهوية' },
  { icon: '🔔', en: 'Beeping Sound', ar: 'صوت تنبيه', descEn: 'Indicates head parking issues or firmware problems', descAr: 'يشير إلى مشاكل إيقاف الرأس أو البرامج الثابتة' },
];

function ViewerSkeleton({ isRTL }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-4">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-cyan-400/20 border-t-cyan-300" />
      <p className="text-sm text-blue-200/70">{isRTL ? 'جارٍ تحميل النموذج ثلاثي الأبعاد…' : 'Loading 3D model…'}</p>
    </div>
  );
}

function ViewerFallback({ isRTL }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-4 px-6 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
        <HardDrive className="h-8 w-8 text-cyan-300" />
      </div>
      <p className="max-w-sm text-sm leading-relaxed text-blue-200/70">
        {isRTL
          ? 'متصفحك لا يدعم عرض ثلاثي الأبعاد (WebGL). استكشف مكونات القرص الصلب من القائمة.'
          : 'Your browser does not support 3D rendering (WebGL). Explore the hard drive components from the list instead.'}
      </p>
    </div>
  );
}

export default function HDDDiagram() {
  const { isRTL } = useLanguage();
  const [active, setActive] = useState(null);
  const [explode, setExplode] = useState(0);
  const [autoRotate, setAutoRotate] = useState(true);
  const [resetKey, setResetKey] = useState(0);
  const [webglFailed, setWebglFailed] = useState(false);

  const viewerRef = useRef(null);
  const inView = useInView(viewerRef, { once: true, margin: '-80px' });
  const introFired = useRef(false);

  // auto-play the exploded view the first time the section scrolls into view
  useEffect(() => {
    if (!inView || introFired.current) return undefined;
    introFired.current = true;
    const t = setTimeout(() => setExplode(0.85), 700);
    return () => clearTimeout(t);
  }, [inView]);

  const handleSelect = (id) => {
    setActive((cur) => (cur === id ? null : id));
    if (id && INTERIOR_PART_IDS.has(id)) setExplode((e) => (e < 0.45 ? 0.85 : e));
  };

  const exploded = explode >= 0.5;
  const activePart = HDD_PARTS.find((p) => p.id === active) || null;

  return (
    <section className="relative overflow-hidden bg-[#030a1c] py-20" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* decorative dotted grid + glows, matching the drive's holographic look */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ backgroundImage: 'radial-gradient(rgba(59,130,246,0.09) 1px, transparent 1.4px)', backgroundSize: '26px 26px' }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute -top-48 end-0 h-[560px] w-[560px] rounded-full bg-blue-600/15 blur-[140px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -start-40 bottom-0 h-[480px] w-[480px] rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="container relative mx-auto px-4">
        <motion.div className="mb-10" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-500/10 px-4 py-1.5 text-sm font-semibold text-cyan-300">
            <Box className="h-4 w-4" />
            {isRTL ? 'نموذج ثلاثي الأبعاد تفاعلي' : 'Interactive 3D Model'}
          </span>
          <h2 className="mb-3 text-2xl font-bold text-white md:text-3xl">
            {isRTL ? 'داخل القرص الصلب – افهم كل مكوّن' : 'Inside a Hard Drive – Understand Each Component'}
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-blue-200/70">
            {isRTL
              ? 'القرص الصلب جهاز كهروميكانيكي معقد. فكّك النموذج ثلاثي الأبعاد وتفاعل مع كل مكوّن لفهم آلية عمله ولماذا الاسترداد الاحترافي بالغ الأهمية.'
              : 'A hard drive is a complex electromechanical device. Explode the 3D model and interact with every component to understand how it works and why professional recovery is critical.'}
          </p>
        </motion.div>

        <div className="mb-12 grid items-start gap-6 lg:grid-cols-[1.7fr,1fr]">
          {/* 3D viewer + controls */}
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div
              ref={viewerRef}
              className="relative h-[420px] overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-[#0a1730] to-[#050d22] shadow-2xl shadow-blue-900/30 sm:h-[500px] lg:h-[560px]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{ background: 'radial-gradient(ellipse 60% 45% at 50% 42%, rgba(37,99,235,0.16), transparent 70%)' }}
              />
              {webglFailed ? (
                <ViewerFallback isRTL={isRTL} />
              ) : (
                <Suspense fallback={<ViewerSkeleton isRTL={isRTL} />}>
                  <HDDExploded3D
                    explode={explode}
                    activeId={active}
                    onSelect={handleSelect}
                    autoRotate={autoRotate}
                    resetKey={resetKey}
                    isRTL={isRTL}
                    onFail={() => setWebglFailed(true)}
                  />
                </Suspense>
              )}
            </div>

            {!webglFailed && (
              <div className="mt-3 flex flex-wrap items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3 backdrop-blur-sm">
                <button
                  type="button"
                  onClick={() => setExplode(exploded ? 0 : 0.85)}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition hover:from-cyan-400 hover:to-blue-500"
                >
                  <Layers className="h-4 w-4" />
                  {exploded ? (isRTL ? 'تجميع' : 'Assemble') : isRTL ? 'تفكيك' : 'Explode'}
                </button>

                <div className="flex min-w-[140px] flex-1 items-center gap-3">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={Math.round(explode * 100)}
                    onChange={(e) => setExplode(Number(e.target.value) / 100)}
                    aria-label={isRTL ? 'درجة التفكيك' : 'Explode amount'}
                    className="h-1.5 w-full cursor-pointer accent-cyan-400"
                  />
                  <span className="w-10 text-end text-xs tabular-nums text-blue-200/70">{Math.round(explode * 100)}%</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setAutoRotate((v) => !v)}
                    aria-pressed={autoRotate}
                    title={isRTL ? 'تدوير تلقائي' : 'Auto-rotate'}
                    className={`rounded-xl border p-2 transition ${
                      autoRotate
                        ? 'border-cyan-400/40 bg-cyan-400/10 text-cyan-300'
                        : 'border-white/10 bg-white/5 text-gray-400 hover:text-white'
                    }`}
                  >
                    <Orbit className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setResetKey((k) => k + 1)}
                    title={isRTL ? 'إعادة ضبط العرض' : 'Reset view'}
                    className="rounded-xl border border-white/10 bg-white/5 p-2 text-gray-400 transition hover:text-white"
                  >
                    <RotateCcw className="h-4 w-4" />
                  </button>
                </div>

                <p className="hidden w-full items-center gap-1.5 text-[11px] text-blue-200/50 sm:flex">
                  <MousePointerClick className="h-3.5 w-3.5" />
                  {isRTL
                    ? 'اسحب للتدوير • انقر على أي جزء أو رقم لاستكشافه • حرّك شريط التفكيك'
                    : 'Drag to rotate • Click any part or numbered marker to inspect • Slide to explode'}
                </p>
              </div>
            )}
          </motion.div>

          {/* component list */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1"
          >
            {HDD_PARTS.map((p, i) => {
              const L = isRTL ? p.ar : p.en;
              const isActive = active === p.id;
              return (
                <motion.button
                  key={p.id}
                  type="button"
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.03 }}
                  onClick={() => handleSelect(p.id)}
                  aria-pressed={isActive}
                  className="flex w-full items-start gap-3 rounded-xl border px-3.5 py-2.5 text-start transition-all"
                  style={{
                    borderColor: isActive ? `${p.accent}55` : 'rgba(255,255,255,0.08)',
                    background: isActive ? `${p.accent}14` : 'rgba(255,255,255,0.04)',
                    boxShadow: isActive ? `0 0 28px -6px ${p.accent}45` : 'none',
                  }}
                >
                  <span
                    className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full border text-[10px] font-bold"
                    style={{
                      borderColor: `${p.accent}88`,
                      color: isActive ? '#04101f' : p.accent,
                      background: isActive ? p.accent : 'transparent',
                    }}
                  >
                    {p.num}
                  </span>
                  <span>
                    <span className={`block text-sm font-semibold ${isActive ? 'text-white' : 'text-gray-200'}`}>{L.label}</span>
                    <span className="mt-0.5 block text-xs leading-snug text-gray-400">{L.desc}</span>
                  </span>
                </motion.button>
              );
            })}
          </motion.div>
        </div>

        {/* live selection readout for screen readers */}
        <p className="sr-only" aria-live="polite">
          {activePart ? (isRTL ? activePart.ar : activePart.en).label : ''}
        </p>

        {/* Why understanding matters + warning */}
        <div className="mb-10 grid gap-4 md:grid-cols-2">
          <div className="flex gap-3 rounded-2xl border border-blue-400/20 bg-blue-500/10 p-4">
            <Info className="mt-0.5 h-5 w-5 flex-shrink-0 text-blue-300" />
            <div>
              <p className="mb-1 text-sm font-semibold text-blue-200">
                {isRTL ? 'لماذا فهم مكونات القرص مهم؟' : 'Why Understanding Hard Drive Components Matters?'}
              </p>
              <p className="text-xs leading-relaxed text-blue-200/70">
                {isRTL
                  ? 'أي تلف جسدي لهذه المكونات يمكن أن يؤدي إلى فقدان البيانات. يستخدم مهندسونا أدوات متخصصة وبيئة غرفة نظيفة لإصلاح أو استبدال الأجزاء المعطوبة.'
                  : 'Physical damage to any of these components can lead to data loss. Our engineers use specialized tools and a clean room environment to repair or replace faulty parts and recover your valuable data.'}
              </p>
            </div>
          </div>
          <div className="flex gap-3 rounded-2xl border border-red-400/25 bg-red-500/10 p-4">
            <AlertTriangle className="mt-0.5 h-5 w-5 flex-shrink-0 text-red-400" />
            <div>
              <p className="mb-1 text-sm font-semibold text-red-200">{isRTL ? 'تحذير مهم' : 'Important Warning'}</p>
              <p className="text-xs leading-relaxed text-red-200/70">
                {isRTL
                  ? 'لا تحاول فتح أو إصلاح القرص الصلب بنفسك. حتى جزيء غبار واحد يمكن أن يتسبب في تلف دائم لرؤوس القراءة والأقراص.'
                  : 'Do not open or attempt to repair a hard drive yourself. Even a tiny dust particle can cause permanent damage to the read/write heads and platters.'}
              </p>
            </div>
          </div>
        </div>

        {/* Common problems */}
        <div>
          <h3 className="mb-4 text-lg font-bold text-white">{isRTL ? 'المشاكل الشائعة حسب المكوّن' : 'Common Problems by Component'}</h3>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
            {commonProblems.map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center backdrop-blur-sm"
              >
                <div className="mb-2 text-2xl">{p.icon}</div>
                <p className="mb-1 text-xs font-semibold text-gray-200">{isRTL ? p.ar : p.en}</p>
                <p className="text-xs leading-relaxed text-gray-400">{isRTL ? p.descAr : p.descEn}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
