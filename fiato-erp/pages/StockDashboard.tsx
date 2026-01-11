
import React, { useMemo, useState } from 'react';
import { StockItem } from '../types';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';
import { Package, MapPin, Database, AlertTriangle, TrendingUp, Search, Printer, Palette } from 'lucide-react';

interface StockDashboardProps {
  stock: StockItem[];
}

const StockDashboard: React.FC<StockDashboardProps> = ({ stock }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const stats = useMemo(() => {
    const locations = new Set(stock.map(i => i.location));
    return {
      totalItems: stock.length,
      totalStockValue: stock.reduce((acc, curr) => acc + curr.currentQty, 0),
      lowStockCount: stock.filter(i => i.currentQty < 5).length,
      activeLocations: locations.size
    };
  }, [stock]);

  const filteredStock = useMemo(() => {
    return stock.filter(item => 
      item.itemName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.color && item.color.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  }, [stock, searchQuery]);

  const COLORS = ['#4f46e5', '#8b5cf6', '#ec4899', '#f43f5e', '#f97316', '#eab308', '#22c55e', '#06b6d4'];

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6 animate-fade-in pb-10">
      <div className="flex items-center justify-between no-print">
        <h2 className="text-2xl font-bold text-slate-800">Inventory Overview</h2>
        <div className="text-sm text-slate-500">Live Status: <span className="text-green-500 font-bold">CONNECTED</span></div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 no-print">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center space-x-4">
          <div className="p-3 bg-indigo-50 rounded-lg text-indigo-600">
            <Package size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Unique SKUs</p>
            <p className="text-2xl font-bold text-slate-900">{stats.totalItems}</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center space-x-4">
          <div className="p-3 bg-green-50 rounded-lg text-green-600">
            <TrendingUp size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Total Units</p>
            <p className="text-2xl font-bold text-slate-900">{stats.totalStockValue}</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center space-x-4">
          <div className="p-3 bg-red-50 rounded-lg text-red-600">
            <AlertTriangle size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Low Stock</p>
            <p className="text-2xl font-bold text-slate-900">{stats.lowStockCount}</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center space-x-4">
          <div className="p-3 bg-blue-50 rounded-lg text-blue-600">
            <MapPin size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Locations</p>
            <p className="text-2xl font-bold text-slate-900">{stats.activeLocations}</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden print:border-none print:shadow-none">
        <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h3 className="text-lg font-bold text-slate-800">Master Inventory Ledger</h3>
          
          <div className="flex items-center space-x-3 no-print">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input 
                type="text"
                placeholder="Search Item, Color or Location..."
                className="pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none w-full sm:w-80"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button 
              onClick={handlePrint}
              className="flex items-center space-x-2 bg-slate-900 text-white px-4 py-2 rounded-lg hover:bg-slate-800 transition-colors text-sm font-bold active:scale-95 shadow-sm"
            >
              <Printer size={16} />
              <span>Print Ledger</span>
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-[10px] font-black uppercase tracking-widest border-b border-slate-100">
                <th className="px-6 py-4">Item Description</th>
                <th className="px-6 py-4">Variant (Color)</th>
                <th className="px-6 py-4">Storage Location</th>
                <th className="px-6 py-4">Balance</th>
                <th className="px-6 py-4">Unit</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredStock.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-slate-400 italic">
                    {searchQuery ? `No matches found for "${searchQuery}"` : "Warehouse is empty."}
                  </td>
                </tr>
              ) : (
                filteredStock.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 font-bold text-slate-900 uppercase text-sm">{item.itemName}</td>
                    <td className="px-6 py-4">
                       {item.color ? (
                         <div className="flex items-center space-x-2">
                           <Palette size={12} className="text-indigo-400" />
                           <span className="text-xs font-semibold text-slate-600 uppercase">{item.color}</span>
                         </div>
                       ) : <span className="text-slate-300">Standard</span>}
                    </td>
                    <td className="px-6 py-4 text-slate-600 text-sm flex items-center pt-5">
                      <MapPin size={12} className="mr-1.5 text-slate-400" />
                      {item.location}
                    </td>
                    <td className="px-6 py-4 font-black text-slate-900 text-lg">{item.currentQty}</td>
                    <td className="px-6 py-4 text-slate-500 text-xs font-bold uppercase">{item.unit}</td>
                    <td className="px-6 py-4">
                      {item.currentQty <= 0 ? (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-black bg-red-100 text-red-800 uppercase">Out of Stock</span>
                      ) : item.currentQty < 5 ? (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-black bg-amber-100 text-amber-800 uppercase">Low Stock</span>
                      ) : (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-black bg-green-100 text-green-800 uppercase">Adequate</span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        
        <div className="hidden print:block p-8 border-t border-slate-200 mt-10">
           <div className="flex justify-between items-end text-[10px] text-slate-400 font-bold uppercase tracking-widest">
              <div>
                 <p>Inventory Master Ledger Report</p>
                 <p>Date Generated: {new Date().toLocaleString()}</p>
              </div>
              <div>
                 <p>© FIATO ERP SYSTEMS</p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default StockDashboard;
