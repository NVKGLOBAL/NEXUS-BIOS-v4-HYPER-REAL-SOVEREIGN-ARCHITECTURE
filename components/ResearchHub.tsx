
import React, { useState, useEffect, useRef } from 'react';
import { sovereignCore } from '../SovereignCore';
import { GroundingCitation, ResearchSource, UserObjective } from '../types';

const SourceItem: React.FC<{ source: ResearchSource }> = ({ source }) => (
    <div className="p-2 bg-black/40 border border-cyan-900/30 rounded text-[10px] font-mono group hover:border-cyan-500/50 transition-all">
        <div className="flex justify-between items-center mb-1">
            <span className="text-cyan-400 font-bold uppercase truncate max-w-[120px]">{source.title}</span>
            <span className="text-[8px] text-gray-600">{source.type}</span>
        </div>
        {source.url && <a href={source.url} target="_blank" rel="noreferrer" className="text-gray-500 hover:text-cyan-300 truncate block underline mb-1">Link Reference</a>}
        <div className="text-[8px] text-gray-700 line-clamp-2 italic">"{source.content.substring(0, 100)}..."</div>
    </div>
);

const ResearchHub: React.FC = () => {
    const [query, setQuery] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [response, setResponse] = useState<{ text: string, citations: GroundingCitation[] } | null>(null);
    const [sources, setSources] = useState<ResearchSource[]>([]);
    const [objectives, setObjectives] = useState<UserObjective[]>([]);
    const [sidebarVisible, setSidebarVisible] = useState(window.innerWidth > 1024);

    useEffect(() => {
        const interval = setInterval(() => {
            const status = sovereignCore.getSystemStatus();
            setSources(status.sources || []);
            setObjectives(status.objectives || []);
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    const handleResearch = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!query.trim() || isLoading) return;

        setIsLoading(true);
        sovereignCore.orchestrator.createPlan(query);
        sovereignCore.audioController.triggerEvent('UI_CLICK');

        const res = await sovereignCore.performResearch(query);
        setResponse(res);
        setIsLoading(false);
        sovereignCore.audioController.triggerEvent('CONSTRUCTION_COMPLETE');
        
        // Hide sidebar on mobile once results start coming
        if (window.innerWidth < 768) setSidebarVisible(false);
    };

    return (
        <div className="w-full h-full flex flex-col bg-[#010206] animate-fade-in relative overflow-hidden">
            <div className="absolute inset-0 bg-grid-pattern opacity-5 pointer-events-none"></div>

            <div className="flex-1 flex overflow-hidden">
                {/* Collapsible Left Sidebar: Sources & Objectives */}
                <div className={`
                    absolute lg:relative z-20 h-full w-72 border-r border-white/5 bg-[#02040a] lg:bg-black/40 flex flex-col overflow-hidden transition-transform duration-300 shadow-2xl lg:shadow-none
                    ${sidebarVisible ? 'translate-x-0' : '-translate-x-full lg:translate-x-0 lg:w-0 lg:border-none'}
                `}>
                    <div className="p-4 border-b border-white/5 flex justify-between items-center">
                        <h3 className="text-[10px] font-bold text-cyan-500 font-orbitron uppercase tracking-widest">Semantic Anchors</h3>
                        <button onClick={() => setSidebarVisible(false)} className="lg:hidden text-gray-500">✕</button>
                    </div>
                    
                    <div className="p-4 flex-1 overflow-y-auto custom-scrollbar space-y-4">
                        <div className="space-y-2">
                            {(sources || []).length === 0 ? (
                                <div className="text-[9px] text-gray-600 italic px-2">No anchors mapped...</div>
                            ) : (
                                (sources || []).map(s => <SourceItem key={s.id} source={s} />)
                            )}
                        </div>

                        <div className="pt-4 border-t border-white/5">
                            <h3 className="text-[10px] font-bold text-purple-400 font-orbitron uppercase tracking-widest mb-4">Active Objectives</h3>
                            <div className="space-y-4">
                                {(objectives || []).map(obj => (
                                    <div key={obj.id} className="p-3 bg-white/5 border border-purple-900/30 rounded-lg">
                                        <div className="text-[9px] text-purple-300 font-bold mb-2 uppercase">{obj.goal}</div>
                                        <div className="space-y-1.5">
                                            {(obj.steps || []).map((step, i) => (
                                                <div key={i} className="flex items-center gap-2 text-[8px] font-mono">
                                                    <div className={`w-1.5 h-1.5 rounded-full ${step.status === 'COMPLETED' ? 'bg-green-500' : 'bg-gray-700 animate-pulse'}`}></div>
                                                    <span className={step.status === 'COMPLETED' ? 'text-gray-400' : 'text-gray-200'}>{step.description}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main Research Console */}
                <div className="flex-1 flex flex-col overflow-hidden relative">
                    <div className="flex-1 overflow-y-auto p-4 md:p-8 custom-scrollbar relative z-10">
                        <div className="max-w-3xl mx-auto space-y-6 md:space-y-8 pt-6">
                            
                            <div className="text-center relative">
                                <button 
                                    onClick={() => setSidebarVisible(!sidebarVisible)}
                                    className="absolute left-0 top-0 lg:hidden p-2 text-cyan-500 border border-cyan-900/50 rounded hover:bg-cyan-950 transition-colors"
                                >
                                    ☰
                                </button>
                                <h1 className="text-3xl md:text-5xl font-black font-orbitron text-white tracking-widest mb-2 uppercase">Research_Hub</h1>
                                <p className="text-[9px] md:text-xs font-mono text-cyan-400 uppercase opacity-60">Knowledge Synthesis // Web-Grounded Core</p>
                            </div>

                            <form onSubmit={handleResearch} className="relative group">
                                <input 
                                    type="text" 
                                    value={query}
                                    onChange={(e) => setQuery(e.target.value)}
                                    placeholder="Enter synthesis goal or inquiry..."
                                    className="w-full bg-black border-2 border-cyan-900/50 p-4 pl-12 rounded-xl text-white font-mono text-xs md:text-sm focus:border-cyan-500 focus:outline-none transition-all shadow-[0_0_30px_rgba(0,0,0,0.5)] group-hover:border-cyan-700"
                                />
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl md:text-2xl opacity-40">🔎</span>
                                <button 
                                    type="submit"
                                    disabled={isLoading}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 px-4 py-1.5 bg-cyan-600 hover:bg-cyan-500 text-black font-black text-[9px] md:text-[10px] font-orbitron rounded transition-all disabled:opacity-50 uppercase"
                                >
                                    {isLoading ? 'ANALYZING' : 'INITIATE'}
                                </button>
                            </form>

                            {response && (
                                <div className="space-y-6 animate-fade-in pb-12">
                                    <div className="p-4 md:p-6 bg-black/60 border border-white/10 rounded-2xl backdrop-blur-md shadow-2xl relative overflow-hidden">
                                        <div className="absolute top-0 left-0 w-1 h-full bg-cyan-500"></div>
                                        <div className="prose prose-invert prose-sm max-w-none font-sans text-gray-200 leading-relaxed whitespace-pre-wrap text-sm md:text-base">
                                            {response.text}
                                        </div>
                                    </div>
                                </div>
                            )}

                            {isLoading && (
                                <div className="py-16 md:py-24 flex flex-col items-center justify-center gap-4 text-cyan-500 font-mono text-xs md:text-sm animate-pulse text-center">
                                    <div className="w-12 h-12 md:w-16 md:h-16 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin"></div>
                                    <span className="tracking-widest">WEAVING MULTIVERSAL CONTEXT...</span>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ResearchHub;
