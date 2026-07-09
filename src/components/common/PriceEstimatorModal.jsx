import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
  HardDrive, Cpu, Database, Smartphone, Server,
  ChevronRight, ChevronLeft, AlertTriangle, CheckCircle, Calculator,
  Info, Phone, MessageCircle, X, Laptop, MemoryStick
} from 'lucide-react';
import { useLanguage } from './LanguageContext';
import { base44 } from '@/api/base44Client';
import { createPortal } from 'react-dom';

const devices = [
  { id: 'hdd', label: 'Hard Drive (HDD)', labelAr: 'قرص صلب (HDD)', icon: HardDrive, color: 'blue' },
  { id: 'ssd', label: 'Solid State Drive (SSD)', labelAr: 'محرك SSD', icon: Cpu, color: 'purple' },
  { id: 'raid', label: 'RAID / Server / NAS', labelAr: 'RAID / خادم / NAS', icon: Server, color: 'red' },
  { id: 'mobile', label: 'Mobile Phone', labelAr: 'هاتف محمول', icon: Smartphone, color: 'green' },
  { id: 'memory-card', label: 'Memory Card / USB', labelAr: 'بطاقة ذاكرة / USB', icon: MemoryStick, color: 'orange' },
  { id: 'laptop', label: 'Laptop / Desktop', labelAr: 'لابتوب / كمبيوتر', icon: Laptop, color: 'indigo' },
];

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
    { id: 'water-damaged', label: 'Water damaged', type: 'physical' },
    { id: 'broken-device', label: 'Broken device', type: 'physical' },
    { id: 'password-forgot', label: 'Password forgotten', type: 'logical' },
    { id: 'reset-device', label: 'Reset Device', type: 'logical' },
    { id: 'no-power', label: 'No power', type: 'physical' },
    { id: 'display-not-working', label: 'Display not working', type: 'physical' },
    { id: 'short-circuit', label: 'Short Circuit', type: 'physical' },
  ],
  'memory-card': [
    { id: 'not-detected', label: 'Drive not detected', type: 'physical' },
    { id: 'deleted-formatted', label: 'Deleted / Formatted', type: 'logical' },
    { id: 'corrupted-files', label: 'Corrupted Files', type: 'logical' },
    { id: 'asking-format', label: 'Asking for format?', type: 'logical' },
    { id: 'water-damaged', label: 'Water damaged', type: 'physical' },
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
    { id: 'broken-device', label: 'Broken device', type: 'physical' },
    { id: 'os-not-booting', label: 'OS not booting', type: 'logical' },
    { id: 'blue-screen', label: 'Blue screen error', type: 'logical' },
    { id: 'no-bootable', label: 'No bootable device', type: 'logical' },
    { id: 'motherboard', label: 'Motherboard problem', type: 'physical' },
    { id: 'short-circuit', label: 'Short Circuit', type: 'physical' },
    { id: 'bad-sectors', label: 'Bad sectors', type: 'logical' },
  ],
};

const baseRanges = {
  logical: { min: 30, max: 90 },
  physical: { min: 100, max: 400 },
  special: null,
};

const STEPS = 4;

