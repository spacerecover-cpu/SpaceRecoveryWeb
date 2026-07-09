import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, AlertTriangle, HardDrive, Zap, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { useLanguage } from '../common/LanguageContext';

const plans = [
  {
    icon: HardDrive,
    name: 'Logical Recovery',
    nameAr: 'استعادة منطقية',
    subtitle: 'Software Related Issues',
    subtitleAr: 'مشاكل البرمجيات',
    price: '30 – 90',
    currency: 'OMR*',
    color: 'border-blue-200 hover:border-blue-400',
    iconColor: 'from-blue-500 to-blue-600',
    badge: null,
    warning: 'Complex cases may exceed 100 OMR depending on severity',
    warningAr: 'الحالات المعقدة قد تتجاوز 100 ريال حسب الشدة',
    features: [
      { en: 'Deleted files', ar: 'ملفات محذوفة' },
      { en: 'Formatted drives', ar: 'أقراص مهيأة' },
      { en: 'Bad sectors', ar: 'قطاعات تالفة' },
      { en: 'Firmware issues', ar: 'مشاكل البرامج الثابتة' },
    ],
  },
  {
    icon: Zap,
    name: 'Physical Recovery',
    nameAr: 'استعادة فيزيائية',
    subtitle: 'Hardware Related Issues',
    subtitleAr: 'مشاكل الأجهزة',
    price: '100 – 400',
    currency: 'OMR*',
    color: 'border-purple-400 hover:border-purple-500 ring-2 ring-purple-300',
    iconColor: 'from-purple-500 to-purple-700',
    badge: 'Most Common',
    badgeAr: 'الأكثر طلبًا',
    warning: null,
    features: [
      { en: 'Not detected', ar: 'غير مكتشف' },
      { en: 'Clicking or strange noises', ar: 'أصوات نقر أو غريبة' },
      { en: 'Dropped or dead drives', ar: 'أقراص ساقطة أو ميتة' },
      { en: 'PCB/motor failure', ar: 'فشل PCB / المحرك' },
      { en: 'Water/fire damage', ar: 'أضرار الماء / النار' },
    ],
  },
  {
    icon: Star,
    name: 'Special Cases',
    nameAr: 'حالات خاصة',
    subtitle: 'Custom Pricing',
    subtitleAr: 'تسعير مخصص',
    price: 'Custom',
    currency: 'Pricing',
    color: 'border-orange-200 hover:border-orange-400',
    iconColor: 'from-orange-500 to-orange-600',
    badge: null,
    warning: null,
    features: [
      { en: 'RAID / Server / NAS', ar: 'RAID / خادم / NAS' },
      { en: 'Apple devices & SSDs', ar: 'أجهزة Apple وSSD' },
      { en: 'Smartphones & Tablets', ar: 'الهواتف والأجهزة اللوحية' },
      { en: 'Encrypted drives', ar: 'الأقراص المشفرة' },
      { en: 'Higher capacity drives', ar: 'أقراص سعة عالية' },
      { en: 'Monolithic & Helium-based media', ar: 'وسائط مونوليثية وهيليوم' },
    ],
  },
];

export default function PricingSection() {
  const { isRTL } = useLanguage();

  return (
    <section className="py-20 bg-gray-50" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <motion.span
            className="inline-block px-4 py-1.5 bg-green-100 text-green-700 rounded-full text-sm font-semibold mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            {isRTL ? 'الأسعار الشفافة' : 'Transparent Pricing'}
          </motion.span>
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-3"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            {isRTL ? 'أسعار شفافة بدون رسوم خفية' : 'Transparent pricing with no hidden fees'}
          </motion.h2>
          <motion.p
            className="text-gray-500 max-w-xl mx-auto mb-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            {isRTL
              ? 'تعتمد الأسعار على نوع الوسيط ومستوى الضرر والتعقيد والتشفير والإلحاح'
              : 'Prices depend on media type, damage level, complexity, encryption & urgency'}
          </motion.p>
          <motion.div
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-amber-50 border border-amber-200 rounded-xl text-amber-700 text-sm font-medium"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            💰 {isRTL ? 'رسوم التقييم: 5 ريال عماني (غير قابلة للاسترداد)' : 'Evaluation Fee: 5 OMR (non-refundable)'}
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              className={`relative bg-white rounded-2xl border-2 ${plan.color} p-8 flex flex-col transition-all duration-300 shadow-sm hover:shadow-xl`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
            >
              {plan.badge && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 bg-purple-600 text-white text-xs font-bold rounded-full shadow">
                  {isRTL ? plan.badgeAr : plan.badge}
                </div>
              )}

              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${plan.iconColor} flex items-center justify-center mb-5 shadow`}>
                <plan.icon className="w-7 h-7 text-white" />
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-1">
                {isRTL ? plan.nameAr : plan.name}
              </h3>
              <p className="text-gray-400 text-xs mb-4">{isRTL ? plan.subtitleAr : plan.subtitle}</p>

              <div className="flex items-end gap-1 mb-6">
                <span className="text-3xl font-extrabold text-gray-900">{plan.price}</span>
                <span className="text-gray-500 font-medium mb-1 text-sm">{plan.currency}</span>
              </div>

              <ul className="space-y-3 mb-4 flex-1">
                {plan.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-gray-600">
                    <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                    {isRTL ? f.ar : f.en}
                  </li>
                ))}
              </ul>

              {plan.warning && (
                <div className="flex items-start gap-2 p-3 bg-amber-50 border border-amber-200 rounded-lg mb-4 text-xs text-amber-700">
                  <AlertTriangle className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
                  {isRTL ? plan.warningAr : plan.warning}
                </div>
              )}

              <Link
                to={createPageUrl('Contact')}
                className="block text-center py-3 rounded-xl border-2 border-blue-600 text-blue-600 font-semibold hover:bg-blue-600 hover:text-white transition-colors mt-auto"
              >
                {isRTL ? 'احصل على عرض سعر' : 'Get a Quote'}
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Bottom notes */}
        <motion.div
          className="mt-10 max-w-2xl mx-auto space-y-3"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <div className="bg-white border border-gray-200 rounded-xl p-5 text-sm text-gray-600 space-y-2">
            <p>• {isRTL ? 'جميع الأسعار لا تشمل ضريبة القيمة المضافة 5%' : 'All prices are exclusive of 5% VAT'}</p>
            <p>• {isRTL ? 'السعر النهائي يعتمد على التعقيد والوقت المطلوب' : 'Final price depends on complexity and time required'}</p>
            <p>• {isRTL ? 'الأجهزة التي تم التلاعب بها قد تتحمل رسومًا إضافية' : 'Tampered devices may incur additional charges'}</p>
          </div>
          <div className="flex items-start gap-2.5 p-4 bg-red-50 border border-red-200 rounded-xl text-sm text-red-700">
            <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />
            {isRTL
              ? '⚠️ الأجهزة التي فُتحت أو تم التلاعب بها قبل التسليم قد تخضع لرسوم أعلى أو قد تكون غير قابلة للاسترداد.'
              : '⚠️ Devices opened or tampered with before submission may be subject to higher fees or may be unrecoverable.'}
          </div>
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-green-50 border border-green-200 rounded-xl text-green-700 text-sm font-medium">
              <CheckCircle className="w-4 h-4" />
              {isRTL
                ? 'ضمان: لا بيانات مستعادة = لا تدفع شيئًا — صفر مخاطر مالية'
                : 'Guarantee: No data recovered = you pay nothing — zero financial risk'}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}