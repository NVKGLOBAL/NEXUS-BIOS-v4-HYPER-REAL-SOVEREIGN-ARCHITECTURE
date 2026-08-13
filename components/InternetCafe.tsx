
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { sovereignCore } from '../SovereignCore';
import { VMState, GigaProject } from '../types';
import ProjectViewer from './ProjectViewer';

const MemoryMap: React.FC<{ active: boolean }> = ({ active }) => {
    const blocks = useMemo(() => Array.from({ length: 64 }).map(() => Math.random()), []);
    return (
        <div className="grid grid-cols-8 gap-0.5 w-full aspect-square bg-black/40 p-1 rounded border border-white/5">
            {blocks.map((b, i) => (
                <div 
                    key={i} 
                    className={`w-full h-full rounded-sm transition-all duration-500 ${active && b > 0.3 ? (b > 0.7 ? 'bg-red-500 shadow-[0_0_5px_#ef4444]' : 'bg-red-900/50') : 'bg-gray-900'}`}
                />
            ))}
        </div>
    );
};

const CpuActivity: React.FC<{ usage: number }> = ({ usage }) => {
    const bars = Array.from({ length: 4 });
    return (
        <div className="flex gap-1 h-8 items-end">
            {bars.map((_, i) => (
                <div key={i} className="flex-1 bg-gray-800 rounded-t-sm overflow-hidden">
                    <div 
                        className="w-full bg-cyan-500 transition-all duration-300"
                        style={{ height: `${Math.min(100, usage * (0.8 + Math.random() * 0.4))}%` }}
                    />
                </div>
            ))}
        </div>
    );
};

