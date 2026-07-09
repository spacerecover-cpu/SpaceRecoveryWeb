import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../common/LanguageContext';

const photos = [
  {
    url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    captionEn: 'Head Stack Replacement — Clean Room',
    captionAr: 'استبدال مجموعة الرؤوس — الغرفة النظيفة',
  },
  {
    url: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=800&q=80',
    captionEn: 'PCB Micro-Soldering Recovery',
    captionAr: 'استرداد باللحام الدقيق للوحة الدوائر',
  },
  {
    url: 'https://images.unsplash.com/photo-1597852074816-d933c7d2b988?w=800&q=80',
    captionEn: 'PC-3000 Firmware Diagnostic',
    captionAr: 'تشخيص البرامج الثابتة بـ PC-3000',
  },
  {
    url: 'https://images.unsplash.com/photo-1531492746076-161ca9bcad58?w=800&q=80',
    captionEn: 'Platter Inspection Under Microscope',
    captionAr: 'فحص الأقراص تحت المجهر',
  },
  {
    url: 'https://images.unsplash.com/photo-1504707748692-419802cf939d?w=800&q=80',
    captionEn: 'Server Hard Drive Array Recovery',
    captionAr: 'استرداد مصفوفة أقراص الخادم',
  },
  {
    url: 'https://images.unsplash.com/photo-1601597111158-2fceff292cdc?w=800&q=80',
    captionEn: 'External HDD Water Damage Treatment',
    captionAr: 'معالجة تلف المياه في القرص الخارجي',
  },
];

export default function HDDCaseStudies() {
  const { isRTL } = useLanguage();
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef(null);

  const prev = () => setCurrent((c) => (c - 1 + photos.length) % photos.length);
  const next = () => setCurrent((c) => (c + 1) % photos.length);

  useEffect(() => {
    if (!paused) {
      timerRef.current = setInterval(next, 4000);
    }
    return () => clearInterval(timerRef.current);
  }, [paused, current]);

  return (
    <section className="py-20 bg-gray-50" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="inline-block px-4 py-1.5 bg-emerald-100 text-emerald-700 rounded-full text-sm font-semibold mb-4">
            {isRTL ? 'قصص النجاح' : 'Success Stories'}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {isRTL ? 'حالات حقيقية من مختبرنا' : 'Real Cases From Our Laboratory'}
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            {isRTL
              ? 'آلاف الحالات الناجحة من مسقط وعُمان.'
              : 'Thousands of successful recoveries from Muscat and across Oman.'}
          </p>
        </motion.div>

        {/* Carousel */}
        <div
          className="relative max-w-4xl mx-auto"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="relative overflow-hidden rounded-3xl shadow-2xl aspect-video bg-gray-900">
            {photos.map((photo, i) => (
              <motion.div
                key={i}
                className="absolute inset-0"
                initial={false}
                animate={{ opacity: i === current ? 1 : 0, scale: i === current ? 1 : 1.04 }}
                transition={{ duration: 0.7, ease: 'easeInOut' }}
              >
                <img
                  src={photo.url}
                  alt={photo.captionEn}
                  className="w-full h-full object-cover"
                />
                {/* Dark gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                {/* Caption */}
                <motion.div
                  className="absolute bottom-0 left-0 right-0 px-8 py-6"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: i === current ? 1 : 0, y: i === current ? 0 : 10 }}
                  transition={{ delay: 0.3, duration: 0.4 }}
                >
                  <p className="text-white font-semibold text-lg">
                    {isRTL ? photo.captionAr : photo.captionEn}
                  </p>
                </motion.div>
              </motion.div>
            ))}

            {/* Prev / Next buttons */}
            <button
              onClick={prev}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-white/20 hover:bg-white/40 backdrop-blur-sm rounded-full text-white transition-all"
              aria-label="Previous"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={next}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-white/20 hover:bg-white/40 backdrop-blur-sm rounded-full text-white transition-all"
              aria-label="Next"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {photos.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === current ? 'w-8 bg-blue-600' : 'w-2 bg-gray-300 hover:bg-gray-400'
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>

          {/* Thumbnail strip */}
          <div className="grid grid-cols-6 gap-2 mt-4">
            {photos.map((photo, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`overflow-hidden rounded-xl aspect-video transition-all duration-300 ${
                  i === current
                    ? 'ring-2 ring-blue-500 ring-offset-2 opacity-100'
                    : 'opacity-50 hover:opacity-80'
                }`}
              >
                <img src={photo.url} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}