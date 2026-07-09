import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
  HardDrive, Cpu, Database, Smartphone, Camera, Server,
  ChevronRight, ChevronLeft, AlertTriangle, CheckCircle, Calculator,
  Shield, Zap, Info, Clock, Phone, MessageCircle, X, Layers, Lock, Gauge,
  BookOpen, ArrowRight, Laptop, MemoryStick
} from 'lucide-react';
import { useLanguage } from '../components/common/LanguageContext';
import { createPageUrl } from '@/utils';
import { base44 } from '@/api/base44Client';

// ─── Data ────────────────────────────────────────────────────────────────────

const tiers = [
  {
    key: 'logical',
    title: 'Logical Recovery',
    titleAr: 'الاسترداد المنطقي',
    sub: 'Software-related issues',
    subAr: 'مشاكل البرامج',
    price: '30',
    priceMax: '90',
    currency: 'OMR',
    highlight: false,
    image: 'https://images.unsplash.com/photo-1597852074816-d933c7d2b988?w=800&q=80',
    overlayColor: 'from-blue-900/80 to-blue-600/60',
    badge: null,
    icon: HardDrive,
    features: ['Deleted files', 'Formatted drives', 'Bad sectors', 'Firmware issues', 'Corrupted file system'],
    featuresAr: ['الملفات المحذوفة', 'الأقراص المهيأة', 'القطاعات التالفة', 'مشاكل البرامج الثابتة', 'نظام ملفات تالف'],
    note: 'Complex cases may exceed 100 OMR',
    noteAr: 'قد تتجاوز الحالات المعقدة 100 OMR',
  },
  {
    key: 'physical',
    title: 'Physical Recovery',
    titleAr: 'الاسترداد المادي',
    sub: 'Hardware damage & failure',
    subAr: 'أضرار الأجهزة',
    price: '100',
    priceMax: '400',
    currency: 'OMR',
    highlight: true,
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80',
    overlayColor: 'from-indigo-900/85 to-blue-700/65',
    badge: 'Most Common',
    badgeAr: 'الأكثر شيوعاً',
    icon: Cpu,
    features: ['Drive not detected', 'Clicking / strange noises', 'Dropped or dead drives', 'PCB / motor failure', 'Water or fire damage'],
    featuresAr: ['القرص غير مكتشف', 'أصوات نقر أو غريبة', 'الأقراص الساقطة أو الميتة', 'فشل PCB / المحرك', 'أضرار الماء أو الحريق'],
    note: null,
  },
  {
    key: 'special',
    title: 'Special Cases',
    titleAr: 'الحالات الخاصة',
    sub: 'Complex & enterprise media',
    subAr: 'وسائط معقدة وبيانات مؤسسية',
    price: null,
    priceMax: null,
    currency: null,
    highlight: false,
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80',
    overlayColor: 'from-slate-900/85 to-slate-700/65',
    badge: 'Enterprise',
    badgeAr: 'للمؤسسات',
    icon: Database,
    features: ['RAID / Server / NAS', 'Apple devices & SSDs', 'Smartphones & Tablets', 'Encrypted drives', 'Monolithic & Helium media'],
    featuresAr: ['RAID / خوادم / NAS', 'أجهزة Apple وSSDs', 'الهواتف والأجهزة اللوحية', 'الأقراص المشفرة', 'وسائط Monolithic وHelium'],
    note: null,
  },
];

const devices = [
  { id: 'hdd', label: 'Hard Drive (HDD)', labelAr: 'قرص صلب (HDD)', icon: HardDrive, color: 'blue' },
  { id: 'ssd', label: 'Solid State Drive (SSD)', labelAr: 'محرك SSD', icon: Cpu, color: 'purple' },
  { id: 'raid', label: 'RAID / Server / NAS', labelAr: 'RAID / خادم / NAS', icon: Server, color: 'red' },
  { id: 'mobile', label: 'Mobile Phone', labelAr: 'هاتف محمول', icon: Smartphone, color: 'green' },
  { id: 'memory-card', label: 'Memory Card / USB', labelAr: 'بطاقة ذاكرة / USB', icon: MemoryStick, color: 'orange' },
  { id: 'laptop', label: 'Laptop / Desktop', labelAr: 'لابتوب / كمبيوتر', icon: Laptop, color: 'indigo' },
];

