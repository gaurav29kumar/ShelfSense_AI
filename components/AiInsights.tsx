
import React, { useState, useRef, useEffect } from 'react';
import { getShelfInsights } from '../services/geminiService';
import { Product } from '../types';

interface Props {
  products: Product[];
}

const AiInsights: React.FC<Props> = ({ products }) => {
  const [query, setQuery] = useState('');
  const [chat, setChat] = useState<{role: 'user' | 'ai', msg: string}[]>([
    { role: 'ai', msg: "Owner Intelligence active. I've analyzed your current stock of " + products.length + " products. What would you like to optimize today?" }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chat]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    const userMsg = query;
    setQuery('');
    setChat(prev => [...prev, { role: 'user', msg: userMsg }]);
    setIsLoading(true);

    try {
      const response = await getShelfInsights(products, userMsg);
      setChat(prev => [...prev, { role: 'ai', msg: response }]);
    } catch (err) {
      setChat(prev => [...prev, { role: 'ai', msg: "Critical thinking module error. Please verify API configuration in environment." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-[calc(100vh-160px)] flex flex-col gap-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center shrink-0">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Owner Insight Hub</h2>
          <p className="text-slate-500">Natural language analysis of your store's performance data</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-green-50 text-green-600 rounded-full border border-green-100">
          <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
          <span className="text-[10px] font-bold uppercase tracking-widest">Gemini 3 Flash Pro</span>
        </div>
      </div>

      <div className="flex-1 bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 flex flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto p-8 space-y-6 custom-scrollbar">
          {chat.map((entry, i) => (
            <div key={i} className={`flex ${entry.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] p-5 rounded-3xl ${
                entry.role === 'user' 
                  ? 'bg-indigo-600 text-white rounded-tr-none shadow-lg shadow-indigo-600/10' 
                  : 'bg-slate-50 text-slate-800 rounded-tl-none border border-slate-100'
              }`}>
                {entry.role === 'ai' && (
                  <div className="flex items-center gap-2 mb-3 text-[10px] font-bold text-indigo-600 uppercase tracking-widest">
                    <i className="fas fa-microchip"></i> AI CONSULTANT
                  </div>
                )}
                <div className="text-sm leading-relaxed whitespace-pre-wrap font-medium">{entry.msg}</div>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-slate-50 p-5 rounded-3xl rounded-tl-none border border-slate-100 flex gap-2">
                <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce delay-75"></div>
                <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce delay-150"></div>
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        <div className="p-6 bg-slate-50/50 border-t border-slate-100">
          <form onSubmit={handleSubmit} className="relative group">
            <input 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Type your question about stock, sales or behavior..."
              className="w-full pl-6 pr-20 py-4 bg-white border border-slate-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-500/10 shadow-lg shadow-indigo-600/5 text-sm transition-all group-hover:border-indigo-300"
              disabled={isLoading}
            />
            <button 
              type="submit"
              disabled={isLoading || !query.trim()}
              className="absolute right-2 top-2 bottom-2 px-6 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all disabled:opacity-50 shadow-md active:scale-95"
            >
              <i className="fas fa-arrow-up"></i>
            </button>
          </form>
          <div className="mt-4 flex flex-wrap gap-2 justify-center">
            {[
              "Identify waste risks", 
              "Restock priority", 
              "Conversion analysis",
              "Top selling categories"
            ].map(suggestion => (
              <button 
                key={suggestion}
                onClick={() => setQuery(`Can you ${suggestion.toLowerCase()} based on current data?`)}
                className="text-[10px] font-bold text-slate-500 bg-white border border-slate-200 px-4 py-2 rounded-xl hover:border-indigo-400 hover:text-indigo-600 transition-all shadow-sm"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AiInsights;
