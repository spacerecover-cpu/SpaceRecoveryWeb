import React from 'react';
import { Phone, Mail, Clock, MapPin, Globe } from 'lucide-react';
import { useLanguage } from './LanguageContext';
import AzaibaMallLink from './AzaibaMallLink';

export default function EmergencyBanner() {
  const { isRTL, toggleLanguage } = useLanguage();

  return (
    <div className="fixed top-0 left-0 right-0 z-[60] bg-red-600 text-white" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="mx-auto w-full max-w-7xl px-4">
        <div className="flex items-center justify-between h-10 text-xs">
          {/* Left info items */}
          <div className="flex items-center gap-4 sm:gap-5 min-w-0">
            <a href="tel:+96896312346" className="flex items-center gap-1.5 hover:text-red-100 transition-colors whitespace-nowrap">
              <Phone className="w-3 h-3 flex-shrink-0" />
              <span>+968 963 12346</span>
            </a>
            <a href="mailto:info@spacedatarecovery.com" className="hidden sm:flex items-center gap-1.5 hover:text-red-100 transition-colors whitespace-nowrap">
              <Mail className="w-3 h-3 flex-shrink-0" />
              <span>info@spacedatarecovery.com</span>
            </a>
            <div className="hidden md:flex items-center gap-1.5 whitespace-nowrap">
              <Clock className="w-3 h-3 flex-shrink-0" />
              <span>{isRTL ? 'الأحد - الخميس: 9ص - 8م' : 'Sun – Thu: 9AM – 8PM'}</span>
            </div>
            <div className="hidden lg:flex items-center gap-1.5 whitespace-nowrap">
              <MapPin className="w-3 h-3 flex-shrink-0" />
              <AzaibaMallLink>{isRTL ? 'العذيبة مول' : 'Azaiba Mall'}</AzaibaMallLink>
            </div>
          </div>

          {/* Right: language toggle */}
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={isRTL ? 'Switch to English' : 'تبديل إلى العربية'}
            className="flex items-center gap-1.5 border border-white/40 hover:bg-white/10 px-3 py-2 rounded text-sm font-medium cursor-pointer flex-shrink-0 whitespace-nowrap select-none"
            style={{ touchAction: 'manipulation' }}
          >
            <Globe className="w-4 h-4 flex-shrink-0" />
            <span>{isRTL ? 'English' : 'العربية'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}