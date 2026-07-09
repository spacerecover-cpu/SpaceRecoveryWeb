import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Shield, Search, FileCheck, Scale, Lock, Users,
  CheckCircle, ArrowRight, Eye, Database, Clock
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { createPageUrl } from '@/utils';
import { useLanguage } from '../components/common/LanguageContext';

const services = [
  {
    icon: Search,
    title: 'Evidence Collection',
    titleAr: 'جمع الأدلة',
    description: 'Professional acquisition of digital evidence using forensically sound methods that maintain data integrity.',
    descriptionAr: 'الحصول المهني على الأدلة الرقمية باستخدام طرق سليمة جنائيًا تحافظ على سلامة البيانات.'
  },
  {
    icon: FileCheck,
    title: 'Chain of Custody',
    titleAr: 'سلسلة الحفظ',
    description: 'Meticulous documentation ensuring evidence admissibility in legal proceedings.',
    descriptionAr: 'توثيق دقيق يضمن قبول الأدلة في الإجراءات القانونية.'
  },
  {
    icon: Eye,
    title: 'Data Analysis',
    titleAr: 'تحليل البيانات',
    description: 'Deep analysis of digital artifacts, deleted files, communications, and user activities.',
    descriptionAr: 'تحليل عميق للآثار الرقمية والملفات المحذوفة والاتصالات وأنشطة المستخدم.'
  },
  {
    icon: Scale,
    title: 'Expert Testimony',
    titleAr: 'شهادة الخبراء',
    description: 'Professional court testimony by certified digital forensics examiners.',
    descriptionAr: 'شهادة محكمة مهنية من قبل فاحصي الطب الشرعي الرقمي المعتمدين.'
  },
  {
    icon: Lock,
    title: 'Incident Response',
    titleAr: 'الاستجابة للحوادث',
    description: 'Rapid response to security breaches, data theft, and cyber attacks.',
    descriptionAr: 'استجابة سريعة للاختراقات الأمنية وسرقة البيانات والهجمات الإلكترونية.'
  },
  {
    icon: Database,
    title: 'eDiscovery',
    titleAr: 'الاكتشاف الإلكتروني',
    description: 'Electronic discovery services for legal cases requiring digital evidence processing.',
    descriptionAr: 'خدمات الاكتشاف الإلكتروني للقضايا القانونية التي تتطلب معالجة الأدلة الرقمية.'
  }
];

const useCases = [
  'Corporate Investigations',
  'Fraud Investigations', 
  'Employee Misconduct',
  'Intellectual Property Theft',
  'Civil Litigation Support',
  'Criminal Investigations',
  'Compliance Audits',
  'Data Breach Analysis'
];

