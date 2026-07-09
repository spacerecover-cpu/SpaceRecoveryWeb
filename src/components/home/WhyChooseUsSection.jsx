import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../common/LanguageContext';
import { Shield, Clock, Lock, UserCheck, Target, DollarSign } from 'lucide-react';
import StatsBar from '../common/StatsBar';

const reasons = [
  {
    icon: UserCheck,
    title: "Expert Certified Team",
    titleAr: "فريق خبراء معتمد",
    description: "Our technicians are highly trained and certified in the latest data recovery techniques.",
    descriptionAr: "فنيونا مدربون ومعتمدون بأحدث تقنيات استعادة البيانات.",
    color: "from-blue-500 to-blue-600",
    image: "https://media.base44.com/images/public/692c780a967ac9ebd28b7a0e/ed2c9c8b8_generated_image.png"
  },
  {
    icon: Shield,
    title: "ISO Certified Lab",
    titleAr: "مختبر معتمد ISO",
    description: "State-of-the-art clean room facility meeting international standards for data recovery.",
    descriptionAr: "مرفق غرفة نظيفة حديث يلبي المعايير الدولية لاستعادة البيانات.",
    color: "from-purple-500 to-purple-600",
    image: "https://media.base44.com/images/public/692c780a967ac9ebd28b7a0e/2c8a454f0_generated_image.png"
  },
  {
    icon: Lock,
    title: "100% Secure & Confidential",
    titleAr: "آمن وسري 100%",
    description: "Your data privacy and security are our top priority with strict protocols.",
    descriptionAr: "خصوصية بياناتك وأمنها هي أولويتنا القصوى مع بروتوكولات صارمة.",
    color: "from-green-500 to-green-600",
    image: "https://media.base44.com/images/public/692c780a967ac9ebd28b7a0e/90d3a73b9_generated_image.png"
  },
  {
    icon: Target,
    title: "96% Success Rate",
    titleAr: "نسبة نجاح 96%",
    description: "Proven track record of successfully recovering data from complex cases.",
    descriptionAr: "سجل حافل بالنجاح في استعادة البيانات من حالات معقدة.",
    color: "from-red-500 to-red-600",
    image: "https://media.base44.com/images/public/692c780a967ac9ebd28b7a0e/07f60e2dc_generated_image.png"
  },
  {
    icon: Clock,
    title: "Fast Turnaround",
    titleAr: "سرعة الإنجاز",
    description: "Quick evaluation within 24 hours and efficient recovery process.",
    descriptionAr: "تقييم سريع خلال 24 ساعة وعملية استعادة فعالة.",
    color: "from-orange-500 to-orange-600",
    image: "https://media.base44.com/images/public/692c780a967ac9ebd28b7a0e/eb5b10495_generated_image.png"
  },
  {
    icon: DollarSign,
    title: "No Data - No Fee",
    titleAr: "لا بيانات - لا رسوم",
    description: "You only pay if we successfully recover your valuable data.",
    descriptionAr: "تدفع فقط إذا نجحنا في استعادة بياناتك القيمة.",
    color: "from-cyan-500 to-cyan-600",
    image: "https://media.base44.com/images/public/692c780a967ac9ebd28b7a0e/d67992da5_generated_image.png"
  },
];

export default function WhyChooseUsSection() {
  const { isRTL } = useLanguage();

  return (
    <section className="py-20 bg-white" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-4">
            {isRTL ? "لماذا نحن" : "Why Us"}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {isRTL ? "لماذا تختار Space Data Recovery؟" : "Why Choose Space Data Recovery?"}
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {isRTL 
              ? "نحن الخيار الأول في عُمان لاستعادة البيانات بخبرة تزيد عن 10 سنوات"
              : "Oman's #1 choice for data recovery with over 10 years of expertise"}
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              className="group relative bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              {/* Photo */}
              <div className="relative h-40 overflow-hidden">
                <img
                  src={reason.image}
                  alt={isRTL ? reason.titleAr : reason.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className={`absolute inset-0 bg-gradient-to-br ${reason.color} opacity-25 mix-blend-multiply`} />
                <div className="absolute inset-0 bg-gradient-to-t from-white via-white/10 to-transparent" />
              </div>

              <div className="p-6">
                {/* Icon (overlapping) */}
                <div className={`relative -mt-12 mb-4 w-14 h-14 bg-gradient-to-br ${reason.color} rounded-xl flex items-center justify-center ring-4 ring-white shadow-lg group-hover:scale-110 transition-transform`}>
                  <reason.icon className="w-7 h-7 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                  {isRTL ? reason.titleAr : reason.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {isRTL ? reason.descriptionAr : reason.description}
                </p>

                {/* Decorative Element */}
                <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${reason.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left`} />
              </div>
            </motion.div>
          ))}
        </div>

      </div>
      
      {/* Full-Width Stats Bar */}
      <div className="mt-16">
        <StatsBar />
      </div>
    </section>
  );
}