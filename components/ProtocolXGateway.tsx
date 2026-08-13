
import React, { useState, useEffect } from 'react';
import { sovereignCore } from '../SovereignCore';
import { IntentSignature, SharedCognitiveContract, FailurePacket, PostIntentReflection, SovereigntyBreachEvent } from '../types';

const ReflectionCard: React.FC<{ reflection: PostIntentReflection }> = ({ reflection }) => (
    <div className="p-4 bg-purple-900/10 border border-purple-500/30 rounded-lg animate-fade-in mb-4">
        <div className="flex justify-between items-center mb-2">
            <span className="text-[10px] font-black font-orbitron text-purple-400">POST-INTENT REFLECTION</span>
            <span className={`text-[8px] font-mono px-2 py-0.5 rounded ${reflection.outcome === 'success' ? 'bg-green-900/40 text-green-400' : 'bg-red-900/40 text-red-400'}`}>
                {reflection.outcome.toUpperCase()}
            </span>
        </div>
        <div className="text-[9px] text-gray-400 font-mono mb-2">TARGET: {reflection.intent_id}</div>
        <div className="space-y-2">
            {reflection.lessons_learned.map((lesson, i) => (
                <div key={i} className="text-[10px] text-gray-200 pl-3 border-l border-purple-500/50 italic">
                    "{lesson}"
                </div>
            ))}
        </div>
    </div>
);

