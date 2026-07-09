import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronRight, ChevronLeft, CheckCircle, HelpCircle,
  AlertTriangle, Smartphone, HardDrive, Server, Cpu,
  Zap, Phone, Mail, ArrowRight, X, Laptop, MemoryStick
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useLanguage } from './LanguageContext';
import { base44 } from '@/api/base44Client';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { createPortal } from 'react-dom';

const deviceTypes = [
  { id: 'hdd', label: 'Hard Drive (HDD)', labelAr: 'قرص صلب (HDD)', icon: HardDrive, color: 'blue' },
  { id: 'ssd', label: 'Solid State Drive (SSD)', labelAr: 'محرك SSD', icon: Cpu, color: 'purple' },
  { id: 'raid', label: 'RAID / Server / NAS', labelAr: 'RAID / خادم / NAS', icon: Server, color: 'red' },
  { id: 'mobile', label: 'Mobile Phone', labelAr: 'هاتف محمول', icon: Smartphone, color: 'green' },
  { id: 'memory-card', label: 'Memory Card / USB', labelAr: 'بطاقة ذاكرة / USB', icon: MemoryStick, color: 'orange' },
  { id: 'laptop', label: 'Laptop / Desktop', labelAr: 'لابتوب / كمبيوتر', icon: Laptop, color: 'indigo' },
];

