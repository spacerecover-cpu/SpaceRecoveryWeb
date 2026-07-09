import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  CheckCircle, XCircle, ArrowRight, Shield, Clock, Award,
  AlertTriangle, Phone, MessageCircle
} from 'lucide-react';
import WorkflowTimeline from '../common/WorkflowTimeline';
import { Button } from '@/components/ui/button';
import { createPageUrl } from '@/utils';
import { useLanguage } from '../common/LanguageContext';

export default function RecoveryPageTemplate({
  title,
  titleAr,
  subtitle,
  subtitleAr,
  icon: Icon,
  color = 'blue',
  symptoms,
  causes,
  process,
  brands,
  doList,
  dontList
}) {
  const { isRTL } = useLanguage();

  const colorClasses = {
    blue: 'from-blue-600 to-blue-800',
    purple: 'from-purple-600 to-purple-800',
    green: 'from-green-600 to-green-800',
    red: 'from-red-600 to-red-800',
    orange: 'from-orange-600 to-orange-800',
  };

  return (
    <div className="pb-20" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Hero */}
      <section className={`bg-gradient-to-br ${colorClasses[color]} pt-40 pb-20`}>
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-white/80 text-sm mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Icon className="w-4 h-4" />
              {isRTL ? 'خدمة استعادة متخصصة' : 'Specialized Recovery Service'}
            </motion.div>
            <motion.h1 
              className="text-4xl md:text-5xl font-bold text-white mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              {isRTL ? titleAr : title}
            </motion.h1>
            <motion.p 
              className="text-xl text-white/80 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              {isRTL ? subtitleAr : subtitle}
            </motion.p>
            <motion.div
              className="flex flex-wrap justify-center gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <div className="flex items-center gap-2 text-white/80">
                <Shield className="w-5 h-5" />
                <span>{isRTL ? 'لا بيانات - لا رسوم' : 'No Data - No Fee'}</span>
              </div>
              <div className="flex items-center gap-2 text-white/80">
                <Clock className="w-5 h-5" />
                <span>{isRTL ? 'تقييم سريع' : 'Quick Evaluation'}</span>
              </div>
              <div className="flex items-center gap-2 text-white/80">
                <Award className="w-5 h-5" />
                <span>{isRTL ? 'غرفة نظيفة معتمدة' : 'ISO Certified Clean Room'}</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Symptoms */}
      {symptoms && symptoms.length > 0 && (
        <section className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              {isRTL ? 'أعراض الفشل' : 'Symptoms of Failure'}
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {symptoms.map((symptom, index) => (
                <motion.div
                  key={index}
                  className="flex items-start gap-3 p-4 bg-red-50 rounded-xl"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                >
                  <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">{symptom}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Causes */}
      {causes && causes.length > 0 && (
        <section className="bg-gray-50 py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                {isRTL ? 'أسباب فقدان البيانات' : 'Common Causes of Data Loss'}
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                {causes.map((cause, index) => (
                  <motion.div
                    key={index}
                    className="flex items-center gap-3 p-4 bg-white rounded-xl border border-gray-100"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <div className="w-2 h-2 rounded-full bg-blue-500" />
                    <span className="text-gray-700">{cause}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Recovery Process */}
      {process && process.length > 0 && (
        <section className="py-20 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
          <div className="container mx-auto px-4">
            <motion.div 
              className="text-center mb-16"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className={`inline-block px-4 py-2 rounded-full bg-gradient-to-r ${colorClasses[color]} text-white text-sm font-medium mb-4`}>
                {isRTL ? 'كيف نعمل' : 'How We Work'}
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                {isRTL ? 'عملية الاسترداد' : 'Recovery Workflow'}
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                {isRTL 
                  ? 'عملية شفافة وآمنة من البداية إلى النهاية'
                  : 'A transparent and secure process from start to finish'}
              </p>
            </motion.div>
            <WorkflowTimeline steps={process} color={color} />
          </div>
        </section>
      )}

      {/* Supported Brands */}
      {brands && brands.length > 0 && (
        <section className="bg-gray-50 py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <motion.div
                className="text-center mb-10"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  {isRTL ? 'العلامات التجارية المدعومة' : 'Supported Brands & Technologies'}
                </h2>
                <p className="text-gray-600">
                  {isRTL ? 'نستعيد البيانات من جميع العلامات التجارية الرائدة' : 'We recover data from all leading brands'}
                </p>
              </motion.div>
              <div className="flex flex-wrap justify-center gap-4">
                {brands.map((brand, index) => (
                  <motion.div
                    key={index}
                    className="group relative"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.03 }}
                    whileHover={{ scale: 1.05, y: -2 }}
                  >
                    <div className="relative px-5 py-3 bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md hover:border-blue-300 transition-all duration-300 overflow-hidden">
                      {/* Gradient overlay on hover */}
                      <div className={`absolute inset-0 bg-gradient-to-br ${colorClasses[color]} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
                      
                      {/* Brand name with icon dot */}
                      <div className="flex items-center gap-2 relative z-10">
                        <div className={`w-2 h-2 rounded-full bg-gradient-to-br ${colorClasses[color]} opacity-60 group-hover:opacity-100 transition-opacity`} />
                        <span className="font-medium text-gray-700 group-hover:text-gray-900 transition-colors">
                          {brand}
                        </span>
                      </div>
                      
                      {/* Bottom accent line */}
                      <div className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r ${colorClasses[color]} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left`} />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Do's and Don'ts */}
      {(doList || dontList) && (
        <section className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">
              {isRTL ? "افعل ولا تفعل" : "Do's & Don'ts"}
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              {doList && (
                <div className="bg-green-50 rounded-2xl p-6">
                  <h3 className="text-lg font-semibold text-green-800 mb-4 flex items-center gap-2">
                    <CheckCircle className="w-5 h-5" />
                    {isRTL ? 'افعل' : "Do's"}
                  </h3>
                  <ul className="space-y-3">
                    {doList.map((item, index) => (
                      <li key={index} className="flex items-start gap-2 text-green-700">
                        <CheckCircle className="w-4 h-4 mt-1 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {dontList && (
                <div className="bg-red-50 rounded-2xl p-6">
                  <h3 className="text-lg font-semibold text-red-800 mb-4 flex items-center gap-2">
                    <XCircle className="w-5 h-5" />
                    {isRTL ? 'لا تفعل' : "Don'ts"}
                  </h3>
                  <ul className="space-y-3">
                    {dontList.map((item, index) => (
                      <li key={index} className="flex items-start gap-2 text-red-700">
                        <XCircle className="w-4 h-4 mt-1 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="container mx-auto px-4 py-8">
        <motion.div
          className={`bg-gradient-to-r ${colorClasses[color]} rounded-2xl p-12`}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              {isRTL ? 'هل تحتاج إلى استعادة بياناتك؟' : 'Need Your Data Recovered?'}
            </h2>
            <p className="text-white/80 mb-8">
              {isRTL 
                ? 'احصل على تقييم سريع اليوم. ادفع فقط إذا استعدنا بياناتك.'
                : 'Get a quick evaluation today. Only pay if we recover your data.'}
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button asChild size="lg" className="bg-white text-gray-900 hover:bg-gray-100">
                <Link to={createPageUrl('Contact')}>
                  {isRTL ? 'تقييم سريع' : 'Quick Evaluation'}
                  <ArrowRight className={`w-5 h-5 ${isRTL ? 'mr-2 rotate-180' : 'ml-2'}`} />
                </Link>
              </Button>
              <a
                href="https://api.whatsapp.com/send?phone=96896312346"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-lg font-medium transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp
              </a>
              <a
                href="tel:+96896312346"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white/20 hover:bg-white/30 text-white rounded-lg font-medium transition-colors"
              >
                <Phone className="w-5 h-5" />
                +968 963 12346
              </a>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}