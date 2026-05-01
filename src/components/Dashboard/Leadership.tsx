import React, { useState, useEffect } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  LineChart, Line, PieChart, Pie, Cell, AreaChart, Area, FunnelChart, Funnel, LabelList
} from 'recharts';
import { 
  TrendingUp, Users, ShoppingCart, IndianRupee, MapPin, 
  ArrowUpRight, ArrowDownRight, Download, Calendar, Filter,
  Globe, Zap, Target, ChevronDown
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../../lib/utils';
import IndiaMap from './IndiaMap';

const COLORS = ['#16a34a', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6'];

export default function LeadershipDashboard() {
  const [data, setData] = useState<any>(null);
  const [timeframe, setTimeframe] = useState('30_days');
  const [isExporting, setIsExporting] = useState(false);
  const [showTimeframeMenu, setShowTimeframeMenu] = useState(false);

  useEffect(() => {
    setData(null);
    fetch(`/api/analytics/summary?timeframe=${timeframe}`)
      .then(res => res.json())
      .then(setData);
  }, [timeframe]);

  const timeframeOptions = [
    { label: 'Last 7 Days', value: '7_days' },
    { label: 'Last 30 Days', value: '30_days' },
    { label: 'Last 90 Days', value: '90_days' },
    { label: 'Year to Date', value: 'ytd' }
  ];

  const currentTimeframeLabel = timeframeOptions.find(o => o.value === timeframe)?.label || 'Last 30 Days';

  const handleExport = () => {
    setIsExporting(true);
    // Simulate report generation
    setTimeout(() => {
      const reportHeaders = "Metric,Value,Trend\nTotal Revenue,12.5 Cr,+14%\nMonthly Orders,45820,+1.2%\nActive Customers,85200,+22%\nNet Profit Margin,28.4%,-0.5%";
      const blob = new Blob([reportHeaders], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `MedChain_Executive_Report_${new Date().toISOString().split('T')[0]}.csv`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      setIsExporting(false);
    }, 1500);
  };

  if (!data) return <div className="p-8 text-center text-gray-500 font-display animate-pulse">Initializing Executive Data...</div>;

  const funnelData = data.funnelData;
  const revenueSeries = data.revenueSeries;

  const cityPerformance = [
    { name: 'Mumbai', value: Math.floor(450 * (data.revenue / 12500000)) },
    { name: 'Bangalore', value: Math.floor(380 * (data.revenue / 12500000)) },
    { name: 'Delhi', value: Math.floor(320 * (data.revenue / 12500000)) },
    { name: 'Chennai', value: Math.floor(210 * (data.revenue / 12500000)) },
    { name: 'Hyderabad', value: Math.floor(180 * (data.revenue / 12500000)) },
  ];

  return (
    <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-in fade-in duration-700">
      {/* Executive Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-gray-200 pb-8">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="bg-primary-600 w-2 h-6 rounded-full" />
            <h1 className="text-4xl font-display font-bold text-gray-900 tracking-tight">MedChain <span className="text-primary-600">Executive</span></h1>
          </div>
          <p className="text-gray-500">Real-time performance metrics across 5,000+ stores in India.</p>
        </div>
        <div className="flex items-center gap-3 relative">
           <div className="relative">
             <button 
               onClick={() => setShowTimeframeMenu(!showTimeframeMenu)}
               className={cn(
                 "flex items-center gap-2 px-4 py-2 bg-white border rounded-xl text-sm font-semibold transition-all shadow-sm",
                 showTimeframeMenu ? "border-primary-600 ring-2 ring-primary-50" : "border-gray-200 text-gray-700 hover:bg-gray-50"
               )}
             >
               <Calendar className="w-4 h-4" />
               {currentTimeframeLabel}
               <ChevronDown className={cn("w-4 h-4 transition-transform", showTimeframeMenu && "rotate-180")} />
             </button>

             {showTimeframeMenu && (
               <div className="absolute top-full mt-2 right-0 w-48 bg-white border border-gray-100 rounded-2xl shadow-xl z-50 p-2 animate-in fade-in zoom-in-95 duration-200">
                 {timeframeOptions.map((opt) => (
                   <button
                     key={opt.value}
                     onClick={() => {
                       setTimeframe(opt.value);
                       setShowTimeframeMenu(false);
                     }}
                     className={cn(
                       "w-full text-left px-4 py-2.5 text-sm rounded-xl transition-colors font-medium",
                       timeframe === opt.value 
                         ? "bg-primary-50 text-primary-700 font-bold" 
                         : "text-gray-600 hover:bg-gray-50"
                     )}
                   >
                     {opt.label}
                   </button>
                 ))}
               </div>
             )}
           </div>
           <button 
             onClick={handleExport}
             disabled={isExporting}
             className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-xl text-sm font-semibold hover:bg-primary-700 transition-all shadow-lg shadow-primary-100 disabled:opacity-50 disabled:cursor-not-allowed"
           >
             <Download className={cn("w-4 h-4", isExporting && "animate-bounce")} />
             {isExporting ? 'Generating...' : 'Export Report'}
           </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { 
            label: 'Total Revenue', 
            value: `₹${(data.revenue / 10000000).toFixed(1)} Cr`, 
            trend: `+${data.growth}%`, 
            icon: IndianRupee, 
            color: 'text-green-600' 
          },
          { 
            label: 'Monthly Orders', 
            value: data.orders.toLocaleString(), 
            trend: '+1.2%', 
            icon: ShoppingCart, 
            color: 'text-blue-600' 
          },
          { 
            label: 'Active Customers', 
            value: data.activeUsers > 1000 ? `${(data.activeUsers / 1000).toFixed(1)}K` : data.activeUsers, 
            trend: '+22%', 
            icon: Users, 
            color: 'text-purple-600' 
          },
          { 
            label: 'Net Profit Margin', 
            value: `${data.profitMargin.toFixed(1)}%`, 
            trend: '-0.5%', 
            icon: TrendingUp, 
            color: 'text-orange-600' 
          }
        ].map((kpi, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-gray-200/50 transition-all"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={cn("p-2 rounded-xl bg-gray-50", kpi.color)}>
                <kpi.icon className="w-6 h-6" />
              </div>
              <span className={cn(
                "text-xs font-bold px-2 py-1 rounded-full flex items-center gap-0.5",
                kpi.trend.startsWith('+') ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"
              )}>
                {kpi.trend.startsWith('+') ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                {kpi.trend}
              </span>
            </div>
            <p className="text-sm font-medium text-gray-500 mb-1">{kpi.label}</p>
            <h3 className="text-2xl font-display font-bold text-gray-900">{kpi.value}</h3>
          </motion.div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Revenue Trends */}
        <div className="lg:col-span-2 bg-white p-8 rounded-[40px] border border-gray-100 shadow-sm">
           <div className="flex items-center justify-between mb-8">
             <h3 className="text-xl font-display font-bold">Revenue & Margin Trends</h3>
             <div className="flex gap-2">
                <div className="flex items-center gap-2 text-xs font-medium text-gray-400">
                  <div className="w-3 h-3 rounded-full bg-primary-600" /> Revenue
                </div>
                <div className="flex items-center gap-2 text-xs font-medium text-gray-400">
                  <div className="w-3 h-3 rounded-full bg-blue-400" /> Margin
                </div>
             </div>
           </div>
           <div className="h-[400px]">
             <ResponsiveContainer width="100%" height="100%">
               <AreaChart data={revenueSeries}>
                 <defs>
                   <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                     <stop offset="5%" stopColor="#16a34a" stopOpacity={0.1}/>
                     <stop offset="95%" stopColor="#16a34a" stopOpacity={0}/>
                   </linearGradient>
                 </defs>
                 <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                 <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} dy={10} />
                 <YAxis axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} />
                 <Tooltip contentStyle={{borderRadius: '20px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                 <Area type="monotone" dataKey="rev" stroke="#16a34a" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
                 <Line type="monotone" dataKey="margin" stroke="#3b82f6" strokeWidth={2} dot={false} strokeDasharray="5 5" />
               </AreaChart>
             </ResponsiveContainer>
           </div>
        </div>

        {/* Funnel Analysis */}
        <div className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-sm flex flex-col">
           <h3 className="text-xl font-display font-bold mb-8">Conversion Funnel</h3>
           <div className="flex-1 min-h-[300px]">
             <ResponsiveContainer width="100%" height="100%">
                <FunnelChart>
                  <Tooltip />
                  <Funnel
                    dataKey="value"
                    data={funnelData}
                    isAnimationActive
                  >
                    <LabelList position="right" fill="#9ca3af" stroke="none" dataKey="name" />
                  </Funnel>
                </FunnelChart>
             </ResponsiveContainer>
           </div>
           <div className="mt-8 pt-8 border-t border-gray-50 flex items-center justify-between text-center">
             <div>
               <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold mb-1">Conversion</p>
               <p className="text-xl font-display font-bold text-primary-600">12.5%</p>
             </div>
             <div>
               <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold mb-1">Repeat Rate</p>
               <p className="text-xl font-display font-bold text-blue-600">68%</p>
             </div>
             <div>
               <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold mb-1">Churn</p>
               <p className="text-xl font-display font-bold text-red-600">4.2%</p>
             </div>
           </div>
        </div>
      </div>

      {/* Geographic Data & Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Spatial Analytics */}
        <IndiaMap data={data.regionalData} />

        {/* AI Recommendations */}
        <div className="bg-primary-900 rounded-[40px] p-8 text-white relative overflow-hidden group">
           <Zap className="absolute top-8 right-8 w-24 h-24 text-white/10 group-hover:scale-125 transition-transform duration-1000" />
           <div className="relative z-10">
              <div className="flex items-center gap-2 mb-8">
                <Target className="w-5 h-5 text-primary-400" />
                <h3 className="text-xl font-display font-bold">AI Expansion Insights</h3>
              </div>
              <div className="space-y-4">
                {[
                  "Recommended Expansion: **Pune & Ahmedabad** (High demand for Diabetes care).",
                  "Inventory Optimization: Increase Rheumatology stock in **South Mumbai** stores.",
                  "Churn Alert: 15% dip in repeat orders in **Hubli** region. Action: Targeted SMS campaigns.",
                  "New Product Insight: Generic 'Atorvastatin' search volume up by 42% in North India."
                ].map((insight, idx) => (
                  <div key={idx} className="flex gap-4 items-start bg-white/10 p-4 rounded-2xl hover:bg-white/20 transition-colors border border-white/5">
                    <div className="w-8 h-8 rounded-full bg-primary-600 flex items-center justify-center text-xs font-bold shrink-0">
                      {idx + 1}
                    </div>
                    <p className="text-sm leading-relaxed text-gray-200">
                      {insight.split('**').map((part, i) => i % 2 === 1 ? <span key={i} className="font-bold text-white">{part}</span> : part)}
                    </p>
                  </div>
                ))}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
