
import React, { useEffect, useState } from 'react';
import { Transaction } from '../types';
import { Package, ArrowLeft, Printer, UserCheck, ShieldCheck } from 'lucide-react';

interface GatePassViewProps {
  transactionId: string;
  onBack: () => void;
}

const GatePassView: React.FC<GatePassViewProps> = ({ transactionId, onBack }) => {
  const [tx, setTx] = useState<Transaction | null>(null);

  useEffect(() => {
    const transactions: Transaction[] = JSON.parse(localStorage.getItem('nexus_transactions') || '[]');
    const found = transactions.find(t => t.id === transactionId);
    setTx(found || null);
  }, [transactionId]);

  if (!tx) return null;

  return (
    <div className="min-h-screen bg-slate-100 md:py-10">
      <div className="max-w-4xl mx-auto px-4 mb-6 flex items-center justify-between no-print">
        <button onClick={onBack} className="flex items-center space-x-2 text-slate-600 font-bold uppercase text-xs tracking-widest"><ArrowLeft size={16} /> Back</button>
        <button onClick={() => window.print()} className="bg-slate-900 text-white px-6 py-2 rounded-lg font-bold text-sm shadow-lg flex items-center space-x-2"><Printer size={18} /> <span>Print Document</span></button>
      </div>

      <div className="max-w-4xl mx-auto bg-white shadow-2xl p-10 border border-slate-200 print:shadow-none print:border-none">
        <div className="border-b-4 border-slate-900 pb-8 flex justify-between items-center">
          <div className="flex items-center space-x-3">
             <div className="w-12 h-12 bg-slate-900 rounded flex items-center justify-center text-white"><Package size={28} /></div>
             <div>
                <h1 className="text-3xl font-black text-slate-900">FIATO ERP</h1>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[.3em]">Gate Management Systems</p>
             </div>
          </div>
          <div className="text-right">
             <h2 className="text-xl font-black text-slate-800 uppercase tracking-tighter">Official Gate Pass</h2>
             <p className="font-mono text-sm bg-slate-100 px-3 py-1 mt-1 rounded border border-slate-200">#GP-{tx.id.substring(0,8).toUpperCase()}</p>
          </div>
        </div>

        <div className="py-10 space-y-10">
           <div className="grid grid-cols-2 gap-10">
              <div className="p-4 bg-slate-50 rounded-xl">
                 <h3 className="text-[10px] font-black text-slate-400 uppercase mb-4 flex items-center"><UserCheck size={14} className="mr-2" /> Recipient Details</h3>
                 <p className="text-lg font-black text-slate-900 uppercase">{tx.issuedTo}</p>
                 <p className="text-xs text-slate-500 font-bold mt-1 uppercase">{tx.issuedToDesignation || 'Authorized Staff'}</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-xl">
                 <h3 className="text-[10px] font-black text-slate-400 uppercase mb-4 flex items-center"><ShieldCheck size={14} className="mr-2" /> Authorized By</h3>
                 <p className="text-lg font-black text-slate-900 uppercase">{tx.issuedBy}</p>
                 <p className="text-xs text-slate-500 font-bold mt-1 uppercase">ID: {tx.issuedByStaffId}</p>
              </div>
           </div>

           <div className="border border-slate-100 rounded-2xl overflow-hidden">
              <table className="w-full text-left">
                 <thead className="bg-slate-900 text-white text-[10px] uppercase font-bold tracking-widest">
                    <tr>
                       <th className="px-6 py-4">Authorized Item Description</th>
                       <th className="px-6 py-4 text-center">Quantity</th>
                       <th className="px-6 py-4 text-right">Unit</th>
                    </tr>
                 </thead>
                 <tbody>
                    <tr>
                       <td className="px-6 py-8">
                          <p className="text-2xl font-black text-slate-900 uppercase">{tx.itemName}</p>
                          <p className="text-xs text-slate-400 font-bold mt-1 uppercase">Location: {tx.location}</p>
                       </td>
                       <td className="px-6 py-8 text-center text-4xl font-black">{tx.quantity}</td>
                       <td className="px-6 py-8 text-right font-bold text-slate-400 uppercase">{tx.unit}</td>
                    </tr>
                 </tbody>
              </table>
           </div>

           <div className="pt-20 grid grid-cols-3 gap-10">
              <div className="text-center border-t border-slate-200 pt-2"><p className="text-[9px] font-black text-slate-400 uppercase">Receiver Sign</p></div>
              <div className="text-center border-t border-slate-200 pt-2"><p className="text-[9px] font-black text-slate-400 uppercase">Issuer Sign</p></div>
              <div className="text-center border-t border-slate-900 pt-2"><p className="text-[9px] font-black text-slate-900 uppercase tracking-widest font-black">Gate Verified</p></div>
           </div>
        </div>

        <div className="mt-10 pt-4 border-t border-slate-50 flex justify-between text-[9px] font-bold text-slate-300 uppercase">
           <span>GP Ref: {tx.id}</span>
           <span>Generated on {tx.date}</span>
        </div>
      </div>
    </div>
  );
};

export default GatePassView;
