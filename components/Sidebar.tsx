
import React from 'react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'fa-chart-pie' },
    { id: 'live', label: 'Live CCTV', icon: 'fa-video' },
    { id: 'inventory', label: 'Inventory', icon: 'fa-boxes-stacked' },
    { id: 'heatmap', label: 'Heatmaps', icon: 'fa-fire' },
    { id: 'insights', label: 'AI Insights', icon: 'fa-brain' },
  ];

  return (
    <div className="w-64 bg-slate-900 h-screen text-white flex flex-col fixed left-0 top-0">
      <div className="p-6 flex items-center gap-3 border-b border-slate-800">
        <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center">
          <i className="fas fa-microchip text-xl"></i>
        </div>
        <div>
          <h1 className="font-bold text-lg leading-none">ShelfSense</h1>
          <span className="text-xs text-indigo-400">AI-Powered Retail</span>
        </div>
      </div>
      
      <nav className="flex-1 mt-6 px-4 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all ${
              activeTab === item.id 
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' 
                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <i className={`fas ${item.icon} w-5`}></i>
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 bg-slate-800 m-4 rounded-xl">
        <div className="text-xs text-slate-400 mb-2 uppercase tracking-wider font-semibold">System Status</div>
        <div className="flex items-center gap-2 text-sm text-green-400">
          <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
          AI Core Active
        </div>
        <div className="text-[10px] text-slate-500 mt-2">v2.5 Enterprise Edition</div>
      </div>
    </div>
  );
};

export default Sidebar;
