import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Plus, Trash2, Pencil, Download, Upload } from 'lucide-react';

// We'll store downloads as a simple entity — using BlogPost with category='guide' won't work for files
// Instead we create a minimal local store using the Testimonial-like entity pattern
// Downloads are stored in localStorage for now since no Download entity exists
// We'll use a simple state + localStorage approach

const STORAGE_KEY = 'admin_downloads';

function loadFromStorage() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); } catch { return []; }
}
function saveToStorage(items) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

const EMPTY = { title: '', description: '', file_url: '', category: 'software', version: '', size: '' };
const CATEGORIES = ['software','documentation','forms','certificates','reports','other'];

export default function AdminDownloads() {
  const [items, setItems] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => { setItems(loadFromStorage()); }, []);

  const startNew = () => { setForm({ ...EMPTY, id: Date.now().toString() }); setEditing('new'); };
  const startEdit = (item) => { setForm({ ...item }); setEditing(item.id); };
  const cancel = () => { setEditing(null); setForm(EMPTY); };

  const save = () => {
    setSaving(true);
    let updated;
    if (editing === 'new') updated = [...items, form];
    else updated = items.map(i => i.id === editing ? form : i);
    setItems(updated); saveToStorage(updated);
    setSaving(false); cancel();
  };

  const remove = (id) => { if (confirm('Delete this download?')) { const updated = items.filter(i => i.id !== id); setItems(updated); saveToStorage(updated); } };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0]; if (!file) return;
    setUploading(true);
    const { file_url } = await base44.integrations.Core.UploadFile({ file });
    setForm(f => ({ ...f, file_url, size: (file.size / 1024).toFixed(0) + ' KB' }));
    setUploading(false);
  };

  if (editing !== null) return (
    <div className="max-w-lg">
      <h1 className="text-xl font-bold text-slate-900 mb-6">{editing === 'new' ? 'Add Download' : 'Edit Download'}</h1>
      <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
        <div><label className="block text-xs font-medium text-slate-600 mb-1">Title</label><input className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm" value={form.title} onChange={e => setForm({...form, title: e.target.value})} /></div>
        <div><label className="block text-xs font-medium text-slate-600 mb-1">Description</label><textarea className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm" rows={2} value={form.description} onChange={e => setForm({...form, description: e.target.value})} /></div>
        <div className="grid grid-cols-2 gap-4">
          <div><label className="block text-xs font-medium text-slate-600 mb-1">Category</label>
            <select className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm" value={form.category} onChange={e => setForm({...form, category: e.target.value})}>
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div><label className="block text-xs font-medium text-slate-600 mb-1">Version</label><input className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm" value={form.version} onChange={e => setForm({...form, version: e.target.value})} /></div>
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">File</label>
          <div className="flex gap-2">
            <input className="flex-1 border border-slate-200 rounded-lg px-3 py-2 text-sm" placeholder="File URL or upload below" value={form.file_url} onChange={e => setForm({...form, file_url: e.target.value})} />
            <label className="flex items-center gap-1.5 px-3 py-2 bg-slate-100 text-slate-700 rounded-lg text-sm cursor-pointer hover:bg-slate-200">
              <Upload className="w-4 h-4" />{uploading ? '…' : 'Upload'}
              <input type="file" className="hidden" onChange={handleFileUpload} />
            </label>
          </div>
          {form.size && <p className="text-xs text-slate-400 mt-1">Size: {form.size}</p>}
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
        <h1 className="text-xl font-bold text-slate-900">Downloads</h1>
        <button onClick={startNew} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700"><Plus className="w-4 h-4" />Add Download</button>
      </div>
      <div className="space-y-3">
        {items.length === 0 ? (
          <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-slate-400 text-sm">No downloads yet.</div>
        ) : items.map(item => (
          <div key={item.id} className="bg-white rounded-xl border border-slate-200 p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0">
              <Download className="w-5 h-5 text-blue-600" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-slate-800 text-sm">{item.title}</p>
              <p className="text-xs text-slate-400">{item.category}{item.version && ` · v${item.version}`}{item.size && ` · ${item.size}`}</p>
            </div>
            {item.file_url && <a href={item.file_url} target="_blank" rel="noopener noreferrer" className="text-blue-600 text-xs hover:underline flex-shrink-0">Download</a>}
            <div className="flex gap-1">
              <button onClick={() => startEdit(item)} className="p-1.5 rounded hover:bg-slate-100 text-slate-400"><Pencil className="w-4 h-4" /></button>
              <button onClick={() => remove(item.id)} className="p-1.5 rounded hover:bg-red-50 text-red-400"><Trash2 className="w-4 h-4" /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}