// Symptoms per device (multi-select, for price estimation)
const symptomsByDevice = {
  hdd: [
    { id: 'not-detected', label: 'Drive not detected', type: 'physical' },
    { id: 'clicking-noise', label: 'Clicking or beeping noise', type: 'physical' },
    { id: 'deleted-formatted', label: 'Deleted / Formatted', type: 'logical' },
    { id: 'corrupted-files', label: 'Corrupted Files', type: 'logical' },
    { id: 'virus', label: 'Virus affected', type: 'logical' },
    { id: 'encrypted', label: 'Encrypted Files', type: 'logical' },
    { id: 'water-damaged', label: 'Water damaged', type: 'physical' },
    { id: 'fire-damaged', label: 'Fire damaged', type: 'physical' },
    { id: 'broken-device', label: 'Broken device', type: 'physical' },
    { id: 'crashed-drive', label: 'Crashed drive', type: 'physical' },
    { id: 'unallocated', label: 'Unallocated', type: 'logical' },
    { id: 'asking-format', label: 'Asking for format?', type: 'logical' },
    { id: 'overwritten', label: 'Overwritten', type: 'logical' },
    { id: 'file-missing', label: 'File missing', type: 'logical' },
    { id: 'no-power', label: 'No power', type: 'physical' },
    { id: 'short-circuit', label: 'Short Circuit', type: 'physical' },
    { id: 'bad-sectors', label: 'Bad sectors', type: 'logical' },
    { id: 'no-bootable', label: 'No bootable device', type: 'logical' },
    { id: 'blue-screen', label: 'Blue screen error', type: 'logical' },
  ],
  ssd: [
    { id: 'not-detected', label: 'Drive not detected', type: 'physical' },
    { id: 'deleted-formatted', label: 'Deleted / Formatted', type: 'logical' },
    { id: 'corrupted-files', label: 'Corrupted Files', type: 'logical' },
    { id: 'virus', label: 'Virus affected', type: 'logical' },
    { id: 'encrypted', label: 'Encrypted Files', type: 'logical' },
    { id: 'water-damaged', label: 'Water damaged', type: 'physical' },
    { id: 'fire-damaged', label: 'Fire damaged', type: 'physical' },
    { id: 'broken-device', label: 'Broken device', type: 'physical' },
    { id: 'unallocated', label: 'Unallocated', type: 'logical' },
    { id: 'asking-format', label: 'Asking for format?', type: 'logical' },
    { id: 'no-power', label: 'No power', type: 'physical' },
    { id: 'short-circuit', label: 'Short Circuit', type: 'physical' },
    { id: 'no-bootable', label: 'No bootable device', type: 'logical' },
    { id: 'blue-screen', label: 'Blue screen error', type: 'logical' },
  ],
  raid: [
    { id: 'not-detected', label: 'Drive not detected', type: 'special' },
    { id: 'raid-rebuild', label: 'RAID rebuilds', type: 'special' },
    { id: 'server-crash', label: 'Server crash', type: 'special' },
    { id: 'server-not-working', label: 'Server not working', type: 'special' },
    { id: 'server-not-booting', label: 'Server not booting', type: 'special' },
    { id: 'os-corruption', label: 'OS corruption', type: 'special' },
    { id: 'corrupted-files', label: 'Corrupted Files', type: 'special' },
    { id: 'encrypted', label: 'Encrypted Files', type: 'special' },
    { id: 'virus', label: 'Virus affected', type: 'special' },
    { id: 'deleted-formatted', label: 'Deleted / Formatted', type: 'special' },
    { id: 'water-damaged', label: 'Water damaged', type: 'special' },
    { id: 'fire-damaged', label: 'Fire damaged', type: 'special' },
    { id: 'unallocated', label: 'Unallocated', type: 'special' },
    { id: 'bad-sectors', label: 'Bad sectors', type: 'special' },
  ],
  mobile: [
    { id: 'not-detected', label: 'Device not detected', type: 'physical' },
    { id: 'deleted-formatted', label: 'Deleted / Formatted', type: 'logical' },
    { id: 'corrupted-files', label: 'Corrupted Files', type: 'logical' },
    { id: 'virus', label: 'Virus affected', type: 'logical' },
    { id: 'encrypted', label: 'Encrypted Files', type: 'logical' },
    { id: 'water-damaged', label: 'Water damaged', type: 'physical' },
    { id: 'fire-damaged', label: 'Fire damaged', type: 'physical' },
    { id: 'broken-device', label: 'Broken device', type: 'physical' },
    { id: 'password-forgot', label: 'Password forgotten', type: 'logical' },
    { id: 'password-locked', label: 'Password locked', type: 'logical' },
    { id: 'reset-device', label: 'Reset Device', type: 'logical' },
    { id: 'no-power', label: 'No power', type: 'physical' },
    { id: 'logo-stuck', label: 'Logo stuck', type: 'physical' },
    { id: 'display-not-working', label: 'Display not working', type: 'physical' },
    { id: 'storage-full', label: 'Storage Memory Full issue', type: 'logical' },
    { id: 'short-circuit', label: 'Short Circuit', type: 'physical' },
  ],
  'memory-card': [
    { id: 'not-detected', label: 'Drive not detected', type: 'physical' },
    { id: 'deleted-formatted', label: 'Deleted / Formatted', type: 'logical' },
    { id: 'corrupted-files', label: 'Corrupted Files', type: 'logical' },
    { id: 'asking-format', label: 'Asking for format?', type: 'logical' },
    { id: 'water-damaged', label: 'Water damaged', type: 'physical' },
    { id: 'fire-damaged', label: 'Fire damaged', type: 'physical' },
    { id: 'broken-device', label: 'Broken device', type: 'physical' },
    { id: 'virus', label: 'Virus affected', type: 'logical' },
    { id: 'overwritten', label: 'Overwritten', type: 'logical' },
    { id: 'unallocated', label: 'Unallocated', type: 'logical' },
    { id: 'short-circuit', label: 'Short Circuit', type: 'physical' },
  ],
  laptop: [
    { id: 'not-detected', label: 'Drive not detected', type: 'physical' },
    { id: 'deleted-formatted', label: 'Deleted / Formatted', type: 'logical' },
    { id: 'corrupted-files', label: 'Corrupted Files', type: 'logical' },
    { id: 'virus', label: 'Virus affected', type: 'logical' },
    { id: 'encrypted', label: 'Encrypted Files', type: 'logical' },
    { id: 'water-damaged', label: 'Water damaged', type: 'physical' },
    { id: 'fire-damaged', label: 'Fire damaged', type: 'physical' },
    { id: 'broken-device', label: 'Broken device', type: 'physical' },
    { id: 'os-corruption', label: 'OS corruption', type: 'logical' },
    { id: 'os-not-booting', label: 'OS not booting', type: 'logical' },
    { id: 'password-forgot', label: 'Password forgotten', type: 'logical' },
    { id: 'no-power', label: 'No power', type: 'physical' },
    { id: 'display-not-working', label: 'Display not working', type: 'physical' },
    { id: 'blue-screen', label: 'Blue screen error', type: 'logical' },
    { id: 'no-bootable', label: 'No bootable device', type: 'logical' },
    { id: 'motherboard', label: 'Motherboard problem', type: 'physical' },
    { id: 'short-circuit', label: 'Short Circuit', type: 'physical' },
    { id: 'bad-sectors', label: 'Bad sectors', type: 'logical' },
    { id: 'freezing', label: 'Freezing', type: 'logical' },
    { id: 'slow-response', label: 'Slow response', type: 'logical' },
  ],
};

