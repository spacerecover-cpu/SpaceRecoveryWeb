import React, { createContext, useContext, useState, useEffect } from 'react';

const AdminContext = createContext(null);
export const useAdmin = () => useContext(AdminContext);

export function AdminProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('admin-theme') || 'light'; } catch { return 'light'; }
  });
  const [collapsed, setCollapsed] = useState(() => {
    try { return localStorage.getItem('admin-collapsed') === 'true'; } catch { return false; }
  });
  const [commandOpen, setCommandOpen] = useState(false);

  useEffect(() => { try { localStorage.setItem('admin-theme', theme); } catch {} }, [theme]);
  useEffect(() => { try { localStorage.setItem('admin-collapsed', String(collapsed)); } catch {} }, [collapsed]);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen(o => !o);
      }
      if (e.key === 'Escape') setCommandOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const toggleTheme = () => setTheme(t => (t === 'light' ? 'dark' : 'light'));

  return (
    <AdminContext.Provider value={{ theme, toggleTheme, collapsed, setCollapsed, commandOpen, setCommandOpen }}>
      {children}
    </AdminContext.Provider>
  );
}