// Device-specific symptom mapping
const allSymptoms = {
  hdd: [
    { id: 'not-detected', label: 'Drive not detected' },
    { id: 'clicking-noise', label: 'Clicking or beeping noise' },
    { id: 'deleted-formatted', label: 'Deleted / Formatted' },
    { id: 'corrupted-files', label: 'Corrupted Files' },
    { id: 'virus', label: 'Virus affected' },
    { id: 'encrypted', label: 'Encrypted Files' },
    { id: 'water-damaged', label: 'Water damaged' },
    { id: 'fire-damaged', label: 'Fire damaged' },
    { id: 'broken-device', label: 'Broken device' },
    { id: 'crashed-drive', label: 'Crashed drive' },
    { id: 'unallocated', label: 'Unallocated' },
    { id: 'asking-format', label: 'Asking for format?' },
    { id: 'overwritten', label: 'Overwritten' },
    { id: 'file-missing', label: 'File missing' },
    { id: 'file-disappeared', label: 'File disappeared' },
    { id: 'no-power', label: 'No power' },
    { id: 'short-circuit', label: 'Short Circuit' },
    { id: 'bad-sectors', label: 'Bad sectors' },
    { id: 'freezing', label: 'Freezing' },
    { id: 'slow-response', label: 'Slow response' },
    { id: 'no-bootable', label: 'No bootable device' },
    { id: 'blue-screen', label: 'Blue screen error' },
  ],
  ssd: [
    { id: 'not-detected', label: 'Drive not detected' },
    { id: 'deleted-formatted', label: 'Deleted / Formatted' },
    { id: 'corrupted-files', label: 'Corrupted Files' },
    { id: 'virus', label: 'Virus affected' },
    { id: 'encrypted', label: 'Encrypted Files' },
    { id: 'water-damaged', label: 'Water damaged' },
    { id: 'fire-damaged', label: 'Fire damaged' },
    { id: 'broken-device', label: 'Broken device' },
    { id: 'crashed-drive', label: 'Crashed drive' },
    { id: 'unallocated', label: 'Unallocated' },
    { id: 'asking-format', label: 'Asking for format?' },
    { id: 'overwritten', label: 'Overwritten' },
    { id: 'file-missing', label: 'File missing' },
    { id: 'no-power', label: 'No power' },
    { id: 'short-circuit', label: 'Short Circuit' },
    { id: 'no-bootable', label: 'No bootable device' },
    { id: 'blue-screen', label: 'Blue screen error' },
  ],
  raid: [
    { id: 'not-detected', label: 'Drive not detected' },
    { id: 'raid-rebuild', label: 'RAID rebuilds' },
    { id: 'server-crash', label: 'Server crash' },
    { id: 'server-not-working', label: 'Server not working' },
    { id: 'server-not-booting', label: 'Server not booting' },
    { id: 'os-corruption', label: 'OS corruption' },
    { id: 'os-not-booting', label: 'OS not booting' },
    { id: 'corrupted-files', label: 'Corrupted Files' },
    { id: 'encrypted', label: 'Encrypted Files' },
    { id: 'virus', label: 'Virus affected' },
    { id: 'deleted-formatted', label: 'Deleted / Formatted' },
    { id: 'water-damaged', label: 'Water damaged' },
    { id: 'fire-damaged', label: 'Fire damaged' },
    { id: 'no-power', label: 'No power' },
    { id: 'short-circuit', label: 'Short Circuit' },
    { id: 'unallocated', label: 'Unallocated' },
    { id: 'bad-sectors', label: 'Bad sectors' },
    { id: 'overwritten', label: 'Overwritten' },
  ],
  mobile: [
    { id: 'not-detected', label: 'Device not detected' },
    { id: 'deleted-formatted', label: 'Deleted / Formatted' },
    { id: 'corrupted-files', label: 'Corrupted Files' },
    { id: 'virus', label: 'Virus affected' },
    { id: 'encrypted', label: 'Encrypted Files' },
    { id: 'water-damaged', label: 'Water damaged' },
    { id: 'fire-damaged', label: 'Fire damaged' },
    { id: 'broken-device', label: 'Broken device' },
    { id: 'password-forgot', label: 'Password forgotten' },
    { id: 'password-locked', label: 'Password locked' },
    { id: 'reset-device', label: 'Reset Device' },
    { id: 'no-power', label: 'No power' },
    { id: 'logo-stuck', label: 'Logo stuck' },
    { id: 'display-not-working', label: 'Display not working' },
    { id: 'storage-full', label: 'Storage Memory Full issue' },
    { id: 'freezing', label: 'Freezing' },
    { id: 'short-circuit', label: 'Short Circuit' },
    { id: 'initialized', label: 'Initialized' },
    { id: 'motherboard', label: 'Motherboard problem' },
    { id: 'file-disappeared', label: 'File disappeared' },
  ],
  'memory-card': [
    { id: 'not-detected', label: 'Drive not detected' },
    { id: 'deleted-formatted', label: 'Deleted / Formatted' },
    { id: 'corrupted-files', label: 'Corrupted Files' },
    { id: 'asking-format', label: 'Asking for format?' },
    { id: 'water-damaged', label: 'Water damaged' },
    { id: 'fire-damaged', label: 'Fire damaged' },
    { id: 'broken-device', label: 'Broken device' },
    { id: 'no-power', label: 'No power' },
    { id: 'short-circuit', label: 'Short Circuit' },
    { id: 'virus', label: 'Virus affected' },
    { id: 'overwritten', label: 'Overwritten' },
    { id: 'file-missing', label: 'File missing' },
    { id: 'unallocated', label: 'Unallocated' },
  ],
  laptop: [
    { id: 'not-detected', label: 'Drive not detected' },
    { id: 'deleted-formatted', label: 'Deleted / Formatted' },
    { id: 'corrupted-files', label: 'Corrupted Files' },
    { id: 'virus', label: 'Virus affected' },
    { id: 'encrypted', label: 'Encrypted Files' },
    { id: 'water-damaged', label: 'Water damaged' },
    { id: 'fire-damaged', label: 'Fire damaged' },
    { id: 'broken-device', label: 'Broken device' },
    { id: 'os-corruption', label: 'OS corruption' },
    { id: 'os-not-booting', label: 'OS not booting' },
    { id: 'password-forgot', label: 'Password forgotten' },
    { id: 'password-locked', label: 'Password locked' },
    { id: 'no-power', label: 'No power' },
    { id: 'display-not-working', label: 'Display not working' },
    { id: 'logo-stuck', label: 'Logo stuck' },
    { id: 'freezing', label: 'Freezing' },
    { id: 'slow-response', label: 'Slow response' },
    { id: 'blue-screen', label: 'Blue screen error' },
    { id: 'no-bootable', label: 'No bootable device' },
    { id: 'motherboard', label: 'Motherboard problem' },
    { id: 'short-circuit', label: 'Short Circuit' },
    { id: 'storage-full', label: 'Storage Memory Full issue' },
    { id: 'bad-sectors', label: 'Bad sectors' },
  ],
};

