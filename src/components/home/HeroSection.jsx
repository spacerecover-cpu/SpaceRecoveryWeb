import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Shield, Award, Clock,
  Phone, MessageCircle, HardDrive, Server, Smartphone,
  Laptop, Camera, Usb, Database, Disc,
  Landmark, Building2, GraduationCap, Scale, Heart, Image, Cpu, Stethoscope,
} from 'lucide-react';
import { useLanguage } from '../common/LanguageContext';
import DiagnosticWizardModal from '../common/DiagnosticWizardModal';

const LOGO_URL =
  'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/17a50ea85_SpaceRecoveryLogoBlue.png';

const WHATSAPP_URL = 'https://api.whatsapp.com/send?phone=96896312346';
const PHONE_URL = 'tel:+96896312346';

const heroImages = [
  {
    src: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/fa19e701b_2020_10_11_15_47_IMG_4483.jpg',
    caption: { en: 'Clean Room Lab Operations', ar: 'عمليات غرفة التنظيف' },
    sub: { en: 'Class 100 clean room · Muscat, Oman', ar: 'غرفة نظيفة فئة 100 · مسقط، عُمان' },
    badge: { en: 'ISO Certified Lab', ar: 'مختبر معتمد ISO' },
  },
  {
    src: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/972a696b2_10521C82-1C44-4E92-BF9E-284DACFC804F.jpg',
    caption: { en: 'PC-3000 Recovery System', ar: 'نظام استعادة PC-3000' },
    sub: { en: 'Industry-leading recovery hardware', ar: 'أجهزة استعادة رائدة في الصناعة' },
    badge: { en: 'PC-3000 Certified', ar: 'معتمد PC-3000' },
  },
  {
    src: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/af3526d9b_8A850A7E-7C38-4BE7-B81B-C9562FC3B4B4.jpg',
    caption: { en: 'Microscope-Level Precision', ar: 'دقة على مستوى المجهر' },
    sub: { en: 'Micro-soldering & platter inspection', ar: 'لحام دقيق وفحص القرص' },
    badge: { en: 'Class 100 Clean Room', ar: 'غرفة نظيفة فئة 100' },
  },
  {
    src: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/2d6feaf5e_870DA96C-AB36-40D6-882A-0DA43E9722C8.jpg',
    caption: { en: 'HDD Platter Recovery', ar: 'استعادة أقراص HDD' },
    sub: { en: 'Hands-on expert recovery · confidential', ar: 'استعادة يدوية خبيرة · سرية تامة' },
    badge: { en: 'NDA Protected', ar: 'محمي باتفاقية سرية' },
  },
  {
    src: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/aaf9181e9_SRSERVR.jpg',
    caption: { en: 'Server & RAID Recovery', ar: 'استعادة الخوادم و RAID' },
    sub: { en: 'Enterprise-grade server specialists', ar: 'متخصصون في استعادة الخوادم المؤسسية' },
    badge: { en: '24/7 Emergency', ar: 'طوارئ 24/7' },
  },
];

const orbitDevices = [
  { Icon: HardDrive, label: 'HDD', angle: 0 },
  { Icon: Laptop, label: 'Laptop', angle: -45 },
  { Icon: Smartphone, label: 'Phone', angle: -90 },
  { Icon: Server, label: 'Server', angle: -135 },
  { Icon: Usb, label: 'USB', angle: 180 },
  { Icon: Database, label: 'Data', angle: 135 },
  { Icon: Disc, label: 'Disc', angle: 90 },
  { Icon: Camera, label: 'Cam', angle: 45 },
];

