import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Phone, MessageCircle, ArrowRight, Clock, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { createPageUrl } from '@/utils';
import { useLanguage } from '../common/LanguageContext';

export default function CTASection() {
  const { isRTL } = useLanguage();

  return (
    <section className="py-20 bg-white" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container mx-auto px-4">
        <motion.div
          className="relative rounded-3xl overflow-hidden"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {/* Background */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800" />
          <div className="absolute inset-0 opacity-50" style={{backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")"}} />
          
          <div className="relative z-10 px-8 py-16 md:px-16 md:py-20">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* Content */}
              <div>
                <motion.div
                  className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-white/80 text-sm mb-6"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  <Shield className="w-4 h-4" />
                  {isRTL ? 'لا بيانات - لا رسوم' : 'No Data - No Fee'}
                </motion.div>

                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                  {isRTL 
                    ? 'هل فقدت بيانات مهمة؟ نحن هنا للمساعدة!' 
                    : 'Lost Important Data? We\'re Here to Help!'}
                </h2>

                <p className="text-blue-100 text-lg mb-8">
                  {isRTL
                    ? 'احصل على تقييم سريع من خبرائنا المعتمدين. نستخدم أحدث التقنيات لاستعادة بياناتك بأمان.'
                    : 'Get a quick evaluation from our certified experts. We use cutting-edge technology to recover your data safely.'}
                </p>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Button
                    asChild
                    size="lg"
                    className="bg-white text-blue-600 hover:bg-blue-50 shadow-lg"
                  >
                    <Link to={createPageUrl('Contact')}>
                      {isRTL ? 'تقييم سريع' : 'Quick Evaluation'}
                      <ArrowRight className={`w-5 h-5 ${isRTL ? 'mr-2 rotate-180' : 'ml-2'}`} />
                    </Link>
                  </Button>

                  <a
                    href="https://api.whatsapp.com/send?phone=96896312346"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-lg font-medium transition-colors"
                  >
                    <MessageCircle className="w-5 h-5" />
                    {isRTL ? 'واتساب' : 'WhatsApp Us'}
                  </a>
                </div>
              </div>

              {/* Contact Info Cards */}
              <div className="space-y-4">
                <motion.a
                  href="tel:+96896312346"
                  className="flex items-center gap-4 p-6 bg-white/10 backdrop-blur-sm rounded-xl hover:bg-white/20 transition-colors group"
                  whileHover={{ x: 5 }}
                >
                  <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-white/60 text-sm">{isRTL ? 'اتصل بنا' : 'Call Us'}</p>
                    <p className="text-white font-semibold text-lg">+968 963 12346</p>
                  </div>
                </motion.a>

                <motion.div
                  className="flex items-center gap-4 p-6 bg-white/10 backdrop-blur-sm rounded-xl"
                  whileHover={{ x: 5 }}
                >
                  <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-white/60 text-sm">{isRTL ? 'ساعات العمل' : 'Working Hours'}</p>
                    <p className="text-white font-semibold">Sun-Thu: 9AM-8PM</p>
                    <p className="text-green-300 text-sm">{isRTL ? 'طوارئ 24/7' : '24/7 Emergency'}</p>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}