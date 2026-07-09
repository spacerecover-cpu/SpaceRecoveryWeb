import React, { useState, useEffect, useRef } from 'react';
import { base44 } from '@/api/base44Client';
import { Plus, Trash2, Pencil, Search, Upload, X, Loader2, Image as ImageIcon, Copy, Check } from 'lucide-react';

const CATEGORIES = ['inLab','cleanRoom','mobile','apple','server','team','forensics','events','flashDrives','devices','tools'];

const TABS = [
  { key: 'images', label: 'Images', filter: null },
  { key: 'recovery-photos', label: 'Recovery Photos', filter: ['forensics', 'devices'] },
  { key: 'lab-photos', label: 'Lab Photos', filter: ['inLab', 'cleanRoom', 'tools'] },
  { key: 'before-after', label: 'Before & After', filter: ['events'] },
  { key: 'videos', label: 'Videos', filter: null, placeholder: true },
  { key: 'documents', label: 'Documents', filter: null, placeholder: true },
  { key: 'icons', label: 'Icons', filter: null, placeholder: true },
  { key: 'brand-logos', label: 'Brand Logos', filter: null, placeholder: true },
  { key: 'downloads', label: 'Downloads', filter: null, placeholder: true },
  { key: 'marketing-assets', label: 'Marketing Assets', filter: null, placeholder: true },
  { key: 'unused-files', label: 'Unused Files', filter: null, placeholder: true },
  { key: 'trash', label: 'Trash', filter: null, placeholder: true },
];

const EMPTY = { image_url: '', title: '', alt: '', category: 'inLab' };

