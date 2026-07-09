import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight, MessageCircle, RefreshCcw, Handshake, ShieldCheck,
  ArrowRightLeft, HardDrive
} from 'lucide-react';
import WorkflowTimeline from '../components/common/WorkflowTimeline';
import { Button } from '@/components/ui/button';
import { createPageUrl } from '@/utils';
import { useLanguage } from '../components/common/LanguageContext';

const transferServices = [
  {
    icon: MessageCircle,
    title: 'WhatsApp Transfer (Android to iOS)',
    titleAr: 'نقل واتساب (أندرويد إلى iOS)',
    description: 'Seamlessly transfer your WhatsApp chats, media, and documents from Android to iOS devices.',
    color: 'green'
  },
  {
    icon: ArrowRightLeft,
    title: 'Android to iPhone Data Transfer',
    titleAr: 'نقل البيانات من أندرويد إلى آيفون',
    description: 'Migrate contacts, photos, videos, messages, and apps from your Android to a new iPhone.',
    color: 'blue'
  },
  {
    icon: ArrowRightLeft,
    title: 'iPhone to Android Data Transfer',
    titleAr: 'نقل البيانات من آيفون إلى أندرويد',
    description: 'Transfer your essential data including contacts, calendar, and media from iPhone to Android.',
    color: 'purple'
  },
  {
    icon: ArrowRightLeft,
    title: 'iPhone to iPhone Data Transfer',
    titleAr: 'نقل البيانات من آيفون إلى آيفون',
    description: 'Complete data migration from one iPhone to another, ensuring all data is perfectly replicated.',
    color: 'gray'
  },
  {
    icon: ArrowRightLeft,
    title: 'Android to Android Data Transfer',
    titleAr: 'نقل البيانات من أندرويد إلى أندرويد',
    description: 'Full data transfer, including apps and settings, from an old Android to a new Android device.',
    color: 'orange'
  },
  {
    icon: HardDrive,
    title: 'Full Device Data Transfer',
    titleAr: 'نقل بيانات الجهاز بالكامل',
    description: 'Comprehensive transfer of all data from any old device to a new one, across different platforms.',
    color: 'indigo'
  },
];

const transferProcess = [
  { step: 1, title: 'Consultation', titleAr: 'استشارة', description: 'Discuss your data transfer needs and device compatibility.' },
  { step: 2, title: 'Device Assessment', titleAr: 'تقييم الجهاز', description: 'Our experts assess your devices to determine the best transfer method.' },
  { step: 3, title: 'Secure Transfer', titleAr: 'نقل آمن', description: 'Data is securely transferred using specialized tools, ensuring integrity and privacy.' },
  { step: 4, title: 'Verification', titleAr: 'تحقق', description: 'Verify the successful transfer of all your data on the new device.' },
  { step: 5, title: 'Confirmation', titleAr: 'تأكيد', description: 'Confirm successful transfer, and data on the old device is securely handled or wiped per your request.' },
];

const colorClasses = {
  green: 'bg-green-100 text-green-600',
  blue: 'bg-blue-100 text-blue-600',
  purple: 'bg-purple-100 text-purple-600',
  gray: 'bg-gray-100 text-gray-600',
  orange: 'bg-orange-100 text-orange-600',
  indigo: 'bg-indigo-100 text-indigo-600',
};

