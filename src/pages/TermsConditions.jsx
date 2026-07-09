import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FileText, AlertCircle, ChevronRight, Phone, Mail, Scale, ShieldCheck, Clock, CreditCard, Package, RotateCcw, Lock, Globe } from 'lucide-react';
import { useLanguage } from '../components/common/LanguageContext';

const sections = [
  {
    id: 'diagnostic',
    icon: FileText,
    color: 'blue',
    title: 'Diagnostic & Evaluation Terms',
    titleAr: 'شروط التشخيص والتقييم',
    items: [
      { en: 'Initial diagnostic evaluation for all submitted devices', ar: 'تقييم تشخيصي أولي لجميع الأجهزة المقدمة' },
      { en: 'Standard evaluations completed within 24–48 hours', ar: 'تكتمل التقييمات القياسية خلال 24–48 ساعة' },
      { en: 'Detailed findings report and firm price quote provided', ar: 'تقرير مفصل بالنتائج وعرض سعر ثابت' },
      { en: 'No charges apply if you choose not to proceed after evaluation', ar: 'لا توجد رسوم إذا اخترت عدم المتابعة بعد التقييم' },
      { en: 'Rush evaluations available for an additional fee', ar: 'التقييمات السريعة متاحة برسوم إضافية' },
    ]
  },
  {
    id: 'no-data-no-fee',
    icon: ShieldCheck,
    color: 'green',
    title: 'No Data – No Fee Policy',
    titleAr: 'سياسة لا بيانات – لا رسوم',
    items: [
      { en: 'You only pay upon successful recovery of the data you require', ar: 'تدفع فقط عند الاسترداد الناجح للبيانات التي تحتاجها' },
      { en: 'Success is defined by the agreed-upon recovery targets before work begins', ar: 'يتم تحديد النجاح بناءً على أهداف الاسترداد المتفق عليها قبل بدء العمل' },
      { en: 'No charge applies if specific required files cannot be recovered', ar: 'لا توجد رسوم إذا تعذر استرداد الملفات المطلوبة المحددة' },
      { en: 'Policy does not apply where recovery was possible but declined by client', ar: 'لا تنطبق السياسة عند رفض العميل للاسترداد الممكن' },
      { en: 'Partial recovery may be charged proportionally with prior client agreement', ar: 'قد يتم فرض رسوم متناسبة على الاسترداد الجزئي بموافقة مسبقة' },
    ]
  },
  {
    id: 'device-handling',
    icon: AlertCircle,
    color: 'amber',
    title: 'Device Handling & Risks',
    titleAr: 'التعامل مع الأجهزة والمخاطر',
    items: [
      { en: 'Recovery procedures may, in rare cases, result in further damage to already-failed devices', ar: 'قد تتسبب إجراءات الاسترداد في حالات نادرة بضرر إضافي للأجهزة الفاشلة' },
      { en: 'We are not liable for damage resulting from pre-existing conditions', ar: 'لا نتحمل المسؤولية عن الأضرار الناتجة عن حالات موجودة مسبقًا' },
      { en: 'Devices previously worked on by unqualified personnel carry higher risk', ar: 'الأجهزة التي عمل عليها موظفون غير مؤهلين تحمل مخاطر أعلى' },
      { en: 'We reserve the right to decline service on devices deemed too high-risk', ar: 'نحتفظ بالحق في رفض الخدمة على الأجهزة عالية الخطورة' },
      { en: 'Clients must disclose any prior recovery attempts or modifications', ar: 'يجب على العملاء الإفصاح عن أي محاولات استرداد أو تعديلات سابقة' },
    ]
  },
  {
    id: 'forensics',
    icon: Scale,
    color: 'purple',
    title: 'Digital Forensics Evidence Procedures',
    titleAr: 'إجراءات أدلة الطب الشرعي الرقمي',
    items: [
      { en: 'All forensic work follows strict chain-of-custody procedures', ar: 'يتبع جميع العمل الجنائي إجراءات صارمة لسلسلة الحفظ' },
      { en: 'Evidence handling complies with legal standards for court admissibility', ar: 'معالجة الأدلة تمتثل للمعايير القانونية للقبول في المحاكم' },
      { en: 'Reports are prepared by certified forensic examiners', ar: 'يتم إعداد التقارير من قبل فاحصين جنائيين معتمدين' },
      { en: 'Expert witness testimony available at additional cost', ar: 'شهادة الخبراء في المحكمة متاحة بتكلفة إضافية' },
      { en: 'Original evidence preserved and returned upon case completion', ar: 'يتم الحفاظ على الأدلة الأصلية وإعادتها عند انتهاء القضية' },
    ]
  },
  {
    id: 'payment',
    icon: CreditCard,
    color: 'teal',
    title: 'Payment & Refund Policy',
    titleAr: 'سياسة الدفع والاسترداد',
    items: [
      { en: 'Payment is required upon successful recovery, before data delivery', ar: 'يتم الدفع عند الاسترداد الناجح وقبل تسليم البيانات' },
      { en: 'We accept cash, credit/debit cards, and bank transfers', ar: 'نقبل النقد وبطاقات الائتمان والخصم والتحويلات المصرفية' },
      { en: 'A deposit may be required for high-complexity cases', ar: 'قد يُطلب إيداع للحالات عالية التعقيد' },
      { en: 'Eligible refunds are processed within 14 business days', ar: 'تتم معالجة المبالغ المستردة المؤهلة خلال 14 يوم عمل' },
      { en: 'Rush service fees are non-refundable once work has commenced', ar: 'رسوم الخدمة السريعة غير قابلة للاسترداد بعد بدء العمل' },
    ]
  },
  {
    id: 'liability',
    icon: Scale,
    color: 'red',
    title: 'Liability Limitations',
    titleAr: 'قيود المسؤولية',
    items: [
      { en: 'Maximum liability is limited to the total fee charged for services rendered', ar: 'الحد الأقصى للمسؤولية يقتصر على الرسوم الإجمالية للخدمات المقدمة' },
      { en: 'We are not liable for consequential, incidental, or indirect damages', ar: 'لا نتحمل المسؤولية عن الأضرار التبعية أو العرضية أو غير المباشرة' },
      { en: 'We are not responsible for data loss caused by client actions or negligence', ar: 'لا نتحمل المسؤولية عن فقدان البيانات بسبب تصرفات العميل أو إهماله' },
      { en: 'Force majeure events release us from service obligations', ar: 'أحداث القوة القاهرة تعفينا من التزامات الخدمة' },
      { en: 'Professional liability insurance maintained for eligible incidents', ar: 'يتم الاحتفاظ بتأمين المسؤولية المهنية للحوادث المؤهلة' },
    ]
  },
  {
    id: 'timeframes',
    icon: Clock,
    color: 'indigo',
    title: 'Service Timeframes',
    titleAr: 'الأطر الزمنية للخدمة',
    items: [
      { en: 'Standard recovery: 3–7 business days after client approval', ar: 'الاسترداد القياسي: 3–7 أيام عمل بعد موافقة العميل' },
      { en: 'Complex cases (mechanical failure, RAID): 5–14 business days', ar: 'الحالات المعقدة (الفشل الميكانيكي، RAID): 5–14 يوم عمل' },
      { en: 'Rush services available at premium pricing (24–72 hours)', ar: 'خدمات سريعة بأسعار مميزة (24–72 ساعة)' },
      { en: 'Timeframes are estimates and may vary with case complexity', ar: 'الأطر الزمنية تقديرية وقد تتغير حسب تعقيد الحالة' },
      { en: 'Clients are notified promptly of any significant delays', ar: 'يتم إخطار العملاء فورًا بأي تأخيرات كبيرة' },
    ]
  },
  {
    id: 'data-retention',
    icon: Package,
    color: 'orange',
    title: 'Data Retention & Return',
    titleAr: 'الاحتفاظ بالبيانات وإعادتها',
    items: [
      { en: 'Recovered data retained for 30 days after delivery for verification', ar: 'يتم الاحتفاظ بالبيانات المستردة لمدة 30 يومًا بعد التسليم للتحقق' },
      { en: 'Original devices retained for 14 days after case completion', ar: 'يتم الاحتفاظ بالأجهزة الأصلية لمدة 14 يومًا بعد إتمام القضية' },
      { en: 'Extended storage available upon request (fees may apply)', ar: 'التخزين الممتد متاح عند الطلب (قد تطبق رسوم)' },
      { en: 'Secure deletion performed after retention period expires', ar: 'يتم الحذف الآمن بعد انتهاء فترة الاحتفاظ' },
      { en: 'Clients must provide suitable media for data transfer or purchase from us', ar: 'يجب على العملاء توفير وسائط مناسبة لنقل البيانات أو الشراء منا' },
    ]
  },
  {
    id: 'confidentiality',
    icon: Lock,
    color: 'slate',
    title: 'Confidentiality',
    titleAr: 'السرية',
    items: [
      { en: 'All client data and case information is treated as strictly confidential', ar: 'يتم التعامل مع جميع بيانات العميل ومعلومات القضية بسرية تامة' },
      { en: 'All staff are bound by comprehensive Non-Disclosure Agreements (NDAs)', ar: 'جميع الموظفين ملزمون باتفاقيات عدم إفصاح شاملة' },
      { en: 'Client data is never shared with third parties without explicit consent', ar: 'لا تتم مشاركة بيانات العميل مع أطراف ثالثة دون موافقة صريحة' },
      { en: 'Anonymized case data may be used for internal training and research only', ar: 'قد تُستخدم بيانات الحالة المجهولة للتدريب الداخلي والبحث فقط' },
    ]
  },
  {
    id: 'governing-law',
    icon: Globe,
    color: 'cyan',
    title: 'Governing Law',
    titleAr: 'القانون الحاكم',
    items: [
      { en: 'These terms are governed by the laws of the Sultanate of Oman', ar: 'تخضع هذه الشروط لقوانين سلطنة عُمان' },
      { en: 'Disputes shall be resolved through arbitration in Muscat, Oman', ar: 'تُحل النزاعات عبر التحكيم في مسقط، عُمان' },
      { en: 'Claims must be filed within one year of service completion', ar: 'يجب تقديم المطالبات خلال سنة واحدة من إتمام الخدمة' },
      { en: 'Invalid provisions are severable without affecting remaining terms', ar: 'تُفصل الأحكام غير الصالحة دون التأثير على الشروط المتبقية' },
    ]
  },
];

