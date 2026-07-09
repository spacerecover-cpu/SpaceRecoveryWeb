import React, { useState } from 'react';
import { Save, Search, Globe, Link } from 'lucide-react';

const STORAGE_KEY = 'admin_seo_settings';
function loadSEO() { try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'); } catch { return {}; } }

const defaultSEO = {
  site_title: 'Space Data Recovery - #1 Data Recovery in Oman',
  site_description: 'Professional data recovery services in Muscat, Oman. HDD, SSD, RAID, mobile & server recovery. ISO certified clean room lab.',
  keywords: 'data recovery oman, hard drive recovery muscat, SSD recovery oman, RAID recovery, digital forensics oman',
  og_image: '',
  canonical_base: 'https://spacedatarecovery.com',
  robots: 'index, follow',
  google_analytics: '',
  google_search_console: '',
  schema_org_name: 'Space Data Recovery',
  schema_org_phone: '+968 9631 2346',
  schema_org_address: 'Muscat, Oman',
};

export default function AdminSEO() {
  const stored = loadSEO();
  const [form, setForm] = useState({ ...defaultSEO, ...stored });
  const [saved, setSaved] = useState(false);

  const save = () => { localStorage.setItem(STORAGE_KEY, JSON.stringify(form)); setSaved(true); setTimeout(() => setSaved(false), 2000); };

  const Field = ({ label, name, type = 'input', hint }) => (
    <div>
      <label className="block text-xs font-medium text-slate-600 mb-1">{label}</label>
      {type === 'textarea' ? (
        <textarea className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm resize-none" rows={3} value={form[name]} onChange={e => setForm({...form, [name]: e.target.value})} />
      ) : (
        <input className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm" value={form[name]} onChange={e => setForm({...form, [name]: e.target.value})} />
      )}
      {hint && <p className="text-[11px] text-slate-400 mt-1">{hint}</p>}
    </div>
  );

  return (
    <div className="max-w-2xl">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-bold text-slate-900">SEO Manager</h1>
        <button onClick={save} className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${saved ? 'bg-emerald-600 text-white' : 'bg-blue-600 text-white hover:bg-blue-700'}`}>
          <Save className="w-4 h-4" />{saved ? 'Saved!' : 'Save Settings'}
        </button>
      </div>

      <div className="space-y-6">
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h2 className="font-semibold text-slate-800 text-sm flex items-center gap-2"><Globe className="w-4 h-4 text-blue-600" />General</h2>
          <Field label="Site Title" name="site_title" hint="Appears in browser tab and search results (50-60 chars ideal)" />
          <Field label="Meta Description" name="site_description" type="textarea" hint="Appears below title in search results (150-160 chars ideal)" />
          <Field label="Keywords" name="keywords" hint="Comma-separated keywords" />
          <Field label="Canonical Base URL" name="canonical_base" />
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Robots</label>
            <select className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm" value={form.robots} onChange={e => setForm({...form, robots: e.target.value})}>
              <option value="index, follow">index, follow</option>
              <option value="noindex, nofollow">noindex, nofollow</option>
              <option value="index, nofollow">index, nofollow</option>
            </select>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h2 className="font-semibold text-slate-800 text-sm flex items-center gap-2"><Search className="w-4 h-4 text-blue-600" />Open Graph & Social</h2>
          <Field label="OG Image URL" name="og_image" hint="1200×630px recommended" />
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h2 className="font-semibold text-slate-800 text-sm flex items-center gap-2"><Link className="w-4 h-4 text-blue-600" />Integrations</h2>
          <Field label="Google Analytics ID" name="google_analytics" hint="e.g. G-XXXXXXXXXX" />
          <Field label="Google Search Console Verification" name="google_search_console" hint="Verification meta content value" />
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h2 className="font-semibold text-slate-800 text-sm">Schema.org (Local Business)</h2>
          <Field label="Business Name" name="schema_org_name" />
          <Field label="Phone" name="schema_org_phone" />
          <Field label="Address" name="schema_org_address" />
        </div>
      </div>
    </div>
  );
}