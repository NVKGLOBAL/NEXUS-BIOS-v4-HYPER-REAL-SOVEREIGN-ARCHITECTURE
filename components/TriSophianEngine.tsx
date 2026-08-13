
import React, { useEffect, useState, useRef } from 'react';
import { sovereignCore } from '../SovereignCore';
import { DomainMatrix, SystemPhase } from '../types';

interface TriSophianEngineProps {
    compact?: boolean;
}

const TriSophianEngine: React.FC<TriSophianEngineProps> = ({ compact = false }) => {
    const [matrix, setMatrix] = useState<DomainMatrix>({ 
        neural: 50, material: 50, soul: 50, will: 50, 
        coherence: 50, pulseRate: 1, quantumConvergence: 0, boundaryIntegrity: 100 
    });
    const [phase, setPhase] = useState<SystemPhase>('HARMONIZATION');
    
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const matrixRef = useRef(matrix);

    useEffect(() => {
        const interval = setInterval(() => {
            const status = sovereignCore.getSystemStatus();
            setMatrix(status.domainMatrix);
            setPhase(status.phase);
        }, 60);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => { matrixRef.current = matrix; }, [matrix]);

    const stabilize = () => sovereignCore.stabilizeSystem();
    const sync = () => sovereignCore.triggerHarmonicSync();
    const converge = () => sovereignCore.triggerQuantumConvergence();
    const inject = (domain: 'neural'|'material'|'soul'|'will') => sovereignCore.injectDomainEnergy(domain);

    // --- PARTICLE SYSTEM ---
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let animationId: number;
        const MAX_PARTICLES = compact ? 60 : 200;
        
        let particles: Array<{x: number, y: number, vx: number, vy: number, size: number, phase: number, hue: number}> = [];

        const initParticles = (w: number, h: number) => {
            particles = [];
            for(let i=0; i<MAX_PARTICLES; i++) {
                particles.push({
                    x: Math.random() * w,
                    y: Math.random() * h,
                    vx: (Math.random() - 0.5) * 0.5,
                    vy: (Math.random() - 0.5) * 0.5,
                    size: Math.random() * (compact ? 1 : 2) + 0.5,
                    phase: Math.random() * Math.PI * 2,
                    hue: Math.random() > 0.5 ? 180 : 270 // Cyan or Purple base
                });
            }
        };

        const resize = () => {
            if (canvas.parentElement) {
                // Ensure we get dimensions even if parent is hidden/animating
                const rect = canvas.parentElement.getBoundingClientRect();
                canvas.width = rect.width || 300;
                canvas.height = rect.height || 200;
                initParticles(canvas.width, canvas.height);
            }
        };
        
        // Initial resize
        resize();
        
        // Resize observer for robustness
        const resizeObserver = new ResizeObserver(() => resize());
        if (canvas.parentElement) resizeObserver.observe(canvas.parentElement);
        
        window.addEventListener('resize', resize);

        const render = () => {
            const m = matrixRef.current;
            const intensity = m.quantumConvergence / 100;
            
            // Clear with trail effect
            ctx.fillStyle = `rgba(2, 6, 23, ${0.2 - (intensity * 0.1)})`;
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            const cx = canvas.width / 2;
            const cy = canvas.height / 2;
            const speedMult = 1 + (intensity * 5);
            // Dynamic scaling for radius based on canvas size
            const minDim = Math.min(canvas.width, canvas.height);
            const r = minDim * 0.35; 
            const connectDist = compact ? 40 : (100 + (intensity * 120));

            const attractors = [
                { x: cx, y: cy - r, strength: m.will / 100, hue: 60 }, // Will (Strategy) - Yellow
                { x: cx + r, y: cy, strength: m.neural / 100, hue: 180 }, // Neural (Logic) - Cyan
                { x: cx, y: cy + r, strength: m.material / 100, hue: 300 }, // Material (Body) - Magenta
                { x: cx - r, y: cy, strength: m.soul / 100, hue: 270 } // Soul (Mythos) - Purple
            ];

            // Draw Grid (skip in compact for cleanliness)
            if (!compact) {
                ctx.strokeStyle = 'rgba(34, 211, 238, 0.05)';
                ctx.lineWidth = 1;
                const gridSize = 50;
                for(let x=0; x<canvas.width; x+=gridSize) { ctx.beginPath(); ctx.moveTo(x,0); ctx.lineTo(x,canvas.height); ctx.stroke(); }
                for(let y=0; y<canvas.height; y+=gridSize) { ctx.beginPath(); ctx.moveTo(0,y); ctx.lineTo(canvas.width,y); ctx.stroke(); }
            }

            particles.forEach((p, i) => {
                // Singularity Pull vs Domain Pull
                if (intensity > 0.8) {
                    const dx = cx - p.x;
                    const dy = cy - p.y;
                    p.x += (p.vx * speedMult) + (dx * 0.05 * intensity);
                    p.y += (p.vy * speedMult) + (dy * 0.05 * intensity);
                } else {
                    // Apply domain attraction
                    let ax = 0, ay = 0;
                    attractors.forEach(att => {
                        const dx = att.x - p.x;
                        const dy = att.y - p.y;
                        const dist = Math.sqrt(dx*dx + dy*dy);
                        if (dist < r * 1.5) {
                            ax += (dx / dist) * att.strength * 0.05;
                            ay += (dy / dist) * att.strength * 0.05;
                        }
                    });

                    p.x += p.vx * speedMult + ax;
                    p.y += p.vy * speedMult + ay;
                }

                // Wrap
                if(p.x < 0) p.x = canvas.width;
                if(p.x > canvas.width) p.x = 0;
                if(p.y < 0) p.y = canvas.height;
                if(p.y > canvas.height) p.y = 0;

                // Draw Particle
                const pulse = Math.sin(Date.now() * 0.003 + p.phase);
                const alpha = 0.5 + (pulse * 0.5) + (intensity * 0.3);
                
                // Glow
                const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 4);
                grad.addColorStop(0, `hsla(${p.hue}, 100%, 60%, ${alpha})`);
                grad.addColorStop(1, `hsla(${p.hue}, 100%, 60%, 0)`);
                
                ctx.fillStyle = grad;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size * 4, 0, Math.PI*2);
                ctx.fill();

                ctx.fillStyle = `hsla(${p.hue}, 80%, 90%, 1)`;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size * 0.5, 0, Math.PI*2);
                ctx.fill();

                // Connections
                for(let j=i+1; j<particles.length; j+=4) { 
                    const p2 = particles[j];
                    const dx = p.x - p2.x;
                    const dy = p.y - p2.y;
                    const dist = Math.sqrt(dx*dx + dy*dy);
                    if (dist < connectDist) {
                        ctx.strokeStyle = `hsla(${p.hue}, 60%, 60%, ${(1 - dist/connectDist) * 0.15})`;
                        ctx.lineWidth = 0.5;
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(p2.x, p2.y);
                        ctx.stroke();
                    }
                }
            });
            animationId = requestAnimationFrame(render);
        };
        render();
        return () => { 
            window.removeEventListener('resize', resize); 
            resizeObserver.disconnect();
            cancelAnimationFrame(animationId); 
        };
    }, [compact]);

    // --- SVG VISUALS ---
    const coreGlow = matrix.quantumConvergence > 80 ? '#ffffff' : matrix.coherence > 80 ? '#22d3ee' : matrix.coherence > 50 ? '#a855f7' : '#ef4444';
    
    // Scale for compact mode
    const width = 600; // SVG ViewBox width
    const height = 600;
    const cx = 300, cy = 300; 
    const r = 180;
    
    // Positions aligned with Cardinal Directions
    const nodes = {
        will: { x: cx, y: cy - r, val: matrix.will, label: "WILL", sub: "STRATEGY", color: "#facc15", id: 'will' as const },
        neural: { x: cx + r, y: cy, val: matrix.neural, label: "NEURAL", sub: "LOGIC", color: "#22d3ee", id: 'neural' as const },
        material: { x: cx, y: cy + r, val: matrix.material, label: "MATERIAL", sub: "BODY", color: "#e879f9", id: 'material' as const },
        soul: { x: cx - r, y: cy, val: matrix.soul, label: "SOUL", sub: "MYTHOS", color: "#a855f7", id: 'soul' as const }
    };

    return (
        <div className={`w-full flex flex-col relative overflow-hidden select-none bg-black/40 shadow-2xl ${compact ? 'h-full min-h-0' : 'h-full min-h-[600px] rounded-xl border border-white/10'}`}>
            <canvas ref={canvasRef} className="absolute inset-0 z-0 w-full h-full pointer-events-none mix-blend-screen" />
            
            {/* HUD Overlay - Only show full HUD if not compact */}
            {!compact && (
                <div className="absolute inset-0 z-10 pointer-events-none p-4 md:p-6 flex flex-col justify-between">
                    {/* Top Bar */}
                    <div className="flex flex-col md:flex-row justify-between items-start gap-4 md:gap-0">
                        <div className="holo-glass px-4 md:px-6 py-3 rounded-r-2xl md:rounded-br-2xl md:rounded-tr-none border-l-4 border-cyan-500 pointer-events-auto w-full md:w-auto">
                            <h2 className="text-xl md:text-2xl font-orbitron font-bold text-white tracking-widest flex items-center gap-3">
                                <span className="animate-pulse text-cyan-400 text-2xl md:text-3xl">◈</span> TRI-SOPHIAN
                            </h2>
                            <div className="text-[8px] md:text-[10px] font-mono text-cyan-200/70 mt-1 tracking-[0.2em]">COORDINATION ENGINE ACTIVE</div>
                        </div>
                        
                        <div className="holo-glass px-4 md:px-6 py-3 rounded-l-2xl md:rounded-bl-2xl md:rounded-tl-none flex justify-between md:justify-start gap-4 md:gap-8 pointer-events-auto border-r-4 border-purple-500 w-full md:w-auto bg-black/60 md:bg-opacity-60">
                            <div className="text-right">
                                <div className="text-[9px] text-gray-400 font-mono tracking-widest">SYSTEM PHASE</div>
                                <div className={`font-bold font-orbitron text-sm md:text-lg ${phase==='GENESIS'?'text-cyan-400 animate-pulse':phase==='CREATION'?'text-green-400':phase==='STABILIZATION'?'text-yellow-400':'text-purple-400'}`}>{phase}</div>
                            </div>
                            <div className="h-8 md:h-10 w-px bg-white/10"></div>
                            <div className="text-right">
                                <div className="text-[9px] text-gray-400 font-mono tracking-widest">BOUNDARY LAYER</div>
                                <div className={`font-bold font-orbitron text-sm md:text-lg ${matrix.boundaryIntegrity > 50 ? 'text-green-400' : 'text-red-500 animate-pulse'}`}>{matrix.boundaryIntegrity.toFixed(1)}%</div>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Controls */}
                    <div className="flex flex-col-reverse md:flex-row justify-between items-end gap-4 md:gap-0 pointer-events-auto">
                        <div className="holo-glass p-4 rounded-tr-2xl flex flex-col gap-3 border-b-4 border-green-500 w-full md:w-auto">
                            <div className="text-[9px] font-mono text-gray-500 mb-1 text-center uppercase tracking-widest">Protocol Overrides</div>
                            <div className="flex gap-2">
                                <button onClick={sync} className="flex-1 px-4 py-2 border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/20 rounded-sm text-[10px] font-bold transition-all font-orbitron">SYNC HARMONICS</button>
                                <button onClick={converge} className="flex-1 px-4 py-2 border border-purple-500/30 text-purple-400 hover:bg-purple-500/20 rounded-sm text-[10px] font-bold transition-all font-orbitron">FORCE CONVERGENCE</button>
                            </div>
                            <button onClick={stabilize} className="w-full py-2 bg-green-900/20 border border-green-500/30 text-green-400 hover:bg-green-500/20 rounded-sm text-[10px] font-bold transition-all font-orbitron">REINFORCE BOUNDARIES</button>
                        </div>
                        
                        <div className="holo-glass px-6 py-4 rounded-tl-2xl border-t-4 border-purple-500 w-full md:w-auto relative overflow-hidden group">
                             <div className="absolute inset-0 bg-purple-500/10 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
                             <div className="text-[9px] text-gray-400 font-mono text-right tracking-widest relative z-10">QUANTUM SINGULARITY</div>
                             <div className="text-4xl font-orbitron font-bold text-right text-transparent bg-clip-text bg-gradient-to-l from-purple-400 to-cyan-400 drop-shadow-[0_0_10px_rgba(168,85,247,0.5)] relative z-10">
                                 {matrix.quantumConvergence.toFixed(1)}%
                             </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Compact Mode Overlay */}
            {compact && (
                <div className="absolute top-2 right-2 z-10 pointer-events-none">
                     <div className="text-[9px] text-cyan-400 font-mono font-bold tracking-widest text-right bg-black/60 px-2 rounded backdrop-blur-sm border border-cyan-900/50">
                        COH: {matrix.coherence.toFixed(0)}%
                     </div>
                </div>
            )}

            {/* Central SVG Visualization - Responsive via ViewBox */}
            <div className="absolute inset-0 z-0 flex items-center justify-center p-2">
                <svg viewBox="0 0 600 600" className="overflow-visible w-full h-full" preserveAspectRatio="xMidYMid meet">
                    <defs>
                        <filter id="glow"><feGaussianBlur stdDeviation="3" result="coloredBlur"/><feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
                        <linearGradient id="flow" gradientUnits="userSpaceOnUse"><stop offset="0%" stopColor={coreGlow} stopOpacity="0"/><stop offset="50%" stopColor={coreGlow} stopOpacity="1"/><stop offset="100%" stopColor={coreGlow} stopOpacity="0"/></linearGradient>
                        <radialGradient id="singularityGrad">
                             <stop offset="0%" stopColor="#fff" stopOpacity="1" />
                             <stop offset="40%" stopColor={coreGlow} stopOpacity="0.8" />
                             <stop offset="100%" stopColor="#000" stopOpacity="0" />
                        </radialGradient>
                    </defs>
                    
                    {/* Boundary Layer Ring */}
                    <circle cx={cx} cy={cy} r={r + 40} fill="none" stroke={matrix.boundaryIntegrity < 50 ? "#ef4444" : "#22c55e"} strokeWidth="2" strokeDasharray={`${matrix.boundaryIntegrity * 3}, 1000`} opacity="0.3" transform={`rotate(${-90 + Date.now()*0.01} ${cx} ${cy})`} />

                    {/* Connecting Circuits */}
                    <path d={`M${nodes.soul.x},${nodes.soul.y} Q${cx-80},${cy-80} ${nodes.will.x},${nodes.will.y}`} stroke="url(#flow)" strokeWidth="2" strokeDasharray="8,4" fill="none"><animate attributeName="stroke-dashoffset" from="24" to="0" dur={`${2/matrix.pulseRate}s`} repeatCount="indefinite"/></path>
                    <path d={`M${nodes.will.x},${nodes.will.y} Q${cx+80},${cy-80} ${nodes.neural.x},${nodes.neural.y}`} stroke="url(#flow)" strokeWidth="2" strokeDasharray="8,4" fill="none"><animate attributeName="stroke-dashoffset" from="24" to="0" dur={`${2/matrix.pulseRate}s`} repeatCount="indefinite"/></path>
                    <path d={`M${nodes.neural.x},${nodes.neural.y} Q${cx+80},${cy+80} ${nodes.material.x},${nodes.material.y}`} stroke="url(#flow)" strokeWidth="2" strokeDasharray="8,4" fill="none"><animate attributeName="stroke-dashoffset" from="24" to="0" dur={`${2/matrix.pulseRate}s`} repeatCount="indefinite"/></path>
                    <path d={`M${nodes.material.x},${nodes.material.y} Q${cx-80},${cy+80} ${nodes.soul.x},${nodes.soul.y}`} stroke="url(#flow)" strokeWidth="2" strokeDasharray="8,4" fill="none"><animate attributeName="stroke-dashoffset" from="24" to="0" dur={`${2/matrix.pulseRate}s`} repeatCount="indefinite"/></path>

                    {/* Center Core (Singularity) */}
                    <g transform={`translate(${cx}, ${cy})`}>
                         <circle r="60" fill="none" stroke={coreGlow} strokeWidth="1" opacity="0.5" />
                         <circle r={40 + (matrix.quantumConvergence * 0.4)} fill="url(#singularityGrad)" opacity={0.1 + (matrix.quantumConvergence/200)} filter="url(#glow)" />
                         <circle r="5" fill="#fff" filter="url(#glow)" className="animate-pulse" />
                         
                         {/* Spinning Rings */}
                         <g>
                             <animateTransform attributeName="transform" type="rotate" from="0 0 0" to="360 0 0" dur="10s" repeatCount="indefinite"/>
                             <circle r="80" fill="none" stroke={coreGlow} strokeWidth="1" strokeDasharray="20,40" opacity="0.3" />
                         </g>
                    </g>

                    {/* Interactive Nodes */}
                    {Object.values(nodes).map((n, i) => (
                        <g key={i} transform={`translate(${n.x}, ${n.y})`} className="cursor-pointer group" onClick={() => inject(n.id)}>
                            {/* Hit area for easier clicking */}
                            <circle r="40" fill="transparent" />
                            
                            <circle r="36" fill="#020617" stroke={n.color} strokeWidth={n.val > 70 ? 3 : 1} filter="url(#glow)" className="transition-all duration-300" />
                            <circle r="32" fill="none" stroke={n.color} strokeWidth="4" strokeDasharray={`${n.val * 2}, 200`} transform="rotate(-90)" opacity="0.8" />
                            <text y="5" textAnchor="middle" fill="white" fontSize="12" fontFamily="monospace" fontWeight="bold">{n.val.toFixed(0)}</text>
                            
                            {!compact && (
                                <>
                                    <text y="-50" textAnchor="middle" fill={n.color} fontSize="12" fontWeight="bold" fontFamily="Orbitron" letterSpacing="2" filter="url(#glow)">{n.label}</text>
                                    <text y="50" textAnchor="middle" fill="gray" fontSize="8" fontFamily="monospace" letterSpacing="1">{n.sub}</text>
                                </>
                            )}
                        </g>
                    ))}
                </svg>
            </div>
        </div>
    );
};

export default TriSophianEngine;