export default function DataTransfer() {
  const { isRTL } = useLanguage();

  useEffect(() => {
    window.scrollTo(0, 0);

    // SEO: Update page metadata for Oman
    document.title = 'Data Transfer Services Oman - WhatsApp Transfer Muscat | Space Recovery';
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Data transfer services in Oman. WhatsApp transfer, Android to iOS, iPhone to Android migration in Muscat. Secure phone data transfer in Oman. +968 963 12346');
    } else {
      const meta = document.createElement('meta');
      meta.name = 'description';
      meta.content = 'Data transfer services in Oman. WhatsApp transfer, Android to iOS, iPhone to Android migration in Muscat. Secure phone data transfer in Oman. +968 963 12346';
      document.head.appendChild(meta);
    }

    // Open Graph tags
    let ogTitle = document.querySelector('meta[property="og:title"]');
    if (!ogTitle) {
      ogTitle = document.createElement('meta');
      ogTitle.setAttribute('property', 'og:title');
      document.head.appendChild(ogTitle);
    }
    ogTitle.setAttribute('content', 'Data Transfer Services Oman - WhatsApp & Phone Migration Muscat');

    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (!metaKeywords) {
      metaKeywords = document.createElement('meta');
      metaKeywords.name = 'keywords';
      document.head.appendChild(metaKeywords);
    }
    metaKeywords.setAttribute('content', 'data transfer Oman, WhatsApp transfer Muscat, Android to iOS Oman, iPhone to Android Muscat, phone migration Oman, data migration Muscat');

    ogTitle.setAttribute('content', 'Data Transfer Services Oman - WhatsApp & Phone Migration Muscat');

    let ogDescription = document.querySelector('meta[property="og:description"]');
    if (!ogDescription) {
      ogDescription = document.createElement('meta');
      ogDescription.setAttribute('property', 'og:description');
      document.head.appendChild(ogDescription);
    }
    ogDescription.setAttribute('content', 'Secure and seamless data migration for all your devices.');
  }, []);

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Data Transfer Services",
    "description": "Space Data Recovery offers expert data transfer services including WhatsApp, Android to iOS, iPhone to Android, iPhone to iPhone, and Android to Android data migration.",
    "serviceType": "Data Transfer",
    "provider": {
      "@type": "Organization",
      "name": "Space Data Recovery",
      "url": "https://www.spacedatarecovery.com"
    },
    "areaServed": {
      "@type": "Place",
      "name": "Oman"
    },
    "url": typeof window !== 'undefined' ? window.location.href : '',
    "potentialAction": {
      "@type": "CallAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": "https://api.whatsapp.com/send?phone=96896312347"
      },
      "actionOption": "Call"
    }
  };

  return (
    <div className="pt-24 pb-20" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* SEO Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify(schemaData)}
      </script>

      {/* Hero */}
      <section className="bg-gradient-to-br from-purple-600 to-indigo-800 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-purple-200 text-sm mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <ArrowRightLeft className="w-4 h-4" />
              {isRTL ? 'خدمة نقل البيانات' : 'Data Transfer Service'}
            </motion.div>
            <motion.h1
              className="text-4xl md:text-5xl font-bold text-white mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              {isRTL ? 'نقل بيانات آمن وسلس' : 'Secure & Seamless Data Transfer'}
            </motion.h1>
            <motion.p
              className="text-xl text-purple-100 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              {isRTL
                ? 'نقل جميع بياناتك بسهولة وأمان بين الأجهزة المختلفة، بما في ذلك محادثات واتساب'
                : 'Effortlessly and securely transfer all your data between different devices, including WhatsApp chats'}
            </motion.p>
            <motion.div
              className="flex flex-wrap justify-center gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <div className="flex items-center gap-2 text-white/80">
                <ShieldCheck className="w-5 h-5" />
                <span>{isRTL ? 'نقل آمن' : 'Secure Transfer'}</span>
              </div>
              <div className="flex items-center gap-2 text-white/80">
                <RefreshCcw className="w-5 h-5" />
                <span>{isRTL ? 'متوافق مع جميع الأجهزة' : 'Cross-Device Compatible'}</span>
              </div>
              <div className="flex items-center gap-2 text-white/80">
                <Handshake className="w-5 h-5" />
                <span>{isRTL ? 'خصوصية البيانات' : 'Data Privacy'}</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            {isRTL ? 'أنواع خدمات نقل البيانات' : 'Types of Data Transfer Services'}
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            {isRTL
              ? 'نقدم حلولاً شاملة لنقل البيانات بين مختلف أنظمة التشغيل والأجهزة'
              : 'We provide comprehensive solutions for data transfer across various operating systems and devices'}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {transferServices.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
            >
              <div className="block group bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-xl transition-all duration-300 h-full">
                <div className={`w-14 h-14 rounded-xl ${colorClasses[service.color]} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                  <service.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-purple-600 transition-colors">
                  {isRTL ? service.titleAr : service.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-purple-500 to-purple-600 text-white text-sm font-medium mb-4">
              {isRTL ? 'كيف نعمل' : 'How We Work'}
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {isRTL ? 'عملية نقل البيانات لدينا' : 'Our Data Transfer Process'}
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              {isRTL ? 'عملية منظمة وآمنة لضمان نقل بياناتك بسلاسة' : 'A structured and secure process to ensure your data is transferred smoothly'}
            </p>
          </motion.div>

          <WorkflowTimeline steps={transferProcess} color="purple" />
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 py-20">
        <motion.div
          className="bg-gradient-to-r from-purple-600 to-indigo-700 rounded-2xl p-12 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold text-white mb-4">
            {isRTL ? 'هل أنت مستعد لنقل بياناتك؟' : 'Ready for a Data Transfer?'}
          </h2>
          <p className="text-purple-100 mb-8 max-w-2xl mx-auto">
            {isRTL
              ? 'نحن هنا لنجعل عملية نقل البيانات سهلة وآمنة لك.'
              : 'We are here to make your data transfer process easy and secure.'}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button asChild size="lg" className="bg-white text-purple-600 hover:bg-purple-50">
              <Link to={createPageUrl('Contact')}>
                {isRTL ? 'تواصل معنا' : 'Contact Us'}
                <ArrowRight className={`w-5 h-5 ${isRTL ? 'mr-2 rotate-180' : 'ml-2'}`} />
              </Link>
            </Button>
            <a
              href="https://api.whatsapp.com/send?phone=96896312347"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-lg font-medium transition-colors"
            >
              {isRTL ? 'واتساب' : 'WhatsApp Us'}
            </a>
          </div>
        </motion.div>
      </section>
    </div>
  );
}