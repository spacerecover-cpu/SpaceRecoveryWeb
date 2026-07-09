import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Trash2, Shield, FileCheck, CheckCircle, ArrowRight,
  HardDrive, Server, Smartphone, Lock
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { createPageUrl } from '@/utils';
import { useLanguage } from '../components/common/LanguageContext';

const methods = [
  {
    icon: HardDrive,
    title: 'Secure Wiping',
    titleAr: 'المسح الآمن',
    description: 'DoD 5220.22-M compliant multi-pass overwriting that makes data irrecoverable.',
    descriptionAr: 'الكتابة الفوقية متعددة التمريرات المتوافقة مع DoD 5220.22-M التي تجعل البيانات غير قابلة للاسترداد.'
  },
  {
    icon: Trash2,
    title: 'Physical Destruction',
    titleAr: 'التدمير المادي',
    description: 'Complete physical destruction through shredding or degaussing for maximum security.',
    descriptionAr: 'التدمير المادي الكامل من خلال التقطيع أو إزالة المغناطيسية لأقصى درجات الأمان.'
  },
  {
    icon: FileCheck,
    title: 'Certificates Provided',
    titleAr: 'شهادات مقدمة',
    description: 'Official certificates of destruction for compliance and audit requirements.',
    descriptionAr: 'شهادات رسمية للتدمير لمتطلبات الامتثال والتدقيق.'
  }
];

const deviceTypes = [
  'Hard Disk Drives (HDD)',
  'Solid State Drives (SSD)',
  'RAID Arrays & Servers',
  'USB Flash Drives',
  'Memory Cards',
  'Mobile Phones & Tablets',
  'Backup Tapes',
  'Optical Media (CD/DVD)'
];

export default function DataDestruction() {
  const { isRTL } = useLanguage();

  React.useEffect(() => {
    window.scrollTo(0, 0);

    document.title = 'Secure Data Destruction Services Oman - Certified Wiping Muscat | Space Recovery';
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Certified data destruction and secure data wiping services in Oman. DoD 5220.22-M compliant. Physical destruction available. Muscat, Oman. +968 963 12346');
    } else {
      const meta = document.createElement('meta');
      meta.name = 'description';
      meta.content = 'Certified data destruction and secure data wiping services in Oman. DoD 5220.22-M compliant. Physical destruction available. Muscat, Oman. +968 963 12346';
      document.head.appendChild(meta);
    }

    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (!metaKeywords) {
      metaKeywords = document.createElement('meta');
      metaKeywords.name = 'keywords';
      document.head.appendChild(metaKeywords);
    }
    metaKeywords.setAttribute('content', 'data destruction Oman, secure data wiping Muscat, hard drive destruction Oman, data sanitization Muscat, certified data destruction Oman');
  }, []);

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Data Destruction Services",
    "description": "Certified data destruction services in Oman with DoD compliance.",
    "provider": {"@type": "LocalBusiness", "name": "Space Data Recovery", "address": {"@type": "PostalAddress", "addressLocality": "Muscat", "addressCountry": "OM"}},
    "areaServed": {"@type": "Country", "name": "Oman"}
  };

  return (
    <>
      <script type="application/ld+json">
        {JSON.stringify(schemaData)}
      </script>
      <div className="pt-24 pb-20" dir={isRTL ? 'rtl' : 'ltr'}>
        {/* Hero */}
      <section className="bg-gradient-to-br from-red-600 to-red-800 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-red-200 text-sm mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Shield className="w-4 h-4" />
              {isRTL ? 'معتمد وآمن' : 'Certified & Secure'}
            </motion.div>
            <motion.h1 
              className="text-4xl md:text-5xl font-bold text-white mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              {isRTL ? 'خدمات إتلاف البيانات' : 'Data Destruction Services'}
            </motion.h1>
            <motion.p 
              className="text-xl text-red-100"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              {isRTL 
                ? 'إزالة البيانات بشكل دائم وآمن مع شهادات التدمير للامتثال'
                : 'Permanently and securely destroy data with certificates of destruction for compliance'}
            </motion.p>
          </div>
        </div>
      </section>

      {/* Methods */}
      <section className="container mx-auto px-4 py-20">
        <div className="grid md:grid-cols-3 gap-8">
          {methods.map((method, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-2xl border border-gray-100 p-8 text-center hover:shadow-xl transition-shadow"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="w-16 h-16 rounded-xl bg-red-100 flex items-center justify-center mx-auto mb-6">
                <method.icon className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                {isRTL ? method.titleAr : method.title}
              </h3>
              <p className="text-gray-600">
                {isRTL ? method.descriptionAr : method.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Device Types */}
      <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              {isRTL ? 'أنواع الأجهزة' : 'Supported Devices'}
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {deviceTypes.map((device, index) => (
              <div key={index} className="flex items-center gap-2 p-4 bg-white rounded-xl">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span className="text-gray-700 text-sm">{device}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 py-20">
        <motion.div
          className="bg-gradient-to-r from-red-600 to-red-700 rounded-2xl p-12 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Lock className="w-16 h-16 text-white/20 mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-white mb-4">
            {isRTL ? 'هل تحتاج إلى تدمير بيانات آمن؟' : 'Need Secure Data Destruction?'}
          </h2>
          <p className="text-red-100 mb-8 max-w-2xl mx-auto">
            {isRTL 
              ? 'تواصل معنا للحصول على عرض سعر وشهادة تدمير معتمدة.'
              : 'Contact us for a quote and certified destruction certificate.'}
          </p>
          <Button asChild size="lg" className="bg-white text-red-600 hover:bg-red-50">
            <Link to={createPageUrl('Contact')}>
              {isRTL ? 'طلب عرض سعر' : 'Request Quote'}
              <ArrowRight className={`w-5 h-5 ${isRTL ? 'mr-2 rotate-180' : 'ml-2'}`} />
            </Link>
          </Button>
        </motion.div>
      </section>
    </div>
    </>
  );
}