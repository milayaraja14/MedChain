import React, { useState } from 'react';
import { 
  Package, Users, Store as StoreIcon, AlertTriangle, 
  TrendingUp, Plus, Search, MoreHorizontal, Calendar, 
  Truck, ArrowRight, UserPlus
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../../lib/utils';

const MOCK_INVENTORY = [
  { id: '1', name: 'Paracetamol 500mg', stock: 150, threshold: 50, expiry: '2026-10-12', batch: 'BT-992' },
  { id: '2', name: 'Amoxicillin 250mg', stock: 12, threshold: 30, expiry: '2026-06-05', batch: 'BT-101' },
  { id: '3', name: 'Metformin 500mg', stock: 200, threshold: 40, expiry: '2027-02-20', batch: 'BT-445' },
];

export default function StoreAdmin() {
  const [activeTab, setActiveTab] = useState<'inventory' | 'staff' | 'sales'>('inventory');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold">Store Management</h1>
          <p className="text-gray-500">Apollo Pharmacy - HSR Layout Br. (ID: ST-561)</p>
        </div>
        <div className="flex gap-2">
           <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm font-semibold hover:bg-gray-50 transition-all">
             <StoreIcon className="w-4 h-4" />
             Store Settings
           </button>
           <button className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-xl text-sm font-semibold hover:bg-primary-700 shadow-lg shadow-primary-200">
             <Plus className="w-4 h-4" />
             Add New Item
           </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200">
        {[
          { id: 'inventory', label: 'Inventory & Stock', icon: Package },
          { id: 'sales', label: 'Store Sales', icon: TrendingUp },
          { id: 'staff', label: 'Staff Management', icon: Users },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={cn(
              "flex items-center gap-2 px-6 py-3 text-sm font-bold border-b-2 transition-all",
              activeTab === tab.id 
                ? "border-primary-600 text-primary-600" 
                : "border-transparent text-gray-400 hover:text-gray-600 hover:border-gray-300"
            )}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'inventory' && (
        <div className="space-y-6">
          {/* Alerts */}
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-red-50 border border-red-100 p-4 rounded-2xl flex gap-4 items-start">
               <div className="p-2 bg-red-100 text-red-600 rounded-xl"><AlertTriangle className="w-5 h-5" /></div>
               <div>
                 <p className="text-sm font-bold text-red-900">Low Stock Alert</p>
                 <p className="text-xs text-red-700">3 medicines are below the safety threshold. Re-order recommended.</p>
               </div>
            </div>
            <div className="bg-orange-50 border border-orange-100 p-4 rounded-2xl flex gap-4 items-start">
               <div className="p-2 bg-orange-100 text-orange-600 rounded-xl"><Calendar className="w-5 h-5" /></div>
               <div>
                 <p className="text-sm font-bold text-orange-900">Expiry Warning</p>
                 <p className="text-xs text-orange-700">Batch BT-101 (Amoxicillin) expires in 34 days.</p>
               </div>
            </div>
          </div>

          {/* Inventory Table */}
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-gray-50 flex items-center justify-between">
              <div className="relative max-w-xs w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input type="text" placeholder="Search inventory..." className="w-full pl-10 pr-4 py-2 bg-gray-50 border-none rounded-xl text-sm outline-none" />
              </div>
              <button className="p-2 text-gray-400 hover:text-gray-600"><MoreHorizontal className="w-5 h-5" /></button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-gray-50/50 text-[10px] uppercase tracking-widest text-gray-400 font-bold">
                  <tr>
                    <th className="px-6 py-4">Medicine / Batch</th>
                    <th className="px-6 py-4">Current Stock</th>
                    <th className="px-6 py-4">Expiry Date</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {MOCK_INVENTORY.map((item) => (
                    <tr key={item.id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-6 py-4">
                        <p className="text-sm font-bold text-gray-900">{item.name}</p>
                        <p className="text-[10px] text-gray-400 font-mono">{item.batch}</p>
                      </td>
                      <td className="px-6 py-4 text-sm font-medium">
                        {item.stock} Units
                        <p className="text-[10px] text-gray-400">Min Threshold: {item.threshold}</p>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">{item.expiry}</td>
                      <td className="px-6 py-4">
                        <span className={cn(
                          "px-2 py-1 rounded-full text-[10px] font-bold uppercase",
                          item.stock < item.threshold ? "bg-red-50 text-red-600" : "bg-green-50 text-green-600"
                        )}>
                          {item.stock < item.threshold ? 'Low Stock' : 'Optimal'}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <button className="text-primary-600 hover:text-primary-700 text-xs font-bold uppercase tracking-wider">Restock</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'staff' && (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
           <button className="border-2 border-dashed border-gray-200 rounded-3xl p-8 flex flex-col items-center justify-center text-gray-400 hover:border-primary-300 hover:text-primary-600 transition-all gap-2 group">
              <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center group-hover:bg-primary-50 transition-colors">
                <UserPlus className="w-6 h-6" />
              </div>
              <p className="font-bold text-sm">Add Staff Member</p>
              <p className="text-xs">Pharmacist or Delivery Partner</p>
           </button>
           {[
             { name: 'Dr. Anita Desai', role: 'Chief Pharmacist', status: 'On Duty' },
             { name: 'Karan Mehra', role: 'Pharmacist', status: 'On Duty' },
             { name: 'Sanjay Singh', role: 'Delivery Lead', status: 'Offline' }
           ].map((staff, i) => (
             <div key={i} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-primary-100 text-primary-600 rounded-2xl flex items-center justify-center font-bold">
                    {staff.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">{staff.name}</h4>
                    <p className="text-xs text-gray-500">{staff.role}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                  <span className={cn(
                    "text-[10px] font-bold px-2 py-0.5 rounded-full uppercase",
                    staff.status === 'On Duty' ? "bg-green-50 text-green-700" : "bg-gray-100 text-gray-400"
                  )}>
                    {staff.status}
                  </span>
                  <button className="text-xs font-bold text-gray-400 hover:text-gray-900">Manage</button>
                </div>
             </div>
           ))}
        </div>
      )}

      {activeTab === 'sales' && (
        <div className="bg-white p-8 rounded-[40px] border border-gray-100 flex flex-col items-center justify-center text-center space-y-4">
           <div className="p-6 bg-primary-50 rounded-full text-primary-600">
             <TrendingUp className="w-12 h-12" />
           </div>
           <h3 className="text-2xl font-display font-bold">Sales & Revenue Reports</h3>
           <p className="text-gray-500 max-w-sm">Access deep dives into daily store earnings, digital payouts, and inventory turnover ratios.</p>
           <button className="flex items-center gap-2 px-8 py-3 bg-primary-900 text-white rounded-2xl font-bold hover:bg-black transition-all">
             Generate PDF Report
             <ArrowRight className="w-4 h-4" />
           </button>
        </div>
      )}
    </div>
  );
}
