
import React from 'react';
import { Canvas } from '@react-three/fiber';
import { Float, OrbitControls, Sparkles, Sphere, MeshDistortMaterial } from '@react-three/drei';

const Slide1Visual: React.FC<{ active: boolean }> = ({ active }) => {
    return (
        <div className={`w-full h-full relative bg-[#020617] flex items-center justify-center transition-opacity duration-1000 ${active ? 'opacity-100' : 'opacity-0'}`}>
            
            {/* Background 3D */}
            <div className="absolute inset-0 z-0">
                <Canvas camera={{ position: [0, 0, 5] }}>
                    <ambientLight intensity={0.5} />
                    <pointLight position={[10, 10, 10]} intensity={1.5} color="#22d3ee" />
                    <Float speed={2} rotationIntensity={1} floatIntensity={1}>
                        <Sphere args={[1, 64, 64]} scale={1.5}>
                            <MeshDistortMaterial 
                                color="#000" 
                                emissive="#22d3ee"
                                emissiveIntensity={0.8}
                                roughness={0.1}
                                metalness={1}
                                distort={0.4}
                                speed={2}
                                wireframe
                            />
                        </Sphere>
                    </Float>
                    <Sparkles count={200} scale={6} size={2} speed={0.4} opacity={0.5} color="#a855f7" />
                    <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
                </Canvas>
            </div>

            {/* Content Overlay */}
            <div className="relative z-10 text-center pointer-events-none">
                <div className="mb-4 inline-block px-4 py-1 rounded-full border border-cyan-500/30 bg-cyan-900/20 text-cyan-400 text-xs font-mono tracking-[0.3em] uppercase animate-pulse">
                    Keynote Presentation
                </div>
                <h1 className="text-6xl md:text-8xl font-black font-orbitron text-transparent bg-clip-text bg-gradient-to-br from-white via-cyan-200 to-purple-400 drop-shadow-[0_0_30px_rgba(34,211,238,0.3)] mb-6">
                    NVK<br/>MYTHOTECH
                </h1>
                <p className="text-lg text-gray-400 font-light font-sans tracking-wide max-w-2xl mx-auto">
                    The Convergence of Myth, Machine, and Meaning.
                </p>
            </div>
        </div>
    );
};

export default Slide1Visual;
