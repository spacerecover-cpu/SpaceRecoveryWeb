import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronRight, ChevronLeft, LogOut, ExternalLink, Shield, Search, X } from 'lucide-react';
import { useAdmin } from '@/lib/admin/AdminContext';
import { navGroups, flatNav, entityCountGroups, staticCountGroups } from '@/lib/admin/navConfig';
import { base44 } from '@/api/base44Client';

export default function AdminSidebar({ user, onNavigate }) {
  const { collapsed, setCollapsed } = useAdmin();
  const location = useLocation();

  const [expandedGroup, setExpandedGroup] = useState(() => {
    try { return localStorage.getItem('admin-expanded-group') || 'Dashboard'; } catch { return 'Dashboard'; }
  });
  const [search, setSearch] = useState('');
  const [counts, setCounts] = useState({});
  const [width, setWidth] = useState(() => {
    try { return parseInt(localStorage.getItem('admin-sidebar-width')) || 260; } catch { return 260; }
  });

  const isActive = (path) =>
    path === '/admin' ? location.pathname === '/admin' : location.pathname.startsWith(path);

  // Auto-expand group containing active route
  useEffect(() => {
    const activeGroup = navGroups.find(g => g.items.some(i => isActive(i.path)));
    if (activeGroup) setExpandedGroup(activeGroup.label);
  }, [location.pathname]);

  useEffect(() => { try { localStorage.setItem('admin-expanded-group', expandedGroup || ''); } catch {} }, [expandedGroup]);
  useEffect(() => { try { localStorage.setItem('admin-sidebar-width', String(width)); } catch {} }, [width]);

  // Load entity counts for badges
  useEffect(() => {
    async function loadCounts() {
      const entities = [...new Set(Object.values(entityCountGroups).flat())];
      try {
        const results = await Promise.all(
          entities.map(e => base44.entities[e]?.filter({}).catch(() => []))
        );
        const map = {};
        entities.forEach((e, i) => { map[e] = results[i]?.length || 0; });
        setCounts(map);
      } catch {}
    }
    loadCounts();
  }, []);

  const getGroupCount = (group) => {
    const entityList = entityCountGroups[group.label];
    if (entityList) return entityList.reduce((sum, e) => sum + (counts[e] || 0), 0);
    if (staticCountGroups.includes(group.label)) return group.items.length;
    return 0;
  };

  const toggleGroup = (label) => setExpandedGroup(prev => prev === label ? null : label);

  const handleCollapsedGroupClick = (group) => {
    setCollapsed(false);
    setExpandedGroup(group.label);
  };

  const searchResults = search.trim()
    ? flatNav.filter(i => i.label.toLowerCase().includes(search.toLowerCase())).slice(0, 20)
    : [];

  const startResize = (e) => {
    if (collapsed) return;
    e.preventDefault();
    const startX = e.clientX;
    const startWidth = width;
    const onMove = (ev) => {
      const nw = Math.max(240, Math.min(400, startWidth + ev.clientX - startX));
      setWidth(nw);
    };
    const onUp = () => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseup', onUp);
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    };
    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseup', onUp);
    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';
  };

  const sidebarWidth = collapsed ? 68 : width;
  const badgeCls = (active) => active
    ? 'bg-blue-500/30 text-blue-100'
    : 'bg-white/10 text-slate-400';

  return (
    <div className="relative flex flex-col h-full bg-slate-900 text-white" style={{ width: sidebarWidth, flexShrink: 0 }}>
      {/* Logo */}
      <div className={`flex items-center ${collapsed ? 'justify-center px-3' : 'justify-between px-4'} py-3.5 border-b border-white/10`}>
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
            <Shield className="w-4 h-4 text-white" />
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <p className="font-bold text-white text-sm leading-none truncate">Space CMS</p>
              <p className="text-[10px] text-slate-400 mt-0.5">Data Recovery</p>
            </div>
          )}
        </div>
        {!collapsed && (
          <button onClick={() => setCollapsed(true)} className="p-1.5 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white transition-colors flex-shrink-0">
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Universal Search */}
      {!collapsed && (
        <div className="px-3 py-2 border-b border-white/5">
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search everything…"
              className="w-full pl-8 pr-7 py-2 text-xs rounded-lg bg-slate-800/80 border border-white/5 text-white placeholder:text-slate-500 outline-none focus:ring-2 focus:ring-blue-500/30 transition-all"
            />
            {search ? (
              <button onClick={() => setSearch('')} className="absolute right-2 top-1/2 -translate-y-1/2 p-0.5">
                <X className="w-3.5 h-3.5 text-slate-500 hover:text-white" />
              </button>
            ) : null}
          </div>
        </div>
      )}

      {/* Nav */}
      <nav className="flex-1 px-2 py-2 overflow-y-auto sidebar-scroll">
        {search.trim() ? (
          <div className="space-y-0.5">
            <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-wide px-2 pb-1">
              {searchResults.length} result{searchResults.length !== 1 ? 's' : ''}
            </p>
            {searchResults.length === 0 ? (
              <p className="text-center text-xs text-slate-500 py-8">No results for "{search}"</p>
            ) : (
              searchResults.map((item, i) => (
                <Link
                  key={i}
                  to={item.path}
                  onClick={() => { onNavigate?.(); setSearch(''); }}
                  className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] transition-all duration-150 ${
                    isActive(item.path) ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <item.icon className="w-3.5 h-3.5 flex-shrink-0" />
                  <span className="truncate flex-1">{item.label}</span>
                  <span className="text-[9px] text-slate-600 truncate max-w-[60px]">{item.group}</span>
                </Link>
              ))
            )}
          </div>
        ) : (
          navGroups.map((group) => {
            const isExpanded = expandedGroup === group.label;
            const count = getGroupCount(group);
            const isSingle = group.items.length === 1;
            const hasActive = group.items.some(i => isActive(i.path));

            // Single-item group → direct link
            if (isSingle) {
              const item = group.items[0];
              const active = isActive(item.path);
              return (
                <Link
                  key={group.label}
                  to={item.path}
                  onClick={onNavigate}
                  title={collapsed ? group.label : undefined}
                  className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150 mb-0.5 ${
                    active ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-300 hover:bg-white/10 hover:text-white'
                  } ${collapsed ? 'justify-center' : ''}`}
                >
                  <group.icon className="w-4 h-4 flex-shrink-0" />
                  {!collapsed && <span className="truncate flex-1">{group.label}</span>}
                  {!collapsed && count > 0 && (
                    <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-semibold ${badgeCls(active)}`}>{count > 999 ? '999+' : count}</span>
                  )}
                </Link>
              );
            }

            // Multi-item group → accordion
            return (
              <div key={group.label} className="mb-0.5">
                {collapsed ? (
                  <button
                    onClick={() => handleCollapsedGroupClick(group)}
                    title={group.label}
                    className={`w-full flex items-center justify-center px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150 ${
                      hasActive ? 'bg-blue-600/80 text-white' : 'text-slate-300 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <group.icon className="w-4 h-4 flex-shrink-0" />
                  </button>
                ) : (
                  <>
                    <button
                      onClick={() => toggleGroup(group.label)}
                      className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150 ${
                        hasActive ? 'text-white' : 'text-slate-300 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      <ChevronRight className={`w-3.5 h-3.5 flex-shrink-0 text-slate-500 transition-transform duration-300 ${isExpanded ? 'rotate-90' : ''}`} />
                      <group.icon className="w-4 h-4 flex-shrink-0" />
                      <span className="truncate flex-1 text-left">{group.label}</span>
                      {count > 0 && (
                        <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-semibold ${badgeCls(hasActive)}`}>{count > 999 ? '999+' : count}</span>
                      )}
                    </button>
                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: [0.4, 0, 0.2, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="space-y-0.5 pl-3 pr-1 pt-0.5 pb-1">
                            {group.items.map((item) => {
                              const active = isActive(item.path);
                              return (
                                <Link
                                  key={item.path + item.label}
                                  to={item.path}
                                  onClick={onNavigate}
                                  className={`flex items-center gap-2.5 pl-3 pr-3 py-1.5 rounded-lg text-[13px] transition-all duration-150 border-l ${
                                    active
                                      ? 'bg-blue-600/90 text-white font-medium border-blue-400'
                                      : 'text-slate-400 hover:bg-white/5 hover:text-white border-white/10'
                                  }`}
                                >
                                  <item.icon className="w-3.5 h-3.5 flex-shrink-0" />
                                  <span className="truncate">{item.label}</span>
                                </Link>
                              );
                            })}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </>
                )}
              </div>
            );
          })
        )}
      </nav>

      {/* Footer */}
      <div className="p-2 border-t border-white/10 space-y-1">
        {collapsed ? (
          <button onClick={() => setCollapsed(false)} className="w-full flex items-center justify-center p-2 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white transition-colors" title="Expand sidebar">
            <ChevronRight className="w-4 h-4" />
          </button>
        ) : (
          <Link to="/" target="_blank" className="flex items-center gap-2 px-3 py-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 text-xs transition-colors">
            <ExternalLink className="w-3.5 h-3.5 flex-shrink-0" /><span>View Website</span>
          </Link>
        )}
        {!collapsed && user && (
          <div className="flex items-center gap-2.5 px-3 py-2 rounded-lg">
            <div className="w-7 h-7 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
              {user.full_name?.charAt(0)?.toUpperCase() || 'A'}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-medium text-white truncate">{user.full_name || 'Admin'}</p>
              <p className="text-[10px] text-slate-500 truncate">{user.email}</p>
            </div>
          </div>
        )}
        <button
          onClick={() => base44.auth.logout('/')}
          className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-red-400 hover:bg-red-500/10 hover:text-red-300 w-full transition-colors ${collapsed ? 'justify-center' : ''}`}
        >
          <LogOut className="w-4 h-4 flex-shrink-0" />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>

      {/* Resize handle */}
      {!collapsed && (
        <div
          onMouseDown={startResize}
          className="absolute right-0 top-0 bottom-0 w-1 cursor-col-resize hover:bg-blue-500/40 transition-colors z-20 group"
        >
          <div className="absolute right-0 top-0 bottom-0 w-px bg-white/5 group-hover:bg-transparent" />
        </div>
      )}

      <style>{`
        .sidebar-scroll::-webkit-scrollbar { width: 5px; }
        .sidebar-scroll::-webkit-scrollbar-track { background: transparent; }
        .sidebar-scroll::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.08); border-radius: 3px; }
        .sidebar-scroll::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.18); }
      `}</style>
    </div>
  );
}