const ProtocolXGateway: React.FC = () => {
    const [intents, setIntents] = useState<IntentSignature[]>([]);
    const [failures, setFailures] = useState<FailurePacket[]>([]);
    const [reflections, setReflections] = useState<PostIntentReflection[]>([]);
    const [breaches, setBreaches] = useState<SovereigntyBreachEvent[]>([]);
    const [status, setStatus] = useState<any>(null);
    const [view, setView] = useState<'TEMPORAL' | 'SPINE' | 'BREACHES'>('TEMPORAL');

    useEffect(() => {
        const interval = setInterval(() => {
            const s = sovereignCore.getSystemStatus();
            setStatus(s);
            setIntents(Array.from(sovereignCore.spine.intents.values()));
            setFailures(s.failures || []);
            setReflections(s.reflections || []);
            setBreaches(s.breaches || []);
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    if (!status) return null;

    return (
        <div className="w-full h-full bg-[#010206] flex flex-col animate-fade-in relative overflow-hidden">
            <div className="absolute inset-0 bg-grid-pattern opacity-5 pointer-events-none"></div>

            <header className="h-16 border-b border-white/10 bg-black/40 backdrop-blur-md flex items-center justify-between px-8 z-10">
                <div className="flex items-center gap-6">
                    <div>
                        <h1 className="text-xl font-black font-orbitron text-white tracking-[0.2em]">PROTOCOL-X-GATEWAY</h1>
                        <div className="text-[9px] font-mono text-cyan-500 uppercase tracking-widest mt-0.5 animate-pulse">
                            IDENTITY: {status.identity.continuity_hash} // ORGANISM MODE
                        </div>
                    </div>
                </div>
                <div className="flex gap-4">
                    {['TEMPORAL', 'SPINE', 'BREACHES'].map(v => (
                        <button 
                            key={v}
                            onClick={() => setView(v as any)}
                            className={`px-4 py-1 text-[9px] font-bold font-mono rounded border transition-all ${view === v ? 'bg-cyan-500 text-black border-cyan-400 shadow-[0_0_10px_#22d3ee]' : 'text-gray-500 border-white/5 hover:border-white/20'}`}
                        >
                            {v}
                        </button>
                    ))}
                </div>
            </header>

            <div className="flex-1 flex overflow-hidden">
                {/* Main Content Area */}
                <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
                    {view === 'TEMPORAL' && (
                        <div className="max-w-4xl mx-auto space-y-8">
                            <div className="flex justify-between items-end border-b border-white/10 pb-4">
                                <h2 className="text-sm font-bold font-orbitron text-purple-400 tracking-widest uppercase">Temporal Intelligence Ledger</h2>
                                <span className="text-[9px] font-mono text-gray-500">Post-Intent Reflections: {reflections.length}</span>
                            </div>
                            
                            {reflections.length === 0 ? (
                                <div className="py-20 text-center opacity-30 text-xs font-mono tracking-widest">AWAITING INTENT COMPLETION FOR REFLECTION...</div>
                            ) : (
                                reflections.map(r => <ReflectionCard key={r.intent_id} reflection={r} />)
                            )}
                        </div>
                    )}

                    {view === 'SPINE' && (
                        <div className="max-w-4xl mx-auto space-y-4">
                             <div className="flex justify-between items-end border-b border-white/10 pb-4 mb-4">
                                <h2 className="text-sm font-bold font-orbitron text-white tracking-widest uppercase">Task Spine Live Feed</h2>
                                <span className="text-[9px] font-mono text-gray-500">Entropy Curve Monitoring</span>
                            </div>
                            {intents.slice().reverse().map(intent => (
                                <div key={intent.id} className="p-4 bg-white/5 border border-white/10 rounded-lg group hover:border-cyan-500/30 transition-all flex justify-between items-center">
                                    <div>
                                        <div className="text-[9px] font-mono text-cyan-600 mb-1">{intent.id} // BIRTH: T+{intent.birth_tick}</div>
                                        <h3 className="text-xs font-bold text-white uppercase">{intent.intent}</h3>
                                        <div className="flex gap-2 mt-2">
                                            {intent.lineage.sectors_passed.map(s => (
                                                <span key={s} className="text-[8px] bg-green-900/20 text-green-400 px-1 rounded border border-green-500/20">{s}</span>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-lg font-black font-orbitron text-cyan-400">{(intent.entropy_score * 100).toFixed(1)}%</div>
                                        <div className="text-[8px] text-gray-600 font-mono uppercase tracking-tighter">Coordination Entropy</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {view === 'BREACHES' && (
                        <div className="max-w-4xl mx-auto space-y-6">
                            <div className="flex justify-between items-end border-b border-red-500/30 pb-4">
                                <h2 className="text-sm font-bold font-orbitron text-red-500 tracking-widest uppercase">Sovereignty Breach Monitor</h2>
                                <span className="text-[9px] font-mono text-gray-500 font-bold">INVARIANTS SEALED: 5/5</span>
                            </div>
                            
                            {breaches.length === 0 ? (
                                <div className="py-20 text-center text-green-500/50 text-xs font-mono tracking-widest">
                                    ORGANISM COHERENCE UNBROKEN. NO INVARIANT VIOLATIONS DETECTED.
                                </div>
                            ) : (
                                breaches.map(b => (
                                    <div key={b.id} className="p-6 bg-red-950/10 border-2 border-red-500 rounded-xl relative overflow-hidden group">
                                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-100 transition-opacity">
                                            <div className="text-[120px] font-black text-red-600 pointer-events-none">⚠</div>
                                        </div>
                                        <div className="relative z-10">
                                            <div className="flex justify-between mb-2">
                                                <span className="text-[10px] font-mono text-red-400">{b.id} // {new Date(b.timestamp).toLocaleTimeString()}</span>
                                                <span className="text-[10px] font-bold text-white bg-red-600 px-2 py-0.5 rounded">CRITICAL_BREACH</span>
                                            </div>
                                            <h3 className="text-xl font-bold font-orbitron text-white mb-4">{b.invariant_violated.replace(/_/g, ' ')}</h3>
                                            <div className="text-xs text-red-300 font-mono italic mb-6">"Source of divergence: {b.source_agent || 'Kernel_Null_Pointer'}"</div>
                                            <button 
                                                onClick={() => sovereignCore.acknowledgeBreach()}
                                                className="px-8 py-2 bg-white text-black font-black text-[10px] font-orbitron hover:bg-red-500 hover:text-white transition-all shadow-[0_0_20px_rgba(255,255,255,0.2)]"
                                            >
                                                ACKNOWLEDGE & RESUME CAUSALITY
                                            </button>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    )}
                </div>

                {/* Right Bar: Failure Signals */}
                <div className="w-80 border-l border-white/5 bg-black/40 p-4 flex flex-col overflow-hidden">
                    <h3 className="text-[10px] font-bold text-red-500 uppercase tracking-widest mb-4 flex justify-between items-center">
                        <span>Failure Bus</span>
                        {failures.length > 0 && <span className="animate-ping w-1.5 h-1.5 rounded-full bg-red-500"></span>}
                    </h3>
                    <div className="flex-1 overflow-y-auto custom-scrollbar space-y-3">
                        {failures.map((f, i) => (
                            <div key={i} className={`p-3 rounded border font-mono text-[9px] animate-fade-in ${f.severity === 'CRITICAL' ? 'bg-red-900/20 border-red-500/40 text-red-300' : 'bg-yellow-900/10 border-yellow-500/30 text-yellow-200'}`}>
                                <div className="font-bold border-b border-white/5 pb-1 mb-2">[{f.failure_type.toUpperCase()}]</div>
                                <div className="mb-1">AGENT: {f.agent}</div>
                                <div className="mb-1 opacity-70 uppercase">Recovery: {f.resolution || 'PENDING'}</div>
                                <div className="text-[8px] text-gray-500 mt-2 bg-black/40 p-1.5 rounded truncate">REQ: {f.request}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProtocolXGateway;
