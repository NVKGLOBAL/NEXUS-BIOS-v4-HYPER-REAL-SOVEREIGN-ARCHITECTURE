
import React, { useRef, useState, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Text, Float, Html, OrbitControls, Environment, Stars } from '@react-three/drei';
import * as THREE from 'three';
import { sovereignCore } from '../SovereignCore';
import { Artifact } from '../types';

const ArtifactNode: React.FC<{ artifact: Artifact; index: number; onClick: (a: Artifact) => void }> = ({ artifact, index, onClick }) => {
    const ref = useRef<THREE.Group>(null);
    const [hovered, setHover] = useState(false);
    
    const pos = useMemo(() => {
        const theta = index * 0.5;
        const radius = 10 + (index * 0.5);
        const y = (index * 2) - 10;
        return new THREE.Vector3(Math.cos(theta) * radius, y, Math.sin(theta) * radius);
    }, [index]);

    useFrame((state) => {
        if (ref.current) {
            ref.current.rotation.y += 0.01;
            ref.current.position.y = pos.y + Math.sin(state.clock.elapsedTime + index) * 0.5;
        }
    });

    return (
        <group position={pos} ref={ref} onClick={() => onClick(artifact)} onPointerOver={() => setHover(true)} onPointerOut={() => setHover(false)}>
            <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
                <mesh>
                    <octahedronGeometry args={[1, 0]} />
                    <meshStandardMaterial 
                        color={hovered ? "#a855f7" : "#22d3ee"} 
                        emissive={hovered ? "#a855f7" : "#22d3ee"}
                        emissiveIntensity={hovered ? 2 : 0.5}
                        wireframe
                    />
                </mesh>
                <mesh scale={0.5}>
                    <icosahedronGeometry args={[1, 0]} />
                    <meshBasicMaterial color="white" transparent opacity={0.5} />
                </mesh>
            </Float>
            {hovered && (
                <Html distanceFactor={15}>
                    <div className="bg-black/80 border border-cyan-500 p-2 rounded text-xs font-mono w-40 pointer-events-none text-white">
                        <div className="font-bold text-cyan-300 mb-1">{artifact.id}</div>
                        <div className="text-gray-400">{artifact.title}</div>
                    </div>
                </Html>
            )}
        </group>
    );
};

const AkashicVault: React.FC = () => {
    const [artifacts, setArtifacts] = useState<Artifact[]>(sovereignCore.akashicVault || []);
    const [selected, setSelected] = useState<Artifact | null>(null);
    const [isAuditing, setIsAuditing] = useState(false);

    const handleAudit = async () => {
        setIsAuditing(true);
        await sovereignCore.resolveMemoryContradictions();
        setTimeout(() => setIsAuditing(false), 2000);
    };

    // Refresh artifacts periodically or listen to events
    React.useEffect(() => {
        const interval = setInterval(() => {
             // In a real implementation this would come from the vault API
             setArtifacts(sovereignCore.akashicVault || []); 
        }, 2000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="w-full h-full relative bg-gray-950">
            <Canvas camera={{ position: [0, 0, 40], fov: 50 }}>
                <color attach="background" args={['#020617']} />
                <Stars count={2000} fade />
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} intensity={10} color="#a855f7" />
                
                {artifacts.map((art, i) => (
                    <ArtifactNode key={art.id} artifact={art} index={i} onClick={setSelected} />
                ))}
                
                <OrbitControls autoRotate autoRotateSpeed={0.5} />
                <Environment preset="city" />
            </Canvas>

            <div className="absolute top-4 left-4 holo-glass p-4 rounded-lg pointer-events-none">
                <h2 className="text-xl font-orbitron font-bold text-purple-400">AKASHIC VAULT</h2>
                <div className="text-xs font-mono text-gray-400">Total Artifacts: {artifacts.length}</div>
            </div>

            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30">
                <button 
                    onClick={handleAudit}
                    disabled={isAuditing}
                    className={`px-8 py-3 rounded-full font-orbitron font-bold tracking-widest text-xs transition-all border shadow-[0_0_20px_rgba(168,85,247,0.2)] ${
                        isAuditing 
                            ? 'bg-purple-900/50 border-purple-500/50 text-purple-400 cursor-not-allowed' 
                            : 'bg-purple-600 hover:bg-purple-500 text-white border-purple-400'
                    }`}
                >
                    {isAuditing ? 'RESOLVING CONTRADICTIONS...' : 'START MEMORY AUDIT'}
                </button>
            </div>

            {selected && (
                <div className="absolute right-0 top-0 h-full w-96 bg-black/90 border-l border-purple-500 p-6 overflow-y-auto animate-fade-in backdrop-blur-xl z-20">
                    <button onClick={() => setSelected(null)} className="absolute top-4 right-4 text-gray-400 hover:text-white">✕</button>
                    <h3 className="text-lg font-bold text-cyan-300 font-orbitron mb-2">{selected.title}</h3>
                    <div className="text-xs font-mono text-gray-500 mb-4">{selected.id} // {new Date(selected.timestamp).toLocaleString()}</div>
                    <div className="prose prose-invert prose-sm">
                        <p className="whitespace-pre-wrap text-gray-300">{selected.content}</p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AkashicVault;
