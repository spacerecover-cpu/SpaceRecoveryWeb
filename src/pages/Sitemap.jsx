import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Home, HardDrive, Shield, Trash2, ArrowRightLeft, Database, Lock, 
  Settings, Phone, Info, FileText, MessageCircle, Wrench, Server,
  Smartphone, Laptop, Camera, Film, AlertTriangle, ChevronRight
} from 'lucide-react';
import { createPageUrl } from '@/utils';
import { useLanguage } from '../components/common/LanguageContext';

const siteStructure = [
  {
    title: 'Main Pages',
    titleAr: 'الصفحات الرئيسية',
    icon: Home,
    links: [
      { name: 'Home', nameAr: 'الرئيسية', href: 'Home', icon: Home },
      { name: 'About Us', nameAr: 'من نحن', href: 'About', icon: Info },
      { name: 'Services', nameAr: 'الخدمات', href: 'Services', icon: Wrench },
      { name: 'Contact Us', nameAr: 'اتصل بنا', href: 'Contact', icon: Phone },
      { name: 'Blog', nameAr: 'المدونة', href: 'Blog', icon: FileText },
      { name: 'FAQ', nameAr: 'الأسئلة الشائعة', href: 'FAQ', icon: MessageCircle },
    ]
  },
  {
    title: 'Services',
    titleAr: 'الخدمات',
    icon: Wrench,
    links: [
      { name: 'Data Recovery', nameAr: 'استعادة البيانات', href: 'DataRecovery', icon: HardDrive },
      { name: 'Digital Forensics', nameAr: 'الطب الشرعي الرقمي', href: 'DigitalForensics', icon: Shield },
      { name: 'Data Destruction', nameAr: 'إتلاف البيانات', href: 'DataDestruction', icon: Trash2 },
      { name: 'Data Transfer', nameAr: 'نقل البيانات', href: 'DataTransfer', icon: ArrowRightLeft },
      { name: 'Data Backup Solutions', nameAr: 'حلول النسخ الاحتياطي', href: 'DataBackup', icon: Database },
      { name: 'Cyber Security', nameAr: 'الأمن السيبراني', href: 'CyberSecurity', icon: Lock },
      { name: 'IT Services', nameAr: 'خدمات تقنية المعلومات', href: 'ITServices', icon: Settings },
    ]
  },
  {
    title: 'Data Recovery Types',
    titleAr: 'أنواع استعادة البيانات',
    icon: HardDrive,
    links: [
      { name: 'HDD Recovery', nameAr: 'استرداد HDD', href: 'HDDRecovery', icon: HardDrive },
      { name: 'SSD Recovery', nameAr: 'استرداد SSD', href: 'SSDRecovery', icon: HardDrive },
      { name: 'RAID Recovery', nameAr: 'استرداد RAID', href: 'RAIDRecovery', icon: Server },
      { name: 'NAS Recovery', nameAr: 'استرداد NAS', href: 'NASRecovery', icon: Database },
      { name: 'Mobile Recovery', nameAr: 'استرداد الهاتف المحمول', href: 'MobileRecovery', icon: Smartphone },
      { name: 'iMac / MacBook Recovery', nameAr: 'استرداد iMac / MacBook', href: 'iMacRecovery', icon: Laptop },
      { name: 'Laptop Recovery', nameAr: 'استرداد اللابتوب', href: 'LaptopRecovery', icon: Laptop },
      { name: 'Camera & Memory Card', nameAr: 'الكاميرا وبطاقة الذاكرة', href: 'CameraRecovery', icon: Camera },
      { name: 'CCTV / DVR Recovery', nameAr: 'استرداد CCTV / DVR', href: 'CCTVRecovery', icon: Film },
      { name: 'Ransomware Recovery', nameAr: 'استرداد برامج الفدية', href: 'RansomwareRecovery', icon: AlertTriangle },
    ]
  },
  {
    title: 'Resources',
    titleAr: 'الموارد',
    icon: FileText,
    links: [
      { name: 'Blog', nameAr: 'المدونة', href: 'Blog', icon: FileText },
      { name: 'FAQ', nameAr: 'الأسئلة الشائعة', href: 'FAQ', icon: MessageCircle },
      { name: 'Diagnostic Wizard', nameAr: 'معالج التشخيص', href: 'DiagnosticWizard', icon: Wrench },
    ]
  },
  {
    title: 'Legal',
    titleAr: 'قانوني',
    icon: Shield,
    links: [
      { name: 'Terms & Conditions', nameAr: 'الشروط والأحكام', href: 'TermsConditions', icon: FileText },
      { name: 'Data Security Policy', nameAr: 'سياسة أمن البيانات', href: 'DataSecurityPolicy', icon: Shield },
    ]
  }
];