export default function AdminDigitalAssets() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('images');
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const fileRef = useRef(null);

  const load = async () => {
    setLoading(true);
    try { setItems(await base44.entities.GalleryItem.list('-created_date', 500)); } catch {}
    setLoading(false);
  };
  useEffect(() => { load(); }, []);

  const tab = TABS.find(t => t.key === activeTab);

  const filtered = items.filter(item => {
    if (tab.filter && !tab.filter.includes(item.category)) return false;
    if (search) {
      const q = search.toLowerCase();
      return item.title?.toLowerCase().includes(q) || item.alt?.toLowerCase().includes(q) || item.category?.toLowerCase().includes(q);
    }
    return true;
  });

  const startNew = () => { setForm(EMPTY); setEditing('new'); };
  const startEdit = (item) => { setForm({ ...EMPTY, ...item }); setEditing(item.id); };
  const cancel = () => { setEditing(null); setForm(EMPTY); };

  const save = async () => {
    setSaving(true);
    try {
      if (editing === 'new') await base44.entities.GalleryItem.create(form);
      else await base44.entities.GalleryItem.update(editing, form);
      cancel(); load();
    } catch {}
    setSaving(false);
  };

  const remove = async (id) => {
    if (confirm('Delete this asset?')) { await base44.entities.GalleryItem.delete(id); load(); }
  };

  const copyUrl = (id, url) => {
    navigator.clipboard?.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const handleUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    setUploading(true);
    try {
      for (const file of files) {
        const { file_url } = await base44.integrations.Core.UploadFile({ file });
        await base44.entities.GalleryItem.create({
          image_url: file_url,
          title: file.name.replace(/\.[^/.]+$/, ''),
          alt: '',
          category: tab.filter?.[0] || 'inLab',
        });
      }
      load();
    } catch {}
    setUploading(false);
    if (fileRef.current) fileRef.current.value = '';
  };

  const inputCls = 'w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-blue-500/30';
  const labelCls = 'block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1';

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">Digital Asset Manager</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">{items.length} assets · unified media library</p>
        </div>
        <div className="flex gap-2">
          <input ref={fileRef} type="file" accept="image/*,video/*,.pdf,.doc,.docx" multiple onChange={handleUpload} className="hidden" />
          <button onClick={() => fileRef.current?.click()} disabled={uploading} className="flex items-center gap-2 px-4 py-2 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 rounded-lg text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-60 transition-colors">
            {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
            {uploading ? 'Uploading…' : 'Upload'}
          </button>
          <button onClick={startNew} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
            <Plus className="w-4 h-4" />Add URL
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-4 overflow-x-auto pb-1 dam-tabs">
        {TABS.map(t => (
          <button
            key={t.key}
            onClick={() => { setActiveTab(t.key); setSearch(''); }}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
              activeTab === t.key
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Search */}
      {!tab.placeholder && (
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title, alt text, or category…"
            className="w-full pl-9 pr-3 py-2 text-sm rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-blue-500/30"
          />
        </div>
      )}

      {/* Content */}
      {tab.placeholder ? (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-12 text-center">
          <div className="w-14 h-14 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center mx-auto mb-4">
            <ImageIcon className="w-7 h-7 text-slate-400" />
          </div>
          <h3 className="text-base font-semibold text-slate-800 dark:text-white">{tab.label}</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-md mx-auto">This tab is ready for uploads. Click "Upload" to add {tab.label.toLowerCase()}.</p>
          <button onClick={() => fileRef.current?.click()} className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
            <Upload className="w-4 h-4" />Upload Files
          </button>
        </div>
      ) : loading ? (
        <div className="flex justify-center p-12"><div className="w-6 h-6 border-4 border-slate-200 border-t-blue-600 rounded-full animate-spin" /></div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6 gap-3">
          {filtered.map(item => (
            <div key={item.id} className="group relative bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden hover:shadow-md transition-shadow">
              <div className="aspect-square bg-slate-100 dark:bg-slate-800">
                <img src={item.image_url} alt={item.alt || item.title} className="w-full h-full object-cover" loading="lazy" />
              </div>
              <div className="p-2">
                <p className="text-xs font-medium text-slate-800 dark:text-slate-200 truncate">{item.title}</p>
                <p className="text-[10px] text-slate-400">{item.category}</p>
              </div>
              <div className="absolute top-1.5 right-1.5 hidden group-hover:flex gap-1">
                <button onClick={() => copyUrl(item.id, item.image_url)} className="w-6 h-6 bg-white dark:bg-slate-800 rounded shadow flex items-center justify-center" title="Copy URL">
                  {copiedId === item.id ? <Check className="w-3 h-3 text-green-500" /> : <Copy className="w-3 h-3 text-slate-600 dark:text-slate-300" />}
                </button>
                <button onClick={() => startEdit(item)} className="w-6 h-6 bg-white dark:bg-slate-800 rounded shadow flex items-center justify-center" title="Edit">
                  <Pencil className="w-3 h-3 text-slate-600 dark:text-slate-300" />
                </button>
                <button onClick={() => remove(item.id)} className="w-6 h-6 bg-white dark:bg-slate-800 rounded shadow flex items-center justify-center" title="Delete">
                  <Trash2 className="w-3 h-3 text-red-500" />
                </button>
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="col-span-full p-12 text-center">
              <ImageIcon className="w-10 h-10 text-slate-300 dark:text-slate-700 mx-auto mb-2" />
              <p className="text-sm text-slate-400">No assets in this tab yet.</p>
              <button onClick={startNew} className="mt-3 text-blue-600 dark:text-blue-400 text-sm hover:underline">Add the first asset</button>
            </div>
          )}
        </div>
      )}

      {/* Edit Modal */}
      {editing !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={cancel}>
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" />
          <div className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">{editing === 'new' ? 'Add Asset' : 'Edit Asset'}</h2>
              <button onClick={cancel} className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"><X className="w-4 h-4 text-slate-500" /></button>
            </div>
            <div className="space-y-4">
              <div><label className={labelCls}>Image URL</label><input className={inputCls} value={form.image_url} onChange={e => setForm({...form, image_url: e.target.value})} /></div>
              {form.image_url && <img src={form.image_url} alt="" className="w-full h-40 object-cover rounded-lg" />}
              <div><label className={labelCls}>Title</label><input className={inputCls} value={form.title} onChange={e => setForm({...form, title: e.target.value})} /></div>
              <div><label className={labelCls}>Alt Text</label><input className={inputCls} value={form.alt} onChange={e => setForm({...form, alt: e.target.value})} placeholder="Describe the image for SEO & accessibility" /></div>
              <div><label className={labelCls}>Category</label>
                <select className={inputCls} value={form.category} onChange={e => setForm({...form, category: e.target.value})}>
                  {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className="flex gap-3 pt-2">
                <button onClick={save} disabled={saving} className="px-5 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 disabled:opacity-60 transition-colors">{saving ? 'Saving…' : 'Save'}</button>
                <button onClick={cancel} className="px-5 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg text-sm font-medium hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`.dam-tabs::-webkit-scrollbar{height:4px}.dam-tabs::-webkit-scrollbar-thumb{background:rgba(100,116,139,0.3);border-radius:2px}`}</style>
    </div>
  );
}