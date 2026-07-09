import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Info, Wrench } from 'lucide-react';
import { useLanguage } from '../common/LanguageContext';

const components = [
  { id: 1, label: 'Platters', labelAr: 'الأقراص المغناطيسية', purpose: 'Store all your data magnetically. Data is written and read on both surfaces.', purposeAr: 'تخزّن جميع بياناتك مغناطيسياً. تُكتب البيانات وتُقرأ على كلا السطحين.', color: '#3b82f6' },
  { id: 2, label: 'Spindle Motor', labelAr: 'محرك المغزل', purpose: 'Spins the platters at high speed (5400/7200/10000+ RPM) to allow read/write operations.', purposeAr: 'يدور بالأقراص بسرعة عالية للسماح بعمليات القراءة/الكتابة.', color: '#8b5cf6' },
  { id: 3, label: 'Read/Write Heads', labelAr: 'رؤوس القراءة/الكتابة', purpose: 'Tiny heads that read data from and write data to the platter surfaces.', purposeAr: 'رؤوس صغيرة تقرأ البيانات وتكتبها على أسطح الأقراص.', color: '#10b981' },
  { id: 4, label: 'Actuator Arm', labelAr: 'ذراع المحرك', purpose: 'Moves the read/write heads across the platters to access data.', purposeAr: 'يحرّك رؤوس القراءة/الكتابة عبر الأقراص للوصول إلى البيانات.', color: '#f59e0b' },
  { id: 5, label: 'Actuator Axis', labelAr: 'محور المحرك', purpose: 'The pivot point that allows the actuator arm to move precisely.', purposeAr: 'نقطة الارتكاز التي تتيح تحرك ذراع المحرك بدقة.', color: '#ef4444' },
  { id: 6, label: 'Voice Coil Motor (VCM)', labelAr: 'محرك الملف الصوتي', purpose: 'Uses electromagnetic force to move the actuator arm quickly and accurately.', purposeAr: 'يستخدم القوة الكهرومغناطيسية لتحريك ذراع المحرك بسرعة ودقة.', color: '#06b6d4' },
  { id: 7, label: 'Head Assembly', labelAr: 'مجموعة الرؤوس', purpose: 'Holds the read/write heads and connects them to the actuator arm.', purposeAr: 'يحمل رؤوس القراءة/الكتابة ويوصلها بذراع المحرك.', color: '#f97316' },
  { id: 8, label: 'PCB (Printed Circuit Board)', labelAr: 'لوحة الدوائر الإلكترونية', purpose: 'The electronic brain of the hard drive that controls all operations and interfaces.', purposeAr: 'العقل الإلكتروني للقرص الصلب الذي يتحكم في جميع العمليات.', color: '#84cc16' },
  { id: 9, label: 'Connectors (SATA / Power)', labelAr: 'الموصلات (SATA / طاقة)', purpose: 'Provides power and data communication with the system.', purposeAr: 'يوفر الطاقة وتواصل البيانات مع النظام.', color: '#ec4899' },
  { id: 10, label: 'Cache Memory', labelAr: 'ذاكرة التخزين المؤقت', purpose: 'Temporary memory used to store frequently accessed data for faster performance.', purposeAr: 'ذاكرة مؤقتة لتخزين البيانات المُستخدَمة كثيراً لأداء أسرع.', color: '#6366f1' },
  { id: 11, label: 'Drive Enclosure', labelAr: 'هيكل القرص', purpose: 'Protects all internal components from dust, shock, and physical damage.', purposeAr: 'يحمي جميع المكونات الداخلية من الغبار والصدمات والتلف.', color: '#0ea5e9' },
];

const commonProblems = [
  { icon: '🔊', en: 'Clicking Noise', ar: 'صوت طقطقة', descEn: 'Usually caused by head crash or actuator failure', descAr: 'يحدث عادةً بسبب تعطل الرأس أو المحرك' },
  { icon: '🔌', en: 'Drive Not Detected', ar: 'القرص غير مكتشف', descEn: 'Often related to PCB failure or connector problems', descAr: 'غالباً بسبب فشل لوحة الدوائر أو الموصلات' },
  { icon: '🐢', en: 'Slow Performance', ar: 'أداء بطيء', descEn: 'Caused by bad sectors, firmware issues or mechanical wear', descAr: 'بسبب قطاعات تالفة أو مشاكل البرامج الثابتة' },
  { icon: '🌡️', en: 'Overheating', ar: 'ارتفاع الحرارة', descEn: 'May occur due to motor issues or poor ventilation', descAr: 'قد يحدث بسبب مشاكل المحرك أو ضعف التهوية' },
  { icon: '🔔', en: 'Beeping Sound', ar: 'صوت تنبيه', descEn: 'Indicates head parking issues or firmware problems', descAr: 'يشير إلى مشاكل إيقاف الرأس أو البرامج الثابتة' },
];

