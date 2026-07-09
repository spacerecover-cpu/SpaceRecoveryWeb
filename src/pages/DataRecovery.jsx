import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  HardDrive, Cpu, Server, Smartphone, Camera, Monitor, 
  Laptop, Database, Film, ArrowRight, CheckCircle, Phone,
  AlertTriangle, Shield, Clock, Award, Search, FileText,
  Wrench, FileCheck, Cloud, Headphones
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { createPageUrl } from '@/utils';
import { useLanguage } from '../components/common/LanguageContext';
import BrandsCarousel from '@/components/recovery/BrandsCarousel';

const recoveryServices = [
  {
    icon: HardDrive,
    title: 'HDD Data Recovery',
    titleAr: 'استرداد بيانات HDD',
    description: 'Expert file retrieval from mechanical failures, logical corruption, and damaged hard drives.',
    descriptionAr: 'استرداد الملفات من الأعطال الميكانيكية والتلف المنطقي وأقراص التخزين التالفة.',
    href: 'HDDRecovery',
    image: 'https://media.base44.com/images/public/692c780a967ac9ebd28b7a0e/e4ba78df0_generated_image.png',
    accentColor: '#2563eb',
  },
  {
    icon: Cpu,
    title: 'SSD Data Recovery',
    titleAr: 'استرداد بيانات SSD',
    description: 'Professional recovery from NAND flash memory issues, firmware corruption, and electronic failures.',
    descriptionAr: 'الاسترداد الاحترافي من أعطال ذاكرة NAND وتلف البرامج الثابتة والأعطال الإلكترونية.',
    href: 'SSDRecovery',
    image: 'https://media.base44.com/images/public/692c780a967ac9ebd28b7a0e/c0e340d02_generated_image.png',
    accentColor: '#0891b2',
  },
  {
    icon: Server,
    title: 'RAID Server Recovery',
    titleAr: 'استرداد خادم RAID',
    description: 'Critical data extraction from failed RAID arrays, server configurations, and NAS systems.',
    descriptionAr: 'استخراج البيانات الحيوية من مصفوفات RAID الفاشلة وتكوينات الخادم وأنظمة NAS.',
    href: 'RAIDRecovery',
    image: 'https://media.base44.com/images/public/692c780a967ac9ebd28b7a0e/eb5b10495_generated_image.png',
    accentColor: '#ea580c',
  },
  {
    icon: Database,
    title: 'NAS Data Recovery',
    titleAr: 'استرداد بيانات NAS',
    description: 'Specialists in regaining access to data from multi-disk NAS, SAN, and unified storage.',
    descriptionAr: 'متخصصون في استعادة الوصول إلى البيانات من أنظمة NAS و SAN متعددة الأقراص.',
    href: 'NASRecovery',
    image: 'https://media.base44.com/images/public/692c780a967ac9ebd28b7a0e/3a413a918_generated_image.png',
    accentColor: '#16a34a',
  },
  {
    icon: Smartphone,
    title: 'Mobile Phone Recovery',
    titleAr: 'استرداد الهاتف المحمول',
    description: 'Retrieve photos, contacts, messages, and app data from damaged iPhones and Androids.',
    descriptionAr: 'استرداد الصور وجهات الاتصال والرسائل وبيانات التطبيقات من أجهزة iPhone و Android التالفة.',
    href: 'MobileRecovery',
    image: 'https://media.base44.com/images/public/692c780a967ac9ebd28b7a0e/29429628e_generated_image.png',
    accentColor: '#dc2626',
  },
  {
    icon: Monitor,
    title: 'iMac / MacBook Recovery',
    titleAr: 'استرداد iMac / MacBook',
    description: 'Comprehensive data recovery for all Apple Mac computers, including logic board failures.',
    descriptionAr: 'استرداد شامل للبيانات لجميع أجهزة Apple Mac بما في ذلك أعطال اللوحة الرئيسية.',
    href: 'iMacRecovery',
    image: 'https://media.base44.com/images/public/692c780a967ac9ebd28b7a0e/990190e7d_generated_image.png',
    accentColor: '#7c3aed',
  },
  {
    icon: Laptop,
    title: 'Laptop & Desktop Recovery',
    titleAr: 'استرداد اللابتوب والكمبيوتر',
    description: 'Effective data retrieval from non-booting computers, blue screens, and crashed systems.',
    descriptionAr: 'استرداد فعّال للبيانات من الحواسيب التي لا تُقلع وشاشات الموت الزرقاء والأنظمة المعطلة.',
    href: 'LaptopRecovery',
    image: 'https://media.base44.com/images/public/692c780a967ac9ebd28b7a0e/d81c784e4_generated_image.png',
    accentColor: '#ca8a04',
  },
  {
    icon: Camera,
    title: 'Camera & Memory Card',
    titleAr: 'الكاميرا وبطاقة الذاكرة',
    description: 'Restore deleted or formatted photos and videos from SD cards, CF cards, and internal camera storage.',
    descriptionAr: 'استعادة الصور ومقاطع الفيديو المحذوفة أو المهيأة من بطاقات SD و CF وذاكرة الكاميرا.',
    href: 'CameraRecovery',
    image: 'https://media.base44.com/images/public/692c780a967ac9ebd28b7a0e/cd91fbbda_generated_image.png',
    accentColor: '#0891b2',
  },
  {
    icon: Film,
    title: 'CCTV / DVR Recovery',
    titleAr: 'استرداد CCTV / DVR',
    description: 'Specialized video forensics and recovery from surveillance systems, DVRs, and NVRs.',
    descriptionAr: 'الطب الشرعي المتخصص للفيديو والاسترداد من أنظمة المراقبة وأجهزة DVR و NVR.',
    href: 'CCTVRecovery',
    image: 'https://media.base44.com/images/public/692c780a967ac9ebd28b7a0e/e267129bd_generated_image.png',
    accentColor: '#2563eb',
  },
  {
    icon: AlertTriangle,
    title: 'Ransomware Recovery',
    titleAr: 'استرداد برامج الفدية',
    description: 'Help restoring files encrypted by ransomware attacks through expert decryption and clean-up.',
    descriptionAr: 'المساعدة في استعادة الملفات المشفرة بواسطة هجمات برامج الفدية من خلال فك التشفير الاحترافي.',
    href: 'RansomwareRecovery',
    image: 'https://media.base44.com/images/public/692c780a967ac9ebd28b7a0e/90d3a73b9_generated_image.png',
    accentColor: '#c026d3',
  },
];