const baseRanges = {
  logical: { min: 30, max: 90 },
  physical: { min: 100, max: 400 },
  special: null,
};

const STEPS = 4;

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function Pricing() {
  const { isRTL } = useLanguage();

  // estimator open/close
  const [wizardOpen, setWizardOpen] = useState(false);

  // estimator
  const [step, setStep] = useState(0);
  const [device, setDevice] = useState(null);
  const [symptoms, setSymptoms] = useState([]);
  const [attempted, setAttempted] = useState(null);
  const [urgency, setUrgency] = useState(null);
  const [result, setResult] = useState(null);
  const [diagnosis, setDiagnosis] = useState(null);
  const [isLoadingAI, setIsLoadingAI] = useState(false);

  const resetEstimator = () => {
    setStep(0); setDevice(null); setSymptoms([]);
    setAttempted(null); setUrgency(null); setResult(null);
    setDiagnosis(null); setIsLoadingAI(false);
    setWizardOpen(false);
  };

  const toggleSymptom = (id) => {
    setSymptoms(prev => prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]);
  };

  const canProceed = () => {
    if (step === 0) return !!device;
    if (step === 1) return symptoms.length > 0;
    if (step === 2) return !!attempted;
    if (step === 3) return !!urgency;
    return false;
  };

  const handleNext = async () => {
    if (step < STEPS - 1) { setStep(step + 1); return; }
    // Determine type from selected symptoms (prioritize: special > physical > logical)
    const deviceSymptoms = symptomsByDevice[device] || [];
    const selectedSymptomObjs = deviceSymptoms.filter(s => symptoms.includes(s.id));
    const hasSpecial = selectedSymptomObjs.some(s => s.type === 'special');
    const hasPhysical = selectedSymptomObjs.some(s => s.type === 'physical');
    const type = hasSpecial ? 'special' : hasPhysical ? 'physical' : 'logical';
    const base = baseRanges[type];
    const priceResult = !base
      ? { custom: true }
      : {
          custom: false,
          min: Math.round(base.min * (attempted === 'yes' ? 1.3 : 1.0) * (urgency === 'urgent' ? 1.25 : 1.0)),
          max: Math.round(base.max * (attempted === 'yes' ? 1.3 : 1.0) * (urgency === 'urgent' ? 1.25 : 1.0)),
        };
    setResult(priceResult);

    // Also fetch AI diagnosis
    setIsLoadingAI(true);
    try {
      const ai = await base44.integrations.Core.InvokeLLM({
        prompt: `Based on this data loss situation, provide expert recommendations:
Device: ${device}, Symptoms: ${symptoms.join(', ')}, Prior attempts: ${attempted}, Urgency: ${urgency}.
Provide: severity (low/medium/high/critical), recommended_action (1 sentence), explanation (2 sentences), dos (3 items), donts (3 items).`,
        response_json_schema: {
          type: 'object',
          properties: {
            severity: { type: 'string' },
            recommended_action: { type: 'string' },
            explanation: { type: 'string' },
            dos: { type: 'array', items: { type: 'string' } },
            donts: { type: 'array', items: { type: 'string' } },
          },
        },
      });
      setDiagnosis(ai);
    } catch {
      // diagnosis optional, don't block
    }
    setIsLoadingAI(false);
  };

  return (
    <div className="pt-24 pb-20" dir={isRTL ? 'rtl' : 'ltr'}>

      {/* ── Hero ── */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 py-16">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-blue-200 text-sm mb-6"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          >
            <Calculator className="w-4 h-4" />
            {isRTL ? 'الأسعار الشفافة' : 'Transparent Pricing'}
          </motion.div>
          <motion.h1
            className="text-4xl md:text-5xl font-bold text-white mb-4"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          >
            {isRTL ? 'أسعار واضحة وبسيطة' : 'Simple, Honest Pricing'}
          </motion.h1>
          <motion.p
            className="text-blue-100 text-lg max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          >
            {isRTL
              ? 'لا رسوم مخفية. السعر النهائي يُحدد بعد الفحص في مختبرنا.'
              : 'No hidden fees. Final price confirmed after our lab evaluation.'}
          </motion.p>
        </div>
      </section>

      {/* ── Pricing Basis Banner ── */}
      <section className="container mx-auto px-4 max-w-4xl -mt-8 relative z-10">
        <motion.div
          className="rounded-2xl bg-white shadow-lg border border-blue-100 p-5 md:p-6 flex items-start gap-4"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
        >
          <div className="w-10 h-10 rounded-xl bg-blue-100 flex-shrink-0 flex items-center justify-center">
            <Info className="w-5 h-5 text-blue-600" />
          </div>
          <p className="text-gray-700 text-sm md:text-base leading-relaxed font-medium">
            {isRTL
              ? 'يعتمد تسعير استعادة البيانات بشكل كامل على نوع الوسائط، ومستوى الضرر، والتعقيد، والتشفير، والإلحاح.'
              : 'Data Recovery Pricing is completely based on media type, damage level, complexity, encryption & urgency.'}
          </p>
        </motion.div>
      </section>

      {/* ── Pricing Cards ── */}
      <section className="container mx-auto px-4 max-w-6xl py-16">
        <div className="grid md:grid-cols-3 gap-8">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.key}
              className={`group relative rounded-3xl overflow-hidden flex flex-col shadow-xl ${
                tier.highlight ? 'ring-4 ring-blue-500 ring-offset-4' : ''
              }`}
              initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.12 }}
              whileHover={{ y: -6, transition: { duration: 0.25 } }}
            >
              {/* Background image with overlay */}
              <div className="relative h-52 overflow-hidden">
                <img
                  src={tier.image}
                  alt={tier.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className={`absolute inset-0 bg-gradient-to-b ${tier.overlayColor}`} />



                {/* Price over image */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="flex items-center gap-3 mb-1">
                    <div className="w-9 h-9 rounded-xl bg-white/15 backdrop-blur-sm flex items-center justify-center border border-white/20">
                      <tier.icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-white/70 text-xs">{isRTL ? tier.subAr : tier.sub}</p>
                      <h3 className="text-white font-bold text-lg leading-tight">{isRTL ? tier.titleAr : tier.title}</h3>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card body */}
              <div className="bg-white flex flex-col flex-1 p-6">
                {/* Price display */}
                <div className="mb-5 pb-5 border-b border-gray-100">
                  {tier.price ? (
                    <div className="flex items-end gap-1.5">
                      <span className="text-4xl font-extrabold text-blue-600">{tier.price}</span>
                      <span className="text-gray-400 text-xl mb-1">– {tier.priceMax}</span>
                      <span className="text-gray-500 mb-1.5">{tier.currency}</span>
                    </div>
                  ) : (
                    <span className="text-3xl font-extrabold text-blue-600">
                      {isRTL ? 'تسعير مخصص' : 'Custom Quote'}
                    </span>
                  )}
                  {tier.note && (
                    <p className="text-amber-600 text-xs mt-1.5 flex items-center gap-1">
                      <AlertTriangle className="w-3 h-3" />
                      {isRTL ? tier.noteAr : tier.note}
                    </p>
                  )}
                </div>

                {/* Features */}
                <ul className="space-y-2.5 flex-1">
                  {(isRTL ? tier.featuresAr : tier.features).map((f, fi) => (
                    <li key={fi} className="flex items-center gap-2.5 text-gray-600 text-sm">
                      <CheckCircle className="w-4 h-4 text-blue-500 flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>

                {/* No Data No Fee */}
                <div className="mt-6 flex items-center justify-center gap-2 py-3 rounded-xl bg-green-50 border border-green-200">
                  <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                  <span className="text-green-700 text-sm font-semibold">
                    {isRTL ? 'لا بيانات — لا رسوم' : 'No Data — No Fee'}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Pricing Policy Block */}
        <motion.div
          className="mt-20"
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        >
          {/* Header */}
          <div className="text-center mb-8">
            <h3 className="text-xl font-bold text-gray-900 mb-1">
              {isRTL ? 'ما الذي يؤثر على السعر؟' : 'What Affects Your Price?'}
            </h3>
            <p className="text-gray-500 text-sm">
              {isRTL ? 'نسعّر بشفافية تامة — هذه هي العوامل المحددة' : 'We price with full transparency — here are the determining factors'}
            </p>
          </div>

          {/* Factors grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
            {[
              { icon: HardDrive, color: 'blue',   title: isRTL ? 'نوع الوسيط'    : 'Media Type',       text: isRTL ? 'HDD، SSD، فلاش، NAS — لكل منها صعوبة مختلفة' : 'HDD, SSD, flash, NAS — each has different complexity' },
              { icon: AlertTriangle, color: 'red', title: isRTL ? 'مستوى الضرر'  : 'Damage Level',     text: isRTL ? 'منطقي أو مادي أو حريق أو غمر في الماء' : 'Logical, physical, fire, or water damage' },
              { icon: Layers, color: 'violet',     title: isRTL ? 'درجة التعقيد' : 'Case Complexity',  text: isRTL ? 'الحالات التي جرى فيها العبث تستلزم جهداً أكبر' : 'Tampered or multi-failure cases require more effort' },
              { icon: Lock, color: 'amber',        title: isRTL ? 'التشفير'      : 'Encryption',       text: isRTL ? 'الأقراص المشفرة أو المحمية بكلمة مرور تزيد الوقت اللازم' : 'Encrypted or password-protected drives increase time' },
              { icon: Gauge, color: 'green',       title: isRTL ? 'مستوى الإلحاح': 'Urgency',          text: isRTL ? 'التسليم خلال 24-48 ساعة يستلزم رسوم إلحاح' : '24–48 hour turnaround incurs an urgency fee' },
              { icon: Clock, color: 'slate',       title: isRTL ? 'وقت العمل'    : 'Lab Hours',        text: isRTL ? 'يُحدد السعر النهائي بعد التقييم في المختبر' : 'Final price confirmed after our lab assessment' },
            ].map((f, i) => (
              <motion.div
                key={i}
                className="relative overflow-hidden rounded-2xl bg-white border border-gray-100 shadow-sm p-5 flex gap-4 items-start"
                initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.06 }}
              >
                <div className={`w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center
                  ${f.color === 'blue' ? 'bg-blue-50' : f.color === 'red' ? 'bg-red-50' : f.color === 'violet' ? 'bg-violet-50' : f.color === 'amber' ? 'bg-amber-50' : f.color === 'green' ? 'bg-green-50' : 'bg-slate-100'}`}>
                  <f.icon className={`w-5 h-5
                    ${f.color === 'blue' ? 'text-blue-500' : f.color === 'red' ? 'text-red-500' : f.color === 'violet' ? 'text-violet-500' : f.color === 'amber' ? 'text-amber-500' : f.color === 'green' ? 'text-green-500' : 'text-slate-500'}`} />
                </div>
                <div>
                  <p className="font-semibold text-gray-800 text-sm mb-0.5">{f.title}</p>
                  <p className="text-gray-500 text-sm leading-relaxed">{f.text}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Policy note */}
          <motion.div
            className="rounded-2xl border border-blue-100 bg-blue-50 p-6 flex gap-4 items-start"
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          >
            <div className="w-10 h-10 rounded-xl bg-blue-100 flex-shrink-0 flex items-center justify-center">
              <Info className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="font-semibold text-blue-900 mb-1">
                {isRTL ? 'سياستنا في التسعير' : 'Our Pricing Policy'}
              </p>
              <p className="text-blue-800 text-sm leading-relaxed">
                {isRTL
                  ? 'تنطبق هذه السياسة على معظم الحالات وستُوضَّح بجلاء في عرض السعر الخاص بك. في الحالات الخاصة أو التقنية المعقدة، قد تُطلب رسوم فحص مسبقة وسيتم إبلاغك بها مقدماً. جميع الأسعار لا تشمل 5% ضريبة القيمة المضافة.'
                  : 'This policy applies to most cases and will be clearly stated in your quote. For special situations or technically complex cases, an upfront inspection or recovery fee may be required and communicated in advance. All prices exclude 5% VAT.'}
              </p>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* ── Blog Post Showcase ── */}
      <section className="container mx-auto px-4 max-w-6xl pb-16 pt-10">
        <motion.div
          className="relative overflow-hidden rounded-3xl bg-white border border-gray-200 shadow-sm"
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        >
          <div className="grid md:grid-cols-2">
            {/* Image */}
            <div className="relative h-56 md:h-auto min-h-[220px] overflow-hidden">
              <img
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/5f277d041_0_XMWf3f8SDIdRGMdn.jpg"
                alt="Why Data Recovery Is Expensive"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/10" />
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1.5 bg-blue-600 text-white text-xs font-semibold rounded-full flex items-center gap-1.5">
                  <BookOpen className="w-3 h-3" />
                  {isRTL ? 'دليل' : 'Guide'}
                </span>
              </div>
            </div>
            {/* Content */}
            <div className="p-8 md:p-10 flex flex-col justify-center">
              <p className="text-blue-600 text-sm font-semibold mb-2 uppercase tracking-wide">
                {isRTL ? 'اقرأ أيضاً' : 'Further Reading'}
              </p>
              <h3 className="text-2xl font-bold text-gray-900 mb-3 leading-snug">
                {isRTL ? 'لماذا استعادة البيانات مكلفة؟' : 'Why Data Recovery Is Expensive?'}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-6">
                {isRTL
                  ? 'يسألنا العديد من العملاء لماذا تكلف خدمات استعادة البيانات الاحترافية ما تكلفه. في Space Data Recovery، نؤمن بالشفافية التامة.'
                  : 'Many clients ask us why professional data recovery services cost what they do. We believe in full transparency — read about the specialized equipment, engineers, and processes that go into every case.'}
              </p>
              <div className="flex items-center gap-4">
                <Link
                  to={`/BlogPost?id=why-data-recovery-is-expensive`}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-colors text-sm"
                >
                  {isRTL ? 'اقرأ المقالة' : 'Read the Article'}
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <span className="text-gray-400 text-xs flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {isRTL ? '7 دقائق قراءة' : '7 min read'}
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ── Price Estimator CTA ── */}
      <section className="bg-gradient-to-br from-blue-50 to-slate-100 py-16 px-4">
        <div className="container mx-auto max-w-2xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          >
            <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-5">
              <Calculator className="w-8 h-8 text-blue-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              {isRTL ? 'احسب تكلفة الاسترداد' : 'Estimate Your Recovery Cost'}
            </h2>
            <p className="text-gray-500 mb-8 whitespace-nowrap">
              {isRTL
                ? 'أجب على أربعة أسئلة بسيطة للحصول على تقدير مبدئي للسعر'
                : 'Answer 4 quick questions to get a preliminary price estimate tailored to your case'}
            </p>
            <button
              onClick={() => { setStep(0); setDevice(null); setSymptoms([]); setAttempted(null); setUrgency(null); setResult(null); setWizardOpen(true); }}
              className="inline-flex items-center gap-3 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-2xl shadow-lg shadow-blue-200 transition-all hover:-translate-y-0.5"
            >
              <Calculator className="w-5 h-5" />
              {isRTL ? 'ابدأ التقدير الآن' : 'Start Price Estimator'}
              <ChevronRight className="w-5 h-5" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* ── Wizard Modal ── */}
      <AnimatePresence>
        {wizardOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={resetEstimator} />

            {/* Panel */}
            <motion.div
              className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-gray-50 rounded-3xl shadow-2xl"
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            >
              {/* Modal header */}
              <div className="flex items-center justify-between px-8 pt-7 pb-0">
                <div>
                  <h3 className="text-xl font-bold text-gray-900">
                    {isRTL ? 'تقدير التكلفة' : 'Price Estimator'}
                  </h3>
                  <p className="text-gray-500 text-sm">
                    {isRTL ? `الخطوة ${step + 1} من ${STEPS}` : `Step ${step + 1} of ${STEPS}`}
                  </p>
                </div>
                <button
                  onClick={resetEstimator}
                  className="w-9 h-9 rounded-xl bg-gray-200 hover:bg-gray-300 flex items-center justify-center transition-colors"
                >
                  <X className="w-4 h-4 text-gray-600" />
                </button>
              </div>

              <div className="px-8 pb-8 pt-5">
                {/* Progress Bar */}
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs text-gray-500">{Math.round(((step + 1) / STEPS) * 100)}% {isRTL ? 'مكتمل' : 'complete'}</span>
                  </div>
                  <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-blue-600"
                      animate={{ width: `${((step + 1) / STEPS) * 100}%` }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  {!result ? (
                    <motion.div key={`step-${step}`} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.25 }}>
                      <Card className="p-6 mb-5">
                        {step === 0 && (
                          <div>
                            <h2 className="text-lg font-bold text-gray-900 mb-4">{isRTL ? 'ما نوع الجهاز؟' : 'What type of device needs recovery?'}</h2>
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                              {devices.map((d) => (
                                <button key={d.id} onClick={() => { setDevice(d.id); setSymptoms([]); }}
                                  className={`flex items-center gap-2 px-3 py-3 rounded-xl border-2 transition-all text-left ${device === d.id ? 'border-blue-600 bg-blue-50' : 'border-gray-200 hover:border-gray-300 bg-white'}`}>
                                  <d.icon className={`w-5 h-5 flex-shrink-0 text-${d.color}-600`} />
                                  <span className="font-medium text-gray-900 text-sm leading-tight">{isRTL ? d.labelAr : d.label}</span>
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                        {step === 1 && (
                          <div>
                            <h2 className="text-lg font-bold text-gray-900 mb-1">{isRTL ? 'ما الأعراض التي تواجهها؟' : 'What symptoms are you experiencing?'}</h2>
                            <p className="text-gray-500 text-xs mb-3">{isRTL ? 'اختر كل ما ينطبق' : 'Select all that apply'}</p>
                            <div className="grid grid-cols-2 gap-x-4 gap-y-1.5">
                              {(symptomsByDevice[device] || []).map((s) => {
                                const checked = symptoms.includes(s.id);
                                return (
                                  <label key={s.id} className="flex items-center gap-2 cursor-pointer group">
                                    <input
                                      type="checkbox"
                                      checked={checked}
                                      onChange={() => toggleSymptom(s.id)}
                                      className="w-4 h-4 rounded text-blue-600 flex-shrink-0 cursor-pointer"
                                    />
                                    <span className={`text-sm leading-tight select-none ${checked ? 'text-blue-700 font-medium' : 'text-gray-700 group-hover:text-gray-900'}`}>
                                      {s.label}
                                    </span>
                                  </label>
                                );
                              })}
                            </div>
                          </div>
                        )}
                        {step === 2 && (
                          <div>
                            <h2 className="text-xl font-bold text-gray-900 mb-5">{isRTL ? 'هل جُرّب إصلاحه من قبل؟' : 'Has a repair been attempted before?'}</h2>
                            <div className="space-y-3">
                              <button onClick={() => setAttempted('no')} className={`w-full p-5 rounded-xl border-2 transition-all text-left ${attempted === 'no' ? 'border-blue-600 bg-blue-50' : 'border-gray-200 hover:border-gray-300'}`}>
                                <h3 className="font-semibold text-gray-900">{isRTL ? 'لا، لم يُلمس' : 'No — untouched'}</h3>
                                <p className="text-gray-500 text-sm mt-1">{isRTL ? 'أفضل حظوظ للاسترداد' : 'Best chance for full recovery'}</p>
                              </button>
                              <button onClick={() => setAttempted('yes')} className={`w-full p-5 rounded-xl border-2 transition-all text-left ${attempted === 'yes' ? 'border-blue-600 bg-blue-50' : 'border-gray-200 hover:border-gray-300'}`}>
                                <h3 className="font-semibold text-gray-900">{isRTL ? 'نعم، جُرّب من قبل' : 'Yes — previously attempted'}</h3>
                                <p className="text-gray-500 text-sm mt-1">{isRTL ? 'قد تؤثر على التكلفة (+30%)' : 'May affect complexity (+30%)'}</p>
                              </button>
                            </div>
                          </div>
                        )}
                        {step === 3 && (
                          <div>
                            <h2 className="text-xl font-bold text-gray-900 mb-5">{isRTL ? 'ما مستوى الإلحاح؟' : 'How urgent is this?'}</h2>
                            <div className="space-y-3">
                              <button onClick={() => setUrgency('normal')} className={`w-full p-5 rounded-xl border-2 transition-all text-left ${urgency === 'normal' ? 'border-blue-600 bg-blue-50' : 'border-gray-200 hover:border-gray-300'}`}>
                                <h3 className="font-semibold text-gray-900">{isRTL ? 'عادي — بضعة أيام' : 'Standard — few days'}</h3>
                                <p className="text-gray-500 text-sm mt-1">{isRTL ? 'معدل الأسعار الاعتيادي' : 'Regular rate'}</p>
                              </button>
                              <button onClick={() => setUrgency('urgent')} className={`w-full p-5 rounded-xl border-2 transition-all text-left ${urgency === 'urgent' ? 'border-blue-600 bg-blue-50' : 'border-gray-200 hover:border-gray-300'}`}>
                                <h3 className="font-semibold text-gray-900">{isRTL ? 'عاجل — 24-48 ساعة' : 'Urgent — 24–48 hours'}</h3>
                                <p className="text-gray-500 text-sm mt-1">{isRTL ? '+25% رسوم الإلحاح' : '+25% urgency fee applies'}</p>
                              </button>
                            </div>
                          </div>
                        )}
                      </Card>
                      <div className="flex justify-between">
                        <Button onClick={() => setStep(step - 1)} variant="outline" disabled={step === 0}>
                          <ChevronLeft className="w-4 h-4 mr-1" />
                          {isRTL ? 'السابق' : 'Back'}
                        </Button>
                        <Button onClick={handleNext} disabled={!canProceed() || isLoadingAI}>
                          {isLoadingAI ? (isRTL ? 'جاري الحساب...' : 'Calculating...') :
                            step === STEPS - 1
                              ? <>{isRTL ? 'احسب التقدير' : 'Calculate'} <Calculator className="w-4 h-4 ml-1" /></>
                              : <>{isRTL ? 'التالي' : 'Next'} <ChevronRight className="w-4 h-4 ml-1" /></>}
                        </Button>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div key="result" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
                      {/* Price estimate */}
                      <Card className="p-6 mb-4 text-center">
                        {result.custom ? (
                          <h3 className="text-3xl font-extrabold text-blue-600">{isRTL ? 'تسعير مخصص' : 'Custom Quote Required'}</h3>
                        ) : (
                          <h3 className="text-4xl font-extrabold text-blue-600 mb-1">{result.min} – {result.max} <span className="text-xl font-bold text-gray-400">OMR</span></h3>
                        )}
                        <p className="text-gray-400 text-sm mt-2">
                          {result.custom
                            ? (isRTL ? 'تواصل معنا للحصول على عرض سعر دقيق' : 'Contact us for an accurate quote')
                            : (isRTL ? '+ 5% ضريبة • تقدير مبدئي فقط' : '+ 5% VAT • Preliminary estimate only')}
                        </p>
                      </Card>

                      {/* AI Diagnosis Result */}
                      {isLoadingAI && !diagnosis && (
                        <div className="flex items-center justify-center gap-2 py-4 text-gray-500 text-sm mb-4">
                          <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
                          {isRTL ? 'جاري تحليل الحالة...' : 'Analyzing your case...'}
                        </div>
                      )}

                      {diagnosis && (
                        <Card className="p-5 mb-4">
                          {/* Severity */}
                          <div className="flex items-center gap-2 mb-3">
                            <AlertTriangle className={`w-5 h-5 flex-shrink-0 ${diagnosis.severity === 'critical' || diagnosis.severity === 'high' ? 'text-red-500' : 'text-yellow-500'}`} />
                            <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                              { low: 'text-green-600 bg-green-100', medium: 'text-yellow-600 bg-yellow-100', high: 'text-orange-600 bg-orange-100', critical: 'text-red-600 bg-red-100' }[diagnosis.severity] || 'text-yellow-600 bg-yellow-100'
                            }`}>
                              {diagnosis.severity?.toUpperCase()} SEVERITY
                            </span>
                          </div>
                          <h4 className="font-semibold text-gray-900 text-sm mb-1">{diagnosis.recommended_action}</h4>
                          <p className="text-gray-500 text-xs mb-4">{diagnosis.explanation}</p>
                          {/* Do's & Don'ts */}
                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <p className="text-xs font-semibold text-green-700 mb-2 flex items-center gap-1">
                                <CheckCircle className="w-3.5 h-3.5" /> {isRTL ? 'افعل' : 'Do'}
                              </p>
                              <ul className="space-y-1.5">
                                {diagnosis.dos?.map((item, i) => (
                                  <li key={i} className="flex items-start gap-1.5 text-xs text-gray-700">
                                    <span className="w-4 h-4 bg-green-100 rounded-full flex items-center justify-center text-green-700 flex-shrink-0 mt-0.5 text-xs">✓</span>
                                    {item}
                                  </li>
                                ))}
                              </ul>
                            </div>
                            <div>
                              <p className="text-xs font-semibold text-red-700 mb-2 flex items-center gap-1">
                                <AlertTriangle className="w-3.5 h-3.5" /> {isRTL ? 'لا تفعل' : "Don't"}
                              </p>
                              <ul className="space-y-1.5">
                                {diagnosis.donts?.map((item, i) => (
                                  <li key={i} className="flex items-start gap-1.5 text-xs text-gray-700">
                                    <span className="w-4 h-4 bg-red-100 rounded-full flex items-center justify-center text-red-700 flex-shrink-0 mt-0.5 text-xs">✗</span>
                                    {item}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </Card>
                      )}

                      <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl mb-4 flex items-start gap-3">
                        <Info className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                        <p className="text-amber-700 text-xs">
                          {isRTL
                            ? 'هذا تقدير مبدئي فقط. السعر الفعلي يُؤكد بعد الفحص في مختبرنا.'
                            : 'Preliminary estimate only. Final price confirmed after our lab evaluation.'}
                        </p>
                      </div>
                      <div className="grid grid-cols-2 gap-3 mb-4">
                        <a href="tel:+96896312346" className="flex items-center justify-center gap-2 p-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold transition-colors">
                          <Phone className="w-4 h-4" /> {isRTL ? 'اتصل الآن' : 'Call Now'}
                        </a>
                        <a href="https://api.whatsapp.com/send?phone=96896312347" target="_blank" rel="noopener noreferrer"
                          className="flex items-center justify-center gap-2 p-4 bg-green-600 hover:bg-green-700 text-white rounded-xl font-semibold transition-colors">
                          <MessageCircle className="w-4 h-4" /> WhatsApp
                        </a>
                      </div>
                      <div className="text-center">
                        <button onClick={() => { setStep(0); setDevice(null); setSymptoms([]); setAttempted(null); setUrgency(null); setResult(null); setDiagnosis(null); }}
                          className="text-gray-400 hover:text-gray-700 text-sm transition-colors">
                          {isRTL ? 'إعادة الحساب' : 'Start over'}
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Bottom CTA ── */}
      <section className="container mx-auto px-4 max-w-4xl py-16">
        <motion.div
          className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-12 text-center"
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        >
          <Shield className="w-10 h-10 text-white/40 mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-white mb-3">
            {isRTL ? 'لا بيانات — لا رسوم' : 'No Data — No Fee'}
          </h2>
          <p className="text-blue-100 whitespace-nowrap mx-auto mb-8">
            {isRTL
              ? 'إذا لم نتمكن من استعادة بياناتك، لن تدفع شيئاً سوى رسوم التقييم.'
              : "If we can't recover your data, you pay nothing beyond the evaluation fee."}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to={createPageUrl('Contact')}
              className="px-8 py-3 rounded-xl bg-white text-blue-700 font-bold hover:bg-blue-50 transition-colors shadow-lg"
            >
              {isRTL ? 'ابدأ الآن' : 'Get Started'}
            </Link>
            <a
              href="https://api.whatsapp.com/send?phone=96896312347"
              target="_blank" rel="noopener noreferrer"
              className="px-8 py-3 rounded-xl bg-white/15 hover:bg-white/25 text-white font-semibold border border-white/30 transition-colors"
            >
              {isRTL ? 'واتساب' : 'WhatsApp Us'}
            </a>
          </div>
        </motion.div>
      </section>
    </div>
  );
}