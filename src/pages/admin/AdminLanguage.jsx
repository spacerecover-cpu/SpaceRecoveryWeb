import React, { useState } from 'react';
import { Save, Globe } from 'lucide-react';

const STORAGE_KEY = 'admin_lang_strings';

const defaultStrings = {
  nav_home: { en: 'Home', ar: 'الرئيسية' },
  nav_services: { en: 'Services', ar: 'الخدمات' },
  nav_contact: { en: 'Contact Us', ar: 'تواصل معنا' },
  nav_about: { en: 'About', ar: 'عن الشركة' },
  nav_blog: { en: 'Blog', ar: 'المدونة' },
  hero_cta_whatsapp: { en: 'WhatsApp', ar: 'واتساب' },
  hero_cta_call: { en: 'Call Now', ar: 'اتصل الآن' },
  hero_badge: { en: "Oman's #1 Data Recovery Company", ar: 'شركة #1 في عُمان لاستعادة البيانات' },
  footer_rights: { en: 'All Rights Reserved', ar: 'جميع الحقوق محفوظة' },
  contact_send: { en: 'Send Message', ar: 'إرسال الرسالة' },
};

function load() { try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null') || defaultStrings; } catch { return defaultStrings; } }

export default function AdminLanguage() {
  const [strings, setStrings] = useState(load());
  const [saved, setSaved] = useState(false);
  const [newKey, setNewKey] = useState('');
  const [filter, setFilter] = useState('');

  const save = () => { localStorage.setItem(STORAGE_KEY, JSON.stringify(strings)); setSaved(true); setTimeout(() => setSaved(false), 2000); };

  const update = (key, lang, val) => setStrings(s => ({ ...s, [key]: { ...s[key], [lang]: val } }));

  const addKey = () => {
    if (!newKey.trim()) return;
    const k = newKey.trim().toLowerCase().replace(/\s+/g, '_');
    setStrings(s => ({ ...s, [k]: { en: '', ar: '' } }));
    setNewKey('');
  };

  const deleteKey = (key) => { const s = { ...strings }; delete s[key]; setStrings(s); };

  const filtered = Object.entries(strings).filter(([k]) => k.includes(filter.toLowerCase()));

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-bold text-slate-900">Language Manager</h1>
        <button onClick={save} className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${saved ? 'bg-emerald-600 text-white' : 'bg-blue-600 text-white hover:bg-blue-700'}`}>
          <Save className="w-4 h-4" />{saved ? 'Saved!' : 'Save All'}
        </button>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6 text-sm text-amber-800">
        <strong>Note:</strong> Changes here are saved locally and serve as a reference for translations. To apply them site-wide, update the <code>LanguageContext.jsx</code> translation dictionary.
      </div>

      <div className="flex gap-3 mb-5">
        <input className="flex-1 border border-slate-200 rounded-lg px-3 py-2 text-sm" placeholder="Filter keys…" value={filter} onChange={e => setFilter(e.target.value)} />
        <input className="flex-1 border border-slate-200 rounded-lg px-3 py-2 text-sm" placeholder="New key (e.g. nav_gallery)" value={newKey} onChange={e => setNewKey(e.target.value)} onKeyDown={e => e.key === 'Enter' && addKey()} />
        <button onClick={addKey} className="px-4 py-2 bg-slate-800 text-white rounded-lg text-sm font-medium hover:bg-slate-700">Add</button>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="grid grid-cols-3 border-b border-slate-100 bg-slate-50 px-4 py-2 text-xs font-medium text-slate-500">
          <span>Key</span><span>English</span><span>Arabic</span>
        </div>
        <div className="divide-y divide-slate-100 max-h-[60vh] overflow-y-auto">
          {filtered.map(([key, val]) => (
            <div key={key} className="grid grid-cols-3 gap-2 px-4 py-2 items-center hover:bg-slate-50">
              <span className="text-xs text-slate-500 font-mono truncate">{key}</span>
              <input className="border border-slate-200 rounded px-2 py-1 text-xs" value={val.en} onChange={e => update(key, 'en', e.target.value)} />
              <div className="flex gap-1">
                <input className="flex-1 border border-slate-200 rounded px-2 py-1 text-xs" dir="rtl" value={val.ar} onChange={e => update(key, 'ar', e.target.value)} />
                <button onClick={() => deleteKey(key)} className="text-slate-300 hover:text-red-400 text-xs px-1">✕</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}