
import React, { useState, useEffect } from 'react';
import { sovereignCore } from '../SovereignCore';
import { Storyboard, StoryboardSlide } from '../types';

const GammaSlide: React.FC<{ slide: StoryboardSlide, index: number }> = ({ slide, index }) => (
    <div className={`p-6 border border-white/10 rounded-xl bg-black/40 backdrop-blur-sm animate-fade-in group hover:border-cyan-500/50 transition-all ${slide.theme === 'NEON' ? 'shadow-[0_0_15px_rgba(34,211,238,0.1)]' : ''}`}>
        <div className="flex justify-between items-start mb-4">
            <span className="text-[10px] font-mono text-gray-500 tracking-widest uppercase">FRAGMENT_{index + 1}</span>
            <span className={`text-[8px] px-2 py-0.5 rounded font-bold ${slide.theme === 'MYTHIC' ? 'bg-purple-900/40 text-purple-400 border border-purple-500/30' : 'bg-cyan-900/40 text-cyan-400 border border-cyan-500/30'}`}>
                {slide.theme}
            </span>
        </div>
        <h3 className="text-lg font-bold font-orbitron text-white mb-2 tracking-wide group-hover:text-cyan-400 transition-colors">{slide.title}</h3>
        <p className="text-xs text-gray-400 font-sans leading-relaxed mb-4">{slide.content}</p>
        <div className="bg-black/60 p-3 rounded border border-white/5">
            <div className="text-[8px] text-gray-600 uppercase font-mono mb-1">Visual Directive</div>
            <div className="text-[9px] text-cyan-500/80 italic font-mono">"{slide.visualPrompt}"</div>
        </div>
    </div>
);

const GammaStudio: React.FC = () => {
    const [storyboards, setStoryboards] = useState<Storyboard[]>([]);
    const [query, setQuery] = useState('');
    const [isForging, setIsForging] = useState(false);
    const [activeStoryboard, setActiveStoryboard] = useState<Storyboard | null>(null);

    useEffect(() => {
        const interval = setInterval(() => {
            setStoryboards(sovereignCore.gamma.getActiveStoryboards());
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    const handleForge = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!query.trim() || isForging) return;

        setIsForging(true);
        sovereignCore.audioController.triggerEvent('PHASE_SHIFT');
        sovereignCore.emitLog('GAMMA', 'FORGE', `Initiating narrative weave for: ${query}`);
        
        const storyboard = await sovereignCore.gamma.forgeStoryboard(query);
        setActiveStoryboard(storyboard);
        setIsForging(false);
        setQuery('');
        sovereignCore.audioController.triggerEvent('CONSTRUCTION_COMPLETE');
    };

    return (
        <div className="w-full h-full bg-[#020308] flex flex-col p-6 animate-fade-in relative overflow-hidden">
            <div className="absolute inset-0 bg-grid-pattern opacity-5 pointer-events-none"></div>

            <header className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 border-b border-white/10 pb-6 gap-4">
                <div>
                    <h1 className="text-4xl font-black font-orbitron text-white tracking-tighter uppercase">Gamma_Studio</h1>
                    <div className="text-xs font-mono text-cyan-400 uppercase tracking-widest mt-2 opacity-60">Sovereign Storyboard Synthesis // Visual Keynote Forge</div>
                </div>
                <form onSubmit={handleForge} className="w-full md:w-96 relative group">
                    <input 
                        type="text" 
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Define narrative objective..."
                        className="w-full bg-black border border-white/10 p-3 pl-10 rounded-md text-sm text-white font-mono focus:border-cyan-500 focus:outline-none transition-all shadow-2xl"
                    />
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 opacity-30 text-lg">⚒</span>
                    <button 
                        disabled={isForging}
                        className="absolute right-2 top-1/2 -translate-y-1/2 px-4 py-1 bg-cyan-600 hover:bg-cyan-500 text-black font-bold text-[10px] font-orbitron rounded transition-all disabled:opacity-50"
                    >
                        {isForging ? 'WEAVING' : 'FORGE'}
                    </button>
                </form>
            </header>

            <div className="flex-1 flex gap-6 overflow-hidden">
                {/* Archive Sidebar */}
                <div className="w-72 bg-black/40 border border-white/5 rounded-lg flex flex-col overflow-hidden">
                    <div className="p-3 bg-white/5 border-b border-white/5 text-[10px] font-bold font-orbitron text-gray-500 uppercase tracking-widest">
                        Narrative Archive
                    </div>
                    <div className="flex-1 overflow-y-auto custom-scrollbar p-2 space-y-2">
                        {storyboards.length === 0 && <div className="text-[10px] text-gray-700 italic p-4 text-center">Archive empty. Initiate forge protocol.</div>}
                        {storyboards.map(s => (
                            <div 
                                key={s.id} 
                                onClick={() => setActiveStoryboard(s)}
                                className={`p-3 rounded border cursor-pointer transition-all ${activeStoryboard?.id === s.id ? 'bg-cyan-900/20 border-cyan-500 text-cyan-200' : 'bg-black/40 border-white/10 text-gray-500 hover:border-white/20'}`}
                            >
                                <div className="text-[10px] font-bold font-mono truncate">{s.title}</div>
                                <div className="text-[8px] opacity-60 mt-1 uppercase">{s.slides.length} Fragments // {s.status}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Main Content Area */}
                <div className="flex-1 overflow-y-auto custom-scrollbar pr-2">
                    {activeStoryboard ? (
                        <div className="space-y-6">
                            <div className="flex justify-between items-center mb-4">
                                <h2 className="text-2xl font-bold font-orbitron text-white">{activeStoryboard.title}</h2>
                                <button 
                                    onClick={() => sovereignCore.audioController.triggerEvent('PHASE_SHIFT')}
                                    className="px-6 py-2 bg-white text-black font-black text-[10px] font-orbitron rounded hover:bg-cyan-400 transition-all shadow-[0_0_20px_rgba(255,255,255,0.2)]"
                                >
                                    PRESENT DECK
                                </button>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-20">
                                {activeStoryboard.slides.map((slide, i) => (
                                    <GammaSlide key={slide.id} slide={slide} index={i} />
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div className="h-full flex flex-col items-center justify-center text-center p-20 opacity-30">
                            <div className="w-32 h-32 border-2 border-dashed border-gray-700 rounded-full flex items-center justify-center mb-8">
                                <div className="text-6xl grayscale">📽</div>
                            </div>
                            <h2 className="text-xl font-orbitron font-bold text-white mb-2 tracking-widest uppercase">Gamma Presence Hub</h2>
                            <p className="text-sm font-mono text-gray-500">Select a manifested storyboard from the archive or forge a new reality fragment.</p>
                        </div>
                    )}
                </div>
            </div>

            {isForging && (
                <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-black/60 backdrop-blur-md">
                    <div className="w-24 h-24 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin mb-6 shadow-[0_0_40px_rgba(34,211,238,0.4)]"></div>
                    <div className="text-lg font-orbitron font-black text-white tracking-[0.4em] animate-pulse">WEAVING_NARRATIVE</div>
                    <div className="mt-2 text-xs font-mono text-cyan-400">Consulting Muse-Prime // Collapsing Possibility Waves</div>
                </div>
            )}
        </div>
    );
};

export default GammaStudio;
