import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  HardDrive, Shield, Trash2, ArrowRightLeft, Database, Lock, Settings,
  ArrowRight, MapPin, Award, Clock, CheckCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { createPageUrl } from '@/utils';
import { useLanguage } from '../components/common/LanguageContext';
import AzaibaMallLink from '../components/common/AzaibaMallLink';

const services = [
  {
    icon: HardDrive,
    title: 'Data Recovery',
    titleAr: 'استعادة البيانات',
    description: 'Professional data recovery services for HDDs, SSDs, RAID servers, mobile phones, and all storage devices. ISO-certified clean room facility in Muscat.',
    descriptionAr: 'خدمات استعادة البيانات الاحترافية لأقراص HDD و SSD وخوادم RAID والهواتف المحمولة وجميع أجهزة التخزين. مرفق غرفة نظيفة معتمد من ISO في مسقط.',
    href: 'DataRecovery',
    color: 'blue',
    features: ['No Data - No Fee', 'Clean Room Lab', '10+ Years Experience', '99% Success Rate']
  },
  {
    icon: Shield,
    title: 'Digital Forensics',
    titleAr: 'الطب الشرعي الرقمي',
    description: 'Court-admissible digital forensics and e-discovery services for legal cases, corporate investigations, and incident response in Oman.',
    descriptionAr: 'خدمات الطب الشرعي الرقمي والاكتشاف الإلكتروني المقبولة في المحاكم للقضايا القانونية والتحقيقات المؤسسية والاستجابة للحوادث في عُمان.',
    href: 'DigitalForensics',
    color: 'purple',
    features: ['Evidence Collection', 'Chain of Custody', 'Expert Testimony', 'Incident Response']
  },
  {
    icon: Trash2,
    title: 'Data Destruction',
    titleAr: 'إتلاف البيانات',
    description: 'Secure data destruction and media sanitization services compliant with international standards. Certified data wiping for businesses in Muscat.',
    descriptionAr: 'خدمات إتلاف البيانات الآمنة وتعقيم الوسائط متوافقة مع المعايير الدولية. مسح البيانات المعتمد للشركات في مسقط.',
    href: 'DataDestruction',
    color: 'red',
    features: ['DoD 5220.22-M', 'Physical Destruction', 'Certificates Provided', 'On-Site Service']
  },
  {
    icon: ArrowRightLeft,
    title: 'Data Transfer',
    titleAr: 'نقل البيانات',
    description: 'Seamless data migration between devices - WhatsApp transfer, Android to iOS, iPhone to Android, and complete phone-to-phone transfers in Oman.',
    descriptionAr: 'ترحيل البيانات بسلاسة بين الأجهزة - نقل واتساب، من أندرويد إلى iOS، من آيفون إلى أندرويد، ونقل كامل من هاتف إلى هاتف في عُمان.',
    href: 'DataTransfer',
    color: 'emerald',
    features: ['WhatsApp Transfer', 'Cross-Platform', 'Secure Migration', 'Zero Data Loss']
  },
  {
    icon: Database,
    title: 'Data Backup Solutions',
    titleAr: 'حلول النسخ الاحتياطي',
    description: 'Enterprise-grade backup solutions including cloud, on-premise, and disaster recovery services for businesses in Oman.',
    descriptionAr: 'حلول النسخ الاحتياطي على مستوى المؤسسات بما في ذلك السحابة والموقع والتعافي من الكوارث للشركات في عُمان.',
    href: 'DataBackup',
    color: 'teal',
    features: ['Cloud Backup', 'Disaster Recovery', 'Automated Backups', '99.9% Uptime SLA']
  },
  {
    icon: Lock,
    title: 'Cyber Security',
    titleAr: 'الأمن السيبراني',
    description: 'Comprehensive cybersecurity services including vulnerability assessments, penetration testing, and security audits for Omani businesses.',
    descriptionAr: 'خدمات الأمن السيبراني الشاملة بما في ذلك تقييمات الثغرات واختبار الاختراق وتدقيق الأمان للشركات العمانية.',
    href: 'CyberSecurity',
    color: 'orange',
    features: ['Penetration Testing', 'Security Audits', 'Threat Detection', '24/7 Monitoring']
  },
  {
    icon: Settings,
    title: 'IT Services',
    titleAr: 'خدمات تقنية المعلومات',
    description: 'Complete IT support and managed services for businesses in Muscat and across Oman - from network setup to ongoing maintenance.',
    descriptionAr: 'دعم تقنية المعلومات الكامل والخدمات المُدارة للشركات في مسقط وعبر عُمان - من إعداد الشبكة إلى الصيانة المستمرة.',
    href: 'ITServices',
    color: 'indigo',
    features: ['Managed IT', 'Network Setup', 'Server Management', 'Technical Support']
  },
];

