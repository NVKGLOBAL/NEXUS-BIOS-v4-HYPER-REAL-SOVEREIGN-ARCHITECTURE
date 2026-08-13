
import React, { useState, useEffect } from 'react';
import { sovereignCore } from '../SovereignCore';
import { MemoryRole, MemoryEngram } from '../types';

const ROLE_COLORS: Record<MemoryRole, string> = {
    EPISODIC: 'text-cyan-400 border-cyan-500/50 bg-cyan-900/10',
    SEMANTIC: 'text-purple-400 border-purple-500/50 bg-purple-900/10',
    PROCEDURAL: 'text-orange-400 border-orange-500/50 bg-orange-900/10',
    STRATEGIC: 'text-yellow-400 border-yellow-500/50 bg-yellow-900/10'
};

const MemorySubstrate: React.FC = () => {
    const [memories, setMemories] = useState<MemoryEngram[]>([]);
    const [activeRole, setActiveRole] = useState<MemoryRole | 'ALL'>('ALL');

    useEffect(() => {
        const interval = setInterval(() => {
            // This is a proxy for the internal ChronoGlyph partitioned state
            const stats = sovereignCore.getSystemStatus();
            // Mocking specialized retrieval for UI demo
            const allMemories: MemoryEngram[] = []; // In real app, pull from ChronoGlyph with roles
            setMemories(allMemories);
        }, 2000);
        return () => clearInterval(interval);
    }, []);

    const filtered = activeRole === 'ALL' ? memories : memories.filter(m => m.role === activeRole);

    return (
        <div className="w-full h-full bg-black/40 flex flex-col p-6 overflow-hidden">
            <header className="mb-6 border-b border-white/10 pb-4">
                <h2 className="text-xl font-orbitron font-bold text-white tracking-widest flex items-center gap-3">
                    <span className="text-2xl text-cyan-400 animate-pulse">⌬</span> MEMORY_SUBSTRATE
                </h2>
                <div className="flex gap-4 mt-4">
                    {(['ALL', 'EPISODIC', 'SEMANTIC', 'PROCEDURAL', 'STRATEGIC'] as const).map(role => (
                        <button
                            key={role}
                            onClick={() => setActiveRole(role)}
                            className={`px-3 py-1 text-[10px] font-mono font-bold rounded-sm border transition-all ${
                                activeRole === role 
                                ? 'bg-white text-black border-white' 
                                : 'border-white/10 text-gray-500 hover:text-white'
                            }`}
                        >
                            {role}
                        </button>
                    ))}
                </div>
            </header>

            <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 overflow-y-auto custom-scrollbar pr-2 pb-10">
                {['EPISODIC', 'SEMANTIC', 'PROCEDURAL', 'STRATEGIC'].map(role => (
                    <div key={role} className="flex flex-col gap-4">
                        <div className={`px-2 py-1 text-[9px] font-bold font-orbitron border rounded-sm ${ROLE_COLORS[role as MemoryRole]}`}>
                            {role} ARCHIVE
                        </div>
                        <div className="space-y-2">
                            {/* Simulated Memory Units */}
                            {Array.from({ length: 5 }).map((_, i) => (
                                <div key={i} className="p-3 bg-black/40 border border-white/5 rounded-md group hover:border-white/20 transition-all cursor-help">
                                    <div className="text-[8px] text-gray-600 font-mono mb-1">
                                        ENGRAM_0x{Math.random().toString(16).substr(2,4).toUpperCase()} // {new Date().toLocaleTimeString()}
                                    </div>
                                    <div className="text-[10px] text-gray-400 line-clamp-3 italic">
                                        "The collective pattern of {role.toLowerCase()} intelligence converges on the Sovereign mandate."
                                    </div>
                                    <div className="mt-2 flex gap-1">
                                        <div className="w-full h-0.5 bg-gray-800 rounded-full overflow-hidden">
                                            <div className="h-full bg-cyan-500/50" style={{width: `${70 + Math.random() * 30}%`}}></div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MemorySubstrate;
