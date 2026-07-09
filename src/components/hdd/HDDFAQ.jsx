import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { useLanguage } from '../common/LanguageContext';

const faqs = [
  { q: 'How long does hard drive data recovery take?', a: 'Most standard recoveries are completed within 2–5 business days. Emergency service can be done within 24–48 hours. Complex cases like RAID or severe physical damage may take longer.', qAr: 'كم يستغرق استرداد بيانات القرص الصلب؟', aAr: 'تُكتمل معظم عمليات الاسترداد القياسية خلال 2–5 أيام عمل. يمكن إتمام الخدمة الطارئة خلال 24–48 ساعة. الحالات المعقدة قد تستغرق وقتاً أطول.' },
  { q: 'How much does hard drive data recovery cost?', a: 'Cost depends on failure type, drive size, and urgency. We provide a quick evaluation and transparent quote before any work begins. Our "No Data – No Charge" policy means you pay nothing if recovery is unsuccessful.', qAr: 'كم تكلف استعادة بيانات القرص الصلب؟', aAr: 'تعتمد التكلفة على نوع الفشل وحجم القرص والإلحاح. نقدم تقييماً مجانياً وعرض سعر شفاف قبل البدء. سياسة "لا بيانات - لا رسوم" تعني أنك لا تدفع شيئاً إذا لم يتم الاسترداد.' },
  { q: 'Can you recover data from a clicking hard drive?', a: 'Yes. Clicking typically indicates head assembly failure. In our ISO-certified clean room, we replace the head stack assembly using donor drives from our large inventory, achieving high success rates.', qAr: 'هل يمكنك استرداد البيانات من قرص يصدر صوت طقطقة؟', aAr: 'نعم. تشير الطقطقة عادةً إلى فشل مجموعة الرؤوس. في غرفتنا النظيفة المعتمدة، نستبدل مجموعة الرؤوس باستخدام أقراص مانحة بمعدلات نجاح عالية.' },
  { q: 'Is it safe to run data recovery software on a damaged HDD?', a: 'No. Running recovery software on a physically damaged drive causes additional wear and can make recovery impossible. Stop using the drive immediately and contact a professional.', qAr: 'هل من الآمن تشغيل برنامج استرداد البيانات على قرص تالف؟', aAr: 'لا. تشغيل برامج الاسترداد على قرص تالف جسدياً يسبب تآكلاً إضافياً وقد يجعل الاسترداد مستحيلاً. أوقف استخدام القرص فوراً وتواصل مع متخصص.' },
  { q: 'What is a clean room and why is it needed?', a: 'A clean room is a controlled environment with filtered air, maintained at Class 100 (fewer than 100 particles per cubic foot). Hard drives must be opened only in clean rooms to prevent platter contamination that would cause permanent data loss.', qAr: 'ما هي الغرفة النظيفة ولماذا هي ضرورية؟', aAr: 'الغرفة النظيفة بيئة خاضعة للتحكم بهواء مفلتر، تُحافَظ عليها عند Class 100. يجب فتح الأقراص الصلبة فقط في الغرف النظيفة لمنع تلوث الأقراص.' },
  { q: 'Can you recover data from a water-damaged hard drive?', a: 'Yes. Water damage is recoverable in many cases if treated quickly. Never power on a wet drive. Bring it to us as soon as possible for assessment and clean room processing.', qAr: 'هل يمكنك استرداد البيانات من قرص تالف بالمياه؟', aAr: 'نعم. يمكن استرداد البيانات في كثير من حالات التلف بالمياه إذا تمت المعالجة بسرعة. لا تشغّل قرصاً مبللاً أبداً.' },
  { q: 'What is PCB failure and can it be recovered?', a: 'PCB (Printed Circuit Board) failure occurs when the drive\'s electronic controller is damaged by power surges, short circuits, or component failure. We source compatible donor PCBs and transplant the ROM chip, achieving high recovery rates.', qAr: 'ما هو فشل PCB وهل يمكن استرداده؟', aAr: 'يحدث فشل لوحة الدوائر عند تلف وحدة التحكم الإلكترونية بسبب ارتفاع الطاقة أو الدوائر القصيرة. نحصل على PCB مانحة متوافقة وننقل شريحة ROM بمعدلات نجاح عالية.' },
  { q: 'Can you recover a formatted hard drive?', a: 'Yes. Formatting erases the file system index but does not overwrite actual data immediately. Using specialized recovery software and imaging techniques, we can reconstruct the directory structure and recover files.', qAr: 'هل يمكنك استرداد قرص صلب مُنسَّق؟', aAr: 'نعم. التنسيق يمسح فهرس نظام الملفات لكنه لا يكتب فوق البيانات الفعلية فوراً. يمكننا إعادة بناء بنية الدليل واسترداد الملفات.' },
  { q: 'What happens if you cannot recover my data?', a: 'Under our "No Data – No Charge" policy, you pay nothing if we cannot recover your data. Your drive is returned safely at no cost.', qAr: 'ماذا يحدث إذا لم تتمكنوا من استرداد بياناتي؟', aAr: 'بموجب سياسة "لا بيانات - لا رسوم"، لا تدفع شيئاً إذا لم نتمكن من استرداد بياناتك. يُعاد إليك قرصك بأمان دون أي تكلفة.' },
  { q: 'Is my data kept confidential?', a: 'Absolutely. We follow strict chain-of-custody protocols. Your data is never shared, copied, or accessed beyond recovery purposes. We comply with data protection regulations.', qAr: 'هل تُبقون بياناتي سرية؟', aAr: 'بالتأكيد. نتبع بروتوكولات صارمة لسلسلة الحراسة. لا تُشارَك بياناتك أو تُنسَخ أو يُصل إليها خارج أغراض الاسترداد.' },
  { q: 'Do you offer emergency 24/7 hard drive recovery?', a: 'Yes. We offer emergency priority service for critical business data situations. Contact us via WhatsApp or phone for immediate assistance around the clock.', qAr: 'هل تقدمون خدمة استرداد طارئة على مدار 24/7؟', aAr: 'نعم. نقدم خدمة طوارئ ذات أولوية لحالات بيانات الأعمال الحرجة. تواصل معنا عبر واتساب أو الهاتف للحصول على مساعدة فورية.' },
  { q: 'Can I send my hard drive by courier?', a: 'Yes. We accept drives shipped securely via courier. Use padded packaging and mark it as "Fragile – Electronic Device". We will provide updates throughout the process.', qAr: 'هل يمكنني إرسال قرصي الصلب عبر البريد السريع؟', aAr: 'نعم. نقبل الأقراص المرسلة بأمان عبر البريد السريع. استخدم تغليفاً مبطناً وعلّمه بـ "هش – جهاز إلكتروني". سنقدم تحديثات طوال العملية.' },
];

