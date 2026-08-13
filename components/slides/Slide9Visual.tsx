
import React from 'react';

const Slide9Visual: React.FC<{ active: boolean }> = ({ active }) => {
    return (
        <div className={`w-full h-full relative bg-black flex items-center justify-center p-8 transition-opacity duration-1000 ${active ? 'opacity-100' : 'opacity-0'}`}>
            <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                
                <div className="h-[500px] relative">
                    {/* Vertical "Spine" Visual */}
                    <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-purple-500 to-transparent -translate-x-1/2"></div>
                    <div className="flex flex-col h-full justify-between items-center relative z-10">
                        {[1, 2, 3, 4, 5].map(i => (
                            <div key={i} className="flex items-center gap-8 w-full group">
                                <div className="flex-1 text-right text-xs font-mono text-gray-500 group-hover:text-purple-400 transition-colors uppercase">
                                    Strategic_Layer_{i}
                                </div>
                                <div className="w-10 h-10 rounded-full border-2 border-purple-500 bg-black flex items-center justify-center text-purple-400 font-bold group-hover:bg-purple-500 group-hover:text-black transition-all">
                                    {i}
                                </div>
                                <div className="flex-1 text-left text-xs font-mono text-gray-500 group-hover:text-purple-400 transition-colors uppercase">
                                    Execution_Node_{i}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="flex flex-col gap-6">
                    <h2 className="text-sm font-bold font-mono text-purple-500 tracking-[0.5em] uppercase">Architecture</h2>
                    <h1 className="text-5xl font-bold font-orbitron text-white tracking-wide leading-tight">
                        THE TASK SPINE
                    </h1>
                    <div className="w-20 h-1 bg-purple-600"></div>
                    <p className="text-lg text-gray-400 leading-relaxed italic">
                        "Memory is the soul. The Spine is the will."
                    </p>
                    <p className="text-gray-500 leading-relaxed">
                        A persistent, linear chain of causality that ensures no thought is lost and every action is accounted for. It is the immutable ledger of the Sovereign state.
                    </p>
                    <div className="flex gap-4">
                        <div className="px-4 py-2 border border-purple-500/30 text-[10px] font-mono text-purple-400 rounded">LINEAR_CAUSALITY: ON</div>
                        <div className="px-4 py-2 border border-purple-500/30 text-[10px] font-mono text-purple-400 rounded">PERSISTENCE: 100%</div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Slide9Visual;
