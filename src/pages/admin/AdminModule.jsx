import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Plus, Upload, Download, Search, Filter, ArrowUpDown, FileText, CheckCircle2, Languages } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { getModuleMeta } from '@/lib/admin/navConfig';
import AdminDataTable from '@/components/admin/AdminDataTable';
import SeoPanel from '@/components/admin/SeoPanel';
import AiPanel from '@/components/admin/AiPanel';

const ENTITY_CONFIG = {
  Testimonial: {
    searchKeys: ['name', 'company', 'content'],
    columns: [
      { key: 'name', label: 'Name', sortable: true, render: (r) => <span className="font-medium text-slate-800 dark:text-white">{r.name}</span> },
      { key: 'company', label: 'Company', sortable: true },
      { key: 'rating', label: 'Rating', sortable: true, render: (r) => <span className="text-amber-500">{'★'.repeat(r.rating || 0)}</span> },
      { key: 'content', label: 'Content', render: (r) => <span className="text-slate-500 line-clamp-1">{r.content}</span> },
      { key: 'featured', label: 'Status', render: (r) => r.featured ? <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400 font-semibold">Featured</span> : <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400">Standard</span> },
    ],
    filters: [{ key: 'featured', label: 'All status', options: [{ value: 'true', label: 'Featured' }, { value: 'false', label: 'Standard' }] }],
  },
};

const FEATURES = ['Search', 'Filter', 'Sort', 'Bulk Actions', 'Draft', 'Published', 'Trash', 'Duplicate', 'Preview', 'Revision History', 'Scheduling', 'AI Assistant', 'SEO Score'];

export default function AdminModule() {
  const { key } = useParams();
  const meta = getModuleMeta(key);
  const Icon = meta.icon;
  const entityConfig = meta.entity ? ENTITY_CONFIG[meta.entity] : null;

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [seo, setSeo] = useState({});

  useEffect(() => {
    if (!meta.entity) return;
    setLoading(true);
    base44.entities[meta.entity].filter({})
      .then(setData)
      .catch(() => setData([]))
      .finally(() => setLoading(false));
  }, [meta.entity]);

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center flex-shrink-0">
          <Icon className="w-5 h-5" />
        </div>
        <div className="flex-1 min-w-0">
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">{meta.title}</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">{meta.description}</p>
        </div>
        <div className="flex gap-2">
          <button className="px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-1.5">
            <Upload className="w-4 h-4" />Import
          </button>
          <button className="px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-1.5">
            <Download className="w-4 h-4" />Export
          </button>
          <button className="px-3 py-2 text-sm rounded-lg bg-blue-600 text-white hover:bg-blue-700 flex items-center gap-1.5 shadow-sm">
            <Plus className="w-4 h-4" />Add New
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-5">
        {/* Main */}
        <div className="lg:col-span-2 space-y-4">
          {entityConfig ? (
            <AdminDataTable
              columns={entityConfig.columns}
              data={data}
              loading={loading}
              searchKeys={entityConfig.searchKeys}
              filters={entityConfig.filters}
              searchPlaceholder={`Search ${meta.title.toLowerCase()}…`}
              bulkActions={[
                { label: 'Publish', icon: CheckCircle2, onClick: () => {} },
                { label: 'Delete', icon: FileText, onClick: () => {} },
              ]}
              actions={(row) => (
                <>
                  <button className="p-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200" title="Edit"><FileText className="w-3.5 h-3.5" /></button>
                </>
              )}
              emptyMessage={`No ${meta.title.toLowerCase()} yet. Click “Add New” to create one.`}
            />
          ) : (
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-10 text-center shadow-sm">
              <div className="w-14 h-14 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center mx-auto mb-4">
                <Icon className="w-7 h-7 text-slate-400" />
              </div>
              <h3 className="text-base font-semibold text-slate-800 dark:text-white">{meta.title} module</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-md mx-auto">This module is wired into the CMS navigation and ready to connect to a data source. Configuration is part of the next build phase.</p>
              <div className="flex flex-wrap justify-center gap-1.5 mt-5 max-w-lg mx-auto">
                {FEATURES.map((f) => (
                  <span key={f} className="text-[10px] px-2 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700">{f}</span>
                ))}
              </div>
            </div>
          )}

          {/* Feature strip */}
          <div className="flex flex-wrap gap-2 text-[11px] text-slate-400">
            <span className="flex items-center gap-1"><Search className="w-3 h-3" />Search</span>
            <span className="flex items-center gap-1"><Filter className="w-3 h-3" />Filter</span>
            <span className="flex items-center gap-1"><ArrowUpDown className="w-3 h-3" />Sort</span>
            <span className="flex items-center gap-1"><CheckCircle2 className="w-3 h-3" />Bulk Actions</span>
            <span className="flex items-center gap-1"><Languages className="w-3 h-3" />Bilingual</span>
          </div>
        </div>

        {/* Side panels */}
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 shadow-sm">
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-3">Translation Status</p>
            <div className="space-y-2">
              <div className="flex items-center justify-between"><span className="text-sm text-slate-700 dark:text-slate-200 flex items-center gap-2"><span className="w-6 h-4 rounded bg-blue-600" />English</span><span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400 font-semibold">Complete</span></div>
              <div className="flex items-center justify-between"><span className="text-sm text-slate-700 dark:text-slate-200 flex items-center gap-2"><span className="w-6 h-4 rounded bg-emerald-600" />العربية</span><span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400 font-semibold">Pending</span></div>
            </div>
          </div>
          <SeoPanel value={seo} onChange={setSeo} />
          <AiPanel context={{ title: meta.title }} />
        </div>
      </div>
    </div>
  );
}