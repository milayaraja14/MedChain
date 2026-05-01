import React, { useState, useRef, useContext } from 'react';
import { Search, Filter, Camera, Upload, CheckCircle2, AlertCircle, ShoppingBag, Info, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../lib/utils';
import { Medicine } from '../../types';
import { AppContext } from '../../App';

const MOCK_MEDICINES: Medicine[] = [
  { id: '1', name: 'Paracetamol 500mg', brand: 'Crocin', price: 15.50, category: 'Pain Relief', stock: 150, isPrescriptionRequired: false, description: 'Quick relief from pain and fever.' },
  { id: '2', name: 'Amoxicillin 250mg', brand: 'Mox', price: 45.00, category: 'Antibiotics', stock: 85, isPrescriptionRequired: true, description: 'Broad-spectrum antibiotic.' },
  { id: '3', name: 'Metformin 500mg', brand: 'Glycomet', price: 120.00, category: 'Diabetes', stock: 200, isPrescriptionRequired: true, description: 'Blood sugar management.' },
  { id: '4', name: 'Atorvastatin 10mg', brand: 'Lipitor', price: 95.00, category: 'Cholesterol', stock: 110, isPrescriptionRequired: true, description: 'Lowers bad cholesterol.' },
  { id: '5', name: 'Cetirizine 10mg', brand: 'Zyrtec', price: 25.00, category: 'Allergy', stock: 300, isPrescriptionRequired: false, description: 'Relief from allergic rhinitis.' },
  { id: '6', name: 'Omeprazole 20mg', brand: 'Omez', price: 55.00, category: 'Acidity', stock: 140, isPrescriptionRequired: false, description: 'Reduces stomach acid.' },
];

export default function MedicineList() {
  const { addToCart } = useContext(AppContext);
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [analyzing, setAnalyzing] = useState(false);
  const [ocrResult, setOcrResult] = useState<any>(null);
  const [addingId, setAddingId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const filtered = MOCK_MEDICINES.filter(m => {
    const searchLower = search.toLowerCase();
    const matchesSearch = 
      m.name.toLowerCase().includes(searchLower) || 
      m.brand.toLowerCase().includes(searchLower) ||
      m.category.toLowerCase().includes(searchLower) ||
      m.description.toLowerCase().includes(searchLower) ||
      (m.genericName && m.genericName.toLowerCase().includes(searchLower));
    
    const matchesCategory = activeCategory === 'All' || m.category === activeCategory || (activeCategory === 'Fever' && m.category === 'Pain Relief');
    
    return matchesSearch && matchesCategory;
  });

  const simulateOCR = () => {
    setAnalyzing(true);
    setTimeout(() => {
      setAnalyzing(false);
      setOcrResult({
        medicines: [{ name: 'Metformin 500mg', dosage: '1-0-1' }],
        doctor: 'Dr. Rajesh Kumar',
        date: '2026-04-28'
      });
    }, 2000);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      simulateOCR();
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Hero / Prescription Upload Section */}
      <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary-50 rounded-full -mr-32 -mt-32 opacity-50 blur-3xl" />
        <div className="relative z-10 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-3xl font-display font-bold text-gray-900 mb-4 leading-tight">Order Medicines Easily. <br /><span className="text-primary-600">Verified by Pharmacists.</span></h1>
            <p className="text-gray-500 mb-8 max-w-md">Search from 500,000+ medicines or upload your prescription to let our AI identify the medicines for you.</p>
            <div className="flex flex-wrap gap-4">
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileChange} 
                className="hidden" 
                accept="image/*,.pdf"
              />
              <button 
                onClick={simulateOCR}
                disabled={analyzing}
                className="flex items-center gap-2 bg-primary-600 text-white px-6 py-3 rounded-2xl font-semibold hover:bg-primary-700 transition-all shadow-lg hover:shadow-primary-200 disabled:opacity-50"
              >
                {analyzing ? (
                  <>
                    <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }}>
                      <Camera className="w-5 h-5" />
                    </motion.div>
                    Analyzing Prescription...
                  </>
                ) : (
                  <>
                    <Camera className="w-5 h-5" />
                    Upload Prescription
                  </>
                )}
              </button>
              <button 
                onClick={() => fileInputRef.current?.click()}
                disabled={analyzing}
                className="flex items-center gap-2 bg-white border border-gray-200 text-gray-700 px-6 py-3 rounded-2xl font-semibold hover:bg-gray-50 transition-all disabled:opacity-50"
              >
                <Upload className="w-5 h-5" />
                Select File
              </button>
            </div>
          </div>
          <div className="hidden md:block">
             <div className="bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200 h-48 flex flex-col items-center justify-center text-gray-400">
               {ocrResult ? (
                 <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center p-6 w-full">
                    <div className="bg-green-100 text-green-700 p-2 rounded-full w-fit mx-auto mb-2">
                       <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <p className="text-sm font-bold text-gray-800">Prescription Detected!</p>
                    <p className="text-xs text-gray-500">Dr: {ocrResult.doctor} | Found: {ocrResult.medicines[0].name}</p>
                    <button onClick={() => setOcrResult(null)} className="mt-2 text-[10px] text-primary-600 font-bold uppercase tracking-widest">Clear</button>
                 </motion.div>
               ) : (
                 <>
                   <Camera className="w-8 h-8 mb-2 opacity-30" />
                   <p className="text-sm">Prescription OCR Area</p>
                   <p className="text-[10px] uppercase tracking-wider font-bold">AI Powered Extraction</p>
                 </>
               )}
             </div>
          </div>
        </div>
      </div>

      {/* Search & Categories */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search medicine, symptoms or brands..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-2xl focus:ring-2 focus:ring-primary-100 focus:border-primary-600 transition-all outline-none"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 no-scrollbar">
          {['All', 'Fever', 'Diabetes', 'Acidity', 'Heart', 'Ayurvedic'].map(cat => (
            <button 
              key={cat} 
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-4 py-2 rounded-xl text-sm font-medium border transition-all whitespace-nowrap",
                activeCategory === cat 
                  ? "bg-primary-600 border-primary-600 text-white" 
                  : "bg-white border-gray-100 text-gray-700 hover:border-primary-600 hover:text-primary-600"
              )}
            >
              {cat}
            </button>
          ))}
          <button className="px-4 py-2 rounded-xl text-sm font-medium bg-gray-100 text-gray-600 flex items-center gap-1">
            <Filter className="w-4 h-4" />
            Filter
          </button>
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filtered.map(med => (
          <motion.div 
            key={med.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl border border-gray-100 p-5 shadow-sm hover:shadow-xl hover:shadow-primary-100/50 transition-all group flex flex-col"
          >
            <div className="aspect-square bg-gray-50 rounded-2xl mb-4 flex items-center justify-center relative overflow-hidden">
               <Pill className="w-12 h-12 text-gray-200 group-hover:scale-110 transition-transform" />
               <div className="absolute top-2 right-2 flex flex-col gap-1">
                 {med.isPrescriptionRequired && (
                   <div className="bg-red-50 text-red-600 px-2 py-1 rounded text-[10px] font-bold uppercase border border-red-100 flex items-center gap-1">
                     <AlertCircle className="w-3 h-3" /> Rx Required
                   </div>
                 )}
                 <div className="bg-white/80 backdrop-blur-sm self-end text-[10px] font-bold text-gray-400 px-2 py-0.5 rounded uppercase">
                   {med.brand}
                 </div>
               </div>
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-gray-900 group-hover:text-primary-600 transition-colors">{med.name}</h3>
              <p className="text-xs text-gray-500 mb-2">{med.category}</p>
              <div className="flex items-center gap-1.5 text-[11px] text-gray-400 mb-4 bg-gray-50 w-fit px-2 py-0.5 rounded-full">
                <div className={cn("w-1.5 h-1.5 rounded-full", med.stock > 0 ? "bg-green-500" : "bg-red-500")} />
                {med.stock > 0 ? `${med.stock} in stock` : 'Out of stock'}
              </div>
            </div>
            <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-50">
              <div>
                <span className="text-lg font-bold text-gray-900">₹{med.price.toFixed(2)}</span>
                <p className="text-[10px] text-gray-400 lowercase">incl. GST</p>
              </div>
              <button 
                onClick={() => {
                  addToCart(med);
                  setAddingId(med.id);
                  setTimeout(() => setAddingId(null), 1500);
                }}
                disabled={med.stock <= 0}
                className={cn(
                  "w-10 h-10 rounded-xl flex items-center justify-center transition-all shadow-lg active:scale-90 disabled:opacity-50 disabled:cursor-not-allowed",
                  addingId === med.id ? "bg-green-500 text-white shadow-green-100" : "bg-primary-600 text-white shadow-primary-200 hover:bg-primary-700"
                )}
              >
                <AnimatePresence mode="wait">
                  {addingId === med.id ? (
                    <motion.div key="check" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                      <Check className="w-5 h-5" />
                    </motion.div>
                  ) : (
                    <motion.div key="cart" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                      <ShoppingBag className="w-5 h-5" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function Pill(props: any) {
  return (
    <svg 
      {...props}
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
    >
      <path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z" />
      <path d="m8.5 8.5 7 7" />
    </svg>
  );
}
