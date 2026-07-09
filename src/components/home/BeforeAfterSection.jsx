import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { XCircle, CheckCircle, ArrowRight, FileText, Image, Music, Video, Archive, Database } from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { useLanguage } from '../common/LanguageContext';

const brokenFiles = [
  { icon: FileText, name: 'report_2023.docx', size: '2.4 MB', status: 'corrupted' },
  { icon: Image, name: 'family_photo.jpg', size: '4.1 MB', status: 'unreadable' },
  { icon: Video, name: 'wedding_video.mp4', size: '1.2 GB', status: 'corrupted' },
  { icon: Database, name: 'database_backup.sql', size: '320 MB', status: 'lost' },
  { icon: Archive, name: 'project_archive.zip', size: '880 MB', status: 'corrupted' },
  { icon: Music, name: 'recordings.mp3', size: '45 MB', status: 'unreadable' },
];

const statusColors = {
  corrupted: 'text-red-400',
  unreadable: 'text-orange-400',
  lost: 'text-red-500',
};

export default function BeforeAfterSection() {
  const { isRTL } = useLanguage();
  const [showAfter, setShowAfter] = useState(false);

  return (
    <section className="py-20 bg-gray-900" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <motion.span
            className="inline-block px-4 py-1.5 bg-blue-500/20 text-blue-300 rounded-full text-sm font-semibold mb-4 border border-blue-400/30"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            {isRTL ? 'قبل وبعد' : 'Before & After'}
          </motion.span>
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-white mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            {isRTL ? 'شاهد ما نستطيع استعادته' : 'See What We Can Recover'}
          </motion.h2>
          <motion.p
            className="text-gray-400 max-w-xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            {isRTL
              ? 'ملفاتك التالفة أو المحذوفة ليست مفقودة إلى الأبد — يمكننا استعادتها'
              : 'Your corrupted or deleted files are not gone forever — we can bring them back'}
          </motion.p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Toggle */}
          <div className="flex justify-center mb-8">
            <div className="flex bg-gray-800 rounded-xl p-1">
              <button
                onClick={() => setShowAfter(false)}
                className={`px-6 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                  !showAfter ? 'bg-red-600 text-white shadow' : 'text-gray-400 hover:text-white'
                }`}
              >
                {isRTL ? '❌ قبل الاستعادة' : '❌ Before Recovery'}
              </button>
              <button
                onClick={() => setShowAfter(true)}
                className={`px-6 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                  showAfter ? 'bg-green-600 text-white shadow' : 'text-gray-400 hover:text-white'
                }`}
              >
                {isRTL ? '✅ بعد الاستعادة' : '✅ After Recovery'}
              </button>
            </div>
          </div>

          {/* File List */}
          <motion.div
            key={showAfter ? 'after' : 'before'}
            className="bg-gray-800 rounded-2xl overflow-hidden border border-gray-700"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            {/* Window Bar */}
            <div className="flex items-center gap-2 px-4 py-3 bg-gray-750 border-b border-gray-700">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="text-gray-400 text-xs ml-3">
                {showAfter
                  ? (isRTL ? 'recovered_data/' : 'recovered_data/')
                  : (isRTL ? 'damaged_drive/' : 'damaged_drive/')}
              </span>
            </div>

            <div className="divide-y divide-gray-700/50">
              {brokenFiles.map((file, index) => (
                <motion.div
                  key={file.name}
                  className="flex items-center gap-4 px-5 py-3.5 hover:bg-gray-700/40 transition-colors"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <file.icon className={`w-5 h-5 flex-shrink-0 ${showAfter ? 'text-blue-400' : 'text-gray-500'}`} />
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-medium truncate ${showAfter ? 'text-white' : 'text-gray-400'}`}>
                      {showAfter ? file.name : <span className="line-through opacity-60">{file.name}</span>}
                    </p>
                    <p className="text-xs text-gray-500">{file.size}</p>
                  </div>
                  {showAfter ? (
                    <span className="flex items-center gap-1 text-xs text-green-400 font-medium bg-green-400/10 px-2.5 py-1 rounded-full">
                      <CheckCircle className="w-3 h-3" />
                      {isRTL ? 'مستعادة' : 'Recovered'}
                    </span>
                  ) : (
                    <span className={`text-xs font-medium ${statusColors[file.status]} bg-red-500/10 px-2.5 py-1 rounded-full capitalize`}>
                      {file.status}
                    </span>
                  )}
                </motion.div>
              ))}
            </div>

            <div className={`px-5 py-4 border-t border-gray-700 flex items-center justify-between ${showAfter ? 'bg-green-900/20' : 'bg-red-900/20'}`}>
              <span className="text-sm text-gray-300">
                {showAfter
                  ? (isRTL ? '✅ 6 ملفات مستعادة بنجاح — 100%' : '✅ 6 files recovered successfully — 100%')
                  : (isRTL ? '❌ 6 ملفات تالفة أو مفقودة' : '❌ 6 files corrupted or lost')}
              </span>
            </div>
          </motion.div>

          <div className="text-center mt-8">
            <Link
              to={createPageUrl('Contact')}
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold transition-colors shadow-lg shadow-blue-500/20"
            >
              {isRTL ? 'استعد ملفاتك الآن' : 'Recover Your Files Now'}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}