const trustItems = [
  { en: 'Banks', ar: 'البنوك', Icon: Landmark, color: 'text-sky-600', bg: 'bg-sky-50' },
  { en: 'Corporates', ar: 'الشركات', Icon: Building2, color: 'text-indigo-600', bg: 'bg-indigo-50' },
  { en: 'Law Firms', ar: 'المحاماة', Icon: Scale, color: 'text-amber-600', bg: 'bg-amber-50' },
  { en: 'Universities', ar: 'الجامعات', Icon: GraduationCap, color: 'text-rose-600', bg: 'bg-rose-50' },
  { en: 'Government', ar: 'الحكومة', Icon: Building2, color: 'text-emerald-600', bg: 'bg-emerald-50' },
  { en: 'Hospitals', ar: 'المستشفيات', Icon: Heart, color: 'text-red-500', bg: 'bg-red-50' },
  { en: 'Photographers', ar: 'المصورون', Icon: Image, color: 'text-purple-600', bg: 'bg-purple-50' },
  { en: 'IT Providers', ar: 'مزودو تقنية المعلومات', Icon: Cpu, color: 'text-teal-600', bg: 'bg-teal-50' },
];

const featurePills = (t) => [
  { icon: Clock, text: t.features.experience },
  { icon: Shield, text: t.features.certified },
  { icon: Award, text: t.features.guarantee },
];

