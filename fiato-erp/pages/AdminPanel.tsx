
import React, { useState } from 'react';
import { User, UserRole } from '../types';
import { teamData } from '../lib/sync';
import { Shield, UserPlus, Trash2, Mail, X, ShieldAlert } from 'lucide-react';

interface AdminPanelProps {
  users: User[];
}

const AdminPanel: React.FC<AdminPanelProps> = ({ users }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState({
    userId: '',
    email: '',
    password: '',
    name: '',
    role: UserRole.USER
  });

  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault();
    const id = crypto.randomUUID();
    const newUser: User = { id, ...formData };
    teamData.get('users').get(id).put(newUser);
    setIsAdding(false);
    resetForm();
  };

  const handleDelete = (id: string) => {
    const target = users.find(u => u.id === id);
    if (target?.userId === 'admin') {
      alert("Primary administrator cannot be removed.");
      return;
    }
    if (window.confirm(`Revoke access for ${target?.name}?`)) {
      teamData.get('users').get(id).put(null as any);
    }
  };

  const resetForm = () => {
    setFormData({ userId: '', email: '', password: '', name: '', role: UserRole.USER });
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Shield className="text-indigo-600" size={28} />
          <div>
            <h2 className="text-2xl font-bold text-slate-800">Team Control</h2>
            <p className="text-slate-500 text-sm">Manage access and account settings</p>
          </div>
        </div>
        
        {!isAdding && (
          <button
            onClick={() => setIsAdding(true)}
            className="flex items-center space-x-2 bg-slate-900 text-white px-4 py-2 rounded-lg hover:bg-slate-800 transition-colors font-bold text-sm shadow-lg shadow-slate-200"
          >
            <UserPlus size={18} />
            <span>Add Member</span>
          </button>
        )}
      </div>

      {isAdding && (
        <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-6 animate-fade-in shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-indigo-900 flex items-center">
              <UserPlus size={18} className="mr-2" /> Create New Access
            </h3>
            <button onClick={() => {setIsAdding(false); resetForm();}} className="text-slate-400 hover:text-slate-600">
              <X size={20} />
            </button>
          </div>
          
          <form onSubmit={handleAddUser} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <input
                placeholder="Full Name"
                required
                className="px-4 py-2 rounded-lg border border-indigo-200 outline-none focus:ring-2 focus:ring-indigo-500 bg-white text-sm"
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
              />
              <input
                placeholder="User ID (Login)"
                required
                className="px-4 py-2 rounded-lg border border-indigo-200 outline-none focus:ring-2 focus:ring-indigo-500 bg-white text-sm"
                value={formData.userId}
                onChange={e => setFormData({...formData, userId: e.target.value})}
              />
              <input
                type="email"
                placeholder="Email Address"
                className="px-4 py-2 rounded-lg border border-indigo-200 outline-none focus:ring-2 focus:ring-indigo-500 bg-white text-sm"
                value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})}
              />
              <input
                type="password"
                placeholder="Password"
                required
                className="px-4 py-2 rounded-lg border border-indigo-200 outline-none focus:ring-2 focus:ring-indigo-500 bg-white text-sm"
                value={formData.password}
                onChange={e => setFormData({...formData, password: e.target.value})}
              />
            </div>
            <div className="flex justify-between items-center pt-2">
              <div className="flex items-center space-x-2">
                <span className="text-[10px] font-black text-slate-400 uppercase">Access Level:</span>
                <select
                  className="px-3 py-1.5 rounded-lg border border-indigo-200 outline-none focus:ring-2 focus:ring-indigo-500 bg-white text-xs font-bold"
                  value={formData.role}
                  onChange={e => setFormData({...formData, role: e.target.value as UserRole})}
                >
                  <option value={UserRole.USER}>Standard User</option>
                  <option value={UserRole.ADMIN}>Administrator</option>
                </select>
              </div>
              <button type="submit" className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition-all font-bold text-sm">
                Create Account
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50 text-slate-500 text-[10px] font-bold uppercase tracking-widest">
              <th className="px-6 py-4">Team Member</th>
              <th className="px-6 py-4">User ID</th>
              <th className="px-6 py-4">Level</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {users.map(u => (
              <tr key={u.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 font-bold text-xs">
                      {u.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-slate-800 text-sm uppercase">{u.name}</p>
                      <p className="text-[10px] text-slate-400 flex items-center">
                        <Mail size={10} className="mr-1" /> {u.email || 'No email'}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-slate-600 font-mono text-xs">{u.userId}</td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${
                    u.role === UserRole.ADMIN ? 'bg-indigo-100 text-indigo-800' : 'bg-slate-100 text-slate-800'
                  }`}>
                    {u.role}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button 
                    onClick={() => handleDelete(u.id)}
                    className="p-1.5 text-slate-300 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                  >
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="bg-amber-50 border border-amber-100 p-4 rounded-xl flex items-start space-x-3">
        <ShieldAlert className="text-amber-600 mt-0.5" size={20} />
        <div>
          <p className="text-amber-900 font-bold text-sm">Security & Synchronization</p>
          <p className="text-amber-700 text-[10px] mt-0.5 uppercase font-bold tracking-tight">
            Accounts created here are instantly visible to your team. Changes sync automatically across all devices.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
