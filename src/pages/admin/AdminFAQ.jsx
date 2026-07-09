import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Plus, Pencil, Trash2, ChevronDown, ChevronUp } from 'lucide-react';

const CATEGORIES = ['general-services','general-process','hdd-recovery','ssd-recovery','raid-recovery','mobile-recovery','memory-card-recovery','encryption-recovery','advanced-techniques','forensics','pricing','security-privacy'];
const EMPTY = { question: '', question_ar: '', answer: '', answer_ar: '', category: 'general-services', order: 0 };

export default function AdminFAQ() {
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);
  const [expanded, setExpanded] = useState(null);
  const [catFilter, setCatFilter] = useState('all');

  const load = async () => { setLoading(true); const d = await base44.entities.FAQ.list('order', 200); setFaqs(d); setLoading(false); };
  useEffect(() => { load(); }, []);

  const startNew = () => { setForm(EMPTY); setEditing('new'); };
  const startEdit = (f) => { setForm({ ...EMPTY, ...f }); setEditing(f.id); };
  const cancel = () => { setEditing(null); setForm(EMPTY); };
  const save = async () => { setSaving(true); if (editing === 'new') await base44.entities.FAQ.create(form); else await base44.entities.FAQ.update(editing, form); setSaving(false); cancel(); load(); };
  const remove = async (id) => { if (confirm('Delete this FAQ?')) { await base44.entities.FAQ.delete(id); load(); } };

  const filtered = catFilter === 'all' ? faqs : faqs.filter(f => f.category === catFilter);

  if (editing !== null) return (
    <div className="max-w-2xl">
      <h1 className="text-xl font-bold text-slate-900 mb-6">{editing === 'new' ? 'New FAQ' : 'Edit FAQ'}</h1>
      <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
        <div><label className="block text-xs font-medium text-slate-600 mb-1">Question (EN)</label><input className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm" value={form.question} onChange={e => setForm({...form, question: e.target.value})} /></div>
        <div><label className="block text-xs font-medium text-slate-600 mb-1">Question (AR)</label><input className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm" dir="rtl" value={form.question_ar} onChange={e => setForm({...form, question_ar: e.target.value})} /></div>
        <div><label className="block text-xs font-medium text-slate-600 mb-1">Answer (EN)</label><textarea className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm" rows={4} value={form.answer} onChange={e => setForm({...form, answer: e.target.value})} /></div>
        <div><label className="block text-xs font-medium text-slate-600 mb-1">Answer (AR)</label><textarea className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm" rows={4} dir="rtl" value={form.answer_ar} onChange={e => setForm({...form, answer_ar: e.target.value})} /></div>
        <div className="grid grid-cols-2 gap-4">
          <div><label className="block text-xs font-medium text-slate-600 mb-1">Category</label>
            <select className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm" value={form.category} onChange={e => setForm({...form, category: e.target.value})}>
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div><label className="block text-xs font-medium text-slate-600 mb-1">Order</label><input type="number" className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm" value={form.order} onChange={e => setForm({...form, order: +e.target.value})} /></div>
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
        <h1 className="text-xl font-bold text-slate-900">FAQ Management</h1>
        <button onClick={startNew} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700"><Plus className="w-4 h-4" />New FAQ</button>
      </div>
      <div className="flex gap-2 flex-wrap mb-4">
        {['all', ...CATEGORIES].map(c => (
          <button key={c} onClick={() => setCatFilter(c)} className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${catFilter === c ? 'bg-blue-600 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'}`}>{c}</button>
        ))}
      </div>
      <div className="bg-white rounded-xl border border-slate-200 divide-y divide-slate-100">
        {loading ? <div className="p-8 text-center"><div className="w-6 h-6 border-4 border-slate-200 border-t-blue-600 rounded-full animate-spin mx-auto" /></div> : filtered.length === 0 ? <div className="p-8 text-center text-slate-400 text-sm">No FAQs found.</div> :
          filtered.map(f => (
            <div key={f.id} className="px-4 py-3">
              <div className="flex items-start justify-between gap-3">
                <button className="flex-1 text-left text-sm font-medium text-slate-800" onClick={() => setExpanded(expanded === f.id ? null : f.id)}>{f.question}</button>
                <div className="flex items-center gap-1 flex-shrink-0">
                  <span className="text-[10px] text-slate-400 px-2 py-0.5 bg-slate-100 rounded-full">{f.category}</span>
                  <button onClick={() => startEdit(f)} className="p-1.5 rounded hover:bg-slate-100 text-slate-400"><Pencil className="w-3.5 h-3.5" /></button>
                  <button onClick={() => remove(f.id)} className="p-1.5 rounded hover:bg-red-50 text-red-400"><Trash2 className="w-3.5 h-3.5" /></button>
                  {expanded === f.id ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                </div>
              </div>
              {expanded === f.id && <p className="mt-2 text-sm text-slate-500 leading-relaxed">{f.answer}</p>}
            </div>
          ))
        }
      </div>
    </div>
  );
}