
import React, { useState } from 'react';
import { Transaction } from '../types';
import { teamData } from '../lib/sync';
import { PlusCircle, Save, CheckCircle2, ClipboardList, Palette, Hash } from 'lucide-react';

const ReceiveItems: React.FC = () => {
  const [formData, setFormData] = useState({
    itemName: '',
    slNo: '',
    challanNo: '',
    color: '',
    supplierName: '',
    date: new Date().toISOString().split('T')[0],
    quantity: 1,
    unit: 'Units',
    location: '',
    receivedBy: '',
    receivedByDesignation: '',
    receivedByStaffId: ''
  });
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const txId = crypto.randomUUID();
    const newTransaction: Transaction = {
      id: txId,
      type: 'RECEIVE',
      timestamp: Date.now(),
      ...formData
    };
    
    // Save to global sync
    teamData.get('transactions').get(txId).put(newTransaction);

    // Update Stock with composite key (Name-Color-Location)
    const colorTag = formData.color ? formData.color.toLowerCase().trim() : 'nocolor';
    const stockId = `${formData.itemName.toLowerCase().trim()}_${colorTag}_${formData.location.toLowerCase().trim()}`.replace(/\s+/g, '_');
    
    teamData.get('stock').get(stockId).once((existing: any) => {
      if (existing) {
        teamData.get('stock').get(stockId).put({
          currentQty: (existing.currentQty || 0) + formData.quantity,
          unit: formData.unit
        });
      } else {
        teamData.get('stock').get(stockId).put({
          id: stockId,
          itemName: formData.itemName,
          color: formData.color,
          location: formData.location,
          currentQty: formData.quantity,
          unit: formData.unit
        });
      }
    });

    setShowSuccess(true);
    setFormData({
      itemName: '',
      slNo: '',
      challanNo: '',
      color: '',
      supplierName: '',
      date: new Date().toISOString().split('T')[0],
      quantity: 1,
      unit: 'Units',
      location: '',
      receivedBy: '',
      receivedByDesignation: '',
      receivedByStaffId: ''
    });
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'quantity' ? parseInt(value) || 0 : value
    }));
  };

  return (
    <div className="max-w-4xl mx-auto animate-fade-in pb-10">
      <div className="mb-6 flex items-center space-x-3">
        <PlusCircle className="text-indigo-600" size={28} />
        <h2 className="text-2xl font-bold text-slate-800">Inventory Entry (Receive)</h2>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        {showSuccess && (
          <div className="bg-green-50 border-b border-green-100 p-4 flex items-center text-green-700">
            <CheckCircle2 size={20} className="mr-2" />
            <span className="font-medium text-sm">Stock recorded and synced with team!</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-8">
          <div>
            <h3 className="text-[10px] font-black uppercase tracking-widest text-indigo-500 mb-4 flex items-center">
               <ClipboardList size={14} className="mr-2" /> Physical Specifications
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Item Nomenclature</label>
                <input
                  name="itemName"
                  required
                  className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                  placeholder="e.g. Server Rack Mount"
                  value={formData.itemName}
                  onChange={handleChange}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5 flex items-center">
                    <Palette size={14} className="mr-1.5 text-slate-400" /> Color
                  </label>
                  <input
                    name="color"
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                    placeholder="Black, Grey..."
                    value={formData.color}
                    onChange={handleChange}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-indigo-700 mb-1.5 flex items-center">
                    <Hash size={14} className="mr-1.5" /> Challan No.
                  </label>
                  <input
                    name="challanNo"
                    className="w-full px-4 py-2 bg-indigo-50/30 border border-indigo-100 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none font-bold"
                    placeholder="DC-1001"
                    value={formData.challanNo}
                    onChange={handleChange}
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Serial Number</label>
                <input
                  name="slNo"
                  className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none font-mono"
                  placeholder="SNX-98210"
                  value={formData.slNo}
                  onChange={handleChange}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Received Qty</label>
                  <input
                    type="number"
                    name="quantity"
                    min="1"
                    required
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                    value={formData.quantity}
                    onChange={handleChange}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Unit</label>
                  <select
                    name="unit"
                    required
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                    value={formData.unit}
                    onChange={handleChange}
                  >
                    <option value="Units">Units (pcs)</option>
                    <option value="Boxes">Boxes</option>
                    <option value="Kgs">Kgs</option>
                    <option value="Meters">Meters</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-100">
            <h3 className="text-[10px] font-black uppercase tracking-widest text-indigo-500 mb-4 flex items-center">
               <Save size={14} className="mr-2" /> Logistics Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Supplier / Source</label>
                <input
                  name="supplierName"
                  required
                  className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                  value={formData.supplierName}
                  onChange={handleChange}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Storage Location</label>
                <input
                  name="location"
                  required
                  className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                  value={formData.location}
                  onChange={handleChange}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Receiving Personnel</label>
                <input
                  name="receivedBy"
                  required
                  className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                  value={formData.receivedBy}
                  onChange={handleChange}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Staff ID</label>
                  <input
                    name="receivedByStaffId"
                    required
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                    value={formData.receivedByStaffId}
                    onChange={handleChange}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Date</label>
                  <input
                    type="date"
                    name="date"
                    required
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg"
                    value={formData.date}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 flex justify-end">
            <button
              type="submit"
              className="px-10 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-lg transition-all active:scale-95"
            >
              <span>Commit Receipt</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ReceiveItems;
