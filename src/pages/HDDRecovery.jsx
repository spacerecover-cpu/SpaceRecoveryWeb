import React, { useEffect } from 'react';
import { useLanguage } from '../components/common/LanguageContext';
import HDDHero from '../components/hdd/HDDHero';
import HDDDriveTypes from '../components/hdd/HDDDriveTypes';
import HDDDiagram from '../components/hdd/HDDDiagram';
import HDDSymptoms from '../components/hdd/HDDSymptoms';
import HDDProcess from '../components/hdd/HDDProcess';
import HDDWhyChooseUs from '../components/hdd/HDDWhyChooseUs';
import HDDEquipment from '../components/hdd/HDDEquipment';
import HDDBrands from '../components/hdd/HDDBrands';
import HDDDosDonts from '../components/hdd/HDDDosDonts';
import HDDCaseStudies from '../components/hdd/HDDCaseStudies';
import HDDFAQ from '../components/hdd/HDDFAQ';
import HDDEvalForm from '../components/hdd/HDDEvalForm';
import HDDRelatedPosts from '../components/hdd/HDDRelatedPosts';
import HDDFinalCTA from '../components/hdd/HDDFinalCTA';

export default function HDDRecovery() {
  const { isRTL } = useLanguage();

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'Professional Hard Drive Data Recovery in Oman | Space Data Recovery';
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', 'Expert HDD data recovery in Muscat, Oman. Desktop, laptop, server, external & CCTV hard drive recovery. ISO-certified clean room. PC-3000 certified. No Data – No Fee. Call +968 963 12346.');

    // Structured data
    const existingSchema = document.getElementById('hdd-schema');
    if (existingSchema) existingSchema.remove();
    const script = document.createElement('script');
    script.id = 'hdd-schema';
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Service",
      "name": isRTL ? "استعادة بيانات الأقراص الصلبة في عُمان" : "Hard Drive Data Recovery in Oman",
      "provider": {
        "@type": "LocalBusiness",
        "name": "Space Data Recovery",
        "telephone": "+96896312346",
        "address": { "@type": "PostalAddress", "addressLocality": "Muscat", "addressCountry": "OM" }
      },
      "description": "Professional hard drive data recovery services in Oman. Desktop, laptop, external, NAS, server, CCTV and enterprise HDD recovery.",
      "areaServed": "Oman",
      "serviceType": "Data Recovery"
    });
    document.head.appendChild(script);

    // Breadcrumb schema
    const existingBc = document.getElementById('hdd-breadcrumb');
    if (existingBc) existingBc.remove();
    const bc = document.createElement('script');
    bc.id = 'hdd-breadcrumb';
    bc.type = 'application/ld+json';
    bc.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": window.location.origin },
        { "@type": "ListItem", "position": 2, "name": "Data Recovery", "item": `${window.location.origin}/DataRecovery` },
        { "@type": "ListItem", "position": 3, "name": "HDD Recovery", "item": window.location.href }
      ]
    });
    document.head.appendChild(bc);

    return () => {
      document.getElementById('hdd-schema')?.remove();
      document.getElementById('hdd-breadcrumb')?.remove();
    };
  }, [isRTL]);

  return (
    <div>
      <HDDHero />
      <HDDDriveTypes />
      <HDDDiagram />
      <HDDSymptoms />
      <HDDProcess />
      <HDDWhyChooseUs />
      <HDDEquipment />
      <HDDBrands />
      <HDDDosDonts />
      <HDDCaseStudies />
      <HDDFAQ />
      <HDDRelatedPosts />
      <HDDEvalForm />
      <HDDFinalCTA />
    </div>
  );
}