
import React from 'react';

const Slide7Visual: React.FC<{ active: boolean }> = ({ active }) => {
    return (
        <div className={`w-full h-full relative bg-[#020617] flex items-center justify-center transition-opacity duration-1000 ${active ? 'opacity-100' : 'opacity-0'}`}>
            <div className="max-w-4xl w-full p-12 holo-glass border-l-8 border-cyan-500 rounded-lg bg-black/60 shadow-[0_0_50px_rgba(34,211,238,0.1)]">
                <h2 className="text-sm font-bold font-mono text-cyan-400 tracking-[0.4em] uppercase mb-4">Phase 7</h2>
                <h1 className="text-5xl md:text-7xl font-bold font-orbitron text-white mb-8 tracking-wide">
                    COGNITIVE CONTRACTS
                </h1>
                <div className="w-24 h-1 bg-cyan-500 mb-8"></div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div className="space-y-6">
                        <p className="text-xl text-gray-300 font-light leading-relaxed">
                            No more black-box agents. We enforce <span className="text-cyan-400 font-bold">SCC Protocols</span>.
                        </p>
                        <ul className="space-y-4 text-gray-400 font-mono text-sm">
                            <li className="flex gap-3 items-start">
                                <span className="text-cyan-500">◈</span>
                                <span>Explicit Intent Broadcasting</span>
                            </li>
                            <li className="flex gap-3 items-start">
                                <span className="text-cyan-500">◈</span>
                                <span>Confidence-Weighted Voting</span>
                            </li>
                            <li className="flex gap-3 items-start">
                                <span className="text-cyan-500">◈</span>
                                <span>Resource Boundary Lock-in</span>
                            </li>
                        </ul>
                    </div>
                    <div className="bg-black/80 rounded border border-white/10 p-6 font-mono text-[10px] text-green-500 shadow-inner">
                        <div className="text-gray-500 mb-4 uppercase tracking-widest border-b border-white/5 pb-2">Contract_Preview.json</div>
                        <pre>
{`{
  "contract_id": "SCC-ALPHA-9",
  "intent": "CORE_STABILITY_LOCK",
  "owner": "ARIA-CORE",
  "participants": [
    "Sentinel-01",
    "Monitor-Beta"
  ],
  "constraints": {
    "vRAM": "512MB",
    "MaxEntropy": 0.15
  },
  "status": "RATIFIED"
}`}
                        </pre>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Slide7Visual;
