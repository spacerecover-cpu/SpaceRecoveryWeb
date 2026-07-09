import React, { useState, useMemo } from 'react';
import { Search, ChevronUp, ChevronDown, ChevronLeft, ChevronRight, Inbox, X } from 'lucide-react';

export default function AdminDataTable({
  columns = [],
  data = [],
  loading = false,
  searchKeys = [],
  searchPlaceholder = 'Search…',
  filters = [],
  pageSize = 10,
  getRowId = (r) => r.id,
  onRowClick,
  actions,
  bulkActions = [],
  emptyMessage = 'No records found.',
}) {
  const [query, setQuery] = useState('');
  const [filterValues, setFilterValues] = useState({});
  const [sort, setSort] = useState({ key: null, dir: 'asc' });
  const [selected, setSelected] = useState([]);
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    let rows = [...data];
    if (query && searchKeys.length) {
      const q = query.toLowerCase();
      rows = rows.filter((r) => searchKeys.some((k) => String(r[k] ?? '').toLowerCase().includes(q)));
    }
    Object.entries(filterValues).forEach(([k, v]) => {
      if (v) rows = rows.filter((r) => String(r[k]) === String(v));
    });
    if (sort.key) {
      rows.sort((a, b) => {
        const av = a[sort.key];
        const bv = b[sort.key];
        if (av == null) return 1;
        if (bv == null) return -1;
        if (typeof av === 'number' && typeof bv === 'number') return sort.dir === 'asc' ? av - bv : bv - av;
        return sort.dir === 'asc' ? String(av).localeCompare(String(bv)) : String(bv).localeCompare(String(av));
      });
    }
    return rows;
  }, [data, query, filterValues, sort, searchKeys]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const paged = filtered.slice((safePage - 1) * pageSize, safePage * pageSize);

  const pageIds = paged.map(getRowId);
  const allSelected = paged.length > 0 && pageIds.every((id) => selected.includes(id));
  const toggleAll = () => {
    if (allSelected) setSelected((s) => s.filter((id) => !pageIds.includes(id)));
    else setSelected((s) => [...new Set([...s, ...pageIds])]);
  };
  const toggleRow = (id) => setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  const selectedRows = data.filter((r) => selected.includes(getRowId(r)));

  const onSort = (key) => setSort((s) => (s.key === key ? { key, dir: s.dir === 'asc' ? 'desc' : 'asc' } : { key, dir: 'asc' }));
  const clearAll = () => { setQuery(''); setFilterValues({}); setSort({ key: null, dir: 'asc' }); setSelected([]); setPage(1); };

  const showCheckbox = bulkActions.length > 0;

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3 p-4 border-b border-slate-100 dark:border-slate-800">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            value={query}
            onChange={(e) => { setQuery(e.target.value); setPage(1); }}
            placeholder={searchPlaceholder}
            className="w-full pl-9 pr-3 py-2 text-sm rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-blue-500/30"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {filters.map((f) => (
            <select
              key={f.key}
              value={filterValues[f.key] || ''}
              onChange={(e) => { setFilterValues((v) => ({ ...v, [f.key]: e.target.value })); setPage(1); }}
              className="px-3 py-2 text-sm rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 outline-none focus:ring-2 focus:ring-blue-500/30"
            >
              <option value="">{f.label}</option>
              {f.options.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          ))}
          {(query || Object.values(filterValues).some(Boolean)) && (
            <button onClick={clearAll} className="px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-1">
              <X className="w-3.5 h-3.5" />Clear
            </button>
          )}
        </div>
      </div>

      {/* Bulk bar */}
      {selected.length > 0 && (
        <div className="flex items-center gap-3 px-4 py-2.5 bg-blue-50 dark:bg-blue-500/10 border-b border-blue-100 dark:border-blue-500/20">
          <span className="text-xs font-medium text-blue-700 dark:text-blue-300">{selected.length} selected</span>
          <div className="flex flex-wrap gap-2">
            {bulkActions.map((b) => (
              <button key={b.label} onClick={() => b.onClick(selectedRows)} className="px-2.5 py-1 text-xs rounded-md bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 flex items-center gap-1">
                {b.icon && <b.icon className="w-3 h-3" />}{b.label}
              </button>
            ))}
          </div>
          <button onClick={() => setSelected([])} className="ml-auto text-xs text-slate-500 hover:text-slate-700 dark:hover:text-slate-300">Deselect</button>
        </div>
      )}

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-50 dark:bg-slate-800/50 text-left">
              {showCheckbox && (
                <th className="px-4 py-3 w-10">
                  <input type="checkbox" checked={allSelected} onChange={toggleAll} className="rounded border-slate-300" />
                </th>
              )}
              {columns.map((col) => (
                <th key={col.key} className="px-4 py-3 font-semibold text-slate-600 dark:text-slate-300 whitespace-nowrap">
                  {col.sortable ? (
                    <button onClick={() => onSort(col.key)} className="flex items-center gap-1 hover:text-slate-900 dark:hover:text-white">
                      {col.label}
                      {sort.key === col.key && (sort.dir === 'asc' ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />)}
                    </button>
                  ) : col.label}
                </th>
              ))}
              {actions && <th className="px-4 py-3 w-20 text-right text-slate-600 dark:text-slate-300">Actions</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {loading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <tr key={i}>
                  {showCheckbox && <td className="px-4 py-3"><div className="w-4 h-4 bg-slate-100 dark:bg-slate-800 rounded" /></td>}
                  {columns.map((col) => (
                    <td key={col.key} className="px-4 py-3"><div className="h-4 bg-slate-100 dark:bg-slate-800 rounded w-3/4 animate-pulse" /></td>
                  ))}
                  {actions && <td className="px-4 py-3"><div className="h-4 bg-slate-100 dark:bg-slate-800 rounded w-8 ml-auto" /></td>}
                </tr>
              ))
            ) : paged.length === 0 ? (
              <tr>
                <td colSpan={columns.length + (showCheckbox ? 1 : 0) + (actions ? 1 : 0)} className="px-4 py-12 text-center">
                  <Inbox className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                  <p className="text-sm text-slate-400">{emptyMessage}</p>
                </td>
              </tr>
            ) : (
              paged.map((row) => {
                const id = getRowId(row);
                const isSel = selected.includes(id);
                return (
                  <tr
                    key={id}
                    onClick={() => onRowClick?.(row)}
                    className={`${onRowClick ? 'cursor-pointer' : ''} ${isSel ? 'bg-blue-50/50 dark:bg-blue-500/5' : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'} transition-colors`}
                  >
                    {showCheckbox && (
                      <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                        <input type="checkbox" checked={isSel} onChange={() => toggleRow(id)} className="rounded border-slate-300" />
                      </td>
                    )}
                    {columns.map((col) => (
                      <td key={col.key} className={`px-4 py-3 text-slate-700 dark:text-slate-200 ${col.className || ''}`}>
                        {col.render ? col.render(row) : String(row[col.key] ?? '—')}
                      </td>
                    ))}
                    {actions && (
                      <td className="px-4 py-3 text-right" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-end gap-1">{actions(row)}</div>
                      </td>
                    )}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between px-4 py-3 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500">
        <p>
          {filtered.length > 0
            ? `Showing ${(safePage - 1) * pageSize + 1}–${Math.min(safePage * pageSize, filtered.length)} of ${filtered.length}`
            : 'No results'}
        </p>
        {totalPages > 1 && (
          <div className="flex items-center gap-1">
            <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={safePage === 1} className="p-1.5 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-30">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="px-2 font-medium text-slate-700 dark:text-slate-200">{safePage} / {totalPages}</span>
            <button onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={safePage === totalPages} className="p-1.5 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-30">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}