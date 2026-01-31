
import React, { useState, useCallback } from 'react';
import Sidebar from './components/Sidebar';
import DashboardOverview from './components/DashboardOverview';
import LiveFeed from './components/LiveFeed';
import InventoryList from './components/InventoryList';
import HeatmapView from './components/HeatmapView';
import AiInsights from './components/AiInsights';
import { INITIAL_PRODUCTS } from './constants';
import { Product } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);

  const handleUpdateProduct = useCallback((updatedProduct: Product) => {
    setProducts(prev => prev.map(p => p.id === updatedProduct.id ? updatedProduct : p));
  }, []);

  const handleRestock = useCallback((productId: string, amount: number) => {
    setProducts(prev => prev.map(p => {
      if (p.id === productId) {
        const newStock = p.currentStock + amount;
        return { 
          ...p, 
          currentStock: newStock,
          status: newStock >= p.optimalStock ? 'Healthy' : (newStock < p.optimalStock / 2 ? 'Low Stock' : 'Healthy')
        };
      }
      return p;
    }));
  }, []);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': 
        return <DashboardOverview products={products} />;
      case 'live': 
        return <LiveFeed products={products} />;
      case 'inventory': 
        return <InventoryList products={products} onRestock={handleRestock} onUpdate={handleUpdateProduct} />;
      case 'heatmap': 
        return <HeatmapView products={products} />;
      case 'insights': 
        return <AiInsights products={products} />;
      default: 
        return <DashboardOverview products={products} />;
    }
  };

  return (
    <div className="min-h-screen flex bg-[#f8fafc]">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 ml-64 p-8 transition-all duration-300">
        <header className="flex justify-between items-center mb-10 bg-white/50 backdrop-blur-md p-4 rounded-2xl border border-white shadow-sm sticky top-4 z-40">
          <div className="flex items-center gap-4">
            <div className="p-2 bg-indigo-50 rounded-xl text-indigo-600 font-bold flex items-center gap-2">
              <i className="fas fa-shop"></i> Store #1024 - South Delhi
            </div>
            <div className="h-6 w-px bg-slate-200"></div>
            <div className="text-sm font-medium text-slate-500">
              Welcome back, <span className="text-slate-800 font-bold">Owner Dashboard</span>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="text-right mr-2 hidden md:block">
              <div className="text-xs font-bold text-slate-800 uppercase">Live Operations</div>
              <div className="text-[10px] text-green-500 flex items-center gap-1 justify-end">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                Everything Normal
              </div>
            </div>
            <button className="relative p-2 text-slate-400 hover:text-slate-600 transition-colors">
              <i className="fas fa-bell text-xl"></i>
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="w-10 h-10 rounded-full bg-indigo-100 border-2 border-white shadow-sm overflow-hidden flex items-center justify-center text-indigo-600 font-bold">
              OW
            </div>
          </div>
        </header>

        <div className="max-w-7xl mx-auto">
          {renderContent()}
        </div>
        
        <footer className="mt-20 py-8 border-t border-slate-200 flex justify-between items-center text-slate-400 text-xs">
          <div>© 2025 ShelfSense AI | Enterprise Owner Suite</div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-indigo-600 transition-colors">System Logs</a>
            <a href="#" className="hover:text-indigo-600 transition-colors">Device Status</a>
            <a href="#" className="hover:text-indigo-600 transition-colors">Help Desk</a>
          </div>
        </footer>
      </main>

      {activeTab !== 'insights' && (
        <button 
          onClick={() => setActiveTab('insights')}
          className="fixed bottom-8 right-8 w-16 h-16 bg-indigo-600 text-white rounded-full shadow-2xl flex items-center justify-center text-2xl hover:scale-110 hover:rotate-12 transition-all z-50 animate-bounce"
          title="Ask ShelfSense AI"
        >
          <i className="fas fa-brain"></i>
        </button>
      )}
    </div>
  );
};

export default App;
