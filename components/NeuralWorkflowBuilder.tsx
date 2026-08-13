import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    Cpu, Zap, Play, Save, Trash2, Plus, 
    Settings, Globe, Database, Filter, 
    ArrowRight, MessageSquare, Code,
    Workflow, Share2, Target, Activity,
    ShieldCheck
} from 'lucide-react';
import { sovereignCore } from '../SovereignCore';

interface WorkflowNode {
    id: string;
    type: 'TRIGGER' | 'ACTION' | 'LOGIC' | 'AI';
    subType: string;
    label: string;
    x: number;
    y: number;
    inputs: number;
    outputs: number;
    settings: any;
    status: 'IDLE' | 'RUNNING' | 'SUCCESS' | 'ERROR';
}

interface WorkflowEdge {
    id: string;
    from: string;
    to: string;
    fromPort: number;
    toPort: number;
}

const NODE_TEMPLATES = [
    { type: 'TRIGGER', subType: 'SCHEDULE', label: 'Cron Trigger', icon: <Play className="w-4 h-4" />, inputs: 0, outputs: 1, desc: 'Execute on a schedule (e.g., Every 4h).' },
    { type: 'TRIGGER', subType: 'WEBHOOK', label: 'Webhook', icon: <Globe className="w-4 h-4" />, inputs: 0, outputs: 1, desc: 'Listen for HTTP requests from external systems.' },
    { type: 'AI', subType: 'AGENT_TASK', label: 'AI Agent Delegate', icon: <Cpu className="w-4 h-4" />, inputs: 1, outputs: 1, desc: 'Delegate reasoning task to a specialized agent.' },
    { type: 'AI', subType: 'SOP_OVERSIGHT', label: 'Angelic SOP Review', icon: <ShieldCheck className="w-4 h-4" />, inputs: 1, outputs: 1, desc: 'Verify actions against Ethical Core Axioms.' },
    { type: 'LOGIC', subType: 'FILTER', label: 'Synaptic Filter', icon: <Filter className="w-4 h-4" />, inputs: 1, outputs: 2, desc: 'Binary branching logic based on data attributes.' },
    { type: 'ACTION', subType: 'SOVEREIGN_SEARCH', label: 'Grounded Search', icon: <Plus className="w-4 h-4" />, inputs: 1, outputs: 1, desc: 'Perform search using current context in GnosisLink.' },
    { type: 'ACTION', subType: 'API_CALL', label: 'External SaaS Hook', icon: <ArrowRight className="w-4 h-4" />, inputs: 1, outputs: 1, desc: 'Call Salesforce, Stripe, or custom REST API.' },
    { type: 'ACTION', subType: 'STORAGE', label: 'Vault Persistence', icon: <Database className="w-4 h-4" />, inputs: 1, outputs: 0, desc: 'Store result as a Permanent Artifact in Akashic Vault.' },
];

