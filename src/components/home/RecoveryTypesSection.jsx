import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  HardDrive, Cpu, Server, Smartphone, Camera, 
  Monitor, Laptop, Database, Film, ArrowRight,
  MemoryStick, AlertTriangle
} from 'lucide-react';
import { createPageUrl } from '@/utils';
import { useLanguage } from '../common/LanguageContext';

const recoveryTypes = [
  { icon: HardDrive, name: 'Hard Disk Drive (HDD)', nameAr: 'قرص صلب (HDD)', href: 'HDDRecovery', image: 'https://media.base44.com/images/public/692c780a967ac9ebd28b7a0e/e4ba78df0_generated_image.png', size: 'large' },
  { icon: Cpu, name: 'Solid State Drive (SSD)', nameAr: 'محرك الحالة الصلبة (SSD)', href: 'SSDRecovery', image: 'https://media.base44.com/images/public/692c780a967ac9ebd28b7a0e/c0e340d02_generated_image.png', size: 'large' },
  { icon: Server, name: 'RAID Server', nameAr: 'خادم RAID', href: 'RAIDRecovery', image: 'https://media.base44.com/images/public/692c780a967ac9ebd28b7a0e/eb5b10495_generated_image.png', size: 'large' },
  { icon: MemoryStick, name: 'Memory Card', nameAr: 'بطاقة الذاكرة', href: 'MemoryCardRecovery', image: 'https://media.base44.com/images/public/692c780a967ac9ebd28b7a0e/d6c3d5d76_generated_image.png', size: 'small' },
  { icon: AlertTriangle, name: 'Ransomware', nameAr: 'برامج الفدية', href: 'RansomwareRecovery', image: 'https://media.base44.com/images/public/692c780a967ac9ebd28b7a0e/90d3a73b9_generated_image.png', size: 'small' },
  { icon: Smartphone, name: 'Mobile Phone', nameAr: 'الهاتف المحمول', href: 'MobileRecovery', image: 'https://media.base44.com/images/public/692c780a967ac9ebd28b7a0e/29429628e_generated_image.png', size: 'small' },
  { icon: Monitor, name: 'iMac / Mac', nameAr: 'آيماك / ماك', href: 'iMacRecovery', image: 'https://media.base44.com/images/public/692c780a967ac9ebd28b7a0e/990190e7d_generated_image.png', size: 'small' },
  { icon: Laptop, name: 'Laptop', nameAr: 'لابتوب', href: 'LaptopRecovery', image: 'https://media.base44.com/images/public/692c780a967ac9ebd28b7a0e/d81c784e4_generated_image.png', size: 'small' },
  { icon: Database, name: 'NAS Storage', nameAr: 'تخزين NAS', href: 'NASRecovery', image: 'https://media.base44.com/images/public/692c780a967ac9ebd28b7a0e/3a413a918_generated_image.png', size: 'small' },
  { icon: Film, name: 'CCTV / DVR', nameAr: 'CCTV / DVR', href: 'CCTVRecovery', image: 'https://media.base44.com/images/public/692c780a967ac9ebd28b7a0e/e267129bd_generated_image.png', size: 'small' },
  { icon: Camera, name: 'Camera', nameAr: 'كاميرا', href: 'CameraRecovery', image: 'https://media.base44.com/images/public/692c780a967ac9ebd28b7a0e/cd91fbbda_generated_image.png', size: 'small' },
];

function BentoCard({ type, isRTL, className = '', delay = 0, large = false }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
    >
      <Link
        to={createPageUrl(type.href)}
        className="group relative flex flex-col h-full rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
      >
        {/* Photo */}
        <div className="absolute inset-0">
          <img
            src={type.image}
            alt={isRTL ? type.nameAr : type.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/30 to-slate-900/10 group-hover:from-slate-900/90 transition-all duration-300" />
        </div>

        {/* Icon badge */}
        <div className="absolute top-3 left-3">
          <div className="w-9 h-9 rounded-xl bg-white/15 backdrop-blur-sm border border-white/25 flex items-center justify-center group-hover:bg-blue-600 transition-colors duration-300">
            <type.icon className="w-4 h-4 text-white" />
          </div>
        </div>

        {/* Label */}
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <p className={`text-white font-semibold leading-tight drop-shadow ${large ? 'text-lg' : 'text-sm'}`}>
            {isRTL ? type.nameAr : type.name}
          </p>
          <span className="inline-flex items-center gap-1 text-blue-300 text-xs mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            {isRTL ? 'اعرف المزيد' : 'Learn more'} <ArrowRight className="w-3 h-3" />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}

export default function RecoveryTypesSection() {
  const { isRTL } = useLanguage();
  const featured = recoveryTypes.slice(0, 3);   // HDD, SSD, RAID — large tiles
  const rest = recoveryTypes.slice(3);            // remaining 9 — small tiles

  return (
    <section className="py-20 bg-slate-50" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.span
            className="inline-block px-4 py-2 bg-red-100 text-red-700 rounded-full text-sm font-medium mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            {isRTL ? 'أنواع الاسترداد' : 'Recovery Types'}
          </motion.span>
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            {isRTL ? 'نستعيد البيانات من أي جهاز' : 'We Recover Data From Any Device'}
          </motion.h2>
          <motion.p
            className="text-gray-500 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            {isRTL
              ? 'بغض النظر عن نوع الجهاز أو سبب الفشل، لدينا الخبرة والأدوات لاستعادة بياناتك'
              : 'Regardless of device type or failure cause, we have the expertise and tools to recover your data'}
          </motion.p>
        </div>

        {/* Bento Grid */}
        <div className="space-y-3">
          {/* Row 1: 3 large featured tiles */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {featured.map((type, i) => (
              <BentoCard
                key={type.href}
                type={type}
                isRTL={isRTL}
                className="h-44 sm:h-56 md:h-64"
                delay={i * 0.08}
                large
              />
            ))}
          </div>

          {/* Row 2+3: small tiles — 2-col on mobile, 4-col on tablet+ */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {rest.map((type, i) => (
              <BentoCard
                key={type.href}
                type={type}
                isRTL={isRTL}
                className="h-36 sm:h-40 md:h-44"
                delay={0.24 + i * 0.04}
              />
            ))}
          </div>
        </div>

        {/* View All */}
        <motion.div
          className="text-center mt-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <Link
            to={createPageUrl('DataRecovery')}
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium text-sm transition-colors shadow-md shadow-blue-500/20 group"
          >
            {isRTL ? 'عرض جميع خدمات الاسترداد' : 'View All Recovery Services'}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}