function FAQItem({ faq, index, isOpen, onToggle, isRTL }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.04 }}
      className="border-b border-gray-200 last:border-b-0"
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between py-5 gap-4 text-left group"
        aria-expanded={isOpen}
      >
        <div className="flex items-center gap-0">
          {/* Purple left accent bar */}
          <div className={`w-1 self-stretch rounded-full mr-4 flex-shrink-0 transition-all duration-300 ${isOpen ? 'bg-purple-500' : 'bg-purple-300'}`} style={{ minHeight: '24px' }} />
          <span className={`font-medium text-sm leading-snug transition-colors duration-200 ${isOpen ? 'text-gray-900' : 'text-gray-700 group-hover:text-gray-900'}`}>
            {isRTL ? faq.qAr : faq.q}
          </span>
        </div>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="flex-shrink-0"
        >
          <ChevronDown className={`w-4 h-4 transition-colors duration-200 ${isOpen ? 'text-purple-600' : 'text-gray-400 group-hover:text-gray-600'}`} />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
          >
            <div className="pb-5 pl-5 pr-2 text-gray-500 text-sm leading-relaxed">
              {isRTL ? faq.aAr : faq.a}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function HDDFAQ() {
  const { isRTL } = useLanguage();
  const [open, setOpen] = useState(null);

  const toggle = (i) => setOpen(open === i ? null : i);

  const left = faqs.filter((_, i) => i % 2 === 0);
  const right = faqs.filter((_, i) => i % 2 !== 0);

  return (
    <section className="py-20 bg-gray-50" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* FAQ Schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": faqs.map(f => ({
          "@type": "Question",
          "name": f.q,
          "acceptedAnswer": { "@type": "Answer", "text": f.a }
        }))
      })}} />

      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="inline-block px-4 py-1.5 bg-purple-100 text-purple-700 rounded-full text-sm font-semibold mb-4">
            {isRTL ? 'الأسئلة الشائعة' : 'Frequently Asked Questions'}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            {isRTL ? 'أسئلة شائعة حول استرداد بيانات القرص الصلب' : 'HDD Data Recovery FAQs'}
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto text-sm">
            {isRTL
              ? 'إجابات على الأسئلة الأكثر شيوعاً حول خدمات الاسترداد لدينا.'
              : 'Answers to the most common questions about our data recovery services.'}
          </p>
        </motion.div>

        {/* 2-column FAQ grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 items-start bg-white rounded-2xl shadow-sm border border-gray-100 px-8 py-2">
          {/* Left column */}
          <div className="divide-y divide-gray-100">
            {left.map((faq, idx) => {
              const globalIdx = idx * 2;
              return (
                <FAQItem
                  key={globalIdx}
                  faq={faq}
                  index={idx}
                  isOpen={open === globalIdx}
                  onToggle={() => toggle(globalIdx)}
                  isRTL={isRTL}
                />
              );
            })}
          </div>

          {/* Divider on md+ */}
          <div className="hidden md:block absolute" />

          {/* Right column */}
          <div className="divide-y divide-gray-100 border-t border-gray-100 md:border-t-0 md:border-l md:border-gray-100 md:pl-12">
            {right.map((faq, idx) => {
              const globalIdx = idx * 2 + 1;
              return (
                <FAQItem
                  key={globalIdx}
                  faq={faq}
                  index={idx}
                  isOpen={open === globalIdx}
                  onToggle={() => toggle(globalIdx)}
                  isRTL={isRTL}
                />
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-10"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <p className="text-gray-400 text-sm mb-4">
            {isRTL ? 'لم تجد إجابتك؟' : "Didn't find your answer?"}
          </p>
          <a
            href="https://api.whatsapp.com/send?phone=96896312347"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-full shadow-md shadow-green-200 transition-all hover:-translate-y-0.5"
          >
            <MessageCircle className="w-4 h-4" />
            {isRTL ? 'تحدث معنا على واتساب' : 'Chat with us on WhatsApp'}
          </a>
        </motion.div>
      </div>
    </section>
  );
}