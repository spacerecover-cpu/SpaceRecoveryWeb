import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Menu, X, ChevronDown, Phone, Mail, Clock, MapPin,
  HardDrive, Shield, Trash2, Lock, Database, Globe, Settings, ArrowRightLeft
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { createPageUrl } from '@/utils';
import { useLanguage } from '../common/LanguageContext';
import DiagnosticWizardModal from '../common/DiagnosticWizardModal';
import AzaibaMallLink from '../common/AzaibaMallLink';
import { events as analyticsEvents } from '@/lib/analytics';

const services = [
  { name: 'Data Recovery', nameAr: 'استعادة البيانات', href: 'DataRecovery', icon: HardDrive },
  { name: 'Digital Forensics', nameAr: 'الطب الشرعي الرقمي', href: 'DigitalForensics', icon: Shield },
  { name: 'Data Destruction', nameAr: 'إتلاف البيانات', href: 'DataDestruction', icon: Trash2 },
  { name: 'Cyber Security', nameAr: 'الأمن السيبراني', href: 'CyberSecurity', icon: Lock },
  { name: 'Data Backup', nameAr: 'النسخ الاحتياطي', href: 'DataBackup', icon: Database },
  { name: 'IT Services', nameAr: 'خدمات تقنية المعلومات', href: 'ITServices', icon: Settings },
  { name: 'Data Transfer', nameAr: 'نقل البيانات', href: 'DataTransfer', icon: ArrowRightLeft },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [diagOpen, setDiagOpen] = useState(false);
  const { language, toggleLanguage, t, isRTL } = useLanguage();
  const location = useLocation();
  
  // Check if we're on the home page
  const isHomePage = location.pathname === '/' || location.pathname === '/Home';

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Always use the clean white solid header
  const useSolidHeader = true;

  return (
    <>
    <DiagnosticWizardModal open={diagOpen} onClose={() => setDiagOpen(false)} />
    <header 
      className={`fixed top-10 left-0 right-0 z-40 transition-all duration-300 ${
        useSolidHeader ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-gray-900/60 backdrop-blur-sm'
      }`}
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      {/* Main Nav */}
      <nav className="container mx-auto px-4 py-3 sm:py-4" aria-label="Main navigation">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to={createPageUrl('Home')} className="flex items-center gap-3">
            <div className="relative">
              <div className={`w-10 h-10 rounded-xl overflow-hidden flex items-center justify-center`}>
                <img 
                  src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/17a50ea85_SpaceRecoveryLogoBlue.png"
                  alt="Space Recovery — Home"
                  className="w-full h-full object-contain rounded-xl"
                  style={{ imageRendering: 'crisp-edges' }}
                />
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse" />
            </div>
            <div>
              <span className={`font-bold text-lg sm:text-xl ${useSolidHeader ? 'text-gray-900' : 'text-white'}`}>
                Space Recovery
              </span>
              <p className={`text-xs hidden sm:block ${useSolidHeader ? 'text-gray-500' : 'text-white/70'}`}>
                Data Recovery & Forensics
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            <Link 
              to={createPageUrl('Home')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                useSolidHeader ? 'text-gray-700 hover:bg-gray-100' : 'text-white/90 hover:bg-white/10'
              }`}
            >
              {t.nav.home}
            </Link>

            {/* Services Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setIsServicesOpen(true)}
              onMouseLeave={() => setIsServicesOpen(false)}
            >
              <button
                aria-haspopup="true"
                aria-expanded={isServicesOpen}
                className={`flex items-center gap-1 px-4 py-2 rounded-lg font-medium transition-colors ${
                  useSolidHeader ? 'text-gray-700 hover:bg-gray-100' : 'text-white/90 hover:bg-white/10'
                }`}
              >
                {t.nav.services}
                <ChevronDown className={`w-4 h-4 transition-transform ${isServicesOpen ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {isServicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full left-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden"
                  >
                    <Link
                      to={createPageUrl('Services')}
                      className="flex items-center gap-3 px-4 py-3 hover:bg-blue-50 transition-colors group border-b border-gray-100 font-semibold"
                    >
                      <Globe className="w-5 h-5 text-blue-600 group-hover:scale-110 transition-transform" />
                      <span className="text-gray-900 group-hover:text-blue-600">
                        {isRTL ? 'جميع الخدمات' : 'All Services'}
                      </span>
                    </Link>
                    {services.map((service) => (
                      <Link
                        key={service.href}
                        to={createPageUrl(service.href)}
                        className="flex items-center gap-3 px-4 py-3 hover:bg-blue-50 transition-colors group"
                      >
                        <service.icon className="w-5 h-5 text-blue-600 group-hover:scale-110 transition-transform" />
                        <span className="text-gray-700 group-hover:text-blue-600">
                          {isRTL ? service.nameAr : service.name}
                        </span>
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link 
              to={createPageUrl('About')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                useSolidHeader ? 'text-gray-700 hover:bg-gray-100' : 'text-white/90 hover:bg-white/10'
              }`}
            >
              {t.nav.about}
            </Link>
            <Link 
              to={createPageUrl('Gallery')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                useSolidHeader ? 'text-gray-700 hover:bg-gray-100' : 'text-white/90 hover:bg-white/10'
              }`}
            >
              {isRTL ? 'معرض الصور' : 'Gallery'}
            </Link>
            <Link 
              to={createPageUrl('Blog')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                useSolidHeader ? 'text-gray-700 hover:bg-gray-100' : 'text-white/90 hover:bg-white/10'
              }`}
            >
              {t.nav.blog}
            </Link>
            <Link 
              to={createPageUrl('FAQ')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                useSolidHeader ? 'text-gray-700 hover:bg-gray-100' : 'text-white/90 hover:bg-white/10'
              }`}
            >
              {t.nav.faq}
            </Link>
            <Link 
              to="/Pricing"
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                useSolidHeader ? 'text-gray-700 hover:bg-gray-100' : 'text-white/90 hover:bg-white/10'
              }`}
            >
              {isRTL ? 'الأسعار' : 'Pricing'}
            </Link>
            <Link 
              to={createPageUrl('Contact')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                useSolidHeader ? 'text-gray-700 hover:bg-gray-100' : 'text-white/90 hover:bg-white/10'
              }`}
            >
              {t.nav.contact}
            </Link>
          </div>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center gap-3">
            <Button
              onClick={() => { setDiagOpen(true); analyticsEvents.diagnosticWizardStart(); }}
              className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white shadow-lg shadow-red-500/25"
            >
              {isRTL ? 'ابدأ التشخيص الآن' : 'Diagnosis Now'}
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            className={`lg:hidden p-2 rounded-lg ${useSolidHeader ? 'text-gray-700' : 'text-white'}`}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            id="mobile-menu" className="lg:hidden bg-white border-t max-h-[80vh] overflow-y-auto"
          >
            <div className="container mx-auto px-4 py-4 space-y-2">
              {/* Language Toggle - prominent at top */}
              <button
                type="button"
                onClick={() => { toggleLanguage(); setIsMobileMenuOpen(false); }}
                className="w-full flex items-center justify-center gap-2 py-3 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-xl font-semibold text-sm border border-blue-200 transition-colors"
              >
                <Globe className="w-4 h-4" />
                {language === 'en' ? 'تبديل إلى العربية' : 'Switch to English'}
              </button>

              <Link 
                to={createPageUrl('Home')}
                className="block px-4 py-3 rounded-lg hover:bg-gray-50 font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {t.nav.home}
              </Link>
              
              <div className="px-4 py-2 text-sm font-semibold text-gray-500 uppercase">
                {t.nav.services}
              </div>
              {services.map((service) => (
                <Link
                  key={service.href}
                  to={createPageUrl(service.href)}
                  className="flex items-center gap-3 px-6 py-2 rounded-lg hover:bg-gray-50"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <service.icon className="w-5 h-5 text-blue-600" />
                  <span>{isRTL ? service.nameAr : service.name}</span>
                </Link>
              ))}

              <Link 
                to={createPageUrl('About')}
                className="block px-4 py-3 rounded-lg hover:bg-gray-50 font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {t.nav.about}
              </Link>
              <Link 
                to={createPageUrl('Gallery')}
                className="block px-4 py-3 rounded-lg hover:bg-gray-50 font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {isRTL ? 'معرض الصور' : 'Gallery'}
              </Link>
              <Link 
                to={createPageUrl('Blog')}
                className="block px-4 py-3 rounded-lg hover:bg-gray-50 font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {t.nav.blog}
              </Link>
              <Link 
                to={createPageUrl('FAQ')}
                className="block px-4 py-3 rounded-lg hover:bg-gray-50 font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {t.nav.faq}
              </Link>
              <Link 
                to="/Pricing"
                className="block px-4 py-3 rounded-lg hover:bg-gray-50 font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {isRTL ? 'الأسعار' : 'Pricing'}
              </Link>
              <Link 
                to={createPageUrl('Contact')}
                className="block px-4 py-3 rounded-lg hover:bg-gray-50 font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {t.nav.contact}
              </Link>

              {/* Mobile Contact Details */}
              <div className="pt-4 border-t space-y-3">
                <a href="tel:+96896312346" className="flex items-center gap-3 px-4 py-2 text-gray-700">
                  <Phone className="w-4 h-4 text-red-600" />
                  <span className="text-sm">+968 963 12346</span>
                </a>
                <a href="mailto:info@spacedatarecovery.com" className="flex items-center gap-3 px-4 py-2 text-gray-700">
                  <Mail className="w-4 h-4 text-red-600" />
                  <span className="text-sm">info@spacedatarecovery.com</span>
                </a>
                <div className="flex items-center gap-3 px-4 py-2 text-gray-700">
                  <MapPin className="w-4 h-4 text-red-600" />
                  <span className="text-sm"><AzaibaMallLink />, Muscat</span>
                </div>
                <button
                  type="button"
                  onClick={toggleLanguage}
                  className="flex items-center gap-2 px-4 py-2 text-gray-600 w-full cursor-pointer font-medium"
                >
                  <Globe className="w-4 h-4" />
                  {language === 'en' ? 'العربية' : 'English'}
                </button>
                <Button
                  onClick={() => { setIsMobileMenuOpen(false); setDiagOpen(true); analyticsEvents.diagnosticWizardStart(); }}
                  className="w-full bg-gradient-to-r from-red-500 to-red-600"
                >
                  {isRTL ? 'ابدأ التشخيص الآن' : 'Diagnosis Now'}
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
    </>
  );
}