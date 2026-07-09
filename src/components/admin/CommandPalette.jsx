import React, { useState, useMemo, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, CornerDownLeft } from 'lucide-react';
import { useAdmin } from '@/lib/admin/AdminContext';
import { flatNav } from '@/lib/admin/navConfig';

export default function CommandPalette() {
  const { commandOpen, setCommandOpen } = useAdmin();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const inputRef = useRef(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return flatNav.slice(0, 8);
    return flatNav
      .filter(i => (i.label + ' ' + i.group).toLowerCase().includes(q))
      .slice(0, 10);
  }, [query]);

  useEffect(() => {
    if (commandOpen) {
      setQuery('');
      setActive(0);
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [commandOpen]);

  useEffect(() => { setActive(0); }, [query]);

  if (!commandOpen) return null;

  const go = (item) => {
    navigate(item.path);
    setCommandOpen(false);
  };

  const onKey = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive(a => Math.min(a + 1, results.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(a => Math.max(a - 1, 0)); }
    else if (e.key === 'Enter') { e.preventDefault(); if (results[active]) go(results[active]); }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-start justify-center pt-[12vh] px-4" onClick={() => setCommandOpen(false)}>
      <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm" />
      <div
        className="relative w-full max-w-xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 border-b border-slate-100 dark:border-slate-800">
          <Search className="w-4 h-4 text-slate-400" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onKey}
            placeholder="Search modules, pages, settings…"
            className="flex-1 py-4 bg-transparent text-sm text-slate-800 dark:text-white outline-none placeholder:text-slate-400"
          />
          <kbd className="text-[10px] px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-400">ESC</kbd>
        </div>
        <div className="max-h-80 overflow-y-auto p-2">
          {results.length === 0 ? (
            <p className="text-center text-sm text-slate-400 py-8">No results for “{query}”</p>
          ) : (
            results.map((item, i) => (
              <button
                key={item.path + item.label + i}
                onMouseEnter={() => setActive(i)}
                onClick={() => go(item)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-colors ${
                  i === active ? 'bg-blue-50 dark:bg-blue-500/10' : 'hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                <item.icon className={`w-4 h-4 flex-shrink-0 ${i === active ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400'}`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-800 dark:text-white truncate">{item.label}</p>
                  <p className="text-[10px] text-slate-400">{item.group}</p>
                </div>
                {i === active && <CornerDownLeft className="w-3.5 h-3.5 text-slate-300" />}
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}