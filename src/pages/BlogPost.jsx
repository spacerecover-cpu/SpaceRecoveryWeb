import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowLeft, Share2, Tag, User, Loader2 } from 'lucide-react';
import { createPageUrl } from '@/utils';
import { Button } from '@/components/ui/button';
import { useLanguage } from '../components/common/LanguageContext';
import { blogPostsContent } from '../data/blogPostsData';
import { base44 } from '@/api/base44Client';
import ReactMarkdown from 'react-markdown';
import { track } from '@/lib/analytics';

export default function BlogPost() {
  const location = useLocation();
  const { isRTL } = useLanguage();
  const params = new URLSearchParams(location.search);
  const postId = params.get('id');

  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    async function load() {
      setLoading(true);
      // Try numeric id → static data first
      const numId = parseInt(postId);
      if (!isNaN(numId) && blogPostsContent[numId]) {
        const s = blogPostsContent[numId];
        setPost({
          title: s.title,
          title_ar: s.titleAr,
          content: s.content,
          content_ar: s.contentAr,
          category: s.category,
          featured_image: s.image,
          read_time: s.readTime,
          created_date: s.date,
          author: s.author,
          fromStatic: true,
        });
        setLoading(false);
        return;
      }
      // Try DB by id (UUID) or by slug
      try {
        let dbPost = null;
        // Try direct get by id (UUID)
        if (postId && postId.includes('-')) {
          dbPost = await base44.entities.BlogPost.get(postId).catch(() => null);
        }
        // Fallback: search by slug
        if (!dbPost) {
          const results = await base44.entities.BlogPost.filter({ slug: postId });
          dbPost = results?.[0] || null;
        }
        setPost(dbPost);
      } catch {
        setPost(null);
      }
      setLoading(false);
    }
    load();
  }, [postId]);

  useEffect(() => {
    if (post) {
      const title = isRTL ? (post.title_ar || post.title) : post.title;
      const fullTitle = `${title} | Space Data Recovery Blog`;
      const desc = (isRTL ? post.content_ar : post.content)?.substring(0, 160) || '';
      const canonicalUrl = `https://www.spacedatarecovery.com/BlogPost?id=${postId}`;
      const ogImage = post.featured_image || 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/17a50ea85_SpaceRecoveryLogoBlue.png';

      document.title = fullTitle;

      const setMeta = (attr, key, content) => {
        let el = document.querySelector(`meta[${attr}="${key}"]`);
        if (!el) { el = document.createElement('meta'); el.setAttribute(attr, key); document.head.appendChild(el); }
        el.setAttribute('content', content);
      };
      setMeta('name', 'description', desc);
      setMeta('property', 'og:title', fullTitle);
      setMeta('property', 'og:description', desc);
      setMeta('property', 'og:image', ogImage);
      setMeta('property', 'og:url', canonicalUrl);
      setMeta('property', 'og:type', 'article');
      setMeta('property', 'og:locale', 'en_OM');
      setMeta('name', 'twitter:card', 'summary_large_image');
      setMeta('name', 'twitter:title', fullTitle);
      setMeta('name', 'twitter:description', desc);
      setMeta('name', 'twitter:image', ogImage);

      let canonical = document.querySelector('link[rel="canonical"]');
      if (!canonical) { canonical = document.createElement('link'); canonical.setAttribute('rel', 'canonical'); document.head.appendChild(canonical); }
      canonical.setAttribute('href', canonicalUrl);

      // Article schema
      document.getElementById('article-schema')?.remove();
      const script = document.createElement('script');
      script.id = 'article-schema';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": title,
        "image": ogImage,
        "datePublished": post.created_date,
        "author": { "@type": "Organization", "name": post.author || "Space Data Recovery" },
        "publisher": { "@type": "Organization", "name": "Space Data Recovery", "logo": { "@type": "ImageObject", "url": "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/17a50ea85_SpaceRecoveryLogoBlue.png" } },
        "description": desc,
        "mainEntityOfPage": { "@type": "WebPage", "@id": canonicalUrl }
      });
      document.head.appendChild(script);

      track('blog_view', { post_id: postId, title });

      return () => { document.getElementById('article-schema')?.remove(); };
    }
  }, [post, isRTL, postId]);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
    </div>
  );

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            {isRTL ? 'المقال غير موجود' : 'Post Not Found'}
          </h1>
          <Link to={createPageUrl('Blog')} className="text-blue-600 hover:underline">
            {isRTL ? 'العودة إلى المدونة' : 'Back to Blog'}
          </Link>
        </div>
      </div>
    );
  }

  const displayTitle = isRTL ? (post.title_ar || post.title) : post.title;
  const displayContent = isRTL ? (post.content_ar || post.content) : post.content;
  const displayDate = post.created_date ? new Date(post.created_date).toLocaleDateString(isRTL ? 'ar-OM' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : '';

  return (
    <div className="min-h-screen bg-gray-50" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Hero Image */}
      <div className="relative h-96 bg-gray-900">
        {post.featured_image && (
          <img
            src={post.featured_image}
            alt={displayTitle}
            className="w-full h-full object-cover opacity-60"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 -mt-32 relative z-10 pb-20">
        <motion.article
          className="max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="p-8 md:p-12">
            <Link
              to={createPageUrl('Blog')}
              className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              {isRTL ? 'العودة إلى المدونة' : 'Back to Blog'}
            </Link>

            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              {displayTitle}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-gray-600 mb-8">
              {post.author && (
                <span className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  {post.author}
                </span>
              )}
              {displayDate && (
                <span className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  {displayDate}
                </span>
              )}
              {post.read_time && (
                <span className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  {post.read_time} {isRTL ? 'دقائق' : 'min read'}
                </span>
              )}
              {post.category && (
                <span className="flex items-center gap-2">
                  <Tag className="w-4 h-4" />
                  {post.category}
                </span>
              )}
            </div>

            {/* Content rendered as Markdown */}
            <div className="prose prose-lg max-w-none">
              <ReactMarkdown
                components={{
                  h2: ({node, ...props}) => <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4 pb-2 border-b-2 border-blue-500" {...props} />,
                  h3: ({node, ...props}) => <h3 className="text-xl font-semibold text-gray-800 mt-8 mb-3" {...props} />,
                  p: ({node, ...props}) => <p className="text-gray-700 leading-relaxed mb-4" {...props} />,
                  ul: ({node, ...props}) => <ul className="list-disc pl-6 space-y-2 mb-4" {...props} />,
                  ol: ({node, ...props}) => <ol className="list-decimal pl-6 space-y-2 mb-4" {...props} />,
                  li: ({node, ...props}) => <li className="text-gray-700 leading-relaxed" {...props} />,
                  strong: ({node, ...props}) => <strong className="font-bold text-gray-900" {...props} />,
                  blockquote: ({node, ...props}) => <blockquote className="border-l-4 border-blue-500 pl-4 italic text-gray-600 my-4" {...props} />,
                }}
              >
                {displayContent || ''}
              </ReactMarkdown>
            </div>

            {/* Share */}
            <div className="mt-12 pt-8 border-t flex items-center justify-between">
              <button
                onClick={() => navigator.share?.({ title: displayTitle, url: window.location.href })}
                className="flex items-center gap-2 px-4 py-2 bg-blue-100 hover:bg-blue-200 text-blue-700 rounded-lg transition-colors"
              >
                <Share2 className="w-4 h-4" />
                {isRTL ? 'مشاركة' : 'Share'}
              </button>
            </div>
          </div>

          {/* CTA */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-8 md:p-12">
            <div className="text-center text-white mb-8">
              <h3 className="text-2xl md:text-3xl font-bold mb-3">
                {isRTL ? 'هل تحتاج إلى مساعدة في استعادة البيانات؟' : 'Need Help with Data Recovery?'}
              </h3>
              <p className="text-blue-100 text-lg">
                {isRTL ? 'فريقنا من الخبراء جاهز لمساعدتك 24/7' : 'Our expert team is ready to help you 24/7'}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <Link to={createPageUrl('Contact')} className="flex-1">
                <Button size="lg" className="w-full bg-white text-blue-600 hover:bg-blue-50 font-semibold py-6">
                  {isRTL ? 'اتصل بنا' : 'Contact Us'}
                </Button>
              </Link>
              <Link to={createPageUrl('DiagnosticWizard')} className="flex-1">
                <Button size="lg" className="w-full bg-blue-700 text-white border-2 border-white hover:bg-white hover:text-blue-600 font-semibold py-6 transition-all">
                  {isRTL ? 'ابدأ التشخيص' : 'Start Diagnosis'}
                </Button>
              </Link>
            </div>
          </div>
        </motion.article>
      </div>
    </div>
  );
}