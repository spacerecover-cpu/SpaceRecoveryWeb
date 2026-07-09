import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Zap, DollarSign, Phone } from 'lucide-react';
import { useLanguage } from '../common/LanguageContext';
import DiagnosticWizardModal from '../common/DiagnosticWizardModal';
import PriceEstimatorModal from '../common/PriceEstimatorModal';

export default function GetQuoteBanner() {
  const { isRTL } = useLanguage();
  const [diagOpen, setDiagOpen] = useState(false);
  const [priceOpen, setPriceOpen] = useState(false);

  const cards = [
    {
      icon: Zap,
      titleEn: 'Diagnose Now',
      titleAr: 'تشخيص الآن',
      descEn: 'Find out your data recovery chances for free in 2 minutes.',
      descAr: 'اكتشف فرص استعادة بياناتك مجاناً في دقيقتين.',
      badgeEn: 'Completely Free',
      badgeAr: 'مجاني تماماً',
      bg: 'from-blue-500 to-blue-700',
      onClick: () => setDiagOpen(true),
    },
    {
      icon: DollarSign,
      titleEn: 'Price Estimate',
      titleAr: 'تقدير السعر',
      descEn: 'Get an instant pricing estimate for your recovery service.',
      descAr: 'احصل على تقدير فوري للسعر لخدمة الاسترداد الخاصة بك.',
      badgeEn: 'No Hidden Fees',
      badgeAr: 'لا رسوم مخفية',
      bg: 'from-emerald-500 to-teal-600',
      onClick: () => setPriceOpen(true),
    },
    {
      icon: Phone,
      titleEn: 'Contact Us',
      titleAr: 'تواصل معنا',
      descEn: 'Talk directly to our experts for immediate assistance.',
      descAr: 'تحدث مباشرة مع خبرائنا للحصول على مساعدة فورية.',
      badgeEn: 'Available 24/7',
      badgeAr: 'متاح 24/7',
      bg: 'from-purple-500 to-purple-700',
      isLink: true,
      href: '/Contact',
    },
  ];

  return (
    <section className="py-20 bg-white" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container mx-auto px-4">

        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="inline-block px-4 py-1.5 bg-blue-100 text-blue-600 rounded-full text-sm font-semibold mb-4">
            {isRTL ? 'ابدأ اليوم' : 'Get Started Today'}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            {isRTL ? 'كيف تريد المتابعة؟' : 'How Would You Like to Proceed?'}
          </h2>
          <p className="text-gray-500 max-w-lg mx-auto">
            {isRTL
              ? 'اختر ما يناسبك — تشخيص مجاني، تقدير السعر، أو تحدث إلينا مباشرة.'
              : 'Choose what works best for you — free diagnosis, price estimate, or talk to us directly.'}
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {cards.map((card, i) => {
            const content = (
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4, scale: 1.02 }}
                className={`bg-gradient-to-br ${card.bg} rounded-3xl p-8 flex flex-col items-center text-center cursor-pointer shadow-lg transition-shadow hover:shadow-xl`}
              >
                <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mb-5">
                  <card.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-white font-bold text-xl mb-2">
                  {isRTL ? card.titleAr : card.titleEn}
                </h3>
                <p className="text-white/80 text-sm leading-relaxed mb-6">
                  {isRTL ? card.descAr : card.descEn}
                </p>
                <span className="px-4 py-1.5 bg-white/20 text-white text-xs font-semibold rounded-full">
                  {isRTL ? card.badgeAr : card.badgeEn}
                </span>
              </motion.div>
            );

            return card.isLink ? (
              <Link key={i} to={card.href}>{content}</Link>
            ) : (
              <div key={i} onClick={card.onClick}>{content}</div>
            );
          })}
        </div>

        <DiagnosticWizardModal open={diagOpen} onClose={() => setDiagOpen(false)} />
        <PriceEstimatorModal open={priceOpen} onClose={() => setPriceOpen(false)} />
      </div>
    </section>
  );
}