export default function HDDDiagram() {
  const { isRTL } = useLanguage();
  const [active, setActive] = useState(null);
  const selected = components.find(c => c.id === active);

  return (
    <section className="py-20 bg-white" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container mx-auto px-4">
        <motion.div className="mb-12" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
            {isRTL ? 'داخل القرص الصلب – افهم كل مكوّن' : 'Inside a Hard Drive – Understand Each Component'}
          </h2>
          <p className="text-gray-500 text-sm max-w-2xl">
            {isRTL
              ? 'القرص الصلب جهاز كهروميكانيكي معقد. معرفة مكوناته تساعدك على فهم آلية عمله ولماذا الاسترداد الاحترافي بالغ الأهمية.'
              : 'A hard drive is a complex electromechanical device. Knowing its components helps you understand how it works and why professional recovery is critical.'}
          </p>
        </motion.div>

        {/* Main diagram + component list */}
        <div className="grid lg:grid-cols-2 gap-10 items-start mb-10">
          {/* Left: HDD image */}
          <motion.div
            className="relative rounded-3xl overflow-hidden bg-gray-50 border border-gray-200 shadow-xl"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <img
              src="https://images.unsplash.com/photo-1597852074816-d933c7d2b988?w=800&q=80"
              alt="Hard drive internal components"
              className="w-full object-cover"
              style={{ aspectRatio: '4/3' }}
            />
            {/* Info overlay */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
              {selected ? (
                <motion.div key={selected.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0" style={{ backgroundColor: selected.color }}>
                      {selected.id}
                    </span>
                    <p className="text-white font-bold text-base">{isRTL ? selected.labelAr : selected.label}</p>
                  </div>
                  <p className="text-gray-300 text-sm leading-relaxed">{isRTL ? selected.purposeAr : selected.purpose}</p>
                </motion.div>
              ) : (
                <p className="text-gray-300 text-sm">
                  {isRTL ? 'اختر رقماً من القائمة لمعرفة تفاصيل المكوّن' : 'Select a component from the list to learn more'}
                </p>
              )}
            </div>
          </motion.div>

          {/* Right: numbered component list */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-2"
          >
            {components.map((c, i) => (
              <motion.button
                key={c.id}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
                onClick={() => setActive(active === c.id ? null : c.id)}
                className={`w-full flex items-start gap-3 px-4 py-3 rounded-xl text-left transition-all border ${
                  active === c.id
                    ? 'border-blue-300 bg-blue-50 shadow-md'
                    : 'border-gray-100 bg-gray-50 hover:bg-gray-100 hover:border-gray-200'
                }`}
              >
                <span className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0 mt-0.5 shadow" style={{ backgroundColor: c.color }}>
                  {c.id}
                </span>
                <div className="text-left">
                  <p className={`font-semibold text-sm ${active === c.id ? 'text-blue-800' : 'text-gray-800'}`}>{isRTL ? c.labelAr : c.label}</p>
                  <p className="text-gray-500 text-xs leading-snug mt-0.5">{isRTL ? c.purposeAr : c.purpose}</p>
                </div>
              </motion.button>
            ))}
          </motion.div>
        </div>

        {/* Why understanding matters + warning */}
        <div className="grid md:grid-cols-2 gap-4 mb-10">
          <div className="flex gap-3 p-4 bg-blue-50 rounded-2xl border border-blue-100">
            <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-blue-800 text-sm mb-1">
                {isRTL ? 'لماذا فهم مكونات القرص مهم؟' : 'Why Understanding Hard Drive Components Matters?'}
              </p>
              <p className="text-blue-700 text-xs leading-relaxed">
                {isRTL
                  ? 'أي تلف جسدي لهذه المكونات يمكن أن يؤدي إلى فقدان البيانات. يستخدم مهندسونا أدوات متخصصة وبيئة غرفة نظيفة لإصلاح أو استبدال الأجزاء المعطوبة.'
                  : 'Physical damage to any of these components can lead to data loss. Our engineers use specialized tools and a clean room environment to repair or replace faulty parts and recover your valuable data.'}
              </p>
            </div>
          </div>
          <div className="flex gap-3 p-4 bg-red-50 rounded-2xl border border-red-100">
            <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-red-800 text-sm mb-1">
                {isRTL ? 'تحذير مهم' : 'Important Warning'}
              </p>
              <p className="text-red-700 text-xs leading-relaxed">
                {isRTL
                  ? 'لا تحاول فتح أو إصلاح القرص الصلب بنفسك. حتى جزيء غبار واحد يمكن أن يتسبب في تلف دائم لرؤوس القراءة والأقراص.'
                  : 'Do not open or attempt to repair a hard drive yourself. Even a tiny dust particle can cause permanent damage to the read/write heads and platters.'}
              </p>
            </div>
          </div>
        </div>

        {/* Common problems */}
        <div>
          <h3 className="text-lg font-bold text-gray-900 mb-4">
            {isRTL ? 'المشاكل الشائعة حسب المكوّن' : 'Common Problems by Component'}
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {commonProblems.map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="bg-gray-50 border border-gray-200 rounded-2xl p-4 text-center"
              >
                <div className="text-2xl mb-2">{p.icon}</div>
                <p className="font-semibold text-gray-800 text-xs mb-1">{isRTL ? p.ar : p.en}</p>
                <p className="text-gray-500 text-xs leading-relaxed">{isRTL ? p.descAr : p.descEn}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}