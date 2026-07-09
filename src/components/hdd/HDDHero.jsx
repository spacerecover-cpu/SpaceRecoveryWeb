import React from 'react';
import { motion } from 'framer-motion';
import { HardDrive, Shield, Clock, Award } from 'lucide-react';
import { useLanguage } from '../common/LanguageContext';

const trustItems = [
  { icon: Clock, en: '10+ Years Experience', ar: '+10 سنوات خبرة', color: 'text-blue-300' },
  { icon: Award, en: 'No Data – No Fee', ar: 'لا بيانات - لا رسوم', color: 'text-green-400' },
  { icon: Shield, en: 'ISO Certified Lab', ar: 'مختبر معتمد ISO', color: 'text-purple-300' },
  { icon: Shield, en: '100% Secure & Confidential', ar: '100% آمن وسري', color: 'text-cyan-300' },
];

const deviceTypes = [
  'Desktop HDD', 'Laptop HDD', 'External HDD', 'NAS HDD',
  'Server HDD', 'CCTV HDD', 'IDE', 'SATA', 'SAS', 'SCSI'
];

export default function HDDHero() {
  const { isRTL } = useLanguage();
  return (
    <>
      <section
        className="bg-gradient-to-br from-blue-600 to-blue-800 pt-40 pb-20"
        dir={isRTL ? 'rtl' : 'ltr'}
      >
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            {/* Badge */}
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/20 border border-blue-500/30 rounded-full text-blue-300 text-sm font-medium mb-6 backdrop-blur-sm"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <HardDrive className="w-4 h-4" />
              {isRTL ? 'خبراء استعادة الأقراص الصلبة في عُمان' : 'Hard Drive Recovery Experts in Oman'}
            </motion.div>

            {/* Heading */}
            <motion.h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              {isRTL
                ? 'استعادة بيانات القرص الصلب'
                : 'HDD Data Recovery'}
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              className="text-lg md:text-xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              {isRTL
                ? 'استعد بياناتك المفقودة من جميع أنواع الأقراص الصلبة'
                : 'Recover lost data from all types of hard drives'}
            </motion.p>

            {/* Trust row */}
            <motion.div
              className="flex flex-wrap justify-center gap-x-8 gap-y-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              {trustItems.map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-sm">
                  <item.icon className={`w-4 h-4 ${item.color}`} />
                  <span className="text-gray-300">{isRTL ? item.ar : item.en}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}