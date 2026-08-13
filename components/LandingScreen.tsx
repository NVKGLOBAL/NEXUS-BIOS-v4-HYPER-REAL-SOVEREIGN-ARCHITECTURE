
import React, { useState, useEffect } from 'react';
import { sovereignCore } from '../SovereignCore';

interface LandingScreenProps {
    onEnter: () => void;
}

const LandingScreen: React.FC<LandingScreenProps> = ({ onEnter }) => {
    const [status, setStatus] = useState<'IDLE' | 'BOOTING' | 'READY' | 'ERROR'>('IDLE');
    const [progress, setProgress] = useState(0);
    const [statusText, setStatusText] = useState('SYSTEM STANDBY');
    const [logs, setLogs] = useState<string[]>([]);

    const addLog = (msg: string) => {
        setLogs(prev => [...prev.slice(-10), `> ${msg}`]);
    };

    useEffect(() => {
        const interval = setInterval(() => {
            const aiStatus = sovereignCore.gnosisLink.getStatus();
            const aiProgress = sovereignCore.gnosisLink.getProgress();
            
            setProgress(aiProgress.progress);
            setStatusText(aiProgress.text);

            if (aiStatus === 'ACTIVE' && status !== 'READY') {
                setStatus('READY');
                addLog("NEURAL BRIDGE STABILIZED.");
                addLog("ACCESS GRANTED.");
            } else if (aiStatus === 'ERROR') {
                setStatus('ERROR');
            }
        }, 100);
        return () => clearInterval(interval);
    }, [status]);

    const handleBoot = async () => {
        setStatus('BOOTING');
        addLog("INITIATING BOOT SEQUENCE...");
        addLog("RESERVING VRAM FOR SOVEREIGN GNOSIS...");
        sovereignCore.gnosisLink.initialize();
    };

    return (
        <div className="fixed inset-0 z-[9999] bg-black font-mono text-cyan-500 p-8 flex flex-col items-center justify-center selection:bg-cyan-500/30 selection:text-black overflow-hidden">
            {/* Background Grid */}
            <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none"></div>
            
            {/* CRT Effect */}
            <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-50 bg-[length:100%_2px,3px_100%]"></div>

            <div className="max-w-xl w-full relative z-20 flex flex-col gap-8">
                
                {/* Header */}
                <div className="text-center">
                    <h1 className="text-5xl font-black tracking-[0.2em] text-white drop-shadow-[0_0_20px_rgba(34,211,238,0.5)] mb-2 font-orbitron">NEXUS BIOS</h1>
                    <div className="text-xs text-cyan-600 font-bold uppercase tracking-widest">Sovereign Architecture // v4.0.0-REAL-AI</div>
                </div>

                {/* Progress Visualizer */}
                <div className="bg-black/60 border border-cyan-900/50 p-6 rounded-lg backdrop-blur-md shadow-2xl relative overflow-hidden">
                    {status === 'IDLE' ? (
                        <div className="text-center py-10">
                            <p className="text-sm text-cyan-400/70 mb-6 font-mono">
                                This system requires an active connection to the Gemini Sovereign Intelligence. 
                                Standard simulation fallbacks are disabled.
                            </p>
                            <button 
                                onClick={handleBoot}
                                className="px-10 py-4 bg-cyan-600 hover:bg-cyan-400 text-black font-bold font-orbitron text-sm transition-all hover:shadow-[0_0_30px_rgba(34,211,238,0.6)] rounded-sm"
                            >
                                INITIALIZE NEURAL BRIDGE
                            </button>
                        </div>
                    ) : (
                        <div className="space-y-6">
                            <div className="flex justify-between text-[10px] font-bold tracking-widest">
                                <span className="animate-pulse">{statusText}</span>
                                <span>{progress}%</span>
                            </div>
                            <div className="h-2 w-full bg-gray-900 rounded-full overflow-hidden border border-white/5">
                                <div 
                                    className="h-full bg-gradient-to-r from-cyan-600 to-white shadow-[0_0_15px_rgba(34,211,238,0.5)] transition-all duration-300"
                                    style={{ width: `${progress}%` }}
                                ></div>
                            </div>
                            <div className="h-32 overflow-y-auto font-mono text-[10px] text-cyan-800 space-y-1 custom-scrollbar">
                                {logs.map((log, i) => (
                                    <div key={i} className="animate-fade-in">{log}</div>
                                ))}
                                <div className="animate-pulse text-cyan-400">_</div>
                            </div>
                            
                            {status === 'READY' && (
                                <button 
                                    onClick={onEnter}
                                    className="w-full py-4 bg-white text-black font-black font-orbitron text-lg transition-all hover:bg-cyan-400 animate-bounce shadow-[0_0_40px_rgba(255,255,255,0.3)]"
                                >
                                    ENTER NEXUS
                                </button>
                            )}
                            
                            {status === 'ERROR' && (
                                <div className="text-center p-4 border border-red-500/50 bg-red-900/10 rounded">
                                    <p className="text-xs text-red-400 font-bold mb-4 uppercase">Neural Bridge Failure: Check API Key / Network</p>
                                    <button onClick={() => window.location.reload()} className="text-[10px] text-white underline">RETRY HANDSHAKE</button>
                                </div>
                            )}
                        </div>
                    )}
                </div>

                <div className="text-center text-[8px] text-gray-700 tracking-widest uppercase">
                    Mandatory Real AI Enforcement Active // Simulation Fallbacks: REMOVED
                </div>
            </div>
        </div>
    );
};

export default LandingScreen;
