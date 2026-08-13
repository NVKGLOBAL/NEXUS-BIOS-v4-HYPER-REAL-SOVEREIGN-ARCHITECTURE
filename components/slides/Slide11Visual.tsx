
import React from 'react';

const Slide11Visual: React.FC<{ active: boolean }> = ({ active }) => {
    return (
        <div className={`w-full h-full relative bg-black flex items-center justify-center transition-opacity duration-1000 ${active ? 'opacity-100' : 'opacity-0'}`}>
            <div className="max-w-4xl w-full flex flex-col items-center">
                <div className="w-full grid grid-cols-3 gap-8 items-center mb-16">
                    <div className="text-right">
                        <div className="text-3xl font-black font-orbitron text-red-600">30%</div>
                        <div className="text-[10px] font-mono text-gray-600 uppercase mt-1">Domain relevance</div>
                    </div>
                    <div className="h-24 w-24 rounded-full border-4 border-white flex items-center justify-center mx-auto relative">
                        <div className="absolute inset-0 border border-white rounded-full animate-ping opacity-20"></div>
                        <span className="text-4xl">⚖️</span>
                    </div>
                    <div className="text-left">
                        <div className="text-3xl font-black font-orbitron text-cyan-500">70%</div>
                        <div className="text-[10px] font-mono text-gray-600 uppercase mt-1">Confidence score</div>
                    </div>
                </div>

                <h1 className="text-4xl md:text-6xl font-bold font-orbitron text-white text-center mb-8 tracking-widest">
                    EARNED AUTHORITY
                </h1>
                <p className="text-xl text-gray-400 font-light text-center max-w-2xl leading-relaxed">
                    Decisions are no longer simple averages. We weight votes based on <span className="text-white font-bold">Historical Integrity</span> and <span className="text-white font-bold">Domain Expertise</span>.
                </p>
                <div className="mt-12 p-4 border border-green-500/20 bg-green-500/5 rounded text-[10px] font-mono text-green-500">
                    STATUS: QUORUM_REACHED // CONSENSUS: STABLE
                </div>
            </div>
        </div>
    );
};

export default Slide11Visual;
