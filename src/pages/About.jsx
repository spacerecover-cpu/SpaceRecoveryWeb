import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { 
  Award, Shield, Users, Clock, Target, CheckCircle,
  HardDrive, Cpu, Wrench, Building2, ArrowRight, Server,
  Microscope, Lock, Key, Fingerprint, Database, Laptop
} from 'lucide-react';

const labPhotos = [
  { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/79319e02e_2020_11_14_20_04_IMG_7596.jpg', caption: 'ISO Certified Laboratory', captionAr: 'مختبر معتمد ISO' },
  { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/46200ac4d_2020_11_19_19_45_IMG_7983.jpg', caption: 'Class 100 Clean Room', captionAr: 'غرفة نظيفة الدرجة 100' },
  { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/972a696b2_10521C82-1C44-4E92-BF9E-284DACFC804F.jpg', caption: 'PC-3000 Recovery System', captionAr: 'نظام PC-3000 للاسترداد' },
  { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/aaf9181e9_SRSERVR.jpg', caption: 'Professional Recovery Engineers', captionAr: 'مهندسو الاسترداد المحترفون' },
];
import { Button } from '@/components/ui/button';
import { createPageUrl } from '@/utils';
import { useLanguage } from '../components/common/LanguageContext';

const stats = [
  { value: '10+', label: 'Years Experience', labelAr: 'سنوات الخبرة', icon: Clock },
  { value: '10K+', label: 'Cases Solved', labelAr: 'حالة تم حلها', icon: CheckCircle },
  { value: '96%', label: 'Success Rate', labelAr: 'نسبة النجاح', icon: Target },
  { value: '24/7', label: 'Emergency Support', labelAr: 'دعم الطوارئ', icon: Shield },
];

const values = [
  {
    icon: Shield,
    title: 'Integrity',
    titleAr: 'النزاهة',
    description: 'We maintain the highest ethical standards in handling your sensitive data.',
    descriptionAr: 'نحافظ على أعلى المعايير الأخلاقية في التعامل مع بياناتك الحساسة.'
  },
  {
    icon: Award,
    title: 'Excellence',
    titleAr: 'التميز',
    description: 'We strive for excellence in every recovery case we undertake.',
    descriptionAr: 'نسعى للتميز في كل حالة استرداد نقوم بها.'
  },
  {
    icon: Users,
    title: 'Customer Focus',
    titleAr: 'التركيز على العملاء',
    description: 'Your data recovery success is our primary mission.',
    descriptionAr: 'نجاح استرداد بياناتك هو مهمتنا الأساسية.'
  }
];

const certifications = [
  'ISO 27001 Certified',
  'PC-3000 Certified',
  'MRT Professional',
  'Salvation Data Expert',
  'Autopsy Forensics'
];

const tools = [
  { name: 'PC-3000 Express', description: 'Professional HDD/SSD recovery', icon: HardDrive, color: 'from-blue-500 to-blue-600' },
  { name: 'PC-3000 UDMA', description: 'Universal data recovery solution', icon: Cpu, color: 'from-purple-500 to-purple-600' },
  { name: 'PC-3000 Portable PRO', description: 'Portable recovery system', icon: Laptop, color: 'from-indigo-500 to-indigo-600' },
  { name: 'MRT Professional', description: 'Advanced data recovery system', icon: Wrench, color: 'from-green-500 to-green-600' },
  { name: 'DFL Tools', description: 'Professional recovery toolkit', icon: Database, color: 'from-teal-500 to-teal-600' },
  { name: 'Salvation Data', description: 'Enterprise recovery solutions', icon: Shield, color: 'from-orange-500 to-orange-600' },
  { name: 'DeepSpar', description: 'Disk imaging technology', icon: Server, color: 'from-red-500 to-red-600' },
  { name: 'HDD Surgery Tools', description: 'Precision head & platter repair', icon: Microscope, color: 'from-rose-500 to-rose-600' },
  { name: 'ER Tools & Equipment', description: 'Emergency recovery toolkit', icon: Wrench, color: 'from-amber-500 to-amber-600' },
  { name: 'Autopsy', description: 'Digital forensics platform', icon: Microscope, color: 'from-pink-500 to-pink-600' },
  { name: 'Cellebrite', description: 'Mobile forensics extraction', icon: Fingerprint, color: 'from-cyan-500 to-cyan-600' },
  { name: 'Passware Kit Forensics', description: 'Password recovery & decryption', icon: Key, color: 'from-yellow-500 to-yellow-600' },
  { name: 'Advanced RAID Recovery', description: 'Multi-disk array recovery', icon: Server, color: 'from-gray-600 to-gray-700' },
  { name: 'ISO Certified Clean Room', description: 'Class 100 cleanroom facility', icon: Lock, color: 'from-emerald-500 to-emerald-600' },
];

export default function About() {
  const { isRTL } = useLanguage();
  const [currentPhoto, setCurrentPhoto] = useState(0);
  const prevPhoto = () => setCurrentPhoto((c) => (c - 1 + labPhotos.length) % labPhotos.length);
  const nextPhoto = () => setCurrentPhoto((c) => (c + 1) % labPhotos.length);

  useEffect(() => {
    window.scrollTo(0, 0);

    document.title = 'About Us - Leading Data Recovery Company in Oman | Space Recovery Muscat';
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Space Data Recovery - Oman\'s leading data recovery and digital forensics company. 10+ years experience in Muscat. ISO-certified clean room. Serving all of Oman. +968 963 12346');
    } else {
      const meta = document.createElement('meta');
      meta.name = 'description';
      meta.content = 'Space Data Recovery - Oman\'s leading data recovery and digital forensics company. 10+ years experience in Muscat. ISO-certified clean room. Serving all of Oman. +968 963 12346';
      document.head.appendChild(meta);
    }

    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (!metaKeywords) {
      metaKeywords = document.createElement('meta');
      metaKeywords.name = 'keywords';
      document.head.appendChild(metaKeywords);
    }
    metaKeywords.setAttribute('content', 'about Space Recovery, data recovery company Oman, ISO certified Muscat, clean room Oman, data recovery experts Muscat');

    // Canonical URL
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', window.location.href);

    // Open Graph
    let ogImage = document.querySelector('meta[property="og:image"]');
    if (!ogImage) {
      ogImage = document.createElement('meta');
      ogImage.setAttribute('property', 'og:image');
      document.head.appendChild(ogImage);
    }
    ogImage.setAttribute('content', 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/17a50ea85_SpaceRecoveryLogoBlue.png');
  }, []);

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": "About Space Data Recovery",
    "description": "Oman's leading data recovery and digital forensics company with over 10 years of experience.",
    "mainEntity": {
      "@type": "LocalBusiness",
      "name": "Space Data Recovery",
      "address": {"@type": "PostalAddress", "addressLocality": "Muscat", "addressCountry": "OM"},
      "foundingDate": "2014",
      "areaServed": {"@type": "Country", "name": "Oman"}
    }
  };

  return (
    <>
      <script type="application/ld+json">
        {JSON.stringify(schemaData)}
      </script>
      <div className="pt-24 pb-20" dir={isRTL ? 'rtl' : 'ltr'}>
        {/* Hero */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <motion.h1 
              className="text-4xl md:text-5xl font-bold text-white mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {isRTL ? 'خبراء استعادة البيانات الموثوقون في عُمان منذ 2014' : "Oman's Trusted Data Recovery Experts Since 2014"}
            </motion.h1>
            <motion.p 
              className="text-xl text-blue-100"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              {isRTL 
                ? 'الشركة الرائدة في استعادة البيانات والطب الشرعي الرقمي في عُمان'
                : "Oman's leading data recovery and digital forensics company"}
            </motion.p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="container mx-auto px-4 -mt-12">
        <motion.div 
          className="bg-white rounded-2xl shadow-xl p-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-14 h-14 rounded-xl bg-blue-100 flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-7 h-7 text-blue-600" />
                </div>
                <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                <p className="text-gray-600">{isRTL ? stat.labelAr : stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Story */}
      <section className="container mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-4">
              {isRTL ? 'قصتنا' : 'Our Story'}
            </span>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              {isRTL 
                ? 'عقد من التميز في استعادة البيانات'
                : 'A Decade of Excellence in Data Recovery'}
            </h2>
            <div className="space-y-4 text-gray-600">
              <p>
                {isRTL 
                  ? 'تأسست سبيس ريكفري بهدف واحد: مساعدة الأفراد والشركات على استعادة بياناتهم الثمينة. على مدار أكثر من 10 سنوات، نمونا لنصبح الشركة الأكثر ثقة في استعادة البيانات والطب الشرعي الرقمي في عُمان.'
                  : 'Space Recovery was founded with a single mission: to help individuals and businesses recover their precious data. Over the past decade, we have grown to become Oman\'s most trusted data recovery and digital forensics company.'}
              </p>
              <p>
                {isRTL 
                  ? 'يجمع فريقنا من المهندسين المعتمدين بين أحدث التقنيات والخبرة الواسعة لتقديم حلول استرداد استثنائية لجميع أنواع وسائط التخزين.'
                  : 'Our team of certified engineers combines cutting-edge technology with extensive expertise to deliver exceptional recovery solutions for all types of storage media.'}
              </p>
            </div>
          </motion.div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-video bg-gray-900">
              {labPhotos.map((photo, i) => (
                <motion.img
                  key={i}
                  src={photo.url}
                  alt={photo.caption}
                  className="absolute inset-0 w-full h-full object-cover"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: i === currentPhoto ? 1 : 0 }}
                  transition={{ duration: 0.6 }}
                />
              ))}
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <p className="text-white font-semibold text-lg">{isRTL ? labPhotos[currentPhoto].captionAr : labPhotos[currentPhoto].caption}</p>
                <p className="text-blue-200 text-sm">{isRTL ? 'مسقط، عُمان' : 'Muscat, Oman'}</p>
              </div>
              {/* Arrows */}
              <button onClick={prevPhoto} className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/80 hover:bg-white rounded-full flex items-center justify-center shadow transition-colors">
                <ChevronLeft className="w-5 h-5 text-gray-800" />
              </button>
              <button onClick={nextPhoto} className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/80 hover:bg-white rounded-full flex items-center justify-center shadow transition-colors">
                <ChevronRight className="w-5 h-5 text-gray-800" />
              </button>
              {/* Dots */}
              <div className="absolute bottom-14 left-1/2 -translate-x-1/2 flex gap-1.5">
                {labPhotos.map((_, i) => (
                  <button key={i} onClick={() => setCurrentPhoto(i)} className={`h-2 rounded-full transition-all ${i === currentPhoto ? 'bg-white w-5' : 'bg-white/50 w-2'}`} />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-4">
              {isRTL ? 'قيمنا' : 'Our Values'}
            </span>
            <h2 className="text-3xl font-bold text-gray-900">
              {isRTL ? 'ما يميزنا' : 'What Sets Us Apart'}
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                className="bg-white rounded-2xl p-8 text-center border border-gray-100"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="w-16 h-16 rounded-xl bg-blue-100 flex items-center justify-center mx-auto mb-6">
                  <value.icon className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {isRTL ? value.titleAr : value.title}
                </h3>
                <p className="text-gray-600">
                  {isRTL ? value.descriptionAr : value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tools & Certifications */}
      <section className="relative py-20 overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-blue-50/50 to-purple-50/50" />
        <div className="absolute inset-0 opacity-30">
          <div 
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 2px 2px, #3b82f6 1px, transparent 0)`,
              backgroundSize: '40px 40px'
            }}
          />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <motion.span 
              className="inline-block px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full text-sm font-medium mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              {isRTL ? 'الأدوات والشهادات' : 'Tools & Certifications'}
            </motion.span>
            <motion.h2 
              className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              {isRTL ? 'تقنيات عالمية المستوى' : 'World-Class Technology Arsenal'}
            </motion.h2>
            <motion.p 
              className="text-gray-600 max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              {isRTL 
                ? 'نستخدم أحدث وأقوى أدوات استعادة البيانات والطب الشرعي الرقمي في الصناعة'
                : 'Equipped with the most advanced data recovery and digital forensics tools in the industry'}
            </motion.p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
            {tools.map((tool, index) => (
              <motion.div
                key={index}
                className="group relative bg-white rounded-2xl p-6 shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -8 }}
              >
                {/* Gradient background on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${tool.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                
                {/* Icon */}
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${tool.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <tool.icon className="w-7 h-7 text-white" />
                </div>
                
                {/* Content */}
                <h3 className="font-bold text-gray-900 mb-2 text-lg group-hover:text-blue-600 transition-colors">
                  {tool.name}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {tool.description}
                </p>

                {/* Corner accent */}
                <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${tool.color} opacity-5 rounded-bl-full`} />
              </motion.div>
            ))}
          </div>

          {/* Certifications */}
          <motion.div
            className="bg-white rounded-2xl p-8 shadow-xl"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              {isRTL ? 'شهادات معتمدة' : 'Certified & Accredited'}
            </h3>
            <div className="flex flex-wrap justify-center gap-3">
              {certifications.map((cert, index) => (
                <motion.span
                  key={index}
                  className="px-5 py-2.5 bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 text-green-700 rounded-full text-sm font-semibold shadow-sm hover:shadow-md transition-shadow"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ scale: 1.05 }}
                >
                  ✓ {cert}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4">
        <motion.div
          className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-12 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold text-white mb-4">
            {isRTL ? 'هل تحتاج إلى مساعدة في استعادة بياناتك؟' : 'Need Help Recovering Your Data?'}
          </h2>
          <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
            {isRTL 
              ? 'تواصل معنا اليوم للحصول على تقييم سريع من خبرائنا.'
              : 'Contact us today for a quick evaluation from our experts.'}
          </p>
          <Button asChild size="lg" className="bg-white text-blue-600 hover:bg-blue-50">
            <Link to={createPageUrl('Contact')}>
              {isRTL ? 'احصل على تقييم سريع' : 'Get Quick Evaluation'}
              <ArrowRight className={`w-5 h-5 ${isRTL ? 'mr-2 rotate-180' : 'ml-2'}`} />
            </Link>
          </Button>
        </motion.div>
      </section>
    </div>
    </>
  );
}