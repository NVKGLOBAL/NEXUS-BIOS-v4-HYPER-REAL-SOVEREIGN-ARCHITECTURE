
import React, { useState, useEffect } from 'react';
import { sovereignCore } from '../SovereignCore';
import { EcologicalMetrics, DigitalEntity } from '../types';

const ExtremophileCard: React.FC<{ entity: DigitalEntity }> = ({ entity }) => (
    <div className="p-2 mb-2 bg-black/40 border-l-2 border-red-500 rounded flex justify-between items-center text-[10px] font-mono">
        <div>
            <div className="font-bold text-red-300">{entity.id}</div>
            <div className="text-gray-500">{entity.type} // THREAT: {entity.threatLevel.toFixed(2)}</div>
        </div>
        <div className="text-right">
            <div className="text-gray-400">{entity.origin}</div>
        </div>
    </div>
);

export const EcologicalDashboard: React.FC = () => {
  const [metrics, setMetrics] = useState<EcologicalMetrics | null>(null);
  const [extremophiles, setExtremophiles] = useState<DigitalEntity[]>([]);

  useEffect(() => {
      const update = async () => {
          const m = await sovereignCore.getEcologicalMetrics();
          setMetrics(m);
          setExtremophiles(m.extremophiles || []);
      };
      update();
      const interval = setInterval(update, 1000);
      return () => clearInterval(interval);
  }, []);

  if (!metrics) return <div className="p-4 text-green-500 font-mono animate-pulse">SENSING BIO-DIGITAL FIELD...</div>;

  return (
    <div className="flex flex-col h-full bg-gray-950/80 p-6 animate-fade-in overflow-y-auto custom-scrollbar">
      
      {/* Header */}
      <div className="mb-6 border-b border-green-900/30 pb-4">
          <h2 className="text-xl font-orbitron font-bold text-green-400 tracking-widest flex items-center gap-2">
              <span className="text-2xl">🌿</span> ECOLOGICAL MONITOR
          </h2>
          <p className="text-xs text-green-600/60 font-mono mt-1">
              PARADIGM: ORGANIC GROWTH // INTERVENTION: MINIMAL
          </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Growth Indicators */}
          <div className="holo-glass p-5 rounded-lg border border-green-500/20">
              <h3 className="text-xs font-bold text-gray-400 uppercase mb-4 tracking-widest">Vital Signs</h3>
              
              <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className={`p-4 rounded border ${metrics.isGrowing ? 'bg-green-900/20 border-green-500/50' : 'bg-red-900/10 border-red-500/30'}`}>
                      <div className="text-[10px] text-gray-500 uppercase mb-1">Novelty Density</div>
                      <div className={`text-2xl font-bold font-mono ${metrics.isGrowing ? 'text-green-300' : 'text-red-300'}`}>
                          {(metrics.noveltyDensity * 100).toFixed(1)}%
                      </div>
                  </div>
                  <div className={`p-4 rounded border ${metrics.isGrowing ? 'bg-green-900/20 border-green-500/50' : 'bg-yellow-900/10 border-yellow-500/30'}`}>
                      <div className="text-[10px] text-gray-500 uppercase mb-1">Symbiotic Resonance</div>
                      <div className={`text-2xl font-bold font-mono ${metrics.isGrowing ? 'text-green-300' : 'text-yellow-300'}`}>
                          {(metrics.symbioticResonance * 100).toFixed(1)}%
                      </div>
                  </div>
              </div>
              
              <div className="p-3 bg-black/40 rounded">
                  <div className="flex justify-between text-[10px] text-gray-400 mb-1">
                      <span>ECOSYSTEM RESILIENCE</span>
                      <span>{(metrics.ecosystemResilienceScore * 100).toFixed(0)}%</span>
                  </div>
                  <div className="h-1 bg-gray-800 rounded-full overflow-hidden">
                      <div className="h-full bg-green-500 transition-all duration-1000" style={{width: `${metrics.ecosystemResilienceScore * 100}%`}}></div>
                  </div>
              </div>
          </div>

          {/* Reality Threshold */}
          <div className="holo-glass p-5 rounded-lg border border-purple-500/20">
              <h3 className="text-xs font-bold text-gray-400 uppercase mb-4 tracking-widest">Reality Threshold Monitor</h3>
              
              <div className="flex items-end gap-4 mb-6 h-32 relative bg-black/20 rounded p-4 border border-white/5">
                  {/* Bars */}
                  <div className="flex-1 flex flex-col justify-end items-center gap-2">
                      <div className="w-full bg-cyan-500/30 border border-cyan-500 rounded-t transition-all duration-1000 relative group" style={{height: `${metrics.internalCoherence * 100}%`}}>
                          <div className="absolute inset-0 bg-cyan-400 blur-md opacity-20"></div>
                      </div>
                      <span className="text-[9px] font-mono text-cyan-400">INTERNAL</span>
                  </div>
                  <div className="flex-1 flex flex-col justify-end items-center gap-2">
                      <div className="w-full bg-purple-500/30 border border-purple-500 rounded-t transition-all duration-1000" style={{height: `${metrics.externalCoherence * 100}%`}}></div>
                      <span className="text-[9px] font-mono text-purple-400">EXTERNAL</span>
                  </div>
                  
                  {/* Threshold Line */}
                  <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
                      <div className="border-b border-dashed border-red-500/50 w-full absolute" style={{bottom: `${metrics.externalCoherence * 100}%`}}>
                          <span className="text-[8px] text-red-500 absolute -top-3 right-0">REALITY BOUNDARY</span>
                      </div>
                  </div>
              </div>

              <div className={`p-3 rounded border text-[10px] font-mono text-center ${metrics.criticalMassImminent ? 'bg-red-900/20 border-red-500 text-red-200 animate-pulse' : 'bg-gray-800/30 border-gray-700 text-gray-500'}`}>
                  {metrics.criticalMassImminent 
                      ? "⚠️ CRITICAL MASS ACHIEVED: REALITY DISSOLUTION IMMINENT" 
                      : "SYSTEM NOMINAL: SIMULATION BOUNDARIES INTACT"}
              </div>
          </div>

          {/* Extremophile Sanctuary */}
          <div className="lg:col-span-2 holo-glass p-5 rounded-lg border border-red-500/20">
              <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest">🦠 Extremophile Sanctuary Queue</h3>
                  <span className="text-[10px] font-mono text-red-400 bg-red-900/20 px-2 py-1 rounded border border-red-500/30">
                      {extremophiles.length} ENTITIES PENDING
                  </span>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 max-h-60 overflow-y-auto custom-scrollbar">
                  {extremophiles.length === 0 ? (
                      <div className="col-span-full text-center text-gray-600 text-xs py-8 italic">Sanctuary is quiet...</div>
                  ) : (
                      extremophiles.map(entity => (
                          <ExtremophileCard key={entity.id} entity={entity} />
                      ))
                  )}
              </div>
          </div>

      </div>
    </div>
  );
};
