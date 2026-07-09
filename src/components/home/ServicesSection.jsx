import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  HardDrive, Shield, Trash2, ArrowRight, CheckCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { createPageUrl } from '@/utils';
import { useLanguage } from '../common/LanguageContext';

const services = [
  {
    icon: HardDrive,
    title: 'Data Recovery',
    titleAr: 'استعادة البيانات',
    description: 'Professional recovery from all storage media including HDDs, SSDs, RAID, NAS, mobile devices, and more.',
    descriptionAr: 'استرداد احترافي من جميع وسائط التخزين بما في ذلك HDDs وSSDs وRAID وNAS والأجهزة المحمولة والمزيد.',
    features: ['HDD & SSD Recovery', 'RAID & Server Recovery', 'Mobile & Memory Card', 'Ransomware Recovery'],
    featuresAr: ['استرداد HDD و SSD', 'استرداد RAID والخوادم', 'الهاتف وبطاقة الذاكرة', 'استرداد برامج الفدية'],
    href: 'DataRecovery',
    iconColor: 'text-blue-600 group-hover:text-white',
    iconBg: 'bg-blue-50 group-hover:bg-blue-600',
    bar: 'from-blue-500 to-blue-600',
    ctaText: 'text-blue-600',
    image: 'https://media.base44.com/images/public/692c780a967ac9ebd28b7a0e/e4ba78df0_generated_image.png',
    featured: true
  },
  {
    icon: Shield,
    title: 'Digital Forensics',
    titleAr: 'الطب الشرعي الرقمي',
    description: 'Court-admissible evidence collection and analysis for legal proceedings and investigations.',
    descriptionAr: 'جمع وتحليل الأدلة المقبولة قضائياً للإجراءات القانونية والتحقيقات.',
    features: ['Evidence Collection', 'Chain of Custody', 'Expert Testimony', 'Incident Response'],
    featuresAr: ['جمع الأدلة', 'سلسلة الحفظ', 'شهادة الخبراء', 'الاستجابة للحوادث'],
    href: 'DigitalForensics',
    iconColor: 'text-purple-600 group-hover:text-white',
    iconBg: 'bg-purple-50 group-hover:bg-purple-600',
    bar: 'from-purple-500 to-purple-600',
    ctaText: 'text-purple-600',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80'
  },
  {
    icon: Trash2,
    title: 'Data Destruction',
    titleAr: 'إتلاف البيانات',
    description: 'Certified data destruction services ensuring complete and permanent data elimination.',
    descriptionAr: 'خدمات إتلاف البيانات المعتمدة التي تضمن إزالة البيانات بشكل كامل ودائم.',
    features: ['Secure Wiping', 'Physical Destruction', 'Certificates Provided', 'Compliance Ready'],
    featuresAr: ['المسح الآمن', 'التدمير المادي', 'شهادات مقدمة', 'جاهز للامتثال'],
    href: 'DataDestruction',
    iconColor: 'text-red-600 group-hover:text-white',
    iconBg: 'bg-red-50 group-hover:bg-red-600',
    bar: 'from-red-500 to-red-600',
    ctaText: 'text-red-600',
    image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=900&q=80'
  }
];

export default function ServicesSection() {
  const { isRTL } = useLanguage();

  return (
    <section className="pb-20 bg-white" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span 
            className="inline-block px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-medium mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            {isRTL ? 'خدماتنا' : 'Our Services'}
          </motion.span>
          <motion.h2 
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            {isRTL ? 'حلول شاملة للبيانات' : 'Comprehensive Data Solutions'}
          </motion.h2>
          <motion.p 
            className="text-gray-600 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            {isRTL 
              ? 'من استعادة البيانات إلى الطب الشرعي الرقمي، نقدم مجموعة كاملة من الخدمات المهنية' 
              : 'From data recovery to digital forensics, we offer a complete suite of professional services'}
          </motion.p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className={`relative group bg-white rounded-2xl border-2 transition-all duration-300 overflow-hidden ${service.featured ? 'border-blue-500 shadow-lg ring-1 ring-blue-200 lg:scale-[1.03] z-10' : 'border-slate-200 hover:border-transparent hover:shadow-xl hover:-translate-y-1'}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              {/* Featured Badge */}
              {service.featured && (
                <div className="absolute top-3 right-3 z-20 px-3 py-1 bg-blue-600 text-white text-xs font-bold rounded-full shadow-lg">
                  {isRTL ? 'الأكثر طلباً' : 'Most Popular'}
                </div>
              )}
              {/* Photo header */}
              <div className="relative h-44 overflow-hidden">
                <img
                  src={service.image}
                  alt={isRTL ? service.titleAr : service.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className={`absolute inset-0 bg-gradient-to-r ${service.bar} opacity-20 mix-blend-multiply`} />
                <div className="absolute inset-0 bg-gradient-to-t from-white via-white/10 to-transparent" />
              </div>

              {/* Icon (overlapping) */}
              <div className={`relative -mt-8 mx-7 w-16 h-16 rounded-2xl ${service.iconBg} flex items-center justify-center ring-4 ring-white transition-colors duration-300`}>
                <service.icon className={`w-8 h-8 ${service.iconColor} transition-colors duration-300`} />
              </div>

              <div className="p-7 pt-4">
                {/* Content */}
                <h3 className="text-xl font-semibold text-slate-900 mb-2.5">
                  {isRTL ? service.titleAr : service.title}
                </h3>
                <p className="text-slate-500 mb-5 text-sm leading-relaxed">
                  {isRTL ? service.descriptionAr : service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2.5 mb-6">
                  {(isRTL ? service.featuresAr : service.features).map((feature, i) => (
                    <li key={i} className="flex items-center gap-2.5 text-sm text-slate-600">
                      <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Link
                  to={createPageUrl(service.href)}
                  className={`inline-flex items-center gap-2 text-sm font-semibold ${service.ctaText}`}
                >
                  {isRTL ? 'اعرف المزيد' : 'Learn More'}
                  <ArrowRight className={`w-4 h-4 transition-transform duration-300 ${isRTL ? 'rotate-180 group-hover:-translate-x-1' : 'group-hover:translate-x-1'}`} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Explore All Services Button */}
        <motion.div 
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700 text-white">
            <Link to={createPageUrl('Services')}>
              {isRTL ? 'استكشاف جميع الخدمات' : 'Explore All Services'}
              <ArrowRight className={`w-5 h-5 ${isRTL ? 'mr-2 rotate-180' : 'ml-2'}`} />
            </Link>
          </Button>
        </motion.div>


      </div>
    </section>
  );
}