import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowRight, Search, TrendingUp, Award, Users, Sparkles } from 'lucide-react';
import { createPageUrl } from '@/utils';
import { Input } from '@/components/ui/input';
import { useLanguage } from '../components/common/LanguageContext';
import { getBlogPosts } from '@/content';

const categoryColors = {
  'guide': 'bg-blue-100 text-blue-700',
  'case-study': 'bg-purple-100 text-purple-700',
  'tips': 'bg-green-100 text-green-700',
  'news': 'bg-orange-100 text-orange-700'
};

const categoryLabels = {
  'guide': { en: 'Guide', ar: 'دليل' },
  'case-study': { en: 'Case Study', ar: 'دراسة حالة' },
  'tips': { en: 'Tips', ar: 'نصائح' },
  'news': { en: 'News', ar: 'أخبار' }
};

export default function Blog() {
  const { isRTL } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [blogPosts, setBlogPosts] = useState([]);

  useEffect(() => {
    getBlogPosts({ publishedOnly: true })
      .then((list) =>
        setBlogPosts(
          list.map((p) => ({
            id: p.slug || p.id,
            slug: p.slug,
            title: p.title,
            titleAr: p.title_ar || p.title,
            excerpt: p.excerpt || '',
            excerptAr: p.excerpt_ar || p.excerpt || '',
            category: p.category,
            image: p.featured_image || '',
            readTime: p.read_time || 5,
            date: (p.created_date || '').split('T')[0] || '',
            featured: !!p.featured,
          })),
        ),
      )
      .catch(() => setBlogPosts([]));
  }, []);

  // SEO: Update page metadata
  React.useEffect(() => {
    document.title = 'Blog & Resources - Data Recovery Expert Articles | Space Data Recovery';
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Expert data recovery articles, case studies, and tips from Oman\'s leading specialists. Learn about HDD, SSD, RAID recovery, clean room technology, and more.');
    } else {
      const meta = document.createElement('meta');
      meta.name = 'description';
      meta.content = 'Expert data recovery articles, case studies, and tips from Oman\'s leading specialists. Learn about HDD, SSD, RAID recovery, clean room technology, and more.';
      document.head.appendChild(meta);
    }

    // Open Graph tags
    let ogTitle = document.querySelector('meta[property="og:title"]');
    if (!ogTitle) {
      ogTitle = document.createElement('meta');
      ogTitle.setAttribute('property', 'og:title');
      document.head.appendChild(ogTitle);
    }
    ogTitle.setAttribute('content', 'Data Recovery Blog & Expert Resources | Space Recovery');

    let ogDescription = document.querySelector('meta[property="og:description"]');
    if (!ogDescription) {
      ogDescription = document.createElement('meta');
      ogDescription.setAttribute('property', 'og:description');
      document.head.appendChild(ogDescription);
    }
    ogDescription.setAttribute('content', 'Expert articles on data recovery, digital forensics, and data protection from Oman\'s leading specialists.');

    // Canonical URL
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', window.location.href);

    // Keywords
    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (!metaKeywords) {
      metaKeywords = document.createElement('meta');
      metaKeywords.name = 'keywords';
      document.head.appendChild(metaKeywords);
    }
    metaKeywords.setAttribute('content', 'data recovery blog, clean room recovery, HDD recovery guide, SSD recovery tips, RAID recovery, digital forensics articles');
  }, []);

  const allCategories = [
    { id: 'all', label: 'All', labelAr: 'الكل' },
    { id: 'guide', label: 'Guide', labelAr: 'دليل' },
    { id: 'case-study', label: 'Case Study', labelAr: 'دراسة حالة' },
    { id: 'tips', label: 'Tips', labelAr: 'نصائح' },
    { id: 'news', label: 'News', labelAr: 'أخبار' },
  ];

  const filteredBlogPosts = blogPosts.filter(post => {
    const matchesSearch = searchTerm === '' ||
      (post.title && post.title.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (post.titleAr && post.titleAr.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (post.excerpt && post.excerpt.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (post.excerptAr && post.excerptAr.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = activeCategory === 'all' || post.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const featuredPost = blogPosts.find(post => post.featured);
  const regularPosts = filteredBlogPosts.filter((post) => !post.featured);

  // Generate Blog List Schema.org structured data for SEO
  const blogListSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "name": "Space Data Recovery Blog",
    "description": "Expert articles on data recovery, digital forensics, and data protection",
    "url": typeof window !== 'undefined' ? window.location.href : '',
    "publisher": {
      "@type": "Organization",
      "name": "Space Data Recovery",
      "logo": {
        "@type": "ImageObject",
        "url": "https://spacedatarecovery.com/logo.png"
      }
    },
    "blogPost": filteredBlogPosts.slice(0, 10).map(post => ({
      "@type": "BlogPosting",
      "headline": post.title,
      "datePublished": post.date,
      "author": {
        "@type": "Organization",
        "name": post.author
      },
      "description": post.excerpt,
      "image": post.image
    }))
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-gray-50" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* SEO: Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify(blogListSchema)}
      </script>
      {/* Hero Section with Company Branding */}
      <section className="relative pt-40 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-blue-700 to-purple-800" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00eiIvPjwvZz48L2c+PC9zdmc+')] opacity-10" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-blue-100 text-sm mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Sparkles className="w-4 h-4" />
              {isRTL ? 'مدونة Space Recovery' : 'Space Recovery Blog'}
            </motion.div>

            <motion.h1 
              className="text-5xl md:text-6xl font-bold text-white mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              {isRTL ? 'المدونة والموارد' : 'Blog & Resources'}
            </motion.h1>

            <motion.p 
              className="text-blue-100 text-xl max-w-2xl mx-auto mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              {isRTL 
                ? 'أحدث المقالات ودراسات الحالة والنصائح من خبراء استعادة البيانات في عُمان'
                : 'Latest articles, case studies, and expert insights from Oman\'s leading data recovery specialists'}
            </motion.p>

            {/* Company Stats */}
            <motion.div
              className="grid grid-cols-3 gap-4 max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <div className="flex items-center justify-center gap-2 text-white mb-1">
                  <Award className="w-5 h-5" />
                  <span className="text-2xl font-bold">10+</span>
                </div>
                <p className="text-blue-200 text-sm">{isRTL ? 'سنوات خبرة' : 'Years Experience'}</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <div className="flex items-center justify-center gap-2 text-white mb-1">
                  <Users className="w-5 h-5" />
                  <span className="text-2xl font-bold">10K+</span>
                </div>
                <p className="text-blue-200 text-sm">{isRTL ? 'حالة ناجحة' : 'Cases Solved'}</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <div className="flex items-center justify-center gap-2 text-white mb-1">
                  <TrendingUp className="w-5 h-5" />
                  <span className="text-2xl font-bold">96%</span>
                </div>
                <p className="text-blue-200 text-sm">{isRTL ? 'معدل النجاح' : 'Success Rate'}</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="container mx-auto px-4 -mt-8 relative z-20">
        <motion.div
          className="max-w-5xl mx-auto bg-white rounded-2xl shadow-2xl p-5"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          {/* Search Bar and Category Filters */}
          <div className="flex flex-col lg:flex-row gap-3 mb-2">
            {/* Search Bar */}
            <div className="relative flex-1 min-w-0">
              <Search className={`absolute ${isRTL ? 'right-3' : 'left-3'} top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400`} />
              <Input
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={isRTL ? 'ابحث في المدونة...' : 'Search articles, case studies, tips...'}
                className={`${isRTL ? 'pr-11' : 'pl-11'} py-3 text-base border-2 focus:border-blue-500`}
              />
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap gap-2">
              {allCategories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-xs font-medium transition-all whitespace-nowrap ${
                    activeCategory === cat.id
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25 scale-105'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {isRTL ? cat.labelAr : cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Results Count */}
          <p className="text-gray-500 text-xs mt-2">
            {isRTL 
              ? `${filteredBlogPosts.length} مقالة` 
              : `${filteredBlogPosts.length} article${filteredBlogPosts.length !== 1 ? 's' : ''} found`}
          </p>
        </motion.div>
      </section>

      {/* Featured Post */}
      {featuredPost && activeCategory === 'all' && searchTerm === '' && (
        <section className="container mx-auto px-4 py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-2 mb-6">
              <Sparkles className="w-5 h-5 text-blue-600" />
              <h2 className="text-2xl font-bold text-gray-900">
                {isRTL ? 'مقالة مميزة' : 'Featured Article'}
              </h2>
            </div>

            <div className="bg-white rounded-3xl shadow-xl overflow-hidden group hover:shadow-2xl transition-shadow">
              <div className="grid lg:grid-cols-2 gap-0">
                <div className="relative overflow-hidden h-80 lg:h-auto">
                  <img
                    src={featuredPost.image}
                    alt={isRTL ? featuredPost.titleAr : featuredPost.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent lg:hidden" />
                  <span className={`absolute top-6 ${isRTL ? 'right-6' : 'left-6'} px-4 py-2 rounded-full text-sm font-medium bg-blue-600 text-white shadow-lg`}>
                    {isRTL ? categoryLabels[featuredPost.category].ar : categoryLabels[featuredPost.category].en}
                  </span>
                </div>

                <div className="p-8 lg:p-12 flex flex-col justify-center">
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                    <span className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      {new Date(featuredPost.date).toLocaleDateString(isRTL ? 'ar-OM' : 'en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                    <span className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      {featuredPost.readTime} {isRTL ? 'دقائق' : 'min read'}
                    </span>
                  </div>

                  <Link to={createPageUrl(`BlogPost?id=${featuredPost.id}`)} className="hover:text-blue-600 transition-colors">
                    <h3 className="text-3xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors">
                      {isRTL ? featuredPost.titleAr : featuredPost.title}
                    </h3>
                  </Link>

                  <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                    {isRTL ? featuredPost.excerptAr : featuredPost.excerpt}
                  </p>

                  <Link
                    to={createPageUrl(`BlogPost?id=${featuredPost.id}`)}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors w-fit"
                  >
                    {isRTL ? 'اقرأ المقالة' : 'Read Article'}
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </section>
      )}

      {/* Blog Grid */}
      <section className="container mx-auto px-4 py-12">
        {regularPosts.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularPosts.map((post, index) => (
              <motion.article
                key={post.id}
                className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-2xl hover:border-blue-200 transition-all group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <Link to={createPageUrl(`BlogPost?id=${post.id}`)} className="block">
                <div className="relative overflow-hidden">
                  <img
                    src={post.image}
                    alt={isRTL ? post.titleAr : post.title}
                    className="w-full h-52 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <span className={`absolute top-4 ${isRTL ? 'right-4' : 'left-4'} px-3 py-1.5 rounded-full text-xs font-medium ${categoryColors[post.category]} shadow-md`}>
                    {isRTL ? categoryLabels[post.category].ar : categoryLabels[post.category].en}
                  </span>
                </div>
                </Link>

                <div className="p-6">
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {new Date(post.date).toLocaleDateString(isRTL ? 'ar-OM' : 'en-US', { month: 'short', day: 'numeric' })}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {post.readTime} {isRTL ? 'دقائق' : 'min'}
                    </span>
                  </div>

                  <Link to={createPageUrl(`BlogPost?id=${post.id}`)}>
                    <h2 className="text-xl font-bold text-gray-900 mb-3 hover:text-blue-600 transition-colors line-clamp-2 leading-snug">
                      {isRTL ? post.titleAr : post.title}
                    </h2>
                  </Link>

                  <p className="text-gray-600 text-sm mb-4 line-clamp-3 leading-relaxed">
                    {isRTL ? post.excerptAr : post.excerpt}
                  </p>

                  <Link
                    to={createPageUrl(`BlogPost?id=${post.id}`)}
                    className="inline-flex items-center gap-2 text-blue-600 font-medium text-sm group-hover:gap-3 transition-all"
                  >
                    {isRTL ? 'اقرأ المزيد' : 'Read More'}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        ) : (
          <motion.div
            className="text-center py-20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              {isRTL ? 'لا توجد نتائج' : 'No Results Found'}
            </h3>
            <p className="text-gray-600">
              {isRTL 
                ? 'جرب مصطلح بحث مختلف أو فئة أخرى' 
                : 'Try a different search term or category'}
            </p>
          </motion.div>
        )}
      </section>

      {/* Newsletter CTA */}
      <section className="container mx-auto px-4 py-16">
        <motion.div
          className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-12 text-center text-white shadow-2xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold mb-4">
            {isRTL ? 'هل تحتاج مساعدة في استعادة البيانات؟' : 'Need Help with Data Recovery?'}
          </h2>
          <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
            {isRTL 
              ? 'فريقنا من الخبراء متاح على مدار الساعة للمساعدة في حالات الطوارئ'
              : 'Our expert team is available 24/7 for emergency data recovery assistance'}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to={createPageUrl('Contact')}
              className="px-8 py-4 bg-white text-blue-600 hover:bg-blue-50 rounded-lg font-semibold shadow-xl transition-colors"
            >
              {isRTL ? 'اتصل بنا' : 'Contact Us'}
            </Link>
            <Link
              to={createPageUrl('DiagnosticWizard')}
              className="px-8 py-4 bg-blue-700 hover:bg-blue-800 text-white rounded-lg font-semibold border-2 border-white/20 transition-colors"
            >
              {isRTL ? 'ابدأ التشخيص' : 'Start Diagnosis'}
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}