
import React from 'react';
import { Product } from '../types';

interface Props {
  products: Product[];
}

const HeatmapView: React.FC<Props> = ({ products }) => {
  // Aggregate intent scores per category
  const categoryStats = products.reduce((acc, p) => {
    if (!acc[p.category]) acc[p.category] = { picks: 0, count: 0 };
    acc[p.category].picks += p.pickCount;
    acc[p.category].count += 1;
    return acc;
  }, {} as Record<string, {picks: number, count: number}>);

  // Define heatmap zones with real-time scaling intensities
  const zones = [
    { id: 1, x: '20%', y: '15%', w: '15%', h: '30%', name: 'Dairy', intensity: Math.min((categoryStats['Dairy']?.picks || 0) / 100, 1) },
    { id: 2, x: '45%', y: '15%', w: '25%', h: '30%', name: 'Produce', intensity: Math.min((categoryStats['Produce']?.picks || 0) / 150, 1) },
    { id: 3, x: '80%', y: '15%', w: '10%', h: '70%', name: 'Frozen', intensity: 0.25 },
    { id: 4, x: '20%', y: '55%', w: '20%', h: '30%', name: 'Bakery', intensity: Math.min((categoryStats['Bakery']?.picks || 0) / 80, 1) },
    { id: 5, x: '45%', y: '55%', w: '25%', h: '30%', name: 'Pantry', intensity: Math.min((categoryStats['Pantry']?.picks || 0) / 100, 1) },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Store Activity Layout</h2>
          <p className="text-slate-500">Spatial visualization of customer interaction intensity</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-1 flex shadow-sm">
          <button className="px-5 py-2 bg-indigo-50 text-indigo-600 rounded-xl text-xs font-bold transition-all">Engagement</button>
          <button className="px-5 py-2 hover:bg-slate-50 text-slate-400 rounded-xl text-xs font-bold transition-all">Sales Density</button>
        </div>
      </div>

      <div className="bg-white p-8 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100">
        <div className="relative w-full aspect-[2/1] bg-slate-100 rounded-3xl overflow-hidden border border-slate-200 shadow-inner group">
          {/* Scanning Line Animation */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-500/5 to-transparent h-20 w-full animate-scan pointer-events-none z-10"></div>
          
          <style>{`
            @keyframes scan {
              0% { top: -100px; }
              100% { top: 100%; }
            }
            .animate-scan { animation: scan 3s linear infinite; }
          `}</style>

          <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md p-5 rounded-2xl shadow-xl border border-slate-100 z-20">
            <h4 className="text-[10px] font-black text-slate-400 mb-3 tracking-widest uppercase">INTENSITY KEY</h4>
            <div className="flex items-center gap-3">
              <span className="text-[10px] font-bold text-slate-400">LOW</span>
              <div className="h-2 w-48 bg-gradient-to-r from-blue-400 via-yellow-400 to-red-500 rounded-full shadow-inner"></div>
              <span className="text-[10px] font-bold text-slate-400">HIGH</span>
            </div>
          </div>

          {/* Zones */}
          {zones.map(zone => {
            const getColor = (i: number) => {
              if (i > 0.8) return 'rgba(239, 68, 68, 0.45)';
              if (i > 0.6) return 'rgba(245, 158, 11, 0.45)';
              if (i > 0.4) return 'rgba(250, 204, 21, 0.45)';
              return 'rgba(59, 130, 246, 0.45)';
            };

            return (
              <div
                key={zone.id}
                className="absolute flex items-center justify-center cursor-help transition-all duration-700 hover:scale-[1.02] active:scale-95"
                style={{
                  left: zone.x,
                  top: zone.y,
                  width: zone.w,
                  height: zone.h,
                  backgroundColor: getColor(zone.intensity),
                  borderRadius: '24px',
                  boxShadow: `0 0 40px ${getColor(zone.intensity).replace('0.45', '0.15')}, inset 0 0 10px rgba(255,255,255,0.2)`,
                  border: '2px solid rgba(255,255,255,0.3)'
                }}
              >
                <div className="text-center">
                  <div className="text-slate-900 font-black text-xs uppercase tracking-tighter drop-shadow-sm bg-white/40 px-3 py-1 rounded-full backdrop-blur-sm">
                    {zone.name}
                  </div>
                  <div className="text-[10px] font-bold text-slate-800 mt-1">{(zone.intensity * 100).toFixed(0)}%</div>
                </div>
              </div>
            );
          })}

          <div className="absolute bottom-6 right-6 bg-slate-900/90 text-white px-4 py-2 rounded-2xl text-[10px] font-black flex items-center gap-3 border border-slate-700 backdrop-blur-md shadow-2xl">
            <i className="fas fa-satellite animate-pulse text-indigo-400"></i>
            LIVE OVERHEAD SENSOR ACTIVE
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
          <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col justify-between">
            <div>
              <h4 className="text-[10px] font-black text-indigo-600 uppercase mb-3">Top Engagement</h4>
              <div className="text-2xl font-bold text-slate-800">Fresh Produce</div>
            </div>
            <p className="text-xs text-slate-500 mt-4 leading-relaxed">Average dwell time increased by <span className="text-green-600 font-bold">14%</span>. This correlates with the new organic section launch.</p>
          </div>
          <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col justify-between">
            <div>
              <h4 className="text-[10px] font-black text-amber-600 uppercase mb-3">Underperforming</h4>
              <div className="text-2xl font-bold text-slate-800">Frozen Aisle</div>
            </div>
            <p className="text-xs text-slate-500 mt-4 leading-relaxed">High passing traffic but low stop-rate. Recommendation: <span className="font-bold underline">Improve directional lighting.</span></p>
          </div>
          <div className="p-6 bg-indigo-600 rounded-2xl text-white shadow-lg shadow-indigo-600/20 flex flex-col justify-between">
            <div>
              <h4 className="text-[10px] font-black opacity-60 uppercase mb-3">Strategic Opportunity</h4>
              <div className="text-2xl font-bold">Bundling Promo</div>
            </div>
            <p className="text-xs opacity-80 mt-4 leading-relaxed">High overlap between Bakery and Dairy zones. AI suggests a "Breakfast Duo" end-cap display.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeatmapView;
