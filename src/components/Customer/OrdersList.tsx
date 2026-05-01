import React from 'react';
import { Package, Truck, CheckCircle2, QrCode, ChevronRight, FileText, Download } from 'lucide-react';
import { motion } from 'motion/react';
import { QRCodeSVG } from 'qrcode.react';

const MOCK_ORDERS = [
  { id: 'ORD-9921', date: '2026-04-30', status: 'shipped', total: 450.00, items: 2, store: 'Apollo Apollo, HSR Layout' },
  { id: 'ORD-8854', date: '2026-04-25', status: 'delivered', total: 1250.00, items: 5, store: 'MedPlus, Indiranagar' },
];

export default function OrdersList() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-display font-bold">Your Orders</h1>
        <button className="text-sm font-bold text-primary-600 hover:text-primary-700 uppercase tracking-widest">View Archives</button>
      </div>

      <div className="space-y-6">
        {MOCK_ORDERS.map((order, i) => (
          <motion.div 
            key={order.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white rounded-[32px] border border-gray-100 shadow-sm overflow-hidden"
          >
            <div className="p-6 md:p-8 flex flex-col md:flex-row gap-8">
              {/* Order Info */}
              <div className="flex-1 space-y-4">
                <div className="flex items-center gap-4">
                  <div className="bg-gray-100 p-3 rounded-2xl">
                    <Package className="w-6 h-6 text-gray-500" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-xl">{order.id}</h3>
                    <p className="text-xs text-gray-400 font-medium">{new Date(order.date).toLocaleDateString('en-IN', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                   <div className="bg-primary-50 text-primary-700 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5">
                     <Truck className="w-3.5 h-3.5" /> {order.status}
                   </div>
                   <div className="bg-gray-50 text-gray-600 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                     {order.items} items
                   </div>
                </div>

                <div className="pt-4 border-t border-gray-50 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Fulfilled By</p>
                    <p className="text-sm font-medium text-gray-700">{order.store}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Amount</p>
                    <p className="text-xl font-display font-bold text-gray-900">₹{order.total.toFixed(2)}</p>
                  </div>
                </div>
              </div>

              {/* Delivery OTP Tracker */}
              <div className="w-full md:w-48 bg-gray-50 rounded-3xl p-6 flex flex-col items-center justify-center text-center">
                 {order.status === 'delivered' ? (
                   <div className="space-y-2">
                      <div className="bg-green-100 text-green-700 p-3 rounded-full w-fit mx-auto">
                        <CheckCircle2 className="w-8 h-8" />
                      </div>
                      <p className="text-sm font-bold text-gray-900">Delivered</p>
                      <button className="flex items-center gap-1 text-[10px] text-primary-600 font-bold uppercase mx-auto">
                        <Download className="w-3 h-3" /> Invoice
                      </button>
                   </div>
                 ) : (
                   <div className="space-y-3">
                      <div className="p-2 bg-white rounded-xl shadow-inner">
                        <QRCodeSVG value={order.id} size={80} />
                      </div>
                      <div>
                        <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Delivery OTP</p>
                        <p className="text-2xl font-display font-bold tracking-[0.2em] text-primary-600">5502</p>
                      </div>
                   </div>
                 )}
              </div>
            </div>

            <div className="bg-gray-50/50 p-4 border-t border-gray-100 flex items-center justify-between">
               <div className="flex gap-4">
                  <button className="flex items-center gap-1.5 text-xs font-bold text-gray-500 hover:text-gray-900 transition-colors">
                    <FileText className="w-4 h-4" /> Prescription Copy
                  </button>
                  <button className="flex items-center gap-1.5 text-xs font-bold text-gray-500 hover:text-gray-900 transition-colors">
                    <Download className="w-4 h-4" /> GST Invoice
                  </button>
               </div>
               <button className="text-gray-400 hover:text-primary-600 transition-colors">
                  <ChevronRight className="w-6 h-6" />
               </button>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="bg-primary-900 rounded-[40px] p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden relative">
        <div className="absolute top-0 left-0 w-32 h-32 bg-white/5 rounded-full -ml-16 -mt-16 blur-2xl" />
        <div className="relative z-10 text-center md:text-left">
           <h3 className="text-2xl font-display font-bold mb-2">Need a Monthly Refill?</h3>
           <p className="text-primary-200 text-sm opacity-80">Setup recurring orders for your chronic medications and get 15% off.</p>
        </div>
        <button className="relative z-10 bg-white text-primary-900 px-8 py-3 rounded-2xl font-bold hover:bg-primary-50 transition-colors whitespace-nowrap">
          Enable Subscription
        </button>
      </div>
    </div>
  );
}