export default function HeroSection() {
  const { t, isRTL } = useLanguage();
  const [active, setActive] = useState(0);
  const [trustIdx, setTrustIdx] = useState(0);
  const [diagOpen, setDiagOpen] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % heroImages.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setTrustIdx((prev) => (prev + 1) % trustItems.length);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      className="relative overflow-hidden bg-gradient-to-b from-white via-white to-blue-50/60 text-slate-900"
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      {/* Ambient background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_15%,rgba(37,99,235,0.10),transparent_45%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_75%,rgba(14,165,233,0.08),transparent_45%)]" />
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(37,99,235,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(37,99,235,0.5) 1px, transparent 1px)',
            backgroundSize: '56px 56px',
          }}
        />
      </div>

      <div className="container mx-auto px-4 pt-32 pb-12 lg:pt-44 lg:pb-24 relative z-10">
        <div className="grid lg:grid-cols-2 gap-6 lg:gap-16 items-center">
          {/* Text column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-50 border border-blue-100 rounded-full text-xs text-blue-700 mb-4">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
              {isRTL ? 'شركة #1 في عُمان لاستعادة البيانات' : "Oman's #1 Data Recovery Company"}
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-5xl font-bold leading-[1.15] tracking-tight text-slate-900 mb-3">
              <span className="block">
                {isRTL ? 'استعادة بيانات احترافية وآمنة' : 'Professional & Secure'}
              </span>
              <span className="block">
                {isRTL ? 'في عُمان' : 'Data Recovery in Oman'}
              </span>
            </h1>
            <p className="text-base lg:text-lg font-medium text-blue-600 mb-4">
              {isRTL
                ? 'HDD · SSD · خوادم · موبايل · كاميرات · بطاقات SD'
                : 'HDD · SSD · Server · Mobile · CCTV · SD Cards'}
            </p>

            <p className="text-sm text-slate-600 mb-5 max-w-xl leading-relaxed">
              {isRTL
                ? 'Space Data Recovery™ تستعيد ملايين البيانات المفقودة يوميًا بنجاح. مزود خدمة استعادة البيانات الرائد في الشرق الأوسط وجنوب آسيا.'
                : 'Space Data Recovery™ successfully recovers millions of lost data every day. The leading data recovery service provider in the Middle East & South Asia.'}
            </p>

            {/* Feature pills */}
            <div className="flex flex-wrap gap-2 mb-6">
              {featurePills(t).map((f, i) => (
                <div
                  key={i}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200 rounded-full text-slate-700 text-xs shadow-sm"
                >
                  <f.icon className="w-3.5 h-3.5 text-emerald-500" />
                  {f.text}
                </div>
              ))}
            </div>

            {/* CTAs — equal width, equal height, stacked on mobile */}
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 bg-[#25D366] text-white rounded-xl font-semibold text-sm hover:bg-[#1ebe5d] transition-colors shadow-lg shadow-emerald-500/20"
              >
                <MessageCircle className="w-4 h-4" />
                {isRTL ? 'واتساب' : 'WhatsApp'}
              </a>
              <a
                href={PHONE_URL}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-semibold text-sm transition-colors shadow-lg shadow-blue-500/20"
              >
                <Phone className="w-4 h-4" />
                {isRTL ? 'اتصل الآن' : 'Call Now'}
              </a>
              <button
                type="button"
                onClick={() => setDiagOpen(true)}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 bg-white border-2 border-blue-200 text-blue-700 rounded-xl font-semibold text-sm hover:border-blue-400 hover:bg-blue-50 transition-colors"
              >
                <Stethoscope className="w-4 h-4" />
                {isRTL ? 'تشخيص الآن' : 'Diagnose Now'}
              </button>
            </div>
            <DiagnosticWizardModal open={diagOpen} onClose={() => setDiagOpen(false)} />
          </motion.div>

          {/* Visual column */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-blue-900/20 ring-1 ring-slate-200">
              <div className="relative w-full h-[280px] sm:h-[420px]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={active}
                    src={heroImages[active].src}
                    alt={isRTL ? heroImages[active].caption.ar : heroImages[active].caption.en}
                    className="absolute inset-0 w-full h-full object-cover"
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    loading="eager"
                  />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/65 via-slate-900/10 to-transparent" />
              </div>

              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white/95 rounded-full text-[11px] font-medium text-slate-800 mb-2">
                    <Shield className="w-3 h-3 text-blue-600" />
                    {isRTL ? heroImages[active].badge.ar : heroImages[active].badge.en}
                  </span>
                  <p className="text-white text-base sm:text-lg font-semibold leading-tight drop-shadow">
                    {isRTL ? heroImages[active].caption.ar : heroImages[active].caption.en}
                  </p>
                  <p className="text-white/80 text-xs mt-0.5">
                    {isRTL ? heroImages[active].sub.ar : heroImages[active].sub.en}
                  </p>
                </div>
              </div>

              {/* Carousel dots */}
              <div className="absolute top-4 right-4 flex items-center gap-1.5">
                {heroImages.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActive(i)}
                    aria-label={`Slide ${i + 1}`}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      i === active ? 'w-6 bg-white' : 'w-1.5 bg-white/50 hover:bg-white/80'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Floating stat card — top-left on mobile (away from dots), outside top-right on desktop */}
            <motion.div
              className="absolute top-2 left-2 sm:-top-4 sm:-right-6 sm:left-auto bg-white rounded-2xl shadow-xl ring-1 ring-slate-100 px-3 py-2 sm:px-4 sm:py-3 flex items-center gap-2 sm:gap-3 z-20"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
            >
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-emerald-100 flex items-center justify-center">
                <Award className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600" />
              </div>
              <div>
                <p className="text-base sm:text-lg font-bold text-slate-900 leading-none">96%</p>
                <p className="text-[10px] text-slate-500 mt-0.5">
                  {isRTL ? 'معدل النجاح' : 'Success Rate'}
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Trusted by — full-width section below the grid (after image on mobile) */}
        <div className="mt-8 pt-6 border-t border-slate-200 lg:mt-12">
          <p className="text-slate-400 text-xs mb-3">
            {isRTL ? 'موثوق من قبل:' : 'Trusted by:'}
          </p>
          <div className="flex gap-2 overflow-hidden">
            {[0, 1, 2, 3].map((offset) => {
              const item = trustItems[(trustIdx + offset) % trustItems.length];
              return (
                <motion.span
                  key={trustIdx + offset}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: offset * 0.05 }}
                  className={`items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-slate-600 text-xs shadow-sm whitespace-nowrap flex-shrink-0 ${
                    offset >= 2 ? 'hidden sm:flex' : 'flex'
                  }`}
                >
                  <span className={`w-6 h-6 rounded-md flex items-center justify-center ${item.bg}`}>
                    {item.Icon && <item.Icon className={`w-3.5 h-3.5 ${item.color}`} />}
                  </span>
                  {isRTL ? item.ar : item.en}
                </motion.span>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}