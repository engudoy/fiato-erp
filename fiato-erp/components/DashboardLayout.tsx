
import React, { useState } from 'react';
import { User, UserRole } from '../types';
import { 
  LayoutDashboard, 
  PlusCircle, 
  MinusCircle, 
  History, 
  Users, 
  LogOut, 
  Menu, 
  X,
  Package,
  Wifi,
  CloudSync
} from 'lucide-react';

interface SidebarItemProps {
  icon: React.ReactNode;
  label: string;
  active: boolean;
  onClick: () => void;
}

const SidebarItem: React.FC<SidebarItemProps> = ({ icon, label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
      active 
        ? 'bg-indigo-600 text-white shadow-md' 
        : 'text-slate-400 hover:bg-slate-800 hover:text-white'
    }`}
  >
    {icon}
    <span className="font-medium">{label}</span>
  </button>
);

interface DashboardLayoutProps {
  user: User;
  onLogout: () => void;
  currentPage: string;
  onNavigate: (page: string) => void;
  children: React.ReactNode;
  syncStatus?: 'connected' | 'syncing';
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ 
  user, 
  onLogout, 
  currentPage, 
  onNavigate, 
  children,
  syncStatus = 'connected'
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} />, roles: [UserRole.ADMIN, UserRole.USER] },
    { id: 'receive', label: 'Receive Items', icon: <PlusCircle size={20} />, roles: [UserRole.ADMIN, UserRole.USER] },
    { id: 'issue', label: 'Issue Items', icon: <MinusCircle size={20} />, roles: [UserRole.ADMIN, UserRole.USER] },
    { id: 'transactions', label: 'Transactions', icon: <History size={20} />, roles: [UserRole.ADMIN, UserRole.USER] },
    { id: 'admin', label: 'User Management', icon: <Users size={20} />, roles: [UserRole.ADMIN] },
  ];

  return (
    <div className="min-h-screen flex bg-slate-50">
      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex flex-col w-64 bg-slate-900 text-white p-4 fixed h-full">
        <div className="flex items-center space-x-2 px-2 mb-8">
          <div className="w-8 h-8 bg-indigo-500 rounded flex items-center justify-center">
            <Package size={20} className="text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight">FIATO ERP</span>
        </div>

        <nav className="flex-1 space-y-1">
          {menuItems.map(item => (
            item.roles.includes(user.role) && (
              <SidebarItem
                key={item.id}
                label={item.label}
                icon={item.icon}
                active={currentPage === item.id}
                onClick={() => onNavigate(item.id)}
              />
            )
          ))}
        </nav>

        <div className="pt-4 border-t border-slate-800">
          {/* Sync Indicator */}
          <div className="px-4 py-3 mb-4 rounded-lg bg-slate-800/50 flex items-center justify-between">
            <span className="text-[10px] uppercase font-bold text-slate-500">Team Sync</span>
            <div className="flex items-center space-x-1.5">
              <span className={`w-2 h-2 rounded-full ${syncStatus === 'connected' ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]' : 'bg-amber-500 animate-pulse'}`}></span>
              <span className="text-[10px] font-bold text-slate-300">{syncStatus === 'connected' ? 'LIVE' : 'SYNCING'}</span>
            </div>
          </div>

          <div className="px-4 py-2 mb-4">
            <p className="text-xs text-slate-500 uppercase font-semibold">Current User</p>
            <p className="text-sm font-medium text-white">{user.name}</p>
            <p className="text-xs text-indigo-400">{user.role}</p>
          </div>
          <button
            onClick={onLogout}
            className="w-full flex items-center space-x-3 px-4 py-3 text-slate-400 hover:text-red-400 transition-colors"
          >
            <LogOut size={20} />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 transition-all duration-300">
        {/* Top Header */}
        <header className="sticky top-0 z-10 bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between">
          <button 
            className="md:hidden p-2 text-slate-600"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          
          <div className="hidden md:flex items-center space-x-4 ml-auto">
            <div className="flex items-center space-x-2 px-3 py-1.5 rounded-full bg-slate-50 border border-slate-100 text-[11px] font-bold text-slate-500">
               <Wifi size={12} className={syncStatus === 'connected' ? 'text-green-500' : 'text-slate-300'} />
               <span>Team Cloud Connected</span>
            </div>
            <div className="h-6 w-px bg-slate-200 mx-2"></div>
            <div className="text-right">
              <p className="text-sm font-semibold">{user.name}</p>
              <p className="text-xs text-slate-500">{user.userId} • {user.role}</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold border-2 border-white shadow-sm">
              {user.name.charAt(0)}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-4 md:p-8 max-w-7xl mx-auto">
          {children}
        </div>
      </main>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div className="fixed inset-0 bg-black/50" onClick={() => setIsMobileMenuOpen(false)}></div>
          <div className="relative w-64 bg-slate-900 h-full p-4 flex flex-col animate-slide-right">
            <div className="flex items-center space-x-2 px-2 mb-8">
              <Package size={24} className="text-indigo-500" />
              <span className="text-xl font-bold text-white">FIATO ERP</span>
            </div>
            <nav className="flex-1 space-y-1">
              {menuItems.map(item => (
                item.roles.includes(user.role) && (
                  <SidebarItem
                    key={item.id}
                    label={item.label}
                    icon={item.icon}
                    active={currentPage === item.id}
                    onClick={() => {
                      onNavigate(item.id);
                      setIsMobileMenuOpen(false);
                    }}
                  />
                )
              ))}
            </nav>
            <div className="pt-4 border-t border-slate-800">
               <div className="flex items-center space-x-2 mb-4 px-4 py-2 bg-slate-800 rounded text-xs text-slate-400">
                  <span className={`w-2 h-2 rounded-full ${syncStatus === 'connected' ? 'bg-green-500' : 'bg-amber-500'}`}></span>
                  <span>{syncStatus === 'connected' ? 'Team Sync Active' : 'Syncing Data...'}</span>
               </div>
              <button
                onClick={onLogout}
                className="w-full flex items-center space-x-3 px-4 py-3 text-slate-400"
              >
                <LogOut size={20} />
                <span className="font-medium">Logout</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardLayout;
