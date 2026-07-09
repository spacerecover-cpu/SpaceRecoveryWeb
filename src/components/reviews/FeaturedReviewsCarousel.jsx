import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, ExternalLink, Quote, Loader2 } from 'lucide-react';
import { useLanguage } from '../common/LanguageContext';
import { base44 } from '@/api/base44Client';
import { format } from 'date-fns';

const GOOGLE_REVIEWS_URL =
  'https://www.google.com/search?q=Space+Data+Recovery+Muscat+Oman+reviews';

const getItemsPerView = () => {
  if (typeof window === 'undefined') return 3;
  const w = window.innerWidth;
  if (w < 768) return 1;
  if (w < 1024) return 2;
  return 3;
};

const StarRow = ({ rating }) => (
  <div className="flex gap-0.5">
    {[...Array(5)].map((_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
      />
    ))}
  </div>
);

const GOOGLE_AVATAR_COLORS = [
  'from-[#4285F4] to-[#1a6fe8]',
  'from-[#34A853] to-[#1e8a3e]',
  'from-[#EA4335] to-[#c62b1f]',
  'from-[#FBBC05] to-[#d99e00]',
];

const GoogleIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
  </svg>
);

const ReviewCard = ({ review, index: cardIndex, isRTL }) => {
  let dateLabel = '';
  try {
    if (review.review_date) {
      dateLabel = format(new Date(review.review_date), 'MMMM d, yyyy');
    }
  } catch {
    dateLabel = review.review_date || '';
  }

  const avatarGradient = GOOGLE_AVATAR_COLORS[cardIndex % GOOGLE_AVATAR_COLORS.length];
  const isGoogle = !review.source || review.source.toLowerCase() === 'google';

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full flex flex-col overflow-hidden">
      {/* Top colored accent bar */}
      <div className="h-1 w-full bg-gradient-to-r from-[#4285F4] via-[#34A853] to-[#EA4335]" />

      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className={`w-11 h-11 rounded-full bg-gradient-to-br ${avatarGradient} flex items-center justify-center text-white font-bold text-base shadow-sm`}>
              {(review.customer_name || '?').charAt(0).toUpperCase()}
            </div>
            <div>
              <p className="font-semibold text-gray-900 text-sm leading-tight">
                {review.customer_name}
              </p>
              {isGoogle && (
                <div className="flex items-center gap-1 mt-0.5">
                  <GoogleIcon />
                  <span className="text-xs text-gray-400 font-medium">Google</span>
                </div>
              )}
              {!isGoogle && review.source && (
                <span className="text-xs text-gray-400">{review.source}</span>
              )}
            </div>
          </div>
          {/* Google G badge */}
          {isGoogle && (
            <div className="w-8 h-8 rounded-lg bg-gray-50 border border-gray-100 flex items-center justify-center shrink-0">
              <GoogleIcon />
            </div>
          )}
        </div>

        <StarRow rating={review.rating || 5} />

        <p className="text-gray-600 text-sm leading-relaxed mt-3 flex-1 line-clamp-5">
          "{review.review_text}"
        </p>

        {dateLabel && (
          <p className="text-xs text-gray-400 mt-4 pt-3 border-t border-gray-50">{dateLabel}</p>
        )}
      </div>
    </div>
  );
};

