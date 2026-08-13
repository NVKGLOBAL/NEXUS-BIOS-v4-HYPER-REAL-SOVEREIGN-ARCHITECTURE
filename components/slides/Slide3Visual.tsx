
import React from 'react';
import TriSophianEngine from '../TriSophianEngine';

const Slide3Visual: React.FC<{ active: boolean }> = ({ active }) => {
    return (
        <div className={`w-full h-full relative bg-gradient-to-b from-gray-900 to-black flex flex-col items-center justify-center transition-opacity duration-1000 ${active ? 'opacity-100' : 'opacity-0'}`}>
            
            <div className="absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none">
                <TriSophianEngine />
            </div>

            <div className="relative z-10 text-center max-w-5xl px-6">
                <h2 className="text-sm font-bold font-mono text-green-400 tracking-[0.5em] uppercase mb-4">
                    The Solution
                </h2>
                <h1 className="text-5xl md:text-7xl font-bold font-orbitron text-white mb-8 tracking-wide">
                    SOVEREIGN NEXUS
                </h1>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                    <div className="p-6 border border-white/10 bg-white/5 rounded-lg backdrop-blur-sm hover:bg-white/10 transition-colors">
                        <div className="text-4xl mb-4">🧠</div>
                        <h3 className="text-xl font-bold text-cyan-300 mb-2">Local Intelligence</h3>
                        <p className="text-sm text-gray-400">WebGPU-powered LLMs running entirely on your device. Zero latency. Total privacy.</p>
                    </div>
                    <div className="p-6 border border-white/10 bg-white/5 rounded-lg backdrop-blur-sm hover:bg-white/10 transition-colors">
                        <div className="text-4xl mb-4">⚡</div>
                        <h3 className="text-xl font-bold text-yellow-300 mb-2">Direct Current</h3>
                        <p className="text-sm text-gray-400">A living fluid simulation of agency. Agents aren't just text; they are forces of nature.</p>
                    </div>
                    <div className="p-6 border border-white/10 bg-white/5 rounded-lg backdrop-blur-sm hover:bg-white/10 transition-colors">
                        <div className="text-4xl mb-4">🌌</div>
                        <h3 className="text-xl font-bold text-purple-300 mb-2">Mythic Tech</h3>
                        <p className="text-sm text-gray-400">Re-enchanting the machine. Code becomes poetry. Logic becomes lore.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Slide3Visual;