const process = [
  { 
    step: 1, 
    title: 'Device Submission', 
    titleAr: 'تسليم الجهاز', 
    description: 'Submit or courier your device to our advanced lab for detailed evaluation.',
    descriptionAr: 'قم بتسليم جهازك إلى مختبرنا المتقدم للتقييم التفصيلي.',
    icon: Phone, 
    color: '#2e5bff' 
  },
  { 
    step: 2, 
    title: 'Media Evaluation', 
    titleAr: 'تقييم الوسائط', 
    description: 'Our engineers will inspect the device and provide a quote & report within 24 hours.',
    descriptionAr: 'سيقوم مهندسونا بفحص الجهاز وتقديم عرض سعر وتقرير خلال 24 ساعة.',
    icon: Search, 
    color: '#a03bff' 
  },
  { 
    step: 3, 
    title: 'Recovery & Verification', 
    titleAr: 'الاسترداد والتحقق', 
    description: "Once you approve and make the advance payment, we'll begin recovery. You can verify the recovered data before final payment.",
    descriptionAr: 'بمجرد الموافقة ودفع العربون، نبدأ الاسترداد. يمكنك التحقق من البيانات المستردة قبل الدفع النهائي.',
    icon: HardDrive, 
    color: '#28a745' 
  },
  { 
    step: 4, 
    title: 'Data Delivery', 
    titleAr: 'تسليم البيانات', 
    description: 'Bring your own backup drive or purchase one from us. Data is released only after 100% payment.',
    descriptionAr: 'أحضر جهاز النسخ الاحتياطي الخاص بك أو اشترِ واحدًا منا. يتم تسليم البيانات فقط بعد الدفع الكامل.',
    icon: CheckCircle, 
    color: '#ff7f2a' 
  },
];



