import React, { useEffect } from 'react';
import HeroSection from '../components/home/HeroSection';
import PhotoCarousel from '../components/home/PhotoCarousel';
import HowItWorksSection from '../components/home/HowItWorksSection';
import FeaturesSection from '../components/home/FeaturesSection';
import WhyChooseUsSection from '../components/home/WhyChooseUsSection';
import ServicesSection from '../components/home/ServicesSection';
import SupportedBrandsSection from '../components/home/SupportedBrandsSection';
import RecoveryTypesSection from '../components/home/RecoveryTypesSection';
import GetQuoteBanner from '../components/home/GetQuoteBanner';
import FeaturedReviewsCarousel from '../components/reviews/FeaturedReviewsCarousel';
import VideoLabSection from '../components/home/VideoLabSection';
import SocialMediaSection from '../components/home/SocialMediaSection';
import RecentBlogPosts from '../components/home/RecentBlogPosts';
import CTASection from '../components/home/CTASection';

export default function Home() {
  useEffect(() => {
    window.scrollTo(0, 0);

    // SEO: Update page metadata for Oman
    document.title = 'Data Recovery Oman | ISO Certified Lab in Muscat | Space Data Recovery';
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', "Oman's leading data recovery company. ISO-certified clean room in Muscat. HDD, SSD, RAID, mobile & CCTV recovery. 96% success rate. No Data – No Fee. Serving all of Oman.");
    } else {
      const meta = document.createElement('meta');
      meta.name = 'description';
      meta.content = "Oman's leading data recovery company. ISO-certified clean room in Muscat. HDD, SSD, RAID, mobile & CCTV recovery. 96% success rate. No Data – No Fee. Serving all of Oman.";
      document.head.appendChild(meta);
    }

    // Keywords meta tag
    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (!metaKeywords) {
      metaKeywords = document.createElement('meta');
      metaKeywords.name = 'keywords';
      document.head.appendChild(metaKeywords);
    }
    metaKeywords.setAttribute('content', 'data recovery Oman, data recovery Muscat, استعادة البيانات عمان, HDD recovery Muscat, SSD recovery Oman, RAID recovery Muscat, digital forensics Oman, clean room Muscat, data recovery Salalah, data recovery Sohar');

    // Open Graph
    let ogTitle = document.querySelector('meta[property="og:title"]');
    if (!ogTitle) {
      ogTitle = document.createElement('meta');
      ogTitle.setAttribute('property', 'og:title');
      document.head.appendChild(ogTitle);
    }
    ogTitle.setAttribute('content', 'Professional Data Recovery Services in Oman | Space Data Recovery Muscat');

    let ogDescription = document.querySelector('meta[property="og:description"]');
    if (!ogDescription) {
      ogDescription = document.createElement('meta');
      ogDescription.setAttribute('property', 'og:description');
      document.head.appendChild(ogDescription);
    }
    ogDescription.setAttribute('content', 'Oman\'s leading data recovery company. ISO-certified lab in Muscat with 10+ years experience. 96% success rate. Serving all of Oman.');

    let ogImage = document.querySelector('meta[property="og:image"]');
    if (!ogImage) {
      ogImage = document.createElement('meta');
      ogImage.setAttribute('property', 'og:image');
      document.head.appendChild(ogImage);
    }
    ogImage.setAttribute('content', 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/17a50ea85_SpaceRecoveryLogoBlue.png');

    let ogLocale = document.querySelector('meta[property="og:locale"]');
    if (!ogLocale) {
      ogLocale = document.createElement('meta');
      ogLocale.setAttribute('property', 'og:locale');
      document.head.appendChild(ogLocale);
    }
    ogLocale.setAttribute('content', 'en_OM');

    // Canonical URL
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', 'https://www.spacedatarecovery.com/');
  }, []);

  // Schema.org LocalBusiness structured data
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Space Data Recovery",
    "image": "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692c780a967ac9ebd28b7a0e/17a50ea85_SpaceRecoveryLogoBlue.png",
    "description": "Professional data recovery, digital forensics, and IT services in Oman. ISO-certified clean room facility in Muscat.",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Office #204, 2nd Floor, Azaiba Mall, Azaiba",
      "addressLocality": "Muscat",
      "addressRegion": "Muscat Governorate",
      "postalCode": "130",
      "addressCountry": "OM"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "23.5880",
      "longitude": "58.3829"
    },
    "telephone": "+968-963-12346",
    "email": "info@spacedatarecovery.com",
    "url": typeof window !== 'undefined' ? window.location.origin : 'https://www.spacedatarecovery.com',
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
        "opens": "09:00",
        "closes": "20:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": "Saturday",
        "opens": "10:00",
        "closes": "20:00"
      }
    ],
    "priceRange": "$$",
    "areaServed": [
      {"@type": "City", "name": "Muscat"},
      {"@type": "City", "name": "Salalah"},
      {"@type": "City", "name": "Sohar"},
      {"@type": "City", "name": "Nizwa"},
      {"@type": "City", "name": "Buraimi"},
      {"@type": "Country", "name": "Oman"}
    ]
  };

  return (
    <div>
      {/* SEO Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify(schemaData)}
      </script>
      <HeroSection />
      <PhotoCarousel />
      <HowItWorksSection />
      <WhyChooseUsSection />
      <ServicesSection />
      <SupportedBrandsSection />
      <RecoveryTypesSection />
      <GetQuoteBanner />
      <VideoLabSection />
      <FeaturedReviewsCarousel />
      <SocialMediaSection />
      <RecentBlogPosts />
      <CTASection />
    </div>
  );
}