import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  HardDrive, Phone, Mail, MapPin, Clock, 
  ChevronRight, ExternalLink, ShieldCheck, Microscope, Award, CreditCard, Lock, Zap
} from 'lucide-react';
import { createPageUrl } from '@/utils';
import SocialLinks from '../common/SocialLinks';
import AzaibaMallLink from '../common/AzaibaMallLink';
import { useLanguage } from '../common/LanguageContext';

const quickLinks = [
  { name: 'Home', nameAr: 'الرئيسية', href: 'Home' },
  { name: 'About Us', nameAr: 'من نحن', href: 'About' },
  { name: 'Gallery', nameAr: 'معرض الصور', href: 'Gallery' },
  { name: 'Blog', nameAr: 'المدونة', href: 'Blog' },
  { name: 'Pricing', nameAr: 'الأسعار', href: 'Pricing' },
  { name: 'FAQ', nameAr: 'الأسئلة الشائعة', href: 'FAQ' },
  { name: 'Contact', nameAr: 'اتصل بنا', href: 'Contact' },
  { name: 'Sitemap', nameAr: 'خريطة الموقع', href: 'Sitemap' },
];

const services = [
  { name: 'Data Recovery', nameAr: 'استعادة البيانات', href: 'DataRecovery' },
  { name: 'Digital Forensics', nameAr: 'الطب الشرعي الرقمي', href: 'DigitalForensics' },
  { name: 'Data Destruction', nameAr: 'إتلاف البيانات', href: 'DataDestruction' },
  { name: 'Cyber Security', nameAr: 'الأمن السيبراني', href: 'CyberSecurity' },
  { name: 'Data Backup', nameAr: 'النسخ الاحتياطي', href: 'DataBackup' },
  { name: 'IT Services', nameAr: 'خدمات تقنية المعلومات', href: 'ITServices' },
  { name: 'Data Transfer', nameAr: 'نقل البيانات', href: 'DataTransfer' },
];

const policies = [
  { name: 'Data Security Policy', nameAr: 'سياسة أمان البيانات', href: 'DataSecurityPolicy' },
  { name: 'Terms & Conditions', nameAr: 'الشروط والأحكام', href: 'TermsConditions' },
];



export default function Footer() {
  const { t, isRTL } = useLanguage();

  return (
    <footer className="bg-gray-900 text-gray-300" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link to={createPageUrl('Home')} className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl overflow-hidden flex items-center justify-center">
                <img 
                  src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/17a50ea85_SpaceRecoveryLogoBlue.png"
                  alt="Space Recovery"
                  className="w-full h-full object-contain rounded-xl"
                  style={{ imageRendering: 'crisp-edges' }}
                />
              </div>
              <div>
                <span className="font-bold text-xl text-white">Space Recovery</span>
                <p className="text-sm text-gray-500">Data Recovery & Forensics</p>
              </div>
            </Link>
            <p className="text-gray-400 mb-6 max-w-md">
              {t.footer.tagline}
            </p>

            {/* Working Hours */}
            <div className="bg-gray-800/50 rounded-xl p-4 mb-6">
              <div className="flex items-center gap-2 text-white font-semibold mb-3">
                <Clock className="w-5 h-5 text-blue-500" />
                {t.hours.title}
              </div>
              <div className="space-y-1 text-sm">
                <p>{t.hours.sunThur}</p>
                <p>{t.hours.sat}</p>
                <p className="text-red-400">{t.hours.closed}</p>
                <p className="text-green-400 font-medium">{t.hours.emergency}</p>
              </div>
            </div>

            <SocialLinks size="md" />
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">{t.footer.quickLinks}</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={createPageUrl(link.href)}
                    className="flex items-center gap-2 hover:text-blue-400 transition-colors group"
                  >
                    <ChevronRight className="w-4 h-4 text-blue-500 group-hover:translate-x-1 transition-transform" />
                    {isRTL ? link.nameAr : link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <Link to={createPageUrl('Services')}>
              <h3 className="text-white font-semibold text-lg mb-6 hover:text-blue-400 transition-colors cursor-pointer inline-flex items-center gap-2">
                {t.footer.services}
                <ChevronRight className="w-4 h-4" />
              </h3>
            </Link>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.href}>
                  <Link
                    to={createPageUrl(service.href)}
                    className="flex items-center gap-2 hover:text-blue-400 transition-colors group"
                  >
                    <ChevronRight className="w-4 h-4 text-blue-500 group-hover:translate-x-1 transition-transform" />
                    {isRTL ? service.nameAr : service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">{t.footer.contact}</h3>
            <div className="space-y-4">
              <a 
                href="tel:+96896312346" 
                className="flex items-start gap-3 hover:text-blue-400 transition-colors"
              >
                <Phone className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p>+968 963 12346</p>
                  <p>+968 963 12347</p>
                </div>
              </a>
              <a 
                href="mailto:info@spacedatarecovery.com" 
                className="flex items-start gap-3 hover:text-blue-400 transition-colors"
              >
                <Mail className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p>info@spacedatarecovery.com</p>
                  <p>help@spacedatarecovery.com</p>
                </div>
              </a>
              <a
                href="https://maps.app.goo.gl/PnMqmXqkryPkmNCP7"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 hover:text-blue-400 transition-colors group"
              >
                <MapPin className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform" />
                <span className="group-hover:underline">Office #204, 2nd Floor, Azaiba Mall, Azaiba, Muscat, Oman PC:130</span>
              </a>
            </div>

            {/* Policies */}
            <div className="mt-6 pt-6 border-t border-gray-800">
              <Link to={createPageUrl('Policy')}>
                <h4 className="text-white font-medium mb-3 hover:text-blue-400 transition-colors cursor-pointer inline-flex items-center gap-2">
                  {t.footer.policies}
                  <ChevronRight className="w-4 h-4" />
                </h4>
              </Link>
              <ul className="space-y-2 text-sm">
                {policies.map((policy) => (
                  <li key={policy.href}>
                    <Link
                      to={createPageUrl(policy.href)}
                      className="hover:text-blue-400 transition-colors"
                    >
                      {isRTL ? policy.nameAr : policy.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>


      </div>

      {/* Trust Badges */}
      <div className="border-t border-gray-800 py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-gray-500">
            {[
               { icon: ShieldCheck, label: 'ISO 27001 Certified' },
               { icon: Microscope, label: 'Class 100 Clean Room' },
               { icon: Award, label: 'PC-3000 Certified' },
               { icon: CreditCard, label: 'No Data – No Fee' },
               { icon: Lock, label: 'NDA & Confidentiality' },
               { icon: Zap, label: '24/7 Emergency' },
             ].map((badge, i) => (
               <span key={i} className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-800 rounded-full text-gray-400 font-medium">
                 <badge.icon className="w-3.5 h-3.5" />
                 {badge.label}
               </span>
             ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 pt-6 pb-28 lg:pb-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
            <p>© {new Date().getFullYear()} Space Recovery. {t.footer.rights}.</p>
            <div className="flex items-center gap-4">
              <a 
                href="https://share.google/2pkgpJ0P6QpF639Lg" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-1 hover:text-blue-400 transition-colors"
              >
                Google Business <ExternalLink className="w-3 h-3" />
              </a>
              <a 
                href="https://linktr.ee/spacedatarecovery" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-1 hover:text-blue-400 transition-colors"
              >
                Linktree <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}