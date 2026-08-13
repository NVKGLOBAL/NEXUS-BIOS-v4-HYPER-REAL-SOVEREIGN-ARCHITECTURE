
import React, { useMemo, useState, useEffect } from 'react';
import { TimelineState } from '../types';
import { sovereignCore } from '../SovereignCore';

interface TemporalTreeProps {
    timelines: TimelineState[];
    currentPhase: string;
    onSelect: (timelineId: string) => void;
}

const TemporalTree: React.FC<TemporalTreeProps> = ({ timelines, currentPhase, onSelect }) => {
    const [hoveredNode, setHoveredNode] = useState<string | null>(null);
    const [timeTick, setTimeTick] = useState(0);

    // Animation loop for entropy wobble
    useEffect(() => {
        const interval = setInterval(() => setTimeTick(prev => prev + 1), 50);
        return () => clearInterval(interval);
    }, []);

    // Process data into SVG paths
    const treeData = useMemo(() => {
        const width = 800;
        const height = 400;
        const centerY = height / 2;
        const startX = 50;
        const timelineLength = width - 100;

        // Identify Prime
        const prime = timelines.find(t => t.id === 'PRIME-001') || timelines[0];
        
        const nodes: any[] = [];
        const paths: any[] = [];

        if (!prime) return { nodes, paths };

        // 1. Draw Prime Axis
        const primeY = centerY;
        paths.push({
            id: prime.id,
            d: `M ${startX} ${primeY} L ${startX + timelineLength} ${primeY}`,
            color: '#22d3ee', // Cyan
            width: 4,
            stability: prime.stability
        });
        nodes.push({
            id: prime.id,
            x: startX + timelineLength,
            y: primeY,
            label: "PRIME REALITY",
            color: '#22d3ee',
            data: prime
        });

        // 2. Draw Branches
        timelines.forEach((tl, index) => {
            if (tl.id === prime.id) return;

            // Calculate divergence point (pseudo-random based on ID hash)
            const divergenceSeed = tl.id.split('').reduce((a,c) => a + c.charCodeAt(0), 0);
            const divergenceX = startX + (divergenceSeed % (timelineLength * 0.6));
            
            // Calculate offset Y (Alternate up/down)
            const direction = index % 2 === 0 ? -1 : 1;
            const offset = 60 + (index * 20);
            const targetY = primeY + (direction * offset);
            const targetX = divergenceX + 150;

            // Bezier Curve
            const cp1x = divergenceX + 50;
            const cp1y = primeY;
            const cp2x = targetX - 50;
            const cp2y = targetY;

            const pathColor = tl.accessibility === 'volatile' ? '#ef4444' : '#facc15';

            paths.push({
                id: tl.id,
                d: `M ${divergenceX} ${primeY} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${targetX} ${targetY}`,
                color: pathColor,
                width: 2,
                stability: tl.stability
            });

            nodes.push({
                id: tl.id,
                x: targetX,
                y: targetY,
                label: tl.realitySignature,
                color: pathColor,
                data: tl
            });
        });

        return { nodes, paths };
    }, [timelines]);

    return (
        <div className="w-full h-full relative bg-black/40 rounded-lg overflow-hidden border border-white/5">
            {/* Background Grid */}
            <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none"></div>
            
            <svg width="100%" height="100%" viewBox="0 0 800 400" className="absolute inset-0">
                <defs>
                    <filter id="glow-tree">
                        <feGaussianBlur stdDeviation="2.5" result="coloredBlur"/>
                        <feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge>
                    </filter>
                    <linearGradient id="grad-fade" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="white" stopOpacity="0" />
                        <stop offset="100%" stopColor="white" stopOpacity="0.1" />
                    </linearGradient>
                </defs>

                {/* Paths */}
                {treeData.paths.map(path => {
                    // Entropy Effect: Low stability = High wobble
                    const wobble = (100 - path.stability) * 0.05;
                    const offsetX = Math.sin(timeTick * 0.2 + path.width) * wobble;
                    const offsetY = Math.cos(timeTick * 0.2 + path.width) * wobble;

                    return (
                        <g key={path.id} style={{ transform: `translate(${offsetX}px, ${offsetY}px)` }}>
                            <path 
                                d={path.d} 
                                fill="none" 
                                stroke={path.color} 
                                strokeWidth={path.width} 
                                strokeLinecap="round"
                                filter="url(#glow-tree)"
                                opacity={0.6}
                            />
                            {/* Flowing Energy Pulse */}
                            <path 
                                d={path.d} 
                                fill="none" 
                                stroke="white" 
                                strokeWidth={path.width / 2} 
                                strokeDasharray="10, 100"
                                opacity={0.8}
                            >
                                <animate attributeName="stroke-dashoffset" from="110" to="0" dur={`${2 + (path.stability/100)}s`} repeatCount="indefinite" />
                            </path>
                        </g>
                    );
                })}

                {/* Nodes */}
                {treeData.nodes.map(node => (
                    <g 
                        key={node.id} 
                        transform={`translate(${node.x}, ${node.y})`}
                        onClick={() => onSelect(node.id)}
                        onMouseEnter={() => setHoveredNode(node.id)}
                        onMouseLeave={() => setHoveredNode(null)}
                        className="cursor-pointer"
                    >
                        <circle r={hoveredNode === node.id ? 8 : 5} fill="#000" stroke={node.color} strokeWidth={2} />
                        <circle r={hoveredNode === node.id ? 4 : 2} fill={node.color} className="animate-pulse" />
                        
                        {/* Label */}
                        <text 
                            x={15} 
                            y={4} 
                            fill={node.color} 
                            fontSize={10} 
                            fontFamily="monospace" 
                            fontWeight="bold"
                            opacity={hoveredNode === node.id ? 1 : 0.6}
                        >
                            {node.label}
                        </text>
                    </g>
                ))}
            </svg>

            {/* Detail Overlay */}
            {hoveredNode && (
                <div className="absolute bottom-4 left-4 p-3 holo-glass rounded border border-white/10 max-w-xs animate-fade-in pointer-events-none">
                    {(() => {
                        const node = treeData.nodes.find(n => n.id === hoveredNode);
                        if (!node) return null;
                        return (
                            <>
                                <div className="text-xs font-bold font-orbitron" style={{color: node.color}}>{node.data.id}</div>
                                <div className="h-px w-full bg-white/20 my-1"></div>
                                <div className="grid grid-cols-2 gap-2 text-[9px] font-mono text-gray-300">
                                    <div>STABILITY: <span className={node.data.stability < 50 ? 'text-red-400' : 'text-green-400'}>{node.data.stability}%</span></div>
                                    <div>ENTROPY: {node.data.entropyLevel}%</div>
                                    <div>TYPE: {node.data.accessibility}</div>
                                    <div>DIVERGENCE: {new Date(node.data.divergencePoint).toLocaleTimeString()}</div>
                                </div>
                            </>
                        );
                    })()}
                </div>
            )}
        </div>
    );
};

export default TemporalTree;