export default function Sitemap() {
  const { isRTL } = useLanguage();

  useEffect(() => {
    window.scrollTo(0, 0);

    document.title = 'Sitemap - Navigate Our Website | Space Data Recovery';
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Complete sitemap of Space Data Recovery website. Find all pages including services, data recovery types, resources, and contact information.');
    } else {
      const meta = document.createElement('meta');
      meta.name = 'description';
      meta.content = 'Complete sitemap of Space Data Recovery website. Find all pages including services, data recovery types, resources, and contact information.';
      document.head.appendChild(meta);
    }

    let metaRobots = document.querySelector('meta[name="robots"]');
    if (!metaRobots) {
      metaRobots = document.createElement('meta');
      metaRobots.name = 'robots';
      document.head.appendChild(metaRobots);
    }
    metaRobots.setAttribute('content', 'index, follow');
  }, []);

  // Generate XML sitemap data for SEO
  const generateXMLSitemap = () => {
    const baseUrl = typeof window !== 'undefined' ? window.location.origin : 'https://www.spacedatarecovery.com';
    let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
    xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';
    
    siteStructure.forEach(section => {
      section.links.forEach(link => {
        xml += `  <url>\n`;
        xml += `    <loc>${baseUrl}/${link.href}</loc>\n`;
        xml += `    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>\n`;
        xml += `    <changefreq>weekly</changefreq>\n`;
        xml += `    <priority>${link.href === 'Home' ? '1.0' : '0.8'}</priority>\n`;
        xml += `  </url>\n`;
      });
    });
    
    xml += '</urlset>';
    return xml;
  };

  const downloadXMLSitemap = () => {
    const xml = generateXMLSitemap();
    const blob = new Blob([xml], { type: 'application/xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sitemap.xml';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="pt-32 pb-20" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <motion.h1 
              className="text-4xl md:text-5xl font-bold text-white mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {isRTL ? 'خريطة الموقع' : 'Sitemap'}
            </motion.h1>
            <motion.p 
              className="text-xl text-blue-100 mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              {isRTL 
                ? 'تصفح سريع لجميع صفحات موقعنا وخدماتنا'
                : 'Quick navigation to all our pages and services'}
            </motion.p>
            <motion.button
              onClick={downloadXMLSitemap}
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-blue-600 rounded-lg font-medium hover:bg-blue-50 transition-colors"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <FileText className="w-5 h-5" />
              {isRTL ? 'تحميل XML Sitemap' : 'Download XML Sitemap'}
            </motion.button>
          </div>
        </div>
      </section>

      {/* Sitemap Content */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {siteStructure.map((section, sectionIndex) => (
              <motion.div
                key={sectionIndex}
                className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm hover:shadow-lg transition-shadow"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: sectionIndex * 0.1 }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                    <section.icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    {isRTL ? section.titleAr : section.title}
                  </h2>
                </div>

                <ul className="space-y-2">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <Link
                        to={createPageUrl(link.href)}
                        className="flex items-center gap-3 p-3 rounded-lg hover:bg-blue-50 transition-colors group"
                      >
                        <link.icon className="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition-colors" />
                        <span className="text-gray-700 group-hover:text-blue-600 transition-colors flex-1">
                          {isRTL ? link.nameAr : link.name}
                        </span>
                        <ChevronRight className={`w-4 h-4 text-gray-400 group-hover:text-blue-600 transition-all ${isRTL ? 'rotate-180' : ''} group-hover:translate-x-1`} />
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="container mx-auto px-4">
        <motion.div
          className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-12 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold text-white mb-4">
            {isRTL ? 'لم تجد ما تبحث عنه؟' : "Can't Find What You're Looking For?"}
          </h2>
          <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
            {isRTL 
              ? 'تواصل معنا مباشرة وسيساعدك فريقنا في العثور على الحل المناسب.'
              : 'Contact us directly and our team will help you find the right solution.'}
          </p>
          <Link
            to={createPageUrl('Contact')}
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-blue-600 hover:bg-blue-50 rounded-lg font-medium transition-colors"
          >
            <Phone className="w-5 h-5" />
            {isRTL ? 'اتصل بنا' : 'Contact Us'}
          </Link>
        </motion.div>
      </section>
    </div>
  );
}