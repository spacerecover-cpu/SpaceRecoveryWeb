import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Microscope, HardDrive, CheckCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { useLanguage } from '../common/LanguageContext';

const steps = [
  {
    icon: Phone,
    number: '01',
    title: 'Device Submission',
    titleAr: 'تسليم الجهاز',
    description: 'Submit or courier your device to our advanced lab for detailed evaluation.',
    descriptionAr: 'أرسل جهازك أو أحضره إلى مختبرنا المتطور للتقييم التفصيلي.',
    color: 'from-blue-500 to-blue-600',
    note: null,
  },
  {
    icon: Microscope,
    number: '02',
    title: 'Media Evaluation',
    titleAr: 'تقييم الوسيط',
    description: 'Our engineers will inspect the device and provide a quote & report within 24 hours.',
    descriptionAr: 'يفحص مهندسونا الجهاز ويقدمون عرض سعر وتقريرًا خلال 24 ساعة.',
    color: 'from-purple-500 to-purple-600',
    note: null,
  },
  {
    icon: HardDrive,
    number: '03',
    title: 'Recovery & Verification',
    titleAr: 'الاستعادة والتحقق',
    description: 'Once you approve and make the advance payment, we\'ll begin recovery. You can verify the recovered data before final payment.',
    descriptionAr: 'بمجرد موافقتك وسداد الدفعة المقدمة، نبدأ عملية الاستعادة. يمكنك التحقق من البيانات المستردة قبل الدفع النهائي.',
    color: 'from-green-500 to-green-600',
    note: null,
  },
  {
    icon: CheckCircle,
    number: '04',
    title: 'Data Delivery',
    titleAr: 'تسليم البيانات',
    description: 'Bring your own backup drive or purchase one from us. Data is released only after 100% payment.',
    descriptionAr: 'أحضر قرص النسخ الاحتياطي الخاص بك أو اشترِ واحدًا منا. يتم تسليم البيانات فقط بعد الدفع الكامل 100%.',
    color: 'from-orange-500 to-orange-600',
    note: null,
  },
];

export default function HowItWorksSection() {
  const { isRTL } = useLanguage();

  return (
    <section className="py-20 bg-white" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container mx-auto px-4">
        <div className="text-center mb-14">
          <motion.span
            className="inline-block px-4 py-1.5 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            {isRTL ? 'كيف يعمل' : 'How It Works'}
          </motion.span>
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            {isRTL ? 'عملية بسيطة من 4 خطوات' : '4 Simple Steps to Recover Your Data'}
          </motion.h2>
          <motion.p
            className="text-gray-500 max-w-xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            {isRTL
              ? 'من أول اتصال إلى تسليم البيانات — شفافية كاملة بلا مفاجآت'
              : 'From first contact to data delivery — full transparency, no surprises'}
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {/* Connecting line on desktop — draws across */}
          <motion.div
            className="hidden lg:block absolute top-12 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-blue-200 via-purple-200 to-orange-200 z-0 origin-left"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.3 }}
          />

          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={index}
                className="relative flex flex-col items-center text-center"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.25 }}
              >
                {/* Icon Circle — pops in, then permanently shows color + icon */}
                <motion.div
                  className={`relative z-10 w-24 h-24 rounded-full bg-gradient-to-br ${step.color} flex items-center justify-center shadow-xl mb-5`}
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.25 + 0.2, type: 'spring', stiffness: 200, damping: 10 }}
                >
                  <Icon className="w-10 h-10 text-white" />
                  <span className="absolute -top-1 -right-1 w-7 h-7 bg-white rounded-full border-2 border-gray-100 flex items-center justify-center text-xs font-bold text-gray-700 shadow z-20">
                    {step.number}
                  </span>
                </motion.div>

                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {isRTL ? step.titleAr : step.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {isRTL ? step.descriptionAr : step.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          <Link
            to={createPageUrl('Contact')}
            className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold text-lg shadow-lg shadow-blue-500/25 transition-colors"
          >
            {isRTL ? 'أرسل جهازك الآن' : 'Submit Your Device Now'}
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}