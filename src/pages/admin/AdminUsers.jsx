import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { UserPlus, Shield, User } from 'lucide-react';

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState('user');
  const [inviting, setInviting] = useState(false);
  const [msg, setMsg] = useState('');

  const load = async () => { setLoading(true); const d = await base44.entities.User.list('-created_date', 100); setUsers(d); setLoading(false); };
  useEffect(() => { load(); }, []);

  const invite = async () => {
    if (!inviteEmail) return;
    setInviting(true); setMsg('');
    try { await base44.users.inviteUser(inviteEmail, inviteRole); setMsg('Invitation sent!'); setInviteEmail(''); } catch(e) { setMsg('Error: ' + e.message); }
    setInviting(false);
  };

  const changeRole = async (id, role) => { await base44.entities.User.update(id, { role }); load(); };

  return (
    <div>
      <h1 className="text-xl font-bold text-slate-900 mb-6">User Roles</h1>

      <div className="bg-white rounded-xl border border-slate-200 p-5 mb-6">
        <h2 className="font-semibold text-slate-800 mb-4 text-sm">Invite New User</h2>
        <div className="flex gap-3 flex-wrap">
          <input className="flex-1 border border-slate-200 rounded-lg px-3 py-2 text-sm min-w-48" placeholder="Email address" value={inviteEmail} onChange={e => setInviteEmail(e.target.value)} />
          <select className="border border-slate-200 rounded-lg px-3 py-2 text-sm" value={inviteRole} onChange={e => setInviteRole(e.target.value)}>
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
          <button onClick={invite} disabled={inviting} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 disabled:opacity-60"><UserPlus className="w-4 h-4" />{inviting ? 'Sending…' : 'Invite'}</button>
        </div>
        {msg && <p className={`mt-2 text-sm ${msg.startsWith('Error') ? 'text-red-500' : 'text-emerald-600'}`}>{msg}</p>}
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        {loading ? <div className="p-8 text-center"><div className="w-6 h-6 border-4 border-slate-200 border-t-blue-600 rounded-full animate-spin mx-auto" /></div> : users.length === 0 ? <div className="p-8 text-center text-slate-400 text-sm">No users found.</div> : (
          <table className="w-full text-sm">
            <thead><tr className="border-b border-slate-100 bg-slate-50"><th className="text-left px-4 py-3 text-xs font-medium text-slate-500">User</th><th className="text-left px-4 py-3 text-xs font-medium text-slate-500">Email</th><th className="text-left px-4 py-3 text-xs font-medium text-slate-500">Role</th><th className="px-4 py-3 text-xs font-medium text-slate-500 text-right">Change Role</th></tr></thead>
            <tbody className="divide-y divide-slate-100">
              {users.map(u => (
                <tr key={u.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center">
                        {u.role === 'admin' ? <Shield className="w-4 h-4 text-blue-600" /> : <User className="w-4 h-4 text-slate-400" />}
                      </div>
                      <span className="font-medium text-slate-800">{u.full_name || 'Unnamed'}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-slate-500">{u.email}</td>
                  <td className="px-4 py-3"><span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${u.role === 'admin' ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-600'}`}>{u.role}</span></td>
                  <td className="px-4 py-3 text-right">
                    <select className="border border-slate-200 rounded-lg px-2 py-1 text-xs" value={u.role} onChange={e => changeRole(u.id, e.target.value)}>
                      <option value="user">user</option>
                      <option value="admin">admin</option>
                    </select>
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