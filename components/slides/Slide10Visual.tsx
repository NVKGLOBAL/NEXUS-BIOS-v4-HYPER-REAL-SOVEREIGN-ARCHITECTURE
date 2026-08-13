
import React from 'react';

const Slide10Visual: React.FC<{ active: boolean }> = ({ active }) => {
    const roles = [
        { name: 'EPISODIC', icon: '📽️', color: 'text-cyan-400', desc: 'Real-time event streams and outcome logs.' },
        { name: 'SEMANTIC', icon: '📚', color: 'text-purple-400', desc: 'Core definitions and lore constraints.' },
        { name: 'PROCEDURAL', icon: '⚙️', color: 'text-orange-400', desc: 'Standard Operating Procedures for all agents.' },
        { name: 'STRATEGIC', icon: '🏛️', color: 'text-yellow-400', desc: 'Deep-time objectives and philosophical foundations.' }
    ];

    return (
        <div className={`w-full h-full relative bg-[#050508] flex items-center justify-center p-8 transition-opacity duration-1000 ${active ? 'opacity-100' : 'opacity-0'}`}>
            <div className="max-w-5xl w-full flex flex-col gap-12">
                <div className="text-center">
                    <h2 className="text-xs font-bold font-mono text-gray-500 tracking-[0.6em] uppercase mb-4">Phase 10</h2>
                    <h1 className="text-5xl font-bold font-orbitron text-white tracking-widest">MEMORY SPECIALIZATION</h1>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {roles.map(role => (
                        <div key={role.name} className="p-8 bg-black border border-white/5 rounded-lg group hover:border-white/20 transition-all hover:-translate-y-2">
                            <div className="text-4xl mb-6 grayscale group-hover:grayscale-0 transition-all">{role.icon}</div>
                            <h3 className={`text-xl font-bold font-orbitron mb-3 tracking-widest ${role.color}`}>{role.name}</h3>
                            <p className="text-xs text-gray-500 font-mono leading-relaxed">{role.desc}</p>
                            <div className="mt-6 w-full h-0.5 bg-gray-900 overflow-hidden">
                                <div className={`h-full animate-pulse`} style={{ width: '70%', backgroundColor: 'currentColor' }}></div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="text-center text-[10px] font-mono text-gray-600 uppercase tracking-widest">
                    AKASHIC INTEGRITY: 100% // RETRIEVAL TIME: 0.002ms
                </div>
            </div>
        </div>
    );
};

export default Slide10Visual;
