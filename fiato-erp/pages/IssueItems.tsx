
import React, { useState } from 'react';
import { Transaction, StockItem } from '../types';
import { teamData } from '../lib/sync';
import { MinusCircle, Send, AlertTriangle, Package, UserCheck, ShieldCheck } from 'lucide-react';

interface IssueItemsProps {
  stock: StockItem[];
  onIssueSuccess: (id: string) => void;
}

const IssueItems: React.FC<IssueItemsProps> = ({ stock, onIssueSuccess }) => {
  const [formData, setFormData] = useState({
    itemName: '',
    slNo: '',
    supplierName: '',
    date: new Date().toISOString().split('T')[0],
    quantity: 1,
    unit: 'Units',
    location: '',
    issuedTo: '',
    issuedToDesignation: '',
    issuedToContact: '',
    purpose: '',
    issuedBy: '',
    issuedByDesignation: '',
    issuedByStaffId: '',
    issuedByContact: ''
  });
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const selectedStock = stock.find(
      s => s.itemName.toLowerCase().trim() === formData.itemName.toLowerCase().trim() && 
           s.location.toLowerCase().trim() === formData.location.toLowerCase().trim()
    );

    if (!selectedStock) {
      setError(`Item is not in stock at "${formData.location}".`);
      return;
    }

    if (selectedStock.currentQty < formData.quantity) {
      setError(`Insufficient balance. Current: ${selectedStock.currentQty}`);
      return;
    }

    const txId = crypto.randomUUID();
    const newTransaction: Transaction = {
      id: txId,
      type: 'ISSUE',
      timestamp: Date.now(),
      ...formData
    };
    
    teamData.get('transactions').get(txId).put(newTransaction);
    teamData.get('stock').get(selectedStock.id).put({
      currentQty: selectedStock.currentQty - formData.quantity
    });

    onIssueSuccess(txId);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'quantity' ? parseInt(value) || 0 : value
    }));
  };

  return (
    <div className="max-w-6xl mx-auto pb-20 animate-fade-in">
      <div className="mb-6 flex items-center space-x-3">
        <MinusCircle className="text-rose-600" size={28} />
        <h2 className="text-2xl font-bold text-slate-800">New Dispatch (Gate Pass)</h2>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        {error && (
          <div className="bg-red-50 border-b border-red-100 p-4 flex items-center text-red-700">
            <AlertTriangle size={20} className="mr-2" />
            <span className="font-medium text-sm">{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* 1. Item Details */}
            <div className="space-y-4">
              <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4 pb-2 border-b border-slate-100">
                1. Inventory Info
              </h3>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Item Search</label>
                <input
                  name="itemName"
                  list="item-list"
                  required
                  className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
                  value={formData.itemName}
                  onChange={(e) => setFormData({...formData, itemName: e.target.value})}
                />
                <datalist id="item-list">
                  {stock.map(s => <option key={s.id} value={s.itemName}>{s.location} - Bal: {s.currentQty}</option>)}
                </datalist>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Dispatch Qty</label>
                  <input
                    type="number"
                    name="quantity"
                    min="1"
                    required
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg"
                    value={formData.quantity}
                    onChange={handleChange}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Unit</label>
                  <input
                    name="unit"
                    className="w-full px-4 py-2 bg-slate-100 border border-slate-200 rounded-lg text-slate-400"
                    value={formData.unit}
                    onChange={handleChange}
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Pick Location</label>
                <input
                   name="location"
                   required
                   className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg"
                   value={formData.location}
                   onChange={handleChange}
                />
              </div>
            </div>

            {/* 2. Issued To */}
            <div className="space-y-4">
              <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4 pb-2 border-b border-slate-100">
                2. Recipient
              </h3>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Receiver Name</label>
                <input name="issuedTo" required className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg" value={formData.issuedTo} onChange={handleChange} />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Purpose</label>
                <textarea name="purpose" required rows={3} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg resize-none" value={formData.purpose} onChange={handleChange} />
              </div>
            </div>

            {/* 3. Authorization */}
            <div className="space-y-4">
              <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4 pb-2 border-b border-slate-100">
                3. Validation
              </h3>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Issued By</label>
                <input name="issuedBy" required className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg" value={formData.issuedBy} onChange={handleChange} />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Staff ID</label>
                <input name="issuedByStaffId" required className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg font-mono" value={formData.issuedByStaffId} onChange={handleChange} />
              </div>
            </div>
          </div>

          <div className="pt-8 flex justify-end">
            <button type="submit" className="px-10 py-3 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl shadow-lg transition-all active:scale-95 flex items-center space-x-2">
              <Send size={18} />
              <span>Confirm & Print Gate Pass</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default IssueItems;
