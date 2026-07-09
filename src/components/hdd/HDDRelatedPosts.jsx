import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, BookOpen } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { useLanguage } from '../common/LanguageContext';

const staticPosts = [
  {
    id: 's1',
    title: 'How to Tell If Your Hard Drive Is Failing',
    title_ar: 'كيف تعرف أن قرصك الصلب يوشك على الفشل',
    excerpt: 'Learn the early warning signs of hard drive failure and what steps to take before losing your data.',
    excerpt_ar: 'تعرّف على علامات التحذير المبكرة لفشل القرص الصلب وما يجب فعله قبل فقدان بياناتك.',
    category: 'guide',
    read_time: 5,
    slug: 'hard-drive-failing-signs',
    featured_image: 'https://images.unsplash.com/photo-1597852074816-d933c7d2b988?w=800&q=80',
  },
  {
    id: 's2',
    title: 'HDD vs SSD: Which Is Easier to Recover Data From?',
    title_ar: 'HDD مقابل SSD: أيهما أسهل في استعادة البيانات؟',
    excerpt: 'A deep dive into the differences in data recovery complexity between spinning hard drives and solid-state drives.',
    excerpt_ar: 'استعراض معمّق للاختلافات في تعقيد استعادة البيانات بين الأقراص الدوّارة وأقراص الحالة الصلبة.',
    category: 'guide',
    read_time: 7,
    slug: 'hdd-vs-ssd-data-recovery',
    featured_image: 'https://images.unsplash.com/photo-1531492746076-161ca9bcad58?w=800&q=80',
  },
  {
    id: 's3',
    title: 'What Happens Inside a Clean Room During HDD Recovery?',
    title_ar: 'ماذا يحدث داخل الغرفة النظيفة أثناء استعادة بيانات القرص الصلب؟',
    excerpt: 'Take a behind-the-scenes look at how data recovery engineers work in a Class-100 clean room environment.',
    excerpt_ar: 'ألقِ نظرة من وراء الكواليس على كيفية عمل مهندسي استعادة البيانات في بيئة الغرفة النظيفة Class-100.',
    category: 'case-study',
    read_time: 6,
    slug: 'clean-room-hdd-recovery',
    featured_image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
  },
];

