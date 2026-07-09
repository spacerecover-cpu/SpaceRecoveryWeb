import React from 'react';
import { motion } from 'framer-motion';
import { 
  BadgeCheck, Microscope, Shield, Lock, 
  Wrench, Users, DollarSign, Landmark, Building2, Scale, GraduationCap, Building, Monitor, Camera
} from 'lucide-react';
import { useLanguage } from '../common/LanguageContext';

const features = [
  {
    icon: DollarSign,
    title: 'No Data – No Fee',
    titleAr: 'لا بيانات - لا رسوم',
    description: 'Only pay if your data is successfully recovered.',
    descriptionAr: 'ادفع فقط في حالة استرداد بياناتك بنجاح.',
    color: 'from-green-500 to-emerald-600',
    badge: 'FREE',
    image: 'https://media.base44.com/images/public/692c780a967ac9ebd28b7a0e/d67992da5_generated_image.png'
  },
  {
    icon: Microscope,
    title: "Oman's #1 Professional Lab",
    titleAr: 'المختبر المهني #1 في عُمان',
    description: 'Proven recovery success for all major media types.',
    descriptionAr: 'نجاح مثبت في الاسترداد لجميع أنواع الوسائط الرئيسية.',
    color: 'from-blue-500 to-indigo-600',
    image: 'https://media.base44.com/images/public/692c780a967ac9ebd28b7a0e/e334d107f_generated_image.png'
  },
  {
    icon: BadgeCheck,
    title: 'ISO-Certified Clean Room',
    titleAr: 'غرفة نظيفة معتمدة ISO',
    description: 'Class 100 cleanroom for safe handling of damaged devices.',
    descriptionAr: 'غرفة نظيفة من الدرجة 100 للتعامل الآمن مع الأجهزة التالفة.',
    color: 'from-purple-500 to-violet-600',
    image: 'https://media.base44.com/images/public/692c780a967ac9ebd28b7a0e/2c8a454f0_generated_image.png'
  },
  {
    icon: Lock,
    title: '100% Data Privacy',
    titleAr: 'خصوصية البيانات 100%',
    description: 'Strict confidentiality with secure protocols.',
    descriptionAr: 'سرية تامة مع بروتوكولات آمنة.',
    color: 'from-red-500 to-rose-600',
    image: 'https://media.base44.com/images/public/692c780a967ac9ebd28b7a0e/90d3a73b9_generated_image.png'
  },
  {
    icon: Wrench,
    title: 'World-Class Tools',
    titleAr: 'أدوات عالمية المستوى',
    description: 'PC-3000, MRT, Salvation Data, Autopsy & more.',
    descriptionAr: 'PC-3000، MRT، Salvation Data، Autopsy والمزيد.',
    color: 'from-orange-500 to-amber-600',
    image: 'https://media.base44.com/images/public/692c780a967ac9ebd28b7a0e/c0e340d02_generated_image.png'
  },
  {
    icon: Users,
    title: 'Certified Engineers',
    titleAr: 'مهندسون معتمدون',
    description: 'Thousands of complex recoveries completed.',
    descriptionAr: 'آلاف عمليات الاسترداد المعقدة المكتملة.',
    color: 'from-cyan-500 to-teal-600',
    image: 'https://media.base44.com/images/public/692c780a967ac9ebd28b7a0e/ed2c9c8b8_generated_image.png'
  }
];

const stats = [
  { value: '10+', label: 'Years Experience', labelAr: 'سنوات الخبرة' },
  { value: '10K+', label: 'Cases Solved', labelAr: 'حالة تم حلها' },
  { value: '96%', label: 'Success Rate', labelAr: 'نسبة النجاح' },
  { value: '24/7', label: 'Emergency Support', labelAr: 'دعم الطوارئ' },
];

export default function FeaturesSection() {
  const { isRTL } = useLanguage();

  return (
    <section className="py-20 bg-white" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container mx-auto px-4">
        {/* Stats Banner */}
        <motion.div 
          className="bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 rounded-2xl p-6 md:p-8 mb-12 md:mb-16 -mt-8 md:-mt-32 relative z-20 shadow-2xl shadow-blue-600/20"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="text-center"
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <p className="text-3xl md:text-5xl font-bold text-white mb-1">{stat.value}</p>
                <p className="text-blue-200 text-xs md:text-base">{isRTL ? stat.labelAr : stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.span 
            className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            {isRTL ? 'لماذا تختارنا' : 'Why Choose Us'}
          </motion.span>
          <motion.h2 
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            {isRTL ? 'خبرة و ضمان ثقة' : 'Expertise & Trust Guarantees'}
          </motion.h2>
          <motion.p 
            className="text-gray-600 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            {isRTL 
              ? 'نجمع بين التكنولوجيا المتقدمة والخبرة المعتمدة لاستعادة بياناتك بأمان' 
              : 'We combine cutting-edge technology with certified expertise to recover your data safely'}
          </motion.p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="group relative bg-white rounded-2xl border border-gray-100 overflow-hidden hover:border-transparent hover:shadow-xl transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              {/* Photo */}
              <div className="relative h-40 overflow-hidden">
                <img
                  src={feature.image}
                  alt={isRTL ? feature.titleAr : feature.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-25 mix-blend-multiply`} />
                <div className="absolute inset-0 bg-gradient-to-t from-white via-white/5 to-transparent" />
                {/* Badge */}
                {feature.badge && (
                  <span className="absolute top-3 left-3 px-2.5 py-1 bg-white/90 backdrop-blur text-emerald-700 text-xs font-bold rounded-full shadow-sm">
                    {feature.badge}
                  </span>
                )}
              </div>

              <div className="p-6">
                {/* Icon */}
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 -mt-12 ring-4 ring-white relative z-10 group-hover:scale-110 transition-transform`}>
                  <feature.icon className="w-6 h-6 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {isRTL ? feature.titleAr : feature.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {isRTL ? feature.descriptionAr : feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust Banner */}
        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <p className="text-gray-500 mb-4">
            {isRTL ? 'موثوق من قبل المؤسسات الرائدة' : 'Trusted By Leading Organizations'}
          </p>
          <div className="flex flex-wrap justify-center gap-4 md:gap-8 text-gray-400">
            {[
              { name: 'Banks', nameAr: 'البنوك', icon: Landmark, color: 'text-green-500' },
              { name: 'Corporates', nameAr: 'الشركات', icon: Building2, color: 'text-blue-500' },
              { name: 'Law Firms', nameAr: 'مكاتب المحاماة', icon: Scale, color: 'text-purple-500' },
              { name: 'Universities', nameAr: 'الجامعات', icon: GraduationCap, color: 'text-orange-500' },
              { name: 'Government', nameAr: 'الحكومة', icon: Building, color: 'text-red-500' },
              { name: 'IT Providers', nameAr: 'مزودو تكنولوجيا المعلومات', icon: Monitor, color: 'text-cyan-500' },
              { name: 'Photographers', nameAr: 'المصورون', icon: Camera, color: 'text-pink-500' }
            ].map((org, i) => (
              <span key={i} className="flex items-center gap-2">
                <org.icon className={`w-4 h-4 ${org.color}`} />
                {isRTL ? org.nameAr : org.name}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}