
import React, { useState } from 'react';

interface TransportMapProps {
  onBack: () => void;
}

export const TransportMap: React.FC<TransportMapProps> = ({ onBack }) => {
  const [mode, setMode] = useState<'Metro' | 'Bus' | 'Maglev' | 'Taxi'>('Metro');

  return (
    <div className="relative flex h-full min-h-screen w-full flex-col overflow-hidden bg-background-dark text-white">
      {/* Top Map Area */}
      <div className="relative w-full h-[50vh] flex-shrink-0">
        <div 
          className="absolute inset-0 bg-cover bg-center" 
          style={{ 
            backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuC8dEUIbR_2VNxFi8OgW3yceD7SPxzjZyfDDPosRBp9SNpdsW5jSUDp4XRrk9K5bJ8worF81-LOJrpW5ITnSvuKsjHLk0w7cnjnFggejM8ij3kEsDh-Do1g9WA_0cXHXD4rNpO3jV4uDwIBcZXt4DehqKETfCCQ8nJLlTfpuIOLa634jGnb4HYfniFLezTw-jiIAHfnsU-Dl1OvFyRgynHqr1n85ZX4h3AITxTqn3HIebmjNccuHjLB89zjSCuSyDhbDFloOBp_tLVw')`,
            filter: 'grayscale(10%) contrast(110%) brightness(60%)'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background-dark/30 via-transparent to-background-dark/90" />
        
        {/* Header floating */}
        <div className="absolute top-12 left-4 right-4 z-20">
          <div className="bg-surface-dark/95 backdrop-blur-md rounded-xl shadow-xl border border-white/10 p-4 gap-3 flex flex-col">
            <div className="flex items-center gap-3">
               <button onClick={onBack} className="text-slate-400 hover:text-white mr-2"><span className="material-symbols-outlined">arrow_back</span></button>
               <span className="material-symbols-outlined text-primary text-[20px]">my_location</span>
               <div className="flex-1 border-b border-white/5 pb-2">
                 <p className="text-[10px] text-slate-400">Start</p>
                 <p className="text-sm font-medium">Current Location</p>
               </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-6" />
              <span className="material-symbols-outlined text-red-500 icon-filled text-[20px]">location_on</span>
              <div className="flex-1">
                <p className="text-[10px] text-slate-400">Destination</p>
                <div className="flex items-baseline gap-2">
                  <p className="text-base font-bold">The Bund (Waitan)</p>
                  <p className="text-slate-500 text-[10px]">外滩</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Sheet */}
      <div className="relative -mt-6 flex-1 bg-background-dark rounded-t-3xl shadow-[0_-8px_30px_rgba(0,0,0,0.5)] flex flex-col z-30 border-t border-white/5">
        <div className="w-full flex justify-center pt-3 pb-1">
          <div className="w-10 h-1 rounded-full bg-slate-600" />
        </div>

        <div className="px-4 py-3">
          <div className="flex h-10 w-full items-center rounded-lg bg-surface-dark p-1">
            {['Metro', 'Bus', 'Maglev', 'Taxi'].map(m => (
              <button 
                key={m}
                onClick={() => setMode(m as any)}
                className={`flex-1 h-full rounded-md flex items-center justify-center gap-1 transition-all ${mode === m ? 'bg-primary text-white' : 'text-slate-400 hover:text-white'}`}
              >
                <span className="material-symbols-outlined text-[18px]">{m === 'Metro' ? 'subway' : m === 'Bus' ? 'directions_bus' : m === 'Maglev' ? 'train' : 'local_taxi'}</span>
                <span className="text-[10px] font-bold">{m}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-4 pb-10 space-y-3">
          {mode === 'Metro' && (
            <div className="bg-surface-dark border border-white/5 rounded-xl p-4 relative overflow-hidden">
               <div className="absolute top-0 right-0 bg-green-500/20 text-green-400 text-[10px] font-bold px-2 py-0.5 rounded-bl-lg uppercase">Recommended</div>
               <div className="flex items-center justify-between mb-3">
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-bold">42</span>
                    <span className="text-sm text-slate-400">min</span>
                  </div>
                  <span className="text-lg font-bold">¥4</span>
               </div>
               <div className="flex items-center gap-2 mb-2 text-[10px] font-medium">
                  <span className="material-symbols-outlined text-slate-500 text-[16px]">directions_walk</span>
                  <div className="h-px w-3 bg-slate-600" />
                  <div className="px-2 py-0.5 rounded bg-[#83c44e] text-black">Line 2</div>
                  <div className="h-px w-3 bg-slate-600" />
                  <div className="px-2 py-0.5 rounded bg-[#C69CDE] text-black">Line 10</div>
                  <div className="h-px w-3 bg-slate-600" />
                  <span className="material-symbols-outlined text-slate-500 text-[16px]">directions_walk</span>
               </div>
            </div>
          )}

          <div className="rounded-lg border border-yellow-500/20 bg-yellow-500/5 p-3 flex gap-3 items-start mt-4">
            <span className="material-symbols-outlined text-yellow-500 text-[20px] mt-0.5">info</span>
            <div className="flex-1">
              <p className="text-yellow-100 text-xs font-bold mb-1">Navigation Tip</p>
              <p className="text-yellow-500/80 text-[10px] leading-relaxed">
                Google Maps data may be limited in Shanghai. We use local data sources for precision.
              </p>
            </div>
            <button className="text-[10px] text-yellow-500 font-bold underline">Open Amap</button>
          </div>
        </div>
      </div>
    </div>
  );
};
