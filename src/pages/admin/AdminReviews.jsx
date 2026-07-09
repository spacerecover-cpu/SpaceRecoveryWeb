import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Star, Trash2, Pencil, Plus, ArrowLeft, MessageSquare, CheckCircle2, Clock, Search, X } from 'lucide-react';

const EMPTY_REVIEW = { customer_name: '', rating: 5, review_text: '', review_date: new Date().toISOString().split('T')[0], source: 'Google', is_featured: false };

const STATUS_STYLES = {
  new: 'bg-blue-100 text-blue-700 border-blue-200',
  'in-progress': 'bg-amber-100 text-amber-700 border-amber-200',
  resolved: 'bg-emerald-100 text-emerald-700 border-emerald-200',
};

function StarPicker({ value, onChange }) {
  const [hover, setHover] = useState(0);
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map(s => (
        <button key={s} type="button" onMouseEnter={() => setHover(s)} onMouseLeave={() => setHover(0)} onClick={() => onChange(s)} className="transition-transform hover:scale-110">
          <Star className={`w-7 h-7 ${s <= (hover || value) ? 'text-yellow-400 fill-yellow-400' : 'text-slate-200 fill-slate-200'}`} />
        </button>
      ))}
    </div>
  );
}

function ReviewForm({ review, onSave, onCancel }) {
  const [form, setForm] = useState(review || EMPTY_REVIEW);
  const [saving, setSaving] = useState(false);

  const save = async () => {
    if (!form.customer_name.trim()) return alert('Customer name is required');
    if (!form.review_text.trim()) return alert('Review text is required');
    setSaving(true);
    await onSave(form);
    setSaving(false);
  };

  return (
    <div className="max-w-2xl">
      <div className="flex items-center gap-3 mb-6">
        <button onClick={onCancel} className="p-2 rounded-xl hover:bg-slate-100 text-slate-500 transition-colors"><ArrowLeft className="w-4 h-4" /></button>
        <div>
          <h2 className="text-xl font-bold text-slate-900">{review ? 'Edit Review' : 'Add New Review'}</h2>
          <p className="text-xs text-slate-400 mt-0.5">Fill in the customer review details below</p>
        </div>
      </div>
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-5">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">Customer Name *</label>
            <input className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" value={form.customer_name} onChange={e => setForm({...form, customer_name: e.target.value})} placeholder="John Smith" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">Source</label>
            <select className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" value={form.source} onChange={e => setForm({...form, source: e.target.value})}>
              {['Google', 'Facebook', 'Internal', 'Yelp', 'Trustpilot', 'WhatsApp', 'Direct'].map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-2 uppercase tracking-wide">Rating *</label>
          <StarPicker value={form.rating} onChange={v => setForm({...form, rating: v})} />
          <p className="text-xs text-slate-400 mt-1">{form.rating} out of 5 stars</p>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">Review Text *</label>
          <textarea className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500" rows={5} value={form.review_text} onChange={e => setForm({...form, review_text: e.target.value})} placeholder="Share what the customer said about your service…" />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">Review Date</label>
          <input type="date" className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" value={form.review_date} onChange={e => setForm({...form, review_date: e.target.value})} />
        </div>

        <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl">
          <label className="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" className="sr-only peer" checked={form.is_featured} onChange={e => setForm({...form, is_featured: e.target.checked})} />
            <div className="w-9 h-5 bg-slate-200 rounded-full peer peer-checked:bg-yellow-400 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-full"></div>
          </label>
          <div>
            <p className="text-sm font-medium text-slate-700">Featured on Homepage</p>
            <p className="text-xs text-slate-400">Show in the homepage reviews carousel</p>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-slate-100">
          <button onClick={onCancel} className="px-5 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl text-sm font-medium hover:bg-slate-50">Cancel</button>
          <button onClick={save} disabled={saving} className="px-6 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-semibold hover:bg-blue-700 disabled:opacity-60">
            {saving ? 'Saving…' : review ? 'Save Changes' : 'Add Review'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function AdminReviews() {
  const [reviews, setReviews] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('reviews');
  const [editingReview, setEditingReview] = useState(undefined); // undefined=none, null=new, obj=edit
  const [search, setSearch] = useState('');
  const [expandedInquiry, setExpandedInquiry] = useState(null);

  const load = async () => {
    setLoading(true);
    const [r, i] = await Promise.all([
      base44.entities.Review.list('-created_date', 200),
      base44.entities.ContactInquiry.list('-created_date', 200),
    ]);
    setReviews(r); setInquiries(i); setLoading(false);
  };
  useEffect(() => { load(); }, []);

  const saveReview = async (form) => {
    if (editingReview === null) await base44.entities.Review.create(form);
    else await base44.entities.Review.update(editingReview.id, form);
    setEditingReview(undefined); load();
  };

  const toggleFeatured = async (r) => { await base44.entities.Review.update(r.id, { is_featured: !r.is_featured }); load(); };
  const deleteReview = async (id) => { if (confirm('Delete this review?')) { await base44.entities.Review.delete(id); load(); } };
  const updateInquiry = async (id, data) => { await base44.entities.ContactInquiry.update(id, data); load(); };
  const deleteInquiry = async (id) => { if (confirm('Delete inquiry?')) { await base44.entities.ContactInquiry.delete(id); load(); } };

  if (editingReview !== undefined) {
    return <ReviewForm review={editingReview === null ? null : editingReview} onSave={saveReview} onCancel={() => setEditingReview(undefined)} />;
  }

  const filteredReviews = reviews.filter(r => r.customer_name?.toLowerCase().includes(search.toLowerCase()) || r.review_text?.toLowerCase().includes(search.toLowerCase()));
  const filteredInquiries = inquiries.filter(i => i.name?.toLowerCase().includes(search.toLowerCase()) || i.email?.toLowerCase().includes(search.toLowerCase()) || i.message?.toLowerCase().includes(search.toLowerCase()));

  const avgRating = reviews.length ? (reviews.reduce((s, r) => s + (r.rating || 0), 0) / reviews.length).toFixed(1) : null;
  const featuredCount = reviews.filter(r => r.is_featured).length;
  const newInquiries = inquiries.filter(i => i.status === 'new').length;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Review Management</h1>
          <p className="text-sm text-slate-500 mt-0.5">Manage customer reviews and contact inquiries</p>
        </div>
        {tab === 'reviews' && (
          <button onClick={() => setEditingReview(null)} className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-semibold hover:bg-blue-700">
            <Plus className="w-4 h-4" />Add Review
          </button>
        )}
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-yellow-50 rounded-xl flex items-center justify-center"><Star className="w-5 h-5 text-yellow-500 fill-yellow-500" /></div>
            <div><p className="text-2xl font-bold text-slate-900">{avgRating || '—'}</p><p className="text-xs text-slate-500">Avg. Rating</p></div>
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center"><CheckCircle2 className="w-5 h-5 text-blue-600" /></div>
            <div><p className="text-2xl font-bold text-slate-900">{featuredCount}</p><p className="text-xs text-slate-500">Featured</p></div>
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center"><Clock className="w-5 h-5 text-red-500" /></div>
            <div><p className="text-2xl font-bold text-slate-900">{newInquiries}</p><p className="text-xs text-slate-500">New Inquiries</p></div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-5 bg-white border border-slate-200 rounded-xl p-1 w-fit">
        <button onClick={() => setTab('reviews')} className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${tab === 'reviews' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>
          Reviews ({reviews.length})
        </button>
        <button onClick={() => setTab('inquiries')} className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${tab === 'inquiries' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>
          Inquiries
          {newInquiries > 0 && <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${tab === 'inquiries' ? 'bg-white text-blue-600' : 'bg-red-500 text-white'}`}>{newInquiries}</span>}
        </button>
      </div>

      {/* Search */}
      <div className="relative mb-5">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input className="w-full border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white" placeholder={tab === 'reviews' ? 'Search reviews…' : 'Search inquiries…'} value={search} onChange={e => setSearch(e.target.value)} />
        {search && <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"><X className="w-4 h-4" /></button>}
      </div>

      {loading ? (
        <div className="flex justify-center p-16"><div className="w-7 h-7 border-4 border-slate-200 border-t-blue-600 rounded-full animate-spin" /></div>
      ) : (
        <>
          {tab === 'reviews' && (
            <div className="space-y-3">
              {filteredReviews.length === 0 ? (
                <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center shadow-sm">
                  <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-3"><Star className="w-5 h-5 text-slate-400" /></div>
                  <p className="text-slate-500 font-medium text-sm">No reviews yet</p>
                  <button onClick={() => setEditingReview(null)} className="mt-3 text-blue-600 text-sm hover:underline">Add your first review</button>
                </div>
              ) : filteredReviews.map(r => (
                <div key={r.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-shadow group">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4 flex-1 min-w-0">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                        {r.customer_name?.charAt(0)?.toUpperCase() || '?'}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap mb-1.5">
                          <span className="font-semibold text-slate-900 text-sm">{r.customer_name}</span>
                          <span className="text-[10px] px-2 py-0.5 bg-slate-100 text-slate-500 rounded-full font-medium">{r.source}</span>
                          {r.is_featured && <span className="text-[10px] px-2 py-0.5 bg-yellow-100 text-yellow-700 rounded-full font-semibold">★ Featured</span>}
                          <span className="text-[10px] text-slate-400">{r.review_date}</span>
                        </div>
                        <div className="flex mb-2">{[1,2,3,4,5].map(s => <Star key={s} className={`w-3.5 h-3.5 ${s <= r.rating ? 'text-yellow-400 fill-yellow-400' : 'text-slate-200 fill-slate-200'}`} />)}</div>
                        <p className="text-sm text-slate-600 leading-relaxed">{r.review_text}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => toggleFeatured(r)} title={r.is_featured ? 'Unfeature' : 'Feature on homepage'} className={`p-2 rounded-xl transition-colors ${r.is_featured ? 'text-yellow-500 bg-yellow-50 hover:bg-yellow-100' : 'text-slate-300 hover:text-yellow-400 hover:bg-yellow-50'}`}>
                        <Star className="w-4 h-4 fill-current" />
                      </button>
                      <button onClick={() => setEditingReview(r)} className="p-2 rounded-xl hover:bg-blue-50 text-slate-400 hover:text-blue-600 transition-colors"><Pencil className="w-4 h-4" /></button>
                      <button onClick={() => deleteReview(r.id)} className="p-2 rounded-xl hover:bg-red-50 text-slate-400 hover:text-red-500 transition-colors"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === 'inquiries' && (
            <div className="space-y-3">
              {filteredInquiries.length === 0 ? (
                <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center shadow-sm">
                  <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-3"><MessageSquare className="w-5 h-5 text-slate-400" /></div>
                  <p className="text-slate-500 font-medium text-sm">No inquiries found</p>
                </div>
              ) : filteredInquiries.map(inq => (
                <div key={inq.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                  <div className="p-4 flex items-center gap-4 cursor-pointer hover:bg-slate-50/50" onClick={() => setExpandedInquiry(expandedInquiry === inq.id ? null : inq.id)}>
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-slate-400 to-slate-600 flex items-center justify-center text-white font-bold text-xs flex-shrink-0">
                      {inq.name?.charAt(0)?.toUpperCase() || '?'}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="font-semibold text-slate-800 text-sm">{inq.name}</p>
                        <p className="text-xs text-slate-400">{inq.email}</p>
                        {inq.is_emergency && <span className="text-[10px] px-2 py-0.5 bg-red-100 text-red-600 rounded-full font-semibold">🚨 Emergency</span>}
                      </div>
                      <p className="text-xs text-slate-500 truncate mt-0.5">{inq.message}</p>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <select
                        className={`text-[11px] px-2.5 py-1 rounded-full font-semibold border cursor-pointer focus:outline-none ${STATUS_STYLES[inq.status] || 'bg-slate-100 text-slate-600 border-slate-200'}`}
                        value={inq.status}
                        onClick={e => e.stopPropagation()}
                        onChange={e => updateInquiry(inq.id, { status: e.target.value })}
                      >
                        <option value="new">New</option>
                        <option value="in-progress">In Progress</option>
                        <option value="resolved">Resolved</option>
                      </select>
                      <button onClick={e => { e.stopPropagation(); deleteInquiry(inq.id); }} className="p-1.5 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-500 transition-colors"><Trash2 className="w-3.5 h-3.5" /></button>
                    </div>
                  </div>
                  {expandedInquiry === inq.id && (
                    <div className="px-4 pb-4 pt-0 border-t border-slate-100 bg-slate-50/50">
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-3 mt-3">
                        {inq.phone && <div><p className="text-[10px] text-slate-400 mb-0.5">Phone</p><p className="text-xs font-medium text-slate-700">{inq.phone}</p></div>}
                        {inq.service_type && <div><p className="text-[10px] text-slate-400 mb-0.5">Service</p><p className="text-xs font-medium text-slate-700 capitalize">{inq.service_type.replace('-',' ')}</p></div>}
                        {inq.device_type && <div><p className="text-[10px] text-slate-400 mb-0.5">Device</p><p className="text-xs font-medium text-slate-700">{inq.device_type}</p></div>}
                        {inq.priority && <div><p className="text-[10px] text-slate-400 mb-0.5">Priority</p><p className="text-xs font-medium text-slate-700 capitalize">{inq.priority}</p></div>}
                        {inq.sentiment && <div><p className="text-[10px] text-slate-400 mb-0.5">Sentiment</p><p className="text-xs font-medium text-slate-700 capitalize">{inq.sentiment}</p></div>}
                      </div>
                      <div>
                        <p className="text-[10px] text-slate-400 mb-1">Full Message</p>
                        <p className="text-sm text-slate-700 leading-relaxed bg-white rounded-lg p-3 border border-slate-100">{inq.message}</p>
                      </div>
                      {inq.draft_response && (
                        <div className="mt-3">
                          <p className="text-[10px] text-slate-400 mb-1">AI Draft Response</p>
                          <p className="text-xs text-slate-600 bg-blue-50 rounded-lg p-3 border border-blue-100 italic">{inq.draft_response}</p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}