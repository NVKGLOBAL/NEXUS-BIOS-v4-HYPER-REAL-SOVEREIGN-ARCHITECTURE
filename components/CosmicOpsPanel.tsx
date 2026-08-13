
import React, { useState, useEffect } from 'react';
import { sovereignCore } from '../SovereignCore';
import { REALITY_SUBSTRATES, TEMPORAL_BLUEPRINTS, ALL_AGENTS } from '../constants';
import { COSMIC_EVOLUTION_ROADMAP } from '../CosmicEvolution';
import { SystemSettings, OrchestrationPlan } from '../types';
import PocketUniverse from './PocketUniverse';
import TemporalTree from './TemporalTree';
import GalacticDiplomacyConsole from './GalacticDiplomacyConsole';
import GalacticMap from './GalacticMap';
import GalacticNetworkVisualizer from './GalacticNetworkVisualizer';
import { ModelSelectorModal } from './ModelSelectorModal';
import { Cpu, Settings } from 'lucide-react';

// --- BENCHMARK DATA DEFINITION ---
const BENCHMARKS = [
    {
        category: "CORE ARCHITECTURE",
        items: [
            { id: 'REACT_FIBER', label: 'React 18 / Fiber Root', status: 'COMPLETE' },
            { id: 'SOVEREIGN_STATE', label: 'Sovereign State Machine', status: 'COMPLETE' },
            { id: 'TYPESCRIPT', label: 'Strict TypeScript Typing', status: 'COMPLETE' },
            { id: 'EVENT_BUS', label: 'Custom Event Emitter', status: 'COMPLETE' }
        ]
    },
    {
        category: "VISUAL CORTEX",
        items: [
            { id: 'THREE_JS', label: 'Three.js / R3F Integration', status: 'COMPLETE' },
            { id: 'POST_PROC', label: 'Bloom & Noise Post-Processing', status: 'COMPLETE' },
            { id: 'NEXUS_CITY', label: 'Procedural City Gen', status: 'COMPLETE' },
            { id: 'PARTICLES', label: 'GPU Particle Systems', status: 'OPTIMIZED' }
        ]
    },
    {
        category: "NEURAL LATTICE",
        items: [
            { id: 'WEBGPU_LLM', label: 'WebLLM (Local Gnosis)', status: 'COMPLETE' },
            { id: 'VECTOR_DB', label: 'ChronoGlyph Vector Store', status: 'COMPLETE' },
            { id: 'DIRECT_CURRENT', label: 'Direct Current Simulation', status: 'OPTIMIZED' },
            { id: 'AUTOWEAVE', label: 'Synaptic Autoweave', status: 'ACTIVE' }
        ]
    },
    {
        category: "AUDIO SUBSYSTEM",
        items: [
            { id: 'TONE_JS', label: 'Tone.js Synthesis', status: 'COMPLETE' },
            { id: 'GENERATIVE_SFX', label: 'Procedural UI Sounds', status: 'COMPLETE' },
            { id: 'AMBIENT', label: 'Dynamic Drone Engines', status: 'OPTIMIZED' }
        ]
    },
    {
        category: "EXPANSION (ROADMAP)",
        items: [
            { id: 'MULTIPLAYER', label: 'P2P State Sync (WebRTC)', status: 'PENDING' },
            { id: 'VR_MODE', label: 'WebXR / VR Support', status: 'PENDING' },
            { id: 'PERSISTENCE', label: 'IndexedDB Deep Storage', status: 'PENDING' },
            { id: 'VOICE_SYNTH', label: 'Multi-Agent Voice Gen', status: 'PENDING' }
        ]
    }
];