function CinematicCard({ service, index, isRTL, tall }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
    >
      <Link
        to={createPageUrl(service.href)}
        className="group relative block overflow-hidden rounded-2xl"
        style={{ height: tall ? '280px' : '230px' }}
      >
        {/* Photo */}
        <img
          src={service.image}
          alt={isRTL ? service.titleAr : service.title}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-600 group-hover:scale-105"
          loading="lazy"
        />

        {/* Dark overlay — gradient from left and bottom */}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to right, rgba(13,17,23,0.85) 35%, rgba(13,17,23,0.1) 100%), linear-gradient(to top, rgba(13,17,23,0.6) 0%, transparent 60%)'
          }}
        />

        {/* Colored glow line at bottom */}
        <div
          className="absolute bottom-0 left-0 right-0 h-0.5 transition-all duration-300 group-hover:h-1"
          style={{ backgroundColor: service.accentColor, boxShadow: `0 0 12px ${service.accentColor}` }}
        />

        {/* Icon badge — top right */}
        <div
          className="absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center"
          style={{ backgroundColor: service.accentColor + '33', border: `1px solid ${service.accentColor}66` }}
        >
          <service.icon className="w-5 h-5 text-white" />
        </div>

        {/* Content — bottom left */}
        <div className="absolute bottom-0 left-0 p-5">
          <h3 className="text-white font-bold text-xl leading-tight mb-2 drop-shadow-lg">
            {isRTL ? service.titleAr : service.title}
          </h3>
          <span
            className="inline-flex items-center gap-1.5 text-sm font-medium transition-all duration-200 group-hover:gap-2.5"
            style={{ color: service.accentColor }}
          >
            {isRTL ? 'معرفة المزيد' : 'Learn More'}
            <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}

