
import React, { useState, useEffect } from 'react';
import { User, UserRole, StockItem, Transaction } from './types';
import { teamData } from './lib/sync';
import Login from './pages/Login';
import DashboardLayout from './components/DashboardLayout';
import StockDashboard from './pages/StockDashboard';
import ReceiveItems from './pages/ReceiveItems';
import IssueItems from './pages/IssueItems';
import AdminPanel from './pages/AdminPanel';
import TransactionsPage from './pages/TransactionsPage';
import GatePassView from './pages/GatePassView';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [currentPage, setCurrentPage] = useState<string>('dashboard');
  const [selectedGatePassId, setSelectedGatePassId] = useState<string | null>(null);
  const [syncStatus, setSyncStatus] = useState<'connected' | 'syncing'>('syncing');

  const [sharedUsers, setSharedUsers] = useState<User[]>([]);
  const [sharedStock, setSharedStock] = useState<StockItem[]>([]);
  const [sharedTransactions, setSharedTransactions] = useState<Transaction[]>([]);

  useEffect(() => {
    // Real-time synchronization listeners using Gun.js
    teamData.get('users').map().on((data: any, id: string) => {
      if (!data) return;
      setSharedUsers(prev => {
        const filtered = prev.filter(u => u.id !== id);
        return [...filtered, { ...data, id }].sort((a, b) => a.name.localeCompare(b.name));
      });
    });

    teamData.get('stock').map().on((data: any, id: string) => {
      if (!data) return;
      setSharedStock(prev => {
        const filtered = prev.filter(s => s.id !== id);
        return [...filtered, { ...data, id }].sort((a, b) => a.itemName.localeCompare(b.itemName));
      });
    });

    teamData.get('transactions').map().on((data: any, id: string) => {
      if (!data) return;
      setSharedTransactions(prev => {
        const filtered = prev.filter(t => t.id !== id);
        return [...filtered, { ...data, id }].sort((a, b) => b.timestamp - a.timestamp);
      });
    });

    // Initial admin check and creation if database is empty
    teamData.get('users').once((data: any) => {
      if (!data || Object.keys(data).length <= 1) { 
        const adminId = 'admin-1';
        teamData.get('users').get(adminId).put({
          id: adminId, 
          userId: 'admin', 
          password: 'password123', 
          role: UserRole.ADMIN, 
          name: 'Main Admin',
          email: 'admin@fiato-erp.com'
        });
      }
    });

    const savedUser = localStorage.getItem('fiato_auth_session');
    if (savedUser) setUser(JSON.parse(savedUser));
    
    setSyncStatus('connected');
  }, []);

  const handleLogin = (authenticatedUser: User) => {
    setUser(authenticatedUser);
    localStorage.setItem('fiato_auth_session', JSON.stringify(authenticatedUser));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('fiato_auth_session');
    setCurrentPage('dashboard');
  };

  if (!user) return <Login onLogin={handleLogin} />;

  const renderContent = () => {
    if (currentPage === 'gate-pass' && selectedGatePassId) {
      return <GatePassView transactionId={selectedGatePassId} onBack={() => setCurrentPage('transactions')} />;
    }
    switch (currentPage) {
      case 'dashboard': return <StockDashboard stock={sharedStock} />;
      case 'receive': return <ReceiveItems />;
      case 'issue': return <IssueItems stock={sharedStock} onIssueSuccess={(id) => { setSelectedGatePassId(id); setCurrentPage('gate-pass'); }} />;
      case 'transactions': return <TransactionsPage transactions={sharedTransactions} onViewGatePass={(id) => { setSelectedGatePassId(id); setCurrentPage('gate-pass'); }} />;
      case 'admin': return user.role === UserRole.ADMIN ? <AdminPanel users={sharedUsers} /> : <StockDashboard stock={sharedStock} />;
      default: return <StockDashboard stock={sharedStock} />;
    }
  };

  return (
    <DashboardLayout 
      user={user} 
      onLogout={handleLogout} 
      currentPage={currentPage} 
      onNavigate={setCurrentPage}
      syncStatus={syncStatus}
    >
      {renderContent()}
    </DashboardLayout>
  );
};

export default App;