const dataImportance = [
  { id: 'critical', label: 'Critical — Business / Legal data', labelAr: 'حرج — بيانات عمل / قانونية' },
  { id: 'important', label: 'Important — Personal memories', labelAr: 'مهم — ذكريات شخصية' },
  { id: 'moderate', label: 'Moderate — Can replace some', labelAr: 'متوسط — يمكن استبدال بعضها' },
];

const STEPS = 4;

export default function DiagnosticWizardModal({ open, onClose }) {
  const { isRTL } = useLanguage();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({ deviceType: null, symptoms: [], dataImportance: null, attempts: null });
  const [aiExplanation, setAiExplanation] = useState('');
  const [isLoadingAI, setIsLoadingAI] = useState(false);
  const [recommendation, setRecommendation] = useState(null);
  const [showResult, setShowResult] = useState(false);

  const reset = () => {
    setStep(0);
    setAnswers({ deviceType: null, symptoms: [], dataImportance: null, attempts: null });
    setAiExplanation('');
    setRecommendation(null);
    setShowResult(false);
    onClose();
  };

  const currentSymptoms = answers.deviceType ? (allSymptoms[answers.deviceType] || []) : [];

  const explainTerm = async (term) => {
    setIsLoadingAI(true);
    try {
      const explanation = await base44.integrations.Core.InvokeLLM({
        prompt: `Explain the following data recovery term in simple, non-technical language (2-3 sentences max): "${term}". Make it easy for a regular person to understand.`,
      });
      setAiExplanation(explanation);
    } catch {
      setAiExplanation('Unable to load explanation. Please try again.');
    }
    setIsLoadingAI(false);
  };

  const generateRecommendation = async () => {
    setIsLoadingAI(true);
    try {
      const analysis = await base44.integrations.Core.InvokeLLM({
        prompt: `Based on this data loss situation, provide expert recommendations:
Device Type: ${answers.deviceType}
Symptoms: ${answers.symptoms.join(', ')}
Data Importance: ${answers.dataImportance}
Recovery Attempts: ${answers.attempts}

Provide:
1. severity: "low" | "medium" | "high" | "critical"
2. recommended_action: Brief action to take
3. explanation: 2-3 sentences explaining the situation
4. dos: Array of 3 things they SHOULD do
5. donts: Array of 3 things they SHOULD NOT do
6. urgency: "immediate" | "soon" | "moderate"
7. relevant_service: "HDD Recovery" | "SSD Recovery" | "RAID Recovery" | "Mobile Recovery" | "Data Recovery"`,
        response_json_schema: {
          type: 'object',
          properties: {
            severity: { type: 'string' },
            recommended_action: { type: 'string' },
            explanation: { type: 'string' },
            dos: { type: 'array', items: { type: 'string' } },
            donts: { type: 'array', items: { type: 'string' } },
            urgency: { type: 'string' },
            relevant_service: { type: 'string' },
          },
        },
      });
      setRecommendation(analysis);
      setShowResult(true);
    } catch {
      alert('Unable to generate recommendation. Please contact us directly.');
    }
    setIsLoadingAI(false);
  };

  const canProceed = () => {
    if (step === 0) return !!answers.deviceType;
    if (step === 1) return answers.symptoms.length > 0;
    if (step === 2) return !!answers.dataImportance;
    if (step === 3) return !!answers.attempts;
    return false;
  };

  const handleNext = () => {
    if (step < STEPS - 1) { setStep(step + 1); return; }
    generateRecommendation();
  };

  const toggleSymptom = (id) => {
    setAnswers(prev => ({
      ...prev,
      symptoms: prev.symptoms.includes(id)
        ? prev.symptoms.filter(s => s !== id)
        : [...prev.symptoms, id],
    }));
  };

  const getSeverityColor = (severity) => ({
    low: 'text-green-600 bg-green-100',
    medium: 'text-yellow-600 bg-yellow-100',
    high: 'text-orange-600 bg-orange-100',
    critical: 'text-red-600 bg-red-100',
  }[severity] || 'text-yellow-600 bg-yellow-100');

  return typeof document === 'undefined' ? null : createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={reset} />

          {/* Panel */}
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
                  {isRTL ? 'معالج التشخيص' : 'Diagnostic Wizard'}
                </h3>
                <p className="text-gray-500 text-sm">
                  {showResult
                    ? (isRTL ? 'نتائج التشخيص' : 'Diagnosis Results')
                    : (isRTL ? `الخطوة ${step + 1} من ${STEPS}` : `Step ${step + 1} of ${STEPS}`)}
                </p>
              </div>
              <button
                onClick={reset}
                aria-label="Close"
                className="w-10 h-10 rounded-xl bg-gray-200 hover:bg-gray-300 flex items-center justify-center transition-colors flex-shrink-0"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            <div className="overflow-y-auto flex-1 px-5 sm:px-8 pb-5 sm:pb-8 pt-5 overscroll-contain">
              {!showResult && (
                <div className="mb-5">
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
              )}

              <AnimatePresence mode="wait">
                {!showResult ? (
                  <motion.div key={`step-${step}`} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.25 }}>
                    <Card className="p-6 mb-5">

                      {/* Step 0: Device Type */}
                      {step === 0 && (
                        <div>
                          <h2 className="text-lg font-bold text-gray-900 mb-4">
                            {isRTL ? 'ما نوع الجهاز؟' : 'What type of device needs recovery?'}
                          </h2>
                          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                            {deviceTypes.map((device) => (
                              <button
                                key={device.id}
                                onClick={() => {
                                  setAnswers({ ...answers, deviceType: device.id, symptoms: [] });
                                  setAiExplanation('');
                                }}
                                className={`flex items-center gap-2 px-3 py-3 rounded-xl border-2 transition-all text-left ${answers.deviceType === device.id ? 'border-blue-600 bg-blue-50' : 'border-gray-200 hover:border-gray-300 bg-white'}`}
                              >
                                <device.icon className={`w-5 h-5 flex-shrink-0 text-${device.color}-600`} />
                                <span className="font-medium text-gray-900 text-sm leading-tight">{isRTL ? device.labelAr : device.label}</span>
                              </button>
                            ))}
                          </div>

                          {/* AI Explanation Panel */}
                          {aiExplanation && (
                            <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                              <div className="flex items-start gap-2">
                                <HelpCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                                <div>
                                  <p className="text-xs font-medium text-blue-900 mb-1">AI Explanation</p>
                                  <p className="text-xs text-blue-800">{aiExplanation}</p>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Step 1: Symptoms — compact checkbox grid, no scroll */}
                      {step === 1 && (
                        <div>
                          <h2 className="text-lg font-bold text-gray-900 mb-1">
                            {isRTL ? 'ما الأعراض التي تواجهها؟' : 'What symptoms are you experiencing?'}
                          </h2>
                          <p className="text-gray-500 text-xs mb-3">{isRTL ? 'اختر كل ما ينطبق' : 'Select all that apply'}</p>
                          <div className="grid grid-cols-2 gap-x-4 gap-y-1.5">
                            {currentSymptoms.map((symptom) => {
                              const checked = answers.symptoms.includes(symptom.id);
                              return (
                                <label
                                  key={symptom.id}
                                  className="flex items-center gap-2 cursor-pointer group"
                                >
                                  <input
                                    type="checkbox"
                                    checked={checked}
                                    onChange={() => toggleSymptom(symptom.id)}
                                    className="w-4 h-4 rounded text-blue-600 flex-shrink-0 cursor-pointer"
                                  />
                                  <span className={`text-sm leading-tight select-none ${checked ? 'text-blue-700 font-medium' : 'text-gray-700 group-hover:text-gray-900'}`}>
                                    {symptom.label}
                                  </span>
                                </label>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* Step 2: Data Importance */}
                      {step === 2 && (
                        <div>
                          <h2 className="text-lg font-bold text-gray-900 mb-4">
                            {isRTL ? 'ما مدى أهمية بياناتك؟' : 'How important is your data?'}
                          </h2>
                          <div className="space-y-3">
                            {dataImportance.map((option) => (
                              <button
                                key={option.id}
                                onClick={() => setAnswers({ ...answers, dataImportance: option.id })}
                                className={`w-full p-4 rounded-xl border-2 transition-all text-left ${answers.dataImportance === option.id ? 'border-blue-600 bg-blue-50' : 'border-gray-200 hover:border-gray-300 bg-white'}`}
                              >
                                <h3 className="font-semibold text-gray-900 text-sm">{isRTL ? option.labelAr : option.label}</h3>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Step 3: Attempts */}
                      {step === 3 && (
                        <div>
                          <h2 className="text-lg font-bold text-gray-900 mb-4">
                            {isRTL ? 'هل جربت أي عملية استعادة بنفسك؟' : 'Have you attempted any recovery yourself?'}
                          </h2>
                          <div className="space-y-3">
                            {[
                              { id: 'no', label: "No, I haven't tried anything", labelAr: 'لا، لم أجرب شيئاً', sub: 'Best for maximum recovery chances', subAr: 'أفضل لفرص الاسترداد الأمثل' },
                              { id: 'software', label: 'Yes, I tried recovery software', labelAr: 'نعم، جربت برنامج استعادة', sub: 'May have affected data', subAr: 'قد يؤثر على البيانات' },
                              { id: 'professional', label: 'Yes, another company looked at it', labelAr: 'نعم، فحصته شركة أخرى', sub: "We'll assess the situation", subAr: 'سنقيّم الوضع' },
                            ].map((opt) => (
                              <button
                                key={opt.id}
                                onClick={() => setAnswers({ ...answers, attempts: opt.id })}
                                className={`w-full p-4 rounded-xl border-2 transition-all text-left ${answers.attempts === opt.id ? 'border-blue-600 bg-blue-50' : 'border-gray-200 hover:border-gray-300 bg-white'}`}
                              >
                                <h3 className="font-semibold text-gray-900 text-sm">{isRTL ? opt.labelAr : opt.label}</h3>
                                <p className="text-gray-500 text-xs mt-0.5">{isRTL ? opt.subAr : opt.sub}</p>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                    </Card>
                  </motion.div>
                ) : (
                  <motion.div key="result" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
                    {/* Severity */}
                    <Card className="p-5 mb-4">
                      <div className="flex items-start gap-3">
                        <AlertTriangle className={`w-6 h-6 flex-shrink-0 ${recommendation.severity === 'critical' || recommendation.severity === 'high' ? 'text-red-500' : 'text-yellow-500'}`} />
                        <div>
                          <div className="flex items-center gap-2 mb-1.5">
                            <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${getSeverityColor(recommendation.severity)}`}>
                              {recommendation.severity?.toUpperCase()} {isRTL ? 'خطورة' : 'SEVERITY'}
                            </span>
                            {recommendation.urgency === 'immediate' && (
                              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-red-100 text-red-700">
                                {isRTL ? 'عاجل' : 'URGENT'}
                              </span>
                            )}
                          </div>
                          <h3 className="font-semibold text-gray-900 mb-1">{recommendation.recommended_action}</h3>
                          <p className="text-gray-600 text-sm">{recommendation.explanation}</p>
                        </div>
                      </div>
                    </Card>

                    {/* Do's & Don'ts */}
                    <div className="grid sm:grid-cols-2 gap-3 mb-4">
                      <Card className="p-4">
                        <h4 className="text-sm font-semibold text-green-700 mb-3 flex items-center gap-1.5">
                          <CheckCircle className="w-4 h-4" /> {isRTL ? 'افعل' : 'Do'}
                        </h4>
                        <ul className="space-y-2">
                          {recommendation.dos?.map((item, i) => (
                            <li key={i} className="flex items-start gap-2 text-xs text-gray-700">
                              <span className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center text-green-700 text-xs flex-shrink-0 mt-0.5">✓</span>
                              {item}
                            </li>
                          ))}
                        </ul>
                      </Card>
                      <Card className="p-4">
                        <h4 className="text-sm font-semibold text-red-700 mb-3 flex items-center gap-1.5">
                          <AlertTriangle className="w-4 h-4" /> {isRTL ? 'لا تفعل' : "Don't"}
                        </h4>
                        <ul className="space-y-2">
                          {recommendation.donts?.map((item, i) => (
                            <li key={i} className="flex items-start gap-2 text-xs text-gray-700">
                              <span className="w-5 h-5 bg-red-100 rounded-full flex items-center justify-center text-red-700 text-xs flex-shrink-0 mt-0.5">✗</span>
                              {item}
                            </li>
                          ))}
                        </ul>
                      </Card>
                    </div>

                    {/* Contact */}
                    <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-5 text-center mb-4">
                      <h4 className="text-white font-bold mb-1">{isRTL ? 'جاهز لاستعادة بياناتك؟' : 'Ready to Recover Your Data?'}</h4>
                      <p className="text-blue-100 text-xs mb-4">
                        {isRTL ? `نوصي بخدمة ${recommendation.relevant_service} — تواصل معنا للتقييم السريع` : `We recommend our ${recommendation.relevant_service} service — contact us for a quick evaluation.`}
                      </p>
                      <div className="grid grid-cols-3 gap-2">
                        <a href="tel:+96896312346" className="flex flex-col items-center gap-1.5 p-3 bg-white/10 hover:bg-white/20 rounded-xl transition-colors border border-white/20">
                          <Phone className="w-4 h-4 text-white" />
                          <span className="text-white text-xs font-medium">{isRTL ? 'اتصل' : 'Call'}</span>
                        </a>
                        <a href="https://api.whatsapp.com/send?phone=96896312346" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-1.5 p-3 bg-white/10 hover:bg-white/20 rounded-xl transition-colors border border-white/20">
                          <Mail className="w-4 h-4 text-white" />
                          <span className="text-white text-xs font-medium">WhatsApp</span>
                        </a>
                        <Link to={createPageUrl('Contact')} onClick={reset} className="flex flex-col items-center gap-1.5 p-3 bg-white/10 hover:bg-white/20 rounded-xl transition-colors border border-white/20">
                          <ArrowRight className="w-4 h-4 text-white" />
                          <span className="text-white text-xs font-medium">{isRTL ? 'نموذج' : 'Form'}</span>
                        </Link>
                      </div>
                    </div>

                    <div className="text-center">
                      <button
                        onClick={() => { setStep(0); setAnswers({ deviceType: null, symptoms: [], dataImportance: null, attempts: null }); setRecommendation(null); setShowResult(false); setAiExplanation(''); }}
                        className="text-gray-400 hover:text-gray-700 text-sm transition-colors"
                      >
                        {isRTL ? 'بدء تشخيص جديد' : 'Start New Diagnosis'}
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Footer nav - always visible during steps */}
            {!showResult && (
              <div className="flex-shrink-0 flex justify-between px-5 sm:px-8 pb-5 sm:pb-6 pt-3 bg-gray-50 border-t border-gray-100">
                <Button onClick={() => setStep(step - 1)} variant="outline" disabled={step === 0}>
                  <ChevronLeft className="w-4 h-4 mr-1" />
                  {isRTL ? 'السابق' : 'Back'}
                </Button>
                <Button onClick={handleNext} disabled={!canProceed() || isLoadingAI}>
                  {isLoadingAI ? (isRTL ? 'جاري التحليل...' : 'Analyzing...') :
                    step === STEPS - 1
                      ? <>{isRTL ? 'احصل على التوصيات' : 'Get Recommendations'} <CheckCircle className="w-4 h-4 ml-1" /></>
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