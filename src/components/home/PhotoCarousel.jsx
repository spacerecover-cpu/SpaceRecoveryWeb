import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ZoomIn } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { createPageUrl } from '@/utils';
import { useLanguage } from '../common/LanguageContext';

const photos = [
  { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/3a9644528_CricketbySpaceRecovery.jpg', caption: 'Team Cricket Day' },
  { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/a75ddb0c5_MEC1.jpg', caption: 'Workshop Event' },
  { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/2a590c1fc_MEC2.jpg', caption: 'Training Presentation' },
  { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/173b86c81_E264AD1E-B0A5-4D91-80EE-90BF4C419205.jpg', caption: 'Recovery Lab' },
  { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/af3526d9b_8A850A7E-7C38-4BE7-B81B-C9562FC3B4B4.jpg', caption: 'Microscope Station' },
  { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/95cb4697f_87318F40-C6DC-4CA6-9A01-D1F7770D8EC6.jpg', caption: 'Lab Workspace' },
  { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/643cd0668_595FBE97-D7F0-4342-82D2-F286C0A54BAC.jpg', caption: 'Mobile Phone Repair' },
  { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/972a696b2_10521C82-1C44-4E92-BF9E-284DACFC804F.jpg', caption: 'PC-3000 System' },
  { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/2d6feaf5e_870DA96C-AB36-40D6-882A-0DA43E9722C8.jpg', caption: 'HDD Recovery' },
  { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/fbd014b69_4C67F497-20AD-4D87-A2BA-472E1491EB2C.jpg', caption: 'SSD Recovery' },
  { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/52c4f59ed_2017_02_24_18_52_IMG_7608.JPEG', caption: 'Clean Room Operations' },
  { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/c980f325a_2017_02_24_18_56_IMG_8022.JPG', caption: 'Clean Room Work' },
  { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/79319e02e_2020_11_14_20_04_IMG_7596.jpg', caption: 'Clean Room Technician' },
  { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/46200ac4d_2020_11_19_19_45_IMG_7983.jpg', caption: 'Full Protective Gear' },
  { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/3e6c729d6_20201011_115117329_iOS1.jpg', caption: 'Platter Inspection' },
  { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/c1918a411_20211007_083329686_iOS.jpg', caption: 'Recovery Tools' },
  { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/594215bbe_20220303_130610962_iOS.jpg', caption: 'Server HDDs' },
  { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/f9f9b1c40_20220305_121859493_iOS.jpg', caption: 'Toshiba 1TB HDD' },
  { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/6497d84a6_20220307_153339012_iOS.jpg', caption: 'HDD Surgery Kits' },
  { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/3b358d99d_20220317_151404617_iOS.jpg', caption: 'Laptop SSD Repair' },
  { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/034d3c985_20220329_072923009_iOS.jpg', caption: 'WD Blue SSDs' },
  { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/bf95d1991_20220331_092533730_iOS.jpg', caption: 'MacBook Pro Internal' },
  { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/a3de75371_20220413_160300120_iOS.jpg', caption: 'Seagate HDD' },
  { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/420695e49_20220413_161823821_iOS1.jpg', caption: 'iPhone Disassembly' },
  { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/af53c76c3_20220606_111526751_iOS.jpg', caption: 'NAS Recovery' },
  { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/f4f398d2d_20220615_113538979_iOS.jpg', caption: 'Crucial X6 SSD' },
  { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/17000a856_20220725_075502642_iOS.jpg', caption: 'Platter Damage' },
  { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/68ea751ed_20220727_072513246_iOS.jpg', caption: 'iPhone Data Extraction' },
  { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/f5ababf37_20220728_133213985_iOS.jpg', caption: 'Damaged Flash Drive' },
  { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/8464ed37e_20220730_130458549_iOS.jpg', caption: 'Vintage Zip Disk' },
  { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/6ce1abb80_20220815_155022100_iOS.jpg', caption: 'Laptop SSD' },
  { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/2043bc8e3_20220816_112435979_iOS.jpg', caption: 'HDD Collection' },
  { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/80216107e_20210911_072414224_iOS.jpg', caption: 'Toshiba HDD Internal' },
  { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/afdd7c695_20210911_074143389_iOS.jpg', caption: 'Platter Damage' },
  { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/aaf9181e9_SRSERVR.jpg', caption: 'Recovery Engineer' },
];

function PhotoCard({ photo }) {
  return (
    <div className="flex-shrink-0 group">
      <div className="relative w-72 h-48 rounded-2xl overflow-hidden shadow-lg transition-all duration-300 group-hover:shadow-2xl group-hover:scale-105">
        <img
          src={photo.url}
          alt={photo.caption}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="absolute bottom-0 left-0 right-0 p-4">
            <p className="text-white font-medium text-sm">{photo.caption}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

const rotatingPhrases = [
  { en: 'Data Recovery Space', ar: 'مساحة استعادة البيانات' },
  { en: 'Space Data Recovery', ar: 'ستضيء بيانات الفضاء' },
];

function TypewriterText({ phrases, isRTL }) {
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = isRTL ? phrases[phraseIdx].ar : phrases[phraseIdx].en;

    if (!deleting && displayed.length < current.length) {
      const t = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80);
      return () => clearTimeout(t);
    } else if (!deleting && displayed.length === current.length) {
      const t = setTimeout(() => setDeleting(true), 1800);
      return () => clearTimeout(t);
    } else if (deleting && displayed.length > 0) {
      const t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 45);
      return () => clearTimeout(t);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setPhraseIdx((i) => (i + 1) % phrases.length);
    }
  }, [displayed, deleting, phraseIdx, phrases, isRTL]);

  return (
    <span className="inline-block bg-blue-600 text-white px-3 py-1 rounded-md ml-2">
      {displayed}
      <span className="animate-pulse">|</span>
    </span>
  );
}

export default function PhotoCarousel() {
  const { isRTL } = useLanguage();
  const duplicatedPhotos = [...photos, ...photos];

  return (
    <section className="py-10 md:py-16 bg-gradient-to-b from-gray-50 to-white overflow-hidden" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container mx-auto px-4 mb-10">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-gray-900 mb-3 leading-tight">
            <span className="block">{isRTL ? 'الأكثر ثقة في عُمان' : "Oman's Most Trusted"}</span>
            <span className="block mt-1"><TypewriterText phrases={rotatingPhrases} isRTL={isRTL} /></span>
          </h2>
          <div className="flex items-center justify-center gap-1 mb-4">
            {[...Array(5)].map((_, i) => (
              <span key={i} className="text-3xl text-yellow-400">★</span>
            ))}
          </div>
          <p className="text-sm sm:text-lg text-gray-600 max-w-3xl mx-auto mb-6 px-2">
            {isRTL 
              ? "استكشف مختبرنا المتقدم وأدواتنا المتطورة والمحترفين وراء كل عملية استرداد ناجحة"
              : "Explore our advanced lab, cutting-edge tools, and the professionals behind every successful recovery."}
          </p>
          <Button asChild size="lg" className="mb-8 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 hover:from-blue-700 hover:via-purple-700 hover:to-blue-700 text-white shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300">
            <Link to={createPageUrl('Gallery')} className="flex items-center gap-2">
              <ZoomIn className="w-5 h-5" />
              {isRTL ? '🎯 استكشف المعرض الكامل' : '🎯 Explore Full Gallery'}
              <ArrowRight className={`w-5 h-5 ${isRTL ? 'rotate-180' : ''}`} />
            </Link>
          </Button>
        </motion.div>
      </div>

      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-gray-50 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-gray-50 to-transparent z-10 pointer-events-none" />

        <div className="flex gap-6 mb-6">
          <motion.div
            className="flex gap-6"
            animate={{ x: isRTL ? ['0%', '50%'] : ['0%', '-50%'] }}
            transition={{
              x: {
                duration: 60,
                repeat: Infinity,
                ease: "linear",
              },
            }}
          >
            {duplicatedPhotos.map((photo, index) => (
              <PhotoCard key={`row1-${index}`} photo={photo} />
            ))}
          </motion.div>
        </div>

        <div className="flex gap-6">
          <motion.div
            className="flex gap-6"
            animate={{ x: isRTL ? ['-50%', '0%'] : ['-50%', '0%'] }}
            transition={{
              x: {
                duration: 60,
                repeat: Infinity,
                ease: "linear",
              },
            }}
          >
            {[...duplicatedPhotos].reverse().map((photo, index) => (
              <PhotoCard key={`row2-${index}`} photo={photo} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}