export default function PriceEstimatorModal({ open, onClose }) {
  const { isRTL } = useLanguage();
  const [step, setStep] = useState(0);
  const [device, setDevice] = useState(null);
  const [symptoms, setSymptoms] = useState([]);
  const [attempted, setAttempted] = useState(null);
  const [urgency, setUrgency] = useState(null);
  const [result, setResult] = useState(null);
  const [diagnosis, setDiagnosis] = useState(null);
  const [isLoadingAI, setIsLoadingAI] = useState(false);

  const reset = () => {
    setStep(0); setDevice(null); setSymptoms([]);
    setAttempted(null); setUrgency(null); setResult(null);
    setDiagnosis(null); setIsLoadingAI(false);
    onClose();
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
    const deviceSymptoms = symptomsByDevice[device] || [];
    const selectedObjs = deviceSymptoms.filter(s => symptoms.includes(s.id));
    const hasSpecial = selectedObjs.some(s => s.type === 'special');
    const hasPhysical = selectedObjs.some(s => s.type === 'physical');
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
    } catch { /* diagnosis optional */ }
    setIsLoadingAI(false);
  };

  return typeof document === 'undefined' ? null : createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
        >
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={reset} />
          <motion.div
            className="relative z-10 w-full max-w-2xl max-h-[92vh] sm:max-h-[90vh] flex flex-col overflow-hidden bg-gray-50 rounded-t-3xl sm:rounded-3xl shadow-2xl"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          >
            {/* Header - always visible */}
            <div className="flex-shrink-0 flex items-center justify-between px-5 sm:px-8 pt-5 sm:pt-7 pb-3 bg-gray-50 border-b border-gray-100">
              <div>
                <h3 className="text-xl font-bold text-gray-900">
                  {isRTL ? 'تقدير التكلفة' : 'Price Estimator'}
                </h3>
                <p className="text-gray-500 text-sm">
                  {result
                    ? (isRTL ? 'نتيجة التقدير' : 'Estimate Result')
                    : (isRTL ? `الخطوة ${step + 1} من ${STEPS}` : `Step ${step + 1} of ${STEPS}`)}
                </p>
              </div>
              <button onClick={reset} aria-label="Close" className="w-10 h-10 rounded-xl bg-gray-200 hover:bg-gray-300 flex items-center justify-center transition-colors flex-shrink-0">
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            <div className="overflow-y-auto flex-1 px-5 sm:px-8 pb-5 sm:pb-8 pt-5 overscroll-contain">
              {!result && (
                <div className="mb-5">
                  <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                    <motion.div className="h-full bg-blue-600" animate={{ width: `${((step + 1) / STEPS) * 100}%` }} transition={{ duration: 0.3 }} />
                  </div>
                  <p className="text-xs text-gray-400 mt-1">{Math.round(((step + 1) / STEPS) * 100)}% {isRTL ? 'مكتمل' : 'complete'}</p>
                </div>
              )}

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
                                  <input type="checkbox" checked={checked} onChange={() => toggleSymptom(s.id)} className="w-4 h-4 rounded text-blue-600 flex-shrink-0 cursor-pointer" />
                                  <span className={`text-sm leading-tight select-none ${checked ? 'text-blue-700 font-medium' : 'text-gray-700 group-hover:text-gray-900'}`}>{s.label}</span>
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
                  </motion.div>
                ) : (
                  <motion.div key="result" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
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

                    {isLoadingAI && !diagnosis && (
                      <div className="flex items-center justify-center gap-2 py-4 text-gray-500 text-sm mb-4">
                        <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
                        {isRTL ? 'جاري تحليل الحالة...' : 'Analyzing your case...'}
                      </div>
                    )}

                    {diagnosis && (
                      <Card className="p-5 mb-4">
                        <div className="flex items-center gap-2 mb-3">
                          <AlertTriangle className={`w-5 h-5 flex-shrink-0 ${diagnosis.severity === 'critical' || diagnosis.severity === 'high' ? 'text-red-500' : 'text-yellow-500'}`} />
                          <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${{ low: 'text-green-600 bg-green-100', medium: 'text-yellow-600 bg-yellow-100', high: 'text-orange-600 bg-orange-100', critical: 'text-red-600 bg-red-100' }[diagnosis.severity] || 'text-yellow-600 bg-yellow-100'}`}>
                            {diagnosis.severity?.toUpperCase()} SEVERITY
                          </span>
                        </div>
                        <h4 className="font-semibold text-gray-900 text-sm mb-1">{diagnosis.recommended_action}</h4>
                        <p className="text-gray-500 text-xs mb-4">{diagnosis.explanation}</p>
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <p className="text-xs font-semibold text-green-700 mb-2 flex items-center gap-1"><CheckCircle className="w-3.5 h-3.5" /> {isRTL ? 'افعل' : 'Do'}</p>
                            <ul className="space-y-1.5">
                              {diagnosis.dos?.map((item, i) => (
                                <li key={i} className="flex items-start gap-1.5 text-xs text-gray-700">
                                  <span className="w-4 h-4 bg-green-100 rounded-full flex items-center justify-center text-green-700 flex-shrink-0 mt-0.5">✓</span>{item}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <p className="text-xs font-semibold text-red-700 mb-2 flex items-center gap-1"><AlertTriangle className="w-3.5 h-3.5" /> {isRTL ? 'لا تفعل' : "Don't"}</p>
                            <ul className="space-y-1.5">
                              {diagnosis.donts?.map((item, i) => (
                                <li key={i} className="flex items-start gap-1.5 text-xs text-gray-700">
                                  <span className="w-4 h-4 bg-red-100 rounded-full flex items-center justify-center text-red-700 flex-shrink-0 mt-0.5">✗</span>{item}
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
                        {isRTL ? 'هذا تقدير مبدئي فقط. السعر الفعلي يُؤكد بعد الفحص في مختبرنا.' : 'Preliminary estimate only. Final price confirmed after our lab evaluation.'}
                      </p>
                    </div>
                    <div className="grid grid-cols-2 gap-3 mb-4">
                      <a href="tel:+96896312346" className="flex items-center justify-center gap-2 p-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold transition-colors">
                        <Phone className="w-4 h-4" /> {isRTL ? 'اتصل الآن' : 'Call Now'}
                      </a>
                      <a href="https://api.whatsapp.com/send?phone=96896312346" target="_blank" rel="noopener noreferrer"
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

            {/* Footer nav - always visible during steps */}
            {!result && (
              <div className="flex-shrink-0 flex justify-between px-5 sm:px-8 pb-5 sm:pb-6 pt-3 bg-gray-50 border-t border-gray-100">
                <Button onClick={() => setStep(step - 1)} variant="outline" disabled={step === 0}>
                  <ChevronLeft className="w-4 h-4 mr-1" />{isRTL ? 'السابق' : 'Back'}
                </Button>
                <Button onClick={handleNext} disabled={!canProceed() || isLoadingAI}>
                  {isLoadingAI ? (isRTL ? 'جاري الحساب...' : 'Calculating...') :
                    step === STEPS - 1
                      ? <>{isRTL ? 'احسب التقدير' : 'Calculate'} <Calculator className="w-4 h-4 ml-1" /></>
                      : <>{isRTL ? 'التالي' : 'Next'} <ChevronRight className="w-4 h-4 ml-1" /></>}
                </Button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}