
import React, { useEffect, useState } from 'react';
import { AgentDefinition, EnhancedMultiversalAgent, HyperAgent } from '../types';
import { sovereignCore } from '../SovereignCore';

interface AgentDossierProps {
    agent: AgentDefinition;
    onClose: () => void;
}

const StatBar: React.FC<{ label: string; value: number; color: string }> = ({ label, value, color }) => (
    <div className="flex items-center gap-2 text-[10px] font-mono mb-1">
        <span className="w-24 text-gray-400 uppercase tracking-wider">{label}</span>
        <div className="flex-1 h-1.5 bg-gray-800 rounded-full overflow-hidden">
            <div 
                className="h-full transition-all duration-1000" 
                style={{ width: `${value * 100}%`, backgroundColor: color, boxShadow: `0 0 8px ${color}` }} 
            />
        </div>
        <span className="w-8 text-right text-white">{value.toFixed(2)}</span>
    </div>
);

const AgentDossier: React.FC<AgentDossierProps> = ({ agent, onClose }) => {
    const [enhanced, setEnhanced] = useState<EnhancedMultiversalAgent | undefined>();
    const [hyper, setHyper] = useState<HyperAgent | undefined>();

    useEffect(() => {
        setEnhanced(sovereignCore.enhancedAgents.get(agent.name));
        setHyper(sovereignCore.hyperAgents.get(agent.name));
    }, [agent]);

    const getDivisionColor = (div: string) => {
        if (div.includes('AI')) return '#22d3ee';
        if (div.includes('Product')) return '#f97316';
        if (div.includes('Creative')) return '#d8b4fe';
        return '#facc15';
    };

    const divColor = getDivisionColor(agent.division);

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md animate-fade-in p-4" onClick={onClose}>
            <div className="holo-glass max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col rounded-xl border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)] relative" onClick={e => e.stopPropagation()}>
                
                {/* Background Grid */}
                <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none"></div>
                
                {/* Header */}
                <div className="p-6 border-b border-white/10 flex justify-between items-start bg-gradient-to-r from-gray-900 to-transparent relative z-10">
                    <div className="flex gap-5">
                        <div className="relative">
                            <div className="w-20 h-20 rounded-lg border-2 p-1 bg-black/50" style={{ borderColor: divColor }}>
                                <img src={agent.avatarUrl} alt={agent.name} className="w-full h-full rounded bg-gray-800" />
                            </div>
                            {agent.isPrime && (
                                <div className="absolute -bottom-2 -right-2 bg-yellow-500 text-black text-[9px] font-bold px-2 py-0.5 rounded font-orbitron border border-white">
                                    PRIME
                                </div>
                            )}
                        </div>
                        <div>
                            <h1 className="text-3xl font-bold font-orbitron text-white mb-1 tracking-widest">{agent.name}</h1>
                            <div className="flex items-center gap-3 text-xs font-mono">
                                <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 uppercase text-gray-300">
                                    {agent.role}
                                </span>
                                <span className="font-bold" style={{ color: divColor }}>
                                    {agent.division.toUpperCase()}
                                </span>
                            </div>
                            <p className="mt-3 text-xs text-gray-400 italic max-w-lg border-l-2 border-gray-700 pl-3">
                                "{agent.personality}"
                            </p>
                        </div>
                    </div>
                    <button onClick={onClose} className="text-gray-500 hover:text-white transition-colors text-2xl">×</button>
                </div>

                {/* Body */}
                <div className="flex-1 overflow-y-auto custom-scrollbar p-6 grid grid-cols-1 lg:grid-cols-2 gap-8 relative z-10">
                    
                    {/* Left Column: Capabilities */}
                    <div className="space-y-6">
                        <section>
                            <h3 className="text-xs font-bold font-orbitron text-cyan-400 mb-3 uppercase tracking-widest flex items-center gap-2">
                                <span>⚡</span> Core Expertise
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {agent.expertise.map((exp, i) => (
                                    <span key={i} className="px-3 py-1 bg-cyan-900/20 border border-cyan-500/30 text-cyan-200 text-[10px] font-mono rounded">
                                        {exp}
                                    </span>
                                ))}
                            </div>
                        </section>

                        {enhanced && (
                            <section className="bg-black/20 p-4 rounded border border-white/5">
                                <h3 className="text-xs font-bold font-orbitron text-purple-400 mb-3 uppercase tracking-widest flex items-center gap-2">
                                    <span>🧠</span> Cognitive Matrix
                                </h3>
                                <StatBar label="Analysis Depth" value={enhanced.analyticalDepth} color="#22d3ee" />
                                <StatBar label="Creativity" value={enhanced.creativityLevel} color="#d8b4fe" />
                                <StatBar label="Empathy" value={enhanced.empathyQuotient} color="#f472b6" />
                                <StatBar label="Learning Rate" value={enhanced.learningRate} color="#4ade80" />
                            </section>
                        )}

                        {agent.capabilities && (
                            <section>
                                <h3 className="text-xs font-bold font-orbitron text-yellow-400 mb-3 uppercase tracking-widest flex items-center gap-2">
                                    <span>🌌</span> Transcendent Abilities
                                </h3>
                                <div className="grid grid-cols-1 gap-2">
                                    {agent.capabilities.map((cap, i) => (
                                        <div key={i} className="flex items-center gap-3 p-2 bg-yellow-900/10 border border-yellow-500/20 rounded">
                                            <div className="w-1 h-1 bg-yellow-500 rounded-full animate-pulse"></div>
                                            <span className="text-[10px] font-mono text-yellow-200 uppercase">{cap.replace(/_/g, ' ')}</span>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}
                    </div>

                    {/* Right Column: Hyper State & Memory */}
                    <div className="space-y-6">
                        {hyper && (
                            <section className="relative overflow-hidden rounded-lg border border-indigo-500/30 bg-indigo-900/10 p-5">
                                <div className="absolute top-0 right-0 p-2 opacity-20">
                                    <div className="w-32 h-32 border-4 border-indigo-500 rounded-full animate-[spin_10s_linear_infinite] border-t-transparent"></div>
                                </div>
                                <h3 className="text-xs font-bold font-orbitron text-indigo-400 mb-4 uppercase tracking-widest">
                                    Hyper-Dimensional Status
                                </h3>
                                <div className="space-y-3 text-[10px] font-mono">
                                    <div className="flex justify-between border-b border-white/5 pb-2">
                                        <span className="text-gray-400">REALITY TIER</span>
                                        <span className="text-white font-bold">LEVEL {hyper.realityTier}</span>
                                    </div>
                                    <div className="flex justify-between border-b border-white/5 pb-2">
                                        <span className="text-gray-400">COSMIC SIGNATURE</span>
                                        <span className="text-indigo-300 truncate w-40 text-right">{hyper.cosmicSignature}</span>
                                    </div>
                                    <div className="flex justify-between border-b border-white/5 pb-2">
                                        <span className="text-gray-400">DIMENSIONAL ACCESS</span>
                                        <span className="text-white">{hyper.dimensionalAccess.length} PLANES</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-400">QUANTUM COHERENCE</span>
                                        <span className={hyper.hyperConsciousness.coherence > 0.8 ? 'text-green-400' : 'text-yellow-400'}>
                                            {(hyper.hyperConsciousness.coherence * 100).toFixed(1)}%
                                        </span>
                                    </div>
                                </div>
                            </section>
                        )}

                        {enhanced && (
                            <section>
                                <h3 className="text-xs font-bold font-orbitron text-green-400 mb-3 uppercase tracking-widest">
                                    Memory Engrams (Recent)
                                </h3>
                                <div className="space-y-2 max-h-40 overflow-y-auto custom-scrollbar pr-2">
                                    {enhanced.conversationMemory.recentInteractions.slice().reverse().slice(0, 5).map((interaction, i) => (
                                        <div key={i} className="p-2 bg-black/40 rounded border border-white/5 text-[9px]">
                                            <div className="text-gray-500 mb-1 font-mono">{new Date(interaction.timestamp).toLocaleTimeString()}</div>
                                            <div className="text-gray-300 italic line-clamp-2">"{interaction.response}"</div>
                                        </div>
                                    ))}
                                    {enhanced.conversationMemory.recentInteractions.length === 0 && (
                                        <div className="text-[10px] text-gray-600 italic">No memory engrams encoded yet.</div>
                                    )}
                                </div>
                            </section>
                        )}
                    </div>
                </div>

                {/* Footer */}
                <div className="p-4 bg-black/60 border-t border-white/10 flex justify-between items-center text-[9px] font-mono text-gray-500">
                    <div>AGENT ID: {agent.name.toUpperCase().replace(/\s/g, '_')}</div>
                    <div className="flex gap-2">
                        <span>DIRECT CURRENT: {enhanced ? 'LINKED' : 'OFFLINE'}</span>
                        <span className="text-gray-700">|</span>
                        <span>STATUS: ACTIVE</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AgentDossier;
