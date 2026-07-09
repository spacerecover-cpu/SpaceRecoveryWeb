import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Plus, Trash2, Pencil } from 'lucide-react';

const CATEGORIES = ['inLab','cleanRoom','mobile','apple','server','team','forensics','events','flashDrives','devices','tools'];
const EMPTY = { image_url: '', title: '', alt: '', category: 'inLab' };

export default function AdminGallery() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);

  const load = async () => { setLoading(true); const d = await base44.entities.GalleryItem.list('-created_date', 200); setItems(d); setLoading(false); };
  useEffect(() => { load(); }, []);

  const startNew = () => { setForm(EMPTY); setEditing('new'); };
  const startEdit = (item) => { setForm({ ...EMPTY, ...item }); setEditing(item.id); };
  const cancel = () => { setEditing(null); setForm(EMPTY); };

  const save = async () => {
    setSaving(true);
    if (editing === 'new') await base44.entities.GalleryItem.create(form);
    else await base44.entities.GalleryItem.update(editing, form);
    setSaving(false); cancel(); load();
  };

  const remove = async (id) => { if (confirm('Delete this image?')) { await base44.entities.GalleryItem.delete(id); load(); } };
  const filtered = filter === 'all' ? items : items.filter(i => i.category === filter);

  if (editing !== null) return (
    <div className="max-w-lg">
      <h1 className="text-xl font-bold text-slate-900 mb-6">{editing === 'new' ? 'Add Image' : 'Edit Image'}</h1>
      <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
        <div><label className="block text-xs font-medium text-slate-600 mb-1">Image URL</label><input className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm" value={form.image_url} onChange={e => setForm({...form, image_url: e.target.value})} /></div>
        {form.image_url && <img src={form.image_url} alt="" className="w-full h-40 object-cover rounded-lg" />}
        <div><label className="block text-xs font-medium text-slate-600 mb-1">Title</label><input className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm" value={form.title} onChange={e => setForm({...form, title: e.target.value})} /></div>
        <div><label className="block text-xs font-medium text-slate-600 mb-1">Alt Text</label><input className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm" value={form.alt} onChange={e => setForm({...form, alt: e.target.value})} /></div>
        <div><label className="block text-xs font-medium text-slate-600 mb-1">Category</label>
          <select className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm" value={form.category} onChange={e => setForm({...form, category: e.target.value})}>
            {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div className="flex gap-3 pt-2">
          <button onClick={save} disabled={saving} className="px-5 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 disabled:opacity-60">{saving ? 'Saving…' : 'Save'}</button>
          <button onClick={cancel} className="px-5 py-2 bg-slate-100 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-200">Cancel</button>
        </div>
      </div>
    </div>
  );

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-bold text-slate-900">Gallery Management</h1>
        <button onClick={startNew} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700"><Plus className="w-4 h-4" />Add Image</button>
      </div>
      <div className="flex gap-2 flex-wrap mb-4">
        {['all', ...CATEGORIES].map(c => (
          <button key={c} onClick={() => setFilter(c)} className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${filter === c ? 'bg-blue-600 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'}`}>{c}</button>
        ))}
      </div>
      {loading ? <div className="flex justify-center p-12"><div className="w-6 h-6 border-4 border-slate-200 border-t-blue-600 rounded-full animate-spin" /></div> : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-3">
          {filtered.map(item => (
            <div key={item.id} className="group relative bg-white rounded-xl border border-slate-200 overflow-hidden">
              <img src={item.image_url} alt={item.alt || item.title} className="w-full h-32 object-cover" />
              <div className="p-2">
                <p className="text-xs font-medium text-slate-800 truncate">{item.title}</p>
                <p className="text-[10px] text-slate-400">{item.category}</p>
              </div>
              <div className="absolute top-1.5 right-1.5 hidden group-hover:flex gap-1">
                <button onClick={() => startEdit(item)} className="w-6 h-6 bg-white rounded shadow flex items-center justify-center"><Pencil className="w-3 h-3 text-slate-600" /></button>
                <button onClick={() => remove(item.id)} className="w-6 h-6 bg-white rounded shadow flex items-center justify-center"><Trash2 className="w-3 h-3 text-red-500" /></button>
              </div>
            </div>
          ))}
          {filtered.length === 0 && <div className="col-span-full p-8 text-center text-slate-400 text-sm">No images in this category.</div>}
        </div>
      )}
    </div>
  );
}