import React from 'react';

export default function IndiaMap({ data }: { data: any[] }) {
  // A simplified SVG path representation of India for the heatmap visualization
  return (
    <div className="relative w-full aspect-[4/5] bg-primary-900 rounded-[40px] flex items-center justify-center overflow-hidden group">
      <div className="absolute inset-0 bg-primary-800 opacity-20 bg-[radial-gradient(circle_at_50%_50%,_#fff_1px,_transparent_1px)] bg-[size:20px_20px]" />
      
      <svg viewBox="0 0 400 500" className="w-[80%] h-[80%] relative z-10 drop-shadow-2xl transition-transform duration-700 group-hover:scale-105">
        {/* Simplified India Border */}
        <path 
          d="M180,50 L200,60 L240,60 L260,80 L280,100 L300,120 L320,150 L330,200 L320,250 L300,300 L250,350 L200,450 L180,480 L160,450 L140,400 L120,350 L100,300 L80,250 L70,200 L80,150 L100,100 L140,70 Z" 
          fill="#14532d"
          stroke="#16a34a"
          strokeWidth="2"
        />
        
        {/* Heatmap Points for Cities (Conceptual) */}
        {data.map((city, i) => {
          const coords = {
            'Mumbai': { x: 100, y: 300 },
            'Bangalore': { x: 150, y: 400 },
            'Delhi': { x: 160, y: 120 },
            'Chennai': { x: 200, y: 420 }
          }[city.city] || { x: 200, y: 250 };

          return (
            <g key={i}>
              <circle cx={coords.x} cy={coords.y} r="8" fill="#16a34a" className="animate-pulse" />
              <circle cx={coords.x} cy={coords.y} r="20" fill="#16a34a" fillOpacity="0.2" />
              <text x={coords.x + 12} y={coords.y + 4} fill="white" fontSize="10" className="font-bold opacity-70 uppercase tracking-tighter">{city.city}</text>
            </g>
          );
        })}
      </svg>

      <div className="absolute bottom-6 left-8">
        <p className="text-[10px] uppercase tracking-widest text-primary-400 font-bold mb-1">Active Storefronts</p>
        <p className="text-2xl font-display font-bold text-white">5,204 <span className="text-xs font-normal text-primary-400">Stores</span></p>
      </div>
    </div>
  );
}
