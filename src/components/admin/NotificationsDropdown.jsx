import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Bell, AlertTriangle, FileText, MessageSquare, Image as ImageIcon, Link2, Languages } from 'lucide-react';
import { base44 } from '@/api/base44Client';

export default function NotificationsDropdown() {
  const [open, setOpen] = useState(false);
  const [counts, setCounts] = useState({ newInquiries: 0, draftBlogs: 0, gallery: 0 });
  const [loading, setLoading] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const onClick = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  const load = async () => {
    if (loading) return;
    setLoading(true);
    try {
      const [inq, blogs, gallery] = await Promise.all([
        base44.entities.ContactInquiry.filter({ status: 'new' }),
        base44.entities.BlogPost.filter({}),
        base44.entities.GalleryItem.filter({}),
      ]);
      setCounts({
        newInquiries: inq.length,
        draftBlogs: blogs.filter(b => !b.published).length,
        gallery: gallery.length,
      });
    } catch {}
    setLoading(false);
  };

  useEffect(() => { if (open) load(); }, [open]);

  const total = counts.newInquiries + counts.draftBlogs;

  const alerts = [
    { icon: MessageSquare, color: 'text-red-500 bg-red-50 dark:bg-red-500/10', title: `${counts.newInquiries} new contact enquiries`, sub: 'Awaiting response', to: '/admin/reviews' },
    { icon: FileText, color: 'text-amber-500 bg-amber-50 dark:bg-amber-500/10', title: `${counts.draftBlogs} unpublished blog drafts`, sub: 'Pending publish', to: '/admin/blog' },
    { icon: AlertTriangle, color: 'text-orange-500 bg-orange-50 dark:bg-orange-500/10', title: 'Missing SEO on several pages', sub: 'Run SEO audit', to: '/admin/seo' },
    { icon: ImageIcon, color: 'text-violet-500 bg-violet-50 dark:bg-violet-500/10', title: 'Images missing ALT text', sub: `${counts.gallery} gallery items`, to: '/admin/gallery' },
    { icon: Link2, color: 'text-blue-500 bg-blue-50 dark:bg-blue-500/10', title: 'Broken links detected', sub: 'Run link checker', to: '/admin/module/broken-links' },
    { icon: Languages, color: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-500/10', title: 'Untranslated Arabic pages', sub: 'Review translation status', to: '/admin/module/translation-status' },
  ];

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(o => !o)}
        className="relative p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors"
      >
        <Bell className="w-4 h-4" />
        {total > 0 && (
          <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 text-white text-[9px] rounded-full flex items-center justify-center font-bold">
            {total > 9 ? '9+' : total}
          </span>
        )}
      </button>
      {open && (
        <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-slate-900 rounded-xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden z-50">
          <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <p className="text-sm font-semibold text-slate-800 dark:text-white">Notifications</p>
            <span className="text-[10px] text-slate-400">{total} actionable</span>
          </div>
          <div className="max-h-96 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
            {alerts.map((a, i) => (
              <Link key={i} to={a.to} onClick={() => setOpen(false)} className="flex items-start gap-3 px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${a.color}`}>
                  <a.icon className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-slate-800 dark:text-slate-200">{a.title}</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">{a.sub}</p>
                </div>
              </Link>
            ))}
          </div>
          <Link to="/admin" onClick={() => setOpen(false)} className="block text-center text-xs text-blue-600 dark:text-blue-400 py-2.5 hover:bg-slate-50 dark:hover:bg-slate-800 font-medium">
            View all activity
          </Link>
        </div>
      )}
    </div>
  );
}