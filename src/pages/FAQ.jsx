import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Search, HelpCircle, MessageCircle, Grid3X3, Settings, RotateCcw, HardDrive, Cpu, Server, Smartphone, MemoryStick, Shield, Lock, Zap, Database, Scale, DollarSign, Eye } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { useLanguage } from '../components/common/LanguageContext';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import ReactMarkdown from 'react-markdown';

const faqCategories = [
  { id: 'all',                   label: 'All',                   labelAr: 'الكل',                    icon: Grid3X3,    color: '#6366F1', bg: '#EEF2FF' },
  { id: 'general-services',      label: 'General Services',      labelAr: 'الخدمات العامة',            icon: Settings,   color: '#3B82F6', bg: '#EFF6FF' },
  { id: 'general-process',       label: 'Recovery Process',      labelAr: 'عملية الاسترداد',           icon: RotateCcw,  color: '#8B5CF6', bg: '#F5F3FF' },
  { id: 'hdd-recovery',          label: 'HDD Recovery',          labelAr: 'استعادة القرص الصلب',       icon: HardDrive,  color: '#EF4444', bg: '#FEF2F2' },
  { id: 'ssd-recovery',          label: 'SSD Recovery',          labelAr: 'استعادة SSD',               icon: Cpu,        color: '#F97316', bg: '#FFF7ED' },
  { id: 'raid-recovery',         label: 'RAID Recovery',         labelAr: 'استعادة RAID',              icon: Server,     color: '#06B6D4', bg: '#ECFEFF' },
  { id: 'mobile-recovery',       label: 'Mobile Recovery',       labelAr: 'استعادة الهواتف',           icon: Smartphone, color: '#22C55E', bg: '#F0FDF4' },
  { id: 'memory-card-recovery',  label: 'Memory Recovery',       labelAr: 'استعادة بطاقات الذاكرة',    icon: MemoryStick,color: '#A855F7', bg: '#FAF5FF' },
  { id: 'encryption-recovery',   label: 'Encryption Issues',     labelAr: 'مشاكل التشفير',             icon: Lock,       color: '#F59E0B', bg: '#FFFBEB' },
  { id: 'advanced-techniques',   label: 'Advanced Techniques',   labelAr: 'تقنيات متقدمة',             icon: Zap,        color: '#64748B', bg: '#F1F5F9' },
  { id: 'forensics',             label: 'Digital Forensics',     labelAr: 'الطب الشرعي الرقمي',        icon: Scale,      color: '#10B981', bg: '#ECFDF5' },
  { id: 'pricing',               label: 'Pricing',               labelAr: 'الأسعار',                   icon: DollarSign, color: '#EC4899', bg: '#FDF2F8' },
  { id: 'security-privacy',      label: 'Security & Privacy',    labelAr: 'الأمان والخصوصية',          icon: Eye,        color: '#EF4444', bg: '#FEF2F2' },
];

// Map category id -> stripe color
const categoryColors = {
  'all':                  '#6366F1',
  'general-services':     '#3B82F6',
  'general-process':      '#8B5CF6',
  'hdd-recovery':         '#EF4444',
  'ssd-recovery':         '#F97316',
  'raid-recovery':        '#06B6D4',
  'mobile-recovery':      '#22C55E',
  'memory-card-recovery': '#A855F7',
  'encryption-recovery':  '#F59E0B',
  'advanced-techniques':  '#64748B',
  'forensics':            '#10B981',
  'pricing':              '#EC4899',
  'security-privacy':     '#EF4444',
};

