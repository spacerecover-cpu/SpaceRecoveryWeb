import React from 'react';
import { motion } from 'framer-motion';
import { HardDrive, Server, Wifi, Database, Usb, CreditCard, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../common/LanguageContext';

const services = [
  { icon: HardDrive, en: 'SSD Recovery', ar: 'استرداد SSD', desc: 'Flash chip, controller & firmware failures.', descAr: 'شريحة فلاش ووحدة التحكم والبرامج الثابتة.', link: '/SSDRecovery', color: 'blue' },
  { icon: Server, en: 'RAID Recovery', ar: 'استرداد RAID', desc: 'All RAID levels: 0, 1, 5, 6, 10, 50, 60.', descAr: 'جميع مستويات RAID: 0، 1، 5، 6، 10.', link: '/RAIDRecovery', color: 'purple' },
  { icon: Wifi, en: 'NAS Recovery', ar: 'استرداد NAS', desc: 'Network storage — Synology, QNAP & more.', descAr: 'التخزين الشبكي — Synology وQNAP وغيرها.', link: '/NASRecovery', color: 'indigo' },
  { icon: Database, en: 'Server Recovery', ar: 'استرداد الخادم', desc: 'Enterprise servers, SAN & critical systems.', descAr: 'الخوادم المؤسسية وSAN والأنظمة الحيوية.', link: '/RAIDRecovery', color: 'cyan' },
  { icon: Usb, en: 'USB Recovery', ar: 'استرداد USB', desc: 'Flash drives and portable storage recovery.', descAr: 'مسترداد محركات الفلاش والتخزين المحمول.', link: '/MemoryCardRecovery', color: 'orange' },
  { icon: CreditCard, en: 'Memory Card Recovery', ar: 'استرداد بطاقة الذاكرة', desc: 'SD, microSD, CF and all card types.', descAr: 'SD وmicroSD وCF وجميع أنواع البطاقات.', link: '/MemoryCardRecovery', color: 'green' },
];

const colorGrad = {
  blue: 'from-blue-500 to-blue-700', purple: 'from-purple-500 to-purple-700',
  indigo: 'from-indigo-500 to-indigo-700', cyan: 'from-cyan-500 to-cyan-700',
  orange: 'from-orange-500 to-orange-700', green: 'from-green-500 to-green-700',
};

export default function HDDRelatedServices() {
  const { isRTL } = useLanguage();
  return (
    <section className="py-20 bg-gray-50" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container mx-auto px-4">
        <motion.div className="text-center mb-14" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <span className="inline-block px-4 py-1.5 bg-indigo-100 text-indigo-700 rounded-full text-sm font-semibold mb-4">
            {isRTL ? 'خدمات ذات صلة' : 'Related Services'}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {isRTL ? 'خدمات الاسترداد الأخرى' : 'Other Recovery Services'}
          </h2>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {services.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              whileHover={{ y: -4 }}
            >
              <Link to={s.link} className="group block bg-white rounded-2xl border border-gray-200 p-5 text-center shadow-sm hover:shadow-xl hover:border-blue-300 transition-all">
                <div className={`w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-br ${colorGrad[s.color]} flex items-center justify-center shadow-md`}>
                  <s.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold text-gray-900 text-sm mb-1">{isRTL ? s.ar : s.en}</h3>
                <p className="text-gray-500 text-xs mb-2">{isRTL ? s.descAr : s.desc}</p>
                <ChevronRight className={`w-4 h-4 text-blue-500 mx-auto group-hover:translate-x-1 transition-transform ${isRTL ? 'rotate-180' : ''}`} />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}