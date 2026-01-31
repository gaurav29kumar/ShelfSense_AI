
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { Product } from '../types';

interface Props {
  products: Product[];
}

const DashboardOverview: React.FC<Props> = ({ products }) => {
  const lowStockCount = products.filter(p => p.status === 'Low Stock' || p.currentStock < p.optimalStock / 2).length;
  const expiringCount = products.filter(p => p.status === 'Expiring Soon').length;
  const totalValue = products.reduce((acc, p) => acc + (p.currentStock * p.price), 0);

  const summaryStats = [
    { label: 'Stock Value', value: `$${totalValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, trend: '+5.4%', icon: 'fa-dollar-sign', color: 'text-green-600', bg: 'bg-green-100' },
    { label: 'OOS Risk Items', value: lowStockCount.toString(), trend: lowStockCount > 3 ? '+2' : '-1', icon: 'fa-triangle-exclamation', color: 'text-amber-600', bg: 'bg-amber-100' },
    { label: 'Expiry Alerts', value: expiringCount.toString(), trend: 'Immediate', icon: 'fa-clock', color: 'text-red-600', bg: 'bg-red-100' },
    { label: 'Avg Conversion', value: '42%', trend: '+4%', icon: 'fa-users-viewfinder', color: 'text-indigo-600', bg: 'bg-indigo-100' },
  ];

  const chartData = products.map(p => ({
    name: p.name.split(' ')[0],
    intent: p.pickCount,
    sales: p.salesCount,
    waste: p.returnCount
  }));

  const trendData = [
    { time: '08:00', footfall: 12 },
    { time: '10:00', footfall: 45 },
    { time: '12:00', footfall: 89 },
    { time: '14:00', footfall: 76 },
    { time: '16:00', footfall: 110 },
    { time: '18:00', footfall: 145 },
    { time: '20:00', footfall: 65 },
  ];

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Store Performance</h2>
          <p className="text-slate-500">AI-driven summary of your retail operations</p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50">
            <i className="fas fa-download mr-2"></i> Export Data
          </button>
          <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 shadow-md">
            Manage Layout
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {summaryStats.map((stat, idx) => (
          <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-start justify-between hover:shadow-md transition-shadow">
            <div>
              <p className="text-sm text-slate-500 font-medium mb-1">{stat.label}</p>
              <h3 className="text-2xl font-bold text-slate-800">{stat.value}</h3>
              <p className={`text-xs mt-2 font-semibold ${stat.trend.startsWith('+') ? 'text-green-500' : 'text-amber-500'}`}>
                {stat.trend} <span className="text-slate-400 font-normal">vs avg</span>
              </p>
            </div>
            <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
              <i className={`fas ${stat.icon} text-xl`}></i>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-slate-800">Engagement vs Sales</h3>
            <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2 py-1 rounded-full">AI ANALYSIS</span>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 11}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 11}} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                />
                <Bar dataKey="intent" fill="#6366f1" radius={[4, 4, 0, 0]} name="Interest" />
                <Bar dataKey="sales" fill="#10b981" radius={[4, 4, 0, 0]} name="Sales" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-slate-800">Traffic (Footfall)</h3>
            <div className="text-xs text-slate-500 font-medium">Updated: Just Now</div>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="colorFoot" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 11}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 11}} />
                <Tooltip />
                <Area type="monotone" dataKey="footfall" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorFoot)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-slate-800">Urgent Owner Tasks</h3>
          <span className="text-xs text-red-500 font-bold bg-red-50 px-3 py-1 rounded-full uppercase">Action Required</span>
        </div>
        <div className="space-y-4">
          {products.filter(p => p.status !== 'Healthy').slice(0, 3).map(p => (
            <div key={p.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100">
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${p.status === 'Expiring Soon' ? 'bg-red-100 text-red-600' : 'bg-amber-100 text-amber-600'}`}>
                  <i className={`fas ${p.status === 'Expiring Soon' ? 'fa-hourglass-half' : 'fa-box-open'}`}></i>
                </div>
                <div>
                  <div className="font-bold text-slate-800">{p.name}</div>
                  <div className="text-xs text-slate-500">{p.status === 'Expiring Soon' ? 'Expires in 24-48 hours' : 'Stock critically low'}</div>
                </div>
              </div>
              <button className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-xs font-bold text-indigo-600 hover:bg-indigo-50 shadow-sm transition-all">
                {p.status === 'Expiring Soon' ? 'Activate Clearance' : 'Approve Reorder'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DashboardOverview;
