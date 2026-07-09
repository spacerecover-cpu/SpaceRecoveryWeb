import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useLanguage } from '../common/LanguageContext';

function CountingStat({ stat, delay }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      const duration = 2000;
      const steps = 60;
      const increment = stat.value / steps;
      let current = 0;

      const timer = setTimeout(() => {
        const interval = setInterval(() => {
          current += increment;
          if (current >= stat.value) {
            setCount(stat.value);
            clearInterval(interval);
          } else {
            setCount(Math.floor(current));
          }
        }, duration / steps);

        return () => clearInterval(interval);
      }, delay * 1000);

      return () => clearTimeout(timer);
    }
  }, [isInView, stat.value, delay]);

  const formatNumber = (num) => {
    if (num >= 1000) {
      return num.toLocaleString();
    }
    return num;
  };

  return (
    <motion.div
      ref={ref}
      className="group cursor-pointer"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: delay }}
      whileHover={{ scale: 1.05 }}
    >
      <div className="relative p-4 rounded-xl transition-all duration-300 group-hover:bg-white/10">
        <div className="absolute inset-0 rounded-xl bg-white/0 group-hover:bg-white/5 group-hover:shadow-lg group-hover:shadow-white/10 transition-all duration-300" />

        <div className="relative">
          <p className="text-3xl md:text-5xl font-bold text-white mb-2 tabular-nums leading-none">
            {formatNumber(count)}{stat.suffix}
          </p>
          <div className="w-10 h-0.5 bg-white/40 rounded-full mx-auto mb-2" />
          <p className="text-blue-100 text-sm font-medium tracking-wide uppercase">{stat.label}</p>
        </div>
      </div>
    </motion.div>
  );
}

export default function StatsBar() {
  const { isRTL } = useLanguage();

  const stats = [
    { value: 10, suffix: '+', label: isRTL ? 'سنوات الخبرة' : 'Years Experience' },
    { value: 10000, suffix: '+', label: isRTL ? 'حالات تم حلها' : 'Cases Solved' },
    { value: 96, suffix: '%', label: isRTL ? 'نسبة النجاح' : 'Success Rate' },
    { value: 24, suffix: '/7', label: isRTL ? 'دعم الطوارئ' : 'Emergency Support' },
  ];

  return (
    <motion.div
      className="relative overflow-hidden"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
    >
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-700 via-blue-600 to-blue-800">
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
          animate={{ x: ['-100%', '100%'] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div
          className="absolute inset-0 bg-blue-500/20"
          animate={{ opacity: [0, 0.3, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </div>

      <div className="relative py-12 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 text-center">
          {stats.map((stat, i) => (
            <CountingStat key={i} stat={stat} delay={i * 0.15} />
          ))}
        </div>
      </div>
    </motion.div>
  );
}