const faqs = [
  {
    category: 'general-services',
    question: 'What are your working hours?',
    questionAr: 'ما هي ساعات العمل؟',
    answer: 'We are open Sunday to Thursday from 9:00 AM to 8:00 PM, Saturday from 10:00 AM to 8:00 PM. We are closed on Fridays and public holidays. For emergencies, we are available 24/7.',
    answerAr: 'نحن مفتوحون من الأحد إلى الخميس من 9:00 صباحًا إلى 8:00 مساءً، السبت من 10:00 صباحًا إلى 8:00 مساءً. نحن مغلقون يوم الجمعة والعطلات الرسمية. للحالات الطارئة، نحن متاحون على مدار الساعة طوال أيام الأسبوع.'
  },
  {
    category: 'general-services',
    question: 'Where are you located?',
    questionAr: 'أين موقعكم؟',
    answer: 'We are located at Office #204, 2nd Floor, Azaiba Mall, Azaiba, Muscat, Oman PC:130. Easily accessible with parking available.',
    answerAr: 'نحن موجودون في مكتب #204، الطابق الثاني، مجمع العذيبة، العذيبة، مسقط، عمان PC:130. سهل الوصول مع توفر مواقف للسيارات.'
  },
  {
    category: 'general-process',
    question: 'What types of devices do you recover data from?',
    questionAr: 'ما أنواع الأجهزة التي تستعيدون البيانات منها؟',
    answer: 'We recover data from all storage media including HDDs, SSDs, RAID servers, NAS devices, memory cards, USB drives, mobile phones (Android & iOS), tablets, laptops, desktops, CCTV/DVR systems, cameras, and more.',
    answerAr: 'نستعيد البيانات من جميع وسائط التخزين بما في ذلك HDDs وSSDs وخوادم RAID وأجهزة NAS وبطاقات الذاكرة ومحركات USB والهواتف المحمولة (Android و iOS) والأجهزة اللوحية وأجهزة الكمبيوتر المحمولة وأجهزة الكمبيوتر المكتبية وأنظمة CCTV/DVR والكاميرات والمزيد.'
  },
  {
    category: 'general-process',
    question: 'How long does data recovery take?',
    questionAr: 'كم من الوقت تستغرق استعادة البيانات؟',
    answer: 'Recovery time varies depending on the complexity of the case. Simple logical recoveries may take 24-48 hours, while complex mechanical failures can take 3-10 business days. We provide time estimates after initial evaluation.',
    answerAr: 'يختلف وقت الاسترداد حسب تعقيد الحالة. قد تستغرق عمليات الاسترداد المنطقية البسيطة 24-48 ساعة، بينما يمكن أن تستغرق الأعطال الميكانيكية المعقدة 3-10 أيام عمل. نقدم تقديرات زمنية بعد التقييم الأولي.'
  },
  {
    category: 'general-process',
    question: 'What is the success rate for data recovery?',
    questionAr: 'ما هو معدل نجاح استعادة البيانات؟',
    answer: 'Our overall success rate is approximately 99% for logical failures and 85-95% for physical failures. Success depends on the extent of damage and whether the device was previously worked on by unqualified personnel.',
    answerAr: 'معدل نجاحنا الإجمالي حوالي 99% للأعطال المنطقية و85-95% للأعطال الفيزيائية. يعتمد النجاح على مدى الضرر وما إذا كان الجهاز قد تم العمل عليه مسبقًا من قبل موظفين غير مؤهلين.'
  },
  {
    category: 'hdd-recovery',
    question: 'Can you recover data from water-damaged devices?',
    questionAr: 'هل يمكنكم استعادة البيانات من الأجهزة المتضررة من الماء؟',
    answer: 'Yes, we can often recover data from water-damaged devices. However, immediate action is critical. Do not attempt to power on the device. Bring it to us as soon as possible for the best chance of recovery.',
    answerAr: 'نعم، يمكننا في كثير من الأحيان استعادة البيانات من الأجهزة المتضررة من الماء. ومع ذلك، فإن اتخاذ إجراء فوري أمر بالغ الأهمية. لا تحاول تشغيل الجهاز. أحضره إلينا في أقرب وقت ممكن للحصول على أفضل فرصة للاسترداد.'
  },
  {
    category: 'encryption-recovery',
    question: 'Can you recover data from ransomware-encrypted files?',
    questionAr: 'هل يمكنكم استعادة البيانات من الملفات المشفرة ببرامج الفدية؟',
    answer: 'In many cases, yes. Our success depends on the type of ransomware and whether decryption tools are available. We have successfully recovered data from many ransomware variants. Contact us immediately if you are affected.',
    answerAr: 'في كثير من الحالات، نعم. يعتمد نجاحنا على نوع برنامج الفدية وما إذا كانت أدوات فك التشفير متاحة. لقد نجحنا في استعادة البيانات من العديد من متغيرات برامج الفدية. اتصل بنا فورًا إذا كنت متأثرًا.'
  },
  {
    category: 'pricing',
    question: 'How much does data recovery cost?',
    questionAr: 'كم تكلفة استعادة البيانات؟',
    answer: 'Costs vary based on the type of failure, storage capacity, and complexity. We provide a quick evaluation and fixed quote before any work begins. Prices typically range from 30 to 300+ OMR depending on the case.',
    answerAr: 'تختلف التكاليف بناءً على نوع العطل وسعة التخزين والتعقيد. نقدم تقييمًا مجانيًا وعرض سعر ثابت قبل بدء أي عمل. تتراوح الأسعار عادة من 30 إلى 300+ ريال عماني حسب الحالة.'
  },
  {
    category: 'pricing',
    question: 'What does "No Data - No Fee" mean?',
    questionAr: 'ماذا يعني "لا بيانات - لا رسوم"؟',
    answer: 'Our No Data - No Fee guarantee means you only pay if we successfully recover your data. If we cannot recover your important files, you pay nothing. This ensures you have zero financial risk.',
    answerAr: 'ضماننا "لا بيانات - لا رسوم" يعني أنك تدفع فقط إذا نجحنا في استعادة بياناتك. إذا لم نتمكن من استعادة ملفاتك المهمة، فلن تدفع شيئًا. هذا يضمن عدم وجود مخاطر مالية عليك.'
  },
  {
    category: 'pricing',
    question: 'Do you offer emergency services?',
    questionAr: 'هل تقدمون خدمات الطوارئ؟',
    answer: 'Yes, we offer 24/7 emergency services for critical cases. Emergency services are available at an additional fee and are prioritized for immediate attention.',
    answerAr: 'نعم، نقدم خدمات طوارئ على مدار الساعة طوال أيام الأسبوع للحالات الحرجة. خدمات الطوارئ متاحة برسوم إضافية ويتم تحديد أولويتها للاهتمام الفوري.'
  },
  {
    category: 'security-privacy',
    question: 'How do you ensure data privacy and security?',
    questionAr: 'كيف تضمنون خصوصية البيانات وأمانها؟',
    answer: 'We maintain strict confidentiality protocols. All work is done in isolated environments, staff sign NDAs, and we follow GDPR-compliant data handling procedures. Your data is never shared with third parties.',
    answerAr: 'نحافظ على بروتوكولات سرية صارمة. يتم تنفيذ جميع الأعمال في بيئات معزولة، ويوقع الموظفون على اتفاقيات عدم الإفصاح، ونتبع إجراءات التعامل مع البيانات المتوافقة مع GDPR. لا تتم مشاركة بياناتك أبدًا مع أطراف ثالثة.'
  },
  {
    category: 'security-privacy',
    question: 'Do you offer secure data destruction services?',
    questionAr: 'هل تقدمون خدمات إتلاف البيانات الآمنة؟',
    answer: 'Yes, we offer certified data destruction services including secure wiping (DoD 5220.22-M standard) and physical destruction. We provide certificates of destruction for compliance purposes.',
    answerAr: 'نعم، نقدم خدمات إتلاف بيانات معتمدة بما في ذلك المسح الآمن (معيار DoD 5220.22-M) والتدمير المادي. نقدم شهادات إتلاف لأغراض الامتثال.'
  },
  {
    category: 'forensics',
    question: 'What digital forensics services do you offer?',
    questionAr: 'ما هي خدمات الطب الشرعي الرقمي التي تقدمونها؟',
    answer: 'We offer comprehensive digital forensics including evidence acquisition, preservation, analysis, and expert witness testimony. Our services are court-admissible and follow strict chain-of-custody procedures.',
    answerAr: 'نقدم خدمات الطب الشرعي الرقمي الشاملة بما في ذلك الحصول على الأدلة والحفظ والتحليل وشهادة الخبراء. خدماتنا مقبولة في المحكمة وتتبع إجراءات سلسلة الحفظ الصارمة.'
  },
  {
    category: 'forensics',
    question: 'Can your forensic reports be used in court?',
    questionAr: 'هل يمكن استخدام تقاريركم الجنائية في المحكمة؟',
    answer: 'Yes, our forensic reports are prepared to be court-admissible. We maintain proper chain of custody documentation and our certified examiners can provide expert witness testimony if required.',
    answerAr: 'نعم، يتم إعداد تقاريرنا الجنائية لتكون مقبولة في المحكمة. نحافظ على توثيق سلسلة الحفظ المناسب ويمكن لفاحصينا المعتمدين تقديم شهادة خبراء إذا لزم الأمر.'
  }
];

