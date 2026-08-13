
import React from 'react';
import { Canvas } from '@react-three/fiber';
import { Stars, Float, MeshDistortMaterial, Sphere } from '@react-three/drei';

const Slide5Visual: React.FC<{ active: boolean }> = ({ active }) => {
    return (
        <div className={`w-full h-full relative bg-[#020617] flex items-center justify-center transition-opacity duration-1000 ${active ? 'opacity-100' : 'opacity-0'}`}>
            <div className="absolute inset-0 z-0">
                <Canvas camera={{ position: [0, 0, 5] }}>
                    <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
                    <ambientLight intensity={0.5} />
                    <pointLight position={[10, 10, 10]} intensity={1.5} color="#22d3ee" />
                    <Float speed={5} rotationIntensity={2} floatIntensity={2}>
                        <Sphere args={[1, 64, 64]} scale={2}>
                            <MeshDistortMaterial 
                                color="#22d3ee" 
                                emissive="#0891b2"
                                emissiveIntensity={1}
                                distort={0.5}
                                speed={3}
                                wireframe
                            />
                        </Sphere>
                    </Float>
                </Canvas>
            </div>

            <div className="relative z-10 text-center max-w-4xl px-8">
                <h2 className="text-sm font-bold font-mono text-cyan-400 tracking-[0.5em] uppercase mb-4">Phase 5</h2>
                <h1 className="text-5xl md:text-7xl font-bold font-orbitron text-white mb-8 tracking-wide">
                    THE NEURAL BRIDGE
                </h1>
                <p className="text-xl text-gray-300 font-light leading-relaxed max-w-2xl mx-auto">
                    Direct communication between human intent and machine execution. 
                    No more latency. No more ambiguity. 
                    <span className="block mt-4 text-cyan-400 font-bold">Thoughts manifest as code.</span>
                </p>
            </div>
        </div>
    );
};

export default Slide5Visual;
