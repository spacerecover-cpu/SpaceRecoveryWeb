import React, { useState, useEffect } from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { useLanguage } from './LanguageContext';

export default function StickyMobileCTA() {
  const { isRTL } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 200);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-50 lg:hidden bg-white border-t border-gray-200 shadow-2xl px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] flex gap-3"
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <a
        href="tel:+96896312346"
        className="flex-1 flex items-center justify-center gap-2 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold text-sm transition-colors"
      >
        <Phone className="w-4 h-4" />
        {isRTL ? 'اتصل الآن' : 'Call Now'}
      </a>
      <a
        href="https://api.whatsapp.com/send?phone=96896312346&text=Hello%20Space%20Recovery!%20I%20need%20help%20with%20data%20recovery."
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 flex items-center justify-center gap-2 py-3 bg-green-500 hover:bg-green-600 text-white rounded-xl font-semibold text-sm transition-colors"
      >
        <MessageCircle className="w-4 h-4" />
        {isRTL ? 'واتساب' : 'WhatsApp'}
      </a>
    </div>
  );
}