import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronRight, ChevronLeft, CheckCircle, HelpCircle, 
  AlertTriangle, Smartphone, HardDrive, Server, Cpu,
  Zap, Clock, Shield, ArrowRight, Phone, Mail
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useLanguage } from '../components/common/LanguageContext';
import { base44 } from '@/api/base44Client';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';

const deviceTypes = [
  { id: 'hdd', label: 'Hard Drive (HDD)', icon: HardDrive, color: 'blue' },
  { id: 'ssd', label: 'Solid State Drive (SSD)', icon: Cpu, color: 'purple' },
  { id: 'raid', label: 'RAID/Server', icon: Server, color: 'red' },
  { id: 'mobile', label: 'Mobile Phone', icon: Smartphone, color: 'green' },
  { id: 'memory-card', label: 'Memory Card/USB', icon: Zap, color: 'orange' },
];

const symptoms = [
  { id: 'not-detected', label: 'Device not detected/recognized' },
  { id: 'clicking-noise', label: 'Clicking or beeping noises' },
  { id: 'slow-performance', label: 'Very slow or freezing' },
  { id: 'files-missing', label: 'Files disappeared or corrupted' },
  { id: 'formatted', label: 'Accidentally formatted/deleted' },
  { id: 'physical-damage', label: 'Physical damage (dropped, water)' },
  { id: 'ransomware', label: 'Ransomware/encryption attack' },
  { id: 'bad-sectors', label: 'Bad sectors/read errors' },
];

const dataImportance = [
  { id: 'critical', label: 'Critical - Business/Legal data', color: 'red' },
  { id: 'important', label: 'Important - Personal memories', color: 'orange' },
  { id: 'moderate', label: 'Moderate - Can replace some', color: 'yellow' },
];

