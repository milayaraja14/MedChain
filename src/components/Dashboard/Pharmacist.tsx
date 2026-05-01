import React, { useState } from 'react';
import { 
  ClipboardCheck, Clock, CheckCircle, XCircle, Eye, 
  FileText, ShieldCheck, AlertCircle, PackageCheck, Send
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../../lib/utils';

const MOCK_QUEUE = [
  { id: 'ORD-5501', customer: 'Amit Sharma', items: 3, age: '12m', status: 'pending', prescription: true },
  { id: 'ORD-5502', customer: 'Priya Verma', items: 1, age: '25m', status: 'pending', prescription: true },
  { id: 'ORD-5503', customer: 'Rahul Iyer', items: 5, age: '45m', status: 'reviewing', prescription: true },
  { id: 'ORD-5504', customer: 'Sunita Rao', items: 2, age: '1h', status: 'pending', prescription: false },
];

export default function PharmacistDashboard() {
  const [selectedOrder, setSelectedOrder] = useState<any>(null);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-display font-bold">Pharmacist Review Queue</h1>
          <p className="text-gray-500">Verify prescriptions and approve medicine dispensations.</p>
        </div>
        <div className="flex gap-4">
           <div className="bg-white px-4 py-2 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-2">
             <div className="w-2 h-2 bg-yellow-500 rounded-full" />
             <span className="text-sm font-bold">12 Pending Reviews</span>
           </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Queue List */}
        <div className="lg:col-span-1 space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4 px-2">Active Queue</h3>
          {MOCK_QUEUE.map((order) => (
            <button 
              key={order.id}
              onClick={() => setSelectedOrder(order)}
              className={cn(
                "w-full text-left bg-white p-4 rounded-2xl border transition-all flex items-center justify-between group",
                selectedOrder?.id === order.id ? "border-primary-600 shadow-lg shadow-primary-50" : "border-gray-100 hover:border-primary-200"
              )}
            >
              <div className="flex gap-3">
                <div className={cn(
                  "w-10 h-10 rounded-xl flex items-center justify-center shrink-0",
                  order.prescription ? "bg-primary-50 text-primary-600" : "bg-gray-100 text-gray-400"
                )}>
                  {order.prescription ? <FileText className="w-5 h-5" /> : <PackageCheck className="w-5 h-5" />}
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 group-hover:text-primary-600 transition-colors">{order.id}</h4>
                  <p className="text-[10px] text-gray-500">{order.customer} • {order.items} items</p>
                </div>
              </div>
              <div className="text-right">
                <span className="text-[10px] font-bold text-gray-400 block">{order.age} ago</span>
                {order.status === 'reviewing' && (
                  <span className="text-[10px] bg-blue-50 text-blue-600 px-2 rounded-full font-bold">Reviewing</span>
                )}
              </div>
            </button>
          ))}
        </div>

        {/* Detailed View */}
        <div className="lg:col-span-2">
           {selectedOrder ? (
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                key={selectedOrder.id}
                className="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden flex flex-col h-full min-h-[600px]"
              >
                <div className="p-6 border-b border-gray-50 flex items-center justify-between">
                   <div className="flex items-center gap-4">
                     <span className="text-2xl font-display font-bold">{selectedOrder.id}</span>
                     <div className="flex gap-2">
                       <span className="bg-primary-50 text-primary-600 px-3 py-1 rounded-full text-xs font-bold ring-1 ring-primary-100">Prescription Required</span>
                       <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-xs font-bold">Priority: High</span>
                     </div>
                   </div>
                   <div className="flex gap-2">
                      <button className="p-2 hover:bg-gray-50 rounded-xl transition-colors text-gray-400"><Eye className="w-5 h-5" /></button>
                      <button className="p-2 hover:bg-gray-50 rounded-xl transition-colors text-gray-400"><Send className="w-5 h-5" /></button>
                   </div>
                </div>

                <div className="flex-1 p-8 grid md:grid-cols-2 gap-8 overflow-y-auto">
                   {/* Prescription Panel */}
                   <div className="space-y-4">
                      <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400">Prescription Scanned</h4>
                      <div className="aspect-[3/4] bg-gray-100 rounded-2xl border-2 border-dashed border-gray-200 flex items-center justify-center text-gray-400 relative group overflow-hidden">
                         <div className="text-center group-hover:scale-110 transition-transform">
                            <FileText className="w-12 h-12 mx-auto mb-2 opacity-50" />
                            <p className="text-sm font-medium">customer_prescription.pdf</p>
                            <p className="text-[10px]">98.2% AI Confidence Match</p>
                         </div>
                         <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-gray-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                            <button className="w-full bg-white text-gray-900 py-2 rounded-xl font-bold text-xs">View Full Screen</button>
                         </div>
                      </div>
                      <div className="bg-primary-50 p-4 rounded-2xl border border-primary-100">
                         <div className="flex gap-3">
                            <ShieldCheck className="w-5 h-5 text-primary-600 shrink-0" />
                            <div>
                               <p className="text-xs font-bold text-primary-900">Registered Doctor Verified</p>
                               <p className="text-[10px] text-primary-700">Dr. Sunita K. (Reg No: MCI/12345)</p>
                            </div>
                         </div>
                      </div>
                   </div>

                   {/* Order Items & Action Panel */}
                   <div className="flex flex-col">
                      <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">Medication List</h4>
                      <div className="space-y-4 flex-1">
                        {[
                          { name: 'Metformin 500mg', instructions: 'Twice daily after food', status: 'matched' },
                          { name: 'Atorvastatin 10mg', instructions: 'Once daily before sleep', status: 'matched' }
                        ].map((m, i) => (
                          <div key={i} className="flex items-center gap-4 p-4 rounded-2xl bg-gray-50 border border-gray-100">
                             <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-primary-600 font-bold border border-gray-100">
                               {i+1}
                             </div>
                             <div>
                               <p className="text-sm font-bold text-gray-900">{m.name}</p>
                               <p className="text-[10px] text-gray-500">{m.instructions}</p>
                             </div>
                             <CheckCircle className="w-5 h-5 text-green-500 ml-auto" />
                          </div>
                        ))}
                      </div>

                      <div className="mt-8 pt-8 border-t border-gray-100 space-y-4">
                        <div className="bg-orange-50 p-4 rounded-xl border border-orange-100 flex gap-3">
                           <AlertCircle className="w-5 h-5 text-orange-600 shrink-0" />
                           <p className="text-[10px] text-orange-800 leading-tight">Patient history alert: Check for concurrent interaction with Warfarin if prescribed.</p>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                           <button className="flex items-center justify-center gap-2 bg-white border border-red-200 text-red-600 py-4 rounded-2xl font-bold hover:bg-red-50 transition-colors">
                              <XCircle className="w-5 h-5" /> Reject Order
                           </button>
                           <button className="flex items-center justify-center gap-2 bg-primary-600 text-white py-4 rounded-2xl font-bold hover:bg-primary-700 transition-shadow shadow-lg shadow-primary-200">
                              <ClipboardCheck className="w-5 h-5" /> Approve & Sign
                           </button>
                        </div>
                      </div>
                   </div>
                </div>
              </motion.div>
           ) : (
             <div className="h-full min-h-[600px] flex flex-col items-center justify-center bg-white rounded-3xl border border-gray-100 text-gray-400">
                <div className="p-6 bg-gray-50 rounded-full mb-4">
                  <Eye className="w-12 h-12 opacity-20" />
                </div>
                <p className="font-display font-medium">Select an order from the queue to review</p>
                <p className="text-xs uppercase tracking-widest mt-2 font-bold opacity-50">Compliance Verification Mode</p>
             </div>
           )}
        </div>
      </div>
    </div>
  );
}
