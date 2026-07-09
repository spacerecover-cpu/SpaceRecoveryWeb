import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, AlertCircle, HelpCircle } from 'lucide-react';
import { useLanguage } from '../common/LanguageContext';

const items = [
  { en: 'Deleted Files', ar: 'ملفات محذوفة', status: 'yes', note: 'Usually Recoverable', noteAr: 'قابلة للاسترداد عادةً' },
  { en: 'Formatted Drive', ar: 'قرص منسّق', status: 'yes', note: 'Usually Recoverable', noteAr: 'قابلة للاسترداد عادةً' },
  { en: 'Clicking Drive', ar: 'قرص يطقطق', status: 'often', note: 'Often Recoverable', noteAr: 'قابلة للاسترداد غالباً' },
  { en: 'PCB Failure', ar: 'فشل لوحة الدوائر', status: 'yes', note: 'Recoverable', noteAr: 'قابلة للاسترداد' },
  { en: 'Water Damage', ar: 'تلف بالمياه', status: 'often', note: 'Recoverable', noteAr: 'قابلة للاسترداد' },
  { en: 'Fire Damage', ar: 'تلف بالحريق', status: 'depends', note: 'Depends on Damage Level', noteAr: 'تعتمد على مستوى التلف' },
  { en: 'Overwritten Data', ar: 'بيانات مكتوبة فوقها', status: 'limited', note: 'Limited Recovery', noteAr: 'استرداد محدود' },
  { en: 'Bad Sectors', ar: 'قطاعات تالفة', status: 'yes', note: 'Usually Recoverable', noteAr: 'قابلة للاسترداد عادةً' },
  { en: 'Head Crash', ar: 'تعطل الرأس', status: 'often', note: 'Often Recoverable', noteAr: 'قابلة للاسترداد غالباً' },
  { en: 'Motor Failure', ar: 'فشل المحرك', status: 'often', note: 'Often Recoverable', noteAr: 'قابلة للاسترداد غالباً' },
  { en: 'Firmware Corruption', ar: 'تلف البرامج الثابتة', status: 'yes', note: 'Recoverable with PC-3000', noteAr: 'قابلة للاسترداد مع PC-3000' },
  { en: 'Power Surge', ar: 'ارتفاع مفاجئ في التيار', status: 'often', note: 'Depends on Component Damage', noteAr: 'يعتمد على تلف المكونات' },
];

const statusConfig = {
  yes: { icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-200', badge: 'bg-green-100 text-green-700' },
  often: { icon: CheckCircle, color: 'text-blue-500', bg: 'bg-blue-50', border: 'border-blue-200', badge: 'bg-blue-100 text-blue-700' },
  depends: { icon: AlertCircle, color: 'text-yellow-600', bg: 'bg-yellow-50', border: 'border-yellow-200', badge: 'bg-yellow-100 text-yellow-700' },
  limited: { icon: HelpCircle, color: 'text-orange-500', bg: 'bg-orange-50', border: 'border-orange-200', badge: 'bg-orange-100 text-orange-700' },
};

export default function HDDRecoverability() {
  const { isRTL } = useLanguage();
  return (
    <section className="py-20 bg-gray-50" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container mx-auto px-4">
        <motion.div className="text-center mb-14" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <span className="inline-block px-4 py-1.5 bg-green-100 text-green-700 rounded-full text-sm font-semibold mb-4">
            {isRTL ? 'هل يمكن استرداد بياناتك؟' : 'Can My Data Be Recovered?'}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {isRTL ? 'دليل إمكانية الاسترداد' : 'Data Recovery Possibility Guide'}
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            {isRTL
              ? 'كل حالة تستلزم تقييماً متخصصاً. ما يبدو مستحيلاً قد يكون ممكناً بالأدوات المناسبة.'
              : 'Every case requires professional evaluation. What seems impossible may be achievable with the right tools.'}
          </p>
        </motion.div>
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
            <div className="grid grid-cols-3 bg-gray-800 text-white text-sm font-semibold">
              <div className="px-6 py-3">{isRTL ? 'نوع المشكلة' : 'Issue Type'}</div>
              <div className="px-6 py-3 text-center">{isRTL ? 'إمكانية الاسترداد' : 'Recoverability'}</div>
              <div className="px-6 py-3 text-center">{isRTL ? 'الحالة' : 'Status'}</div>
            </div>
            {items.map((item, i) => {
              const cfg = statusConfig[item.status];
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.04 }}
                  className={`grid grid-cols-3 border-b border-gray-50 last:border-0 ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'} hover:bg-blue-50/30 transition-colors`}
                >
                  <div className="px-6 py-4 font-semibold text-gray-800 text-sm">{isRTL ? item.ar : item.en}</div>
                  <div className="px-6 py-4 flex justify-center">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${cfg.badge}`}>
                      <cfg.icon className="w-3 h-3" />
                      {isRTL ? item.noteAr : item.note}
                    </span>
                  </div>
                  <div className="px-6 py-4 flex justify-center">
                    <cfg.icon className={`w-5 h-5 ${cfg.color}`} />
                  </div>
                </motion.div>
              );
            })}
          </div>
          <p className="text-center text-gray-500 text-sm mt-4">
            {isRTL
              ? '* جميع الحالات تستلزم تقييماً مجانياً من متخصص قبل الحكم على إمكانية الاسترداد.'
              : '* All cases require a professional evaluation before determining recovery possibility.'}
          </p>
        </div>
      </div>
    </section>
  );
}