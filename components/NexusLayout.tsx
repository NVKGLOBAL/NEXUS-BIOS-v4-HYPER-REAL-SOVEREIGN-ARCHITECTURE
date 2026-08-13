
import React, { useState, useEffect } from 'react';
import { ActiveView, NexusSector } from '../types';
import { sovereignCore } from '../SovereignCore';
import { aiService, AIModelConfig } from '../aiService';
import { ModelSelectorModal } from './ModelSelectorModal';
import { Cpu, Settings } from 'lucide-react';

interface SectorConfig {
    id: NexusSector;
    label: string;
    views: ActiveView[];
}

const SECTORS: SectorConfig[] = [
    { id: 'MONITOR', label: 'MONITOR', views: ['CITY', 'SYSTEM', 'AGENT_OS', 'CEO_DASH', 'MARKET', 'VOICE'] },
    { id: 'RESEARCH', label: 'RESEARCH', views: ['RESEARCH'] },
    { id: 'CREATION', label: 'CREATION', views: ['CANVAS', 'LOOM', 'PLANS', 'CAFE', 'GATEWAY'] },
    { id: 'COGNITION', label: 'COGNITION', views: ['VAULT', 'NEXUS', 'AGENTS', 'TIME'] },
    { id: 'EXPANSION', label: 'EXPANSION', views: ['OPS', 'ECOLOGY', 'TRANSCEND', 'ULTIMATE'] },
    { id: 'CARNIVAL', label: 'CARNIVAL', views: ['CARNIVAL', 'RPG'] },
    { id: 'PRESENTATION', label: 'PRESENTATION', views: ['KEYNOTE', 'GAMMA'] }
];

interface NexusLayoutProps {
    activeView: ActiveView;
    onNavigate: (view: ActiveView) => void;
    dataStream: React.ReactNode;
    children: React.ReactNode;
}

