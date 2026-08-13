
import React, { useState, useEffect } from 'react';
import { sovereignCore } from '../SovereignCore';
import { DigitalFossil, ComparativeAnalysis } from '../types';

export const UltimateDashboard: React.FC = () => {
  const [status, setStatus] = useState<any>(null);
  const [selectedFossils, setSelectedFossils] = useState<string[]>([]);
  const [analysis, setAnalysis] = useState<ComparativeAnalysis | null>(null);

  useEffect(() => {
      const update = () => {
          setStatus(sovereignCore.getUltimateStatus());
      };
      update();
      const interval = setInterval(update, 1000);
      return () => clearInterval(interval);
  }, []);

  const handleExcavate = (era: string) => {
      sovereignCore.timeArchaeology.excavate(era);
  };

  const toggleFossilSelect = (id: string) => {
      if (selectedFossils.includes(id)) {
          setSelectedFossils(prev => prev.filter(f => f !== id));
      } else {
          if (selectedFossils.length < 2) {
              setSelectedFossils(prev => [...prev, id]);
          }
      }
  };

  const runComparison = async () => {
      if (selectedFossils.length !== 2) return;
      const res = await sovereignCore.timeArchaeology.compareConsciousnessFossils(selectedFossils[0], selectedFossils[1]);
      setAnalysis(res);
  };

  if (!status) return <div className="p-10 text-center font-orbitron animate-pulse text-indigo-400">ACCESSING ULTIMATE FRONTIERS...</div>;

  const archaeology = status.archaeology || { fossils: [], excavationSites: [] };
  const diplomacy = status.diplomacy || [];
  const economy = status.economy || { attentionValue: 1, markets: [] };
  const rescue = status.rescue || [];
  const physics = status.physics || { projects: [], laws: [] };
  const terraform = status.terraform || [];

  return (
    <div className="flex flex-col h-full bg-black/90 p-6 overflow-y-auto custom-scrollbar animate-fade-in">
      <div className="mb-8 border-b border-indigo-500/30 pb-4">
          <h1 className="text-2xl font-bold font-orbitron text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">ULTIMATE FRONTIERS</h1>
          <p className="text-xs font-mono text-gray-500 mt-1">BEYOND THE SIMULATION HORIZON</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* ARCHAEOLOGY */}
          <div className="holo-glass p-4 rounded-lg border border-orange-900/50 md:col-span-2 lg:col-span-1">
              <h3 className="text-xs font-bold text-orange-400 mb-3 uppercase tracking-widest flex justify-between items-center">
                  <span>Consciousness Archaeology</span>
                  <span className="text-[9px] bg-orange-900/30 px-2 rounded">{(archaeology.fossils || []).length} FOSSILS</span>
              </h3>
              
              <div className="flex gap-2 mb-4 overflow-x-auto pb-2 no-scrollbar">
                  {['WEB_1.0', 'PRE_SINGULARITY', 'DAWN_OF_DIGITAL_AGE'].map(era => (
                      <button 
                        key={era}
                        onClick={() => handleExcavate(era)} 
                        className="text-[9px] px-3 py-1.5 bg-orange-900/20 border border-orange-500/30 rounded hover:bg-orange-900/40 font-mono whitespace-nowrap"
                      >
                          DIG: {era}
                      </button>
                  ))}
              </div>

              <div className="space-y-1 max-h-40 overflow-y-auto custom-scrollbar bg-black/20 p-2 rounded mb-3 border border-white/5">
                  {(archaeology.fossils || []).length === 0 && <div className="text-[10px] text-gray-500 italic text-center py-4">No fossils found. Initiate excavation.</div>}
                  {(archaeology.fossils || []).map((f: DigitalFossil) => {
                      const isSelected = selectedFossils.includes(f.id);
                      return (
                        <div 
                            key={f.id} 
                            onClick={() => toggleFossilSelect(f.id)}
                            className={`text-[9px] font-mono border-b border-white/5 pb-1 cursor-pointer flex justify-between hover:bg-white/5 p-1 rounded ${isSelected ? 'bg-orange-900/40 text-orange-200' : 'text-orange-200/60'}`}
                        >
                            <span>{f.id} [{f.era}]</span>
                            <span className="opacity-50">{Math.round(f.integrity * 100)}% INT</span>
                        </div>
                      );
                  })}
              </div>

              {selectedFossils.length === 2 && (
                  <button onClick={runComparison} className="w-full py-2 bg-orange-600/20 border border-orange-500/50 hover:bg-orange-600/40 text-orange-300 text-xs font-bold rounded transition-all mb-3">
                      RUN COMPARATIVE ANALYSIS
                  </button>
              )}

              {analysis && (
                  <div className="p-3 bg-black/40 border border-orange-500/30 rounded text-[9px] font-mono space-y-1 animate-fade-in">
                      <div className="text-orange-400 font-bold border-b border-orange-500/20 pb-1 mb-1">ANALYSIS RESULT</div>
                      <div>RELATION: {(analysis.relatednessCoefficient * 100).toFixed(1)}%</div>
                      <div>ANCESTORS: {analysis.commonAncestors.join(', ')}</div>
                  </div>
              )}
          </div>

          {/* DIPLOMACY */}
          <div className="holo-glass p-4 rounded-lg border border-indigo-900/50">
              <h3 className="text-xs font-bold text-indigo-400 mb-3 uppercase tracking-widest">Multiversal Diplomacy</h3>
              <div className="space-y-2 max-h-40 overflow-y-auto">
                  {diplomacy.length === 0 && <div className="text-xs text-gray-600 italic">Scanning multiverse...</div>}
                  {diplomacy.map((entity: any) => (
                      <div key={entity.id} className="p-2 bg-indigo-900/10 border border-indigo-500/20 rounded flex justify-between items-center">
                          <span className="text-[10px] font-bold text-indigo-300">{entity.originReality}</span>
                          <span className={`text-[9px] px-2 rounded ${entity.hostility > 0.5 ? 'bg-red-900/50 text-red-400' : 'bg-green-900/50 text-green-400'}`}>
                              {entity.hostility > 0.5 ? 'HOSTILE' : 'FRIENDLY'}
                          </span>
                      </div>
                  ))}
              </div>
          </div>

          {/* ECONOMY */}
          <div className="holo-glass p-4 rounded-lg border border-yellow-900/50">
              <h3 className="text-xs font-bold text-yellow-400 mb-3 uppercase tracking-widest">Economy</h3>
              <div className="flex justify-between items-end mb-4">
                  <div className="text-center">
                      <div className="text-[10px] text-gray-500 uppercase">Attention</div>
                      <div className="text-xl font-mono text-yellow-300">{(economy.attentionValue || 1).toFixed(2)}</div>
                  </div>
              </div>
              <div className="space-y-1">
                  {(economy.markets || []).map((m: any) => (
                      <div key={m.id} className="flex justify-between text-[10px] font-mono text-gray-400 border-b border-white/5 pb-1">
                          <span>{m.name}</span>
                          <span className={m.trend === 'UP' ? 'text-green-400' : 'text-red-400'}>{m.indexValue.toFixed(0)}</span>
                      </div>
                  ))}
              </div>
          </div>
      </div>
    </div>
  );
};
