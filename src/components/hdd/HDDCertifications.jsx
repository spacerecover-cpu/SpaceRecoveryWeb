import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Award, CheckCircle } from 'lucide-react';
import { useLanguage } from '../common/LanguageContext';

const certs = [
  { icon: Shield, name: 'ISO 27001', desc: 'Information Security Management', descAr: 'إدارة أمن المعلومات', color: 'blue' },
  { icon: Award, name: 'PC-3000 Certified', desc: 'ACE Lab Authorized Service Center', descAr: 'مركز خدمة معتمد من ACE Lab', color: 'indigo' },
  { icon: Award, name: 'DFL Certified', desc: 'Dolphin Data Lab Certified Engineer', descAr: 'مهندس معتمد من Dolphin Data Lab', color: 'purple' },
  { icon: CheckCircle, name: 'Clean Room Class 100', desc: 'ISO Certified Contamination Control', descAr: 'تحكم معتمد ISO في التلوث', color: 'green' },
];

const colorGrad = { blue: 'from-blue-500 to-blue-700', indigo: 'from-indigo-500 to-indigo-700', purple: 'from-purple-500 to-purple-700', green: 'from-green-500 to-green-700' };

export default function HDDCertifications() {
  const { isRTL } = useLanguage();
  return (
    <section className="py-16 bg-white border-t border-gray-100" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container mx-auto px-4">
        <motion.div className="text-center mb-10" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">{isRTL ? 'الشهادات والاعتمادات' : 'Certifications & Accreditations'}</h2>
          <p className="text-gray-500 text-sm">{isRTL ? 'اعتمادات دولية تضمن جودة وأمان خدماتنا.' : 'International certifications guaranteeing the quality and security of our services.'}</p>
        </motion.div>
        <div className="flex flex-wrap justify-center gap-5">
          {certs.map((c, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center gap-4 bg-gray-50 border border-gray-200 rounded-2xl px-6 py-4 shadow-sm"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${colorGrad[c.color]} flex items-center justify-center flex-shrink-0 shadow`}>
                <c.icon className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-bold text-gray-900 text-sm">{c.name}</p>
                <p className="text-gray-500 text-xs">{isRTL ? c.descAr : c.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}