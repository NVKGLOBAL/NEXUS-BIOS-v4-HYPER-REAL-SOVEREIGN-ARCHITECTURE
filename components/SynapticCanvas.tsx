
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { ALL_AGENTS } from '../constants';
import { AgentDefinition } from '../types';
import { sovereignCore } from '../SovereignCore';
import { Deliverable } from '../types';
import WorkspacePanel from './WorkspacePanel';

interface Node {
    id: string;
    type: 'AGENT' | 'CONCEPT' | 'ARTIFACT';
    x: number;
    y: number;
    data: any;
    selected?: boolean;
}

interface Connection {
    id: string;
    from: string;
    to: string;
    active: boolean;
}

const CONCEPTS = [
    { id: 'sovereignty', label: 'Sovereignty Protocol', type: 'CORE' },
    { id: 'genesis', label: 'Genesis Engine', type: 'CORE' },
    { id: 'void', label: 'Void Architecture', type: 'MYTHIC' },
    { id: 'nexus', label: 'Hyper-Diplomacy', type: 'STRATEGY' },
    { id: 'alignment', label: 'Quantum Ethics', type: 'ETHICAL' },
    { id: 'protocol', label: 'Reality Loom', type: 'TECH' },
];

const SynapticCanvas: React.FC = () => {
    const [nodes, setNodes] = useState<Node[]>([]);
    const [connections, setConnections] = useState<Connection[]>([]);
    const [selectedNode, setSelectedNode] = useState<Node | null>(null);
    const [dragState, setDragState] = useState<{ active: boolean, startNodeId: string | null, mouseX: number, mouseY: number } | null>(null);
    const canvasRef = useRef<HTMLDivElement>(null);

    // Initialize Canvas
    useEffect(() => {
        const initialNodes: Node[] = [];
        
        // Agents on the Left (Arc)
        ALL_AGENTS.slice(0, 8).forEach((agent, i) => {
            initialNodes.push({
                id: agent.name,
                type: 'AGENT',
                x: 100,
                y: 100 + (i * 80),
                data: agent
            });
        });

        // Concepts on the Right (Arc)
        CONCEPTS.forEach((concept, i) => {
            initialNodes.push({
                id: concept.id,
                type: 'CONCEPT',
                x: window.innerWidth - 400, // Adjust based on container
                y: 150 + (i * 90),
                data: concept
            });
        });

        setNodes(initialNodes);
        
        // LISTENER FOR AUTOWEAVE EVENTS
        const handleArtifactCreated = (event: any) => {
            const artifact = event.artifact;
            if (!artifact) return;
            
            // Find Agent Node
            const agentNode = nodes.find(n => n.id === artifact.agent) || initialNodes.find(n => n.id === artifact.agent);
            
            // Find Concept Node (Best guess based on title or logic)
            // This is a visual approximation
            let conceptNode = initialNodes.find(n => n.type === 'CONCEPT'); // Default
            
            if (agentNode && conceptNode) {
                spawnArtifactNode(artifact, agentNode, conceptNode);
            }
        };
        
        sovereignCore.on('artifact_created', handleArtifactCreated);
        
        return () => {
            sovereignCore.removeAllListeners('artifact_created');
        };
    }, []);

    const handleNodeClick = (node: Node) => {
        if (node.type === 'ARTIFACT') {
            setSelectedNode(node);
        }
    };

    const startDrag = (clientX: number, clientY: number, nodeId: string) => {
        const rect = canvasRef.current?.getBoundingClientRect();
        if(!rect) return;
        setDragState({
            active: true,
            startNodeId: nodeId,
            mouseX: clientX - rect.left,
            mouseY: clientY - rect.top
        });
    };

    const updateDrag = (clientX: number, clientY: number) => {
        if (dragState && dragState.active) {
            const rect = canvasRef.current?.getBoundingClientRect();
            if(!rect) return;
            setDragState({
                ...dragState,
                mouseX: clientX - rect.left,
                mouseY: clientY - rect.top
            });
        }
    };

    const endDrag = (targetNodeId?: string) => {
         if (dragState && dragState.active && dragState.startNodeId) {
            const startNode = nodes.find(n => n.id === dragState.startNodeId);
            const endNode = nodes.find(n => n.id === targetNodeId);

            if (startNode && endNode && startNode.id !== endNode.id) {
                // Check if valid connection (Agent -> Concept)
                if (startNode.type === 'AGENT' && endNode.type === 'CONCEPT') {
                    manualCreateArtifact(startNode, endNode);
                } else if (startNode.type === 'CONCEPT' && endNode.type === 'AGENT') {
                    manualCreateArtifact(endNode, startNode);
                }
            }
        }
        setDragState(null);
    };

    const handleMouseDown = (e: React.MouseEvent, nodeId: string) => {
        e.stopPropagation();
        startDrag(e.clientX, e.clientY, nodeId);
    };

    const handleMouseMove = (e: React.MouseEvent) => {
        updateDrag(e.clientX, e.clientY);
    };

    const handleMouseUp = (e: React.MouseEvent, targetNodeId?: string) => {
        endDrag(targetNodeId);
    };

    // --- TOUCH EVENTS ---
    const handleTouchStart = (e: React.TouchEvent, nodeId: string) => {
        e.stopPropagation();
        const touch = e.touches[0];
        startDrag(touch.clientX, touch.clientY, nodeId);
    };

    const handleTouchMove = (e: React.TouchEvent) => {
        const touch = e.touches[0];
        updateDrag(touch.clientX, touch.clientY);
    };

    const handleTouchEnd = (e: React.TouchEvent) => {
        // Touch end doesn't give target element easily if finger is lifted over another element
        // Simple logic: we rely on visual feedback or clear drag state
        // For accurate drop on target, we calculate distance to nodes
        if (dragState && dragState.active) {
            const rect = canvasRef.current?.getBoundingClientRect();
            if (rect) {
                const touch = e.changedTouches[0];
                const x = touch.clientX - rect.left;
                const y = touch.clientY - rect.top;
                
                // Find nearest node
                const targetNode = nodes.find(n => {
                    const dist = Math.sqrt(Math.pow(n.x - x, 2) + Math.pow(n.y - y, 2));
                    return dist < 40; // Hit radius
                });
                
                endDrag(targetNode?.id);
                return;
            }
        }
        setDragState(null);
    };

    const manualCreateArtifact = async (agentNode: Node, conceptNode: Node) => {
        // 1. Generate Deliverable via Core
        const agent = agentNode.data as AgentDefinition;
        const conceptLabel = conceptNode.data.label;
        
        sovereignCore.emitLog('SYNAPTIC', 'WEAVING', ` connecting ${agent.name} to ${conceptLabel}...`);
        
        const artifact = await sovereignCore.generateDeliverable(agent, conceptLabel);
        
        spawnArtifactNode(artifact, agentNode, conceptNode);
    };
    
    const spawnArtifactNode = (artifact: any, agentNode: Node, conceptNode: Node) => {
        // 2. Create Artifact Node
        const newNode: Node = {
            id: artifact.id,
            type: 'ARTIFACT',
            x: (agentNode.x + conceptNode.x) / 2 + (Math.random() * 60 - 30),
            y: (agentNode.y + conceptNode.y) / 2 + (Math.random() * 60 - 30),
            data: artifact
        };

        // 3. Create Connections
        const newConnections = [
            { id: `${agentNode.id}-${newNode.id}`, from: agentNode.id, to: newNode.id, active: true },
            { id: `${newNode.id}-${conceptNode.id}`, from: newNode.id, to: conceptNode.id, active: true }
        ];

        setNodes(prev => [...prev, newNode]);
        setConnections(prev => [...prev, ...newConnections]);
        
        // Optional: Select only if manually triggered or if we want to annoy the user
        // setSelectedNode(newNode); 
    };

    const handleAutoWeave = () => {
        // This is the manual simulation, but now we have Direct Current doing it for real!
        // We can keep this as a "Force Weave" button.
        const agents = nodes.filter(n => n.type === 'AGENT');
        const concepts = nodes.filter(n => n.type === 'CONCEPT');

        if (agents.length === 0 || concepts.length === 0) return;
        
        sovereignCore.emitLog('SYNAPTIC', 'AUTO_PROTOCOL', 'Initiating forced connection sequence...');
        
        let count = 0;
        const max = 3;
        const interval = setInterval(() => {
            if (count >= max) {
                clearInterval(interval);
                return;
            }
            
            const randomAgent = agents[Math.floor(Math.random() * agents.length)];
            const randomConcept = concepts[Math.floor(Math.random() * concepts.length)];
            
            manualCreateArtifact(randomAgent, randomConcept);
            count++;
        }, 1200);
    };

    // SVG Line Renderer
    const renderConnections = () => {
        return (
            <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
                <defs>
                    <linearGradient id="gradient-line" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.2" />
                        <stop offset="50%" stopColor="#a855f7" stopOpacity="0.8" />
                        <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.2" />
                    </linearGradient>
                    <filter id="glow-line">
                         <feGaussianBlur stdDeviation="2.5" result="coloredBlur"/>
                         <feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge>
                    </filter>
                </defs>
                {connections.map(conn => {
                    const start = nodes.find(n => n.id === conn.from);
                    const end = nodes.find(n => n.id === conn.to);
                    if (!start || !end) return null;
                    
                    const dx = end.x - start.x;
                    const controlPoint1X = start.x + dx * 0.5;
                    const controlPoint1Y = start.y;
                    const controlPoint2X = end.x - dx * 0.5;
                    const controlPoint2Y = end.y;
                    
                    const path = `M ${start.x} ${start.y} C ${controlPoint1X} ${controlPoint1Y}, ${controlPoint2X} ${controlPoint2Y}, ${end.x} ${end.y}`;

                    return (
                        <g key={conn.id}>
                            <path d={path} fill="none" stroke="url(#gradient-line)" strokeWidth="2" filter="url(#glow-line)" />
                            {/* Animated Particle */}
                            <circle r="3" fill="#fff">
                                <animateMotion dur="2s" repeatCount="indefinite" path={path} />
                            </circle>
                        </g>
                    );
                })}
                {/* Drag Line */}
                {dragState && dragState.active && (
                    <line 
                        x1={nodes.find(n => n.id === dragState.startNodeId)?.x}
                        y1={nodes.find(n => n.id === dragState.startNodeId)?.y}
                        x2={dragState.mouseX}
                        y2={dragState.mouseY}
                        stroke="#a855f7"
                        strokeWidth="2"
                        strokeDasharray="5,5"
                        opacity="0.6"
                    />
                )}
            </svg>
        );
    };

    return (
        <div className="relative w-full h-full bg-[#020617] overflow-hidden flex">
            
            {/* Control Bar */}
            <div className="absolute top-4 left-4 z-30 flex gap-2">
                <button 
                    onClick={handleAutoWeave}
                    className="group relative px-6 py-2 bg-cyan-950/50 border border-cyan-500/50 text-cyan-300 rounded overflow-hidden font-orbitron text-xs font-bold transition-all hover:bg-cyan-500/20 hover:border-cyan-400 hover:shadow-[0_0_20px_rgba(34,211,238,0.4)] backdrop-blur-md"
                >
                    <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-cyan-400/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                    <div className="flex items-center gap-2">
                        <span className="animate-pulse">⚡</span>
                        <span>FORCE WEAVE</span>
                    </div>
                </button>
            </div>
            
            <div className="absolute top-4 right-96 z-30 pointer-events-none">
                 <div className="text-[9px] font-mono text-yellow-500 bg-black/60 px-2 py-1 rounded border border-yellow-500/30 animate-pulse">
                     DIRECT CURRENT AUTOWEAVE: ACTIVE
                 </div>
            </div>

            {/* Canvas Area */}
            <div 
                ref={canvasRef}
                className="flex-1 relative cursor-crosshair bg-grid-pattern touch-none"
                onMouseMove={handleMouseMove}
                onMouseUp={(e) => handleMouseUp(e)}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
            >
                {renderConnections()}

                {nodes.map(node => (
                    <div
                        key={node.id}
                        className={`absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-300 z-10 
                            ${node.type === 'AGENT' ? 'cursor-grab active:cursor-grabbing' : ''}
                            ${node.type === 'CONCEPT' ? 'hover:scale-110' : ''}
                            ${node.type === 'ARTIFACT' ? 'hover:scale-110 cursor-pointer' : ''}
                        `}
                        style={{ left: node.x, top: node.y }}
                        onMouseDown={(e) => node.type !== 'ARTIFACT' ? handleMouseDown(e, node.id) : null}
                        onMouseUp={(e) => handleMouseUp(e, node.id)}
                        onTouchStart={(e) => node.type !== 'ARTIFACT' ? handleTouchStart(e, node.id) : null}
                        onClick={() => handleNodeClick(node)}
                    >
                        {/* AGENT NODE */}
                        {node.type === 'AGENT' && (
                            <div className="flex flex-col items-center group">
                                <div className="w-12 h-12 rounded-full border-2 border-cyan-500 bg-black/80 p-0.5 shadow-[0_0_15px_rgba(34,211,238,0.3)] group-hover:shadow-[0_0_25px_rgba(34,211,238,0.6)] transition-all">
                                    <img src={node.data.avatarUrl} alt={node.data.name} className="w-full h-full rounded-full" />
                                </div>
                                <div className="mt-2 px-2 py-0.5 bg-cyan-900/50 rounded border border-cyan-500/30 text-[10px] text-cyan-300 font-mono font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                                    {node.data.name}
                                </div>
                            </div>
                        )}

                        {/* CONCEPT NODE */}
                        {node.type === 'CONCEPT' && (
                            <div className="flex flex-col items-center group">
                                <div className="w-10 h-10 rounded-lg border-2 border-purple-500 bg-black/80 flex items-center justify-center shadow-[0_0_15px_rgba(168,85,247,0.3)] group-hover:shadow-[0_0_25px_rgba(168,85,247,0.6)] transition-all">
                                    <span className="text-xl">💠</span>
                                </div>
                                <div className="mt-2 px-2 py-0.5 bg-purple-900/50 rounded border border-purple-500/30 text-[10px] text-purple-300 font-mono font-bold">
                                    {node.data.label}
                                </div>
                            </div>
                        )}

                        {/* ARTIFACT NODE */}
                        {node.type === 'ARTIFACT' && (
                            <div className="flex flex-col items-center group animate-fade-in">
                                <div className="w-14 h-14 rounded-full border-2 border-white/50 bg-black/80 flex items-center justify-center shadow-[0_0_30px_rgba(255,255,255,0.2)] hover:border-white transition-all">
                                    <span className="text-2xl animate-pulse">📄</span>
                                </div>
                                <div className="mt-2 px-2 py-0.5 bg-gray-800/80 rounded border border-gray-600/50 text-[10px] text-white font-bold font-orbitron max-w-[120px] text-center truncate">
                                    {node.data.title}
                                </div>
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {/* Detail Sidebar */}
            <div className={`w-96 border-l border-white/10 bg-black/90 backdrop-blur-xl transition-all duration-300 transform ${selectedNode ? 'translate-x-0' : 'translate-x-full'} absolute right-0 top-0 h-full z-20 shadow-2xl`}>
                {selectedNode && selectedNode.type === 'ARTIFACT' && (
                    <div className="h-full flex flex-col">
                        <div className="flex justify-between items-center p-4 border-b border-white/10">
                            <h3 className="text-sm font-bold font-orbitron text-white">NODE INSPECTOR</h3>
                            <button onClick={() => setSelectedNode(null)} className="text-gray-400 hover:text-white">✕</button>
                        </div>
                        <div className="flex-1 overflow-hidden">
                            <WorkspacePanel 
                                title="GENERATED ARTIFACT" 
                                artifact={selectedNode.data} 
                                icon="📄" 
                                color="white" 
                            />
                        </div>
                    </div>
                )}
            </div>

            {/* Instructions Overlay */}
            <div className="absolute bottom-4 left-4 pointer-events-none p-4 holo-glass rounded-lg max-w-sm">
                <h4 className="text-xs font-bold text-cyan-400 mb-1 font-orbitron">SYNAPTIC WEAVING PROTOCOL</h4>
                <p className="text-[10px] text-gray-400">Drag a connection from an <span className="text-cyan-300">Agent Node</span> to a <span className="text-purple-300">Concept Node</span> to manifest a new Reality Artifact.</p>
            </div>
        </div>
    );
};

export default SynapticCanvas;