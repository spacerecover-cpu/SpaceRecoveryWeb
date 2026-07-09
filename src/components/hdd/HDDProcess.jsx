import React from 'react';
import { motion } from 'framer-motion';
import { Package, Search, Database, Shield } from 'lucide-react';
import { useLanguage } from '../common/LanguageContext';

const steps = [
  {
    icon: Package,
    en: 'Device Submission', ar: 'تسليم الجهاز',
    desc: 'Drop off your drive at our Muscat office or ship it securely. Our team registers and inspects the device.',
    descAr: 'سلّم قرصك في مكتبنا بمسقط أو أرسله بأمان. يقوم فريقنا بتسجيل الجهاز وفحصه.',
    color: 'blue'
  },
  {
    icon: Search,
    en: 'Quick Evaluation', ar: 'التقييم السريع',
    desc: 'Within hours, our engineers diagnose the exact failure mode and provide a transparent cost estimate — no surprises.',
    descAr: 'في غضون ساعات، يشخّص مهندسونا نوع الفشل بدقة ويقدمون تقديراً شفافاً للتكلفة.',
    color: 'indigo'
  },
  {
    icon: Database,
    en: 'Recovery & Verification', ar: 'الاسترداد والتحقق',
    desc: 'Using industry-grade tools in our ISO-certified clean room, we recover your data and verify file integrity.',
    descAr: 'باستخدام أدوات احترافية في غرفتنا النظيفة المعتمدة، نسترد بياناتك ونتحقق من سلامة الملفات.',
    color: 'purple'
  },
  {
    icon: Shield,
    en: 'Secure Data Delivery', ar: 'تسليم البيانات بأمان',
    desc: 'Recovered data delivered to your chosen secure media. Original device returned. No data = No charge.',
    descAr: 'يتم تسليم البيانات المستردة على وسيلة تخزين آمنة. إعادة الجهاز الأصلي. لا بيانات = لا رسوم.',
    color: 'green'
  },
];

const colorGrad = { blue: 'from-blue-500 to-blue-700', indigo: 'from-indigo-500 to-indigo-700', purple: 'from-purple-500 to-purple-700', green: 'from-green-500 to-green-700' };
const colorBorder = { blue: 'border-blue-200', indigo: 'border-indigo-200', purple: 'border-purple-200', green: 'border-green-200' };
const colorText = { blue: 'text-blue-600', indigo: 'text-indigo-600', purple: 'text-purple-600', green: 'text-green-600' };

export default function HDDProcess() {
  const { isRTL } = useLanguage();
  return (
    <section className="py-20 bg-white" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container mx-auto px-4">
        <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <span className="inline-block px-4 py-1.5 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold mb-4">
            {isRTL ? 'كيف نعمل' : 'How We Work'}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {isRTL ? 'عملية الاسترداد' : 'Our Recovery Process'}
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            {isRTL ? 'عملية شفافة وآمنة من البداية إلى النهاية.' : 'A transparent, secure, and proven process from submission to delivery.'}
          </p>
        </motion.div>

        <div className="relative max-w-5xl mx-auto">
          {/* Connector line */}
          <div className="hidden lg:block absolute top-14 left-1/2 -translate-x-1/2 w-[75%] h-0.5 bg-gradient-to-r from-blue-200 via-indigo-200 via-purple-200 to-green-200" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="relative"
              >
                <div className={`bg-white rounded-2xl border-2 ${colorBorder[step.color]} p-6 shadow-md hover:shadow-xl transition-shadow text-center`}>
                  <div className="flex justify-center mb-4 relative">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${colorGrad[step.color]} flex items-center justify-center shadow-lg`}>
                      <step.icon className="w-7 h-7 text-white" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-7 h-7 bg-white border-2 border-gray-200 rounded-full flex items-center justify-center text-xs font-bold text-gray-600 shadow">
                      {i + 1}
                    </div>
                  </div>
                  <h3 className={`font-bold text-lg mb-2 ${colorText[step.color]}`}>{isRTL ? step.ar : step.en}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{isRTL ? step.descAr : step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}