import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, Search, Bell, Sun, Moon, ExternalLink, Command } from 'lucide-react';
import { useAdmin } from '@/lib/admin/AdminContext';
import { navGroups } from '@/lib/admin/navConfig';
import NotificationsDropdown from './NotificationsDropdown';

export default function AdminTopBar({ user, onMobileMenu }) {
  const { theme, toggleTheme, setCommandOpen } = useAdmin();
  const location = useLocation();

  const currentItem = navGroups.flatMap(g => g.items).find(i =>
    i.path === '/admin' ? location.pathname === '/admin' : location.pathname.startsWith(i.path)
  );

  return (
    <header className="sticky top-0 z-30 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-4 lg:px-6 py-3 flex items-center gap-3">
      <button onClick={onMobileMenu} className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 lg:hidden">
        <Menu className="w-5 h-5 text-slate-600 dark:text-slate-300" />
      </button>

      <div className="flex-1 min-w-0">
        <h2 className="text-sm font-semibold text-slate-800 dark:text-white truncate">
          {currentItem?.label || 'Admin'}
        </h2>
        <p className="text-[11px] text-slate-400 dark:text-slate-500 truncate hidden sm:block">Space Data Recovery CMS</p>
      </div>

      {/* Search trigger */}
      <button
        onClick={() => setCommandOpen(true)}
        className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 text-sm hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors w-56 lg:w-72"
      >
        <Search className="w-4 h-4" />
        <span className="flex-1 text-left">Search…</span>
        <kbd className="hidden lg:flex items-center gap-0.5 text-[10px] px-1.5 py-0.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-400">
          <Command className="w-2.5 h-2.5" />K
        </kbd>
      </button>
      <button onClick={() => setCommandOpen(true)} className="sm:hidden p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">
        <Search className="w-5 h-5 text-slate-600 dark:text-slate-300" />
      </button>

      <NotificationsDropdown />

      <button onClick={toggleTheme} className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors" title="Toggle theme">
        {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
      </button>

      <Link to="/" target="_blank" className="hidden md:flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-white transition-colors px-2">
        <ExternalLink className="w-3.5 h-3.5" />View Site
      </Link>

      {user && (
        <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
          {user.full_name?.charAt(0)?.toUpperCase() || 'A'}
        </div>
      )}
    </header>
  );
}