const NexusLayout: React.FC<NexusLayoutProps> = ({ activeView, onNavigate, dataStream, children }) => {
    const [activeSector, setActiveSector] = useState<NexusSector>('MONITOR');
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [showDataStream, setShowDataStream] = useState(false); // Mobile toggle
    const [aiStatus, setAiStatus] = useState<any>({ status: 'OFFLINE', text: '', progress: 0 });
    const [aiConfig, setAiConfig] = useState<AIModelConfig>(aiService.getConfig());
    const [isModelModalOpen, setIsModelModalOpen] = useState(false);

    useEffect(() => {
        const sector = SECTORS.find(s => s.views.includes(activeView));
        if (sector) setActiveSector(sector.id);
    }, [activeView]);

    useEffect(() => {
        const unsubscribe = aiService.subscribe(newConfig => {
            setAiConfig(newConfig);
        });

        const interval = setInterval(() => {
            const status = sovereignCore.gnosisLink.getStatus();
            const progress = sovereignCore.gnosisLink.getProgress();
            setAiStatus({ status, text: progress.text, progress: progress.progress });
        }, 500);
        return () => {
            unsubscribe();
            clearInterval(interval);
        };
    }, []);

    const handleSectorClick = (sector: SectorConfig) => {
        setActiveSector(sector.id);
        if (sector.views.length > 0) onNavigate(sector.views[0]);
        sovereignCore.audioController.triggerEvent('UI_CLICK');
        // On mobile, maybe close the sidebar if it was open
        if (window.innerWidth < 1024) setShowDataStream(false);
    };

    return (
        <div className="flex h-screen w-screen bg-[#020617] text-gray-200 overflow-hidden font-sans">
            <div className="scanlines z-50"></div>
            <div className="vignette z-40"></div>
            <div className="fixed inset-0 bg-grid-pattern opacity-20 pointer-events-none"></div>

            {/* AI Model Swapper Modal */}
            <ModelSelectorModal isOpen={isModelModalOpen} onClose={() => setIsModelModalOpen(false)} />

            {/* Left Nav */}
            <nav className={`flex flex-col border-r border-white/5 bg-black/40 backdrop-blur-xl z-30 transition-all duration-300 ${sidebarCollapsed ? 'w-14' : 'w-16 md:w-20'}`}>
                <div className="h-16 flex items-center justify-center border-b border-white/5 bg-white/5">
                    <div className="w-6 h-6 md:w-8 md:h-8 rounded-sm border-2 border-cyan-500/50 flex items-center justify-center animate-pulse">
                        <div className="w-2 h-2 md:w-4 md:h-4 bg-cyan-500/20"></div>
                    </div>
                </div>
                <div className="flex-1 py-4 flex flex-col items-center gap-4 md:gap-6 overflow-y-auto no-scrollbar">
                    {SECTORS.map(sector => (
                        <button
                            key={sector.id}
                            onClick={() => handleSectorClick(sector)}
                            className={`group relative flex flex-col items-center gap-1 transition-all ${activeSector === sector.id ? 'text-cyan-400' : 'text-gray-600 hover:text-gray-400'}`}
                        >
                            <div className={`w-10 h-10 md:w-12 md:h-12 rounded-lg flex items-center justify-center border transition-all ${activeSector === sector.id ? 'bg-cyan-500/10 border-cyan-500/50 shadow-[0_0_15px_rgba(34,211,238,0.2)]' : 'border-transparent bg-transparent'}`}>
                                <span className="text-lg md:text-xl">
                                    {sector.id === 'MONITOR' && '⌬'}
                                    {sector.id === 'RESEARCH' && '🔍'}
                                    {sector.id === 'CREATION' && '⚒'}
                                    {sector.id === 'COGNITION' && '🧠'}
                                    {sector.id === 'EXPANSION' && '🌌'}
                                    {sector.id === 'CARNIVAL' && '🕳'}
                                    {sector.id === 'PRESENTATION' && '📽'}
                                </span>
                            </div>
                            {!sidebarCollapsed && <span className="hidden md:block text-[8px] font-bold font-orbitron tracking-widest uppercase">{sector.label}</span>}
                        </button>
                    ))}
                </div>
                <button onClick={() => setSidebarCollapsed(!sidebarCollapsed)} className="hidden md:flex h-12 border-t border-white/5 text-gray-700 hover:text-gray-400 transition-colors items-center justify-center">
                    {sidebarCollapsed ? '→' : '←'}
                </button>
            </nav>

            <main className="flex-1 flex flex-col relative overflow-hidden">
                {/* Responsive Header */}
                <header className="h-16 border-b border-white/10 bg-black/80 backdrop-blur-md z-20 flex items-center justify-between px-4 md:px-6">
                    <div className="flex items-center gap-4 md:gap-8 overflow-hidden">
                        <div className="shrink-0">
                            <span className="hidden sm:block text-[9px] font-mono text-gray-500 uppercase tracking-widest leading-none mb-1">System Sector</span>
                            <h1 className="text-xs md:text-sm font-orbitron font-bold text-white tracking-[0.2em] uppercase truncate">{activeSector}</h1>
                        </div>
                        <div className="h-8 w-px bg-white/5 shrink-0"></div>
                        
                        {/* Sub-nav Scroll on Mobile */}
                        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                            {SECTORS.find(s => s.id === activeSector)?.views.map(view => (
                                <button
                                    key={view}
                                    onClick={() => onNavigate(view)}
                                    className={`px-3 md:px-4 py-1.5 rounded-sm border text-[9px] md:text-[10px] font-mono font-bold transition-all whitespace-nowrap ${activeView === view ? 'bg-cyan-500/10 border-cyan-400 text-cyan-300 shadow-[0_0_10px_rgba(34,211,238,0.2)]' : 'border-white/5 text-gray-500 hover:bg-white/5 hover:text-gray-300'}`}
                                >
                                    {view}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="flex items-center gap-3 md:gap-4">
                        {/* AI Model Quick Switcher Badge */}
                        <button
                            onClick={() => {
                                sovereignCore.audioController.triggerEvent('UI_CLICK');
                                setIsModelModalOpen(true);
                            }}
                            className="flex items-center gap-2 px-3 py-1.5 rounded border border-cyan-500/40 bg-cyan-950/40 hover:bg-cyan-900/50 hover:border-cyan-400 text-cyan-300 transition shadow-[0_0_10px_rgba(6,182,212,0.15)] group"
                            title="Click to swap AI model or provider"
                        >
                            <Cpu className="w-3.5 h-3.5 text-cyan-400 group-hover:rotate-45 transition-transform" />
                            <div className="text-left hidden sm:block">
                                <div className="text-[8px] font-mono text-slate-400 uppercase tracking-widest leading-none">
                                    AI Model ({aiConfig.provider})
                                </div>
                                <div className="text-[10px] font-mono font-bold text-slate-100 truncate max-w-[120px]">
                                    {aiConfig.modelName}
                                </div>
                            </div>
                            <Settings className="w-3 h-3 text-cyan-500 opacity-70 group-hover:opacity-100" />
                        </button>

                        <div className="hidden lg:block text-right">
                            <span className="text-[9px] font-mono text-gray-600 block leading-none">Continuity Hash</span>
                            <span className="text-[10px] font-mono text-cyan-700">{sovereignCore.identity.continuity_hash}</span>
                        </div>
                        
                        {/* Mobile Status Toggle */}
                        <button 
                            onClick={() => setShowDataStream(!showDataStream)}
                            className={`lg:hidden px-3 py-1.5 rounded border text-[10px] font-mono font-bold transition-all ${showDataStream ? 'bg-cyan-500 text-black border-cyan-400' : 'bg-transparent text-cyan-500 border-cyan-900/50'}`}
                        >
                            {showDataStream ? 'HIDE_STATS' : 'SHOW_STATS'}
                        </button>
                    </div>
                </header>

                <div className="flex-1 relative overflow-hidden flex bg-[#020617]/50">
                    <div className="flex-1 relative min-w-0">{children}</div>
                    
                    {/* Overlay Sidebar on Mobile, Rail on Desktop */}
                    <aside className={`
                        fixed inset-y-0 right-0 z-40 w-72 md:w-80 border-l border-white/5 bg-black/90 backdrop-blur-2xl flex flex-col shrink-0 transition-transform duration-300
                        lg:relative lg:translate-x-0 lg:bg-black/40
                        ${showDataStream ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'}
                    `}>
                        <div className="lg:hidden h-16 flex items-center justify-between px-4 border-b border-white/5">
                            <span className="text-[10px] font-orbitron font-bold text-cyan-400 tracking-widest uppercase">System Metrics</span>
                            <button onClick={() => setShowDataStream(false)} className="text-gray-500 hover:text-white">✕</button>
                        </div>
                        <div className="flex-1 overflow-hidden">
                            {dataStream}
                        </div>
                    </aside>
                </div>
            </main>
        </div>
    );
};

export default NexusLayout;
