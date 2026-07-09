import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import {
  Users, MessageSquare, MessageCircle, Star, FileText, Image as ImageIcon,
  ArrowRight, TrendingUp, Search, Award, BarChart3, ChevronRight, Activity,
} from 'lucide-react';
import StatCard from '@/components/admin/StatCard';

export default function AdminDashboard() {
  const [stats, setStats] = useState({ blogs: 0, draftBlogs: 0, gallery: 0, faqs: 0, reviews: 0, avgRating: 0, inquiries: 0, newInquiries: 0, testimonials: 0 });
  const [recentInquiries, setRecentInquiries] = useState([]);
  const [recentPosts, setRecentPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    base44.auth.me().then((u) => setUser(u)).catch(() => {});
    async function load() {
      try {
        const [blogs, gallery, faqs, reviews, inquiries, testimonials] = await Promise.all([
          base44.entities.BlogPost.filter({}),
          base44.entities.GalleryItem.filter({}),
          base44.entities.FAQ.filter({}),
          base44.entities.Review.filter({}),
          base44.entities.ContactInquiry.filter({}),
          base44.entities.Testimonial.filter({}),
        ]);
        const newInqs = inquiries.filter((i) => i.status === 'new');
        const rated = reviews.filter((r) => r.rating);
        const avg = rated.length ? (rated.reduce((s, r) => s + r.rating, 0) / rated.length).toFixed(1) : '0.0';
        setStats({
          blogs: blogs.length,
          draftBlogs: blogs.filter((b) => !b.published).length,
          gallery: gallery.length,
          faqs: faqs.length,
          reviews: reviews.length,
          avgRating: avg,
          inquiries: inquiries.length,
          newInquiries: newInqs.length,
          testimonials: testimonials.length,
        });
        setRecentInquiries(inquiries.sort((a, b) => new Date(b.created_date) - new Date(a.created_date)).slice(0, 6));
        setRecentPosts(blogs.sort((a, b) => new Date(b.created_date) - new Date(a.created_date)).slice(0, 5));
      } catch (e) {}
      setLoading(false);
    }
    load();
  }, []);

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 18) return 'Good afternoon';
    return 'Good evening';
  };

  const statusColor = { new: 'bg-blue-100 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400', 'in-progress': 'bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400', resolved: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400' };
  const catColors = { 'case-study': 'bg-purple-100 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400', guide: 'bg-blue-100 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400', news: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400', tips: 'bg-amber-100 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400' };

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{greeting()}{user ? `, ${user.full_name?.split(' ')[0]}` : ''} 👋</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Here's what's happening across your Space Recovery website.</p>
        </div>
        <Link to="/" target="_blank" className="text-xs text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1">
          View live site <ArrowRight className="w-3 h-3" />
        </Link>
      </div>

      {/* Stat widgets */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
        <StatCard label="Today's Visitors" value="—" icon={Users} accent="blue" hint="Connect Google Analytics" />
        <StatCard label="Total Leads" value={loading ? '…' : stats.inquiries} icon={MessageSquare} accent="emerald" to="/admin/reviews" />
        <StatCard label="WhatsApp Messages" value="—" icon={MessageCircle} accent="green" hint="Connect WhatsApp" />
        <StatCard label="Review Rating" value={loading ? '…' : `${stats.avgRating}★`} icon={Star} accent="amber" to="/admin/reviews" />
        <StatCard label="Pending Reviews" value={loading ? '…' : stats.reviews} icon={Award} accent="rose" to="/admin/reviews" />
        <StatCard label="Pending Blogs" value={loading ? '…' : stats.draftBlogs} icon={FileText} accent="violet" to="/admin/blog" />
      </div>

      {/* Analytics CTA + quick stats */}
      <div className="grid lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-6 text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '24px 24px' }} />
          <div className="relative">
            <div className="flex items-center gap-2 mb-2">
              <BarChart3 className="w-5 h-5" />
              <h2 className="font-semibold">Business Analytics</h2>
            </div>
            <p className="text-blue-100 text-sm max-w-md">Connect Google Analytics & Search Console to unlock live visitors, traffic sources, top keywords, conversions and page performance.</p>
            <div className="grid grid-cols-3 gap-4 mt-5">
              {[
                { label: 'Top Keywords', value: '—' },
                { label: 'Top Pages', value: '—' },
                { label: 'Conversions', value: '—' },
              ].map((m) => (
                <div key={m.label} className="bg-white/10 rounded-xl p-3 backdrop-blur-sm">
                  <p className="text-2xl font-bold">{m.value}</p>
                  <p className="text-[11px] text-blue-100">{m.label}</p>
                </div>
              ))}
            </div>
            <Link to="/admin/analytics" className="inline-flex items-center gap-1.5 mt-5 px-4 py-2 bg-white text-blue-700 rounded-lg text-sm font-semibold hover:bg-blue-50 transition-colors">
              Open Analytics <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm">
          <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-blue-500" />Content Overview
          </h3>
          <div className="space-y-3">
            {[
              { label: 'Knowledge Center', value: stats.blogs, to: '/admin/blog', color: 'text-blue-600' },
              { label: 'Gallery / Media', value: stats.gallery, to: '/admin/gallery', color: 'text-violet-600' },
              { label: 'FAQs', value: stats.faqs, to: '/admin/faq', color: 'text-amber-600' },
              { label: 'Testimonials', value: stats.testimonials, to: '/admin/module/testimonials', color: 'text-emerald-600' },
              { label: 'Images Uploaded', value: stats.gallery, to: '/admin/media', color: 'text-rose-600' },
            ].map((row) => (
              <Link key={row.label} to={row.to} className="flex items-center justify-between text-sm py-1.5 group">
                <span className="text-slate-600 dark:text-slate-300">{row.label}</span>
                <span className={`font-bold ${row.color}`}>{loading ? '…' : row.value}<ChevronRight className="w-3 h-3 inline ml-1 opacity-0 group-hover:opacity-100 transition-opacity" /></span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Recent lists */}
      <div className="grid lg:grid-cols-2 gap-5">
        {/* Recent contact requests */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-blue-600" />
              <h2 className="font-semibold text-slate-900 dark:text-white text-sm">Recent Contact Requests</h2>
              {stats.newInquiries > 0 && <span className="w-5 h-5 bg-red-500 text-white text-[10px] rounded-full flex items-center justify-center font-bold">{stats.newInquiries}</span>}
            </div>
            <Link to="/admin/reviews" className="text-blue-600 dark:text-blue-400 text-xs flex items-center gap-1 hover:underline font-medium">View all <ArrowRight className="w-3 h-3" /></Link>
          </div>
          {recentInquiries.length === 0 ? (
            <div className="p-8 text-center text-slate-400 text-sm">No inquiries yet.</div>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {recentInquiries.map((inq) => (
                <div key={inq.id} className="px-5 py-3.5 flex items-center gap-3 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-slate-400 to-slate-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                    {inq.name?.charAt(0)?.toUpperCase() || '?'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-800 dark:text-slate-200 truncate">{inq.name}</p>
                    <p className="text-xs text-slate-400 truncate">{inq.message}</p>
                  </div>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold flex-shrink-0 ${statusColor[inq.status] || 'bg-slate-100 text-slate-600'}`}>{inq.status}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Latest blog posts */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-blue-600" />
              <h2 className="font-semibold text-slate-900 dark:text-white text-sm">Latest Knowledge Center Posts</h2>
            </div>
            <Link to="/admin/blog" className="text-blue-600 dark:text-blue-400 text-xs flex items-center gap-1 hover:underline font-medium">Manage <ArrowRight className="w-3 h-3" /></Link>
          </div>
          {recentPosts.length === 0 ? (
            <div className="p-8 text-center">
              <p className="text-slate-400 text-sm">No posts yet.</p>
              <Link to="/admin/blog" className="text-blue-600 dark:text-blue-400 text-sm mt-2 inline-block hover:underline">Create your first post →</Link>
            </div>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {recentPosts.map((p) => (
                <div key={p.id} className="px-5 py-3.5 flex items-center gap-3 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  {p.featured_image ? (
                    <img src={p.featured_image} alt="" className="w-9 h-9 rounded-lg object-cover flex-shrink-0 border border-slate-100" />
                  ) : (
                    <div className="w-9 h-9 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center flex-shrink-0"><FileText className="w-4 h-4 text-slate-400" /></div>
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-800 dark:text-slate-200 truncate">{p.title}</p>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <span className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${catColors[p.category] || 'bg-slate-100 text-slate-500'}`}>{p.category}</span>
                      {p.read_time && <span className="text-[10px] text-slate-400">{p.read_time}m read</span>}
                    </div>
                  </div>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold flex-shrink-0 ${p.published ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400' : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'}`}>
                    {p.published ? 'Live' : 'Draft'}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Top devices / brands placeholder */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Top Devices', icon: Activity, items: ['Hard Drives', 'SSD', 'RAID', 'Mobile'] },
          { label: 'Top Brands', icon: Search, items: ['Seagate', 'WD', 'Samsung', 'Toshiba'] },
          { label: 'Latest Recovery Cases', icon: FileText, items: ['RAID rebuild', 'iPhone water damage', 'SSD firmware', 'Clicking HDD'] },
          { label: 'Top Pages', icon: TrendingUp, items: ['HDD Recovery', 'Pricing', 'Contact', 'SSD Recovery'] },
        ].map((card) => (
          <div key={card.label} className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <card.icon className="w-4 h-4 text-blue-500" />
              <h3 className="text-xs font-semibold text-slate-700 dark:text-slate-200">{card.label}</h3>
            </div>
            <ul className="space-y-1.5">
              {card.items.map((it) => (
                <li key={it} className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-600" />{it}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}