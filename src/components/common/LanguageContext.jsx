import React, { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

export const translations = {
  en: {
    nav: {
      home: 'Home',
      services: 'Services',
      dataRecovery: 'Data Recovery',
      digitalForensics: 'Digital Forensics',
      dataDestruction: 'Data Destruction',
      cyberSecurity: 'Cyber Security',
      dataBackup: 'Data Backup',
      about: 'About Us',
      blog: 'Blog',
      contact: 'Contact',
      faq: 'FAQ',
      getQuote: 'Quick Evaluation',
      dataTransfer: 'Data Transfer'
    },
    hero: {
      title: "Oman's Leading Data Recovery & Digital Forensics Experts",
      subtitle: 'Recovering what matters most with cutting-edge technology and certified expertise',
      cta: 'Get Quick Evaluation',
      emergency: '24/7 Emergency Support'
    },
    features: {
      experience: '10+ Years Experience',
      cases: '10,000+ Cases Solved',
      certified: 'ISO Certified Lab',
      guarantee: 'No Data - No Fee'
    },
    hours: {
      title: 'Working Hours',
      sunThur: 'Sun - Thu: 9AM - 8PM',
      sat: 'Sat: 10AM - 8PM',
      closed: 'Fri & Holidays: Closed',
      emergency: 'Emergency: 24/7'
    },
    footer: {
      tagline: 'Your trusted partner in data recovery and digital forensics',
      quickLinks: 'Quick Links',
      services: 'Our Services',
      contact: 'Contact Info',
      policies: 'Policies',
      rights: 'All Rights Reserved'
    },
    contact: {
      title: 'Contact Us',
      name: 'Your Name',
      email: 'Email Address',
      phone: 'Phone Number',
      service: 'Service Type',
      device: 'Device Type',
      message: 'Your Message',
      attachment: 'Attach Files',
      submit: 'Send Message',
      emergency: 'Emergency Case'
    }
  },
  ar: {
    nav: {
      home: 'الرئيسية',
      services: 'الخدمات',
      dataRecovery: 'استعادة البيانات',
      digitalForensics: 'الطب الشرعي الرقمي',
      dataDestruction: 'إتلاف البيانات',
      cyberSecurity: 'الأمن السيبراني',
      dataBackup: 'النسخ الاحتياطي',
      about: 'من نحن',
      blog: 'المدونة',
      contact: 'اتصل بنا',
      faq: 'الأسئلة الشائعة',
      getQuote: 'تقييم سريع',
      dataTransfer: 'نقل البيانات'
    },
    hero: {
      title: 'الخبراء الرائدون في استعادة البيانات والطب الشرعي الرقمي في عُمان',
      subtitle: 'استعادة ما يهمك أكثر بأحدث التقنيات والخبرة المعتمدة',
      cta: 'احصل على تقييم سريع',
      emergency: 'دعم طوارئ 24/7'
    },
    features: {
      experience: '+10 سنوات خبرة',
      cases: '+10,000 حالة تم حلها',
      certified: 'مختبر معتمد ISO',
      guarantee: 'لا بيانات - لا رسوم'
    },
    hours: {
      title: 'ساعات العمل',
      sunThur: 'الأحد - الخميس: 9ص - 8م',
      sat: 'السبت: 10ص - 8م',
      closed: 'الجمعة والعطلات: مغلق',
      emergency: 'الطوارئ: 24/7'
    },
    footer: {
      tagline: 'شريكك الموثوق في استعادة البيانات والطب الشرعي الرقمي',
      quickLinks: 'روابط سريعة',
      services: 'خدماتنا',
      contact: 'معلومات الاتصال',
      policies: 'السياسات',
      rights: 'جميع الحقوق محفوظة'
    },
    contact: {
      title: 'اتصل بنا',
      name: 'الاسم',
      email: 'البريد الإلكتروني',
      phone: 'رقم الهاتف',
      service: 'نوع الخدمة',
      device: 'نوع الجهاز',
      message: 'رسالتك',
      attachment: 'إرفاق ملفات',
      submit: 'إرسال',
      emergency: 'حالة طوارئ'
    }
  }
};

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    if (typeof window !== 'undefined') {
      try { return localStorage.getItem('space-recovery-lang') || 'en'; } catch { return 'en'; }
    }
    return 'en';
  });

  const toggleLanguage = () => {
    setLanguage((prev) => {
      const newLang = prev === 'en' ? 'ar' : 'en';
      try { localStorage.setItem('space-recovery-lang', newLang); } catch {}
      return newLang;
    });
  };

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  const t = translations[language];
  const isRTL = language === 'ar';
  const value = { language, toggleLanguage, t, isRTL };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    return { language: 'en', toggleLanguage: () => {}, t: translations.en, isRTL: false };
  }
  return context;
}

export default LanguageContext;