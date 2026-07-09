import React, { useState } from 'react';
import { Search, ChevronDown, ChevronRight } from 'lucide-react';

const FIELDS = ['seo_title', 'meta_description', 'focus_keyword', 'slug', 'canonical_url', 'og_title', 'og_description'];

export default function SeoPanel({ value = {}, onChange }) {
  const [open, setOpen] = useState(true);
  const v = { seo_title: '', meta_description: '', focus_keyword: '', keywords: '', slug: '', canonical_url: '', og_title: '', og_description: '', og_image: '', twitter_card: 'summary_large_image', schema_type: 'Article', breadcrumb: '', index: true, robots: 'index, follow', redirect_url: '', ...value };

  const set = (key, val) => onChange?.({ ...v, [key]: val });
  const filled = FIELDS.filter((f) => String(v[f] ?? '').trim().length > 0).length;
  const score = Math.round((filled / FIELDS.length) * 100);
  const color = score < 50 ? '#ef4444' : score < 80 ? '#f59e0b' : '#10b981';
  const circ = 2 * Math.PI * 18;

  const inputCls = 'w-full px-3 py-2 text-sm rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-blue-500/30';
  const labelCls = 'block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1';

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
      <button onClick={() => setOpen(o => !o)} className="w-full flex items-center gap-2 px-4 py-3 border-b border-slate-100 dark:border-slate-800">
        {open ? <ChevronDown className="w-4 h-4 text-slate-400" /> : <ChevronRight className="w-4 h-4 text-slate-400" />}
        <Search className="w-4 h-4 text-blue-500" />
        <span className="text-sm font-semibold text-slate-800 dark:text-white flex-1 text-left">SEO Panel</span>
        <div className="flex items-center gap-2">
          <svg width="44" height="44" viewBox="0 0 44 44" className="-mr-1">
            <circle cx="22" cy="22" r="18" fill="none" stroke="#e2e8f0" strokeWidth="4" className="dark:stroke-slate-800" />
            <circle cx="22" cy="22" r="18" fill="none" stroke={color} strokeWidth="4" strokelinecap="round" strokeDasharray={circ} strokeDashoffset={circ - (score / 100) * circ} transform="rotate(-90 22 22)" />
            <text x="22" y="26" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200" style={{ fontSize: 11, fontWeight: 700 }}>{score}</text>
          </svg>
        </div>
      </button>
      {open && (
        <div className="p-4 space-y-4">
          <div className="grid grid-cols-1 gap-3">
            <div><label className={labelCls}>SEO Title</label><input value={v.seo_title} onChange={(e) => set('seo_title', e.target.value)} className={inputCls} placeholder="Page title for search engines" /></div>
            <div><label className={labelCls}>Meta Description</label><textarea value={v.meta_description} onChange={(e) => set('meta_description', e.target.value)} rows={2} className={inputCls} placeholder="155-character summary" /></div>
            <div className="grid grid-cols-2 gap-3">
              <div><label className={labelCls}>Focus Keyword</label><input value={v.focus_keyword} onChange={(e) => set('focus_keyword', e.target.value)} className={inputCls} /></div>
              <div><label className={labelCls}>Slug</label><input value={v.slug} onChange={(e) => set('slug', e.target.value)} className={inputCls} placeholder="page-url-slug" /></div>
            </div>
            <div><label className={labelCls}>Keywords</label><input value={v.keywords} onChange={(e) => set('keywords', e.target.value)} className={inputCls} placeholder="comma, separated, keywords" /></div>
            <div><label className={labelCls}>Canonical URL</label><input value={v.canonical_url} onChange={(e) => set('canonical_url', e.target.value)} className={inputCls} placeholder="https://…" /></div>
          </div>
          <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
            <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wide mb-2">Social</p>
            <div className="grid grid-cols-1 gap-3">
              <div><label className={labelCls}>Open Graph Title</label><input value={v.og_title} onChange={(e) => set('og_title', e.target.value)} className={inputCls} /></div>
              <div><label className={labelCls}>Open Graph Description</label><input value={v.og_description} onChange={(e) => set('og_description', e.target.value)} className={inputCls} /></div>
              <div><label className={labelCls}>OG Image URL</label><input value={v.og_image} onChange={(e) => set('og_image', e.target.value)} className={inputCls} /></div>
              <div><label className={labelCls}>Twitter Card</label>
                <select value={v.twitter_card} onChange={(e) => set('twitter_card', e.target.value)} className={inputCls}>
                  <option value="summary">summary</option>
                  <option value="summary_large_image">summary_large_image</option>
                  <option value="app">app</option>
                  <option value="player">player</option>
                </select>
              </div>
            </div>
          </div>
          <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
            <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wide mb-2">Advanced</p>
            <div className="grid grid-cols-2 gap-3">
              <div><label className={labelCls}>Schema Type</label>
                <select value={v.schema_type} onChange={(e) => set('schema_type', e.target.value)} className={inputCls}>
                  {['Article', 'Product', 'Service', 'FAQPage', 'LocalBusiness', 'BreadcrumbList', 'HowTo'].map((s) => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div><label className={labelCls}>Robots</label><input value={v.robots} onChange={(e) => set('robots', e.target.value)} className={inputCls} /></div>
            </div>
            <div className="mt-3"><label className={labelCls}>Breadcrumb</label><input value={v.breadcrumb} onChange={(e) => set('breadcrumb', e.target.value)} className={inputCls} placeholder="Home › Section › Page" /></div>
            <div className="mt-3 flex items-center gap-2">
              <button onClick={() => set('index', !v.index)} className={`relative w-10 h-5 rounded-full transition-colors ${v.index ? 'bg-blue-600' : 'bg-slate-300 dark:bg-slate-700'}`}>
                <span className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full transition-transform ${v.index ? 'translate-x-5' : ''}`} />
              </button>
              <span className="text-xs text-slate-600 dark:text-slate-300">{v.index ? 'Indexable' : 'No-index'}</span>
            </div>
            <div className="mt-3"><label className={labelCls}>Redirect URL</label><input value={v.redirect_url} onChange={(e) => set('redirect_url', e.target.value)} className={inputCls} placeholder="/new-path" /></div>
          </div>
        </div>
      )}
    </div>
  );
}