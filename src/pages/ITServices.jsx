import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Settings, HardDrive, Shield, Mail, ArrowRight, 
  CheckCircle, Phone, MessageCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { createPageUrl } from '@/utils';
import { useLanguage } from '../components/common/LanguageContext';

const services = [
  {
    icon: HardDrive,
    title: 'OS Format & Installation',
    titleAr: 'تنسيق نظام التشغيل وتثبيته',
    description: 'Professional operating system installation and configuration for optimal performance. We support Windows, macOS, and Linux systems.',
    descriptionAr: 'تثبيت وتكوين احترافي لأنظمة التشغيل لتحقيق الأداء الأمثل. ندعم أنظمة Windows وmacOS وLinux.',
    features: ['Windows Installation', 'macOS Setup', 'Linux Configuration', 'Driver Installation', 'System Optimization'],
    featuresAr: ['تثبيت Windows', 'إعداد macOS', 'تكوين Linux', 'تثبيت التعريفات', 'تحسين النظام'],
  },
  {
    icon: Shield,
    title: 'Firewall & Security Setup',
    titleAr: 'إعداد جدار الحماية والأمان',
    description: 'Configuring robust firewalls and security measures to protect your systems from cyber threats and unauthorized access.',
    descriptionAr: 'تكوين جدران حماية قوية وإجراءات أمنية لحماية أنظمتك من التهديدات السيبرانية والوصول غير المصرح به.',
    features: ['Firewall Configuration', 'Antivirus Setup', 'Network Security', 'VPN Configuration', 'Security Audits'],
    featuresAr: ['تكوين جدار الحماية', 'إعداد مكافحة الفيروسات', 'أمن الشبكة', 'تكوين VPN', 'تدقيق الأمان'],
  },
  {
    icon: Mail,
    title: 'Email Configuration & Migration',
    titleAr: 'تكوين البريد الإلكتروني والترحيل',
    description: 'Seamless email setup and migration services for individuals and businesses. We handle Microsoft 365, Google Workspace, and custom email servers.',
    descriptionAr: 'خدمات إعداد وترحيل البريد الإلكتروني بسلاسة للأفراد والشركات. نتعامل مع Microsoft 365 وGoogle Workspace وخوادم البريد الإلكتروني المخصصة.',
    features: ['Microsoft 365 Setup', 'Google Workspace', 'Email Migration', 'Custom Email Servers', 'Spam Protection'],
    featuresAr: ['إعداد Microsoft 365', 'Google Workspace', 'ترحيل البريد الإلكتروني', 'خوادم بريد مخصصة', 'حماية البريد العشوائي'],
  },
];

export default function ITServices() {
  const { isRTL } = useLanguage();

  React.useEffect(() => {
    window.scrollTo(0, 0);

    document.title = 'IT Services Oman - OS Installation & Email Setup Muscat | Space Recovery';
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Professional IT services in Oman. OS installation, firewall setup, email configuration in Muscat. IT support for businesses in Oman. +968 963 12346');
    } else {
      const meta = document.createElement('meta');
      meta.name = 'description';
      meta.content = 'Professional IT services in Oman. OS installation, firewall setup, email configuration in Muscat. IT support for businesses in Oman. +968 963 12346';
      document.head.appendChild(meta);
    }

    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (!metaKeywords) {
      metaKeywords = document.createElement('meta');
      metaKeywords.name = 'keywords';
      document.head.appendChild(metaKeywords);
    }
    metaKeywords.setAttribute('content', 'IT services Oman, OS installation Muscat, Windows installation Oman, email setup Muscat, firewall configuration Oman, IT support Muscat');
  }, []);

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "IT Services",
    "description": "Comprehensive IT services including OS installation, security setup, and email configuration in Oman.",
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
      <section className="bg-gradient-to-br from-indigo-600 to-indigo-800 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-white/80 text-sm mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Settings className="w-4 h-4" />
              {isRTL ? 'خدمات تقنية المعلومات' : 'IT Services'}
            </motion.div>
            <motion.h1 
              className="text-4xl md:text-5xl font-bold text-white mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              {isRTL ? 'خدمات تقنية المعلومات الاحترافية' : 'Professional IT Services'}
            </motion.h1>
            <motion.p 
              className="text-xl text-white/80 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              {isRTL 
                ? 'حلول تقنية معلومات شاملة للحفاظ على أنظمتك تعمل بسلاسة وأمان'
                : 'Comprehensive IT solutions to keep your systems running smoothly and securely'}
            </motion.p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="h-2 bg-gradient-to-r from-indigo-500 to-indigo-600" />
              <div className="p-6">
                <div className="w-14 h-14 rounded-xl bg-indigo-50 flex items-center justify-center mb-5">
                  <service.icon className="w-7 h-7 text-indigo-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {isRTL ? service.titleAr : service.title}
                </h3>
                <p className="text-gray-600 mb-5 text-sm leading-relaxed">
                  {isRTL ? service.descriptionAr : service.description}
                </p>
                <ul className="space-y-2">
                  {(isRTL ? service.featuresAr : service.features).map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
                      <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 py-8">
        <motion.div
          className="bg-gradient-to-r from-indigo-600 to-indigo-700 rounded-2xl p-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              {isRTL ? 'هل تحتاج إلى دعم تقنية المعلومات؟' : 'Need IT Support?'}
            </h2>
            <p className="text-white/80 mb-8">
              {isRTL 
                ? 'تواصل معنا اليوم للحصول على استشارة سريعة ودعنا نساعدك في حل مشاكلك التقنية.'
                : 'Contact us today for a quick consultation and let us help you solve your IT challenges.'}
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button asChild size="lg" className="bg-white text-indigo-600 hover:bg-gray-100">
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
                <MessageCircle className="w-5 h-5" />
                WhatsApp
              </a>
              <a
                href="tel:+96896312346"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white/20 hover:bg-white/30 text-white rounded-lg font-medium transition-colors"
              >
                <Phone className="w-5 h-5" />
                +968 963 12346
              </a>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
    </>
  );
}