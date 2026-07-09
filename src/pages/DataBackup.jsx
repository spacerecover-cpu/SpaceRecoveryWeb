import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Database, Cloud, Server, RefreshCw, Shield, Clock,
  CheckCircle, ArrowRight, HardDrive
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { createPageUrl } from '@/utils';
import { useLanguage } from '../components/common/LanguageContext';

const solutions = [
  {
    icon: Cloud,
    title: 'Cloud Backup',
    titleAr: 'النسخ السحابي',
    description: 'Secure, automated cloud backup solutions with encryption and redundancy.',
    descriptionAr: 'حلول نسخ احتياطي سحابية آمنة وآلية مع التشفير والتكرار.'
  },
  {
    icon: Server,
    title: 'On-Premise Solutions',
    titleAr: 'حلول داخلية',
    description: 'Local backup infrastructure for organizations requiring data sovereignty.',
    descriptionAr: 'بنية تحتية للنسخ الاحتياطي المحلي للمؤسسات التي تتطلب سيادة البيانات.'
  },
  {
    icon: RefreshCw,
    title: 'Disaster Recovery',
    titleAr: 'التعافي من الكوارث',
    description: 'Comprehensive disaster recovery planning and implementation.',
    descriptionAr: 'تخطيط وتنفيذ شامل للتعافي من الكوارث.'
  },
  {
    icon: Clock,
    title: 'Automated Backups',
    titleAr: 'النسخ التلقائي',
    description: 'Set-and-forget automated backup schedules for peace of mind.',
    descriptionAr: 'جداول نسخ احتياطي آلية للطمأنينة.'
  }
];

const features = [
  '256-bit AES Encryption',
  'Incremental Backups',
  'Version Control',
  'Cross-Platform Support',
  '99.9% Uptime SLA',
  '24/7 Monitoring'
];

export default function DataBackup() {
  const { isRTL } = useLanguage();

  React.useEffect(() => {
    window.scrollTo(0, 0);

    document.title = 'Data Backup Solutions Oman - Cloud & Enterprise Backup Muscat | Space Recovery';
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Enterprise data backup and disaster recovery solutions in Oman. Cloud and on-premise backup services in Muscat. Protect your business data in Oman. +968 963 12346');
    } else {
      const meta = document.createElement('meta');
      meta.name = 'description';
      meta.content = 'Enterprise data backup and disaster recovery solutions in Oman. Cloud and on-premise backup services in Muscat. Protect your business data in Oman. +968 963 12346';
      document.head.appendChild(meta);
    }

    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (!metaKeywords) {
      metaKeywords = document.createElement('meta');
      metaKeywords.name = 'keywords';
      document.head.appendChild(metaKeywords);
    }
    metaKeywords.setAttribute('content', 'data backup Oman, cloud backup Muscat, disaster recovery Oman, enterprise backup Muscat, automated backup Oman, backup solutions Muscat');
  }, []);

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Data Backup Solutions",
    "description": "Enterprise-grade data backup and disaster recovery solutions in Oman.",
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
      <section className="bg-gradient-to-br from-teal-500 to-teal-700 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-teal-200 text-sm mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Database className="w-4 h-4" />
              {isRTL ? 'حلول مؤسسية' : 'Enterprise Solutions'}
            </motion.div>
            <motion.h1 
              className="text-4xl md:text-5xl font-bold text-white mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              {isRTL ? 'خدمات النسخ الاحتياطي' : 'Data Backup Services'}
            </motion.h1>
            <motion.p 
              className="text-xl text-teal-100"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              {isRTL 
                ? 'حماية بياناتك الحرجة مع حلول النسخ الاحتياطي المؤسسية'
                : 'Protect your critical data with enterprise-grade backup solutions'}
            </motion.p>
          </div>
        </div>
      </section>

      {/* Solutions */}
      <section className="container mx-auto px-4 py-20">
        <div className="grid md:grid-cols-2 gap-8">
          {solutions.map((solution, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-2xl border border-gray-100 p-8 hover:shadow-xl transition-shadow"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="w-14 h-14 rounded-xl bg-teal-100 flex items-center justify-center mb-5">
                <solution.icon className="w-7 h-7 text-teal-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {isRTL ? solution.titleAr : solution.title}
              </h3>
              <p className="text-gray-600">
                {isRTL ? solution.descriptionAr : solution.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              {isRTL ? 'الميزات' : 'Features'}
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-3xl mx-auto">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center gap-3 p-4 bg-white rounded-xl">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span className="text-gray-700">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 py-20">
        <motion.div
          className="bg-gradient-to-r from-teal-500 to-teal-600 rounded-2xl p-12 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Shield className="w-16 h-16 text-white/20 mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-white mb-4">
            {isRTL ? 'هل بياناتك محمية؟' : 'Is Your Data Protected?'}
          </h2>
          <p className="text-teal-100 mb-8 max-w-2xl mx-auto">
            {isRTL 
              ? 'دعنا نساعدك في إعداد حل نسخ احتياطي موثوق لعملك.'
              : 'Let us help you set up a reliable backup solution for your business.'}
          </p>
          <Button asChild size="lg" className="bg-white text-teal-600 hover:bg-teal-50">
            <Link to={createPageUrl('Contact')}>
              {isRTL ? 'احصل على استشارة' : 'Get Consultation'}
              <ArrowRight className={`w-5 h-5 ${isRTL ? 'mr-2 rotate-180' : 'ml-2'}`} />
            </Link>
          </Button>
        </motion.div>
      </section>
    </div>
    </>
  );
}