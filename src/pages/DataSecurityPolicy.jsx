import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Shield, Lock, Eye, FileCheck, Server, Users, Trash2, AlertTriangle, ChevronRight, Phone, Mail } from 'lucide-react';
import { useLanguage } from '../components/common/LanguageContext';

const sections = [
  {
    id: 'confidentiality',
    icon: Lock,
    color: 'blue',
    title: 'Confidentiality & Privacy Standards',
    titleAr: 'معايير السرية والخصوصية',
    items: [
      { en: 'All staff members sign comprehensive Non-Disclosure Agreements (NDAs)', ar: 'جميع أعضاء الفريق يوقعون اتفاقيات عدم إفصاح شاملة' },
      { en: 'Access to client data is strictly limited to authorized technicians on the case', ar: 'الوصول إلى بيانات العميل مقتصر على الفنيين المصرح لهم بالعمل على القضية' },
      { en: 'Client information is never shared with third parties without explicit written consent', ar: 'لا يتم مشاركة معلومات العميل مع أطراف ثالثة دون موافقة كتابية صريحة' },
      { en: 'All case communications are encrypted end-to-end', ar: 'جميع اتصالات القضايا مشفرة من طرف إلى طرف' },
    ]
  },
  {
    id: 'chain-of-custody',
    icon: FileCheck,
    color: 'indigo',
    title: 'Chain of Custody Procedures',
    titleAr: 'إجراءات سلسلة الحفظ',
    items: [
      { en: 'Every device is logged upon receipt with timestamped condition documentation', ar: 'يتم تسجيل كل جهاز عند الاستلام مع توثيق مؤرخ للحالة' },
      { en: 'All handling, transfers, and access events are recorded in a tamper-evident log', ar: 'يتم تسجيل جميع عمليات المناولة والنقل والوصول في سجل محمي من التلاعب' },
      { en: 'Digital forensics cases receive court-admissible custody documentation', ar: 'تتلقى قضايا الطب الشرعي الرقمي وثائق حفظ مقبولة قضائيًا' },
      { en: 'Full audit trails maintained for regulatory compliance', ar: 'مسارات تدقيق كاملة للامتثال التنظيمي' },
    ]
  },
  {
    id: 'evidence',
    icon: Shield,
    color: 'purple',
    title: 'Evidence Handling Rules',
    titleAr: 'قواعد التعامل مع الأدلة',
    items: [
      { en: 'Hardware write-blockers used for all forensic acquisitions — no data alteration risk', ar: 'تُستخدم حواجز الكتابة المادية لجميع عمليات الاستحواذ الجنائي' },
      { en: 'Original evidence is preserved and never directly modified', ar: 'يتم الحفاظ على الأدلة الأصلية وعدم تعديلها مباشرة' },
      { en: 'All forensic copies verified via MD5/SHA-256 cryptographic hash values', ar: 'يتم التحقق من جميع النسخ الجنائية عبر قيم التجزئة التشفيرية MD5/SHA-256' },
      { en: 'Evidence stored in secure, access-controlled and monitored environments', ar: 'يتم تخزين الأدلة في بيئات آمنة خاضعة للرقابة' },
    ]
  },
  {
    id: 'encryption',
    icon: Server,
    color: 'teal',
    title: 'Encryption & Data Security',
    titleAr: 'التشفير وأمان البيانات',
    items: [
      { en: '256-bit AES encryption applied to all data at rest', ar: 'تشفير AES بـ 256 بت لجميع البيانات الثابتة' },
      { en: 'TLS 1.3 encryption enforced for all data in transit', ar: 'تشفير TLS 1.3 لجميع البيانات أثناء النقل' },
      { en: 'Encrypted storage systems across our entire facility', ar: 'أنظمة تخزين مشفرة في منشأتنا بالكامل' },
      { en: 'Secure file transfer protocols (SFTP/HTTPS) for all data deliveries', ar: 'بروتوكولات نقل آمنة (SFTP/HTTPS) لجميع عمليات التسليم' },
    ]
  },
  {
    id: 'clean-room',
    icon: Eye,
    color: 'green',
    title: 'Clean Room & Device Isolation',
    titleAr: 'الغرفة النظيفة وعزل الأجهزة',
    items: [
      { en: 'ISO-certified Class 100 clean room for all mechanical drive operations', ar: 'غرفة نظيفة معتمدة من ISO فئة 100 لجميع عمليات الأقراص الميكانيكية' },
      { en: 'Devices handled in isolated workstations to prevent cross-contamination', ar: 'يتم التعامل مع الأجهزة في محطات عمل معزولة لمنع التلوث المتبادل' },
      { en: 'Air-gapped recovery systems prevent any data leakage over the network', ar: 'أنظمة استرداد معزولة هوائيًا تمنع أي تسريب للبيانات عبر الشبكة' },
      { en: 'Strict access control protocols for the clean room at all times', ar: 'بروتوكولات صارمة للتحكم في الوصول إلى الغرفة النظيفة في جميع الأوقات' },
    ]
  },
  {
    id: 'retention',
    icon: Trash2,
    color: 'orange',
    title: 'Data Retention & Secure Deletion',
    titleAr: 'الاحتفاظ بالبيانات والحذف الآمن',
    items: [
      { en: 'Recovered data retained for 30 days post-delivery for client verification', ar: 'يتم الاحتفاظ بالبيانات المستردة لمدة 30 يومًا بعد التسليم للتحقق' },
      { en: 'Immediate secure deletion available upon explicit client request', ar: 'الحذف الآمن الفوري متاح بطلب صريح من العميل' },
      { en: 'Deletion follows DoD 5220.22-M and NIST 800-88 standards', ar: 'يتبع الحذف معايير DoD 5220.22-M وNIST 800-88' },
      { en: 'Certificates of Data Destruction issued upon request', ar: 'يتم إصدار شهادات إتلاف البيانات عند الطلب' },
      { en: 'All temporary working copies securely wiped upon case completion', ar: 'يتم مسح جميع النسخ المؤقتة بأمان عند إتمام القضية' },
    ]
  },
  {
    id: 'compliance',
    icon: AlertTriangle,
    color: 'amber',
    title: 'Regulatory Compliance',
    titleAr: 'الامتثال التنظيمي',
    items: [
      { en: "Full compliance with Oman's Personal Data Protection Law (PDPL)", ar: 'الامتثال الكامل لقانون حماية البيانات الشخصية العُماني (PDPL)' },
      { en: 'Processes aligned with GDPR requirements for international clients', ar: 'عمليات متوافقة مع متطلبات GDPR للعملاء الدوليين' },
      { en: 'Regular internal and external compliance audits conducted', ar: 'تُجرى عمليات تدقيق امتثال داخلية وخارجية منتظمة' },
      { en: 'Data subject rights respected and facilitated on request', ar: 'يتم احترام حقوق موضوع البيانات وتيسيرها عند الطلب' },
      { en: 'Breach notification procedures in place per regulatory requirements', ar: 'إجراءات إخطار الاختراق موجودة وفق المتطلبات التنظيمية' },
    ]
  },
  {
    id: 'staff',
    icon: Users,
    color: 'slate',
    title: 'Employee Training & Access Control',
    titleAr: 'تدريب الموظفين والتحكم في الوصول',
    items: [
      { en: 'All employees complete mandatory security awareness training upon onboarding', ar: 'يكمل جميع الموظفين تدريب التوعية الأمنية الإلزامي عند التعيين' },
      { en: 'Background and reference checks conducted for all technical personnel', ar: 'يتم إجراء فحوصات الخلفية والمراجع لجميع الكوادر الفنية' },
      { en: 'Role-based access control (RBAC) limits data access to need-to-know basis', ar: 'التحكم في الوصول القائم على الأدوار يحد من الوصول على أساس الحاجة للمعرفة' },
      { en: 'Quarterly security assessments and procedure reviews', ar: 'تقييمات أمنية ربع سنوية ومراجعات الإجراءات' },
    ]
  },
];

