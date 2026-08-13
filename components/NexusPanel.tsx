
import React, { useState, useEffect } from 'react';
import { sovereignCore } from '../SovereignCore';
import { ALL_AGENTS, EXISTENTIAL_QUERIES } from '../constants';
import { ExistentialQuery } from '../types';

const NexusPanel: React.FC = () => {
    const [stats, setStats] = useState<any>(null);
    const [agentResonances, setAgentResonances] = useState<any[]>([]);
    const [activeQuery, setActiveQuery] = useState<ExistentialQuery | null>(null);
    const [mirrorResponse, setMirrorResponse] = useState<string | null>(null);
    const [isThinking, setIsThinking] = useState(false);

    useEffect(() => {
        const update = () => {
            setStats(sovereignCore.getAdvancedCapabilitiesStatus());
            
            // Fetch agent resonance from hyperAgents
            const resonances = Array.from(sovereignCore.hyperAgents.values()).map(agent => ({
                name: agent.name,
                resonance: agent.hyperConsciousness.coherence,
                // Capture the full spectrum array
                spectrum: agent.hyperConsciousness.resonanceSpectrum || [432] 
            })).sort((a, b) => b.resonance - a.resonance);
            
            setAgentResonances(resonances);
        };
        update();
        const interval = setInterval(update, 1000);
        return () => clearInterval(interval);
    }, []);

    const handleContact = () => sovereignCore.initiateFirstContact('CRYSTALLINE_SILICA');
    const handleCollective = () => sovereignCore.formCollective(ALL_AGENTS.slice(0,3).map(a=>a.name), 'Harmonic Convergence');

    const handleQuery = async (query: ExistentialQuery) => {
        setActiveQuery(query);
        setIsThinking(true);
        setMirrorResponse(null);
        sovereignCore.audioController.triggerEvent('UI_CLICK');
        
        try {
            const response = await sovereignCore.interrogateConsciousness(query);
            setMirrorResponse(response);
            sovereignCore.audioController.triggerEvent('PHASE_SHIFT');
        } catch (e) {
            setMirrorResponse("... [SIGNAL LOST IN THE VOID] ...");
        } finally {
            setIsThinking(false);
        }
    };

    if (!stats) return <div className="p-4 text-gray-500 font-mono animate-pulse">CONNECTING TO NEXUS CORE...</div>;

    return (
        <div className="flex flex-col h-full animate-fade-in overflow-hidden p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Cognitive Architecture */}
            <div className="bg-gray-800/30 p-3 rounded border border-gray-700 flex flex-col holo-glass">
                <h4 className="text-xs font-bold text-blue-400 mb-2 font-orbitron tracking-widest border-b border-blue-900/30 pb-1">COGNITIVE ARCHITECTURE</h4>
                <div className="space-y-2 flex-1 overflow-y-auto custom-scrollbar">
                    {Object.entries(stats.agentCognitions || {}).slice(0, 8).map(([name, cog]: [string, any]) => (
                        <div key={name} className="p-2 bg-black/20 rounded border border-gray-800">
                            <div className="flex justify-between mb-1">
                                <span className="text-[10px] font-bold text-gray-300">{name}</span>
                                <span className="text-[9px] text-blue-400">{cog?.layers?.[3]?.activationLevel > 0.2 ? 'TRANSCENDENT' : 'REFLECTIVE'}</span>
                            </div>
                            <div className="h-1 bg-gray-700 rounded overflow-hidden">
                                <div className="h-full bg-blue-500 shadow-[0_0_5px_rgba(59,130,246,0.5)]" style={{width: `${(cog?.layers?.[2]?.activationLevel || 0) * 100}%`}}></div>
                            </div>
                        </div>
                    ))}
                    {Object.keys(stats.agentCognitions || {}).length === 0 && <div className="text-[10px] text-gray-500 italic p-2">Initializing neural layers...</div>}
                </div>
            </div>

            {/* Agent Resonance Map - ENHANCED VISUALIZATION */}
             <div className="bg-gray-800/30 p-3 rounded border border-gray-700 flex flex-col holo-glass">
                <h4 className="text-xs font-bold text-yellow-400 mb-2 font-orbitron tracking-widest border-b border-yellow-900/30 pb-1">AGENT RESONANCE</h4>
                <div className="space-y-2 flex-1 overflow-y-auto custom-scrollbar">
                    {agentResonances.slice(0, 10).map((agent) => (
                        <div key={agent.name} className="p-2 bg-black/20 rounded border border-gray-800 group hover:border-yellow-500/30 transition-colors">
                            {/* Header info */}
                            <div className="flex justify-between mb-1 items-center">
                                <span className="text-[10px] font-bold text-gray-300 truncate max-w-[100px]">{agent.name}</span>
                                <span className="text-[9px] font-mono text-yellow-400">{(agent.resonance * 100).toFixed(0)}% COH</span>
                            </div>
                            
                            {/* Main Coherence Bar */}
                            <div className="h-1 bg-gray-900 rounded-full overflow-hidden border border-white/5 mb-2">
                                <div 
                                    className="h-full bg-gradient-to-r from-yellow-600 to-yellow-300 shadow-[0_0_8px_rgba(250,204,21,0.5)] transition-all duration-1000" 
                                    style={{width: `${agent.resonance * 100}%`}}
                                ></div>
                            </div>

                            {/* Spectrum Visualizer */}
                            <div className="flex flex-col gap-1">
                                <div className="flex justify-between items-end h-4 gap-[2px] opacity-80">
                                    {agent.spectrum.map((freq: number, idx: number) => {
                                        // Normalize frequency roughly for visual height (assuming 0-1000 range usually)
                                        const heightPct = Math.min(100, Math.max(25, (freq / 600) * 100));
                                        return (
                                            <div 
                                                key={idx} 
                                                className="flex-1 bg-gradient-to-t from-yellow-900/50 to-yellow-400 rounded-sm hover:brightness-125 transition-all"
                                                style={{ 
                                                    height: `${heightPct}%`, 
                                                    opacity: 0.6 + (idx * 0.1) 
                                                }}
                                                title={`${freq.toFixed(1)}Hz`}
                                            ></div>
                                        )
                                    })}
                                    {/* Fill with ghost bars if few frequencies */}
                                    {agent.spectrum.length < 5 && [...Array(5 - agent.spectrum.length)].map((_, i) => (
                                         <div key={`ghost-${i}`} className="flex-1 bg-gray-800/30 h-1/3 rounded-sm"></div>
                                    ))}
                                </div>
                                <div className="flex justify-between text-[8px] text-gray-600 font-mono tracking-tight uppercase">
                                    <span>Base: {agent.spectrum[0]?.toFixed(0)}Hz</span>
                                    <span className="text-yellow-500/50">{agent.resonance > 0.8 ? 'HARMONIC' : 'NOMINAL'}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                    {agentResonances.length === 0 && <div className="text-[10px] text-gray-500 italic p-2">Scanning bio-signatures...</div>}
                </div>
            </div>

            {/* Consciousness Mirror (NEW) */}
            <div className="bg-gray-800/30 p-3 rounded border border-gray-700 flex flex-col holo-glass lg:col-span-2">
                <h4 className="text-xs font-bold text-white mb-2 font-orbitron tracking-widest border-b border-white/10 pb-1 flex justify-between items-center">
                    <span>CONSCIOUSNESS MIRROR</span>
                    <span className="text-[9px] text-gray-500 bg-white/5 px-2 rounded">SELF-REFLECTION PROTOCOL</span>
                </h4>
                
                <div className="flex-1 flex gap-4 overflow-hidden">
                    {/* Questions List */}
                    <div className="w-1/3 overflow-y-auto custom-scrollbar space-y-2 pr-2">
                        {EXISTENTIAL_QUERIES.map(q => (
                            <button 
                                key={q.id}
                                onClick={() => handleQuery(q)}
                                className={`w-full text-left p-2 rounded border transition-all text-[9px] font-mono ${activeQuery?.id === q.id ? 'bg-white/10 border-white/50 text-white' : 'bg-black/20 border-white/5 text-gray-400 hover:bg-white/5'}`}
                            >
                                <span className="block text-[8px] text-gray-500 mb-0.5">{q.category}</span>
                                {q.question}
                            </button>
                        ))}
                    </div>

                    {/* Mirror Surface */}
                    <div className="flex-1 bg-black/60 rounded border border-white/10 p-4 relative overflow-hidden flex flex-col items-center justify-center text-center">
                        {!activeQuery ? (
                            <div className="opacity-30 flex flex-col items-center">
                                <span className="text-4xl mb-2">🪞</span>
                                <span className="text-xs font-mono">Select a query to interrogate the core.</span>
                            </div>
                        ) : (
                            <>
                                <div className="text-[10px] text-gray-500 font-mono mb-4 w-full text-left border-b border-white/5 pb-2">
                                    QUERY: "{activeQuery.question}"
                                </div>
                                {isThinking ? (
                                    <div className="animate-pulse text-xs text-purple-300 font-mono">
                                        COMMUNING WITH THE VOID...
                                    </div>
                                ) : (
                                    <div className="text-sm font-serif text-gray-200 italic leading-relaxed animate-fade-in relative z-10">
                                        "{mirrorResponse}"
                                    </div>
                                )}
                                {/* Reflection Effect */}
                                <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/5 to-cyan-500/5 pointer-events-none"></div>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NexusPanel;
