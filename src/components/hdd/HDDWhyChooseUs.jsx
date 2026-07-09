import React from 'react';
import { motion } from 'framer-motion';
import { Award, Shield, Lock, DollarSign, Wrench, Wind, Zap, Database } from 'lucide-react';
import { useLanguage } from '../common/LanguageContext';

const features = [
  { icon: Award, en: 'Expert Certified Engineers', ar: 'مهندسون خبراء ومعتمدون', desc: 'PC-3000, DFL & MRT certified with 10+ years experience.', descAr: 'معتمدون من PC-3000 وDFL وMRT بخبرة أكثر من 10 سنوات.', color: 'blue' },
  { icon: Shield, en: 'ISO Certified Laboratory', ar: 'مختبر معتمد ISO', desc: 'Class-100 clean room meeting ISO 27001 standards.', descAr: 'غرفة نظيفة Class-100 تستوفي معايير ISO 27001.', color: 'indigo' },
  { icon: DollarSign, en: 'No Data – No Charge', ar: 'لا بيانات - لا رسوم', desc: 'You only pay when we successfully recover your files.', descAr: 'تدفع فقط عند الاسترداد الناجح لملفاتك.', color: 'emerald' },
  { icon: Lock, en: '100% Secure & Confidential', ar: '100% آمن وسري', desc: 'Strict chain-of-custody protocols on every case.', descAr: 'بروتوكولات صارمة لسلسلة الحراسة في كل حالة.', color: 'purple' },
  { icon: Wrench, en: 'Advanced Recovery Equipment', ar: 'معدات استرداد متقدمة', desc: 'PC-3000, DeepSpar, MRT, DFL — every platform covered.', descAr: 'PC-3000 وDeepSpar وMRT وDFL — كل منصة مغطاة.', color: 'cyan' },
  { icon: Wind, en: 'Professional Clean Room', ar: 'غرفة نظيفة احترافية', desc: 'Contamination-controlled environment for safe platter work.', descAr: 'بيئة مُتحكَّم بها لعمليات الأقراص الآمنة.', color: 'teal' },
  { icon: Zap, en: 'Emergency 24/7 Service', ar: 'خدمة طارئة 24/7', desc: 'Round-the-clock priority service for critical data.', descAr: 'خدمة أولوية على مدار الساعة للبيانات الحرجة.', color: 'orange' },
  { icon: Database, en: 'Large Donor Drive Inventory', ar: 'مخزون ضخم من الأقراص المانحة', desc: 'Thousands of compatible donor drives for head & PCB transplants.', descAr: 'آلاف الأقراص المانحة المتوافقة لزرع الرؤوس ولوحات الدوائر.', color: 'violet' },
];

const iconColor = {
  blue: 'from-blue-500 to-blue-700',
  indigo: 'from-indigo-500 to-indigo-700',
  emerald: 'from-emerald-500 to-emerald-700',
  purple: 'from-purple-500 to-purple-700',
  cyan: 'from-cyan-500 to-cyan-700',
  teal: 'from-teal-500 to-teal-700',
  orange: 'from-orange-500 to-orange-700',
  violet: 'from-violet-500 to-violet-700',
};

export default function HDDWhyChooseUs() {
  const { isRTL } = useLanguage();

  return (
    <section className="py-20 bg-gray-50" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container mx-auto px-4">
        <motion.div className="text-center mb-14" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <span className="inline-block px-4 py-1.5 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold mb-4">
            {isRTL ? 'لماذا تختارنا' : 'Why Choose Us'}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {isRTL ? 'لماذا تختار Space Data Recovery' : 'Why Choose Space Data Recovery'}
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            {isRTL
              ? 'نجمع بين التقنية المتقدمة والخبرة المعتمدة والالتزام الكامل بخصوصية بياناتك.'
              : 'Advanced technology, certified expertise, and an unwavering commitment to your data privacy.'}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -6 }}
              className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 hover:shadow-xl transition-all group"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${iconColor[f.color]} flex items-center justify-center mb-4 shadow-md group-hover:scale-110 transition-transform`}>
                <f.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-bold text-gray-900 text-sm mb-2">{isRTL ? f.ar : f.en}</h3>
              <p className="text-gray-500 text-xs leading-relaxed">{isRTL ? f.descAr : f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}