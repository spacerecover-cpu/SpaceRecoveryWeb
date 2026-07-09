import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Plus, Pencil, Trash2, Search, Eye, EyeOff, Upload, ArrowLeft, Clock, FileText, RefreshCw } from 'lucide-react';
import { blogPostsContent } from '@/data/blogPostsData';

const EMPTY = { title: '', title_ar: '', slug: '', excerpt: '', excerpt_ar: '', content: '', content_ar: '', category: 'guide', featured_image: '', published: true, read_time: 5 };

const CATEGORY_COLORS = {
  'case-study': 'bg-purple-100 text-purple-700',
  'guide': 'bg-blue-100 text-blue-700',
  'news': 'bg-emerald-100 text-emerald-700',
  'tips': 'bg-amber-100 text-amber-700',
};

export default function AdminBlog() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const [uploadingImg, setUploadingImg] = useState(false);
  const [activeTab, setActiveTab] = useState('en');

  const load = async () => {
    setLoading(true);
    const d = await base44.entities.BlogPost.list('-created_date', 200);
    setPosts(d);
    setLoading(false);
  };
  useEffect(() => { load(); }, []);

  const seedFromData = async () => {
    if (!confirm('This will import all built-in blog posts. Duplicate slugs will be skipped. Continue?')) return;
    setSeeding(true);
    const existing = await base44.entities.BlogPost.filter({});
    const existingSlugs = new Set(existing.map(p => p.slug));
    const toCreate = [];
    for (const [, post] of Object.entries(blogPostsContent)) {
      const slug = post.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      if (!existingSlugs.has(slug)) {
        toCreate.push({
          title: post.title,
          title_ar: post.titleAr || '',
          slug,
          excerpt: post.content.split('\n').find(l => l.trim() && !l.startsWith('#'))?.trim().slice(0, 200) || '',
          excerpt_ar: post.contentAr?.split('\n').find(l => l.trim() && !l.startsWith('#'))?.trim().slice(0, 200) || '',
          content: post.content,
          content_ar: post.contentAr || '',
          category: post.category || 'guide',
          featured_image: post.image || '',
          read_time: post.readTime || 5,
          published: true,
        });
      }
    }
    if (toCreate.length === 0) {
      alert('All posts already exist in database.');
    } else {
      await base44.entities.BlogPost.bulkCreate(toCreate);
      alert(`Successfully imported ${toCreate.length} blog post(s).`);
    }
    setSeeding(false);
    load();
  };

  const startNew = () => { setForm({ ...EMPTY }); setEditing('new'); setActiveTab('en'); };
  const startEdit = (p) => { setForm({ ...EMPTY, ...p }); setEditing(p.id); setActiveTab('en'); };
  const cancel = () => { setEditing(null); setForm(EMPTY); };

  const save = async () => {
    if (!form.title) return alert('Title is required');
    if (!form.slug) {
      form.slug = form.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    }
    setSaving(true);
    if (editing === 'new') await base44.entities.BlogPost.create(form);
    else await base44.entities.BlogPost.update(editing, form);
    setSaving(false); cancel(); load();
  };

  const remove = async (id) => { if (confirm('Delete this post?')) { await base44.entities.BlogPost.delete(id); load(); } };
  const togglePublish = async (p) => { await base44.entities.BlogPost.update(p.id, { published: !p.published }); load(); };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0]; if (!file) return;
    setUploadingImg(true);
    const { file_url } = await base44.integrations.Core.UploadFile({ file });
    setForm(f => ({ ...f, featured_image: file_url }));
    setUploadingImg(false);
  };

  const autoSlug = () => {
    if (form.title && !form.slug) setForm(f => ({ ...f, slug: f.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') }));
  };

  const filtered = posts.filter(p => {
    const matchSearch = p.title?.toLowerCase().includes(search.toLowerCase()) || p.excerpt?.toLowerCase().includes(search.toLowerCase());
    const matchCat = categoryFilter === 'all' || p.category === categoryFilter;
    return matchSearch && matchCat;
  });

  if (editing !== null) return (
    <div className="max-w-4xl">
      <div className="flex items-center gap-3 mb-6">
        <button onClick={cancel} className="p-2 rounded-lg hover:bg-slate-100 text-slate-500"><ArrowLeft className="w-4 h-4" /></button>
        <div>
          <h1 className="text-xl font-bold text-slate-900">{editing === 'new' ? 'New Blog Post' : 'Edit Blog Post'}</h1>
          {editing !== 'new' && <p className="text-xs text-slate-400 mt-0.5">ID: {editing}</p>}
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
        {/* Language tabs */}
        <div className="flex border-b border-slate-200 bg-slate-50">
          <button onClick={() => setActiveTab('en')} className={`px-5 py-3 text-sm font-medium transition-colors ${activeTab === 'en' ? 'bg-white text-blue-600 border-b-2 border-blue-600' : 'text-slate-500 hover:text-slate-700'}`}>🇬🇧 English</button>
          <button onClick={() => setActiveTab('ar')} className={`px-5 py-3 text-sm font-medium transition-colors ${activeTab === 'ar' ? 'bg-white text-blue-600 border-b-2 border-blue-600' : 'text-slate-500 hover:text-slate-700'}`}>🇸🇦 Arabic</button>
          <button onClick={() => setActiveTab('meta')} className={`px-5 py-3 text-sm font-medium transition-colors ${activeTab === 'meta' ? 'bg-white text-blue-600 border-b-2 border-blue-600' : 'text-slate-500 hover:text-slate-700'}`}>⚙️ Settings</button>
        </div>

        <div className="p-6 space-y-5">
          {activeTab === 'en' && (
            <>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">Title (English)</label>
                <input className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" value={form.title} onChange={e => setForm({...form, title: e.target.value})} onBlur={autoSlug} placeholder="Enter post title…" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">Excerpt (English)</label>
                <textarea className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500" rows={2} value={form.excerpt} onChange={e => setForm({...form, excerpt: e.target.value})} placeholder="Short description shown in blog listings…" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">Content (English — Markdown)</label>
                <textarea className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-mono resize-y focus:outline-none focus:ring-2 focus:ring-blue-500" rows={14} value={form.content} onChange={e => setForm({...form, content: e.target.value})} placeholder="Write your content in Markdown…" />
              </div>
            </>
          )}

          {activeTab === 'ar' && (
            <>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">Title (Arabic)</label>
                <input className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" dir="rtl" value={form.title_ar} onChange={e => setForm({...form, title_ar: e.target.value})} placeholder="أدخل عنوان المقال…" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">Excerpt (Arabic)</label>
                <textarea className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500" rows={2} dir="rtl" value={form.excerpt_ar} onChange={e => setForm({...form, excerpt_ar: e.target.value})} placeholder="وصف قصير…" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">Content (Arabic — Markdown)</label>
                <textarea className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-mono resize-y focus:outline-none focus:ring-2 focus:ring-blue-500" rows={14} dir="rtl" value={form.content_ar} onChange={e => setForm({...form, content_ar: e.target.value})} placeholder="اكتب المحتوى هنا…" />
              </div>
            </>
          )}

          {activeTab === 'meta' && (
            <>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">Slug (URL)</label>
                  <input className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-blue-500" value={form.slug} onChange={e => setForm({...form, slug: e.target.value})} placeholder="post-url-slug" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">Category</label>
                  <select className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" value={form.category} onChange={e => setForm({...form, category: e.target.value})}>
                    {['case-study','guide','news','tips'].map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">Read Time (minutes)</label>
                <input type="number" className="w-32 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" value={form.read_time} onChange={e => setForm({...form, read_time: +e.target.value})} min={1} max={60} />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">Featured Image</label>
                <div className="flex gap-3 items-start">
                  <input className="flex-1 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" value={form.featured_image} onChange={e => setForm({...form, featured_image: e.target.value})} placeholder="https://…" />
                  <label className="flex items-center gap-2 px-4 py-2.5 bg-slate-100 text-slate-700 rounded-xl text-sm cursor-pointer hover:bg-slate-200 whitespace-nowrap">
                    <Upload className="w-4 h-4" />{uploadingImg ? 'Uploading…' : 'Upload'}
                    <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
                  </label>
                </div>
                {form.featured_image && <img src={form.featured_image} alt="" className="mt-3 w-full h-40 object-cover rounded-xl border border-slate-200" />}
              </div>
              <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl">
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" checked={form.published} onChange={e => setForm({...form, published: e.target.checked})} />
                  <div className="w-9 h-5 bg-slate-200 rounded-full peer peer-checked:bg-blue-600 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-full"></div>
                </label>
                <div>
                  <p className="text-sm font-medium text-slate-700">Published</p>
                  <p className="text-xs text-slate-400">{form.published ? 'Visible on the blog' : 'Saved as draft'}</p>
                </div>
              </div>
            </>
          )}
        </div>

        <div className="flex items-center justify-between px-6 py-4 bg-slate-50 border-t border-slate-200">
          <button onClick={cancel} className="px-5 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl text-sm font-medium hover:bg-slate-50">Cancel</button>
          <button onClick={save} disabled={saving} className="px-6 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-semibold hover:bg-blue-700 disabled:opacity-60 transition-colors">
            {saving ? 'Saving…' : editing === 'new' ? 'Publish Post' : 'Save Changes'}
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Blog Management</h1>
          <p className="text-sm text-slate-500 mt-0.5">{posts.length} total posts</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={seedFromData} disabled={seeding} className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl text-sm font-medium hover:bg-slate-50 disabled:opacity-60">
            <RefreshCw className={`w-4 h-4 ${seeding ? 'animate-spin' : ''}`} />{seeding ? 'Importing…' : 'Import Built-in Posts'}
          </button>
          <button onClick={startNew} className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-semibold hover:bg-blue-700">
            <Plus className="w-4 h-4" />New Post
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-3 mb-5 flex-wrap">
        <div className="relative flex-1 min-w-48">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input className="w-full border border-slate-200 rounded-xl pl-9 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white" placeholder="Search posts…" value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div className="flex gap-1.5 bg-white border border-slate-200 rounded-xl p-1">
          {['all','guide','case-study','news','tips'].map(c => (
            <button key={c} onClick={() => setCategoryFilter(c)} className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-colors ${categoryFilter === c ? 'bg-blue-600 text-white' : 'text-slate-500 hover:text-slate-700'}`}>{c}</button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
        {loading ? (
          <div className="p-12 text-center"><div className="w-7 h-7 border-4 border-slate-200 border-t-blue-600 rounded-full animate-spin mx-auto" /></div>
        ) : filtered.length === 0 ? (
          <div className="p-12 text-center">
            <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-3"><FileText className="w-5 h-5 text-slate-400" /></div>
            <p className="text-slate-500 text-sm font-medium">No posts found</p>
            <p className="text-slate-400 text-xs mt-1">Try importing built-in posts or create a new one.</p>
          </div>
        ) : (
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/60">
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-slate-500 uppercase tracking-wide">Post</th>
                <th className="text-left px-4 py-3.5 text-xs font-semibold text-slate-500 uppercase tracking-wide hidden md:table-cell">Category</th>
                <th className="text-left px-4 py-3.5 text-xs font-semibold text-slate-500 uppercase tracking-wide hidden lg:table-cell">Read Time</th>
                <th className="text-left px-4 py-3.5 text-xs font-semibold text-slate-500 uppercase tracking-wide">Status</th>
                <th className="px-4 py-3.5 text-right text-xs font-semibold text-slate-500 uppercase tracking-wide">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map(p => (
                <tr key={p.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      {p.featured_image ? (
                        <img src={p.featured_image} alt="" className="w-10 h-10 rounded-lg object-cover flex-shrink-0 border border-slate-100" />
                      ) : (
                        <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center flex-shrink-0">
                          <FileText className="w-4 h-4 text-slate-400" />
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="font-semibold text-slate-800 text-sm truncate max-w-xs">{p.title}</p>
                        <p className="text-xs text-slate-400 truncate max-w-xs mt-0.5">{p.excerpt || p.slug}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 hidden md:table-cell">
                    <span className={`text-[11px] px-2.5 py-1 rounded-full font-semibold ${CATEGORY_COLORS[p.category] || 'bg-slate-100 text-slate-600'}`}>{p.category}</span>
                  </td>
                  <td className="px-4 py-3.5 hidden lg:table-cell">
                    <span className="flex items-center gap-1 text-xs text-slate-500"><Clock className="w-3 h-3" />{p.read_time || '—'} min</span>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className={`inline-flex items-center gap-1.5 text-[11px] px-2.5 py-1 rounded-full font-semibold ${p.published ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${p.published ? 'bg-emerald-500' : 'bg-slate-400'}`} />
                      {p.published ? 'Published' : 'Draft'}
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-1 justify-end opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => togglePublish(p)} className="p-2 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600" title={p.published ? 'Unpublish' : 'Publish'}>{p.published ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}</button>
                      <button onClick={() => startEdit(p)} className="p-2 rounded-lg hover:bg-blue-50 text-slate-400 hover:text-blue-600"><Pencil className="w-4 h-4" /></button>
                      <button onClick={() => remove(p.id)} className="p-2 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-500"><Trash2 className="w-4 h-4" /></button>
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