const colorMap = {
  blue: { bg: 'bg-blue-50', text: 'text-blue-600', border: 'border-blue-100', dot: 'bg-blue-500', bar: 'bg-blue-500' },
  indigo: { bg: 'bg-indigo-50', text: 'text-indigo-600', border: 'border-indigo-100', dot: 'bg-indigo-500', bar: 'bg-indigo-500' },
  purple: { bg: 'bg-purple-50', text: 'text-purple-600', border: 'border-purple-100', dot: 'bg-purple-500', bar: 'bg-purple-500' },
  teal: { bg: 'bg-teal-50', text: 'text-teal-600', border: 'border-teal-100', dot: 'bg-teal-500', bar: 'bg-teal-500' },
  green: { bg: 'bg-green-50', text: 'text-green-600', border: 'border-green-100', dot: 'bg-green-500', bar: 'bg-green-500' },
  orange: { bg: 'bg-orange-50', text: 'text-orange-600', border: 'border-orange-100', dot: 'bg-orange-500', bar: 'bg-orange-500' },
  amber: { bg: 'bg-amber-50', text: 'text-amber-600', border: 'border-amber-100', dot: 'bg-amber-500', bar: 'bg-amber-500' },
  slate: { bg: 'bg-slate-100', text: 'text-slate-600', border: 'border-slate-200', dot: 'bg-slate-500', bar: 'bg-slate-500' },
};

