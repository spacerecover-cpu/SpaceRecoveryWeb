import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

const accents = {
  blue: 'bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400',
  violet: 'bg-violet-50 text-violet-600 dark:bg-violet-500/10 dark:text-violet-400',
  emerald: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400',
  amber: 'bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400',
  red: 'bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400',
  rose: 'bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400',
  slate: 'bg-slate-100 text-slate-600 dark:bg-slate-500/10 dark:text-slate-300',
};

export default function StatCard({ label, value, icon: Icon, accent = 'blue', hint, to }) {
  const inner = (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 group h-full">
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${accents[accent] || accents.blue}`}>
        {Icon && <Icon className="w-5 h-5" />}
      </div>
      <p className="text-2xl font-bold text-slate-900 dark:text-white leading-none">{value}</p>
      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-tight">{label}</p>
      {hint && <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-1">{hint}</p>}
      {to && (
        <p className="text-[10px] text-blue-600 dark:text-blue-400 mt-2 flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity font-medium">
          Open <ChevronRight className="w-3 h-3" />
        </p>
      )}
    </div>
  );
  return to ? <Link to={to}>{inner}</Link> : inner;
}