const colorMap = {
  blue: 'bg-blue-50 text-blue-600 border-blue-100',
  green: 'bg-green-50 text-green-600 border-green-100',
  amber: 'bg-amber-50 text-amber-600 border-amber-100',
  purple: 'bg-purple-50 text-purple-600 border-purple-100',
  teal: 'bg-teal-50 text-teal-600 border-teal-100',
  red: 'bg-red-50 text-red-600 border-red-100',
  indigo: 'bg-indigo-50 text-indigo-600 border-indigo-100',
  orange: 'bg-orange-50 text-orange-600 border-orange-100',
  slate: 'bg-slate-100 text-slate-600 border-slate-200',
  cyan: 'bg-cyan-50 text-cyan-600 border-cyan-100',
};

const dotMap = {
  blue: 'bg-blue-400',
  green: 'bg-green-400',
  amber: 'bg-amber-400',
  purple: 'bg-purple-400',
  teal: 'bg-teal-400',
  red: 'bg-red-400',
  indigo: 'bg-indigo-400',
  orange: 'bg-orange-400',
  slate: 'bg-slate-400',
  cyan: 'bg-cyan-400',
};

export default function TermsConditions() {
  const { isRTL } = useLanguage();
  const [activeSection, setActiveSection] = useState('diagnostic');

  useEffect(() => {
    const handleScroll = () => {
      for (const s of sections) {
        const el = document.getElementById(`section-${s.id}`);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160) setActiveSection(s.id);
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(`section-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-gray-50" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Hero */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 pt-40 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-blue-500 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-10 w-96 h-96 bg-indigo-500 rounded-full blur-3xl" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/10 border border-white/20 rounded-full text-gray-300 text-xs font-medium mb-6"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <FileText className="w-3.5 h-3.5" />
            {isRTL ? 'مستند قانوني' : 'Legal Document'}
          </motion.div>
          <motion.h1 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            {isRTL ? 'الشروط والأحكام' : 'Terms & Conditions'}
          </motion.h1>
          <motion.p className="text-slate-300 text-lg max-w-xl"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            {isRTL
              ? 'يرجى قراءة هذه الشروط بعناية. باستخدام خدماتنا، فإنك توافق عليها.'
              : 'Please read these terms carefully. By using our services, you agree to be bound by them.'}
          </motion.p>
          <motion.div className="flex flex-wrap items-center gap-4 mt-6 text-sm text-slate-400"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
            <span>{isRTL ? 'آخر تحديث: يونيو 2025' : 'Last updated: June 2025'}</span>
            <span className="w-1 h-1 bg-slate-500 rounded-full" />
            <span>{isRTL ? `${sections.length} بنود` : `${sections.length} sections`}</span>
          </motion.div>
        </div>
      </div>

      {/* Notice bar */}
      <div className="bg-amber-50 border-b border-amber-200">
        <div className="container mx-auto px-4 py-3 flex items-center gap-3">
          <AlertCircle className="w-4 h-4 text-amber-600 flex-shrink-0" />
          <p className="text-amber-800 text-sm">
            {isRTL
              ? 'بتقديم جهازك للخدمة، فأنت تقر بقراءتك وفهمك لهذه الشروط والموافقة عليها.'
              : 'By submitting your device for service, you acknowledge that you have read, understood, and agree to these terms and conditions.'}
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="flex gap-10 max-w-6xl mx-auto">

          {/* Sticky TOC */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <div className="sticky top-32">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4">
                {isRTL ? 'المحتويات' : 'Contents'}
              </p>
              <nav className="space-y-1">
                {sections.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => scrollTo(s.id)}
                    className={`w-full text-left flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all ${
                      activeSection === s.id
                        ? 'bg-slate-900 text-white font-medium'
                        : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100'
                    }`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${activeSection === s.id ? 'bg-white' : dotMap[s.color]}`} />
                    <span className="truncate">{isRTL ? s.titleAr : s.title}</span>
                  </button>
                ))}
              </nav>
            </div>
          </aside>

          {/* Main content */}
          <main className="flex-1 min-w-0 space-y-6">
            {sections.map((section, index) => {
              const Icon = section.icon;
              const colorClasses = colorMap[section.color];
              return (
                <motion.div
                  id={`section-${section.id}`}
                  key={section.id}
                  className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden scroll-mt-36"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.04 }}
                >
                  <div className="flex items-center gap-3 px-6 py-5 border-b border-gray-50">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${colorClasses}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="font-semibold text-gray-900 text-base">
                        {isRTL ? section.titleAr : section.title}
                      </h2>
                      <p className="text-xs text-gray-400">{isRTL ? `البند ${index + 1}` : `Section ${index + 1}`}</p>
                    </div>
                  </div>
                  <ul className="px-6 py-5 space-y-3">
                    {section.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-gray-600 leading-relaxed">
                        <ChevronRight className="w-4 h-4 text-gray-300 flex-shrink-0 mt-0.5" />
                        {isRTL ? item.ar : item.en}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}

            {/* Contact CTA */}
            <div className="bg-slate-900 rounded-2xl p-8 text-center">
              <h3 className="text-white font-semibold text-lg mb-2">
                {isRTL ? 'هل لديك أسئلة حول شروطنا؟' : 'Questions about our terms?'}
              </h3>
              <p className="text-slate-400 text-sm mb-6">
                {isRTL ? 'فريقنا القانوني متاح للتوضيح.' : "Our team is available to clarify anything."}
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <a href="mailto:info@spacedatarecovery.com"
                  className="flex items-center gap-2 px-5 py-2.5 bg-white text-slate-900 rounded-xl font-medium text-sm hover:bg-gray-100 transition-colors">
                  <Mail className="w-4 h-4" />
                  info@spacedatarecovery.com
                </a>
                <a href="tel:+96896312346"
                  className="flex items-center gap-2 px-5 py-2.5 bg-white/10 text-white border border-white/20 rounded-xl font-medium text-sm hover:bg-white/20 transition-colors">
                  <Phone className="w-4 h-4" />
                  +968 963 12346
                </a>
              </div>
            </div>

            <p className="text-gray-400 text-xs text-center pb-4">
              {isRTL
                ? 'آخر تحديث: يونيو 2025 · تحتفظ Space Recovery بالحق في تعديل هذه الشروط في أي وقت.'
                : 'Last updated: June 2025 · Space Recovery reserves the right to modify these terms at any time.'}
            </p>
          </main>
        </div>
      </div>
    </div>
  );
}