const trustBadges = [
  { icon: Shield, label: 'ISO 27001', sublabel: 'Information Security' },
  { icon: Lock, label: 'AES-256', sublabel: 'Encryption Standard' },
  { icon: FileCheck, label: 'DoD 5220.22-M', sublabel: 'Deletion Standard' },
  { icon: AlertTriangle, label: 'PDPL / GDPR', sublabel: 'Regulatory Compliance' },
];

export default function DataSecurityPolicy() {
  const { isRTL } = useLanguage();
  const [activeSection, setActiveSection] = useState('confidentiality');

  useEffect(() => {
    const handleScroll = () => {
      for (const s of sections) {
        const el = document.getElementById(`sec-${s.id}`);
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
    document.getElementById(`sec-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-gray-50" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Hero */}
      <div className="bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 pt-40 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-400 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-80 h-80 bg-indigo-400 rounded-full blur-3xl" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/10 border border-white/20 rounded-full text-blue-200 text-xs font-medium mb-6"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Shield className="w-3.5 h-3.5" />
            {isRTL ? 'مستند أمني' : 'Security Document'}
          </motion.div>
          <motion.h1 className="text-4xl md:text-5xl font-bold text-white mb-4"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            {isRTL ? 'سياسة أمان البيانات' : 'Data Security Policy'}
          </motion.h1>
          <motion.p className="text-blue-200 text-lg max-w-xl"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            {isRTL
              ? 'التزامنا الراسخ بحماية بياناتك وخصوصيتك في كل مرحلة.'
              : 'Our unwavering commitment to protecting your data and privacy at every stage.'}
          </motion.p>
          <motion.div className="flex flex-wrap items-center gap-4 mt-6 text-sm text-blue-300"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
            <span>{isRTL ? 'آخر تحديث: يونيو 2025' : 'Last updated: June 2025'}</span>
            <span className="w-1 h-1 bg-blue-500 rounded-full" />
            <span>{isRTL ? `${sections.length} بنود` : `${sections.length} sections`}</span>
          </motion.div>
        </div>
      </div>

      {/* Trust badges */}
      <div className="bg-white border-b border-gray-100">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-wrap justify-center gap-6">
            {trustBadges.map((badge, i) => {
              const Icon = badge.icon;
              return (
                <div key={i} className="flex items-center gap-2.5">
                  <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center">
                    <Icon className="w-4 h-4 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-800">{badge.label}</p>
                    <p className="text-xs text-gray-400">{badge.sublabel}</p>
                  </div>
                </div>
              );
            })}
          </div>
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
                {sections.map((s) => {
                  const c = colorMap[s.color];
                  return (
                    <button key={s.id} onClick={() => scrollTo(s.id)}
                      className={`w-full text-left flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all ${
                        activeSection === s.id
                          ? `${c.bg} ${c.text} font-medium`
                          : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100'
                      }`}>
                      <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${c.dot}`} />
                      <span className="truncate">{isRTL ? s.titleAr : s.title}</span>
                    </button>
                  );
                })}
              </nav>

              {/* Security commitment card */}
              <div className="mt-8 p-4 bg-blue-600 rounded-xl text-white">
                <Shield className="w-6 h-6 mb-2 opacity-80" />
                <p className="text-xs font-semibold mb-1">{isRTL ? 'وعدنا لك' : 'Our Promise'}</p>
                <p className="text-xs text-blue-200 leading-relaxed">
                  {isRTL
                    ? 'بياناتك تعامَل بأعلى مستويات الأمان والسرية.'
                    : 'Your data is handled with the highest standards of security and confidentiality.'}
                </p>
              </div>
            </div>
          </aside>

          {/* Main content */}
          <main className="flex-1 min-w-0">
            {/* Intro */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
              <p className="text-gray-600 leading-relaxed">
                {isRTL
                  ? 'في Space Recovery، ندرك أن البيانات الموكلة إلينا غالبًا ما تكون حساسة وسرية وحيوية لعملياتك. تحدد هذه السياسة نهجنا الشامل لحماية بياناتك طوال عملية الاسترداد والطب الجنائي الرقمي.'
                  : "At Space Recovery, we recognize that data entrusted to us is often sensitive, confidential, and critical to your personal or business operations. This policy outlines our comprehensive approach to protecting your data throughout the recovery and forensics process."}
              </p>
            </div>

            <div className="space-y-6">
              {sections.map((section, index) => {
                const Icon = section.icon;
                const c = colorMap[section.color];
                return (
                  <motion.div
                    id={`sec-${section.id}`}
                    key={section.id}
                    className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden scroll-mt-36"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.04 }}
                  >
                    {/* Section header */}
                    <div className={`flex items-center gap-4 px-6 py-5 border-b border-gray-50`}>
                      <div className={`w-11 h-11 rounded-xl flex items-center justify-center border ${c.bg} ${c.text} ${c.border}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <h2 className="font-semibold text-gray-900 text-base">
                          {isRTL ? section.titleAr : section.title}
                        </h2>
                        <p className="text-xs text-gray-400 mt-0.5">
                          {isRTL ? `البند ${index + 1} من ${sections.length}` : `Section ${index + 1} of ${sections.length}`}
                        </p>
                      </div>
                    </div>

                    {/* Items */}
                    <ul className="px-6 py-5 space-y-3">
                      {section.items.map((item, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm text-gray-600 leading-relaxed">
                          <div className={`w-1.5 h-1.5 rounded-full ${c.dot} flex-shrink-0 mt-1.5`} />
                          {isRTL ? item.ar : item.en}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                );
              })}
            </div>

            {/* Contact CTA */}
            <div className="mt-6 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-8 text-center">
              <Shield className="w-10 h-10 text-white/60 mx-auto mb-4" />
              <h3 className="text-white font-semibold text-lg mb-2">
                {isRTL ? 'أسئلة حول ممارساتنا الأمنية؟' : 'Questions about our security practices?'}
              </h3>
              <p className="text-blue-200 text-sm mb-6">
                {isRTL ? 'تواصل مع مسؤول حماية البيانات لدينا مباشرة.' : 'Contact our Data Protection Officer directly.'}
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <a href="mailto:info@spacedatarecovery.com"
                  className="flex items-center gap-2 px-5 py-2.5 bg-white text-blue-700 rounded-xl font-medium text-sm hover:bg-blue-50 transition-colors">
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

            <p className="text-gray-400 text-xs text-center mt-6 pb-4">
              {isRTL
                ? 'آخر تحديث: يونيو 2025 · هذه السياسة خاضعة للمراجعة الدورية.'
                : 'Last updated: June 2025 · This policy is subject to periodic review and updates.'}
            </p>
          </main>
        </div>
      </div>
    </div>
  );
}