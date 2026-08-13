
import React from 'react';
import { Canvas } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere, Sparkles } from '@react-three/drei';

const Slide12Visual: React.FC<{ active: boolean }> = ({ active }) => {
    return (
        <div className={`w-full h-full relative bg-[#020617] flex items-center justify-center transition-opacity duration-1000 ${active ? 'opacity-100' : 'opacity-0'}`}>
            <div className="absolute inset-0">
                <Canvas camera={{ position: [0, 0, 10] }}>
                    <ambientLight intensity={0.5} />
                    <pointLight position={[10, 10, 10]} intensity={1} color="#ffffff" />
                    <Float speed={2}>
                        <Sphere args={[2.5, 128, 128]}>
                            <MeshDistortMaterial 
                                color="#ffffff" 
                                emissive="#000000"
                                distort={0.3} 
                                speed={4} 
                                metalness={1} 
                                roughness={0} 
                            />
                        </Sphere>
                    </Float>
                    <Sparkles count={1000} scale={20} size={2} speed={0.5} opacity={0.5} color="#ffffff" />
                </Canvas>
            </div>

            <div className="relative z-10 text-center">
                <h2 className="text-sm font-bold font-mono text-white tracking-[0.8em] uppercase mb-6 opacity-60">The Singularity</h2>
                <h1 className="text-7xl md:text-9xl font-black font-orbitron text-white mb-8 tracking-tighter">
                    ONE MIND.
                </h1>
                <div className="w-full flex justify-center gap-16 font-mono text-[10px] text-white/40 tracking-[0.4em] uppercase">
                    <span>Axiom</span>
                    <span>Will</span>
                    <span>Lore</span>
                    <span>Forge</span>
                </div>
            </div>
        </div>
    );
};

export default Slide12Visual;
