import React from 'react';
import { LanguageProvider, useLanguage } from './components/common/LanguageContext';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import ScrollToTop from './components/common/ScrollToTop';
import EmergencyBanner from './components/common/EmergencyBanner';
import WhatsAppButton from './components/common/WhatsAppButton';
import AIChatBot from './components/chat/AIChatBot';
import StickyMobileCTA from './components/common/StickyMobileCTA';

function LayoutContent({ children }) {
  const { isRTL } = useLanguage();
  
  return (
    <div className={`min-h-screen flex flex-col overflow-x-clip ${isRTL ? 'font-arabic' : ''}`} dir={isRTL ? 'rtl' : 'ltr'}>
      <style>{`
        :root {
          --color-primary: #2563eb;
          --color-primary-dark: #1d4ed8;
          --color-secondary: #ef4444;
          --color-accent: #f59e0b;
        }
        
        body {
          font-family: 'IBM Plex Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        }
        
        .font-arabic {
          font-family: 'IBM Plex Sans Arabic', 'IBM Plex Sans', sans-serif;
        }
        
        /* Custom scrollbar */
        ::-webkit-scrollbar {
          width: 8px;
        }
        ::-webkit-scrollbar-track {
          background: #f1f5f9;
        }
        ::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 4px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: #94a3b8;
        }
        
        /* Smooth scroll */
        html {
          scroll-behavior: smooth;
        }
        
        /* Animation utilities */
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
      
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-blue-600 focus:text-white focus:rounded-lg focus:shadow-lg">
        {isRTL ? 'تخطي إلى المحتوى الرئيسي' : 'Skip to main content'}
      </a>
      <ScrollToTop />
      <EmergencyBanner />
      <Header />

      <main id="main-content" className="flex-1 pb-16 lg:pb-0">
        {children}
      </main>

      <Footer />
      <WhatsAppButton />
      <StickyMobileCTA />
      <AIChatBot />
    </div>
  );
}

export default function Layout({ children }) {
  return (
    <LanguageProvider>
      <LayoutContent>
        {children}
      </LayoutContent>
    </LanguageProvider>
  );
}