const serviceStyles = {
  blue: {
    image: 'https://media.base44.com/images/public/692c780a967ac9ebd28b7a0e/e4ba78df0_generated_image.png',
    iconBg: 'bg-blue-50 group-hover:bg-blue-600',
    iconColor: 'text-blue-600 group-hover:text-white',
    bar: 'from-blue-500 to-blue-600',
    cta: 'text-blue-600',
  },
  purple: {
    image: 'https://media.base44.com/images/public/692c780a967ac9ebd28b7a0e/c0e340d02_generated_image.png',
    iconBg: 'bg-purple-50 group-hover:bg-purple-600',
    iconColor: 'text-purple-600 group-hover:text-white',
    bar: 'from-purple-500 to-purple-600',
    cta: 'text-purple-600',
  },
  red: {
    image: 'https://media.base44.com/images/public/692c780a967ac9ebd28b7a0e/828ff08bd_generated_image.png',
    iconBg: 'bg-red-50 group-hover:bg-red-600',
    iconColor: 'text-red-600 group-hover:text-white',
    bar: 'from-red-500 to-red-600',
    cta: 'text-red-600',
  },
  emerald: {
    image: 'https://media.base44.com/images/public/692c780a967ac9ebd28b7a0e/33ea341b1_generated_image.png',
    iconBg: 'bg-emerald-50 group-hover:bg-emerald-600',
    iconColor: 'text-emerald-600 group-hover:text-white',
    bar: 'from-emerald-500 to-emerald-600',
    cta: 'text-emerald-600',
  },
  teal: {
    image: 'https://media.base44.com/images/public/692c780a967ac9ebd28b7a0e/eb5b10495_generated_image.png',
    iconBg: 'bg-teal-50 group-hover:bg-teal-600',
    iconColor: 'text-teal-600 group-hover:text-white',
    bar: 'from-teal-500 to-teal-600',
    cta: 'text-teal-600',
  },
  orange: {
    image: 'https://media.base44.com/images/public/692c780a967ac9ebd28b7a0e/90d3a73b9_generated_image.png',
    iconBg: 'bg-orange-50 group-hover:bg-orange-600',
    iconColor: 'text-orange-600 group-hover:text-white',
    bar: 'from-orange-500 to-orange-600',
    cta: 'text-orange-600',
  },
  indigo: {
    image: 'https://media.base44.com/images/public/692c780a967ac9ebd28b7a0e/5f7d6c22c_generated_image.png',
    iconBg: 'bg-indigo-50 group-hover:bg-indigo-600',
    iconColor: 'text-indigo-600 group-hover:text-white',
    bar: 'from-indigo-500 to-indigo-600',
    cta: 'text-indigo-600',
  },
};