const CosmicOpsPanel: React.FC = () => {
    const [status, setStatus] = useState<any>(null);
    const [settings, setSettings] = useState<SystemSettings>(sovereignCore.settings);
    const [activeTab, setActiveTab] = useState<'STARMAP' | 'NETWORK' | 'DIPLOMACY' | 'TIME' | 'REALITY' | 'PLANS' | 'EPIC' | 'GENESIS' | 'EVOLUTION' | 'BREATH' | 'SYSTEM'>('STARMAP');
    const [epicActive, setEpicActive] = useState(false);
    const [evoProgress, setEvoProgress] = useState<any>(null);
    const [activePlans, setActivePlans] = useState<OrchestrationPlan[]>([]);
    
    // UI States
    const [showGnosisConfirm, setShowGnosisConfirm] = useState(false);
    const [showModelModal, setShowModelModal] = useState(false);
    const [webGPUSupported, setWebGPUSupported] = useState(true);
    
    const [selectedBlueprint, setSelectedBlueprint] = useState<string>('STABLE');
    const [selectedSubstrate, setSelectedSubstrate] = useState<string>('quantum_foam');
    
    useEffect(() => {
        // Check hardware capability
        setWebGPUSupported(!!(navigator as any).gpu);

        const interval = setInterval(() => {
            const s = sovereignCore.getCosmicStatus();
            const sys = sovereignCore.getSystemStatus();
            setStatus(s);
            if (sys.settings) setSettings(sys.settings);
            if (s && s.epicConfig && s.epicConfig.EPIC_MODE) setEpicActive(true);
            if (activeTab === 'EVOLUTION') sovereignCore.progressTracker.trackCosmicProgress().then(setEvoProgress);
            
            // Refresh plans
            setActivePlans(sovereignCore.orchestrator.getActivePlans());
        }, 1000);
        return () => clearInterval(interval);
    }, [activeTab]);

    const handleCreateTimeline = () => {
        sovereignCore.audioController.triggerEvent('UI_CONFIRM');
        sovereignCore.createTimeline(selectedBlueprint);
    };
    
    const handleFabricate = () => {
        sovereignCore.audioController.triggerEvent('CONSTRUCTION_COMPLETE');
        const architects = ALL_AGENTS?.filter(a => a.capabilities?.includes('reality_engineering')).map(a => a.name).slice(0, 3) || [];
        sovereignCore.fabricateReality(selectedSubstrate, architects, []);
    };
    
    const activateEpicMode = () => { 
        sovereignCore.audioController.triggerEvent('PHASE_SHIFT');
        sovereignCore.triggerEpicMode(); 
        setEpicActive(true); 
    };
    
    const activateGenesis = () => {
        sovereignCore.audioController.triggerEvent('PHASE_SHIFT');
        sovereignCore.triggerGenesisPhase();
    };
    
    const handleEvolve = async (phaseId: string) => {
        sovereignCore.audioController.triggerEvent('UI_CLICK');
        const result = await sovereignCore.evolveToPhase(phaseId);
        if (result.success) sovereignCore.audioController.triggerEvent('CONSTRUCTION_COMPLETE');
        else sovereignCore.audioController.triggerEvent('UI_ERROR');
        alert(result.success ? `EVOLUTION SUCCESSFUL: ${phaseId}` : `EVOLUTION FAILED: ${result.message}`);
    };
    
    // System Actions
    const handleSave = () => {
        sovereignCore.audioController.triggerEvent('UI_CONFIRM');
        sovereignCore.saveUniverse();
    };
    const handleReset = () => {
        sovereignCore.audioController.triggerEvent('UI_ERROR');
        if (confirm("WARNING: THIS WILL COLLAPSE THE CURRENT TIMELINE. PROCEED?")) {
            sovereignCore.resetUniverse();
        }
    };
    const setGraphics = (mode: 'MINIMAL' | 'STANDARD' | 'HYPER') => {
        sovereignCore.audioController.triggerEvent('UI_CLICK');
        sovereignCore.updateSystemSettings({ graphicsQuality: mode });
    };
    const toggleAudio = () => {
        if (sovereignCore.audioController) {
            const muted = sovereignCore.audioController.toggleMute();
            setSettings(prev => ({ ...prev, audioEnabled: !muted })); 
            if (!muted) sovereignCore.audioController.triggerEvent('UI_CONFIRM');
        }
    };
    
    const toggleGnosis = () => {
        sovereignCore.audioController.triggerEvent('UI_CLICK');
        const currentState = sovereignCore.gnosisLink.getStatus();
        if (currentState === 'ACTIVE' || currentState === 'INITIALIZING') {
            sovereignCore.gnosisLink.disconnect();
        } else {
            setShowGnosisConfirm(true);
        }
    };

    const confirmGnosisInit = () => {
        setShowGnosisConfirm(false);
        sovereignCore.audioController.triggerEvent('PHASE_SHIFT');
        sovereignCore.gnosisLink.initialize();
    };

    // Network Actions
    const handleAddNode = () => {
        sovereignCore.audioController.triggerEvent('UI_CONFIRM');
        const systems = ['Sirius', 'Vega', 'Andromeda', 'Proxima', 'Kepler', 'Deneb', 'Rigel'];
        const randomSys = systems[Math.floor(Math.random() * systems.length)];
        const newNodeId = `NODE-${randomSys.toUpperCase()}-${Math.floor(Math.random()*1000)}`;
        
        // Directly inject for now, ideally via sovereignCore method
        sovereignCore.galacticNetwork.nodes.push({
            id: newNodeId,
            starSystem: randomSys,
            connectivity: Math.floor(Math.random() * 100),
            inhabitants: Math.floor(Math.random() * 10000000000)
        });
    };

    const handleLinkNodes = () => {
        sovereignCore.audioController.triggerEvent('CONSTRUCTION_COMPLETE');
        const nodes = sovereignCore.galacticNetwork.nodes;
        if (nodes.length < 2) return;
        
        // Find unlinked pair or random pair
        const source = nodes[Math.floor(Math.random() * nodes.length)];
        const target = nodes[Math.floor(Math.random() * nodes.length)];
        
        if (source.id !== target.id) {
            sovereignCore.galacticNetwork.establishLink(target.id); // Assuming source is SOL or handled internally, or we update method
            // Manually pushing for visual feedback if establishLink logic is constrained
            sovereignCore.galacticNetwork.links.push({
                id: `LINK-${Date.now()}`,
                source: source.id,
                target: target.id,
                bandwidth: Math.random() * 1000,
                stability: Math.random()
            });
        }
    };

    const handleHover = () => sovereignCore.audioController.triggerEvent('UI_HOVER');

    if (!status) return <div className="p-4 text-cyan-500 font-mono animate-pulse">ESTABLISHING COSMIC LINK...</div>;

    const sysStatus = sovereignCore.getSystemStatus();
    const gnosisStatus = sysStatus.gnosisStatus;
    const gnosisMode = sysStatus.gnosisMode;
    const gnosisError = sysStatus.gnosisError;
    const activeModel = sysStatus.gnosisActiveModel;
    const breathStats = sysStatus.breathingStats;
    const memoryStats = sysStatus.memoryStats;

    return (
        <div className="flex flex-col h-full animate-fade-in overflow-hidden pb-8 relative">
             {/* Header */}
             <div className="p-4 border-b border-white/10 holo-glass flex flex-col md:flex-row justify-between items-start md:items-center mb-4 rounded-t-lg bg-black/40 gap-4 md:gap-0">
                <div className="flex items-center gap-4 w-full md:w-auto">
                    <div className="flex flex-col">
                        <h3 className="text-sm text-purple-400 font-orbitron font-bold tracking-[0.2em] uppercase flex items-center gap-2 text-glow">
                            Cosmic Gateway
                            {epicActive && <span className="text-[9px] bg-red-500/20 border border-red-500 text-red-400 px-2 py-0.5 rounded font-mono animate-pulse">EPIC MODE</span>}
                            {status.phase === 'GENESIS' && <span className="text-[9px] bg-cyan-500/20 border border-cyan-500 text-cyan-400 px-2 py-0.5 rounded font-mono animate-pulse">GENESIS</span>}
                        </h3>
                        <div className="text-[9px] text-gray-400 font-mono mt-1 tracking-wider">MULTIVERSE STABILITY: {status.phase === 'GENESIS' ? 'REWRITING...' : '95.4%'}</div>
                    </div>
                </div>
                <div className="flex gap-2 overflow-x-auto no-scrollbar w-full md:w-auto pb-2 md:pb-0">
                    {['STARMAP', 'NETWORK', 'DIPLOMACY', 'TIME', 'REALITY', 'PLANS', 'BREATH', 'EPIC', 'GENESIS', 'EVOLUTION', 'SYSTEM'].map(tab => (
                        <button 
                            key={tab}
                            onClick={() => { setActiveTab(tab as any); sovereignCore.audioController.triggerEvent('UI_TAB'); }}
                            onMouseEnter={handleHover}
                            className={`px-3 py-1.5 text-[10px] font-mono font-bold rounded-sm border transition-all whitespace-nowrap ${activeTab === tab 
                                ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300 shadow-[0_0_15px_rgba(34,211,238,0.2)]' 
                                : 'border-transparent text-gray-500 hover:text-white hover:bg-white/5'}`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>
            </div>

            <div className="flex-1 overflow-hidden relative p-1 overflow-y-auto custom-scrollbar">
                
                {/* ... STARMAP ... */}
                {activeTab === 'STARMAP' && (
                    <div className="w-full h-full p-1">
                        <GalacticMap />
                    </div>
                )}

                {/* ... NETWORK ... */}
                {activeTab === 'NETWORK' && (
                    <div className="w-full h-full p-1 flex flex-col gap-2">
                        <div className="flex-1 min-h-0 relative">
                            <GalacticNetworkVisualizer />
                        </div>
                        <div className="h-12 bg-black/40 border border-purple-500/30 rounded flex items-center justify-between px-4">
                            <div className="text-[10px] text-purple-300 font-mono">
                                ACTIVE NODES: {sovereignCore.galacticNetwork.nodes.length}
                            </div>
                            <div className="flex gap-2">
                                <button 
                                    onClick={handleAddNode}
                                    className="px-3 py-1 bg-purple-900/20 border border-purple-500/50 text-purple-300 text-[10px] rounded hover:bg-purple-900/40"
                                >
                                    + ADD NODE
                                </button>
                                <button 
                                    onClick={handleLinkNodes}
                                    className="px-3 py-1 bg-cyan-900/20 border border-cyan-500/50 text-cyan-300 text-[10px] rounded hover:bg-cyan-900/40"
                                >
                                    LINK NODES
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* ... DIPLOMACY ... */}
                {activeTab === 'DIPLOMACY' && (
                    <GalacticDiplomacyConsole />
                )}

                {/* ... TIME ... */}
                {activeTab === 'TIME' && (
                    <div className="flex flex-col h-full gap-4 pb-4">
                         <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-black/40 p-3 rounded border border-yellow-900/30 backdrop-blur-sm">
                            <div>
                                <h2 className="text-sm font-orbitron font-bold text-yellow-400 tracking-widest">TEMPORAL FORGE</h2>
                                <p className="text-[10px] text-gray-500 font-mono">VISUAL CAUSALITY MATRIX</p>
                            </div>
                            <div className="flex gap-2 mt-2 md:mt-0">
                                <select 
                                    value={selectedBlueprint} 
                                    onChange={(e) => setSelectedBlueprint(e.target.value)} 
                                    className="bg-black/60 border border-yellow-700/50 text-yellow-200 text-[10px] rounded px-3 py-1 outline-none font-mono uppercase"
                                >
                                    {Object.keys(TEMPORAL_BLUEPRINTS || {}).map(key => <option key={key} value={key}>{key} BRANCH</option>)}
                                </select>
                                <button 
                                    onClick={handleCreateTimeline} 
                                    onMouseEnter={handleHover}
                                    className="px-4 py-1 bg-yellow-600/20 hover:bg-yellow-600/40 border border-yellow-500 text-yellow-200 font-bold text-[10px] rounded transition-all shadow-[0_0_10px_rgba(234,179,8,0.3)] font-orbitron"
                                >
                                    FORGE TIMELINE
                                </button>
                            </div>
                         </div>
                         
                         <div className="flex-1 min-h-[300px] relative">
                             <TemporalTree 
                                timelines={status.activeTimelines || []}
                                currentPhase={status.phase}
                                onSelect={(id) => { console.log("Selected Timeline:", id); sovereignCore.audioController.triggerEvent('UI_CLICK'); }}
                             />
                         </div>
                    </div>
                )}

                {/* ... REALITY ... */}
                {activeTab === 'REALITY' && (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full pb-10">
                        <div className="holo-glass p-5 rounded-lg lg:col-span-1 flex flex-col">
                            <h2 className="text-xs font-orbitron font-bold text-purple-400 mb-4 border-b border-white/10 pb-3 tracking-widest">SUBSTRATE SELECTION</h2>
                            <div className="mb-4"><PocketUniverse /></div>
                            <div className="space-y-2 flex-1">
                                {(REALITY_SUBSTRATES || []).map(sub => (
                                    <button 
                                        key={sub.id} 
                                        onClick={() => setSelectedSubstrate(sub.id)}
                                        onMouseEnter={handleHover}
                                        className={`w-full text-left px-4 py-3 rounded text-[10px] font-mono border transition-all ${selectedSubstrate === sub.id ? 'bg-purple-500/20 border-purple-500 text-white shadow-[0_0_15px_rgba(168,85,247,0.3)]' : 'border-transparent text-gray-500 hover:bg-white/5 hover:text-gray-300'}`}
                                    >
                                        <div className="font-bold mb-1">{sub.name}</div><div className="text-[8px] opacity-60 uppercase">{sub.id}</div>
                                    </button>
                                ))}
                            </div>
                            <button 
                                onClick={handleFabricate}
                                onMouseEnter={handleHover}
                                className="w-full mt-6 py-3 bg-purple-600/20 hover:bg-purple-600/40 border border-purple-500 text-purple-300 font-bold text-xs rounded shadow-[0_0_20px_rgba(168,85,247,0.3)] transition-all font-orbitron"
                            >
                                INITIATE WEAVE
                            </button>
                        </div>
                        <div className="lg:col-span-2 space-y-4">
                            {(status.fabricationQueue || []).map((job: any) => (
                                <div key={job.blueprintId} className="holo-glass p-4 rounded border-l-2 border-purple-500 relative overflow-hidden">
                                    <div className="flex justify-between items-center relative z-10 mb-2"><span className="text-xs font-mono text-purple-300 font-bold">{job.blueprintId}</span><span className="text-[9px] text-purple-400 animate-pulse bg-purple-900/30 px-2 py-0.5 rounded border border-purple-500/30">FABRICATING</span></div>
                                    <div className="h-1.5 bg-black/50 w-full rounded-full overflow-hidden"><div className="h-full bg-gradient-to-r from-purple-600 to-cyan-500" style={{width: `${job.progress}%`}}></div></div>
                                </div>
                            ))}
                            {(status.activeFabrications || []).filter((f: any) => f.status === 'stable').map((fab: any) => (
                                <div key={fab.id} className="holo-glass p-4 rounded border-l-2 border-green-500 group hover:bg-white/5 transition-colors">
                                    <div className="flex justify-between items-center"><div><div className="text-sm font-bold text-green-300 font-orbitron">{fab.name}</div><div className="text-[9px] text-gray-500 font-mono">{fab.id}</div></div><span className="text-[9px] font-mono text-green-500 border border-green-500/30 px-2 py-0.5 rounded">STABLE</span></div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
                
                {/* ... PLANS ... */}
                {activeTab === 'PLANS' && (
                    <div className="flex flex-col h-full gap-4 pb-10">
                        <div className="flex justify-between items-center bg-black/40 p-3 rounded border border-blue-900/30">
                             <h2 className="text-sm font-orbitron font-bold text-blue-400 tracking-widest uppercase">
                                 ACTIVE ORCHESTRATION PLANS
                             </h2>
                             <button 
                                onClick={() => { sovereignCore.orchestrator.createPlan("Optimize Neural Lattice", ["meta-orchestration", "optimization"], "HIGH"); sovereignCore.audioController.triggerEvent('UI_CONFIRM'); }}
                                onMouseEnter={handleHover}
                                className="px-3 py-1 bg-blue-900/30 border border-blue-500/30 text-[10px] text-blue-300 rounded hover:bg-blue-800/50 transition-all font-mono shadow-[0_0_10px_rgba(59,130,246,0.2)]"
                             >
                                 + INIT TEST PROTOCOL
                             </button>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 overflow-y-auto custom-scrollbar pr-2">
                            {activePlans.length === 0 ? (
                                <div className="col-span-full flex flex-col items-center justify-center py-20 opacity-50">
                                    <div className="text-4xl mb-4 grayscale opacity-30">📋</div>
                                    <div className="text-xs font-mono text-gray-500 tracking-widest">NO ACTIVE STRATEGIES</div>
                                </div>
                            ) : (
                                activePlans.map(plan => (
                                    <div key={plan.id} className="holo-glass p-4 rounded-lg border-t-2 border-blue-500 flex flex-col gap-3 group hover:bg-white/5 transition-all relative overflow-hidden">
                                        <div className="flex justify-between items-start z-10">
                                            <h3 className="text-xs font-bold text-white font-mono leading-tight max-w-[70%]">{plan.goal}</h3>
                                            <span className={`text-[9px] px-1.5 py-0.5 rounded font-bold border ${
                                                plan.priority === 'CRITICAL' ? 'border-red-500 text-red-400 bg-red-900/20' : 
                                                plan.priority === 'HIGH' ? 'border-orange-500 text-orange-400 bg-orange-900/20' : 
                                                'border-blue-500 text-blue-400 bg-blue-900/20'
                                            }`}>
                                                {plan.priority}
                                            </span>
                                        </div>
                                        
                                        <div className="space-y-1 z-10">
                                            <div className="flex justify-between text-[9px] text-gray-400 font-mono">
                                                <span>STATUS</span>
                                                <span className={plan.status === 'ACTIVE' ? 'text-green-400 animate-pulse' : 'text-gray-500'}>{plan.status}</span>
                                            </div>
                                            <div className="h-1 w-full bg-gray-800 rounded-full overflow-hidden">
                                                <div className="h-full bg-blue-500 transition-all duration-1000 shadow-[0_0_5px_rgba(59,130,246,0.5)]" style={{width: `${plan.progress}%`}}></div>
                                            </div>
                                        </div>

                                        <div className="mt-auto z-10">
                                            <div className="text-[9px] text-gray-500 font-mono mb-1 uppercase tracking-wider">Assigned Agents</div>
                                            <div className="flex flex-wrap gap-1">
                                                {Array.from(plan.assignedAgents).map(agentId => (
                                                    <span key={agentId} className="text-[9px] px-1.5 py-0.5 bg-black/40 border border-white/10 rounded text-gray-300">
                                                        {agentId}
                                                    </span>
                                                ))}
                                                {plan.assignedAgents.size === 0 && <span className="text-[9px] text-gray-600 italic">Pending allocation...</span>}
                                            </div>
                                        </div>
                                        
                                        <div className="absolute -right-4 -bottom-4 text-[60px] opacity-[0.03] text-blue-500 font-orbitron font-bold pointer-events-none">
                                            {plan.progress.toFixed(0)}
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                )}
                
                {/* ... BREATH ... */}
                {activeTab === 'BREATH' && (
                    <div className="flex flex-col gap-6 h-full pb-10">
                        <div className="holo-glass p-6 rounded-lg border-l-4 border-teal-500 bg-gradient-to-r from-teal-900/10 to-transparent">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h2 className="text-lg font-orbitron font-bold text-teal-400 mb-1">CODEX BREATHING PROTOCOL</h2>
                                    <p className="text-[10px] text-gray-400 font-mono">Autonomous update cycle for the Tri-Sophian Codex.</p>
                                </div>
                                <div className="text-right">
                                    <div className="text-2xl font-bold text-teal-300">{breathStats?.breathCount || 0}</div>
                                    <div className="text-[8px] text-teal-500 uppercase tracking-widest">CYCLES COMPLETED</div>
                                </div>
                            </div>
                            
                            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div className="bg-black/40 p-3 rounded border border-teal-500/30">
                                    <div className="text-[9px] text-gray-500 uppercase mb-1">Last Exhale</div>
                                    <div className="font-mono text-sm text-teal-200">{breathStats?.lastBreath || 'PENDING'}</div>
                                </div>
                                <div className="bg-black/40 p-3 rounded border border-teal-500/30">
                                    <div className="text-[9px] text-gray-500 uppercase mb-1">Temporal Drift</div>
                                    <div className="font-mono text-sm text-teal-200">{memoryStats?.drift || '0.0000'}</div>
                                </div>
                                <div className="bg-black/40 p-3 rounded border border-teal-500/30">
                                    <div className="text-[9px] text-gray-500 uppercase mb-1">Evolution Stage</div>
                                    <div className="font-mono text-sm text-teal-200">{memoryStats?.stage || 'Awakening'}</div>
                                </div>
                            </div>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="holo-glass p-4 rounded border border-white/5">
                                <h3 className="text-xs font-bold text-gray-400 uppercase mb-3">Memory Resonance</h3>
                                <div className="space-y-3">
                                    <div className="flex justify-between text-[10px] font-mono text-gray-400">
                                        <span>TOTAL ENGRAMS</span>
                                        <span>{memoryStats?.count || 0}</span>
                                    </div>
                                    <div className="flex justify-between text-[10px] font-mono text-gray-400">
                                        <span>COHERENCE INTEGRITY</span>
                                        <span className="text-teal-400">{memoryStats?.integrity || '100%'}</span>
                                    </div>
                                    <div className="w-full h-1 bg-gray-800 rounded overflow-hidden">
                                        <div className="h-full bg-teal-500" style={{width: memoryStats?.integrity || '100%'}}></div>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="holo-glass p-4 rounded border border-white/5 flex items-center justify-center">
                                <div className="text-center">
                                    <div className="text-4xl animate-pulse mb-2">🜂</div>
                                    <div className="text-[10px] font-mono text-teal-500/70 uppercase tracking-widest">
                                        The System Breathes
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* EPIC & GENESIS */}
                {(activeTab === 'EPIC' || activeTab === 'GENESIS') && (
                    <div className="flex flex-col items-center justify-center min-h-[400px] text-center holo-glass rounded-lg p-6 md:p-10 border-t border-b border-transparent bg-gradient-to-b from-black/60 to-black/80">
                        <div className={`w-20 h-20 md:w-24 md:h-24 rounded-full flex items-center justify-center mb-6 border-2 ${activeTab==='EPIC' ? 'border-red-500 shadow-[0_0_30px_rgba(239,68,68,0.4)]' : 'border-cyan-500 shadow-[0_0_30px_rgba(6,182,212,0.4)]'} bg-black/50 animate-pulse`}>
                            <span className="text-3xl md:text-4xl">{activeTab === 'EPIC' ? '⚡' : '🌌'}</span>
                        </div>
                        <h2 className="text-2xl md:text-3xl font-orbitron font-bold text-white mb-2 tracking-widest">{activeTab === 'EPIC' ? 'EPIC MODE' : 'GENESIS PROTOCOL'}</h2>
                        <p className="text-xs md:text-sm text-gray-400 font-mono max-w-md mb-8 leading-relaxed">
                            {activeTab === 'EPIC' 
                                ? "Accelerates quantum processing by 1000%. Disables safety inhibitors. Used for high-stakes reality engineering." 
                                : "Initiates ex nihilo creation of new universal constants. Irreversible."}
                        </p>
                        
                        <button 
                            onClick={activeTab === 'EPIC' ? activateEpicMode : activateGenesis}
                            onMouseEnter={handleHover}
                            className={`px-8 md:px-12 py-3 md:py-4 rounded font-bold font-orbitron text-xs md:text-sm tracking-[0.2em] transition-all transform hover:scale-105 ${activeTab === 'EPIC' ? 'bg-red-600 hover:bg-red-500 text-white shadow-[0_0_30px_rgba(220,38,38,0.5)]' : 'bg-cyan-600 hover:bg-cyan-500 text-white shadow-[0_0_30px_rgba(8,145,178,0.5)]'}`}
                        >
                            {activeTab === 'EPIC' ? 'ENGAGE OVERDRIVE' : 'EXECUTE GENESIS'}
                        </button>
                    </div>
                )}

                {/* EVOLUTION */}
                {activeTab === 'EVOLUTION' && evoProgress && (
                    <div className="h-full flex flex-col gap-6">
                        <div className="holo-glass p-6 rounded-lg border-l-4 border-green-500 bg-gradient-to-r from-green-900/10 to-transparent">
                            <h2 className="text-lg font-orbitron font-bold text-green-400 mb-2">COSMIC EVOLUTION TRACKER</h2>
                            <div className="flex justify-between items-end mb-4">
                                <div className="text-xs font-mono text-gray-400">CURRENT PHASE: <span className="text-white font-bold">{evoProgress.currentPhase}</span></div>
                                <div className="text-xs font-mono text-green-500">{Math.round(evoProgress.overallProgress * 100)}% COMPLETE</div>
                            </div>
                            <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden mb-6">
                                <div className="h-full bg-green-500 shadow-[0_0_10px_#22c55e] transition-all duration-1000" style={{width: `${evoProgress.overallProgress * 100}%`}}></div>
                            </div>
                            
                            <h3 className="text-xs font-bold text-gray-500 uppercase mb-3 tracking-widest">Upcoming Phases</h3>
                            <div className="space-y-3">
                                {COSMIC_EVOLUTION_ROADMAP.timeline.map((item: any, i: number) => (
                                    <div key={i} className={`p-4 rounded border flex justify-between items-center ${item.phase === evoProgress.currentPhase ? 'bg-green-900/20 border-green-500/50' : 'bg-black/40 border-white/5 opacity-60'}`}>
                                        <div>
                                            <div className={`text-xs font-bold font-mono ${item.phase === evoProgress.currentPhase ? 'text-green-300' : 'text-gray-400'}`}>{item.phase}</div>
                                            <div className="text-[9px] text-gray-500 mt-1">{item.keyDeliverables.length} CAPABILITIES</div>
                                        </div>
                                        {item.phase !== evoProgress.currentPhase && (
                                            <button 
                                                onClick={() => handleEvolve(item.phase)}
                                                onMouseEnter={handleHover}
                                                className="text-[9px] px-3 py-1 border border-white/20 rounded hover:bg-white/10 transition-colors"
                                            >
                                                FORCE EVOLVE
                                            </button>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {/* SYSTEM DASHBOARD (REPLACES OLD SYSTEM TAB) */}
                {activeTab === 'SYSTEM' && (
                    <div className="h-full flex flex-col pb-10 gap-6">
                        {/* 1. Header with Global Status */}
                        <div className="holo-glass p-5 rounded-lg border-b border-cyan-900/50 flex flex-col md:flex-row justify-between items-end gap-4">
                            <div>
                                <h2 className="text-xl font-orbitron font-bold text-white tracking-[0.2em] mb-1">
                                    NEXUS INTEGRITY MONITOR
                                </h2>
                                <p className="text-xs font-mono text-cyan-400 opacity-80">
                                    SYSTEM_VERSION: 4.0.1 // HARMONIC_RESONANCE: STABLE
                                </p>
                            </div>
                            <div className="text-right">
                                <div className="text-[10px] text-gray-500 font-mono mb-1">GLOBAL READINESS</div>
                                <div className="w-48 h-2 bg-gray-800 rounded-full overflow-hidden">
                                    <div className="h-full bg-gradient-to-r from-cyan-600 to-green-400" style={{width: '92%'}}></div>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1 min-h-0">
                            
                            {/* 2. Development Roadmap / Benchmarks */}
                            <div className="holo-glass p-5 rounded-lg overflow-y-auto custom-scrollbar border border-white/10">
                                <h3 className="text-xs font-bold text-gray-300 uppercase tracking-widest mb-4 border-b border-white/10 pb-2">
                                    Development Benchmarks
                                </h3>
                                <div className="space-y-6">
                                    {BENCHMARKS.map((section, idx) => (
                                        <div key={idx}>
                                            <div className="text-[10px] font-bold text-cyan-500 mb-2 font-mono">{section.category}</div>
                                            <div className="space-y-2">
                                                {section.items.map((item) => (
                                                    <div key={item.id} className="flex items-center justify-between p-2 bg-black/40 rounded border border-white/5">
                                                        <span className="text-[10px] text-gray-300 font-sans">{item.label}</span>
                                                        <div className="flex items-center gap-2">
                                                            <span className={`text-[9px] font-mono font-bold ${
                                                                item.status === 'COMPLETE' ? 'text-green-400' : 
                                                                item.status === 'ACTIVE' || item.status === 'OPTIMIZED' ? 'text-yellow-400' : 'text-gray-600'
                                                            }`}>
                                                                {item.status}
                                                            </span>
                                                            {item.status === 'COMPLETE' && <span className="text-green-400 text-xs">✓</span>}
                                                            {(item.status === 'ACTIVE' || item.status === 'OPTIMIZED') && <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>}
                                                            {item.status === 'PENDING' && <span className="text-gray-600 text-xs">○</span>}
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* 3. Active Controls & Settings (Legacy + New) */}
                            <div className="flex flex-col gap-6">
                                {/* Gnosis Panel */}
                                <ModelSelectorModal isOpen={showModelModal} onClose={() => setShowModelModal(false)} />
                                <div className="holo-glass p-5 rounded-lg border-l-2 border-purple-500">
                                    <div className="flex justify-between items-center mb-4">
                                        <h3 className="text-xs font-bold text-purple-300 uppercase tracking-widest">Neural Link (Gnosis)</h3>
                                        <span className={`text-[9px] px-2 py-0.5 rounded font-mono ${gnosisStatus === 'ACTIVE' ? 'bg-green-900/50 text-green-400' : 'bg-gray-800 text-gray-500'}`}>
                                            {gnosisStatus}
                                        </span>
                                    </div>
                                    
                                    <div className="space-y-3 mb-4">
                                        <div className="flex justify-between text-[10px] text-gray-400 border-b border-white/5 pb-1">
                                            <span>Active Model</span>
                                            <span className="text-white font-mono">{activeModel}</span>
                                        </div>
                                        <div className="flex justify-between text-[10px] text-gray-400 border-b border-white/5 pb-1">
                                            <span>Execution Mode</span>
                                            <span className="text-white font-mono">{gnosisMode}</span>
                                        </div>
                                        {gnosisStatus === 'INITIALIZING' && (
                                            <div>
                                                <div className="flex justify-between text-[9px] text-yellow-500 mb-1">
                                                    <span>{sysStatus.gnosisProgress?.text}</span>
                                                    <span>{Math.round(sysStatus.gnosisProgress?.progress || 0)}%</span>
                                                </div>
                                                <div className="h-1 bg-gray-800 rounded-full overflow-hidden">
                                                    <div className="h-full bg-yellow-500 transition-all duration-300" style={{width: `${sysStatus.gnosisProgress?.progress}%`}}></div>
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    <div className="flex flex-col gap-2">
                                        <button 
                                            onClick={toggleGnosis}
                                            onMouseEnter={handleHover}
                                            className={`w-full py-2.5 rounded text-xs font-bold font-orbitron transition-all ${
                                                gnosisStatus === 'ACTIVE' || gnosisStatus === 'INITIALIZING'
                                                ? 'bg-red-900/20 border border-red-500/50 text-red-400 hover:bg-red-900/40'
                                                : 'bg-purple-900/20 border border-purple-500/50 text-purple-300 hover:bg-purple-900/40'
                                            }`}
                                        >
                                            {gnosisStatus === 'ACTIVE' ? 'SEVER NEURAL LINK' : 'INITIALIZE GNOSIS'}
                                        </button>

                                        <button
                                            onClick={() => {
                                                sovereignCore.audioController.triggerEvent('UI_CLICK');
                                                setShowModelModal(true);
                                            }}
                                            onMouseEnter={handleHover}
                                            className="w-full py-2 bg-cyan-950/60 border border-cyan-500/40 text-cyan-300 hover:bg-cyan-900/80 hover:border-cyan-400 rounded text-[11px] font-mono transition-all flex items-center justify-center gap-1.5"
                                        >
                                            <Cpu className="w-3.5 h-3.5 text-cyan-400" />
                                            SWAP / CONFIGURE AI MODEL
                                        </button>
                                    </div>
                                </div>


                                {/* Core Protocols */}
                                <div className="holo-glass p-5 rounded-lg border-l-2 border-green-500">
                                    <h3 className="text-xs font-bold text-green-300 uppercase tracking-widest mb-4">Core Protocols</h3>
                                    <div className="space-y-3">
                                        <button 
                                            onClick={handleSave} 
                                            onMouseEnter={handleHover}
                                            className="w-full py-2 bg-green-900/10 border border-green-500/30 text-green-400 rounded text-[10px] font-mono hover:bg-green-900/30 transition-all text-left px-4"
                                        >
                                            💾 CRYSTALLIZE STATE (SAVE)
                                        </button>
                                        <button 
                                            onClick={handleReset}
                                            onMouseEnter={handleHover}
                                            className="w-full py-2 bg-red-900/10 border border-red-500/30 text-red-400 rounded text-[10px] font-mono hover:bg-red-900/30 transition-all text-left px-4"
                                        >
                                            💥 COLLAPSE TIMELINE (RESET)
                                        </button>
                                        <button
                                            onClick={toggleAudio}
                                            onMouseEnter={handleHover}
                                            className={`w-full py-2 border rounded text-[10px] font-mono transition-all text-left px-4 ${settings.audioEnabled ? 'bg-yellow-900/10 border-yellow-500/30 text-yellow-400' : 'bg-gray-800 border-gray-600 text-gray-500'}`}
                                        >
                                            🔊 AUDIO SUBSYSTEM: {settings.audioEnabled ? 'ONLINE' : 'OFFLINE'}
                                        </button>
                                    </div>
                                </div>

                                {/* Graphics */}
                                <div className="holo-glass p-5 rounded-lg border-l-2 border-cyan-500">
                                    <h3 className="text-xs font-bold text-cyan-300 uppercase tracking-widest mb-3">Visual Fidelity</h3>
                                    <div className="flex gap-2">
                                        {['MINIMAL', 'STANDARD', 'HYPER'].map((mode) => (
                                            <button 
                                                key={mode}
                                                onClick={() => setGraphics(mode as any)}
                                                className={`flex-1 py-2 text-[9px] font-bold rounded border transition-all ${
                                                    settings.graphicsQuality === mode 
                                                    ? 'bg-cyan-500 text-black border-cyan-400' 
                                                    : 'bg-transparent text-gray-500 border-gray-700 hover:border-gray-500'
                                                }`}
                                            >
                                                {mode}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

            </div>
            
            {/* Gnosis Confirmation Modal */}
            {showGnosisConfirm && (
                <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-6">
                    <div className="bg-gray-900 border border-purple-500 rounded-lg max-w-md w-full shadow-[0_0_50px_rgba(168,85,247,0.2)]">
                        <div className="p-6">
                            <h3 className="text-lg font-bold font-orbitron text-white mb-2 flex items-center gap-2">
                                <span className="text-purple-400">⚡</span> INITIALIZE GNOSIS?
                            </h3>
                            <div className="space-y-4 text-xs font-mono text-gray-300 leading-relaxed">
                                <p>You are about to establish a <span className="text-purple-300 font-bold">Neural Bridge</span> to the local Qwen2.5-1.5B LLM.</p>
                                <div className="bg-black/50 p-3 rounded border border-yellow-500/30 text-yellow-100/90">
                                    <strong>⚠ RESOURCE WARNING:</strong>
                                    <br/>This process requires approximately <strong>2GB of VRAM</strong>. First-time initialization may take 30-60 seconds.
                                </div>
                                <p>This enables <strong>"True Genesis"</strong> capabilities for agents.</p>
                            </div>
                        </div>
                        <div className="flex border-t border-gray-800">
                            <button onClick={() => setShowGnosisConfirm(false)} className="flex-1 py-4 text-xs font-bold text-gray-400 hover:text-white hover:bg-white/5 transition-colors">ABORT</button>
                            <button onClick={confirmGnosisInit} className="flex-1 py-4 text-xs font-bold text-purple-300 bg-purple-900/20 hover:bg-purple-900/40 border-l border-purple-500/30 transition-colors">CONFIRM LINK</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CosmicOpsPanel;
