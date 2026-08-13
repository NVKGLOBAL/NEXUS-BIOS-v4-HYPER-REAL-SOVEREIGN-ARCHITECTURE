

import React, { useState, useEffect } from 'react';
import { sovereignCore } from '../SovereignCore';
import { ContemplationSpiral, CosmicPhase, TranscendenceMetric, BlueprintNode } from '../types';

const BlueprintTree: React.FC<{ node: BlueprintNode, depth?: number }> = ({ node, depth = 0 }) => {
    const [expanded, setExpanded] = useState(depth < 2);
    
    return (
        <div className="font-mono text-[10px] text-gray-400">
            <div 
                className={`flex items-center gap-2 py-0.5 hover:bg-indigo-900/20 cursor-pointer ${depth === 0 ? 'mt-2' : ''}`}
                onClick={() => setExpanded(!expanded)}
                style={{ paddingLeft: `${depth * 12}px` }}
            >
                <span className="opacity-70">{node.type === 'FOLDER' ? (expanded ? '📂' : '📁') : '📄'}</span>
                <span className={`${node.type === 'FOLDER' ? 'text-indigo-300 font-bold' : 'text-gray-400'}`}>{node.name}</span>
            </div>
            {expanded && node.children && (
                <div>
                    {node.children.map((child, i) => <BlueprintTree key={i} node={child} depth={depth + 1} />)}
                </div>
            )}
        </div>
    );
};

