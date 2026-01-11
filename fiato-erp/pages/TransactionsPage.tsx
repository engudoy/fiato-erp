
import React, { useState } from 'react';
import { Transaction } from '../types';
import { 
  ArrowUpRight, 
  ArrowDownRight, 
  FileText, 
  Search,
  Palette,
  Hash,
  Calendar
} from 'lucide-react';

interface TransactionsPageProps {
  transactions: Transaction[];
  onViewGatePass: (id: string) => void;
}

const TransactionsPage: React.FC<TransactionsPageProps> = ({ transactions, onViewGatePass }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<'ALL' | 'RECEIVE' | 'ISSUE'>('ALL');

  const filtered = transactions.filter(t => {
    const matchesSearch = 
      t.itemName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (t.challanNo && t.challanNo.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (t.issuedTo && t.issuedTo.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesFilter = filterType === 'ALL' || t.type === filterType;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <h2 className="text-2xl font-bold text-slate-800">Operational Log</h2>
        
        <div className="flex flex-wrap items-center gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input
              type="text"
              placeholder="Search history..."
              className="pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm outline-none"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex border border-slate-200 rounded-lg overflow-hidden bg-white h-10">
            <button onClick={() => setFilterType('ALL')} className={`px-4 text-xs font-bold ${filterType === 'ALL' ? 'bg-slate-900 text-white' : 'text-slate-600'}`}>ALL</button>
            <button onClick={() => setFilterType('RECEIVE')} className={`px-4 text-xs font-bold ${filterType === 'RECEIVE' ? 'bg-indigo-600 text-white' : 'text-slate-600'}`}>IN</button>
            <button onClick={() => setFilterType('ISSUE')} className={`px-4 text-xs font-bold ${filterType === 'ISSUE' ? 'bg-rose-600 text-white' : 'text-slate-600'}`}>OUT</button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-[10px] font-black uppercase tracking-widest">
                <th className="px-6 py-4">Action</th>
                <th className="px-6 py-4">Item & Variant</th>
                <th className="px-6 py-4">Reference</th>
                <th className="px-6 py-4">Qty</th>
                <th className="px-6 py-4">Personnel</th>
                <th className="px-6 py-4 text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((t) => (
                <tr key={t.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <div className={`p-1.5 rounded ${t.type === 'RECEIVE' ? 'bg-indigo-50 text-indigo-600' : 'bg-rose-50 text-rose-600'}`}>
                        {t.type === 'RECEIVE' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                      </div>
                      <span className="font-bold text-xs uppercase">{t.type}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-bold text-slate-900 text-xs uppercase">{t.itemName}</p>
                    {t.color && (
                      <p className="text-[10px] text-indigo-500 font-bold flex items-center mt-0.5 uppercase">
                        <Palette size={10} className="mr-1" /> {t.color}
                      </p>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    {t.challanNo ? (
                      <p className="text-[10px] text-slate-700 font-mono flex items-center">
                        <Hash size={10} className="mr-1" /> {t.challanNo}
                      </p>
                    ) : <span className="text-[10px] text-slate-300">N/A</span>}
                    <p className="text-[10px] text-slate-400 flex items-center mt-1"><Calendar size={10} className="mr-1" /> {t.date}</p>
                  </td>
                  <td className="px-6 py-4 font-black text-slate-800 text-sm">
                    {t.type === 'RECEIVE' ? '+' : '-'}{t.quantity} <span className="text-[9px] font-bold text-slate-400 uppercase">{t.unit}</span>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-[10px] font-bold text-slate-800 uppercase">{t.type === 'ISSUE' ? t.issuedTo : t.receivedBy}</p>
                    <p className="text-[9px] text-slate-400 uppercase">{t.location}</p>
                  </td>
                  <td className="px-6 py-4 text-right">
                    {t.type === 'ISSUE' && (
                      <button onClick={() => onViewGatePass(t.id)} className="px-2 py-1 bg-slate-100 text-[10px] font-black text-indigo-600 rounded hover:bg-indigo-600 hover:text-white transition-all uppercase">Gate Pass</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default TransactionsPage;