export default function Services() {
  const { isRTL } = useLanguage();

  useEffect(() => {
    window.scrollTo(0, 0);

    // SEO: Update page metadata with Oman-specific keywords
    document.title = 'Our Services - Data Recovery & IT Solutions in Oman | Space Data Recovery Muscat';
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Professional data recovery, digital forensics, cyber security, and IT services in Oman. Serving Muscat, Salalah, and all of Oman with ISO-certified solutions. Contact us in Azaiba, Muscat.');
    } else {
      const meta = document.createElement('meta');
      meta.name = 'description';
      meta.content = 'Professional data recovery, digital forensics, cyber security, and IT services in Oman. Serving Muscat, Salalah, and all of Oman with ISO-certified solutions. Contact us in Azaiba, Muscat.';
      document.head.appendChild(meta);
    }

    // Keywords meta tag for local SEO
    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (!metaKeywords) {
      metaKeywords = document.createElement('meta');
      metaKeywords.name = 'keywords';
      document.head.appendChild(metaKeywords);
    }
    metaKeywords.setAttribute('content', 'data recovery Oman, data recovery Muscat, digital forensics Oman, cyber security Muscat, IT services Oman, HDD recovery Muscat, RAID recovery Oman, data backup Muscat');

    // Open Graph tags
    let ogTitle = document.querySelector('meta[property="og:title"]');
    if (!ogTitle) {
      ogTitle = document.createElement('meta');
      ogTitle.setAttribute('property', 'og:title');
      document.head.appendChild(ogTitle);
    }
    ogTitle.setAttribute('content', 'Professional Data Recovery & IT Services in Oman | Space Data Recovery');

    let ogDescription = document.querySelector('meta[property="og:description"]');
    if (!ogDescription) {
      ogDescription = document.createElement('meta');
      ogDescription.setAttribute('property', 'og:description');
      document.head.appendChild(ogDescription);
    }
    ogDescription.setAttribute('content', 'Trusted data recovery, digital forensics, and IT services provider in Muscat, Oman. ISO-certified clean room lab, 10+ years experience.');

    let ogLocale = document.querySelector('meta[property="og:locale"]');
    if (!ogLocale) {
      ogLocale = document.createElement('meta');
      ogLocale.setAttribute('property', 'og:locale');
      document.head.appendChild(ogLocale);
    }
    ogLocale.setAttribute('content', 'en_OM');
  }, []);

  // Schema.org LocalBusiness structured data for Oman
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Space Data Recovery",
    "image": "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/17a50ea85_SpaceRecoveryLogoBlue.png",
    "description": "Professional data recovery, digital forensics, and IT services in Oman. ISO-certified clean room facility in Muscat.",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Office #204, 2nd Floor, Azaiba Mall, Azaiba",
      "addressLocality": "Muscat",
      "addressRegion": "Muscat Governorate",
      "postalCode": "130",
      "addressCountry": "OM"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "23.5880",
      "longitude": "58.3829"
    },
    "telephone": "+968-963-12346",
    "email": "info@spacedatarecovery.com",
    "url": typeof window !== 'undefined' ? window.location.origin : 'https://www.spacedatarecovery.com',
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
        "opens": "09:00",
        "closes": "20:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": "Saturday",
        "opens": "10:00",
        "closes": "20:00"
      }
    ],
    "priceRange": "$$",
    "areaServed": {
      "@type": "Country",
      "name": "Oman"
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Data Recovery and IT Services",
      "itemListElement": services.map(service => ({
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": service.title,
          "description": service.description,
          "provider": {
            "@type": "LocalBusiness",
            "name": "Space Data Recovery"
          },
          "areaServed": {
            "@type": "Country",
            "name": "Oman"
          }
        }
      }))
    }
  };

  return (
    <div className="pt-24 pb-20" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* SEO Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify(schemaData)}
      </script>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-blue-100 text-sm mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <MapPin className="w-4 h-4" />
              {isRTL ? 'خدمات احترافية في عُمان' : 'Professional Services in Oman'}
            </motion.div>
            <motion.h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              {isRTL ? 'خدماتنا' : 'Our Services'}
            </motion.h1>
            <motion.p
              className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              {isRTL
                ? 'حلول شاملة لاستعادة البيانات والطب الشرعي الرقمي والأمن السيبراني وخدمات تقنية المعلومات في مسقط وجميع أنحاء عُمان'
                : 'Comprehensive data recovery, digital forensics, cyber security, and IT solutions serving Muscat and all of Oman'}
            </motion.p>
            <motion.div
              className="flex flex-wrap justify-center gap-6 text-white/90"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5" />
                <span>{isRTL ? 'معتمد ISO' : 'ISO Certified'}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                <span>{isRTL ? '+10 سنوات خبرة' : '10+ Years Experience'}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                <span>{isRTL ? 'نخدم عُمان' : 'Serving All Oman'}</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            {isRTL ? 'خدماتنا المتخصصة' : 'Our Specialized Services'}
          </motion.h2>
          <motion.p
            className="text-gray-600 text-lg max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            {isRTL
              ? 'نقدم مجموعة كاملة من خدمات التكنولوجيا الاحترافية للأفراد والشركات في جميع أنحاء سلطنة عُمان'
              : 'We provide a complete range of professional technology services for individuals and businesses across the Sultanate of Oman'}
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="group relative bg-white rounded-2xl border border-slate-200 hover:border-transparent hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              {/* Photo header */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={serviceStyles[service.color].image}
                  alt={isRTL ? service.titleAr : service.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className={`absolute inset-0 bg-gradient-to-r ${serviceStyles[service.color].bar} opacity-20 mix-blend-multiply`} />
                <div className="absolute inset-0 bg-gradient-to-t from-white via-white/10 to-transparent" />
              </div>

              {/* Icon (overlapping) */}
              <div className={`relative -mt-9 mx-7 w-16 h-16 rounded-2xl ${serviceStyles[service.color].iconBg} flex items-center justify-center ring-4 ring-white transition-colors duration-300`}>
                <service.icon className={`w-8 h-8 ${serviceStyles[service.color].iconColor} transition-colors duration-300`} />
              </div>

              <div className="p-7 pt-4">
                <h3 className="text-xl font-semibold text-slate-900 mb-2.5 group-hover:text-blue-600 transition-colors">
                  {isRTL ? service.titleAr : service.title}
                </h3>

                <p className="text-slate-500 mb-5 text-sm leading-relaxed">
                  {isRTL ? service.descriptionAr : service.description}
                </p>

                <ul className="space-y-2.5 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2.5 text-sm text-slate-600">
                      <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to={createPageUrl(service.href)}
                  className={`inline-flex items-center gap-2 text-sm font-semibold ${serviceStyles[service.color].cta}`}
                >
                  {isRTL ? 'معرفة المزيد' : 'Learn More'}
                  <ArrowRight className={`w-4 h-4 transition-transform duration-300 ${isRTL ? 'rotate-180 group-hover:-translate-x-1' : 'group-hover:translate-x-1'}`} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Location Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-4">
          <motion.div
            className="max-w-4xl mx-auto text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <MapPin className="w-12 h-12 text-blue-600 mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              {isRTL ? 'نخدم جميع أنحاء عُمان' : 'Serving All of Oman'}
            </h2>
            <p className="text-gray-600 text-lg mb-8">
              {isRTL
                ? 'مقرنا الرئيسي في مسقط، ونقدم خدماتنا في جميع محافظات سلطنة عُمان بما في ذلك مسقط، صلالة، صحار، نزوى، والبريمي.'
                : 'Headquartered in Muscat, we provide services across all governorates of Oman including Muscat, Salalah, Sohar, Nizwa, and Buraimi.'}
            </p>
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="grid md:grid-cols-2 gap-6 text-left">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-blue-600" />
                    {isRTL ? 'عنواننا' : 'Our Address'}
                  </h3>
                  <p className="text-gray-600">
                    Office #204, 2nd Floor<br />
                    <AzaibaMallLink />, Azaiba<br />
                    Muscat, Oman PC: 130
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <Clock className="w-5 h-5 text-blue-600" />
                    {isRTL ? 'ساعات العمل' : 'Working Hours'}
                  </h3>
                  <p className="text-gray-600">
                    Sun - Thu: 9AM - 8PM<br />
                    Saturday: 10AM - 8PM<br />
                    <span className="text-red-600">Friday: Closed</span><br />
                    <span className="text-green-600 font-medium">Emergency: 24/7</span>
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <motion.div
          className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-12 text-center shadow-2xl"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            {isRTL ? 'هل تحتاج إلى خدماتنا؟' : 'Need Our Services?'}
          </h2>
          <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
            {isRTL
              ? 'اتصل بنا اليوم للحصول على استشارة وتقييم سريع. فريقنا متاح على مدار الساعة للحالات الطارئة.'
              : 'Contact us today for a consultation and quick evaluation. Our team is available 24/7 for emergencies.'}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button asChild size="lg" className="bg-white text-blue-600 hover:bg-blue-50">
              <Link to={createPageUrl('Contact')}>
                {isRTL ? 'اتصل بنا' : 'Contact Us'}
                <ArrowRight className={`w-5 h-5 ${isRTL ? 'mr-2 rotate-180' : 'ml-2'}`} />
              </Link>
            </Button>
            <a
              href="tel:+96896312346"
              className="inline-flex items-center gap-2 px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-lg font-medium transition-colors"
            >
              {isRTL ? 'اتصل الآن' : 'Call Now'}: +968 963 12346
            </a>
          </div>
        </motion.div>
      </section>
    </div>
  );
}