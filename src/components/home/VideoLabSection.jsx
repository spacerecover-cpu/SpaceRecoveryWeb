import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Award, Microscope, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../common/LanguageContext';

const labPhotos = [
  {
    url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/fa19e701b_2020_10_11_15_47_IMG_4483.jpg',
    caption: 'Clean Room Lab',
    captionAr: 'غرفة نظيفة',
  },
  {
    url: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&h=500&fit=crop',
    caption: 'Data Recovery Equipment',
    captionAr: 'معدات استعادة البيانات',
  },
  {
    url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=500&fit=crop',
    caption: 'PCB Repair Lab',
    captionAr: 'مختبر إصلاح PCB',
  },
  {
    url: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&h=500&fit=crop',
    caption: 'Advanced Diagnostics',
    captionAr: 'التشخيص المتقدم',
  },
];

export default function VideoLabSection() {
  const { isRTL } = useLanguage();
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c - 1 + labPhotos.length) % labPhotos.length);
  const next = () => setCurrent((c) => (c + 1) % labPhotos.length);

  const certs = [
    { icon: Shield, title: 'ISO 27001 Certified', titleAr: 'معتمد ISO 27001', desc: 'Highest data security standards', descAr: 'أعلى معايير أمن البيانات', color: 'blue' },
    { icon: Microscope, title: 'Class 100 Clean Room', titleAr: 'غرفة نظيفة الدرجة 100', desc: 'Particle-free recovery environment', descAr: 'بيئة استعادة خالية من الجسيمات', color: 'purple' },
    { icon: Award, title: 'PC-3000 Certified', titleAr: 'معتمد PC-3000', desc: 'Industry-leading recovery hardware', descAr: 'أجهزة استعادة رائدة في الصناعة', color: 'emerald' },
  ];

  const colorMap = {
    blue: { bg: 'bg-blue-100', text: 'text-blue-600', border: 'border-blue-200' },
    purple: { bg: 'bg-purple-100', text: 'text-purple-600', border: 'border-purple-200' },
    emerald: { bg: 'bg-emerald-100', text: 'text-emerald-600', border: 'border-emerald-200' },
  };

  return (
    <section className="py-24 bg-white" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container mx-auto px-4">

        {/* Section header */}
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-1.5 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold mb-4">
            {isRTL ? 'مختبرنا' : 'Our Laboratory'}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {isRTL ? 'غرفة نظيفة ISO — تقنية عالمية في قلب مسقط' : 'ISO Clean Room — World-Class Technology in Muscat'}
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto leading-relaxed">
            {isRTL
              ? 'مختبرنا مجهز بأحدث معدات استعادة البيانات في العالم. الغرفة النظيفة من الدرجة 100 تضمن أن جهازك يُعالج في بيئة خالية من الغبار.'
              : "Our lab is equipped with the world's most advanced data recovery equipment. Our Class 100 clean room ensures your device is handled in a dust-free, controlled environment."}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 items-stretch">

          {/* Photo Gallery */}
          <motion.div
            className="relative rounded-2xl overflow-hidden shadow-xl bg-gray-900 min-h-[380px]"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            {labPhotos.map((photo, i) => (
              <motion.img
                key={i}
                src={photo.url}
                alt={photo.caption}
                className="absolute inset-0 w-full h-full object-cover"
                initial={{ opacity: 0 }}
                animate={{ opacity: i === current ? 1 : 0 }}
                transition={{ duration: 0.6 }}
              />
            ))}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

            {/* Caption */}
            <div className="absolute bottom-5 left-5 right-5">
              <p className="text-white font-semibold text-lg">{isRTL ? labPhotos[current].captionAr : labPhotos[current].caption}</p>
              <p className="text-white/60 text-sm">{isRTL ? 'غرفة نظيفة الدرجة 100 | مسقط، عُمان' : 'Class 100 Clean Room | Muscat, Oman'}</p>
            </div>

            {/* Arrows */}
            <button onClick={prev} className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/80 hover:bg-white rounded-full flex items-center justify-center shadow transition-colors">
              <ChevronLeft className="w-5 h-5 text-gray-800" />
            </button>
            <button onClick={next} className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/80 hover:bg-white rounded-full flex items-center justify-center shadow transition-colors">
              <ChevronRight className="w-5 h-5 text-gray-800" />
            </button>

            {/* Dots */}
            <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex gap-1.5">
              {labPhotos.map((_, i) => (
                <button key={i} onClick={() => setCurrent(i)} className={`h-2 rounded-full transition-all ${i === current ? 'bg-white w-5' : 'bg-white/40 w-2'}`} />
              ))}
            </div>
          </motion.div>

          {/* Cert cards */}
          <motion.div
            className="flex flex-col justify-center gap-5"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            {certs.map((item, i) => {
              const c = colorMap[item.color];
              return (
                <motion.div
                  key={i}
                  className={`flex items-center gap-5 p-5 bg-white rounded-2xl border-2 ${c.border} shadow-sm hover:shadow-md transition-shadow`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                >
                  <div className={`w-14 h-14 rounded-xl ${c.bg} flex items-center justify-center flex-shrink-0`}>
                    <item.icon className={`w-7 h-7 ${c.text}`} />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-base">{isRTL ? item.titleAr : item.title}</p>
                    <p className={`text-sm font-medium ${c.text}`}>{isRTL ? item.descAr : item.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}