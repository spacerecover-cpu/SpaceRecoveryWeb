import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';
import { createPageUrl } from '@/utils';
import { useLanguage } from './LanguageContext';
import { BASE_URL } from '@/hooks/useSEO';

/**
 * Breadcrumbs — Visible breadcrumb navigation + BreadcrumbList schema.
 *
 * Future pages MUST include this component for SEO and UX.
 *
 * Usage:
 *   <Breadcrumbs
 *     items={[
 *       { name: 'Data Recovery', nameAr: 'استعادة البيانات', href: 'DataRecovery' },
 *       { name: 'HDD Recovery', nameAr: 'استرداد HDD', href: 'HDDRecovery' }
 *     ]}
 *   />
 */
export default function Breadcrumbs({ items = [] }) {
  const { isRTL } = useLanguage();

  const allItems = [
    { name: 'Home', nameAr: 'الرئيسية', href: 'Home' },
    ...items,
  ];

  useEffect(() => {
    document.getElementById('breadcrumb-schema')?.remove();
    const script = document.createElement('script');
    script.id = 'breadcrumb-schema';
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": allItems.map((item, index) => ({
        "@type": "ListItem",
        "position": index + 1,
        "name": item.name,
        "item": `${BASE_URL}${item.href === 'Home' ? '' : '/' + item.href}`
      }))
    });
    document.head.appendChild(script);

    return () => {
      document.getElementById('breadcrumb-schema')?.remove();
    };
  }, [JSON.stringify(items)]);

  return (
    <nav aria-label="Breadcrumb" className="container mx-auto px-4 pt-28 pb-2" dir={isRTL ? 'rtl' : 'ltr'}>
      <ol className="flex items-center gap-2 text-sm text-gray-500 flex-wrap">
        {allItems.map((item, index) => {
          const isLast = index === allItems.length - 1;
          return (
            <li key={item.href} className="flex items-center gap-2">
              {index === 0 && <Home className="w-3.5 h-3.5 flex-shrink-0" />}
              {isLast ? (
                <span className="text-gray-900 font-medium" aria-current="page">
                  {isRTL ? (item.nameAr || item.name) : item.name}
                </span>
              ) : (
                <Link to={createPageUrl(item.href)} className="hover:text-blue-600 transition-colors">
                  {isRTL ? (item.nameAr || item.name) : item.name}
                </Link>
              )}
              {!isLast && (
                <ChevronRight className={`w-3.5 h-3.5 text-gray-400 flex-shrink-0 ${isRTL ? 'rotate-180' : ''}`} />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}