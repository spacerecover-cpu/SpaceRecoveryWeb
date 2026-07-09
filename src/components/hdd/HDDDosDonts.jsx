import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, XCircle } from 'lucide-react';
import { useLanguage } from '../common/LanguageContext';

const dos = [
  { en: 'Stop using the drive immediately', ar: 'توقف عن استخدام القرص فوراً' },
  { en: 'Power it off completely', ar: 'أوقف تشغيله بالكامل' },
  { en: 'Store it safely in a padded bag', ar: 'احفظه في حقيبة مبطنة بأمان' },
  { en: 'Contact a professional immediately', ar: 'تواصل مع متخصص فوراً' },
  { en: 'Provide passwords if encryption is enabled', ar: 'أحضر كلمات المرور إذا كان التشفير مفعّلاً' },
  { en: 'Document when and how the failure occurred', ar: 'وثّق متى وكيف حدث العطل' },
];

const donts = [
  { en: 'Do NOT open the hard drive casing', ar: 'لا تفتح هيكل القرص الصلب' },
  { en: 'Do NOT put the drive in a freezer', ar: 'لا تضع القرص في الفريزر' },
  { en: 'Do NOT hit, shake, or drop the drive', ar: 'لا تضرب القرص أو تهزه أو تسقطه' },
  { en: 'Do NOT run recovery software on physical failures', ar: 'لا تشغّل برامج الاسترداد على الأعطال الجسدية' },
  { en: 'Do NOT format or repartition the drive', ar: 'لا تنسّق القرص أو تعيد تقسيمه' },
  { en: 'Do NOT attempt DIY PCB swaps', ar: 'لا تحاول استبدال لوحة الدوائر بنفسك' },
];

export default function HDDDosDonts() {
  const { isRTL } = useLanguage();
  return (
    <section className="py-20 bg-white" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container mx-auto px-4">
        <motion.div className="text-center mb-14" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <span className="inline-block px-4 py-1.5 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold mb-4">
            {isRTL ? 'قبل إرسال قرصك' : 'Before You Send Your Hard Drive'}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {isRTL ? 'افعل ولا تفعل' : "Critical Do's & Don'ts"}
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            {isRTL
              ? 'الخطوات الخاطئة قبل وصول القرص إلى المختبر قد تجعل الاسترداد مستحيلاً.'
              : 'Wrong steps before the drive reaches the lab can make recovery impossible.'}
          </p>
        </motion.div>
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
          {/* Do's */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200 rounded-2xl p-7 shadow-md"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-xl font-bold text-green-800">{isRTL ? 'افعل ✓' : "Do's ✓"}</h3>
            </div>
            <ul className="space-y-3">
              {dos.map((d, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-start gap-3 text-green-800"
                >
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="font-medium text-sm">{isRTL ? d.ar : d.en}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Don'ts */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-red-50 to-rose-50 border-2 border-red-200 rounded-2xl p-7 shadow-md"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-red-500 rounded-xl flex items-center justify-center">
                <XCircle className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-xl font-bold text-red-800">{isRTL ? "لا تفعل ✗" : "Don'ts ✗"}</h3>
            </div>
            <ul className="space-y-3">
              {donts.map((d, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: 10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-start gap-3 text-red-800"
                >
                  <XCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <span className="font-medium text-sm">{isRTL ? d.ar : d.en}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}