export default function FeaturedReviewsCarousel() {
  const { isRTL } = useLanguage();
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [index, setIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(getItemsPerView);
  const [paused, setPaused] = useState(false);
  const trackRef = useRef(null);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      try {
        const items = await base44.entities.Review.filter(
          { is_featured: true },
          '-review_date',
          20
        );
        if (mounted) setReviews(items || []);
      } catch {
        if (mounted) setReviews([]);
      } finally {
        if (mounted) setLoading(false);
      }
    };
    load();
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    const onResize = () => setItemsPerView(getItemsPerView());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const maxIndex = Math.max(0, reviews.length - itemsPerView);

  useEffect(() => {
    if (index > maxIndex) setIndex(maxIndex);
  }, [maxIndex, index]);

  useEffect(() => {
    if (paused || reviews.length <= itemsPerView) return;
    const id = setInterval(() => {
      setIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(id);
  }, [paused, reviews.length, itemsPerView, maxIndex]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || reviews.length === 0) return;
    const cardWidth = track.clientWidth / itemsPerView;
    track.scrollTo({ left: index * cardWidth, behavior: 'smooth' });
  }, [index, itemsPerView, reviews.length]);

  const goPrev = () => setIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  const goNext = () => setIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));

  return (
    <section className="py-16 bg-gradient-to-b from-gray-50 to-white" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-10">
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-3"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            {isRTL ? 'ماذا يقول عملاؤنا' : 'What Our Clients Say'}
          </motion.h2>
          <div className="flex items-center justify-center gap-1.5">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <span className="text-gray-600 font-medium">{isRTL ? 'موثوق به من آلاف العملاء حول العالم' : 'Trusted by Thousands Across The Globe'}</span>
          </div>
        </div>

        {/* Trust summary box */}
        <div className="max-w-3xl mx-auto mb-10 rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-50 to-white p-6 flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full flex items-center justify-center shrink-0 bg-white border-2 border-gray-100 shadow-sm p-1">
              <svg viewBox="0 0 24 24" className="w-7 h-7">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
              </svg>
            </div>
            <div>
              <p className="font-bold text-gray-900 text-lg leading-tight">200+</p>
              <p className="text-xs text-gray-500">{isRTL ? 'تقييم على Google' : 'Google Reviews'}</p>
            </div>
          </div>
          <div className="hidden sm:block w-px h-10 bg-blue-100" />
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-400 to-amber-500 text-white flex items-center justify-center font-extrabold text-sm shrink-0">
              10K+
            </div>
            <div>
              <p className="font-semibold text-gray-900 text-sm">
                {isRTL ? '+10,000 حالة ناجحة' : '10,000+ Successful Cases'}
              </p>
              <p className="text-xs text-gray-500">
                {isRTL ? 'تم استعادتها بنجاح' : 'successfully recovered'}
              </p>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
          </div>
        ) : reviews.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl border border-gray-100">
            <p className="text-gray-500">
              {isRTL
                ? 'لا توجد تقييمات مميزة حتى الآن.'
                : 'No featured reviews yet. Please add reviews and mark them as featured in the admin panel.'}
            </p>
          </div>
        ) : (
          <>
            <div className="relative">
              <div
                ref={trackRef}
                className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth gap-5 pb-2 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
                style={{ scrollbarWidth: 'none' }}
                onMouseEnter={() => setPaused(true)}
                onMouseLeave={() => setPaused(false)}
              >
                {reviews.map((review, i) => (
                  <div
                    key={i}
                    className="snap-start shrink-0"
                    style={{ width: `calc(${100 / itemsPerView}% - ${(itemsPerView - 1) * 20 / itemsPerView}px)` }}
                  >
                    <ReviewCard review={review} index={i} isRTL={isRTL} />
                  </div>
                ))}
              </div>

              {/* Arrows */}
              {reviews.length > itemsPerView && (
                <>
                  <button
                    onClick={goPrev}
                    aria-label={isRTL ? 'السابق' : 'Previous'}
                    className="absolute top-1/2 -translate-y-1/2 -left-2 lg:-left-4 w-10 h-10 rounded-full bg-white shadow-md border border-gray-100 flex items-center justify-center text-gray-700 hover:bg-blue-600 hover:text-white transition-colors z-10"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={goNext}
                    aria-label={isRTL ? 'التالي' : 'Next'}
                    className="absolute top-1/2 -translate-y-1/2 -right-2 lg:-right-4 w-10 h-10 rounded-full bg-white shadow-md border border-gray-100 flex items-center justify-center text-gray-700 hover:bg-blue-600 hover:text-white transition-colors z-10"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {/* Dots */}
            {reviews.length > itemsPerView && (
              <div className="flex justify-center gap-2 mt-6">
                {Array.from({ length: maxIndex + 1 }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setIndex(i)}
                    aria-label={`Go to slide ${i + 1}`}
                    className={`h-2 rounded-full transition-all ${
                      i === index ? 'w-6 bg-blue-600' : 'w-2 bg-gray-300'
                    }`}
                  />
                ))}
              </div>
            )}
          </>
        )}

        {/* Read More on Google */}
        <div className="text-center mt-10">
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl font-semibold shadow-md hover:shadow-lg hover:from-blue-700 hover:to-blue-800 transition-all"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#fff" />
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#fff" />
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#fff" />
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#fff" />
            </svg>
            {isRTL ? 'اقرأ المزيد من التقييمات على Google' : 'Read More Reviews on Google'}
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}