const categoryConfig = {
  guide: { label: 'Guide', label_ar: 'دليل', color: 'bg-blue-500/20 text-blue-300 border border-blue-500/30' },
  'case-study': { label: 'Case Study', label_ar: 'دراسة حالة', color: 'bg-purple-500/20 text-purple-300 border border-purple-500/30' },
  news: { label: 'News', label_ar: 'أخبار', color: 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' },
  tips: { label: 'Tips', label_ar: 'نصائح', color: 'bg-amber-500/20 text-amber-300 border border-amber-500/30' },
};

export default function HDDRelatedPosts() {
  const { isRTL } = useLanguage();
  const [posts, setPosts] = useState(staticPosts);

  useEffect(() => {
    base44.entities.BlogPost.filter({ published: true, category: 'guide' }, '-created_date', 3)
      .then(data => { if (data?.length) setPosts(data); })
      .catch(() => {});
  }, []);

  const featured = posts[0];
  const secondary = posts.slice(1, 3);

  return (
    <section className="py-24 bg-gray-950" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container mx-auto px-4">

        {/* Header */}
        <motion.div
          className="flex items-end justify-between mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-0.5 bg-blue-500" />
              <span className="text-blue-400 text-sm font-bold uppercase tracking-widest">
                {isRTL ? 'مقالات ذات صلة' : 'From the Lab'}
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              {isRTL ? 'اقرأ المزيد عن استعادة الأقراص الصلبة' : 'Expert Insights on HDD Recovery'}
            </h2>
          </div>
          <Link
            to="/Blog"
            className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white text-sm font-semibold rounded-full border border-white/20 transition-all"
          >
            {isRTL ? 'عرض الكل' : 'View All Articles'}
            <ArrowRight className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />
          </Link>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">

          {/* Featured large card */}
          {featured && (
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-3 relative rounded-3xl overflow-hidden group cursor-pointer min-h-[420px]"
            >
              <Link to={`/BlogPost?slug=${featured.slug}`} className="block h-full">
                <img
                  src={featured.featured_image}
                  alt={featured.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Dark gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10" />

                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-end p-8">
                  <div className="flex items-center gap-3 mb-4">
                    {featured.category && (
                      <span className={`text-xs font-bold px-3 py-1 rounded-full capitalize backdrop-blur-sm ${categoryConfig[featured.category]?.color || 'bg-white/20 text-white border border-white/20'}`}>
                        {isRTL ? categoryConfig[featured.category]?.label_ar : categoryConfig[featured.category]?.label || featured.category}
                      </span>
                    )}
                    {featured.read_time && (
                      <span className="flex items-center gap-1.5 text-xs text-white/60">
                        <Clock className="w-3.5 h-3.5" />
                        {featured.read_time} {isRTL ? 'دقائق' : 'min read'}
                      </span>
                    )}
                  </div>
                  <h3 className="text-white font-bold text-2xl md:text-3xl leading-tight mb-3 group-hover:text-blue-300 transition-colors">
                    {isRTL ? (featured.title_ar || featured.title) : featured.title}
                  </h3>
                  <p className="text-white/60 text-sm leading-relaxed line-clamp-2 mb-5">
                    {isRTL ? (featured.excerpt_ar || featured.excerpt) : featured.excerpt}
                  </p>
                  <div className="flex items-center gap-2 text-blue-400 text-sm font-semibold group-hover:gap-3 transition-all">
                    <BookOpen className="w-4 h-4" />
                    {isRTL ? 'اقرأ المقال' : 'Read Article'}
                    <ArrowRight className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />
                  </div>
                </div>
              </Link>
            </motion.div>
          )}

          {/* Two stacked cards */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            {secondary.map((post, i) => (
              <motion.div
                key={post.id || i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (i + 1) * 0.1 }}
                className="relative rounded-3xl overflow-hidden group cursor-pointer flex-1 min-h-[190px]"
              >
                <Link to={`/BlogPost?slug=${post.slug}`} className="block h-full">
                  <img
                    src={post.featured_image}
                    alt={post.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/10" />

                  <div className="absolute inset-0 flex flex-col justify-end p-6">
                    <div className="flex items-center gap-2 mb-2">
                      {post.category && (
                        <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full capitalize backdrop-blur-sm ${categoryConfig[post.category]?.color || 'bg-white/20 text-white border border-white/20'}`}>
                          {isRTL ? categoryConfig[post.category]?.label_ar : categoryConfig[post.category]?.label || post.category}
                        </span>
                      )}
                      {post.read_time && (
                        <span className="flex items-center gap-1 text-xs text-white/50">
                          <Clock className="w-3 h-3" />
                          {post.read_time} {isRTL ? 'د' : 'min'}
                        </span>
                      )}
                    </div>
                    <h3 className="text-white font-bold text-base leading-snug group-hover:text-blue-300 transition-colors">
                      {isRTL ? (post.title_ar || post.title) : post.title}
                    </h3>
                    <div className="flex items-center gap-1 mt-2 text-blue-400 text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                      {isRTL ? 'اقرأ المقال' : 'Read more'}
                      <ArrowRight className={`w-3 h-3 ${isRTL ? 'rotate-180' : ''}`} />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile view all */}
        <div className="text-center mt-8 md:hidden">
          <Link to="/Blog" className="inline-flex items-center gap-1.5 text-blue-400 hover:text-blue-300 font-semibold text-sm">
            {isRTL ? 'عرض الكل' : 'View All Articles'}
            <ArrowRight className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />
          </Link>
        </div>
      </div>
    </section>
  );
}