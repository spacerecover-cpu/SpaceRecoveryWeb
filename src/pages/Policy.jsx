import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Shield, FileText, Lock, Eye, Scale, AlertCircle, Phone, Mail } from 'lucide-react';
import { useLanguage } from '../components/common/LanguageContext';

const policyContent = {
  security: {
    icon: Shield,
    title: 'Data Security Policy',
    titleAr: 'سياسة أمن البيانات',
    sections: [
      {
        title: 'Confidentiality & Privacy',
        titleAr: 'السرية والخصوصية',
        content: 'All data received for recovery or forensics is treated with strict confidentiality. We maintain Non-Disclosure Agreements (NDAs) with our staff and clients. Your data is never shared with third parties without explicit consent.',
        contentAr: 'يتم التعامل مع جميع البيانات المستلمة للاستعادة أو الطب الشرعي بسرية صارمة. نحافظ على اتفاقيات عدم الإفصاح (NDAs) مع موظفينا وعملائنا. لا تتم مشاركة بياناتك مع أطراف ثالثة دون موافقة صريحة.'
      },
      {
        title: 'Chain of Custody',
        titleAr: 'سلسلة الحفظ',
        content: 'We maintain detailed chain of custody documentation for all devices. Each device is assigned a unique case number, photographed upon receipt, and tracked throughout the entire recovery process.',
        contentAr: 'نحتفظ بتوثيق مفصل لسلسلة الحفظ لجميع الأجهزة. يتم تعيين رقم حالة فريد لكل جهاز، وتصويره عند الاستلام، وتتبعه طوال عملية الاستعادة بأكملها.'
      },
      {
        title: 'Secure Evidence Handling',
        titleAr: 'التعامل الآمن مع الأدلة',
        content: 'For digital forensics cases, we follow internationally recognized standards for evidence acquisition and preservation. All forensic copies are created using write-blocking technology.',
        contentAr: 'بالنسبة لحالات الطب الشرعي الرقمي، نتبع المعايير المعترف بها دوليًا للحصول على الأدلة والحفاظ عليها. يتم إنشاء جميع النسخ الشرعية باستخدام تقنية منع الكتابة.'
      },
      {
        title: 'Data Encryption',
        titleAr: 'تشفير البيانات',
        content: 'All recovered data is stored on encrypted storage devices. Data transfers are conducted through secure, encrypted channels. We use AES-256 encryption for all sensitive information.',
        contentAr: 'يتم تخزين جميع البيانات المستردة على أجهزة تخزين مشفرة. يتم إجراء عمليات نقل البيانات من خلال قنوات آمنة ومشفرة. نستخدم تشفير AES-256 لجميع المعلومات الحساسة.'
      },
      {
        title: 'Clean Room Procedures',
        titleAr: 'إجراءات الغرفة النظيفة',
        content: 'Physical recoveries are performed in our ISO-certified Class 100 clean room to prevent contamination. Access is restricted to authorized technicians only.',
        contentAr: 'يتم إجراء عمليات الاستعادة المادية في غرفتنا النظيفة المعتمدة من ISO من الفئة 100 لمنع التلوث. الوصول مقيد على الفنيين المصرح لهم فقط.'
      },
      {
        title: 'Data Retention & Deletion',
        titleAr: 'الاحتفاظ بالبيانات وحذفها',
        content: 'Recovered data is retained for 30 days after delivery for verification purposes. After this period, all data is securely wiped using DoD 5220.22-M standards.',
        contentAr: 'يتم الاحتفاظ بالبيانات المستردة لمدة 30 يومًا بعد التسليم لأغراض التحقق. بعد هذه الفترة، يتم مسح جميع البيانات بشكل آمن باستخدام معايير DoD 5220.22-M.'
      },
      {
        title: 'PDPL & GDPR Compliance',
        titleAr: 'الامتثال لـ PDPL و GDPR',
        content: 'We comply with Oman\'s Personal Data Protection Law (PDPL) and international GDPR standards. Regular audits ensure continued compliance with data protection regulations.',
        contentAr: 'نلتزم بقانون حماية البيانات الشخصية في عُمان (PDPL) ومعايير GDPR الدولية. تضمن عمليات التدقيق المنتظمة الامتثال المستمر للوائح حماية البيانات.'
      },
      {
        title: 'Employee Training',
        titleAr: 'تدريب الموظفين',
        content: 'All staff undergo regular security training and background checks. Technicians are certified in data security and forensics procedures.',
        contentAr: 'يخضع جميع الموظفين لتدريب أمني منتظم وفحوصات خلفية. الفنيون معتمدون في إجراءات أمن البيانات والطب الشرعي.'
      }
    ]
  },
  terms: {
    icon: FileText,
    title: 'Terms & Conditions',
    titleAr: 'الشروط والأحكام',
    sections: [
      {
        title: 'Diagnostic Evaluation',
        titleAr: 'التقييم التشخيصي',
        content: 'We provide diagnostic evaluation for all devices. The evaluation includes assessment of failure type, estimated recovery time, and fixed pricing quote.',
        contentAr: 'نقدم تقييمًا تشخيصيًا لجميع الأجهزة. يتضمن التقييم تقييم نوع الفشل، والوقت المقدر للاستعادة، وعرض أسعار ثابت.'
      },
      {
        title: 'No Data - No Fee Policy',
        titleAr: 'سياسة لا بيانات - لا رسوم',
        content: 'If we are unable to recover your important data, you pay nothing. This guarantee applies to standard recovery cases (terms apply to emergency and forensics services).',
        contentAr: 'إذا لم نتمكن من استعادة بياناتك المهمة، فلن تدفع شيئًا. ينطبق هذا الضمان على حالات الاستعادة القياسية (تنطبق الشروط على خدمات الطوارئ والطب الشرعي).'
      },
      {
        title: 'Device Risk Acknowledgment',
        titleAr: 'إقرار مخاطر الجهاز',
        content: 'While we maintain the highest standards, data recovery involves risk. In rare cases, further damage may occur during recovery attempts. Clients acknowledge this risk upon device submission.',
        contentAr: 'بينما نحافظ على أعلى المعايير، تنطوي استعادة البيانات على مخاطر. في حالات نادرة، قد يحدث مزيد من الضرر أثناء محاولات الاستعادة. يقر العملاء بهذه المخاطر عند تقديم الجهاز.'
      },
      {
        title: 'Digital Forensics Services',
        titleAr: 'خدمات الطب الشرعي الرقمي',
        content: 'Forensics services follow strict legal procedures. Reports are prepared for court admissibility. Chain of custody is maintained throughout. Additional fees apply for expert witness testimony.',
        contentAr: 'تتبع خدمات الطب الشرعي إجراءات قانونية صارمة. يتم إعداد التقارير للقبول في المحكمة. يتم الحفاظ على سلسلة الحفظ طوال الوقت. تطبق رسوم إضافية لشهادة الخبراء.'
      },
      {
        title: 'Payment Terms',
        titleAr: 'شروط الدفع',
        content: 'Payment is due upon successful data recovery and client approval. We accept cash, bank transfer, and major credit cards. Full payment is required before data delivery.',
        contentAr: 'الدفع مستحق عند نجاح استعادة البيانات وموافقة العميل. نقبل النقد والتحويل البنكي وبطاقات الائتمان الرئيسية. الدفع الكامل مطلوب قبل تسليم البيانات.'
      },
      {
        title: 'Liability Limitations',
        titleAr: 'قيود المسؤولية',
        content: 'Our liability is limited to the service fee paid. We are not liable for consequential damages, lost profits, or business interruption. Maximum liability does not exceed service cost.',
        contentAr: 'تقتصر مسؤوليتنا على رسوم الخدمة المدفوعة. نحن غير مسؤولين عن الأضرار التبعية أو الأرباح المفقودة أو انقطاع الأعمال. لا تتجاوز المسؤولية القصوى تكلفة الخدمة.'
      },
      {
        title: 'Service Timeframes',
        titleAr: 'الأطر الزمنية للخدمة',
        content: 'Estimated timeframes are provided after diagnosis. Emergency services available for additional fee. Delays may occur for complex cases or parts procurement.',
        contentAr: 'يتم توفير الأطر الزمنية المقدرة بعد التشخيص. خدمات الطوارئ متاحة برسوم إضافية. قد تحدث تأخيرات في الحالات المعقدة أو شراء القطع.'
      },
      {
        title: 'Data Retention Period',
        titleAr: 'فترة الاحتفاظ بالبيانات',
        content: 'Recovered data is held for 30 days post-delivery. After this period, data is securely deleted. Devices are held for 90 days before disposal.',
        contentAr: 'يتم الاحتفاظ بالبيانات المستردة لمدة 30 يومًا بعد التسليم. بعد هذه الفترة، يتم حذف البيانات بشكل آمن. يتم الاحتفاظ بالأجهزة لمدة 90 يومًا قبل التخلص منها.'
      },
      {
        title: 'Confidentiality Agreement',
        titleAr: 'اتفاقية السرية',
        content: 'All client information and recovered data remain confidential. NDAs available upon request. We do not disclose client information except as required by law.',
        contentAr: 'تظل جميع معلومات العميل والبيانات المستردة سرية. اتفاقيات عدم الإفصاح متاحة عند الطلب. لا نفصح عن معلومات العميل إلا حسب ما يقتضيه القانون.'
      },
      {
        title: 'Governing Law',
        titleAr: 'القانون الحاكم',
        content: 'These terms are governed by the laws of the Sultanate of Oman. Disputes shall be resolved in Omani courts. Both parties agree to Muscat jurisdiction.',
        contentAr: 'تخضع هذه الشروط لقوانين سلطنة عُمان. يتم حل النزاعات في المحاكم العمانية. يوافق الطرفان على اختصاص مسقط.'
      }
    ]
  }
};

