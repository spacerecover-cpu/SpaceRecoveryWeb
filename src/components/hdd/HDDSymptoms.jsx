import React from 'react';
import { motion } from 'framer-motion';
import { Volume2, WifiOff, Gauge, HardDrive, Cpu, Flame, Droplets, AlertTriangle, Zap, FileX, RotateCcw, Settings, Radio, Bolt } from 'lucide-react';
import { useLanguage } from '../common/LanguageContext';

const symptoms = [
  { icon: Volume2, en: 'Clicking Noise', ar: 'صوت طقطقة', color: 'red', desc: 'Head crash or arm failure', descAr: 'تعطل رأس القراءة أو الذراع' },
  { icon: WifiOff, en: 'Drive Not Detected', ar: 'القرص غير مكتشف', color: 'orange', desc: 'PCB, firmware or connector issue', descAr: 'مشكلة في لوحة الدوائر أو البرامج الثابتة' },
  { icon: Gauge, en: 'Slow Performance', ar: 'أداء بطيء', color: 'yellow', desc: 'Bad sectors or head issues', descAr: 'قطاعات تالفة أو مشاكل في الرؤوس' },
  { icon: HardDrive, en: 'Bad Sectors', ar: 'قطاعات تالفة', color: 'amber', desc: 'Physical or logical damage', descAr: 'تلف جسدي أو منطقي' },
  { icon: Cpu, en: 'PCB Failure', ar: 'فشل لوحة الدوائر', color: 'purple', desc: 'Electrical or component damage', descAr: 'تلف كهربائي أو للمكونات' },
  { icon: Flame, en: 'Burning Smell', ar: 'رائحة احتراق', color: 'red', desc: 'Short circuit or power surge', descAr: 'دائرة قصيرة أو ارتفاع في الطاقة' },
  { icon: Droplets, en: 'Water Damage', ar: 'تلف بالمياه', color: 'blue', desc: 'Corrosion or short circuits', descAr: 'تآكل أو دوائر قصيرة' },
  { icon: Flame, en: 'Fire Damage', ar: 'تلف بالحريق', color: 'orange', desc: 'Partial or total component damage', descAr: 'تلف جزئي أو كلي للمكونات' },
  { icon: Zap, en: 'Power Surge', ar: 'ارتفاع مفاجئ في التيار', color: 'yellow', desc: 'Immediate PCB or motor failure', descAr: 'فشل فوري في لوحة الدوائر أو المحرك' },
  { icon: FileX, en: 'Firmware Corruption', ar: 'تلف البرامج الثابتة', color: 'indigo', desc: 'Drive inaccessible, BSY error', descAr: 'القرص غير متاح، خطأ BSY' },
  { icon: AlertTriangle, en: 'Head Crash', ar: 'تعطل الرأس', color: 'red', desc: 'Heads touching platters directly', descAr: 'الرؤوس تلمس الأقراص مباشرة' },
  { icon: RotateCcw, en: 'Motor Failure', ar: 'فشل المحرك', color: 'purple', desc: 'Drive won\'t spin up at all', descAr: 'القرص لا يدور إطلاقاً' },
  { icon: Radio, en: 'Beeping Drive', ar: 'قرص يصدر صفيراً', color: 'pink', desc: 'Seized motor or stuck heads', descAr: 'محرك مشلول أو رؤوس عالقة' },
  { icon: Bolt, en: 'Short Circuit', ar: 'دائرة قصيرة', color: 'red', desc: 'Component or cable failure', descAr: 'فشل المكونات أو الكابل' },
];

const colorBg = {
  red: 'bg-red-50 border-red-100',
  orange: 'bg-orange-50 border-orange-100',
  yellow: 'bg-yellow-50 border-yellow-100',
  amber: 'bg-amber-50 border-amber-100',
  purple: 'bg-purple-50 border-purple-100',
  blue: 'bg-blue-50 border-blue-100',
  indigo: 'bg-indigo-50 border-indigo-100',
  pink: 'bg-pink-50 border-pink-100',
};

const colorIcon = {
  red: 'text-red-500 bg-red-100',
  orange: 'text-orange-500 bg-orange-100',
  yellow: 'text-yellow-600 bg-yellow-100',
  amber: 'text-amber-600 bg-amber-100',
  purple: 'text-purple-500 bg-purple-100',
  blue: 'text-blue-500 bg-blue-100',
  indigo: 'text-indigo-500 bg-indigo-100',
  pink: 'text-pink-500 bg-pink-100',
};

export default function HDDSymptoms() {
  const { isRTL } = useLanguage();
  return (
    <section className="py-20 bg-white" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container mx-auto px-4">
        <motion.div className="text-center mb-14" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <span className="inline-block px-4 py-1.5 bg-red-100 text-red-700 rounded-full text-sm font-semibold mb-4">
            {isRTL ? 'أعراض الفشل' : 'Failure Symptoms'}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {isRTL ? 'هل تواجه هذه المشاكل؟' : 'Are You Experiencing These Symptoms?'}
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            {isRTL ? 'توقف عن استخدام القرص فوراً وتواصل مع متخصص. كل تشغيل إضافي يزيد من خطر الفقدان الدائم.' : 'Stop using the drive immediately and contact a specialist. Every additional power-on increases the risk of permanent loss.'}
          </p>
        </motion.div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-3">
          {symptoms.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              whileHover={{ y: -4, scale: 1.03 }}
              className={`rounded-2xl border p-4 flex flex-col items-center text-center gap-2 cursor-default ${colorBg[s.color]}`}
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${colorIcon[s.color]}`}>
                <s.icon className="w-5 h-5" />
              </div>
              <p className="font-semibold text-gray-800 text-xs leading-tight">{isRTL ? s.ar : s.en}</p>
              <p className="text-gray-500 text-xs hidden sm:block">{isRTL ? s.descAr : s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}