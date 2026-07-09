import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Upload, Copy, Trash2, Image, Check, RefreshCw, Search, X, FolderOpen } from 'lucide-react';

const STORAGE_KEY = 'admin_media_library';

// All existing gallery images from the website
const BUILT_IN_MEDIA = [
  // inLab
  { id: 'bi_1', url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/173b86c81_E264AD1E-B0A5-4D91-80EE-90BF4C419205.jpg', name: 'Recovery Workstation', category: 'inLab', type: 'image/jpeg' },
  { id: 'bi_2', url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/af3526d9b_8A850A7E-7C38-4BE7-B81B-C9562FC3B4B4.jpg', name: 'Microscope Station', category: 'inLab', type: 'image/jpeg' },
  { id: 'bi_3', url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/95cb4697f_87318F40-C6DC-4CA6-9A01-D1F7770D8EC6.jpg', name: 'Lab Workspace', category: 'inLab', type: 'image/jpeg' },
  { id: 'bi_4', url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/aa5bf8f30_2019_12_28_21_11_IMG_1016.jpg', name: 'Recovery Tools', category: 'inLab', type: 'image/jpeg' },
  { id: 'bi_5', url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/e4c843503_2020_01_02_22_50_IMG_1849.jpg', name: 'Lab Equipment', category: 'inLab', type: 'image/jpeg' },
  { id: 'bi_6', url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/aaf9181e9_SRSERVR.jpg', name: 'Recovery Engineer', category: 'inLab', type: 'image/jpeg' },
  // cleanRoom
  { id: 'bi_7', url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/52c4f59ed_2017_02_24_18_52_IMG_7608.JPEG', name: 'Platter Handling', category: 'cleanRoom', type: 'image/jpeg' },
  { id: 'bi_8', url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/c980f325a_2017_02_24_18_56_IMG_8022.JPG', name: 'Clean Room Work', category: 'cleanRoom', type: 'image/jpeg' },
  { id: 'bi_9', url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/46200ac4d_2020_11_19_19_45_IMG_7983.jpg', name: 'Clean Room Technician', category: 'cleanRoom', type: 'image/jpeg' },
  { id: 'bi_10', url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/70d5f774c_2020_11_03_20_35_IMG_7595.jpg', name: 'HDD Clean Room Work', category: 'cleanRoom', type: 'image/jpeg' },
  { id: 'bi_11', url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/3e6c729d6_20201011_115117329_iOS1.jpg', name: 'Platter Inspection', category: 'cleanRoom', type: 'image/jpeg' },
  { id: 'bi_12', url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/79319e02e_2020_11_14_20_04_IMG_7596.jpg', name: 'Clean Room Specialist', category: 'cleanRoom', type: 'image/jpeg' },
  // mobile
  { id: 'bi_13', url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/643cd0668_595FBE97-D7F0-4342-82D2-F286C0A54BAC.jpg', name: 'Mobile Phone Repair', category: 'mobile', type: 'image/jpeg' },
  { id: 'bi_14', url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/cfc45f4bc_2020_10_07_21_00_IMG_4134.jpg', name: 'Phone Repair Station', category: 'mobile', type: 'image/jpeg' },
  { id: 'bi_15', url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/05e7d60ff_2020_09_23_15_08_IMG_2622.jpg', name: 'Chip Extraction', category: 'mobile', type: 'image/jpeg' },
  // apple
  { id: 'bi_16', url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/f594cf32b_2020_08_31_11_00_IMG_0841.jpg', name: 'Mac Mini Recovery', category: 'apple', type: 'image/jpeg' },
  { id: 'bi_17', url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/23c5ebff3_2020_09_26_19_30_IMG_2973.jpg', name: 'iPhone Disassembly', category: 'apple', type: 'image/jpeg' },
  { id: 'bi_18', url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/a629d8103_2020_10_05_11_49_IMG_3904.jpg', name: 'iPhone Battery Recovery', category: 'apple', type: 'image/jpeg' },
  { id: 'bi_19', url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/420695e49_20220413_161823821_iOS1.jpg', name: 'iPhone Component Recovery', category: 'apple', type: 'image/jpeg' },
  { id: 'bi_20', url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/68ea751ed_20220727_072513246_iOS.jpg', name: 'iPhone Data Extraction', category: 'apple', type: 'image/jpeg' },
  { id: 'bi_21', url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/bf95d1991_20220331_092533730_iOS.jpg', name: 'MacBook Pro Recovery', category: 'apple', type: 'image/jpeg' },
  // server
  { id: 'bi_22', url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/bae06c024_9A2BB26F-0587-42F2-B8BC-7B1B0AB9C704.jpg', name: 'Server HDD Recovery', category: 'server', type: 'image/jpeg' },
  { id: 'bi_23', url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/30df3e6e1_2020_10_11_15_52_IMG_4470.jpg', name: 'Multi-Drive Recovery', category: 'server', type: 'image/jpeg' },
  { id: 'bi_24', url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/594215bbe_20220303_130610962_iOS.jpg', name: 'Server RAID Recovery', category: 'server', type: 'image/jpeg' },
  { id: 'bi_25', url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/af53c76c3_20220606_111526751_iOS.jpg', name: 'NAS Recovery', category: 'server', type: 'image/jpeg' },
  // team
  { id: 'bi_26', url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/3a9644528_CricketbySpaceRecovery.jpg', name: 'Team Cricket Event', category: 'team', type: 'image/jpeg' },
  // forensics
  { id: 'bi_27', url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/8fdfe3a4f_B98ED4EE-52D7-4BB4-9C8B-D1C97685689B.jpg', name: 'Digital Forensics Analysis', category: 'forensics', type: 'image/jpeg' },
  { id: 'bi_28', url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/972a696b2_10521C82-1C44-4E92-BF9E-284DACFC804F.jpg', name: 'Forensic Recovery Tool', category: 'forensics', type: 'image/jpeg' },
  // events
  { id: 'bi_29', url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/a75ddb0c5_MEC1.jpg', name: 'Workshop Event', category: 'events', type: 'image/jpeg' },
  { id: 'bi_30', url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/2a590c1fc_MEC2.jpg', name: 'Training Presentation', category: 'events', type: 'image/jpeg' },
  // flashDrives
  { id: 'bi_31', url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/308260aa2_66D7EDE1-9717-4425-B8A1-33675633AA8D.jpg', name: 'Flash Drive Recovery', category: 'flashDrives', type: 'image/jpeg' },
  { id: 'bi_32', url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/fd41a8095_2020_10_31_12_22_IMG_5982.jpg', name: 'SD Card Recovery', category: 'flashDrives', type: 'image/jpeg' },
  { id: 'bi_33', url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/caa2d882d_2020_09_07_19_03_IMG_2623.jpg', name: 'Memory Card Recovery', category: 'flashDrives', type: 'image/jpeg' },
  { id: 'bi_34', url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/404bc7f9e_2020_09_20_21_22_IMG_2477.jpg', name: 'Micro SD Recovery', category: 'flashDrives', type: 'image/jpeg' },
  { id: 'bi_35', url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/f5ababf37_20220728_133213985_iOS.jpg', name: 'Flash Drive Repair', category: 'flashDrives', type: 'image/jpeg' },
  { id: 'bi_36', url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/8464ed37e_20220730_130458549_iOS.jpg', name: 'Zip Disk Recovery', category: 'flashDrives', type: 'image/jpeg' },
  // devices
  { id: 'bi_37', url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/2d6feaf5e_870DA96C-AB36-40D6-882A-0DA43E9722C8.jpg', name: 'HDD Recovery', category: 'devices', type: 'image/jpeg' },
  { id: 'bi_38', url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/fbd014b69_4C67F497-20AD-4D87-A2BA-472E1491EB2C.jpg', name: 'SSD Recovery', category: 'devices', type: 'image/jpeg' },
  { id: 'bi_39', url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/476bd83da_46E106C3-38B4-4277-BD69-046033F09346.jpg', name: 'Platter Recovery', category: 'devices', type: 'image/jpeg' },
  { id: 'bi_40', url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/df54ab937_12C5B207-D983-4CAF-931A-2927C3261DB9.jpg', name: 'Component Recovery', category: 'devices', type: 'image/jpeg' },
  { id: 'bi_41', url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/1ef2a10f5_F2212C5F-9D2A-40EE-9D45-17777C2BD829.jpg', name: 'Premium SSDs', category: 'devices', type: 'image/jpeg' },
  { id: 'bi_42', url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/caa1cdb55_2020_08_25_17_22_IMG_3474.jpg', name: 'Laptop HDD', category: 'devices', type: 'image/jpeg' },
  { id: 'bi_43', url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/d69c0074f_2020_09_20_11_05_IMG_2353.jpg', name: 'NVMe Recovery', category: 'devices', type: 'image/jpeg' },
  { id: 'bi_44', url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/ff19fcc83_2020_09_20_21_20_IMG_3475.jpg', name: 'Samsung NVMe', category: 'devices', type: 'image/jpeg' },
  { id: 'bi_45', url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/cbafae3b3_2020_10_11_15_47_IMG_4483.jpg', name: 'Laptop Internal Recovery', category: 'devices', type: 'image/jpeg' },
  { id: 'bi_46', url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/c1918a411_20211007_083329686_iOS.jpg', name: 'Recovery Adapters', category: 'devices', type: 'image/jpeg' },
  { id: 'bi_47', url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/f9f9b1c40_20220305_121859493_iOS.jpg', name: 'Toshiba Mobile HDD', category: 'devices', type: 'image/jpeg' },
  { id: 'bi_48', url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/3b358d99d_20220317_151404617_iOS.jpg', name: 'Laptop SSD Recovery', category: 'devices', type: 'image/jpeg' },
  { id: 'bi_49', url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/034d3c985_20220329_072923009_iOS.jpg', name: 'SSD Collection', category: 'devices', type: 'image/jpeg' },
  { id: 'bi_50', url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/a3de75371_20220413_160300120_iOS.jpg', name: 'Seagate HDD', category: 'devices', type: 'image/jpeg' },
  { id: 'bi_51', url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/f4f398d2d_20220615_113538979_iOS.jpg', name: 'Crucial Portable SSD', category: 'devices', type: 'image/jpeg' },
  { id: 'bi_52', url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/17000a856_20220725_075502642_iOS.jpg', name: 'Platter Damage Recovery', category: 'devices', type: 'image/jpeg' },
  { id: 'bi_53', url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/6ce1abb80_20220815_155022100_iOS.jpg', name: 'Laptop SSD', category: 'devices', type: 'image/jpeg' },
  { id: 'bi_54', url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/2043bc8e3_20220816_112435979_iOS.jpg', name: 'HDD Collection', category: 'devices', type: 'image/jpeg' },
  { id: 'bi_55', url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/80216107e_20210911_072414224_iOS.jpg', name: 'Toshiba HDD Recovery', category: 'devices', type: 'image/jpeg' },
  { id: 'bi_56', url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/afdd7c695_20210911_074143389_iOS.jpg', name: 'Platter Damage Inspection', category: 'devices', type: 'image/jpeg' },
  // tools
  { id: 'bi_57', url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/2402bccc0_SpaceRecovery_ROMReader.jpg', name: 'ROM Reader', category: 'tools', type: 'image/jpeg' },
  { id: 'bi_58', url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/4227a5179_2020_09_04_01_41_IMG_2543.jpg', name: 'HDD Surgery Tools', category: 'tools', type: 'image/jpeg' },
  { id: 'bi_59', url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/72864f935_2020_09_23_20_12_IMG_2661.jpg', name: 'Platter Surgery Kit', category: 'tools', type: 'image/jpeg' },
  { id: 'bi_60', url: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/6497d84a6_20220307_153339012_iOS.jpg', name: 'Professional Tool Sets', category: 'tools', type: 'image/jpeg' },
];

const CATEGORIES = ['all', 'inLab', 'cleanRoom', 'mobile', 'apple', 'server', 'team', 'forensics', 'events', 'flashDrives', 'devices', 'tools'];

function loadUploaded() { try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); } catch { return []; } }
function saveUploaded(items) { localStorage.setItem(STORAGE_KEY, JSON.stringify(items)); }

export default function AdminMedia() {
  const [uploaded, setUploaded] = useState([]);
  const [showBuiltIn, setShowBuiltIn] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [copied, setCopied] = useState(null);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');

  useEffect(() => { setUploaded(loadUploaded()); }, []);

  const handleUpload = async (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;
    setUploading(true);
    const newItems = [];
    for (const file of files) {
      const { file_url } = await base44.integrations.Core.UploadFile({ file });
      newItems.push({ id: 'up_' + Date.now() + Math.random(), url: file_url, name: file.name, category: 'uploaded', type: file.type, size: (file.size / 1024).toFixed(0) + ' KB' });
    }
    const updated = [...loadUploaded(), ...newItems];
    setUploaded(updated); saveUploaded(updated);
    setUploading(false);
    e.target.value = '';
  };

  const removeUploaded = (id) => {
    const updated = uploaded.filter(i => i.id !== id);
    setUploaded(updated); saveUploaded(updated);
  };

  const copyUrl = (url, id) => {
    navigator.clipboard.writeText(url);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  // Combine built-in (if showing) + uploaded
  const allItems = [
    ...(showBuiltIn ? BUILT_IN_MEDIA : []),
    ...uploaded,
  ];

  const filtered = allItems.filter(item => {
    const matchSearch = item.name.toLowerCase().includes(search.toLowerCase());
    const matchCat = categoryFilter === 'all' || item.category === categoryFilter;
    return matchSearch && matchCat;
  });

  const builtInCount = BUILT_IN_MEDIA.length;
  const uploadedCount = uploaded.length;

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Media Library</h1>
          <p className="text-sm text-slate-500 mt-0.5">{filtered.length} items{search || categoryFilter !== 'all' ? ' (filtered)' : ''} · {builtInCount} gallery · {uploadedCount} uploaded</p>
        </div>
        <label className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-semibold hover:bg-blue-700 cursor-pointer transition-colors">
          <Upload className="w-4 h-4" />{uploading ? 'Uploading…' : 'Upload Files'}
          <input type="file" className="hidden" multiple accept="image/*,video/*,application/pdf" onChange={handleUpload} />
        </label>
      </div>

      {/* Stats bar */}
      <div className="grid grid-cols-3 gap-4 mb-5">
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-violet-50 rounded-xl flex items-center justify-center"><FolderOpen className="w-4 h-4 text-violet-600" /></div>
            <div><p className="text-xl font-bold text-slate-900">{builtInCount}</p><p className="text-xs text-slate-500">Gallery Images</p></div>
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-blue-50 rounded-xl flex items-center justify-center"><Upload className="w-4 h-4 text-blue-600" /></div>
            <div><p className="text-xl font-bold text-slate-900">{uploadedCount}</p><p className="text-xs text-slate-500">Uploaded Files</p></div>
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-emerald-50 rounded-xl flex items-center justify-center"><Image className="w-4 h-4 text-emerald-600" /></div>
            <div><p className="text-xl font-bold text-slate-900">{builtInCount + uploadedCount}</p><p className="text-xs text-slate-500">Total Assets</p></div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-3 mb-5 flex-wrap items-center">
        <div className="relative flex-1 min-w-48">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input className="w-full border border-slate-200 rounded-xl pl-9 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white" placeholder="Search media…" value={search} onChange={e => setSearch(e.target.value)} />
          {search && <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"><X className="w-4 h-4" /></button>}
        </div>
        <button
          onClick={() => setShowBuiltIn(b => !b)}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border transition-colors ${showBuiltIn ? 'bg-violet-600 text-white border-violet-600' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'}`}
        >
          <FolderOpen className="w-4 h-4" />{showBuiltIn ? 'Hide Gallery' : 'Show Gallery'}
        </button>
      </div>

      {/* Category tabs */}
      <div className="flex gap-1.5 flex-wrap mb-5">
        {CATEGORIES.map(c => (
          <button key={c} onClick={() => setCategoryFilter(c)} className={`px-3 py-1.5 rounded-xl text-xs font-medium capitalize transition-colors ${categoryFilter === c ? 'bg-blue-600 text-white' : 'bg-white border border-slate-200 text-slate-500 hover:text-slate-700 hover:bg-slate-50'}`}>
            {c === 'all' ? `All (${allItems.length})` : c}
          </button>
        ))}
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-16 text-center shadow-sm">
          <Image className="w-12 h-12 text-slate-200 mx-auto mb-3" />
          <p className="text-slate-500 text-sm font-medium">No media found</p>
          <p className="text-slate-400 text-xs mt-1">Try adjusting filters or upload new files</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-3">
          {filtered.map(item => (
            <div key={item.id} className="group bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-md transition-shadow">
              <div className="relative">
                <img src={item.url} alt={item.name} className="w-full h-28 object-cover" loading="lazy" />
                {item.category !== 'uploaded' && (
                  <span className="absolute top-1.5 left-1.5 text-[9px] px-1.5 py-0.5 bg-black/50 text-white rounded font-medium backdrop-blur-sm">{item.category}</span>
                )}
                {item.category === 'uploaded' && (
                  <span className="absolute top-1.5 left-1.5 text-[9px] px-1.5 py-0.5 bg-blue-600/80 text-white rounded font-medium backdrop-blur-sm">uploaded</span>
                )}
              </div>
              <div className="p-2.5">
                <p className="text-xs font-medium text-slate-700 truncate mb-2">{item.name}</p>
                <div className="flex gap-1.5">
                  <button onClick={() => copyUrl(item.url, item.id)} className="flex-1 flex items-center justify-center gap-1 py-1.5 bg-slate-100 hover:bg-slate-200 rounded-lg text-xs text-slate-600 transition-colors">
                    {copied === item.id ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                    {copied === item.id ? 'Copied!' : 'Copy URL'}
                  </button>
                  {item.category === 'uploaded' && (
                    <button onClick={() => removeUploaded(item.id)} className="p-1.5 bg-slate-100 hover:bg-red-50 rounded-lg text-slate-400 hover:text-red-500 transition-colors">
                      <Trash2 className="w-3 h-3" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}