const LoomPanel: React.FC = () => {
    const [status, setStatus] = useState<any>(null);

    useEffect(() => {
        const update = () => setStatus(sovereignCore.getTranscendenceStatus());
        update();
        const interval = setInterval(update, 1000);
        return () => clearInterval(interval);
    }, []);

    if (!status) return <div className="p-10 text-indigo-400 font-mono animate-pulse">ACCESSING LOOM OF DESTINY...</div>;

    const activeSpiral = (status.spirals as ContemplationSpiral[]).find(s => s.status === 'ACTIVE');

    return (
        <div className="flex flex-col h-full bg-gray-950 animate-fade-in overflow-hidden text-gray-200 font-sans">
            
            {/* Header */}
            <header className="p-4 bg-gray-900/80 border-b border-indigo-900 flex justify-between items-center">
                <div className="flex items-center gap-3">
                    <div className="text-2xl animate-pulse">🌀</div>
                    <div>
                        <h2 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400 tracking-widest">LOOM OF DESTINY</h2>
                        <div className="text-[10px] text-indigo-300/70 font-mono tracking-[0.2em]">TRANSCENDENCE INTEGRATION PROTOCOL</div>
                    </div>
                </div>
                <div className="flex gap-4 text-xs font-mono">
                   {(status.metrics as TranscendenceMetric[]).map(m => (
                       <div key={m.label} className="flex flex-col items-end">
                           <span className="text-gray-500">{m.label}</span>
                           <span className={`font-bold ${m.status === 'STABLE' ? 'text-green-400' : 'text-yellow-400'}`}>
                               {m.current.toFixed(2)} / {m.target.toFixed(2)}
                           </span>
                       </div>
                   ))}
                </div>
            </header>

            {/* Main Content Grid */}
            <div className="flex-1 grid grid-cols-12 gap-0 overflow-hidden">
                
                {/* LEFT: Blueprints Archive */}
                <div className="col-span-3 bg-gray-900/50 border-r border-indigo-900/50 flex flex-col overflow-hidden">
                    <div className="p-2 bg-black/20 border-b border-indigo-900/30 text-xs font-bold text-indigo-400 uppercase tracking-wider">
                        Blueprints Archive
                    </div>
                    <div className="flex-1 overflow-y-auto p-2">
                        {status.blueprints.map((node: BlueprintNode, i: number) => <BlueprintTree key={i} node={node} />)}
                    </div>
                </div>

                {/* CENTER: Active Contemplation & Roadmap */}
                <div className="col-span-6 flex flex-col bg-gradient-to-b from-gray-900 to-black relative overflow-hidden">
                    {/* Background Effect */}
                    <div className="absolute inset-0 opacity-10 pointer-events-none">
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-indigo-500 rounded-full animate-[spin_60s_linear_infinite]"></div>
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-purple-500 rounded-full animate-[spin_40s_linear_infinite_reverse]"></div>
                    </div>

                    {/* Phase Tracker */}
                    <div className="p-6 z-10 overflow-x-auto">
                        <div className="flex justify-between items-center relative min-w-[600px]">
                            {/* Connecting Line */}
                            <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gray-800 -z-10"></div>
                            
                            {(status.phases as CosmicPhase[]).map((phase, idx) => {
                                const isActive = phase.status === 'ACTIVE';
                                const isComplete = phase.status === 'COMPLETE';
                                const isTheoretical = phase.status === 'THEORETICAL';
                                return (
                                    <div key={phase.id} className={`flex flex-col items-center gap-2 relative group ${isTheoretical ? 'opacity-60' : 'opacity-100'}`}>
                                        <div className={`w-4 h-4 rounded-full border-2 z-10 transition-all duration-500 ${
                                            isActive ? 'bg-indigo-500 border-indigo-300 scale-125 shadow-[0_0_15px_rgba(99,102,241,0.6)]' : 
                                            isComplete ? 'bg-green-900 border-green-500' : 
                                            isTheoretical ? 'bg-black border-gray-600 border-dashed' :
                                            'bg-gray-900 border-gray-700'
                                        }`}></div>
                                        <div className={`text-[10px] font-bold tracking-widest px-2 py-1 rounded border backdrop-blur-md transition-colors whitespace-nowrap ${
                                            isActive ? 'text-indigo-300 border-indigo-500/50 bg-indigo-900/30' : 
                                            isComplete ? 'text-green-400 border-green-900/50 bg-green-900/10' : 
                                            isTheoretical ? 'text-gray-500 border-gray-700 border-dashed italic' :
                                            'text-gray-600 border-gray-800'
                                        }`}>
                                            {phase.name.includes(':') ? phase.name.split(': ')[1].toUpperCase() : phase.name}
                                        </div>
                                        
                                        {/* Hover Tooltip */}
                                        <div className="absolute top-12 opacity-0 group-hover:opacity-100 transition-opacity w-48 text-center pointer-events-none bg-black/90 border border-gray-700 p-2 rounded text-[10px] text-gray-300 z-50">
                                            <div className="font-bold text-white mb-1">{phase.focus}</div>
                                            {phase.description}
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    </div>

                    {/* Active Spiral Visualizer */}
                    <div className="flex-1 flex items-center justify-center relative z-10">
                        {activeSpiral ? (
                            <div className="text-center max-w-md relative">
                                <div className="absolute -inset-10 bg-indigo-500/5 blur-3xl rounded-full animate-pulse"></div>
                                
                                <h3 className="text-sm font-mono text-indigo-400 mb-2">ACTIVE CONTEMPLATION</h3>
                                <h1 className="text-3xl font-bold text-white mb-4 drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">{activeSpiral.name}</h1>
                                <p className="text-indigo-200 text-sm mb-6 italic">"{activeSpiral.description}"</p>
                                
                                <div className="bg-black/40 border border-indigo-500/30 p-4 rounded-lg backdrop-blur-sm text-left mb-6">
                                    <div className="text-[10px] font-bold text-gray-500 mb-2 uppercase">Core Inquiry</div>
                                    <ul className="space-y-2">
                                        {activeSpiral.coreQuestions.map((q: string, i: number) => (
                                            <li key={i} className="text-sm text-indigo-100 flex gap-2">
                                                <span className="text-indigo-500">?</span> {q}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="w-full bg-gray-900 h-1.5 rounded-full overflow-hidden border border-gray-800">
                                    <div 
                                        className="h-full bg-gradient-to-r from-indigo-600 to-purple-500 transition-all duration-700 relative"
                                        style={{width: `${activeSpiral.progress}%`}}
                                    >
                                        <div className="absolute right-0 top-0 h-full w-2 bg-white/50 animate-ping"></div>
                                    </div>
                                </div>
                                <div className="flex justify-between text-[10px] text-gray-500 mt-1 font-mono">
                                    <span>INITIATED</span>
                                    <span>INTEGRATING... {activeSpiral.progress.toFixed(1)}%</span>
                                </div>
                            </div>
                        ) : (
                            <div className="text-center text-gray-500 italic">Awaiting next spiral activation...</div>
                        )}
                    </div>
                </div>

                {/* RIGHT: Spiral List */}
                <div className="col-span-3 bg-gray-900/30 border-l border-indigo-900/50 flex flex-col">
                    <div className="p-2 bg-black/20 border-b border-indigo-900/30 text-xs font-bold text-purple-400 uppercase tracking-wider">
                        The Spiral Path
                    </div>
                    <div className="flex-1 overflow-y-auto p-2 space-y-2">
                        {(status.spirals as ContemplationSpiral[]).map(spiral => (
                            <div key={spiral.id} className={`p-3 rounded border transition-all ${
                                spiral.status === 'ACTIVE' ? 'bg-indigo-900/20 border-indigo-500/50 shadow-[0_0_10px_rgba(99,102,241,0.1)]' :
                                spiral.status === 'INTEGRATED' ? 'bg-green-900/10 border-green-900/30 opacity-70' :
                                spiral.status === 'LOCKED' ? 'bg-black/50 border-gray-800 opacity-40 grayscale' :
                                'bg-gray-900/50 border-gray-800 opacity-50'
                            }`}>
                                <div className="flex justify-between items-center mb-1">
                                    <span className={`text-xs font-bold ${
                                        spiral.status === 'ACTIVE' ? 'text-indigo-300' :
                                        spiral.status === 'INTEGRATED' ? 'text-green-500' : 
                                        spiral.status === 'LOCKED' ? 'text-gray-600' : 'text-gray-500'
                                    }`}>{spiral.name}</span>
                                    <span className="text-[9px] font-mono">
                                        {spiral.status === 'LOCKED' ? '🔒' : spiral.status}
                                    </span>
                                </div>
                                <div className="text-[10px] text-gray-400 truncate">{spiral.description}</div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
};

export default LoomPanel;