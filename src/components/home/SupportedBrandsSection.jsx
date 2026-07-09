import React, { useRef, useState, useEffect } from 'react';
import { motion, useAnimationFrame } from 'framer-motion';
import { useLanguage } from '../common/LanguageContext';

const BRANDS = [
  { name: 'Western Digital', domain: 'westerndigital.com' },
  { name: 'Seagate', domain: 'seagate.com' },
  { name: 'Samsung', domain: 'samsung.com' },
  { name: 'Toshiba', domain: 'toshiba.com' },
  { name: 'Hitachi', domain: 'hitachi.com' },
  { name: 'HGST', domain: 'hgst.com' },
  { name: 'SanDisk', domain: 'sandisk.com' },
  { name: 'Kingston', domain: 'kingston.com' },
  { name: 'Crucial', domain: 'crucial.com' },
  { name: 'Lexar', domain: 'lexar.com' },
  { name: 'Kioxia', domain: 'kioxia.com' },
  { name: 'SK hynix', domain: 'skhynix.com' },
  { name: 'Micron', domain: 'micron.com' },
  { name: 'Intel', domain: 'intel.com' },
  { name: 'ADATA', domain: 'adata.com' },
  { name: 'Corsair', domain: 'corsair.com' },
  { name: 'TeamGroup', domain: 'teamgroupinc.com' },
  { name: 'Silicon Power', domain: 'silicon-power.com' },
  { name: 'Apacer', domain: 'apacer.com' },
  { name: 'Patriot', domain: 'patriotmemory.com' },
  { name: 'PNY', domain: 'pny.com' },
  { name: 'Verbatim', domain: 'verbatim.com' },
  { name: 'Dell', domain: 'dell.com' },
  { name: 'HP', domain: 'hp.com' },
  { name: 'Lenovo', domain: 'lenovo.com' },
  { name: 'IBM', domain: 'ibm.com' },
  { name: 'Fujitsu', domain: 'fujitsu.com' },
  { name: 'LaCie', domain: 'lacie.com' },
  { name: 'Iomega', domain: 'iomega.com' },
  { name: 'Buffalo', domain: 'buffalo.jp' },
  { name: 'Synology', domain: 'synology.com' },
  { name: 'QNAP', domain: 'qnap.com' },
  { name: 'NetApp', domain: 'netapp.com' },
  { name: 'Promise', domain: 'promise.com' },
  { name: 'G-Technology', domain: 'g-technology.com' },
  { name: 'OWC', domain: 'macsales.com' },
];

const SPEED = 45; // pixels per second

function BrandLogo({ brand }) {
  const [error, setError] = useState(false);
  return (
    <div className="group flex-shrink-0 w-[110px] sm:w-[130px] md:w-[150px] h-16 md:h-20 flex items-center justify-center cursor-pointer">
      {error ? (
        <span className="text-sm md:text-base font-bold text-slate-400 group-hover:text-slate-600 transition-colors text-center px-2">
          {brand.name}
        </span>
      ) : (
        <img
          src={`https://logo.clearbit.com/${brand.domain}`}
          alt={`${brand.name} data recovery`}
          loading="lazy"
          onError={() => setError(true)}
          className="max-h-7 sm:max-h-8 md:max-h-9 lg:max-h-10 max-w-full w-auto object-contain transition-all duration-300 group-hover:scale-105 group-hover:drop-shadow-md"
        />
      )}
    </div>
  );
}

export default function SupportedBrandsSection() {
  const { isRTL } = useLanguage();
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const xRef = useRef(0);
  const pausedRef = useRef(false);
  const draggingRef = useRef(false);
  const inViewRef = useRef(true);
  const dragStart = useRef({ x: 0, baseX: 0 });

  const halfWidth = () => (trackRef.current ? trackRef.current.scrollWidth / 2 : 0);

  const wrap = (val) => {
    const half = halfWidth();
    if (!half) return val;
    let v = val;
    while (v <= -half) v += half;
    while (v > 0) v -= half;
    return v;
  };

  useAnimationFrame((_, delta) => {
    if (!trackRef.current) return;
    if (pausedRef.current || draggingRef.current || !inViewRef.current) return;
    const half = halfWidth();
    if (!half) return;
    xRef.current -= (delta / 1000) * SPEED;
    xRef.current = wrap(xRef.current);
    trackRef.current.style.transform = `translate3d(${xRef.current}px,0,0)`;
  });

  // Pause when off-screen for performance
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(([entry]) => {
      inViewRef.current = entry.isIntersecting;
    }, { threshold: 0 });
    obs.observe(section);
    return () => obs.disconnect();
  }, []);

  // Pointer / touch drag
  const onPointerDown = (e) => {
    draggingRef.current = true;
    dragStart.current = { x: e.clientX, baseX: xRef.current };
    pausedRef.current = true;
  };
  const onPointerMove = (e) => {
    if (!draggingRef.current) return;
    const dx = e.clientX - dragStart.current.x;
    xRef.current = wrap(dragStart.current.baseX + dx);
    if (trackRef.current) trackRef.current.style.transform = `translate3d(${xRef.current}px,0,0)`;
  };
  const endDrag = () => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    pausedRef.current = false;
  };

  const list = [...BRANDS, ...BRANDS];

  return (
    <section ref={sectionRef} className="py-16 md:py-20 bg-white" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-10 md:mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="inline-block px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-medium mb-4">
            {isRTL ? 'العلامات المدعومة' : 'Supported Brands'}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {isRTL ? 'نستعيد من جميع العلامات التجارية الكبرى' : 'We Recover From All Major Brands'}
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            {isRTL
              ? 'بغض النظر عن الشركة المصنعة للقرص الخاص بك، لدينا الخبرة والأدوات للتعامل معه.'
              : 'Regardless of your drive manufacturer, we have the expertise and tools to handle it.'}
          </p>
        </motion.div>
      </div>

      {/* Carousel */}
      <div
        className="relative overflow-hidden select-none"
        onMouseEnter={() => { pausedRef.current = true; }}
        onMouseLeave={() => { pausedRef.current = false; }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        onPointerCancel={endDrag}
        style={{ touchAction: 'pan-y' }}
      >
        {/* Edge fade gradients */}
        <div className="absolute left-0 top-0 bottom-0 w-16 md:w-28 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 md:w-28 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        <div
          ref={trackRef}
          className="flex items-center gap-2 sm:gap-4 will-change-transform"
          style={{ cursor: 'grab' }}
        >
          {list.map((brand, i) => (
            <BrandLogo key={`${brand.name}-${i}`} brand={brand} />
          ))}
        </div>
      </div>

      <div className="container mx-auto px-4 mt-8 text-center">
        <p className="text-sm text-gray-400">
          {isRTL
            ? 'لا تظهر علامتك؟ نستعيد البيانات من جميع أجهزة التخزين تقريباً.'
            : "Don't see your brand? We recover data from virtually all storage devices."}
        </p>
      </div>
    </section>
  );
}