export default function FAQ() {
  const { isRTL } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('all');
  const [openFaq, setOpenFaq] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const { data: dbFaqs = [] } = useQuery({
    queryKey: ['faqs'],
    queryFn: () => base44.entities.FAQ.list('order', 100),
  });

  useEffect(() => {
    document.title = 'FAQ - Data Recovery Questions Answered | Space Data Recovery Muscat, Oman';
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Answers to common data recovery questions in Oman — costs, timelines, success rates, ransomware, RAID, mobile & more. No Data – No Fee. Located in Azaiba Mall, Muscat.');
    } else {
      const meta = document.createElement('meta');
      meta.name = 'description';
      meta.content = 'Answers to common data recovery questions in Oman — costs, timelines, success rates, ransomware, RAID, mobile & more. No Data – No Fee. Located in Azaiba Mall, Muscat.';
      document.head.appendChild(meta);
    }
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', 'https://www.spacedatarecovery.com/FAQ');
  }, []);

  const allFaqs = [...faqs, ...dbFaqs.map(faq => ({
    category: faq.category,
    question: faq.question,
    questionAr: faq.question_ar || faq.question,
    answer: faq.answer,
    answerAr: faq.answer_ar || faq.answer,
  }))];

  const filteredFaqs = allFaqs.filter(faq => {
    const matchesCategory = activeCategory === 'all' || faq.category === activeCategory;
    const lowerSearchTerm = searchTerm.toLowerCase();
    const matchesSearch = searchTerm === '' ||
      faq.question.toLowerCase().includes(lowerSearchTerm) ||
      faq.answer.toLowerCase().includes(lowerSearchTerm) ||
      (faq.questionAr && faq.questionAr.toLowerCase().includes(lowerSearchTerm)) ||
      (faq.answerAr && faq.answerAr.toLowerCase().includes(lowerSearchTerm));
    return matchesCategory && matchesSearch;
  });

  const faqSchemaData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": filteredFaqs.map(faq => ({
      "@type": "Question",
      "name": isRTL ? faq.questionAr : faq.question,
      "acceptedAnswer": { "@type": "Answer", "text": isRTL ? faq.answerAr : faq.answer }
    }))
  };

  const getStripeColor = (category) => categoryColors[category] || '#6366F1';

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-20" dir={isRTL ? 'rtl' : 'ltr'}>
      <script type="application/ld+json">{JSON.stringify(faqSchemaData)}</script>

      {/* ── Hero ── */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 py-16">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-blue-200 text-sm mb-6"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          >
            <HelpCircle className="w-4 h-4" />
            {isRTL ? 'مركز المساعدة' : 'Help Center'}
          </motion.div>
          <motion.h1
            className="text-4xl md:text-5xl font-bold text-white mb-4"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          >
            {isRTL ? 'الأسئلة الشائعة' : 'Frequently Asked Questions'}
          </motion.h1>
          <motion.p
            className="text-blue-100 text-lg max-w-2xl mx-auto mb-8"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          >
            {isRTL
              ? 'إجابات على الأسئلة الأكثر شيوعًا حول خدماتنا'
              : 'Answers to the most common questions about our services'}
          </motion.p>
          {/* Search bar */}
          <motion.div
            className="relative max-w-md mx-auto"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          >
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={isRTL ? 'ابحث في الأسئلة...' : 'Search questions...'}
              className="w-full pl-11 pr-4 py-3 rounded-xl bg-white text-gray-700 text-sm outline-none shadow-lg placeholder-gray-400"
            />
          </motion.div>
        </div>
      </section>

      {/* ── Category chip grid (2 rows) ── */}
      <section className="container mx-auto px-4 max-w-5xl mt-10 mb-8">
        <div className="flex flex-col items-center gap-2">
          <div className="flex flex-wrap justify-center gap-2">
            {faqCategories.slice(0, 7).map((cat) => {
              const Icon = cat.icon;
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all border"
                  style={{
                    background: isActive ? cat.color : cat.bg,
                    color: isActive ? '#fff' : cat.color,
                    borderColor: isActive ? cat.color : 'transparent',
                  }}
                >
                  <Icon className="w-3.5 h-3.5 flex-shrink-0" />
                  {isRTL ? cat.labelAr : cat.label}
                </button>
              );
            })}
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            {faqCategories.slice(7).map((cat) => {
              const Icon = cat.icon;
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all border"
                  style={{
                    background: isActive ? cat.color : cat.bg,
                    color: isActive ? '#fff' : cat.color,
                    borderColor: isActive ? cat.color : 'transparent',
                  }}
                >
                  <Icon className="w-3.5 h-3.5 flex-shrink-0" />
                  {isRTL ? cat.labelAr : cat.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── FAQ List ── */}
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {filteredFaqs.map((faq, index) => {
            const stripeColor = getStripeColor(faq.category);
            const isOpen = openFaq === index;
            return (
              <motion.article
                key={index}
                className="bg-white rounded-xl overflow-hidden shadow-sm"
                style={{ borderLeft: `4px solid ${stripeColor}` }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.03 }}
                itemScope
                itemProp="mainEntity"
                itemType="https://schema.org/Question"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                  className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-gray-50 transition-colors"
                  aria-expanded={isOpen}
                >
                  <h3 className="font-semibold text-gray-900 pr-4 text-sm leading-snug" itemProp="name">
                    {isRTL ? faq.questionAr : faq.question}
                  </h3>
                  <ChevronDown
                    className="w-5 h-5 flex-shrink-0 transition-transform duration-200"
                    style={{ color: stripeColor, transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                  />
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      itemScope
                      itemProp="acceptedAnswer"
                      itemType="https://schema.org/Answer"
                    >
                      <div
                        className="px-5 pb-5 text-gray-600 text-sm leading-relaxed"
                        style={{ background: `${stripeColor}08` }}
                        itemProp="text"
                      >
                        <ReactMarkdown
                          components={{
                            ul: ({node, ...props}) => <ul className="list-disc pl-5 space-y-1 my-2" {...props} />,
                            ol: ({node, ...props}) => <ol className="list-decimal pl-5 space-y-1 my-2" {...props} />,
                            li: ({node, ...props}) => <li className="text-gray-600" {...props} />,
                            p:  ({node, ...props}) => <p className="mb-2 text-gray-600" {...props} />,
                            strong: ({node, ...props}) => <strong className="font-semibold text-gray-800" {...props} />,
                          }}
                        >
                          {isRTL ? faq.answerAr : faq.answer}
                        </ReactMarkdown>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}

          {filteredFaqs.length === 0 && (
            <div className="text-center py-16 text-gray-400">
              <HelpCircle className="w-12 h-12 mx-auto mb-3 opacity-30" />
              <p>{isRTL ? 'لا توجد نتائج' : 'No results found'}</p>
            </div>
          )}
        </div>

        {/* ── Contact CTA ── */}
        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <p className="text-gray-500 mb-4 text-sm">
            {isRTL ? 'لم تجد إجابتك؟' : "Didn't find your answer?"}
          </p>
          <a
            href="https://api.whatsapp.com/send?phone=96896312347"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white font-semibold text-sm transition-all hover:-translate-y-0.5 shadow-lg"
            style={{ background: 'linear-gradient(135deg, #22C55E, #16A34A)' }}
          >
            <MessageCircle className="w-4 h-4" />
            {isRTL ? 'تواصل معنا عبر واتساب' : 'Chat with us on WhatsApp'}
          </a>
        </motion.div>
      </div>
    </div>
  );
}