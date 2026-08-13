
import React, { useState, useEffect } from 'react';
import { sovereignCore } from '../SovereignCore';
import { OrchestrationPlan } from '../types';

const PlansPanel: React.FC = () => {
    const [activePlans, setActivePlans] = useState<OrchestrationPlan[]>([]);

    useEffect(() => {
        const updatePlans = () => {
            setActivePlans(sovereignCore.orchestrator.getActivePlans());
        };
        
        updatePlans(); // Initial fetch
        const interval = setInterval(updatePlans, 1000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="flex flex-col h-full animate-fade-in p-6 overflow-hidden bg-gray-950/50">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-black/40 p-5 rounded-lg border border-blue-900/30 mb-6 backdrop-blur-md shadow-lg">
                 <div>
                     <h2 className="text-xl font-orbitron font-bold text-blue-400 tracking-widest uppercase flex items-center gap-3 text-glow">
                         <span className="text-2xl animate-pulse">📋</span> Orchestration Matrix
                     </h2>
                     <p className="text-xs text-blue-300/60 font-mono mt-1 tracking-wider">MANAGE AUTONOMOUS AGENT STRATEGIES</p>
                 </div>
                 <div className="flex gap-3 mt-4 md:mt-0">
                     <button 
                        onClick={() => sovereignCore.orchestrator.createPlan("Optimize Neural Lattice", ["meta-orchestration", "optimization"], "HIGH")}
                        className="px-5 py-2 bg-blue-900/20 border border-blue-500/30 text-xs text-blue-300 rounded hover:bg-blue-800/40 hover:border-blue-400 transition-all font-mono shadow-[0_0_15px_rgba(59,130,246,0.1)] uppercase tracking-wider font-bold"
                     >
                         + OPTIMIZE LATTICE
                     </button>
                     <button 
                        onClick={() => sovereignCore.orchestrator.createPlan("Construct Void Pylons", ["fabrication", "reality_engineering"], "CRITICAL")}
                        className="px-5 py-2 bg-red-900/20 border border-red-500/30 text-xs text-red-300 rounded hover:bg-red-800/40 hover:border-red-400 transition-all font-mono shadow-[0_0_15px_rgba(239,68,68,0.1)] uppercase tracking-wider font-bold"
                     >
                         + INIT CONSTRUCTION
                     </button>
                 </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 overflow-y-auto custom-scrollbar pr-2 pb-20">
                {activePlans.length === 0 ? (
                    <div className="col-span-full flex flex-col items-center justify-center py-40 opacity-40">
                        <div className="w-24 h-24 border-2 border-dashed border-gray-700 rounded-full flex items-center justify-center mb-6">
                            <div className="text-4xl grayscale opacity-50">💠</div>
                        </div>
                        <div className="text-sm font-mono text-gray-500 tracking-[0.3em] uppercase font-bold">No Active Strategies</div>
                        <div className="text-xs text-gray-600 mt-2">System awaiting directive inputs...</div>
                    </div>
                ) : (
                    activePlans.map(plan => (
                        <div key={plan.id} className="holo-glass p-5 rounded-lg border-t-4 border-blue-500 flex flex-col gap-4 group hover:bg-white/5 transition-all relative overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-blue-900/20">
                            <div className="flex justify-between items-start z-10">
                                <h3 className="text-sm font-bold text-white font-orbitron leading-tight max-w-[70%] tracking-wide">{plan.goal}</h3>
                                <span className={`text-[9px] px-2 py-1 rounded font-bold border tracking-wider ${
                                    plan.priority === 'CRITICAL' ? 'border-red-500 text-red-400 bg-red-900/20' : 
                                    plan.priority === 'HIGH' ? 'border-orange-500 text-orange-400 bg-orange-900/20' : 
                                    'border-blue-500 text-blue-400 bg-blue-900/20'
                                }`}>
                                    {plan.priority}
                                </span>
                            </div>
                            
                            <div className="space-y-2 z-10">
                                <div className="flex justify-between text-[10px] text-gray-400 font-mono uppercase tracking-tight">
                                    <span>STATUS PROTOCOL</span>
                                    <span className={plan.status === 'ACTIVE' ? 'text-green-400 animate-pulse font-bold' : 'text-gray-500'}>{plan.status}</span>
                                </div>
                                <div className="h-2 w-full bg-gray-800 rounded-full overflow-hidden border border-white/5">
                                    <div className="h-full bg-gradient-to-r from-blue-600 via-cyan-500 to-white transition-all duration-1000 shadow-[0_0_15px_rgba(59,130,246,0.6)]" style={{width: `${plan.progress}%`}}></div>
                                </div>
                            </div>

                            <div className="mt-auto z-10 pt-3 border-t border-white/5">
                                <div className="text-[9px] text-gray-500 font-mono mb-2 uppercase tracking-wider flex justify-between items-center">
                                    <span>Operatives</span>
                                    <span className="text-gray-600">{plan.assignedAgents.size} UNIT(S)</span>
                                </div>
                                <div className="flex flex-wrap gap-1.5">
                                    {Array.from(plan.assignedAgents).map(agentId => (
                                        <span key={agentId} className="text-[9px] px-2 py-1 bg-black/60 border border-white/10 rounded text-cyan-200 font-mono hover:border-cyan-500/50 transition-colors cursor-default">
                                            {agentId}
                                        </span>
                                    ))}
                                    {plan.assignedAgents.size === 0 && <span className="text-[9px] text-gray-600 italic">Pending allocation...</span>}
                                </div>
                            </div>
                            
                            {/* Decorative Background Number */}
                            <div className="absolute -right-4 -bottom-8 text-[100px] opacity-[0.03] text-blue-500 font-orbitron font-bold pointer-events-none select-none">
                                {plan.progress.toFixed(0)}
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default PlansPanel;
