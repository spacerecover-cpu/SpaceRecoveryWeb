import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Lock, Shield, Search, AlertTriangle, Eye, FileSearch,
  CheckCircle, ArrowRight, Bug, Server
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { createPageUrl } from '@/utils';
import { useLanguage } from '../components/common/LanguageContext';

const services = [
  {
    icon: Search,
    title: 'Security Audits',
    titleAr: 'تدقيق الأمان',
    description: 'Comprehensive security assessments to identify vulnerabilities in your systems.',
    descriptionAr: 'تقييمات أمنية شاملة لتحديد الثغرات في أنظمتك.'
  },
  {
    icon: Bug,
    title: 'Penetration Testing',
    titleAr: 'اختبار الاختراق',
    description: 'Simulated cyber attacks to test your defenses and identify weaknesses.',
    descriptionAr: 'هجمات إلكترونية محاكاة لاختبار دفاعاتك وتحديد نقاط الضعف.'
  },
  {
    icon: AlertTriangle,
    title: 'Malware Analysis',
    titleAr: 'تحليل البرمجيات الخبيثة',
    description: 'Expert analysis of malicious software to understand threats and develop countermeasures.',
    descriptionAr: 'تحليل خبير للبرامج الضارة لفهم التهديدات وتطوير الإجراءات المضادة.'
  },
  {
    icon: Eye,
    title: 'Risk Assessment',
    titleAr: 'تقييم المخاطر',
    description: 'Identify and prioritize security risks based on potential business impact.',
    descriptionAr: 'تحديد وترتيب أولويات المخاطر الأمنية بناءً على التأثير المحتمل على الأعمال.'
  },
  {
    icon: Server,
    title: 'Network Security',
    titleAr: 'أمن الشبكات',
    description: 'Protect your network infrastructure from unauthorized access and attacks.',
    descriptionAr: 'حماية البنية التحتية لشبكتك من الوصول غير المصرح به والهجمات.'
  },
  {
    icon: FileSearch,
    title: 'Compliance Review',
    titleAr: 'مراجعة الامتثال',
    description: 'Ensure your organization meets security compliance requirements.',
    descriptionAr: 'تأكد من أن مؤسستك تلبي متطلبات الامتثال الأمني.'
  }
];

export default function CyberSecurity() {
  const { isRTL } = useLanguage();

  React.useEffect(() => {
    window.scrollTo(0, 0);

    document.title = 'Cyber Security Services Oman - Penetration Testing Muscat | Space Recovery';
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Professional cyber security services in Oman. Penetration testing, security audits, risk assessment in Muscat. Protect your business in Oman. +968 963 12346');
    } else {
      const meta = document.createElement('meta');
      meta.name = 'description';
      meta.content = 'Professional cyber security services in Oman. Penetration testing, security audits, risk assessment in Muscat. Protect your business in Oman. +968 963 12346';
      document.head.appendChild(meta);
    }

    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (!metaKeywords) {
      metaKeywords = document.createElement('meta');
      metaKeywords.name = 'keywords';
      document.head.appendChild(metaKeywords);
    }
    metaKeywords.setAttribute('content', 'cyber security Oman, penetration testing Muscat, security audit Oman, network security Muscat, cybersecurity services Oman, ethical hacking Muscat');
  }, []);

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Cyber Security Services",
    "description": "Comprehensive cyber security services for businesses in Oman.",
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
      <section className="bg-gradient-to-br from-orange-500 to-orange-700 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-orange-200 text-sm mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Lock className="w-4 h-4" />
              {isRTL ? 'حماية متقدمة' : 'Advanced Protection'}
            </motion.div>
            <motion.h1 
              className="text-4xl md:text-5xl font-bold text-white mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              {isRTL ? 'خدمات الأمن السيبراني' : 'Cyber Security Services'}
            </motion.h1>
            <motion.p 
              className="text-xl text-orange-100"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              {isRTL 
                ? 'حماية شاملة لبياناتك وأنظمتك من التهديدات السيبرانية'
                : 'Comprehensive protection for your data and systems from cyber threats'}
            </motion.p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="container mx-auto px-4 py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-xl transition-shadow"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="w-14 h-14 rounded-xl bg-orange-100 flex items-center justify-center mb-5">
                <service.icon className="w-7 h-7 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {isRTL ? service.titleAr : service.title}
              </h3>
              <p className="text-gray-600">
                {isRTL ? service.descriptionAr : service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4">
        <motion.div
          className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl p-12 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Shield className="w-16 h-16 text-white/20 mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-white mb-4">
            {isRTL ? 'هل أنت قلق بشأن أمنك السيبراني؟' : 'Concerned About Your Cyber Security?'}
          </h2>
          <p className="text-orange-100 mb-8 max-w-2xl mx-auto">
            {isRTL 
              ? 'احصل على تقييم أمني شامل من خبرائنا المعتمدين.'
              : 'Get a comprehensive security assessment from our certified experts.'}
          </p>
          <Button asChild size="lg" className="bg-white text-orange-600 hover:bg-orange-50">
            <Link to={createPageUrl('Contact')}>
              {isRTL ? 'طلب تقييم أمني' : 'Request Security Assessment'}
              <ArrowRight className={`w-5 h-5 ${isRTL ? 'mr-2 rotate-180' : 'ml-2'}`} />
            </Link>
          </Button>
        </motion.div>
      </section>
    </div>
    </>
  );
}