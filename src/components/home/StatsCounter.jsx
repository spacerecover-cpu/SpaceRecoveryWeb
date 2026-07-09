import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { CalendarCheck, BadgeCheck, Target, Siren } from 'lucide-react';
import { useLanguage } from '../common/LanguageContext';

function Counter({ target, prefix = '', suffix = '', duration = 2 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = target / (duration * 60);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [inView, target, duration]);

  return <span ref={ref}>{prefix}{count.toLocaleString()}{suffix}</span>;
}

const stats = [
  {
    icon: CalendarCheck,
    value: 10,
    suffix: '+',
    label: 'Years Experience',
    labelAr: 'سنوات خبرة',
    accent: 'from-sky-300 to-blue-400',
    ring: 'ring-sky-300/40',
    glow: 'shadow-sky-400/40',
  },
  {
    icon: BadgeCheck,
    value: 10000,
    suffix: '+',
    label: 'Cases Solved',
    labelAr: 'حالة تم حلها',
    accent: 'from-emerald-300 to-green-400',
    ring: 'ring-emerald-300/40',
    glow: 'shadow-emerald-400/40',
  },
  {
    icon: Target,
    value: 96,
    suffix: '%',
    label: 'Success Rate',
    labelAr: 'معدل النجاح',
    accent: 'from-fuchsia-300 to-pink-400',
    ring: 'ring-fuchsia-300/40',
    glow: 'shadow-pink-400/40',
  },
  {
    icon: Siren,
    value: 24,
    prefix: '',
    suffix: '/7',
    label: 'Emergency Support',
    labelAr: 'دعم الطوارئ',
    accent: 'from-red-300 to-orange-400',
    ring: 'ring-red-300/40',
    glow: 'shadow-red-400/40',
  },
];

export default function StatsCounter() {
  const { isRTL } = useLanguage();

  return (
    <section className="relative py-16 md:py-20 overflow-hidden" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Deep blue gradient banner with texture */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700" />
      <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 20% 30%, rgba(255,255,255,0.25) 0%, transparent 40%), radial-gradient(circle at 80% 70%, rgba(255,255,255,0.15) 0%, transparent 40%)' }} />
      {/* Subtle grid overlay */}
      <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

      {/* Floating light orbs */}
      <motion.div
        className="absolute w-48 h-48 rounded-full bg-sky-300/30 blur-3xl"
        animate={{ x: [0, 60, 0], y: [0, -40, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        style={{ top: '10%', left: '5%' }}
      />
      <motion.div
        className="absolute w-64 h-64 rounded-full bg-indigo-400/25 blur-3xl"
        animate={{ x: [0, -50, 0], y: [0, 50, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        style={{ bottom: '5%', right: '8%' }}
      />
      <motion.div
        className="absolute w-32 h-32 rounded-full bg-cyan-300/30 blur-2xl"
        animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        style={{ top: '50%', left: '40%' }}
      />
      {/* Tiny floating particles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1.5 h-1.5 rounded-full bg-white/60"
          animate={{ y: [0, -30, 0], opacity: [0.2, 0.9, 0.2] }}
          transition={{ duration: 4 + i, repeat: Infinity, ease: 'easeInOut', delay: i * 0.7 }}
          style={{ left: `${15 + i * 14}%`, top: `${20 + (i % 3) * 25}%` }}
        />
      ))}

      <div className="relative container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-6xl mx-auto">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={index}
                className="relative group rounded-2xl px-4 py-6 md:py-7 flex flex-col items-center text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12, duration: 0.6, ease: 'easeOut' }}
                whileHover={{ y: -6 }}
              >
                {/* Glassmorphism card */}
                <div className="absolute inset-0 bg-white/10 backdrop-blur-sm rounded-2xl ring-1 ring-white/20 group-hover:bg-white/15 transition-colors" />

                {/* Value */}
                <p className="relative text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-none">
                  <Counter target={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
                </p>

                {/* Divider line */}
                <div className="relative w-12 h-0.5 bg-white/40 rounded-full my-3" />

                {/* Label */}
                <p className="relative text-white/80 text-[11px] md:text-xs font-semibold uppercase tracking-[0.15em]">
                  {isRTL ? stat.labelAr : stat.label}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}