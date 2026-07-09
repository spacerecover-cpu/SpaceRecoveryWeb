import React from 'react';
import { motion } from 'framer-motion';
import { HardDrive, Server, Laptop, Monitor, Wifi, Camera, Cpu, Database } from 'lucide-react';
import { useLanguage } from '../common/LanguageContext';

const driveTypes = [
  { icon: Monitor, en: 'Desktop HDD', ar: 'قرص سطح المكتب', desc: '3.5" SATA/IDE desktop drives', descAr: 'أقراص SATA/IDE لسطح المكتب 3.5 بوصة', link: '/HDDRecovery', color: 'blue' },
  { icon: Laptop, en: 'Laptop HDD', ar: 'قرص الكمبيوتر المحمول', desc: '2.5" slim notebook drives', descAr: 'أقراص الكمبيوتر المحمول 2.5 بوصة', link: '/LaptopRecovery', color: 'indigo' },
  { icon: HardDrive, en: 'External HDD', ar: 'القرص الخارجي', desc: 'USB/Thunderbolt portable drives', descAr: 'أقراص USB/Thunderbolt المحمولة', link: '/HDDRecovery', color: 'violet' },
  { icon: Wifi, en: 'NAS HDD', ar: 'قرص NAS', desc: 'Network-attached storage drives', descAr: 'أقراص التخزين الشبكي', link: '/NASRecovery', color: 'purple' },
  { icon: Server, en: 'Server HDD', ar: 'قرص الخادم', desc: 'Enterprise SAS/SATA server drives', descAr: 'أقراص الخادم SAS/SATA للمؤسسات', link: '/RAIDRecovery', color: 'cyan' },
  { icon: Camera, en: 'CCTV HDD', ar: 'قرص كاميرا المراقبة', desc: 'Surveillance & DVR hard drives', descAr: 'أقراص المراقبة وأجهزة DVR', link: '/CCTVRecovery', color: 'orange' },
  { icon: Cpu, en: 'IDE / PATA HDD', ar: 'قرص IDE/PATA', desc: 'Legacy parallel ATA drives', descAr: 'أقراص ATA القديمة الموازية', link: '/HDDRecovery', color: 'rose' },
  { icon: Database, en: 'SATA HDD', ar: 'قرص SATA', desc: 'Standard modern SATA interface', descAr: 'واجهة SATA الحديثة القياسية', link: '/HDDRecovery', color: 'emerald' },
  { icon: Server, en: 'SAS HDD', ar: 'قرص SAS', desc: 'High-speed enterprise SAS drives', descAr: 'أقراص SAS المؤسسية عالية السرعة', link: '/HDDRecovery', color: 'teal' },
  { icon: HardDrive, en: 'Enterprise HDD', ar: 'قرص المؤسسات', desc: 'High-capacity datacenter drives', descAr: 'أقراص مراكز البيانات عالية السعة', link: '/HDDRecovery', color: 'blue' },
];

const colorMap = {
  blue: 'from-blue-500 to-blue-700',
  indigo: 'from-indigo-500 to-indigo-700',
  violet: 'from-violet-500 to-violet-700',
  purple: 'from-purple-500 to-purple-700',
  cyan: 'from-cyan-500 to-cyan-700',
  orange: 'from-orange-500 to-orange-700',
  rose: 'from-rose-500 to-rose-700',
  emerald: 'from-emerald-500 to-emerald-700',
  teal: 'from-teal-500 to-teal-700',
};

const bgMap = {
  blue: 'bg-blue-50 border-blue-100 group-hover:border-blue-300',
  indigo: 'bg-indigo-50 border-indigo-100 group-hover:border-indigo-300',
  violet: 'bg-violet-50 border-violet-100 group-hover:border-violet-300',
  purple: 'bg-purple-50 border-purple-100 group-hover:border-purple-300',
  cyan: 'bg-cyan-50 border-cyan-100 group-hover:border-cyan-300',
  orange: 'bg-orange-50 border-orange-100 group-hover:border-orange-300',
  rose: 'bg-rose-50 border-rose-100 group-hover:border-rose-300',
  emerald: 'bg-emerald-50 border-emerald-100 group-hover:border-emerald-300',
  teal: 'bg-teal-50 border-teal-100 group-hover:border-teal-300',
};

export default function HDDDriveTypes() {
  const { isRTL } = useLanguage();

  return (
    <section className="py-20 bg-white" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="inline-block px-4 py-1.5 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold mb-4">
            {isRTL ? 'الأجهزة المدعومة' : 'Supported Device Types'}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {isRTL ? 'أنواع الأقراص الصلبة التي نستعيدها' : 'Hard Drive Types We Recover'}
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            {isRTL
              ? 'نتعامل مع جميع أنواع وأحجام ومواصفات الأقراص الصلبة — من الإرث إلى أحدث المؤسسات.'
              : 'We handle all types, sizes, and specifications of hard drives — from legacy to the latest enterprise-grade storage.'}
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {driveTypes.map((dt, i) => (
            <motion.a
              key={i}
              href={dt.link}
              className="group block"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              whileHover={{ y: -4 }}
            >
              <div className={`rounded-2xl border-2 p-5 text-center transition-all duration-300 shadow-sm group-hover:shadow-xl ${bgMap[dt.color]}`}>
                <div className={`w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-br ${colorMap[dt.color]} flex items-center justify-center shadow-md`}>
                  <dt.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold text-gray-900 text-sm mb-1">
                  {isRTL ? dt.ar : dt.en}
                </h3>
                <p className="text-gray-500 text-xs leading-relaxed">
                  {isRTL ? dt.descAr : dt.desc}
                </p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}