export default function Policy() {
  const { isRTL } = useLanguage();

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Policies - Data Security & Terms | Space Data Recovery';
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Comprehensive data security policy and terms & conditions for Space Data Recovery in Oman. ISO-certified procedures, PDPL/GDPR compliant, strict confidentiality.');
    } else {
      const meta = document.createElement('meta');
      meta.name = 'description';
      meta.content = 'Comprehensive data security policy and terms & conditions for Space Data Recovery in Oman. ISO-certified procedures, PDPL/GDPR compliant, strict confidentiality.';
      document.head.appendChild(meta);
    }
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-gray-50" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-purple-800 pt-40 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00eiIvPjwvZz48L2c+PC9zdmc+')] " />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            className="max-w-4xl mx-auto text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-blue-100 text-sm mb-6">
              <Scale className="w-4 h-4" />
              {isRTL ? 'السياسات والشروط' : 'Policies & Terms'}
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              {isRTL ? 'سياساتنا وشروطنا' : 'Our Policies & Terms'}
            </h1>
            
            <p className="text-blue-100 text-lg max-w-2xl mx-auto">
              {isRTL 
                ? 'الشفافية والأمان والامتثال في جوهر عملياتنا'
                : 'Transparency, security, and compliance at the core of our operations'}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Important Notice */}
      <section className="container mx-auto px-4 -mt-8 relative z-20">
        <motion.div 
          className="max-w-5xl mx-auto bg-amber-50 border-2 border-amber-200 rounded-2xl p-6 flex items-start gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <AlertCircle className="w-6 h-6 text-amber-600 flex-shrink-0 mt-1" />
          <div>
            <h3 className="font-bold text-amber-900 mb-2">
              {isRTL ? 'إشعار مهم' : 'Important Notice'}
            </h3>
            <p className="text-amber-800 text-sm leading-relaxed">
              {isRTL 
                ? 'بتقديم جهازك إلى Space Data Recovery، فإنك توافق على الالتزام بالسياسات والشروط الموضحة أدناه. يرجى قراءتها بعناية قبل المتابعة.'
                : 'By submitting your device to Space Data Recovery, you agree to abide by the policies and terms outlined below. Please read them carefully before proceeding.'}
            </p>
          </div>
        </motion.div>
      </section>

      {/* Policy Grid */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-8">
          {/* Data Security Policy */}
          <motion.div
            className="bg-white rounded-3xl shadow-xl overflow-hidden"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-8 text-white">
              <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mb-4">
                <Shield className="w-7 h-7" />
              </div>
              <h2 className="text-3xl font-bold mb-2">
                {isRTL ? policyContent.security.titleAr : policyContent.security.title}
              </h2>
              <p className="text-blue-100">
                {isRTL 
                  ? 'حماية بياناتك هي أولويتنا القصوى'
                  : 'Your data protection is our highest priority'}
              </p>
            </div>
            
            <div className="p-8 space-y-6">
              {policyContent.security.sections.map((section, index) => (
                <motion.div 
                  key={index}
                  className="border-l-4 border-blue-500 pl-6 py-2"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                >
                  <h3 className="font-bold text-gray-900 mb-2 text-lg">
                    {isRTL ? section.titleAr : section.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-sm">
                    {isRTL ? section.contentAr : section.content}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Terms & Conditions */}
          <motion.div
            className="bg-white rounded-3xl shadow-xl overflow-hidden"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="bg-gradient-to-r from-purple-600 to-purple-700 p-8 text-white">
              <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mb-4">
                <FileText className="w-7 h-7" />
              </div>
              <h2 className="text-3xl font-bold mb-2">
                {isRTL ? policyContent.terms.titleAr : policyContent.terms.title}
              </h2>
              <p className="text-purple-100">
                {isRTL 
                  ? 'فهم حقوقك ومسؤولياتنا'
                  : 'Understanding your rights and our responsibilities'}
              </p>
            </div>
            
            <div className="p-8 space-y-6">
              {policyContent.terms.sections.map((section, index) => (
                <motion.div 
                  key={index}
                  className="border-l-4 border-purple-500 pl-6 py-2"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                >
                  <h3 className="font-bold text-gray-900 mb-2 text-lg">
                    {isRTL ? section.titleAr : section.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-sm">
                    {isRTL ? section.contentAr : section.content}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="container mx-auto px-4 pb-20">
        <motion.div
          className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="bg-white rounded-2xl p-6 text-center shadow-lg">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Lock className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">
              {isRTL ? 'ISO معتمد' : 'ISO Certified'}
            </h3>
            <p className="text-gray-600 text-sm">
              {isRTL 
                ? 'مرفق الفئة 100 المعتمد'
                : 'Class 100 Certified Facility'}
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 text-center shadow-lg">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Eye className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">
              {isRTL ? 'متوافق مع PDPL/GDPR' : 'PDPL/GDPR Compliant'}
            </h3>
            <p className="text-gray-600 text-sm">
              {isRTL 
                ? 'حماية البيانات الكاملة'
                : 'Full Data Protection'}
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 text-center shadow-lg">
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">
              {isRTL ? 'سرية 100%' : '100% Confidential'}
            </h3>
            <p className="text-gray-600 text-sm">
              {isRTL 
                ? 'يتوفر NDA'
                : 'NDA Available'}
            </p>
          </div>
        </motion.div>
      </section>

      {/* Contact Footer */}
      <section className="bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div
              className="bg-white/5 backdrop-blur-lg rounded-3xl border border-white/10 overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 px-8 py-6 border-b border-white/10">
                <h3 className="text-2xl font-bold text-white text-center">
                  {isRTL ? 'أسئلة حول سياساتنا؟' : 'Questions About Our Policies?'}
                </h3>
                <p className="text-blue-200 text-center mt-2">
                  {isRTL 
                    ? 'فريقنا متاح للإجابة على أي أسئلة أو مخاوف'
                    : 'Our team is available to answer any questions or concerns'}
                </p>
              </div>
              
              <div className="p-8">
                <div className="grid md:grid-cols-2 gap-6">
                  <a 
                    href="tel:+96896312346"
                    className="flex items-center gap-4 p-6 bg-white/5 hover:bg-white/10 rounded-2xl border border-white/10 hover:border-blue-500/50 transition-all group"
                  >
                    <div className="w-14 h-14 rounded-full bg-blue-500/20 flex items-center justify-center group-hover:bg-blue-500/30 transition-colors">
                      <Phone className="w-7 h-7 text-blue-400" />
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm mb-1">{isRTL ? 'اتصل بنا' : 'Call Us'}</p>
                      <p className="text-white font-semibold">+968 963 12346</p>
                    </div>
                  </a>

                  <a 
                    href="mailto:info@spacedatarecovery.com"
                    className="flex items-center gap-4 p-6 bg-white/5 hover:bg-white/10 rounded-2xl border border-white/10 hover:border-purple-500/50 transition-all group"
                  >
                    <div className="w-14 h-14 rounded-full bg-purple-500/20 flex items-center justify-center group-hover:bg-purple-500/30 transition-colors">
                      <Mail className="w-7 h-7 text-purple-400" />
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm mb-1">{isRTL ? 'راسلنا' : 'Email Us'}</p>
                      <p className="text-white font-semibold text-sm">info@spacedatarecovery.com</p>
                    </div>
                  </a>
                </div>

                <div className="mt-6 pt-6 border-t border-white/10 text-center">
                  <p className="text-gray-400 text-sm">
                    {isRTL ? 'آخر تحديث: يناير 2025' : 'Last Updated: January 2025'}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}