import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowRight, Newspaper, ChevronLeft, ChevronRight } from 'lucide-react';
import { createPageUrl } from '@/utils';
import { base44 } from '@/api/base44Client';
import { useLanguage } from '../common/LanguageContext';

const categoryStyles = {
  'guide': 'bg-blue-100 text-blue-700',
  'case-study': 'bg-purple-100 text-purple-700',
  'tips': 'bg-green-100 text-green-700',
  'news': 'bg-orange-100 text-orange-700',
};

const fallbackPosts = [
  {
    id: 1,
    title: 'Clean Room Data Recovery: Why It Matters',
    titleAr: 'استعادة البيانات في الغرفة النظيفة: لماذا هي مهمة',
    excerpt: 'Understanding the importance of ISO-certified clean room environments for successful data recovery.',
    excerptAr: 'فهم أهمية بيئات الغرف النظيفة المعتمدة من ISO لاستعادة البيانات.',
    category: 'guide',
    image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/fa19e701b_2020_10_11_15_47_IMG_4483.jpg',
    readTime: 5,
    date: '2024-01-15',
  },
  {
    id: 9,
    title: 'Ransomware & Malware Data Recovery: Can You Get Your Files Back?',
    titleAr: 'استعادة البيانات من برامج الفدية والبرامج الضارة',
    excerpt: 'Ransomware encrypts your files — but you may not need to pay. Learn how professional recovery can retrieve your data.',
    excerptAr: 'برامج الفدية تشفر ملفاتك — لكنك قد لا تحتاج للدفع.',
    category: 'guide',
    image: 'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=800&h=500&fit=crop',
    readTime: 9,
    date: '2024-02-10',
  },
  {
    id: 3,
    title: 'Recovering Data From Dead SD Cards',
    titleAr: 'استعادة البيانات من بطاقات SD الميتة',
    excerpt: 'Monolithic SD card recovery techniques and how we retrieve data from cards with no visible damage.',
    excerptAr: 'تقنيات استعادة بطاقة SD المتجانبة.',
    category: 'case-study',
    image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/ae4dd15ef_SpiderNeelde.jpg',
    readTime: 6,
    date: '2024-01-10',
  },
];

