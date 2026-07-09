import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Plus, Pencil, Trash2, BookOpen } from 'lucide-react';

// Guides are stored as BlogPost with category = 'guide'
export default function AdminGuides() {
  const [guides, setGuides] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ title: '', title_ar: '', slug: '', excerpt: '', content: '', featured_image: '', published: true, read_time: 5, category: 'guide' });
  const [saving, setSaving] = useState(false);

  const load = async () => { setLoading(true); const d = await base44.entities.BlogPost.filter({ category: 'guide' }, '-created_date', 100); setGuides(d); setLoading(false); };
  useEffect(() => { load(); }, []);

  const EMPTY = { title: '', title_ar: '', slug: '', excerpt: '', excerpt_ar: '', content: '', content_ar: '', featured_image: '', published: true, read_time: 5, category: 'guide' };
  const startNew = () => { setForm(EMPTY); setEditing('new'); };
  const startEdit = (g) => { setForm({ ...EMPTY, ...g }); setEditing(g.id); };
  const cancel = () => { setEditing(null); };
  const save = async () => {
    setSaving(true);
    if (editing === 'new') await base44.entities.BlogPost.create(form);
    else await base44.entities.BlogPost.update(editing, form);
    setSaving(false); cancel(); load();
  };
  const remove = async (id) => { if (confirm('Delete this guide?')) { await base44.entities.BlogPost.delete(id); load(); } };

  if (editing !== null) return (
    <div className="max-w-3xl">
      <h1 className="text-xl font-bold text-slate-900 mb-6">{editing === 'new' ? 'New Guide' : 'Edit Guide'}</h1>
      <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div><label className="block text-xs font-medium text-slate-600 mb-1">Title (EN)</label><input className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm" value={form.title} onChange={e => setForm({...form, title: e.target.value})} /></div>
          <div><label className="block text-xs font-medium text-slate-600 mb-1">Title (AR)</label><input className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm" dir="rtl" value={form.title_ar} onChange={e => setForm({...form, title_ar: e.target.value})} /></div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div><label className="block text-xs font-medium text-slate-600 mb-1">Slug</label><input className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm" value={form.slug} onChange={e => setForm({...form, slug: e.target.value})} /></div>
          <div><label className="block text-xs font-medium text-slate-600 mb-1">Read Time (min)</label><input type="number" className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm" value={form.read_time} onChange={e => setForm({...form, read_time: +e.target.value})} /></div>
        </div>
        <div><label className="block text-xs font-medium text-slate-600 mb-1">Excerpt (EN)</label><textarea className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm" rows={2} value={form.excerpt} onChange={e => setForm({...form, excerpt: e.target.value})} /></div>
        <div><label className="block text-xs font-medium text-slate-600 mb-1">Content (EN — Markdown)</label><textarea className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm font-mono" rows={10} value={form.content} onChange={e => setForm({...form, content: e.target.value})} /></div>
        <div><label className="block text-xs font-medium text-slate-600 mb-1">Featured Image URL</label><input className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm" value={form.featured_image} onChange={e => setForm({...form, featured_image: e.target.value})} /></div>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.published} onChange={e => setForm({...form, published: e.target.checked})} /> Published</label>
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
        <h1 className="text-xl font-bold text-slate-900">Guide Management</h1>
        <button onClick={startNew} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700"><Plus className="w-4 h-4" />New Guide</button>
      </div>
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        {loading ? <div className="p-8 text-center"><div className="w-6 h-6 border-4 border-slate-200 border-t-blue-600 rounded-full animate-spin mx-auto" /></div> : guides.length === 0 ? <div className="p-8 text-center text-slate-400 text-sm">No guides yet. Create your first guide.</div> : (
          <table className="w-full text-sm">
            <thead><tr className="border-b border-slate-100 bg-slate-50"><th className="text-left px-4 py-3 text-xs font-medium text-slate-500">Title</th><th className="text-left px-4 py-3 text-xs font-medium text-slate-500 hidden md:table-cell">Slug</th><th className="text-left px-4 py-3 text-xs font-medium text-slate-500">Status</th><th className="px-4 py-3 text-xs font-medium text-slate-500 text-right">Actions</th></tr></thead>
            <tbody className="divide-y divide-slate-100">
              {guides.map(g => (
                <tr key={g.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-medium text-slate-800 truncate max-w-xs">{g.title}</td>
                  <td className="px-4 py-3 text-slate-400 text-xs hidden md:table-cell">{g.slug}</td>
                  <td className="px-4 py-3"><span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${g.published ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'}`}>{g.published ? 'Published' : 'Draft'}</span></td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center gap-2 justify-end">
                      <button onClick={() => startEdit(g)} className="p-1.5 rounded hover:bg-slate-100 text-slate-500"><Pencil className="w-4 h-4" /></button>
                      <button onClick={() => remove(g.id)} className="p-1.5 rounded hover:bg-red-50 text-red-400"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}