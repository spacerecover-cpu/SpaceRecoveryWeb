import React, { useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Phone, MessageCircle, MapPin, CheckCircle, ArrowRight, HardDrive, Smartphone, Server } from 'lucide-react';
import { createPageUrl } from '@/utils';
import { useLanguage } from '../components/common/LanguageContext';

const cityData = {
  Salalah: {
    en: { name: 'Salalah', region: 'Dhofar Governorate', desc: 'Serving all of Dhofar including Salalah, Thumrait, Mirbat and surrounding areas.' },
    ar: { name: 'صلالة', region: 'محافظة ظفار', desc: 'نخدم محافظة ظفار بأكملها بما في ذلك صلالة وثمريت ومرباط والمناطق المحيطة.' },
  },
  Sohar: {
    en: { name: 'Sohar', region: 'Al Batinah North', desc: 'Serving Sohar, Liwa, Shinas, and all of Al Batinah North Governorate.' },
    ar: { name: 'صحار', region: 'شمال الباطنة', desc: 'نخدم صحار وليوا وشناص وجميع أنحاء محافظة شمال الباطنة.' },
  },
  Nizwa: {
    en: { name: 'Nizwa', region: 'Ad Dakhiliyah', desc: 'Serving Nizwa, Bahla, Adam, and all of the Ad Dakhiliyah Governorate.' },
    ar: { name: 'نزوى', region: 'الداخلية', desc: 'نخدم نزوى وبهلاء وآدم وجميع أنحاء محافظة الداخلية.' },
  },
};

const services = [
  { icon: HardDrive, title: 'HDD & SSD Recovery', titleAr: 'استعادة HDD وSSD' },
  { icon: Smartphone, title: 'Mobile Recovery', titleAr: 'استعادة الهاتف' },
  { icon: Server, title: 'RAID & Server Recovery', titleAr: 'استعادة RAID والخوادم' },
];

export default function CityLanding() {
  const { isRTL } = useLanguage();
  const location = useLocation();
  const cityKey = location.pathname.replace('/', '');
  const city = cityData[cityKey] || cityData.Salalah;
  const cityInfo = isRTL ? city.ar : city.en;

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = `Data Recovery ${city.en.name} | Space Data Recovery Oman`;
    const meta = document.querySelector('meta[name="description"]') || document.createElement('meta');
    meta.name = 'description';
    meta.content = `Professional data recovery in ${city.en.name}, Oman. ISO-certified lab in Muscat. HDD, SSD, mobile & RAID recovery. No Data – No Fee. Call +968 963 12346.`;
    if (!document.querySelector('meta[name="description"]')) document.head.appendChild(meta);
    else document.querySelector('meta[name="description"]').setAttribute('content', meta.content);
  }, [cityKey]);

  return (
    <div className="pt-28 pb-20" dir={isRTL ? 'rtl' : 'ltr'}>
      <section className="bg-gradient-to-br from-blue-700 to-blue-900 py-20">
        <div className="container mx-auto px-4 text-center">
          <motion.div className="flex items-center justify-center gap-2 text-blue-200 text-sm mb-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <MapPin className="w-4 h-4" />
            {cityInfo.region}
          </motion.div>
          <motion.h1 className="text-4xl md:text-5xl font-bold text-white mb-4" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            {isRTL
              ? `استعادة البيانات في ${cityInfo.name}، عُمان`
              : `Data Recovery in ${cityInfo.name}, Oman`}
          </motion.h1>
          <motion.p className="text-blue-100 text-lg max-w-2xl mx-auto mb-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>
            {cityInfo.desc}
          </motion.p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+96896312346" className="flex items-center justify-center gap-2 px-7 py-3.5 bg-white text-blue-700 rounded-xl font-bold hover:bg-blue-50 transition-colors shadow-lg">
              <Phone className="w-5 h-5" /> +968 963 12346
            </a>
            <a href="https://api.whatsapp.com/send?phone=96896312346" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 px-7 py-3.5 bg-green-500 hover:bg-green-600 text-white rounded-xl font-bold transition-colors shadow-lg">
              <MessageCircle className="w-5 h-5" /> WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
          {isRTL ? `خدماتنا في ${cityInfo.name}` : `Our Services in ${cityInfo.name}`}
        </h2>
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {services.map((s, i) => (
            <motion.div key={i} className="p-6 bg-white rounded-xl border border-gray-100 shadow-sm flex items-start gap-4" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center flex-shrink-0">
                <s.icon className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="font-bold text-gray-900">{isRTL ? s.titleAr : s.title}</p>
                <p className="text-gray-500 text-sm mt-1">{isRTL ? 'خدمة احترافية معتمدة' : 'Professional certified service'}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="bg-blue-50 rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              {isRTL ? 'لا بيانات — لا رسوم' : 'No Data – No Fee Guarantee'}
            </h3>
            <p className="text-gray-600">{isRTL ? 'يمكنك إرسال جهازك عبر الشحن أو إحضاره مباشرة لمكتبنا في مسقط.' : 'Ship your device or drop it off at our Muscat office. Free return shipping on successful recovery.'}</p>
            <ul className="mt-3 space-y-1.5">
              {['Free diagnosis & quote', 'Fixed price — no surprises', 'Data verified before payment'].map((item, i) => (
                <li key={i} className="flex items-center gap-2 text-sm text-gray-700">
                  <CheckCircle className="w-4 h-4 text-green-500" /> {item}
                </li>
              ))}
            </ul>
          </div>
          <Link to={createPageUrl('Contact')} className="flex-shrink-0 flex items-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold transition-colors shadow-lg text-lg">
            {isRTL ? 'ابدأ الآن' : 'Get Started'}
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}