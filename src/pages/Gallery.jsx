import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn, ChevronLeft, ChevronRight, LayoutGrid, FlaskConical, HardDrive, Smartphone, Search, CalendarDays, Wrench } from 'lucide-react';
import { useLanguage } from '../components/common/LanguageContext';
import { base44 } from '@/api/base44Client';

const galleryData = {
  inLab: [
    { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/173b86c81_E264AD1E-B0A5-4D91-80EE-90BF4C419205.jpg', alt: 'Professional data recovery workstation with recovery tools', title: 'Recovery Workstation' },
    { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/af3526d9b_8A850A7E-7C38-4BE7-B81B-C9562FC3B4B4.jpg', alt: 'High-precision microscope for chip repairs', title: 'Microscope Station' },
    { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/95cb4697f_87318F40-C6DC-4CA6-9A01-D1F7770D8EC6.jpg', alt: 'Professional data recovery lab workspace', title: 'Lab Workspace' },
    { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/aa5bf8f30_2019_12_28_21_11_IMG_1016.jpg', alt: 'Professional tools on workbench', title: 'Recovery Tools' },
    { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/e4c843503_2020_01_02_22_50_IMG_1849.jpg', alt: 'Lab equipment and devices', title: 'Lab Equipment' },
    { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/aaf9181e9_SRSERVR.jpg', alt: 'Engineer working at data recovery station', title: 'Recovery Engineer' }
  ],
  cleanRoom: [
    { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/52c4f59ed_2017_02_24_18_52_IMG_7608.JPEG', alt: 'Clean room technician handling platters', title: 'Platter Handling' },
    { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/c980f325a_2017_02_24_18_56_IMG_8022.JPG', alt: 'Precision clean room work', title: 'Clean Room Work' },
    { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/46200ac4d_2020_11_19_19_45_IMG_7983.jpg', alt: 'Technician in protective suit', title: 'Clean Room Technician' },
    { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/70d5f774c_2020_11_03_20_35_IMG_7595.jpg', alt: 'Multiple HDDs in clean room', title: 'HDD Clean Room Work' },
    { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/3e6c729d6_20201011_115117329_iOS1.jpg', alt: 'Clean room platter inspection', title: 'Platter Inspection' },
    { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/79319e02e_2020_11_14_20_04_IMG_7596.jpg', alt: 'Clean room specialist at work', title: 'Clean Room Specialist' }
  ],
  mobile: [
    { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/643cd0668_595FBE97-D7F0-4342-82D2-F286C0A54BAC.jpg', alt: 'Disassembled smartphone', title: 'Mobile Phone Repair' },
    { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/cfc45f4bc_2020_10_07_21_00_IMG_4134.jpg', alt: 'Mobile repair workstation', title: 'Phone Repair Station' },
    { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/05e7d60ff_2020_09_23_15_08_IMG_2622.jpg', alt: 'ROM chip extraction', title: 'Chip Extraction' }
  ],
  apple: [
    { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/f594cf32b_2020_08_31_11_00_IMG_0841.jpg', alt: 'Mac Mini opened for recovery', title: 'Mac Mini Recovery' },
    { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/23c5ebff3_2020_09_26_19_30_IMG_2973.jpg', alt: 'iPhone disassembled', title: 'iPhone Disassembly' },
    { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/a629d8103_2020_10_05_11_49_IMG_3904.jpg', alt: 'Damaged iPhone with battery', title: 'iPhone Battery Recovery' },
    { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/420695e49_20220413_161823821_iOS1.jpg', alt: 'iPhone internal components laid out', title: 'iPhone Component Recovery' },
    { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/68ea751ed_20220727_072513246_iOS.jpg', alt: 'iPhone 6 Plus data extraction screen', title: 'iPhone Data Extraction' },
    { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/bf95d1991_20220331_092533730_iOS.jpg', alt: 'MacBook Pro internal repair', title: 'MacBook Pro Recovery' }
  ],
  server: [
    { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/bae06c024_9A2BB26F-0587-42F2-B8BC-7B1B0AB9C704.jpg', alt: 'Server hard drives', title: 'Server HDD Recovery' },
    { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/30df3e6e1_2020_10_11_15_52_IMG_4470.jpg', alt: 'Multiple HDDs opened', title: 'Multi-Drive Recovery' },
    { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/594215bbe_20220303_130610962_iOS.jpg', alt: 'Intel server HDDs with NAS', title: 'Server RAID Recovery' },
    { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/af53c76c3_20220606_111526751_iOS.jpg', alt: 'Seagate NAS drives', title: 'NAS Recovery' }
  ],
  team: [
    { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/3a9644528_CricketbySpaceRecovery.jpg', alt: 'Space Recovery team cricket day', title: 'Team Cricket Event' },
    { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/79319e02e_2020_11_14_20_04_IMG_7596.jpg', alt: 'Clean room technician', title: 'Our Clean Room Expert' },
    { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/46200ac4d_2020_11_19_19_45_IMG_7983.jpg', alt: 'Technician in protective gear', title: 'Data Recovery Specialist' },
    { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/aaf9181e9_SRSERVR.jpg', alt: 'Engineer at workstation', title: 'Recovery Engineer' }
  ],
  forensics: [
    { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/8fdfe3a4f_B98ED4EE-52D7-4BB4-9C8B-D1C97685689B.jpg', alt: 'Forensic disk analysis', title: 'Digital Forensics Analysis' },
    { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/972a696b2_10521C82-1C44-4E92-BF9E-284DACFC804F.jpg', alt: 'PC-3000 forensic tool', title: 'Forensic Recovery Tool' }
  ],
  events: [
    { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/3a9644528_CricketbySpaceRecovery.jpg', alt: 'Team cricket day event', title: 'Team Cricket Day' },
    { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/a75ddb0c5_MEC1.jpg', alt: 'Workshop and training event', title: 'Workshop Event' },
    { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/2a590c1fc_MEC2.jpg', alt: 'Presentation at training event', title: 'Training Presentation' }
  ],
  flashDrives: [
    { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/308260aa2_66D7EDE1-9717-4425-B8A1-33675633AA8D.jpg', alt: 'USB flash drives collection', title: 'Flash Drive Recovery' },
    { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/fd41a8095_2020_10_31_12_22_IMG_5982.jpg', alt: 'SanDisk SD cards', title: 'SD Card Recovery' },
    { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/caa2d882d_2020_09_07_19_03_IMG_2623.jpg', alt: 'Micro SD memory cards', title: 'Memory Card Recovery' },
    { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/404bc7f9e_2020_09_20_21_22_IMG_2477.jpg', alt: 'Micro SD extraction', title: 'Micro SD Recovery' },
    { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/f5ababf37_20220728_133213985_iOS.jpg', alt: 'Damaged USB flash drive', title: 'Flash Drive Repair' },
    { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/8464ed37e_20220730_130458549_iOS.jpg', alt: 'Vintage Zip disk', title: 'Zip Disk Recovery' }
  ],
  devices: [
    { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/2d6feaf5e_870DA96C-AB36-40D6-882A-0DA43E9722C8.jpg', alt: 'Hitachi hard drive', title: 'HDD Recovery' },
    { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/fbd014b69_4C67F497-20AD-4D87-A2BA-472E1491EB2C.jpg', alt: 'TeamGroup SSD drives', title: 'SSD Recovery' },
    { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/476bd83da_46E106C3-38B4-4277-BD69-046033F09346.jpg', alt: 'HDD platter illuminated', title: 'Platter Recovery' },
    { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/df54ab937_12C5B207-D983-4CAF-931A-2927C3261DB9.jpg', alt: 'Motherboard components', title: 'Component Recovery' },
    { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/1ef2a10f5_F2212C5F-9D2A-40EE-9D45-17777C2BD829.jpg', alt: 'WD and SanDisk SSDs', title: 'Premium SSDs' },
    { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/caa1cdb55_2020_08_25_17_22_IMG_3474.jpg', alt: 'HGST 1TB laptop drive', title: 'Laptop HDD' },
    { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/d69c0074f_2020_09_20_11_05_IMG_2353.jpg', alt: 'M.2 NVMe modules', title: 'NVMe Recovery' },
    { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/ff19fcc83_2020_09_20_21_20_IMG_3475.jpg', alt: 'Samsung 970 PRO', title: 'Samsung NVMe' },
    { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/cbafae3b3_2020_10_11_15_47_IMG_4483.jpg', alt: 'Lenovo laptop internal', title: 'Laptop Internal Recovery' },
    { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/c1918a411_20211007_083329686_iOS.jpg', alt: 'Recovery adapters and tools', title: 'Recovery Adapters' },
    { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/f9f9b1c40_20220305_121859493_iOS.jpg', alt: 'Toshiba 1TB mobile drive', title: 'Toshiba Mobile HDD' },
    { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/3b358d99d_20220317_151404617_iOS.jpg', alt: 'Laptop internal with SSD', title: 'Laptop SSD Recovery' },
    { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/034d3c985_20220329_072923009_iOS.jpg', alt: 'WD Blue and SanDisk SSDs', title: 'SSD Collection' },
    { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/a3de75371_20220413_160300120_iOS.jpg', alt: 'Seagate mobile drive', title: 'Seagate HDD' },
    { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/f4f398d2d_20220615_113538979_iOS.jpg', alt: 'Crucial X6 portable SSD', title: 'Crucial Portable SSD' },
    { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/17000a856_20220725_075502642_iOS.jpg', alt: 'HDD platter damage', title: 'Platter Damage Recovery' },
    { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/6ce1abb80_20220815_155022100_iOS.jpg', alt: 'Laptop SSD with Space card', title: 'Laptop SSD' },
    { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/2043bc8e3_20220816_112435979_iOS.jpg', alt: 'Multiple hard drives collection', title: 'HDD Collection' },
    { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/80216107e_20210911_072414224_iOS.jpg', alt: 'Toshiba HDD opened', title: 'Toshiba HDD Recovery' },
    { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/afdd7c695_20210911_074143389_iOS.jpg', alt: 'HDD platter damage inspection', title: 'Platter Damage Inspection' }
  ],
  tools: [
    { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/972a696b2_10521C82-1C44-4E92-BF9E-284DACFC804F.jpg', alt: 'PC-3000 Portable PRO', title: 'PC-3000 System' },
    { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/2402bccc0_SpaceRecovery_ROMReader.jpg', alt: 'ROM chip reader', title: 'ROM Reader' },
    { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/4227a5179_2020_09_04_01_41_IMG_2543.jpg', alt: 'HDD Surgery ramp set', title: 'HDD Surgery Tools' },
    { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/72864f935_2020_09_23_20_12_IMG_2661.jpg', alt: 'Platter repair tools', title: 'Platter Surgery Kit' },
    { url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/6497d84a6_20220307_153339012_iOS.jpg', alt: 'HDD Surgery tool sets', title: 'Professional Tool Sets' }
  ]
};

export default function Gallery() {
  const { isRTL } = useLanguage();
  const [activeTab, setActiveTab] = useState('all');
  const [selectedImage, setSelectedImage] = useState(null);
  const [imageIndex, setImageIndex] = useState(0);
  const [dbItems, setDbItems] = useState([]);

  useEffect(() => {
    base44.entities.GalleryItem.list('-created_date', 500)
      .then(items => setDbItems(items || []))
      .catch(() => setDbItems([]));
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Gallery - Lab & Equipment Photos | Space Data Recovery Muscat';
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'View our ISO-certified data recovery lab, advanced equipment, and professional team in Muscat, Oman.');
    } else {
      const meta = document.createElement('meta');
      meta.name = 'description';
      meta.content = 'View our ISO-certified data recovery lab, advanced equipment, and professional team in Muscat, Oman.';
      document.head.appendChild(meta);
    }
  }, []);

  const tabs = [
    { id: 'all', label: 'All', labelAr: 'الكل', icon: LayoutGrid },
    { id: 'inLab', label: 'In Lab', labelAr: 'في المختبر', icon: FlaskConical },
    { id: 'devices', label: 'Storage Devices', labelAr: 'أجهزة التخزين', icon: HardDrive },
    { id: 'mobile', label: 'Mobile Devices', labelAr: 'الأجهزة المحمولة', icon: Smartphone },
    { id: 'forensics', label: 'Digital Forensics', labelAr: 'الطب الشرعي', icon: Search },
    { id: 'events', label: 'Events', labelAr: 'الفعاليات', icon: CalendarDays },
    { id: 'tools', label: 'Our Tools', labelAr: 'أدواتنا', icon: Wrench }
  ];

  // Merge DB items into galleryData structure
  const mergedGalleryData = { ...galleryData };
  dbItems.forEach(item => {
    const cat = item.category || 'inLab';
    if (!mergedGalleryData[cat]) mergedGalleryData[cat] = [];
    // Avoid duplicates by url
    const existingUrls = new Set(mergedGalleryData[cat].map(i => i.url));
    if (!existingUrls.has(item.image_url)) {
      mergedGalleryData[cat] = [...mergedGalleryData[cat], { url: item.image_url, alt: item.alt || item.title, title: item.title }];
    }
  });

  const allImages = Object.values(mergedGalleryData).flat();
  const currentImages = activeTab === 'all' ? allImages : (mergedGalleryData[activeTab] || []);

  const openLightbox = (image, index) => {
    setSelectedImage(image);
    setImageIndex(index);
  };

  const closeLightbox = () => setSelectedImage(null);

  const nextImage = () => {
    const newIndex = (imageIndex + 1) % currentImages.length;
    setImageIndex(newIndex);
    setSelectedImage(currentImages[newIndex]);
  };

  const prevImage = () => {
    const newIndex = (imageIndex - 1 + currentImages.length) % currentImages.length;
    setImageIndex(newIndex);
    setSelectedImage(currentImages[newIndex]);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!selectedImage) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedImage, imageIndex]);

  return (
    <div className="pt-24 pb-20" dir={isRTL ? 'rtl' : 'ltr'}>
      <section className="bg-gradient-to-br from-blue-600 to-purple-600 py-20">
        <div className="container mx-auto px-4 text-center">
          <motion.h1 className="text-4xl md:text-5xl font-bold text-white mb-4" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            {isRTL ? 'معرض الصور' : 'Our Gallery'}
          </motion.h1>
          <motion.p className="text-blue-100 text-lg max-w-2xl mx-auto" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            {isRTL ? 'اطلع على مختبرنا المعتمد من ISO ومعداتنا المتقدمة' : 'Explore our ISO-certified lab and advanced equipment'}
          </motion.p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {tabs.map((tab) => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all text-sm ${activeTab === tab.id ? 'bg-blue-600 text-white shadow-lg' : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'}`}>
              {tab.icon && <tab.icon className="w-4 h-4" />}
              {isRTL ? tab.labelAr : tab.label}
              <span className="px-2 py-0.5 bg-white/20 rounded-full text-xs">
                {tab.id === 'all' ? allImages.length : (mergedGalleryData[tab.id]?.length || 0)}
              </span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={activeTab} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {currentImages.map((image, index) => (
              <motion.div key={index} className="group relative aspect-square rounded-2xl overflow-hidden bg-gray-100 cursor-pointer"
                initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: index * 0.05 }}
                onClick={() => openLightbox(image, index)}>
                <img src={image.url} alt={image.alt} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <ZoomIn className="w-12 h-12 text-white opacity-80" />
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {selectedImage && (
          <motion.div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={closeLightbox}>
            <button className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors" onClick={closeLightbox}>
              <X className="w-6 h-6 text-white" />
            </button>
            <button className="absolute left-4 z-10 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
              onClick={(e) => { e.stopPropagation(); prevImage(); }}>
              <ChevronLeft className="w-6 h-6 text-white" />
            </button>
            <button className="absolute right-4 z-10 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
              onClick={(e) => { e.stopPropagation(); nextImage(); }}>
              <ChevronRight className="w-6 h-6 text-white" />
            </button>
            <motion.div className="max-w-5xl max-h-[90vh] relative" initial={{ scale: 0.9 }} animate={{ scale: 1 }} onClick={(e) => e.stopPropagation()}>
              <img src={selectedImage.url} alt={selectedImage.alt} className="w-full h-full object-contain rounded-lg" />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 rounded-b-lg">
                <p className="text-gray-300 text-sm">{imageIndex + 1} / {currentImages.length}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}