export const NeuralWorkflowBuilder: React.FC = () => {
    const [nodes, setNodes] = useState<WorkflowNode[]>([]);
    const [edges, setEdges] = useState<WorkflowEdge[]>([]);
    const [selectedNode, setSelectedNode] = useState<string | null>(null);
    const [dragNode, setDragNode] = useState<string | null>(null);
    const [isExecuting, setIsExecuting] = useState(false);
    const [canvasPos, setCanvasPos] = useState({ x: 0, y: 0, zoom: 1 });
    const canvasRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Initial Workflow
        const initNodes: WorkflowNode[] = [
            { id: 'n1', type: 'TRIGGER', subType: 'SCHEDULE', label: 'Daily Market Audit', x: 100, y: 150, inputs: 0, outputs: 1, settings: {}, status: 'IDLE' },
            { id: 'n2', type: 'AI', subType: 'AGENT_TASK', label: 'Finance Agent Pro', x: 400, y: 150, inputs: 1, outputs: 1, settings: {}, status: 'IDLE' },
            { id: 'n3', type: 'ACTION', subType: 'STORAGE', label: 'Vault Persistence', x: 700, y: 150, inputs: 1, outputs: 0, settings: {}, status: 'IDLE' },
        ];
        const initEdges: WorkflowEdge[] = [
            { id: 'e1', from: 'n1', to: 'n2', fromPort: 0, toPort: 0 },
            { id: 'e2', from: 'n2', to: 'n3', fromPort: 0, toPort: 0 },
        ];
        setNodes(initNodes);
        setEdges(initEdges);
    }, []);

    // Zooming & Panning logic (Simplified)
    const handleWheel = (e: React.WheelEvent) => {
        if (e.ctrlKey) {
            setCanvasPos(p => ({ ...p, zoom: Math.max(0.5, Math.min(2, p.zoom - e.deltaY * 0.001)) }));
        } else {
            setCanvasPos(p => ({ ...p, x: p.x - e.deltaX, y: p.y - e.deltaY }));
        }
    };

    const addNode = (template: typeof NODE_TEMPLATES[0]) => {
        const newNode: WorkflowNode = {
            id: `node_${Date.now()}`,
            type: template.type as any,
            subType: template.subType,
            label: template.label,
            x: 200 - canvasPos.x,
            y: 200 - canvasPos.y,
            inputs: template.inputs,
            outputs: template.outputs,
            settings: {},
            status: 'IDLE'
        };
        setNodes(prev => [...prev, newNode]);
    };

    const deleteNode = (id: string) => {
        setNodes(prev => prev.filter(n => n.id !== id));
        setEdges(prev => prev.filter(e => e.from !== id && e.to !== id));
        if (selectedNode === id) setSelectedNode(null);
    };

    const runWorkflow = () => {
        setIsExecuting(true);
        sovereignCore.emitLog('WORKFLOW', 'START', 'Executing Neural Flux Workflow...');
        
        // Simulate step-by-step execution
        let delay = 0;
        nodes.forEach((node, i) => {
            setTimeout(() => {
                setNodes(prev => prev.map(n => n.id === node.id ? { ...n, status: 'RUNNING' } : n));
                setTimeout(() => {
                    setNodes(prev => prev.map(n => n.id === node.id ? { ...n, status: 'SUCCESS' } : n));
                    if (i === nodes.length - 1) setIsExecuting(false);
                }, 1000);
            }, delay);
            delay += 1200;
        });
    };

    const handleMouseMove = (e: React.MouseEvent) => {
        if (dragNode) {
            setNodes(prev => prev.map(n => n.id === dragNode ? { ...n, x: (e.clientX - 288 - canvasPos.x) / canvasPos.zoom, y: (e.clientY - canvasPos.y) / canvasPos.zoom } : n));
        }
    };

    const handleMouseUp = () => {
        setDragNode(null);
    };

    return (
        <div 
            className="flex h-full bg-[#020617] text-slate-200 overflow-hidden relative font-sans"
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
        >
            
            {/* Background Grid */}
            <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />

            {/* Side Toolbar (Node Library) */}
            <div className="w-72 bg-slate-900/80 border-r border-white/5 backdrop-blur-md z-20 flex flex-col">
                <div className="p-6 border-b border-white/5">
                    <h2 className="text-lg font-orbitron font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400">
                        NEURAL LOOM
                    </h2>
                    <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest mt-1">Workflow Architect</p>
                </div>
                
                <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
                    <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-2">Node Library</div>
                    {NODE_TEMPLATES.map(template => (
                        <div 
                            key={template.subType}
                            onClick={() => addNode(template)}
                            className="bg-slate-950/50 border border-slate-800 p-3 rounded-xl hover:border-cyan-500/50 hover:bg-cyan-500/5 transition-all cursor-pointer group"
                        >
                            <div className="flex items-center gap-3 mb-2">
                                <div className="p-2 bg-slate-800 rounded-lg text-cyan-400 group-hover:scale-110 transition-transform">
                                    {template.icon}
                                </div>
                                <span className="text-sm font-bold text-slate-300">{template.label}</span>
                            </div>
                            <p className="text-[10px] text-slate-500 line-clamp-2 leading-relaxed">{template.desc}</p>
                        </div>
                    ))}
                </div>

                <div className="p-4 border-t border-white/5 bg-black/20">
                    <button 
                        onClick={runWorkflow}
                        disabled={isExecuting || nodes.length === 0}
                        className="w-full py-3 bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 disabled:opacity-30 disabled:grayscale text-white font-bold rounded-xl shadow-[0_0_20px_rgba(34,211,238,0.2)] flex items-center justify-center gap-2 transition-all"
                    >
                        <Play className={`w-4 h-4 ${isExecuting ? 'animate-spin' : ''}`} />
                        {isExecuting ? 'EXECUTING...' : 'RUN WORKFLOW'}
                    </button>
                </div>
            </div>

            {/* Main Canvas Area */}
            <div 
                className="flex-1 relative overflow-hidden"
                onWheel={handleWheel}
                onMouseDown={(e) => { if(e.button === 1) console.log("Pan start") }}
            >
                <div 
                    className="absolute inset-0 touch-none"
                    style={{ 
                        transform: `translate(${canvasPos.x}px, ${canvasPos.y}px) scale(${canvasPos.zoom})`,
                        transformOrigin: '0 0'
                    }}
                >
                    {/* SVG Layer for Connections */}
                    <svg className="absolute inset-0 w-[5000px] h-[5000px] pointer-events-none z-0 overflow-visible">
                        <defs>
                            <marker id="arrow" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                                <path d="M 0 0 L 10 5 L 0 10 z" fill="#4f46e5" />
                            </marker>
                        </defs>
                        {edges.map(edge => {
                            const fromNode = nodes.find(n => n.id === edge.from);
                            const toNode = nodes.find(n => n.id === edge.to);
                            if (!fromNode || !toNode) return null;

                            const x1 = fromNode.x + 180;
                            const y1 = fromNode.y + 40;
                            const x2 = toNode.x;
                            const y2 = toNode.y + 40;
                            
                            const path = `M ${x1} ${y1} C ${x1 + 100} ${y1}, ${x2 - 100} ${y2}, ${x2} ${y2}`;

                            return (
                                <g key={edge.id}>
                                    <path 
                                        d={path} 
                                        fill="none" 
                                        stroke="#4f46e5" 
                                        strokeWidth="2" 
                                        strokeOpacity="0.6" 
                                        markerEnd="url(#arrow)"
                                    />
                                    {isExecuting && (
                                        <circle r="4" fill="#60a5fa">
                                            <animateMotion dur="1s" repeatCount="indefinite" path={path} />
                                        </circle>
                                    )}
                                </g>
                            );
                        })}
                    </svg>

                    {/* Nodes Layer */}
                    {nodes.map(node => (
                        <div
                            key={node.id}
                            className={`absolute w-48 p-4 rounded-xl border-2 transition-all cursor-move z-10 ${
                                selectedNode === node.id 
                                    ? 'border-cyan-500 bg-slate-900 shadow-[0_0_30px_rgba(34,211,238,0.2)]' 
                                    : 'border-slate-800 bg-slate-950/80 hover:border-slate-600'
                            }`}
                            style={{ left: node.x, top: node.y }}
                            onMouseDown={(e) => {
                                e.stopPropagation();
                                setSelectedNode(node.id);
                                setDragNode(node.id);
                            }}
                        >
                            <div className="flex justify-between items-start mb-3">
                                <div className={`p-2 rounded-lg ${
                                    node.type === 'TRIGGER' ? 'bg-amber-500/10 text-amber-500' :
                                    node.type === 'AI' ? 'bg-indigo-500/10 text-indigo-500' :
                                    node.type === 'LOGIC' ? 'bg-fuchsia-500/10 text-fuchsia-500' :
                                    'bg-emerald-500/10 text-emerald-500'
                                }`}>
                                    {node.type === 'TRIGGER' && <Zap className="w-4 h-4" />}
                                    {node.type === 'AI' && <Cpu className="w-4 h-4" />}
                                    {node.type === 'ACTION' && <ArrowRight className="w-4 h-4" />}
                                    {node.type === 'LOGIC' && <Filter className="w-4 h-4" />}
                                </div>
                                <div className="flex gap-1.5">
                                    <div className={`w-2 h-2 rounded-full ${
                                        node.status === 'RUNNING' ? 'bg-cyan-500 animate-pulse' :
                                        node.status === 'SUCCESS' ? 'bg-emerald-500' :
                                        node.status === 'ERROR' ? 'bg-rose-500' :
                                        'bg-slate-700'
                                    }`} />
                                </div>
                            </div>
                            <div className="text-xs font-bold text-white mb-1">{node.label}</div>
                            <div className="text-[10px] text-slate-500 font-mono italic">{node.subType}</div>

                            {/* Ports */}
                            {node.inputs > 0 && (
                                <div className="absolute top-1/2 -left-3 -translate-y-1/2 w-6 h-6 flex flex-col items-center justify-center gap-1">
                                    <div className="w-3 h-3 rounded-full bg-slate-800 border-2 border-slate-600 hover:border-cyan-500 transition-colors" />
                                </div>
                            )}
                            {node.outputs > 0 && (
                                <div 
                                    className="absolute top-1/2 -right-3 -translate-y-1/2 w-6 h-6 flex flex-col items-center justify-center gap-1 cursor-crosshair"
                                    onMouseDown={(e) => {
                                        e.stopPropagation();
                                        // Start drawing edge logic
                                    }}
                                >
                                    <div className="w-3 h-3 rounded-full bg-slate-800 border-2 border-slate-600 hover:border-cyan-500 transition-colors" />
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* Inspector Rail */}
            <AnimatePresence>
                {selectedNode && (
                    <motion.div 
                        initial={{ x: 400 }}
                        animate={{ x: 0 }}
                        exit={{ x: 400 }}
                        className="w-96 bg-slate-900 border-l border-white/5 z-30 flex flex-col"
                    >
                        <div className="p-6 border-b border-white/5 flex justify-between items-center">
                            <h3 className="text-sm font-bold font-orbitron text-white">NODE CONFIG</h3>
                            <button onClick={() => setSelectedNode(null)} className="text-slate-500 hover:text-white">✕</button>
                        </div>
                        <div className="flex-1 p-6 space-y-6 overflow-y-auto">
                            <div className="space-y-2">
                                <label className="text-[10px] uppercase font-bold text-slate-500 tracking-widest">Display Name</label>
                                <input 
                                    className="w-full bg-slate-950 border border-slate-800 p-3 rounded-lg text-sm text-slate-200 focus:outline-none focus:border-cyan-500 transition-all font-mono"
                                    value={nodes.find(n => n.id === selectedNode)?.label}
                                    onChange={(e) => {
                                        const val = e.target.value;
                                        setNodes(prev => prev.map(n => n.id === selectedNode ? { ...n, label: val } : n));
                                    }}
                                />
                            </div>

                            <div className="space-y-4">
                                <div className="text-[10px] uppercase font-bold text-slate-500 tracking-widest">Parameters</div>
                                <div className="bg-slate-950 rounded-xl p-4 border border-slate-800 space-y-4">
                                    <div className="flex items-center justify-between">
                                        <span className="text-xs text-slate-400 font-mono">Parallel Execution</span>
                                        <div className="w-10 h-6 bg-slate-800 rounded-full relative p-1 cursor-pointer">
                                            <div className="w-4 h-4 bg-cyan-500 rounded-full"></div>
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-xs text-slate-400 font-mono">Retry on Failure</span>
                                        <div className="w-10 h-6 bg-emerald-500/20 rounded-full relative p-1 cursor-pointer">
                                            <div className="w-4 h-4 bg-emerald-500 rounded-full translate-x-4"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-2 pt-6">
                                <button 
                                    onClick={() => deleteNode(selectedNode)}
                                    className="w-full py-3 bg-rose-500/10 hover:bg-rose-500/20 text-rose-500 rounded-lg text-xs font-bold transition-all border border-rose-500/20 flex items-center justify-center gap-2"
                                >
                                    <Trash2 className="w-4 h-4" /> REMOVE NODE
                                </button>
                            </div>
                        </div>
                        <div className="p-6 border-t border-white/5 bg-black/20">
                            <button className="w-full py-3 border border-slate-700 hover:bg-white/5 text-slate-300 font-bold rounded-xl text-sm transition-all flex items-center justify-center gap-2">
                                <Save className="w-4 h-4" /> SAVE BLUEPRINT
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Quick Actions Float */}
            <div className="absolute bottom-8 right-8 z-40 flex flex-col gap-2">
                <button className="w-12 h-12 bg-indigo-600 text-white rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition-transform">
                    <Share2 className="w-5 h-5" />
                </button>
                <div className="w-12 h-12 bg-slate-900 border border-slate-800 text-slate-400 rounded-full shadow-lg flex items-center justify-center font-mono text-xs">
                    {(nodes.length > 0) ? nodes.length : '0'}
                </div>
            </div>

            {/* Instructions */}
            <div className="absolute top-8 left-[calc(18rem+2rem)] pointer-events-none z-10 hidden lg:block">
                <div className="bg-slate-900/60 backdrop-blur-md border border-white/5 px-4 py-2 rounded-full flex items-center gap-3">
                    <div className="flex items-center gap-1.5">
                        <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-[10px] text-slate-400 border border-slate-700">Ctrl</kbd>
                        <span className="text-[10px] text-slate-500">+</span>
                        <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-[10px] text-slate-400 border border-slate-700">Scroll</kbd>
                        <span className="text-[10px] text-slate-400 ml-1">to Zoom</span>
                    </div>
                    <div className="w-px h-3 bg-slate-700" />
                    <div className="flex items-center gap-1.5 text-[10px] text-slate-400">
                        <Activity className="w-3 h-3 text-cyan-500" />
                        <span>Real-time Neural Sync Active</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NeuralWorkflowBuilder;
