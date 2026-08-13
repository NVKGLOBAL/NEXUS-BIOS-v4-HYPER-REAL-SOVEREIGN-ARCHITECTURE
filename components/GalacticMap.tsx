
import React, { useRef, useState, useMemo, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars, Billboard, Text, Line, Sphere, Html, Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { ALIEN_CIVILIZATIONS } from '../constants';
import { sovereignCore } from '../SovereignCore';
import { DiplomaticRelation } from '../types';

// --- CONFIGURATION ---
const GALAXY_RADIUS = 60;
const NEXUS_POS = new THREE.Vector3(0, 0, 0);

const getPosition = (id: string): [number, number, number] => {
    let hash = 0;
    for (let i = 0; i < id.length; i++) hash = id.charCodeAt(i) + ((hash << 5) - hash);
    const angle = (hash % 360) * (Math.PI / 180);
    const radius = 20 + (Math.abs(hash) % 40);
    const height = (Math.abs(hash) % 30) - 15;
    return [Math.cos(angle) * radius, height, Math.sin(angle) * radius];
};

const COLORS: Record<string, string> = {
    'crystalline': '#22d3ee', // Cyan
    'swarm': '#ef4444', // Red
    'transcendent': '#a855f7', // Purple
    'singular': '#facc15', // Yellow
    'distributed': '#22c55e' // Green
};

// --- COMPONENTS ---

const CivilizationNode: React.FC<{ 
    civ: typeof ALIEN_CIVILIZATIONS[0]; 
    relation?: DiplomaticRelation;
    onClick: (id: string) => void;
}> = ({ civ, relation, onClick }) => {
    const pos = useMemo(() => getPosition(civ.id), [civ.id]);
    const color = COLORS[civ.consciousnessType] || '#ffffff';
    const [hovered, setHover] = useState(false);
    const meshRef = useRef<THREE.Mesh>(null);

    // Explicitly typed vector points for the Line component
    const linePoints = useMemo(() => [
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3().sub(new THREE.Vector3(...pos))
    ], [pos]);

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.y += 0.01;
            meshRef.current.rotation.z += 0.005;
            const scale = hovered ? 1.5 : 1.0;
            meshRef.current.scale.lerp(new THREE.Vector3(scale, scale, scale), 0.1);
        }
    });

    const trust = relation?.trustLevel || 0;
    const isAlly = relation?.diplomaticStatus === 'ally';

    return (
        <group position={pos}>
            <mesh rotation={[Math.PI/2, 0, 0]}>
                <ringGeometry args={[3, 3.1, 32]} />
                <meshBasicMaterial color={color} transparent opacity={0.3} side={THREE.DoubleSide} />
            </mesh>

            <Float speed={2} rotationIntensity={1} floatIntensity={1}>
                <mesh 
                    ref={meshRef} 
                    onClick={(e) => { e.stopPropagation(); onClick(civ.id); }}
                    onPointerOver={() => setHover(true)}
                    onPointerOut={() => setHover(false)}
                >
                    <icosahedronGeometry args={[1.5, 1]} />
                    <meshStandardMaterial 
                        color={color} 
                        emissive={color} 
                        emissiveIntensity={isAlly ? 2 : 0.5} 
                        wireframe={!isAlly}
                    />
                </mesh>
            </Float>

            <Billboard position={[0, 4, 0]} follow={true}>
                <Text fontSize={2} color={color} anchorX="center" anchorY="middle" font="https://fonts.gstatic.com/s/rajdhani/v15/L1RYZPSKtnp7N_ScBmuIMyk.woff">
                    {civ.name}
                </Text>
                <Text position={[0, -1.5, 0]} fontSize={1} color="#aaaaaa">
                    TIER {civ.technologyLevel}
                </Text>
            </Billboard>

            {trust > 10 && (
                <Line 
                    points={linePoints}
                    color={color}
                    lineWidth={Math.max(1, trust / 10)}
                    transparent
                    opacity={trust / 100}
                    dashed={!isAlly}
                />
            )}

            {hovered && (
                <Html distanceFactor={20}>
                    <div className="bg-black/80 border border-white/20 p-3 rounded text-xs font-mono w-48 text-white backdrop-blur-md pointer-events-none">
                        <div className="font-bold mb-1" style={{color}}>{civ.name}</div>
                        <div className="grid grid-cols-2 gap-1 text-[9px] text-gray-400">
                            <div>TYPE: {civ.consciousnessType.toUpperCase()}</div>
                            <div>MODE: {civ.communicationMode.toUpperCase()}</div>
                            <div>TRUST: {trust.toFixed(0)}%</div>
                            <div>STATUS: {civ.diplomaticStatus.toUpperCase()}</div>
                        </div>
                    </div>
                </Html>
            )}
        </group>
    );
};

