
import React, { useRef, useState, useEffect } from 'react';
import { Product } from '../types';

interface Props {
  products: Product[];
}

const LiveFeed: React.FC<Props> = ({ products }) => {
  const [isCctvActive, setIsCctvActive] = useState(false);
  const [logs, setLogs] = useState<{msg: string, time: string, type: 'info' | 'alert' | 'system'}[]>([]);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  
  // Dynamic detections
  const [detections, setDetections] = useState([
    { id: 1, label: 'Customer_042', x: 150, y: 180, w: 120, h: 240, color: '#6366f1' },
    { id: 2, label: 'Shelf_Dairy_A1', x: 400, y: 120, w: 200, h: 300, color: '#10b981' },
    { id: 3, label: 'Item_Pick_Detected', x: 450, y: 200, w: 50, h: 50, color: '#f59e0b', active: false },
  ]);

  const toggleCctv = async () => {
    if (isCctvActive) {
      if (videoRef.current?.srcObject) {
        (videoRef.current.srcObject as MediaStream).getTracks().forEach(t => t.stop());
      }
      setIsCctvActive(false);
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setIsCctvActive(true);
        addLog('Neural Network Layer Synchronized', 'system');
        addLog('Camera 01 - Primary Aisle Feed Active', 'info');
      }
    } catch (err) {
      alert("Please allow camera access to use Live AI Vision.");
    }
  };

  const addLog = (msg: string, type: 'info' | 'alert' | 'system') => {
    setLogs(prev => [{ msg, time: new Date().toLocaleTimeString(), type }, ...prev].slice(0, 10));
  };

  useEffect(() => {
    if (!isCctvActive) return;

    const interval = setInterval(() => {
      const rand = Math.random();
      if (rand > 0.96) {
        const randomProduct = products[Math.floor(Math.random() * products.length)];
        addLog(`Intent Detected: ${randomProduct.name}`, 'alert');
        // Flash the item pick box
        setDetections(prev => prev.map(d => d.id === 3 ? { ...d, active: true } : d));
        setTimeout(() => {
          setDetections(prev => prev.map(d => d.id === 3 ? { ...d, active: false } : d));
        }, 1500);
      } else if (rand > 0.92) {
        addLog('Customer Movement Tracked: Zone B', 'info');
      }
      
      // Real-time jitter for bounding boxes
      setDetections(prev => prev.map(d => ({
        ...d,
        x: d.x + (Math.random() - 0.5) * 1.5,
        y: d.y + (Math.random() - 0.5) * 1.5
      })));
    }, 1200);

    return () => clearInterval(interval);
  }, [isCctvActive, products]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      if (isCctvActive) {
        // Draw HUD scanlines
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
        ctx.lineWidth = 1;
        for (let i = 0; i < canvas.height; i += 4) {
          ctx.beginPath();
          ctx.moveTo(0, i);
          ctx.lineTo(canvas.width, i);
          ctx.stroke();
        }

        detections.forEach(det => {
          if (det.id === 3 && !det.active) return;

          ctx.strokeStyle = det.color;
          ctx.lineWidth = 2;
          ctx.setLineDash(det.id === 2 ? [10, 5] : []);
          
          // Draw corners for more "pro" look
          const length = 20;
          const { x, y, w, h } = det;
          
          // Corner drawing logic
          ctx.beginPath();
          ctx.moveTo(x, y + length); ctx.lineTo(x, y); ctx.lineTo(x + length, y);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(x + w - length, y); ctx.lineTo(x + w, y); ctx.lineTo(x + w, y + length);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(x + w, y + h - length); ctx.lineTo(x + w, y + h); ctx.lineTo(x + w - length, y + h);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(x + length, y + h); ctx.lineTo(x, y + h); ctx.lineTo(x, y + h - length);
          ctx.stroke();
          
          // Background fill for label
          ctx.fillStyle = det.color;
          ctx.fillRect(x, y - 22, 110, 22);
          
          ctx.fillStyle = 'white';
          ctx.font = 'bold 10px Inter';
          ctx.fillText(det.label, x + 6, y - 8);
        });
      }
      requestAnimationFrame(render);
    };

    const animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [detections, isCctvActive]);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Visual Intelligence</h2>
          <p className="text-slate-500">Real-time object detection and behavioral mapping</p>
        </div>
        <button 
          onClick={toggleCctv}
          className={`px-8 py-3 rounded-2xl font-black text-sm uppercase tracking-widest transition-all shadow-xl active:scale-95 ${
            isCctvActive 
              ? 'bg-red-500 hover:bg-red-600 text-white shadow-red-500/20' 
              : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-600/20'
          }`}
        >
          {isCctvActive ? (
            <span className="flex items-center gap-3"><i className="fas fa-power-off"></i> TERMINATE SYSTEM</span>
          ) : (
            <span className="flex items-center gap-3"><i className="fas fa-bolt"></i> INITIALIZE VISION</span>
          )}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3 relative aspect-video bg-slate-950 rounded-3xl overflow-hidden shadow-2xl border-2 border-slate-800">
          {!isCctvActive && (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-700 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-slate-900 to-black z-10">
              <i className="fas fa-eye-slash text-7xl mb-6 opacity-20"></i>
              <div className="text-center">
                <p className="text-lg font-black uppercase tracking-widest text-slate-500 mb-2">Feed Secure / Encryption Enabled</p>
                <p className="text-xs font-medium text-slate-600">Click initialize to start AI monitoring session</p>
              </div>
            </div>
          )}
          <video 
            ref={videoRef} 
            autoPlay 
            playsInline 
            muted 
            className="w-full h-full object-cover brightness-[0.6] contrast-[1.1] grayscale-[0.3]"
          />
          <canvas 
            ref={canvasRef} 
            width={1280} 
            height={720} 
            className="absolute inset-0 w-full h-full pointer-events-none z-20"
          />
          
          {/* HUD Overlay */}
          <div className="absolute top-6 left-6 flex items-center gap-3 z-30">
            <div className="bg-red-600 text-white px-3 py-1 rounded-full text-[10px] font-black animate-pulse flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-white"></span> LIVE_FEED
            </div>
            <div className="bg-slate-900/80 backdrop-blur-md text-white/70 px-3 py-1 rounded-full text-[10px] font-bold border border-white/10">
              ISO_400 // F2.8 // 60FPS
            </div>
          </div>
          
          <div className="absolute bottom-6 right-6 font-mono text-white/30 text-[10px] z-30 flex flex-col items-end">
            <div>SEC_01_SOUTH_AISLE</div>
            <div>{new Date().toISOString()}</div>
          </div>
        </div>

        <div className="bg-slate-900 rounded-3xl p-8 text-white border border-slate-800 flex flex-col shadow-2xl shadow-indigo-950/20">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-black text-xs uppercase tracking-widest flex items-center gap-3">
              <i className="fas fa-terminal text-indigo-500"></i> Event Stream
            </h3>
            <span className="text-[10px] font-black text-indigo-400 bg-indigo-500/10 px-2 py-1 rounded">OS_X1</span>
          </div>
          
          <div className="flex-1 space-y-4 overflow-y-auto pr-2 custom-scrollbar max-h-[400px]">
            {logs.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center opacity-20">
                <i className="fas fa-inbox text-4xl mb-3"></i>
                <p className="text-[10px] font-bold uppercase tracking-widest">Awaiting Data</p>
              </div>
            ) : (
              logs.map((log, i) => (
                <div key={i} className={`p-4 rounded-2xl border-l-2 ${
                  log.type === 'system' ? 'border-indigo-500 bg-indigo-500/5' : 
                  log.type === 'alert' ? 'border-amber-500 bg-amber-500/5' : 'border-slate-700 bg-slate-800/50'
                }`}>
                  <div className="flex justify-between text-[10px] font-black mb-2 tracking-tighter">
                    <span className={log.type === 'alert' ? 'text-amber-500' : 'text-slate-500'}>{log.type.toUpperCase()}</span>
                    <span className="text-slate-600">{log.time}</span>
                  </div>
                  <div className="text-xs font-semibold leading-relaxed">{log.msg}</div>
                </div>
              ))
            )}
          </div>

          <div className="mt-8 p-6 bg-slate-800/30 rounded-2xl border border-slate-700/50">
            <h4 className="text-[10px] font-black text-slate-500 uppercase mb-4 tracking-widest">Hardware Metrics</h4>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-[10px] font-bold mb-1.5">
                  <span>AI_CPU_LOAD</span>
                  <span className="text-indigo-400">42%</span>
                </div>
                <div className="h-1 w-full bg-slate-700 rounded-full overflow-hidden">
                  <div className="h-full bg-indigo-500 w-[42%]"></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-[10px] font-bold mb-1.5">
                  <span>LATENCY</span>
                  <span className="text-green-500">12ms</span>
                </div>
                <div className="h-1 w-full bg-slate-700 rounded-full overflow-hidden">
                  <div className="h-full bg-green-500 w-[12%]"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveFeed;
