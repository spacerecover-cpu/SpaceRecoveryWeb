import { useEffect, useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { Home, Search, Phone, MessageCircle, AlertTriangle } from 'lucide-react';
import { createPageUrl } from '@/utils';
import { useLanguage } from '../components/common/LanguageContext';
import { base44 } from '@/api/base44Client';
import { track } from '@/lib/analytics';

export default function PageNotFound({}) {
    const location = useLocation();
    const { isRTL } = useLanguage();
    const pageName = location.pathname.substring(1);
    const [isAdmin, setIsAdmin] = useState(false);

    useEffect(() => {
        document.title = 'Page Not Found | Space Data Recovery';
        track('404_view', { path: location.pathname });
        base44.auth.me().then(user => setIsAdmin(user?.role === 'admin')).catch(() => {});
    }, [location.pathname]);

    return (
        <div className="min-h-[60vh] flex items-center justify-center px-4 py-20" dir={isRTL ? 'rtl' : 'ltr'}>
            <div className="max-w-lg w-full text-center">
                <div className="mb-6">
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-red-100 rounded-full mb-4">
                        <AlertTriangle className="w-10 h-10 text-red-600" />
                    </div>
                    <h1 className="text-7xl font-bold text-gray-900 mb-2">404</h1>
                    <div className="h-1 w-16 bg-blue-600 mx-auto rounded-full mb-6"></div>
                    <h2 className="text-2xl font-semibold text-gray-800 mb-3">
                        {isRTL ? 'الصفحة غير موجودة' : 'Page Not Found'}
                    </h2>
                    <p className="text-gray-600 mb-8">
                        {isRTL
                            ? `عذراً، الصفحة "${pageName}" غير موجودة. قد تكون قد انتقلت أو حُذفت.`
                            : `The page "${pageName}" could not be found. It may have been moved or deleted.`}
                    </p>
                </div>

                {isAdmin && (
                    <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-lg text-left">
                        <p className="text-sm font-medium text-amber-800">Admin Note</p>
                        <p className="text-sm text-amber-700 mt-1">
                            This page hasn't been created yet. Ask the AI to implement it in the chat.
                        </p>
                    </div>
                )}

                <div className="flex flex-col sm:flex-row gap-3 justify-center mb-8">
                    <Link to={createPageUrl('Home')} className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors">
                        <Home className="w-4 h-4" />
                        {isRTL ? 'العودة للرئيسية' : 'Back to Home'}
                    </Link>
                    <Link to={createPageUrl('Sitemap')} className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white border border-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors">
                        <Search className="w-4 h-4" />
                        {isRTL ? 'تصفح الموقع' : 'Browse Sitemap'}
                    </Link>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <a href="tel:+96896312346" className="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm text-gray-600 hover:text-blue-600 transition-colors">
                        <Phone className="w-4 h-4" />
                        +968 963 12346
                    </a>
                    <a href="https://api.whatsapp.com/send?phone=96896312346" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm text-gray-600 hover:text-green-600 transition-colors">
                        <MessageCircle className="w-4 h-4" />
                        WhatsApp
                    </a>
                </div>
            </div>
        </div>
    );
}