export default function DiagnosticWizard() {
  const { isRTL } = useLanguage();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({
    deviceType: null,
    symptoms: [],
    dataImportance: null,
    attempts: null,
  });
  const [aiExplanation, setAiExplanation] = useState('');
  const [isLoadingAI, setIsLoadingAI] = useState(false);
  const [recommendation, setRecommendation] = useState(null);
  const [showCompletion, setShowCompletion] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [step]);

  const explainTerm = async (term) => {
    setIsLoadingAI(true);
    try {
      const explanation = await base44.integrations.Core.InvokeLLM({
        prompt: `Explain the following data recovery term in simple, non-technical language (2-3 sentences max): "${term}". 
        Make it easy for a regular person to understand.`,
      });
      setAiExplanation(explanation);
    } catch (error) {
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
2. recommended_action: Brief action to take (e.g., "Stop using device immediately", "Professional recovery needed")
3. explanation: 2-3 sentences explaining the situation
4. dos: Array of 3 things they SHOULD do
5. donts: Array of 3 things they SHOULD NOT do
6. urgency: "immediate" | "soon" | "moderate"
7. relevant_service: "HDD Recovery" | "SSD Recovery" | "RAID Recovery" | "Mobile Recovery" | "Data Recovery"`,
        response_json_schema: {
          type: "object",
          properties: {
            severity: { type: "string" },
            recommended_action: { type: "string" },
            explanation: { type: "string" },
            dos: { type: "array", items: { type: "string" } },
            donts: { type: "array", items: { type: "string" } },
            urgency: { type: "string" },
            relevant_service: { type: "string" }
          }
        }
      });
      setRecommendation(analysis);
      setShowCompletion(true);
    } catch (error) {
      alert('Unable to generate recommendation. Please contact us directly.');
    }
    setIsLoadingAI(false);
  };

  const handleNext = () => {
    if (step === 3) {
      generateRecommendation();
    } else {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    if (step > 0) setStep(step - 1);
  };

  const canProceed = () => {
    switch (step) {
      case 0: return answers.deviceType !== null;
      case 1: return answers.symptoms.length > 0;
      case 2: return answers.dataImportance !== null;
      case 3: return answers.attempts !== null;
      default: return false;
    }
  };

  const getSeverityColor = (severity) => {
    const colors = {
      low: 'text-green-600 bg-green-100',
      medium: 'text-yellow-600 bg-yellow-100',
      high: 'text-orange-600 bg-orange-100',
      critical: 'text-red-600 bg-red-100'
    };
    return colors[severity] || colors.medium;
  };

  if (showCompletion && recommendation) {
    return (
      <div className="pt-32 pb-20 min-h-screen bg-gradient-to-br from-blue-50 to-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            className="max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {/* Success Header */}
            <div className="text-center mb-8">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-10 h-10 text-green-600" />
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Diagnosis Complete</h1>
              <p className="text-gray-600">Here's our expert recommendation for your situation</p>
            </div>

            {/* Severity Alert */}
            <Card className="p-6 mb-6">
              <div className="flex items-start gap-4">
                <AlertTriangle className={`w-8 h-8 ${recommendation.severity === 'critical' || recommendation.severity === 'high' ? 'text-red-500' : 'text-yellow-500'} flex-shrink-0`} />
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getSeverityColor(recommendation.severity)}`}>
                      {recommendation.severity.toUpperCase()} SEVERITY
                    </span>
                    {recommendation.urgency === 'immediate' && (
                      <span className="px-3 py-1 rounded-full text-sm font-medium bg-red-100 text-red-700">
                        URGENT
                      </span>
                    )}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{recommendation.recommended_action}</h3>
                  <p className="text-gray-600">{recommendation.explanation}</p>
                </div>
              </div>
            </Card>



            {/* Do's and Don'ts */}
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-green-700 mb-4 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5" />
                  What You SHOULD Do
                </h3>
                <ul className="space-y-3">
                  {recommendation.dos.map((item, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center text-green-700 text-sm flex-shrink-0 mt-0.5">✓</span>
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </Card>

              <Card className="p-6">
                <h3 className="text-lg font-semibold text-red-700 mb-4 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5" />
                  What You SHOULD NOT Do
                </h3>
                <ul className="space-y-3">
                  {recommendation.donts.map((item, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center text-red-700 text-sm flex-shrink-0 mt-0.5">✗</span>
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>

            {/* Contact Section */}
            <Card className="p-8 bg-gradient-to-br from-blue-600 to-blue-700">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-white mb-3">Ready to Recover Your Data?</h3>
                <p className="text-blue-100 text-lg">
                  Based on your diagnosis, we recommend our <strong>{recommendation.relevant_service}</strong> service.
                  Contact us now for a quick evaluation.
                </p>
              </div>
              
              <div className="grid md:grid-cols-3 gap-4 mb-6">
                <a
                  href="tel:+96896312346"
                  className="flex flex-col items-center gap-3 p-6 bg-white/10 backdrop-blur-sm rounded-xl hover:bg-white/20 transition-all border border-white/20"
                >
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-center">
                    <p className="text-blue-100 text-sm">Call Now</p>
                    <p className="text-white font-semibold">+968 963 12346</p>
                  </div>
                </a>

                <a
                  href="https://api.whatsapp.com/send?phone=96896312347"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center gap-3 p-6 bg-white/10 backdrop-blur-sm rounded-xl hover:bg-white/20 transition-all border border-white/20"
                >
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-center">
                    <p className="text-blue-100 text-sm">WhatsApp</p>
                    <p className="text-white font-semibold">Chat with us</p>
                  </div>
                </a>

                <Link
                  to={createPageUrl('Contact')}
                  className="flex flex-col items-center gap-3 p-6 bg-white/10 backdrop-blur-sm rounded-xl hover:bg-white/20 transition-all border border-white/20"
                >
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <ArrowRight className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-center">
                    <p className="text-blue-100 text-sm">Contact Form</p>
                    <p className="text-white font-semibold">Get in touch</p>
                  </div>
                </Link>
              </div>

              <div className="text-center">
                <p className="text-blue-100 text-sm">
                  📍 Office #204, Azaiba Mall, Muscat | Available 24/7 for emergencies
                </p>
              </div>
            </Card>

            <div className="text-center mt-6">
              <button
                onClick={() => {
                  setShowCompletion(false);
                  setStep(0);
                  setAnswers({ deviceType: null, symptoms: [], dataImportance: null, attempts: null });
                  setRecommendation(null);
                }}
                className="text-gray-600 hover:text-gray-900"
              >
                Start New Diagnosis
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 min-h-screen bg-gradient-to-br from-blue-50 to-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              Data Recovery Diagnostic Wizard
            </h1>
            <p className="text-gray-600">
              Answer a few questions to get personalized recovery recommendations
            </p>
          </div>

          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-600">Step {step + 1} of 4</span>
              <span className="text-sm text-gray-600">{Math.round(((step + 1) / 4) * 100)}% Complete</span>
            </div>
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-blue-600"
                initial={{ width: 0 }}
                animate={{ width: `${((step + 1) / 4) * 100}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>

          {/* Question Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="p-8">
                {/* Step 0: Device Type */}
                {step === 0 && (
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">
                      What type of device needs recovery?
                    </h2>
                    <div className="grid sm:grid-cols-2 gap-4">
                      {deviceTypes.map((device) => (
                        <button
                          key={device.id}
                          onClick={() => setAnswers({ ...answers, deviceType: device.id })}
                          className={`p-6 rounded-xl border-2 transition-all text-left ${
                            answers.deviceType === device.id
                              ? 'border-blue-600 bg-blue-50'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <device.icon className={`w-8 h-8 mb-3 text-${device.color}-600`} />
                          <h3 className="font-semibold text-gray-900 mb-1">{device.label}</h3>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              explainTerm(device.label);
                            }}
                            className="text-blue-600 text-sm hover:underline flex items-center gap-1"
                          >
                            <HelpCircle className="w-3 h-3" />
                            What's this?
                          </button>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Step 1: Symptoms */}
                {step === 1 && (
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">
                      What symptoms are you experiencing?
                    </h2>
                    <p className="text-gray-600 mb-4">Select all that apply</p>
                    <div className="space-y-3">
                      {symptoms.map((symptom) => (
                        <label
                          key={symptom.id}
                          className={`flex items-center gap-3 p-4 rounded-lg border-2 cursor-pointer transition-all ${
                            answers.symptoms.includes(symptom.id)
                              ? 'border-blue-600 bg-blue-50'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={answers.symptoms.includes(symptom.id)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setAnswers({ ...answers, symptoms: [...answers.symptoms, symptom.id] });
                              } else {
                                setAnswers({ ...answers, symptoms: answers.symptoms.filter(s => s !== symptom.id) });
                              }
                            }}
                            className="w-5 h-5 text-blue-600"
                          />
                          <span className="text-gray-900">{symptom.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                )}

                {/* Step 2: Data Importance */}
                {step === 2 && (
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">
                      How important is your data?
                    </h2>
                    <div className="space-y-4">
                      {dataImportance.map((option) => (
                        <button
                          key={option.id}
                          onClick={() => setAnswers({ ...answers, dataImportance: option.id })}
                          className={`w-full p-6 rounded-xl border-2 transition-all text-left ${
                            answers.dataImportance === option.id
                              ? 'border-blue-600 bg-blue-50'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <h3 className="font-semibold text-gray-900">{option.label}</h3>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Step 3: Recovery Attempts */}
                {step === 3 && (
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">
                      Have you attempted any recovery yourself?
                    </h2>
                    <div className="space-y-4">
                      <button
                        onClick={() => setAnswers({ ...answers, attempts: 'no' })}
                        className={`w-full p-6 rounded-xl border-2 transition-all text-left ${
                          answers.attempts === 'no'
                            ? 'border-blue-600 bg-blue-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <h3 className="font-semibold text-gray-900">No, I haven't tried anything</h3>
                        <p className="text-gray-600 text-sm mt-1">Best for maximum recovery chances</p>
                      </button>
                      <button
                        onClick={() => setAnswers({ ...answers, attempts: 'software' })}
                        className={`w-full p-6 rounded-xl border-2 transition-all text-left ${
                          answers.attempts === 'software'
                            ? 'border-blue-600 bg-blue-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <h3 className="font-semibold text-gray-900">Yes, I tried recovery software</h3>
                        <p className="text-gray-600 text-sm mt-1">May have affected data</p>
                      </button>
                      <button
                        onClick={() => setAnswers({ ...answers, attempts: 'professional' })}
                        className={`w-full p-6 rounded-xl border-2 transition-all text-left ${
                          answers.attempts === 'professional'
                            ? 'border-blue-600 bg-blue-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <h3 className="font-semibold text-gray-900">Yes, another company looked at it</h3>
                        <p className="text-gray-600 text-sm mt-1">We'll assess the situation</p>
                      </button>
                    </div>
                  </div>
                )}

                {/* AI Explanation Panel */}
                {aiExplanation && (
                  <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="flex items-start gap-3">
                      <HelpCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-blue-900 mb-1">AI Explanation</p>
                        <p className="text-sm text-blue-800">{aiExplanation}</p>
                      </div>
                    </div>
                  </div>
                )}
              </Card>

              {/* Navigation */}
              <div className="flex justify-between mt-6">
                <Button
                  onClick={handleBack}
                  variant="outline"
                  disabled={step === 0}
                >
                  <ChevronLeft className="w-5 h-5 mr-2" />
                  Back
                </Button>
                <Button
                  onClick={handleNext}
                  disabled={!canProceed() || isLoadingAI}
                >
                  {isLoadingAI ? (
                    'Analyzing...'
                  ) : step === 3 ? (
                    <>
                      Get Recommendations
                      <CheckCircle className="w-5 h-5 ml-2" />
                    </>
                  ) : (
                    <>
                      Next
                      <ChevronRight className="w-5 h-5 ml-2" />
                    </>
                  )}
                </Button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}