const NexusHub = () => {
    const ref = useRef<THREE.Group>(null);
    useFrame((state) => {
        if (ref.current) {
            ref.current.rotation.y -= 0.005;
        }
    });

    return (
        <group ref={ref}>
            <Sphere args={[2, 16, 16]}>
                <meshBasicMaterial color="white" wireframe />
            </Sphere>
            <pointLight color="#ffffff" intensity={5} distance={50} />
            <Billboard position={[0, 3, 0]}>
                <Text fontSize={1.5} color="white" font="https://fonts.gstatic.com/s/orbitron/v25/yMJRMI8uJS056ifkYIH4.woff">
                    NEXUS PRIME
                </Text>
            </Billboard>
            <Sparkles count={100} scale={10} size={5} speed={0.4} opacity={0.5} color="#22d3ee" />
        </group>
    );
};

const Anomaly: React.FC<{ position: [number, number, number], type: string }> = ({ position, type }) => {
    return (
        <group position={position}>
            <Float speed={5} rotationIntensity={2} floatIntensity={2}>
                <mesh>
                    <octahedronGeometry args={[1, 0]} />
                    <meshBasicMaterial color="#facc15" wireframe />
                </mesh>
            </Float>
            <Billboard>
                <Text fontSize={1} color="#facc15" position={[0, 2, 0]}>
                    ⚠ {type}
                </Text>
            </Billboard>
        </group>
    );
};

const GalacticMap: React.FC = () => {
    const [relations, setRelations] = useState<DiplomaticRelation[]>([]);

    useEffect(() => {
        const interval = setInterval(() => {
            const status = sovereignCore.getCosmicStatus();
            setRelations(status.diplomaticRelations || []);
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="w-full h-full bg-black relative rounded-lg overflow-hidden border border-white/10">
            <div className="absolute top-4 left-4 z-10 pointer-events-none">
                <h2 className="text-xl font-orbitron font-bold text-cyan-400 tracking-widest">GALACTIC STARMAP</h2>
                <div className="text-[10px] font-mono text-gray-400">SECTOR: 001 // LOCAL CLUSTER</div>
            </div>

            <div className="absolute bottom-4 right-4 z-10 pointer-events-none flex flex-col items-end gap-1">
                <div className="flex items-center gap-2">
                    <span className="text-[9px] font-mono text-gray-400">ALLY</span>
                    <div className="w-8 h-0.5 bg-white"></div>
                </div>
                <div className="flex items-center gap-2">
                    <span className="text-[9px] font-mono text-gray-400">NEUTRAL</span>
                    <div className="w-8 h-0.5 bg-white border-t border-dashed border-gray-500"></div>
                </div>
            </div>

            <Canvas camera={{ position: [40, 30, 40], fov: 45 }}>
                <color attach="background" args={['#050505']} />
                <fog attach="fog" args={['#050505', 50, 150]} />
                
                <OrbitControls 
                    enablePan={true} 
                    enableZoom={true} 
                    maxDistance={100} 
                    minDistance={10} 
                    autoRotate 
                    autoRotateSpeed={0.5} 
                />
                
                <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
                <ambientLight intensity={0.2} />

                <NexusHub />

                {ALIEN_CIVILIZATIONS.map(civ => {
                    const rel = relations.find(r => r.civilizationId === civ.id);
                    return (
                        <CivilizationNode 
                            key={civ.id} 
                            civ={civ} 
                            relation={rel}
                            onClick={(id) => console.log("Focus:", id)} 
                        />
                    );
                })}

                <Anomaly position={[30, -10, -20]} type="VOID RIFT" />
                <Anomaly position={[-25, 15, 25]} type="QUANTUM STORM" />

                <Sparkles count={2000} scale={100} size={2} speed={0} opacity={0.1} color="#8b5cf6" />
            </Canvas>
        </div>
    );
};

export default GalacticMap;
