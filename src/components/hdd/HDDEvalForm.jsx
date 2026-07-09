import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Loader2, CheckCircle, Upload, Zap, DollarSign, Phone, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../common/LanguageContext';
import DiagnosticWizardModal from '../common/DiagnosticWizardModal';
import PriceEstimatorModal from '../common/PriceEstimatorModal';

const urgencies = [
  { value: 'standard', en: 'Standard (2–5 days)', ar: 'قياسي (2-5 أيام)' },
  { value: 'urgent', en: 'Urgent (24–48 hours)', ar: 'عاجل (24-48 ساعة)' },
  { value: 'emergency', en: 'Emergency (Same Day)', ar: 'طوارئ (نفس اليوم)' },
];
const contacts = [
  { value: 'whatsapp', en: 'WhatsApp', ar: 'واتساب' },
  { value: 'phone', en: 'Phone Call', ar: 'مكالمة هاتفية' },
  { value: 'email', en: 'Email', ar: 'البريد الإلكتروني' },
];

export default function HDDEvalForm() {
  const { isRTL } = useLanguage();
  const [form, setForm] = useState({ name: '', phone: '', email: '', device_type: 'Hard Drive (HDD)', brand: '', capacity: '', message: '', urgency: 'standard', contact_method: 'whatsapp' });
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [showDiag, setShowDiag] = useState(false);
  const [showPrice, setShowPrice] = useState(false);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.message) return;
    setLoading(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          service_type: 'data-recovery',
          device_type: `${form.device_type} | Brand: ${form.brand} | Capacity: ${form.capacity} | Urgency: ${form.urgency} | Contact: ${form.contact_method}`,
          message: form.message,
          is_emergency: form.urgency === 'emergency',
          source: 'hdd-eval',
        }),
      });
      const result = await res.json().catch(() => ({}));
      if (!res.ok || !result.ok) throw new Error(result.error || 'Request failed');
      setDone(true);
    } catch (err) {
      alert(isRTL ? 'حدث خطأ. حاول مرة أخرى.' : 'An error occurred. Please try again.');
    } finally { setLoading(false); }
  };

  return (
    <>
      {/* ── 3-Button CTA Section ── */}
      <section className="py-20 bg-white relative overflow-hidden" dir={isRTL ? 'rtl' : 'ltr'}>
        {/* subtle grid bg */}
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.8) 1px,transparent 1px),linear-gradient(90deg,rgba(0,0,0,0.8) 1px,transparent 1px)`, backgroundSize: '50px 50px' }} />

        <div className="container mx-auto px-4 relative z-10">
          <motion.div className="text-center mb-12" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span className="inline-block px-4 py-1.5 bg-blue-100 border border-blue-200 text-blue-600 rounded-full text-sm font-semibold mb-4">
              {isRTL ? 'ابدأ اليوم' : 'Get Started Today'}
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {isRTL ? 'كيف تريد المتابعة؟' : 'How Would You Like to Proceed?'}
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto text-base">
              {isRTL
                ? 'اختر الخيار الأنسب لك — تقييم سريع، تقدير السعر، أو التواصل المباشر.'
                : 'Choose what works best for you — free diagnosis, price estimate, or talk to us directly.'}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {/* Diagnose Now */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0 }}
              whileHover={{ y: -6 }}
              className="relative group cursor-pointer"
              onClick={() => setShowDiag(true)}
            >
              <div className="relative bg-gradient-to-br from-blue-600 to-blue-700 rounded-3xl p-8 text-center shadow-2xl shadow-blue-900/50 overflow-hidden border border-blue-500/30 h-full flex flex-col items-center justify-center">
                <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="w-16 h-16 bg-white/15 rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform">
                  <Zap className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{isRTL ? 'تشخيص الآن' : 'Diagnose Now'}</h3>
                <p className="text-blue-100/80 text-sm leading-relaxed mb-5">
                  {isRTL ? 'اكتشف احتمالية استرداد بياناتك مجاناً في دقيقتين.' : 'Find out your data recovery chances for free in 2 minutes.'}
                </p>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold bg-white/20 text-white rounded-full px-4 py-1.5">
                  {isRTL ? 'مجاني تماماً' : 'Completely Free'}
                </span>
              </div>
            </motion.div>

            {/* Price Estimate */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              whileHover={{ y: -6 }}
              className="cursor-pointer"
              onClick={() => setShowPrice(true)}
            >
              <div className="block h-full">
                <div className="relative bg-gradient-to-br from-emerald-600 to-teal-700 rounded-3xl p-8 text-center shadow-2xl shadow-emerald-900/50 overflow-hidden border border-emerald-500/30 h-full flex flex-col items-center justify-center group">
                  <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="w-16 h-16 bg-white/15 rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform">
                    <DollarSign className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{isRTL ? 'تقدير السعر' : 'Price Estimate'}</h3>
                  <p className="text-emerald-100/80 text-sm leading-relaxed mb-5">
                    {isRTL ? 'احصل على تقدير سعر فوري لخدمة استرداد بياناتك.' : 'Get an instant pricing estimate for your recovery service.'}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold bg-white/20 text-white rounded-full px-4 py-1.5">
                    {isRTL ? 'لا رسوم خفية' : 'No Hidden Fees'}
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Contact Us */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              whileHover={{ y: -6 }}
            >
              <Link to="/Contact" className="block h-full">
                <div className="relative bg-gradient-to-br from-violet-600 to-purple-700 rounded-3xl p-8 text-center shadow-2xl shadow-purple-900/50 overflow-hidden border border-violet-500/30 h-full flex flex-col items-center justify-center group">
                  <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="w-16 h-16 bg-white/15 rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform">
                    <Phone className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{isRTL ? 'تواصل معنا' : 'Contact Us'}</h3>
                  <p className="text-violet-100/80 text-sm leading-relaxed mb-5">
                    {isRTL ? 'تحدث مباشرة مع خبرائنا للحصول على مساعدة فورية.' : 'Talk directly to our experts for immediate assistance.'}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold bg-white/20 text-white rounded-full px-4 py-1.5">
                    {isRTL ? 'متاح 24/7' : 'Available 24/7'}
                  </span>
                </div>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      <DiagnosticWizardModal open={showDiag} onClose={() => setShowDiag(false)} />
      <PriceEstimatorModal open={showPrice} onClose={() => setShowPrice(false)} />
    </>
  );
}