export default function RecentBlogPosts() {
  const { isRTL } = useLanguage();
  const [posts, setPosts] = useState(fallbackPosts);
  const [loading, setLoading] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [postsPerSlide, setPostsPerSlide] = useState(3);

  useEffect(() => {
    const updatePostsPerSlide = () => {
      if (window.innerWidth < 768) setPostsPerSlide(1);
      else if (window.innerWidth < 1024) setPostsPerSlide(2);
      else setPostsPerSlide(3);
    };
    updatePostsPerSlide();
    window.addEventListener('resize', updatePostsPerSlide);
    return () => window.removeEventListener('resize', updatePostsPerSlide);
  }, []);

  useEffect(() => {
    base44.entities.BlogPost.filter({ published: true }, '-created_date', 12)
      .then(dbPosts => {
        if (dbPosts && dbPosts.length > 0) {
          setPosts(dbPosts.map(p => ({
            id: p.id,
            title: p.title,
            titleAr: p.title_ar || p.title,
            excerpt: p.excerpt || (p.content?.split('\n').find(l => l.trim() && !l.startsWith('#'))?.slice(0, 160) || ''),
            excerptAr: p.excerpt_ar || p.excerpt || '',
            category: p.category,
            image: p.featured_image || '',
            readTime: p.read_time || 5,
            date: p.created_date?.split('T')[0] || '',
          })));
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const [isPaused, setIsPaused] = useState(false);

  const totalSlides = Math.ceil(posts.length / postsPerSlide);

  useEffect(() => {
    if (currentSlide >= totalSlides) setCurrentSlide(0);
  }, [totalSlides, currentSlide]);

  const nextSlide = () => setCurrentSlide(prev => (prev + 1) % totalSlides);
  const prevSlide = () => setCurrentSlide(prev => (prev - 1 + totalSlides) % totalSlides);

  useEffect(() => {
    if (isPaused || totalSlides <= 1) return;
    const timer = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % totalSlides);
    }, 4000);
    return () => clearInterval(timer);
  }, [isPaused, totalSlides]);

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <motion.span
              className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Newspaper className="w-4 h-4" />
              {isRTL ? 'المدونة' : 'Blog & Resources'}
            </motion.span>
            <motion.h2
              className="text-3xl md:text-4xl font-bold text-gray-900"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              {isRTL ? 'أحدث المقالات' : 'Latest Articles & Insights'}
            </motion.h2>
            <motion.p
              className="text-gray-500 mt-3 max-w-xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              {isRTL ? 'نصائح وحالات دراسية من خبراء استعادة البيانات.' : 'Expert tips, case studies, and guides from our data recovery specialists.'}
            </motion.p>
          </div>
          <Link
            to={createPageUrl('Blog')}
            className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold text-sm whitespace-nowrap group"
          >
            {isRTL ? 'عرض كل المقالات' : 'View All Articles'}
            <ArrowRight className={`w-4 h-4 transition-transform group-hover:translate-x-1 ${isRTL ? 'rotate-180 group-hover:-translate-x-1' : ''}`} />
          </Link>
        </div>

        {/* Posts carousel */}
        <div
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="overflow-hidden">
            <motion.div
              className="flex"
              animate={{ x: `-${currentSlide * 100}%` }}
              transition={{ duration: 0.4, ease: 'easeInOut' }}
            >
              {Array.from({ length: totalSlides }).map((_, slideIdx) => (
                <div key={slideIdx} className={`flex gap-8 w-full flex-shrink-0 px-0.5`}>
                  {posts.slice(slideIdx * postsPerSlide, (slideIdx + 1) * postsPerSlide).map((post) => (
                    <motion.article
                      key={post.id}
                      className={`bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-2xl hover:border-blue-200 transition-all group flex flex-col ${postsPerSlide === 1 ? 'w-full' : postsPerSlide === 2 ? 'w-[calc(50%-1rem)]' : 'w-[calc(33.333%-1.333rem)]'}`}
                    >
                      <Link to={createPageUrl(`BlogPost?id=${post.id}`)} className="block flex-1 flex flex-col">
                        {/* Image */}
                        <div className="relative h-48 overflow-hidden bg-gray-100">
                          {post.image ? (
                            <img
                              src={post.image}
                              alt={isRTL ? post.titleAr : post.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                              loading="lazy"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-100 to-purple-100">
                              <Newspaper className="w-10 h-10 text-blue-400" />
                            </div>
                          )}
                          {post.category && (
                            <span className={`absolute top-3 ${isRTL ? 'right-3' : 'left-3'} px-3 py-1 rounded-full text-xs font-semibold capitalize ${categoryStyles[post.category] || 'bg-gray-100 text-gray-700'}`}>
                              {post.category.replace('-', ' ')}
                            </span>
                          )}
                        </div>

                        {/* Body */}
                        <div className="p-5 flex-1 flex flex-col">
                          <div className="flex items-center gap-4 text-xs text-gray-400 mb-3">
                            {post.date && (
                              <span className="flex items-center gap-1">
                                <Calendar className="w-3.5 h-3.5" />
                                {new Date(post.date).toLocaleDateString(isRTL ? 'ar-OM' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                              </span>
                            )}
                            <span className="flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5" />
                              {post.readTime} {isRTL ? 'دقائق' : 'min read'}
                            </span>
                          </div>

                          <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
                            {isRTL ? post.titleAr : post.title}
                          </h3>

                          <p className="text-gray-500 text-sm leading-relaxed line-clamp-3 flex-1">
                            {isRTL ? post.excerptAr : post.excerpt}
                          </p>

                          <span className="inline-flex items-center gap-1.5 text-blue-600 font-semibold text-sm mt-4">
                            {isRTL ? 'اقرأ المزيد' : 'Read More'}
                            <ArrowRight className={`w-4 h-4 transition-transform group-hover:translate-x-1 ${isRTL ? 'rotate-180 group-hover:-translate-x-1' : ''}`} />
                          </span>
                        </div>
                      </Link>
                    </motion.article>
                  ))}
                </div>
              ))}
            </motion.div>
          </div>

          {/* Navigation */}
          {totalSlides > 1 && (
            <>
              <button
                onClick={isRTL ? nextSlide : prevSlide}
                className="absolute top-1/2 -translate-y-1/2 -left-2 md:-left-5 w-10 h-10 bg-white rounded-full shadow-lg border border-gray-100 flex items-center justify-center hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all z-10"
                aria-label={isRTL ? 'التالي' : 'Previous'}
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={isRTL ? prevSlide : nextSlide}
                className="absolute top-1/2 -translate-y-1/2 -right-2 md:-right-5 w-10 h-10 bg-white rounded-full shadow-lg border border-gray-100 flex items-center justify-center hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all z-10"
                aria-label={isRTL ? 'السابق' : 'Next'}
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              {/* Dots */}
              <div className="flex items-center justify-center gap-2 mt-8">
                {Array.from({ length: totalSlides }).map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentSlide(idx)}
                    className={`h-2 rounded-full transition-all ${idx === currentSlide ? 'w-8 bg-blue-600' : 'w-2 bg-gray-300 hover:bg-gray-400'}`}
                    aria-label={`Slide ${idx + 1}`}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}