import React, { useState } from 'react';
import { 
  Package, MapPin, Navigation, Phone, CheckCircle2, 
  Clock, TrendingUp, ChevronRight, QrCode, ScanLine, 
  Map as MapIcon, ShieldCheck
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../lib/utils';

const MOCK_DELIVERIES = [
  { 
    id: 'ORD-9921', 
    customer: 'Ilayaraja', 
    address: '4th Block, HSR Layout, Bangalore', 
    distance: '1.2 km', 
    status: 'picked_up', 
    items: 2,
    time: '15 mins'
  },
  { 
    id: 'ORD-8872', 
    customer: 'Sarah Chen', 
    address: 'Indiranagar Main Rd, Bangalore', 
    distance: '4.5 km', 
    status: 'pending_pickup', 
    items: 1,
    time: 'Ready now'
  }
];

export default function DeliveryPartner() {
  const [activeDelivery, setActiveDelivery] = useState<any>(null);
  const [showOtp, setShowOtp] = useState(false);
  const [otp, setOtp] = useState('');

  const handleVerify = () => {
    if (otp.length === 4) {
      // Simulate success
      setShowOtp(false);
      setActiveDelivery(null);
      // In real app, update Firestore status
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-8 space-y-6">
      {/* Rider Profile Card */}
      <div className="bg-primary-900 rounded-[32px] p-6 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 blur-2xl" />
        <div className="flex items-center justify-between mb-6 relative z-10">
           <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center font-bold text-xl">RK</div>
              <div>
                <h2 className="font-bold">Rahul K.</h2>
                <div className="flex items-center gap-1 text-[10px] text-primary-200">
                  <ShieldCheck className="w-3 h-3 text-green-400" />
                  Verified Partner
                </div>
              </div>
           </div>
           <div className="text-right">
             <p className="text-[10px] uppercase tracking-widest text-primary-300 font-bold">Today's Earnings</p>
             <p className="text-2xl font-display font-bold">₹840.00</p>
           </div>
        </div>
        <div className="grid grid-cols-2 gap-4 relative z-10">
           <div className="bg-white/5 p-3 rounded-2xl">
              <p className="text-[10px] text-primary-300 font-bold uppercase">Deliveries</p>
              <p className="text-lg font-bold">12</p>
           </div>
           <div className="bg-white/5 p-3 rounded-2xl">
              <p className="text-[10px] text-primary-300 font-bold uppercase">Rating</p>
              <p className="text-lg font-bold">4.9 ★</p>
           </div>
        </div>
      </div>

      {activeDelivery ? (
        <motion.div 
          initial={{ opacity: 0, y: 50 }} 
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-[32px] border border-gray-100 shadow-xl overflow-hidden"
        >
          <div className="p-6 space-y-6">
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-[10px] font-bold uppercase tracking-widest">
                Ongoing Delivery
              </span>
              <button onClick={() => setActiveDelivery(null)} className="text-xs text-gray-400 font-bold uppercase">Cancel</button>
            </div>

            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="flex flex-col items-center gap-1">
                  <div className="w-2.5 h-2.5 rounded-full bg-primary-600" />
                  <div className="w-0.5 h-12 bg-gray-100" />
                  <MapPin className="w-4 h-4 text-orange-500" />
                </div>
                <div className="flex-1 space-y-6">
                  <div>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Pickup</p>
                    <p className="font-bold text-gray-700">Apollo Pharmacy, HSR</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Drop</p>
                    <p className="font-bold text-gray-900">{activeDelivery.customer}</p>
                    <p className="text-sm text-gray-500">{activeDelivery.address}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-2">
              <button className="flex-1 bg-gray-100 text-gray-900 p-4 rounded-2xl font-bold flex items-center justify-center gap-2">
                <Phone className="w-5 h-5" /> Call
              </button>
              <button className="flex-1 bg-primary-600 text-white p-4 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-primary-100">
                <Navigation className="w-5 h-5" /> Navigate
              </button>
            </div>

            <button 
              onClick={() => setShowOtp(true)}
              className="w-full bg-black text-white p-5 rounded-3xl font-bold flex items-center justify-center gap-3"
            >
              <ScanLine className="w-6 h-6" />
              Scan QR or Enter OTP
            </button>
          </div>
        </motion.div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between px-2">
            <h3 className="font-display font-bold text-xl">Current Tasks</h3>
            <span className="text-xs font-bold text-primary-600 px-3 py-1 bg-primary-50 rounded-full">{MOCK_DELIVERIES.length} Available</span>
          </div>

          <div className="space-y-4">
            {MOCK_DELIVERIES.map((order, i) => (
              <motion.div 
                key={order.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                onClick={() => setActiveDelivery(order)}
                className="bg-white p-5 rounded-[28px] border border-gray-100 shadow-sm flex items-center justify-between hover:border-primary-200 transition-all cursor-pointer group"
              >
                <div className="flex gap-4 items-center">
                  <div className={cn(
                    "p-3 rounded-2xl",
                    order.status === 'picked_up' ? "bg-orange-50 text-orange-600" : "bg-blue-50 text-blue-600"
                  )}>
                    <Package className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">{order.id}</h4>
                    <p className="text-xs text-gray-500">{order.distance} • {order.time}</p>
                  </div>
                </div>
                <div className="bg-gray-50 p-2 rounded-full text-gray-400 group-hover:text-primary-600 transition-colors">
                  <ChevronRight className="w-5 h-5" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* OTP Modal */}
      <AnimatePresence>
        {showOtp && (
          <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              onClick={() => setShowOtp(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm" 
            />
            <motion.div 
              initial={{ y: 200 }} 
              animate={{ y: 0 }} 
              exit={{ y: 200 }}
              className="relative w-full max-w-sm bg-white rounded-[40px] p-8 shadow-2xl space-y-8"
            >
              <div className="text-center space-y-2">
                <h3 className="text-2xl font-display font-bold">Verify Delivery</h3>
                <p className="text-gray-500 text-sm">Ask the customer for their secret OTP</p>
              </div>

              <div className="flex justify-center gap-3">
                {[1, 2, 3, 4].map((_, i) => (
                  <div key={i} className="w-14 h-16 bg-gray-50 border border-gray-100 rounded-2xl flex items-center justify-center text-2xl font-bold text-primary-600 shadow-inner">
                    {otp[i] || ''}
                    {!otp[i] && <div className="w-1 h-3 bg-primary-200 animate-pulse" />}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-3 gap-2">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 'C', 0, '✓'].map((num) => (
                  <button 
                    key={num}
                    onClick={() => {
                      if (num === 'C') setOtp('');
                      else if (num === '✓') handleVerify();
                      else if (otp.length < 4) setOtp(prev => prev + num);
                    }}
                    className={cn(
                      "h-14 rounded-2xl text-xl font-bold transition-all active:scale-95",
                      num === '✓' ? "bg-primary-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    )}
                  >
                    {num}
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="bg-gray-50 rounded-3xl p-6 flex items-center justify-between border border-gray-100">
        <div className="flex items-center gap-3">
          <Clock className="w-5 h-5 text-gray-400" />
          <p className="text-sm font-medium text-gray-600">Online for 4h 22m</p>
        </div>
        <button className="text-xs font-bold text-red-500 uppercase tracking-widest">Go Offline</button>
      </div>
    </div>
  );
}
