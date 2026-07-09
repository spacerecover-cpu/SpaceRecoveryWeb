import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { MessageSquare, FileText, Star, Image } from 'lucide-react';

const COLORS = ['#2563eb','#10b981','#f59e0b','#ef4444','#8b5cf6','#06b6d4'];

export default function AdminAnalytics() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const [inquiries, posts, reviews, gallery] = await Promise.all([
        base44.entities.ContactInquiry.filter({}),
        base44.entities.BlogPost.filter({}),
        base44.entities.Review.filter({}),
        base44.entities.GalleryItem.filter({}),
      ]);

      // Inquiries by service
      const byService = {};
      inquiries.forEach(i => { const s = i.service_type || 'other'; byService[s] = (byService[s] || 0) + 1; });
      const serviceData = Object.entries(byService).map(([name, value]) => ({ name, value }));

      // Inquiries by month (last 6)
      const byMonth = {};
      const now = new Date();
      for (let i = 5; i >= 0; i--) { const d = new Date(now.getFullYear(), now.getMonth() - i, 1); byMonth[d.toLocaleString('default',{month:'short'})] = 0; }
      inquiries.forEach(i => { const d = new Date(i.created_date); const m = d.toLocaleString('default',{month:'short'}); if (m in byMonth) byMonth[m]++; });
      const monthData = Object.entries(byMonth).map(([month, count]) => ({ month, count }));

      // Blog by category
      const byCat = {};
      posts.forEach(p => { byCat[p.category || 'other'] = (byCat[p.category || 'other'] || 0) + 1; });
      const catData = Object.entries(byCat).map(([name, value]) => ({ name, value }));

      setData({ inquiries, posts, reviews, gallery, serviceData, monthData, catData });
      setLoading(false);
    }
    load();
  }, []);

  if (loading) return <div className="flex justify-center p-20"><div className="w-7 h-7 border-4 border-slate-200 border-t-blue-600 rounded-full animate-spin" /></div>;

  const stats = [
    { label: 'Total Inquiries', value: data.inquiries.length, icon: MessageSquare, color: 'text-blue-600 bg-blue-50' },
    { label: 'Blog Posts', value: data.posts.length, icon: FileText, color: 'text-emerald-600 bg-emerald-50' },
    { label: 'Reviews', value: data.reviews.length, icon: Star, color: 'text-yellow-600 bg-yellow-50' },
    { label: 'Gallery Images', value: data.gallery.length, icon: Image, color: 'text-purple-600 bg-purple-50' },
  ];

  const avgRating = data.reviews.length ? (data.reviews.reduce((s, r) => s + (r.rating || 0), 0) / data.reviews.length).toFixed(1) : 'N/A';

  return (
    <div>
      <h1 className="text-xl font-bold text-slate-900 mb-6">Analytics Dashboard</h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {stats.map(s => (
          <div key={s.label} className="bg-white rounded-xl border border-slate-200 p-4">
            <div className={`w-9 h-9 rounded-lg flex items-center justify-center mb-3 ${s.color}`}><s.icon className="w-4 h-4" /></div>
            <p className="text-2xl font-bold text-slate-900">{s.value}</p>
            <p className="text-xs text-slate-500 mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <h2 className="font-semibold text-slate-800 mb-4 text-sm">Inquiries (Last 6 Months)</h2>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={data.monthData}><XAxis dataKey="month" tick={{fontSize:11}} /><YAxis tick={{fontSize:11}} /><Tooltip /><Bar dataKey="count" fill="#2563eb" radius={[4,4,0,0]} /></BarChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <h2 className="font-semibold text-slate-800 mb-4 text-sm">Inquiries by Service</h2>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart><Pie data={data.serviceData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={65} label={({name, percent}) => `${name} ${(percent*100).toFixed(0)}%`} labelLine={false} fontSize={9}>
              {data.serviceData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
            </Pie><Tooltip /></PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <h2 className="font-semibold text-slate-800 mb-4 text-sm">Blog Posts by Category</h2>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={data.catData} layout="vertical"><XAxis type="number" tick={{fontSize:11}} /><YAxis dataKey="name" type="category" tick={{fontSize:10}} width={90} /><Tooltip /><Bar dataKey="value" fill="#10b981" radius={[0,4,4,0]} /></BarChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <h2 className="font-semibold text-slate-800 mb-4 text-sm">Review Summary</h2>
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
              <span className="text-sm text-slate-600">Average Rating</span>
              <span className="font-bold text-slate-900 text-lg">{avgRating} ⭐</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
              <span className="text-sm text-slate-600">Featured Reviews</span>
              <span className="font-bold text-slate-900">{data.reviews.filter(r => r.is_featured).length}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
              <span className="text-sm text-slate-600">Pending Inquiries</span>
              <span className="font-bold text-slate-900">{data.inquiries.filter(i => i.status === 'new').length}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}