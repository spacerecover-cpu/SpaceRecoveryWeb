import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Shield, Code, FlaskConical, Microscope, Lock } from 'lucide-react';
import { useLanguage } from '../common/LanguageContext';

const equipment = [
  { icon: Cpu, name: 'PC-3000 Express', cat: 'ACE Lab', desc: 'Firmware repair, head mapping & sector imaging on SATA/IDE.', descAr: 'إصلاح البرامج الثابتة ورسم الرؤوس وتصوير القطاعات.', color: 'blue', badge: 'Pro' },
  { icon: Cpu, name: 'PC-3000 UDMA', cat: 'ACE Lab', desc: 'Firmware-level access for damaged SATA and PATA drives.', descAr: 'وصول على مستوى البرامج الثابتة للأقراص التالفة.', color: 'blue', badge: 'Certified' },
  { icon: Cpu, name: 'PC-3000 SAS', cat: 'ACE Lab', desc: 'High-speed SAS drives in servers and enterprise arrays.', descAr: 'أقراص SAS عالية السرعة في خوادم ومصفوفات المؤسسات.', color: 'indigo', badge: 'Enterprise' },
  { icon: Microscope, name: 'DeepSpar', cat: 'DeepSpar LLC', desc: 'Adaptive disk imaging for unstable and damaged drives.', descAr: 'تصوير قرص تكيفي للأقراص غير المستقرة والتالفة.', color: 'purple', badge: 'Imaging' },
  { icon: Cpu, name: 'MRT Pro', cat: 'MRT Lab', desc: 'HDD firmware modification and logical recovery toolkit.', descAr: 'مجموعة أدوات تعديل البرامج الثابتة والاسترداد المنطقي.', color: 'cyan', badge: 'Pro' },
  { icon: Cpu, name: 'DFL Pro', cat: 'Dolphin Data Lab', desc: 'Mechanical and logical failure repair and recovery.', descAr: 'إصلاح واسترداد الأعطال الميكانيكية والمنطقية.', color: 'teal', badge: 'Certified' },
  { icon: Microscope, name: 'HDD Surgery', cat: 'HDD Surgery Ltd', desc: 'Precision donor selection and platter transplant tools.', descAr: 'أدوات دقيقة لاختيار الأقراص المانحة وزرع الأقراص.', color: 'orange', badge: 'Specialist' },
  { icon: Code, name: 'UFS Explorer', cat: 'SysDev Labs', desc: 'Logical recovery for hundreds of file systems & RAID.', descAr: 'استرداد منطقي لمئات أنظمة الملفات وإعدادات RAID.', color: 'violet', badge: 'Software' },
  { icon: FlaskConical, name: 'Cellebrite UFED', cat: 'Cellebrite', desc: 'Leading forensic extraction for legal investigations.', descAr: 'استخراج جنائي رائد للتحقيقات القانونية.', color: 'red', badge: 'Forensics' },
  { icon: Lock, name: 'Passware Kit', cat: 'Passware', desc: 'Decryption and password recovery for protected drives.', descAr: 'فك التشفير واسترداد كلمة المرور للأقراص المحمية.', color: 'yellow', badge: 'Decryption' },
  { icon: FlaskConical, name: 'Autopsy', cat: 'Open Source', desc: 'Digital forensics platform for evidence analysis.', descAr: 'منصة جنائية رقمية لتحليل الأدلة.', color: 'red', badge: 'Forensics' },
  { icon: Shield, name: 'ISO Clean Room Class 100', cat: 'In-House Lab', desc: 'Dust-free environment for platter-level operations.', descAr: 'بيئة خالية من الغبار لعمليات مستوى القرص.', color: 'emerald', badge: 'ISO 27001' },
];

const colorGrad = {
  blue: 'from-blue-500 to-blue-700', indigo: 'from-indigo-500 to-indigo-700',
  purple: 'from-purple-500 to-purple-700', cyan: 'from-cyan-500 to-cyan-700',
  teal: 'from-teal-500 to-teal-700', orange: 'from-orange-500 to-orange-700',
  violet: 'from-violet-500 to-violet-700', red: 'from-red-500 to-red-700',
  yellow: 'from-yellow-500 to-yellow-600', emerald: 'from-emerald-500 to-emerald-700',
};

const badgeColor = {
  'Pro': 'bg-blue-100 text-blue-700', 'Certified': 'bg-green-100 text-green-700',
  'Enterprise': 'bg-purple-100 text-purple-700', 'Imaging': 'bg-indigo-100 text-indigo-700',
  'Forensics': 'bg-red-100 text-red-700', 'Specialist': 'bg-orange-100 text-orange-700',
  'Software': 'bg-cyan-100 text-cyan-700', 'Decryption': 'bg-yellow-100 text-yellow-700',
  'ISO 27001': 'bg-emerald-100 text-emerald-700',
};

export default function HDDEquipment() {
  const { isRTL } = useLanguage();
  return (
    <section className="py-20 bg-white" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container mx-auto px-4">
        <motion.div className="text-center mb-14" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <span className="inline-block px-4 py-1.5 bg-purple-100 text-purple-700 rounded-full text-sm font-semibold mb-4">
            {isRTL ? 'المعدات المتخصصة' : 'Professional Equipment'}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {isRTL ? 'معدات مختبر الاسترداد' : 'Recovery Laboratory Equipment'}
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            {isRTL
              ? 'نستخدم أحدث الأدوات المهنية المتاحة عالمياً لضمان أعلى معدلات نجاح ممكنة.'
              : 'We use the latest professional tools available globally to ensure the highest possible success rates.'}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {equipment.map((eq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              className="flex items-center gap-4 bg-gray-50 border border-gray-200 rounded-2xl px-5 py-4 shadow-sm hover:shadow-md hover:border-gray-300 transition-all group"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${colorGrad[eq.color]} flex items-center justify-center flex-shrink-0 shadow group-hover:scale-110 transition-transform`}>
                <eq.icon className="w-6 h-6 text-white" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                  <p className="font-bold text-gray-900 text-sm">{eq.name}</p>
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${badgeColor[eq.badge] || 'bg-gray-100 text-gray-600'}`}>{eq.badge}</span>
                </div>
                <p className="text-gray-400 text-xs truncate">{eq.cat}</p>
                <p className="text-gray-500 text-xs leading-relaxed mt-0.5">{isRTL ? eq.descAr : eq.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}