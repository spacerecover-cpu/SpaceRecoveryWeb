import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../common/LanguageContext';

const brands = [
  { name: 'Western Digital', abbr: 'WD', color: 'bg-green-600' },
  { name: 'Seagate', abbr: 'STG', color: 'bg-green-700' },
  { name: 'Samsung', abbr: 'SAM', color: 'bg-blue-800' },
  { name: 'Hitachi', abbr: 'HIT', color: 'bg-red-700' },
  { name: 'HGST', abbr: 'HGS', color: 'bg-blue-600' },
  { name: 'Toshiba', abbr: 'TOS', color: 'bg-red-800' },
  { name: 'Fujitsu', abbr: 'FUJ', color: 'bg-red-600' },
  { name: 'Dell', abbr: 'DEL', color: 'bg-blue-700' },
  { name: 'HP', abbr: 'HP', color: 'bg-blue-900' },
  { name: 'Lenovo', abbr: 'LNV', color: 'bg-red-600' },
  { name: 'SanDisk', abbr: 'SDK', color: 'bg-yellow-600' },
  { name: 'Kingston', abbr: 'KST', color: 'bg-gray-800' },
  { name: 'Crucial', abbr: 'CRL', color: 'bg-green-800' },
  { name: 'Lexar', abbr: 'LXR', color: 'bg-orange-600' },
  { name: 'Maxtor', abbr: 'MAX', color: 'bg-indigo-600' },
  { name: 'IBM', abbr: 'IBM', color: 'bg-blue-700' },
  { name: 'LaCie', abbr: 'LCI', color: 'bg-gray-700' },
  { name: 'Iomega', abbr: 'IOM', color: 'bg-teal-700' },
];

export default function HDDBrands() {
  const { isRTL } = useLanguage();
  return (
    <section className="py-20 bg-gray-50" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container mx-auto px-4">
        <motion.div className="text-center mb-14" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <span className="inline-block px-4 py-1.5 bg-gray-200 text-gray-700 rounded-full text-sm font-semibold mb-4">
            {isRTL ? 'العلامات التجارية المدعومة' : 'Supported Brands'}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {isRTL ? 'نستعيد البيانات من جميع العلامات التجارية' : 'We Recover From All Major Brands'}
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            {isRTL ? 'أياً كان صانع قرصك، لدينا الخبرة والأدوات للتعامل معه.' : 'Regardless of your drive manufacturer, we have the expertise and tools to handle it.'}
          </p>
        </motion.div>
        <div className="flex flex-wrap justify-center gap-4">
          {brands.map((b, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.03 }}
              whileHover={{ scale: 1.08, y: -3 }}
              className="group flex items-center gap-3 bg-white rounded-xl border border-gray-200 px-5 py-3 shadow-sm hover:shadow-lg hover:border-blue-300 transition-all cursor-default"
            >
              <span className={`w-8 h-8 rounded-lg ${b.color} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}>
                {b.abbr.slice(0, 2)}
              </span>
              <span className="font-semibold text-gray-700 group-hover:text-gray-900">{b.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}