export default function DigitalForensics() {
  const { isRTL } = useLanguage();

  React.useEffect(() => {
    window.scrollTo(0, 0);

    // SEO for Oman
    document.title = 'Digital Forensics Services Oman - eDiscovery & Investigation Muscat | Space Recovery';
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Professional digital forensics and eDiscovery services in Oman. Court-admissible evidence collection. Corporate investigations, incident response. Muscat, Oman. +968 963 12346');
    } else {
      const meta = document.createElement('meta');
      meta.name = 'description';
      meta.content = 'Professional digital forensics and eDiscovery services in Oman. Court-admissible evidence collection. Corporate investigations, incident response. Muscat, Oman. +968 963 12346';
      document.head.appendChild(meta);
    }

    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (!metaKeywords) {
      metaKeywords = document.createElement('meta');
      metaKeywords.name = 'keywords';
      document.head.appendChild(metaKeywords);
    }
    metaKeywords.setAttribute('content', 'digital forensics Oman, forensic investigation Muscat, eDiscovery Oman, cyber forensics Muscat, legal investigation Oman, evidence collection Muscat, incident response Oman');
  }, []);

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Digital Forensics Services",
    "description": "Court-admissible digital forensics and eDiscovery services in Oman.",
    "provider": {
      "@type": "LocalBusiness",
      "name": "Space Data Recovery",
      "address": {"@type": "PostalAddress", "addressLocality": "Muscat", "addressCountry": "OM"}
    },
    "areaServed": {"@type": "Country", "name": "Oman"}
  };

  return (
    <>
      <script type="application/ld+json">
        {JSON.stringify(schemaData)}
      </script>
      <div className="pt-24 pb-20" dir={isRTL ? 'rtl' : 'ltr'}>
        {/* Hero */}
      <section className="bg-gradient-to-br from-purple-600 to-purple-800 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-purple-200 text-sm mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Shield className="w-4 h-4" />
              {isRTL ? 'خدمات معتمدة' : 'Certified Services'}
            </motion.div>
            <motion.h1 
              className="text-4xl md:text-5xl font-bold text-white mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              {isRTL ? 'خدمات الطب الشرعي الرقمي' : 'Digital Forensics Services'}
            </motion.h1>
            <motion.p 
              className="text-xl text-purple-100 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              {isRTL 
                ? 'جمع وتحليل الأدلة الرقمية المقبولة قضائياً للتحقيقات والإجراءات القانونية'
                : 'Court-admissible digital evidence collection and analysis for investigations and legal proceedings'}
            </motion.p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            {isRTL ? 'خدماتنا الجنائية' : 'Our Forensic Services'}
          </h2>
        </div>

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
              <div className="w-14 h-14 rounded-xl bg-purple-100 flex items-center justify-center mb-5">
                <service.icon className="w-7 h-7 text-purple-600" />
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

      {/* Use Cases */}
      <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                {isRTL ? 'حالات الاستخدام' : 'Use Cases'}
              </h2>
              <p className="text-gray-600 mb-8">
                {isRTL 
                  ? 'نقدم خدمات الطب الشرعي الرقمي لمجموعة واسعة من التحقيقات والإجراءات القانونية'
                  : 'We provide digital forensics services for a wide range of investigations and legal proceedings'}
              </p>
              <div className="grid grid-cols-2 gap-4">
                {useCases.map((useCase, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">{useCase}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&h=400&fit=crop"
                alt="Digital Forensics"
                className="rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            {isRTL ? 'عمليتنا الجنائية' : 'Our Forensic Process'}
          </h2>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="space-y-6">
            {[
              { title: 'Identification', titleAr: 'التعريف', desc: 'Identify and secure all potential sources of digital evidence.' },
              { title: 'Preservation', titleAr: 'الحفظ', desc: 'Create forensic images while maintaining chain of custody.' },
              { title: 'Analysis', titleAr: 'التحليل', desc: 'Examine data using certified forensic tools and methods.' },
              { title: 'Documentation', titleAr: 'التوثيق', desc: 'Document all findings with detailed forensic reports.' },
              { title: 'Presentation', titleAr: 'العرض', desc: 'Present findings and provide expert testimony if required.' }
            ].map((step, index) => (
              <motion.div
                key={index}
                className="flex gap-6"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="w-12 h-12 rounded-full bg-purple-600 text-white flex items-center justify-center font-bold flex-shrink-0">
                  {index + 1}
                </div>
                <div className="bg-white rounded-xl border border-gray-100 p-6 flex-1">
                  <h3 className="font-semibold text-gray-900 mb-2">
                    {isRTL ? step.titleAr : step.title}
                  </h3>
                  <p className="text-gray-600 text-sm">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4">
        <motion.div
          className="bg-gradient-to-r from-purple-600 to-purple-700 rounded-2xl p-12 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold text-white mb-4">
            {isRTL ? 'هل تحتاج إلى تحقيق جنائي رقمي؟' : 'Need a Digital Forensic Investigation?'}
          </h2>
          <p className="text-purple-100 mb-8 max-w-2xl mx-auto">
            {isRTL 
              ? 'تواصل معنا للحصول على استشارة سرية مع خبرائنا المعتمدين.'
              : 'Contact us for a confidential consultation with our certified experts.'}
          </p>
          <Button asChild size="lg" className="bg-white text-purple-600 hover:bg-purple-50">
            <Link to={createPageUrl('Contact')}>
              {isRTL ? 'طلب استشارة' : 'Request Consultation'}
              <ArrowRight className={`w-5 h-5 ${isRTL ? 'mr-2 rotate-180' : 'ml-2'}`} />
            </Link>
          </Button>
        </motion.div>
      </section>
    </div>
    </>
  );
}