export default function DataRecovery() {
  const { isRTL } = useLanguage();

  useEffect(() => {
    window.scrollTo(0, 0);

    // SEO for Oman
    document.title = 'Data Recovery Services Oman - HDD, SSD, RAID Recovery Muscat | Space Recovery';
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Expert data recovery in Oman. HDD, SSD, RAID, NAS, mobile phone recovery in Muscat. ISO-certified clean room. Serving Muscat, Salalah, Sohar. No Data - No Fee. +968 963 12346');
    } else {
      const meta = document.createElement('meta');
      meta.name = 'description';
      meta.content = 'Expert data recovery in Oman. HDD, SSD, RAID, NAS, mobile phone recovery in Muscat. ISO-certified clean room. Serving Muscat, Salalah, Sohar. No Data - No Fee. +968 963 12346';
      document.head.appendChild(meta);
    }

    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (!metaKeywords) {
      metaKeywords = document.createElement('meta');
      metaKeywords.name = 'keywords';
      document.head.appendChild(metaKeywords);
    }
    metaKeywords.setAttribute('content', 'data recovery Muscat, استعادة البيانات مسقط, HDD recovery Oman, SSD recovery Muscat, RAID recovery Oman, NAS recovery Muscat, mobile data recovery Oman, hard drive recovery Muscat, server recovery Oman');

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', 'https://www.spacedatarecovery.com/DataRecovery');
  }, []);

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Data Recovery Services",
    "description": "Professional data recovery services in Oman for all storage devices - HDD, SSD, RAID, NAS, mobile phones, and more.",
    "provider": {
      "@type": "LocalBusiness",
      "name": "Space Data Recovery",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Office #204, Azaiba Mall",
        "addressLocality": "Muscat",
        "addressCountry": "OM"
      },
      "telephone": "+968-963-12346"
    },
    "areaServed": {"@type": "Country", "name": "Oman"},
    "url": typeof window !== 'undefined' ? window.location.href : ''
  };

  return (
    <>
      <script type="application/ld+json">
        {JSON.stringify(schemaData)}
      </script>
      <div className="pt-24" dir={isRTL ? 'rtl' : 'ltr'}>
        {/* Hero */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-blue-200 text-sm mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <HardDrive className="w-4 h-4" />
              {isRTL ? 'خدمة احترافية' : 'Professional Service'}
            </motion.div>
            <motion.h1 
              className="text-4xl md:text-5xl font-bold text-white mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              {isRTL ? 'خدمات استعادة البيانات في عُمان' : 'Data Recovery Services in Oman'}
            </motion.h1>
            <motion.p 
              className="text-xl text-blue-100 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              {isRTL 
                ? 'نستعيد البيانات من جميع أنواع وسائط التخزين بأعلى معدلات النجاح'
                : 'We recover data from all types of storage media with the highest success rates'}
            </motion.p>
            <motion.div
              className="flex flex-wrap justify-center gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <div className="flex items-center gap-2 text-white/80">
                <Shield className="w-5 h-5" />
                <span>{isRTL ? 'لا بيانات - لا رسوم' : 'No Data - No Fee'}</span>
              </div>
              <div className="flex items-center gap-2 text-white/80">
                <Clock className="w-5 h-5" />
                <span>{isRTL ? 'تقييم سريع' : 'Quick Evaluation'}</span>
              </div>
              <div className="flex items-center gap-2 text-white/80">
                <Award className="w-5 h-5" />
                <span>{isRTL ? 'غرفة نظيفة معتمدة' : 'ISO Certified Clean Room'}</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              {isRTL ? 'خدمات الاسترداد المتخصصة' : 'Specialized Recovery Services'}
            </h2>
            <p className="max-w-2xl mx-auto text-gray-500">
              {isRTL
                ? 'انقر على أي خدمة للحصول على معلومات مفصلة حول عملية الاسترداد'
                : 'Click on any service for detailed information about the recovery process'}
            </p>
          </div>

          {/* Top row: 2 columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            {recoveryServices.slice(0, 4).map((service, index) => (
              <CinematicCard key={index} service={service} index={index} isRTL={isRTL} tall />
            ))}
          </div>

          {/* Middle + bottom rows: 3 columns */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {recoveryServices.slice(4).map((service, index) => (
              <CinematicCard key={index + 4} service={service} index={index + 4} isRTL={isRTL} />
            ))}
          </div>
        </div>
      </section>

      {/* Process - How It Works */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            {/* Badge */}
            <div className="inline-flex items-center px-4 py-2 bg-[#e8f0fe] rounded-full text-[#2e5bff] text-sm font-medium mb-6">
              {isRTL ? 'كيف يعمل' : 'How It Works'}
            </div>
            
            {/* Title */}
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {isRTL ? '4 خطوات بسيطة لاستعادة بياناتك' : '4 Simple Steps to Recover Your Data'}
            </h2>
            
            {/* Subtitle */}
            <p className="text-gray-500 max-w-2xl mx-auto">
              {isRTL ? 'من أول اتصال إلى تسليم البيانات — شفافية كاملة، بدون مفاجآت' : 'From first contact to data delivery — full transparency, no surprises'}
            </p>
          </motion.div>

          {/* Horizontal Process Flow */}
          <div className="relative max-w-5xl mx-auto">
            {/* Connecting line with gradient */}
            <div className="absolute top-8 left-0 right-0 h-0.5 hidden md:block"
              style={{ background: 'linear-gradient(90deg, #2e5bff 0%, #a03bff 33%, #28a745 66%, #ff7f2a 100%)' }}
            />
            
            {/* Steps */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
              {process.map((step, index) => (
                <motion.div
                  key={step.step}
                  className="flex flex-col items-center text-center"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  {/* Node circle with number badge */}
                  <div className="relative mb-6">
                    <div
                      className="w-16 h-16 rounded-full flex items-center justify-center shadow-lg"
                      style={{
                        backgroundColor: step.color,
                        boxShadow: `0 4px 14px ${step.color}40`
                      }}
                    >
                      <step.icon className="w-8 h-8 text-white" />
                    </div>
                    {/* Step number badge */}
                    <div 
                      className="absolute -top-1 -right-1 w-7 h-7 rounded-full bg-white flex items-center justify-center text-xs font-bold shadow-md"
                      style={{ color: step.color }}
                    >
                      {String(step.step).padStart(2, '0')}
                    </div>
                  </div>
                  
                  {/* Title */}
                  <h3 className="font-bold text-gray-900 text-base mb-2">
                    {isRTL ? step.titleAr : step.title}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-gray-500 text-sm leading-relaxed max-w-[200px]">
                    {isRTL ? step.descriptionAr : step.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* CTA Button */}
          <motion.div 
            className="text-center mt-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Button asChild size="lg" className="bg-[#2e5bff] hover:bg-[#2548d6] text-white rounded-lg px-8 py-6 text-base font-medium">
              <Link to={createPageUrl('Contact')}>
                {isRTL ? 'قدّم جهازك الآن' : 'Submit Your Device Now'}
                <ArrowRight className={`w-5 h-5 ${isRTL ? 'mr-2 rotate-180' : 'ml-2'}`} />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Supported Brands */}
      <BrandsCarousel />

      {/* CTA */}
      <section className="container mx-auto px-4 py-20">
        <motion.div
          className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-12 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold text-white mb-4">
            {isRTL ? 'هل فقدت بياناتك؟' : 'Lost Your Data?'}
          </h2>
          <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
            {isRTL 
              ? '⚠️ توقف — لا تشغّل الجهاز مجددًا. كل محاولة تزيد خطر الفقدان الدائم. احصل على تشخيص مجاني الآن.'
              : "⚠️ Stop powering it on — every attempt increases risk of permanent loss. Get a free diagnosis now. You only pay if we recover your data."}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button asChild size="lg" className="bg-white text-blue-600 hover:bg-blue-50">
              <Link to={createPageUrl('Contact')}>
                {isRTL ? 'احصل على تقييم' : 'Get Evaluation'}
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
    </>
  );
}