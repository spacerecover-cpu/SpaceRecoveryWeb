import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '../common/LanguageContext';

const testimonials = [
  {
    id: 1,
    name: 'Ahmed Al-Rashidi',
    role: 'IT Director',
    company: 'Oman National Bank',
    content: 'Space Recovery saved our critical banking data after a server crash. Their professionalism and speed were exceptional. Highly recommended for any organization.',
    contentAr: 'أنقذت سبيس ريكفري بياناتنا المصرفية الحرجة بعد تعطل الخادم. كانت احترافيتهم وسرعتهم استثنائية. أنصح بها بشدة لأي مؤسسة.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face'
  },
  {
    id: 2,
    name: 'Fatima Al-Balushi',
    role: 'Managing Partner',
    company: 'Al-Balushi Law Firm',
    content: 'Their digital forensics team provided crucial evidence for our legal case. The chain of custody documentation was impeccable and court-ready.',
    contentAr: 'قدم فريق الطب الشرعي الرقمي أدلة حاسمة لقضيتنا القانونية. كانت وثائق سلسلة الحفظ لا تشوبها شائبة وجاهزة للمحكمة.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face'
  },
  {
    id: 3,
    name: 'Mohammed Al-Hinai',
    role: 'Photographer',
    company: 'Freelance',
    content: 'Lost years of wedding photos when my SD card failed. Space Recovery retrieved everything! I cannot thank them enough for saving my clients precious memories.',
    contentAr: 'فقدت سنوات من صور الزفاف عندما فشلت بطاقة SD الخاصة بي. استردت سبيس ريكفري كل شيء! لا أستطيع أن أشكرهم بما فيه الكفاية لإنقاذ ذكريات عملائي الثمينة.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face'
  },
  {
    id: 4,
    name: 'Sara Al-Kindi',
    role: 'University Professor',
    company: 'Sultan Qaboos University',
    content: 'Years of research data recovered from a corrupted external drive. The technical expertise demonstrated was remarkable. A lifesaver for academia.',
    contentAr: 'تم استرداد سنوات من بيانات البحث من محرك خارجي تالف. كانت الخبرة التقنية المُظهرة رائعة. منقذ للحياة الأكاديمية.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face'
  }
];

export default function TestimonialsSection() {
  const { isRTL } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const itemsPerPage = 2;
  const totalPages = Math.ceil(testimonials.length / itemsPerPage);

  useEffect(() => {
    if (!autoPlay) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % totalPages);
    }, 5000);
    return () => clearInterval(interval);
  }, [autoPlay, totalPages]);

  const next = () => {
    setAutoPlay(false);
    setCurrentIndex((prev) => (prev + 1) % totalPages);
  };

  const prev = () => {
    setAutoPlay(false);
    setCurrentIndex((prev) => (prev - 1 + totalPages) % totalPages);
  };

  const visibleTestimonials = testimonials.slice(
    currentIndex * itemsPerPage,
    (currentIndex + 1) * itemsPerPage
  );

  return (
    <section className="py-12 bg-gradient-to-br from-[#1e3a8a] via-[#1e40af] to-[#1e3a8a] relative overflow-hidden" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(96,165,250,0.4),transparent_50%)]" />
        <motion.div 
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }}
          animate={{ 
            backgroundPosition: ['0px 0px', '40px 40px']
          }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Compact Header */}
        <div className="text-center mb-8">
          <motion.div 
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-yellow-500/20 text-yellow-300 rounded-full text-sm font-semibold mb-3 border border-yellow-500/30"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            {isRTL ? 'تقييم 5 نجوم' : '5-Star Reviews'}
          </motion.div>
          <motion.h2 
            className="text-2xl md:text-3xl font-bold text-white"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            {isRTL ? 'موثوق من قبل الآلاف في عُمان' : 'Trusted by Thousands Across Oman'}
          </motion.h2>
        </div>

        {/* Carousel with 2 Cards */}
        <div className="max-w-6xl mx-auto">
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
                className="grid md:grid-cols-2 gap-4"
              >
                {visibleTestimonials.map((testimonial, index) => (
                  <motion.div
                    key={testimonial.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ y: -5, scale: 1.02 }}
                    className="group relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-lg rounded-xl p-5 border border-white/10 hover:border-yellow-500/50 transition-all duration-300 cursor-pointer hover:shadow-xl hover:shadow-yellow-500/20"
                  >
                    {/* Quote Mark */}
                    <div className="absolute top-3 right-3 text-yellow-400/20 group-hover:text-yellow-400/40 transition-colors">
                      <Quote className="w-8 h-8" />
                    </div>

                    {/* Stars */}
                    <div className="flex gap-0.5 mb-3">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                      ))}
                    </div>

                    {/* Content */}
                    <p className="text-white/90 text-sm md:text-base leading-relaxed mb-4">
                      "{isRTL ? testimonial.contentAr : testimonial.content}"
                    </p>

                    {/* Author - Compact */}
                    <div className="flex items-center gap-3 pt-3 border-t border-white/10">
                      <img
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        className="w-10 h-10 rounded-full object-cover border-2 border-yellow-400/50 group-hover:border-yellow-400 transition-colors"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-white text-sm truncate">{testimonial.name}</p>
                        <p className="text-blue-300 text-xs truncate">
                          {testimonial.role} • {testimonial.company}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>

            {/* Navigation Buttons */}
            <div className="flex justify-center items-center gap-4 mt-6">
              <motion.button
                onClick={prev}
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 hover:border-yellow-500/50 transition-all flex items-center justify-center"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <ChevronLeft className="w-5 h-5" />
              </motion.button>

              <div className="flex gap-2">
                {[...Array(totalPages)].map((_, index) => (
                  <motion.button
                    key={index}
                    onClick={() => { setAutoPlay(false); setCurrentIndex(index); }}
                    className={`h-2 rounded-full transition-all ${
                      index === currentIndex 
                        ? 'w-8 bg-yellow-400 shadow-lg shadow-yellow-500/50' 
                        : 'w-2 bg-white/40 hover:bg-white/60'
                    }`}
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                  />
                ))}
              </div>

              <motion.button
                onClick={next}
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 hover:border-yellow-500/50 transition-all flex items-center justify-center"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <ChevronRight className="w-5 h-5" />
              </motion.button>
            </div>
          </div>

          {/* Trust Indicators */}
          <motion.div 
            className="mt-6 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 rounded-full border border-yellow-500/30">
              <div className="flex -space-x-2">
                {testimonials.slice(0, 3).map((t, i) => (
                  <img key={i} src={t.avatar} className="w-7 h-7 rounded-full border-2 border-[#1e3a8a]" alt="" />
                ))}
              </div>
              <span className="text-white text-sm font-medium">
                {isRTL ? 'انضم إلى 10,000+ عميل راضٍ' : 'Join 10,000+ Happy Clients'}
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}