const FirecrackerMonitor: React.FC<{ vm: VMState, onFocus: (vm: VMState) => void }> = ({ vm, onFocus }) => {
    const logRef = useRef<HTMLDivElement>(null);
    useEffect(() => { if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight; }, [vm.logs]);

    const statusColors = {
        'OFFLINE': 'text-gray-600',
        'BOOTING': 'text-yellow-500 animate-pulse',
        'IDLE': 'text-cyan-600',
        'CODING': 'text-green-400',
        'COMPILING': 'text-purple-400',
        'RUNNING': 'text-red-400 shadow-[0_0_10px_#ef4444]',
        'CRASHED': 'text-red-500'
    };

    return (
        <div 
            onClick={() => onFocus(vm)}
            className="group relative bg-[#080808] border border-white/10 rounded-md p-4 h-80 flex flex-col cursor-pointer hover:border-red-500/50 hover:bg-[#0a0a0a] transition-all overflow-hidden shadow-2xl"
        >
            <div className="flex justify-between items-center mb-3 border-b border-white/10 pb-2">
                <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${vm.status === 'OFFLINE' ? 'bg-gray-800' : 'bg-red-500 shadow-[0_0_8px_#ef4444]'}`}></div>
                    <span className="text-[11px] font-black font-orbitron text-gray-300">{vm.agentName}</span>
                </div>
                <div className={`text-[8px] font-mono font-bold uppercase ${statusColors[vm.status]}`}>{vm.status}</div>
            </div>

            <div className="flex gap-3 mb-3">
                <div className="w-16 shrink-0">
                    <MemoryMap active={vm.status !== 'OFFLINE'} />
                    <div className="text-[7px] text-gray-700 font-mono text-center mt-1 uppercase tracking-tighter">Mem Map</div>
                </div>
                <div className="flex-1 flex flex-col justify-between overflow-hidden">
                    <div className="bg-black/40 p-2 rounded border border-white/5 overflow-hidden">
                        <div className="flex justify-between text-[8px] text-gray-600 font-mono mb-1"><span>vCPU</span><span>{vm.cpuUsage.toFixed(1)}%</span></div>
                        <CpuActivity usage={vm.cpuUsage} />
                    </div>
                    <div className="text-[8px] text-gray-500 font-mono mt-1 truncate">ID: {vm.id.substring(0, 12)}...</div>
                </div>
            </div>

            <div ref={logRef} className="flex-1 bg-black rounded p-2 font-mono text-[8px] text-gray-600 overflow-y-auto custom-scrollbar border border-white/5 relative">
                {vm.logs.map((log, i) => (
                    <div key={i} className="mb-0.5">
                        <span className={log.includes('[FIRECRACKER]') ? 'text-red-900' : ''}>{log}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

const InternetCafe: React.FC = () => {
    const [vms, setVMs] = useState<VMState[]>([]);
    const [history, setHistory] = useState<GigaProject[]>([]);
    const [focusedVM, setFocusedVM] = useState<VMState | null>(null);
    const [view, setView] = useState<'CLUSTER' | 'REPOSITORY'>('CLUSTER');

    useEffect(() => {
        const interval = setInterval(() => {
            setVMs(Array.from(sovereignCore.cafe.vms.values()));
            setHistory([...sovereignCore.cafe.deliveredProjects].reverse());
        }, 500);
        return () => clearInterval(interval);
    }, []);

    const focusedProject = useMemo(() => {
        if (!focusedVM) return null;
        return history.find(p => p.author === focusedVM.agentName) || null;
    }, [focusedVM, history]);

    return (
        <div className="w-full h-full bg-[#02040a] flex flex-col p-4 md:p-8 animate-fade-in relative overflow-hidden">
            <header className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-6 md:mb-10 border-b border-white/10 pb-6 gap-4">
                <div>
                    <h1 className="text-2xl md:text-4xl font-black font-orbitron text-white tracking-tighter uppercase">Firecracker_Cluster</h1>
                    <div className="text-[10px] md:text-xs font-mono text-gray-500 uppercase tracking-widest mt-2">vMM SUBSTRATE // GIGALAN ACTIVE</div>
                </div>
                <div className="flex w-full sm:w-auto gap-2 md:gap-4 font-mono text-[10px]">
                    <div className="hidden sm:flex flex-col items-end mr-4">
                        <span className="text-gray-600 uppercase">Axiomatic Load</span>
                        <span className="text-cyan-500">{(vms.filter(v => v.status !== 'OFFLINE').length / vms.length * 100).toFixed(0)}%</span>
                    </div>
                    <button onClick={() => setView('CLUSTER')} className={`flex-1 sm:flex-none px-4 md:px-6 py-2 text-[10px] md:text-xs font-bold border transition-all ${view === 'CLUSTER' ? 'bg-white text-black border-white' : 'text-gray-500 border-white/10 hover:text-white'}`}>CLUSTER</button>
                    <button onClick={() => setView('REPOSITORY')} className={`flex-1 sm:flex-none px-4 md:px-6 py-2 text-[10px] md:text-xs font-bold border transition-all ${view === 'REPOSITORY' ? 'bg-red-600 text-white border-red-500 shadow-[0_0_20px_rgba(239,68,68,0.4)]' : 'text-gray-500 border-white/10 hover:text-white'}`}>REPO [{history.length}]</button>
                </div>
            </header>

            {view === 'CLUSTER' ? (
                <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6 overflow-y-auto custom-scrollbar pr-2">
                    {vms.map(vm => (
                        <FirecrackerMonitor key={vm.id} vm={vm} onFocus={setFocusedVM} />
                    ))}
                </div>
            ) : (
                <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 overflow-y-auto custom-scrollbar pr-2">
                    {history.map(proj => (
                        <div key={proj.id} className="h-96">
                            <ProjectViewer project={proj} />
                        </div>
                    ))}
                </div>
            )}

            {focusedVM && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-xl p-4 md:p-10" onClick={() => setFocusedVM(null)}>
                    <div className="max-w-6xl w-full h-[90vh] md:h-[85vh] bg-black border border-red-500/50 rounded-md flex flex-col shadow-2xl relative overflow-hidden" onClick={e => e.stopPropagation()}>
                        <div className="absolute inset-0 bg-grid-pattern opacity-5 pointer-events-none"></div>

                        <div className="p-3 md:p-4 border-b border-white/10 flex justify-between items-center bg-[#0a0a0a] z-10">
                            <div className="flex items-center gap-2 md:gap-4 overflow-hidden">
                                <span className="font-mono text-[9px] md:text-[10px] text-red-500 tracking-widest uppercase truncate">FIRECRACKER // {focusedVM.agentName}</span>
                                <div className="px-2 py-0.5 bg-red-900/20 rounded border border-red-500/30 text-[8px] text-red-400 font-mono animate-pulse shrink-0">UHT: {focusedVM.uptime}s</div>
                            </div>
                            <button onClick={() => setFocusedVM(null)} className="text-gray-500 hover:text-white transition-colors font-mono text-[10px] md:text-xs shrink-0 ml-2">CLOSE [ESC]</button>
                        </div>
                        
                        <div className="flex-1 flex flex-col lg:flex-row overflow-hidden z-10">
                            {/* Mobile Scrollable Console */}
                            <div className="flex-1 p-4 md:p-8 font-mono text-xs md:text-sm text-red-600/90 overflow-y-auto custom-scrollbar bg-black/60 order-2 lg:order-1">
                                <div className="mb-4 text-[9px] md:text-[10px] text-gray-600 border-b border-white/5 pb-2 uppercase tracking-widest">Guest OS Boot Log</div>
                                {focusedVM.logs.map((log, i) => (
                                    <div key={i} className="mb-0.5 flex gap-2 md:gap-4">
                                        <span className="text-gray-800 w-6 md:w-10 text-right select-none">[{i}]</span>
                                        <span className={log.includes('[SUCCESS]') ? 'text-green-500' : log.includes('[FIRECRACKER]') ? 'text-red-900' : ''}>{log}</span>
                                    </div>
                                ))}
                                <div className="animate-pulse mt-2">_</div>
                            </div>
                            
                            <div className="w-full lg:w-[400px] xl:w-[500px] bg-[#050507] p-4 md:p-6 border-b lg:border-b-0 lg:border-l border-white/10 flex flex-col gap-4 md:gap-6 order-1 lg:order-2 overflow-y-auto lg:overflow-hidden">
                                <div className="flex-none">
                                    <h3 className="text-[9px] md:text-[10px] font-bold text-gray-500 uppercase mb-3 tracking-widest">Instance Hardware</h3>
                                    <div className="w-32 md:w-full max-w-[200px] mx-auto lg:mx-0">
                                        <MemoryMap active={true} />
                                    </div>
                                    <div className="mt-4 bg-red-950/10 border border-red-900/30 p-3 rounded text-[8px] md:text-[9px] text-red-400/70 font-mono space-y-1">
                                        <div>GUEST_KERNEL: 5.10.0-nvk</div>
                                        <div>THREADS: 4 vCPU // SHARED</div>
                                        <div>REGION: NEXUS-CORE-ALPHA</div>
                                    </div>
                                </div>

                                <div className="flex-1 flex flex-col min-h-[300px] lg:min-h-0">
                                    <h3 className="text-[9px] md:text-[10px] font-bold text-cyan-500 uppercase mb-3 tracking-widest flex justify-between">
                                        <span>Execution Preview</span>
                                        {focusedProject && <span className="text-gray-600 text-[8px] font-mono">v{focusedProject.version}</span>}
                                    </h3>
                                    <div className="flex-1 min-h-0 bg-black/40 rounded">
                                        {focusedProject ? (
                                            <ProjectViewer project={focusedProject} />
                                        ) : (
                                            <div className="w-full h-full border border-dashed border-gray-800 rounded flex flex-col items-center justify-center text-center p-4">
                                                <div className="text-2xl grayscale opacity-20 mb-2 animate-bounce">📦</div>
                                                <div className="text-[9px] font-mono text-gray-600 uppercase">Awaiting Binary...</div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default InternetCafe;
