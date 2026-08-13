
import React from 'react';
import { Canvas } from '@react-three/fiber';
import { Float, Line, Sphere, Text } from '@react-three/drei';
import * as THREE from 'three';

const RoutingField = () => {
    const points = [
        new THREE.Vector3(-10, 0, 0),
        new THREE.Vector3(0, 5, 0),
        new THREE.Vector3(10, -2, 0),
        new THREE.Vector3(0, -5, 0)
    ];

    return (
        <group>
            <Line points={[...points, points[0]]} color="#facc15" lineWidth={1} transparent opacity={0.3} />
            {points.map((p, i) => (
                <Float key={i} speed={2}>
                    <Sphere args={[0.5]} position={p}>
                        <meshBasicMaterial color="#facc15" wireframe />
                    </Sphere>
                    <Text position={[p.x, p.y + 1, p.z]} fontSize={0.8} color="#facc15" font="monospace">
                        NODE_{i}
                    </Text>
                </Float>
            ))}
            <mesh>
                <sphereGeometry args={[12, 32, 32]} />
                <meshBasicMaterial color="#facc15" wireframe transparent opacity={0.05} />
            </mesh>
        </group>
    );
};

const Slide8Visual: React.FC<{ active: boolean }> = ({ active }) => {
    return (
        <div className={`w-full h-full relative bg-[#020617] flex items-center justify-center transition-opacity duration-1000 ${active ? 'opacity-100' : 'opacity-0'}`}>
            <div className="absolute inset-0 z-0">
                <Canvas camera={{ position: [0, 0, 20] }}>
                    <ambientLight intensity={0.5} />
                    <RoutingField />
                </Canvas>
            </div>

            <div className="relative z-10 text-center max-w-4xl px-8">
                <h2 className="text-sm font-bold font-mono text-yellow-500 tracking-[0.4em] uppercase mb-4">Phase 8</h2>
                <h1 className="text-5xl md:text-7xl font-bold font-orbitron text-white mb-8 tracking-wide">
                    INTENT ROUTING
                </h1>
                <p className="text-xl text-gray-300 font-light leading-relaxed max-w-2xl mx-auto bg-black/40 p-6 rounded-lg border border-yellow-500/20 backdrop-blur-md">
                    We no longer route by ID. We route by <span className="text-yellow-400 font-bold underline decoration-dotted">Conceptual Match</span>. 
                    The system understands the "Why" and assigns the "Who" dynamically.
                </p>
                <div className="mt-8 flex justify-center gap-12 text-yellow-500/50 font-mono text-[10px] tracking-widest">
                    <span>SEMANTIC ANALYSIS: 100%</span>
                    <span>ROUTING EFFICIENCY: 99.4%</span>
                    <span>LATENCY: 0.04ms</span>
                </div>
            </div>
        </div>
    );
};

export default Slide8Visual;
