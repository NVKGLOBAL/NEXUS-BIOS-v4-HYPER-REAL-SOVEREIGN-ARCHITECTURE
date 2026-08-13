
import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text, Billboard, Float, Trail, Stars } from '@react-three/drei';
import * as THREE from 'three';
import { VectorState, GestaltCluster } from '../types';
import { sovereignCore } from '../SovereignCore';

interface VectorScopeProps {
    vectors?: VectorState[]; 
    systemEntropy?: number;
}

const SCALE = 12;

const AgentNode: React.FC<{ id: string }> = ({ id }) => {
    const meshRef = useRef<THREE.Group>(null);
    const [hovered, setHover] = useState(false);
    const [agentData, setAgentData] = useState<VectorState | undefined>(undefined);
    
    // Division Colors
    const getColor = (div: string) => {
        if (div.includes('AI')) return '#22d3ee';
        if (div.includes('Product')) return '#f97316';
        if (div.includes('Creative')) return '#d8b4fe';
        return '#facc15';
    };

    useFrame(() => {
        const state = sovereignCore.directCurrentEngine.getAgentVector(id);
        if (state && meshRef.current) {
            setAgentData(state);
            
            // Map physics (-1 to 1) to 3D space
            const targetX = (state.physics.x || 0) * SCALE;
            const targetY = (state.physics.y || 0) * SCALE;
            // Map hyperIndex (0-1) to Z depth (-3 to 3), inverted so higher index is closer
            const targetZ = ((state.hyperIndex || 0.5) - 0.5) * (SCALE * 0.5); 

            meshRef.current.position.lerp(new THREE.Vector3(targetX, targetY, targetZ), 0.1);
            
            // Scale based on resonance
            const targetScale = 1 + (state.resonance * 0.5);
            meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
            
            // Rotate based on activity
            meshRef.current.rotation.x += 0.01;
            meshRef.current.rotation.y += 0.02;
        }
    });

    if (!agentData) return null;

    const color = getColor(agentData.division);

    return (
        <group ref={meshRef}>
            <Float speed={5} rotationIntensity={0.5} floatIntensity={0.5}>
                <mesh 
                    onPointerOver={(e) => { e.stopPropagation(); setHover(true); }} 
                    onPointerOut={() => setHover(false)}
                    onClick={(e) => { e.stopPropagation(); console.log(agentData); }}
                >
                    <icosahedronGeometry args={[0.4, 0]} />
                    <meshStandardMaterial 
                        color={color} 
                        emissive={color} 
                        emissiveIntensity={agentData.resonance + 0.5} 
                        wireframe={!hovered}
                    />
                </mesh>
            </Float>
            
            {/* Trail for movement history */}
            {agentData.resonance > 0.6 && (
                <Trail width={0.5} length={4} color={new THREE.Color(color)} attenuation={(t) => t * t}>
                    <mesh visible={false} />
                </Trail>
            )}

            {/* Label */}
            {(hovered || agentData.resonance > 0.8) && (
                <Billboard position={[0, 0.8, 0]}>
                    <Text fontSize={0.5} color={color} outlineWidth={0.05} outlineColor="#000000">
                        {agentData.id}
                    </Text>
                    {hovered && (
                        <Text position={[0, -0.4, 0]} fontSize={0.3} color="#cccccc">
                            RES: {(agentData.resonance * 100).toFixed(0)}%
                        </Text>
                    )}
                </Billboard>
            )}
        </group>
    );
};

const GestaltLines = ({ clusters }: { clusters: GestaltCluster[] }) => {
    const lineRef = useRef<THREE.LineSegments>(null);
    const geometryRef = useRef<THREE.BufferGeometry>(null);
    
    useFrame(() => {
        if (!geometryRef.current) return;
        
        const points: THREE.Vector3[] = [];
        
        clusters.forEach(cluster => {
            const positions: THREE.Vector3[] = [];
            let cx = 0, cy = 0, cz = 0;
            
            cluster.members.forEach(id => {
                const v = sovereignCore.directCurrentEngine.getAgentVector(id);
                if (v) {
                    const x = v.physics.x * SCALE;
                    const y = v.physics.y * SCALE;
                    const z = ((v.hyperIndex || 0.5) - 0.5) * (SCALE * 0.5);
                    positions.push(new THREE.Vector3(x, y, z));
                    cx += x; cy += y; cz += z;
                }
            });
            
            if (positions.length > 0) {
                const center = new THREE.Vector3(cx / positions.length, cy / positions.length, cz / positions.length);
                positions.forEach(pos => {
                    points.push(center);
                    points.push(pos);
                });
            }
        });
        
        geometryRef.current.setFromPoints(points);
    });

    return (
        <lineSegments ref={lineRef}>
            <bufferGeometry ref={geometryRef} />
            <lineBasicMaterial color="#facc15" transparent opacity={0.3} />
        </lineSegments>
    );
};

const GestaltLabels = ({ clusters }: { clusters: GestaltCluster[] }) => {
    const groupRef = useRef<THREE.Group>(null);
    
    // We re-calculate center every frame for labels to stick
    useFrame(() => {
        if(!groupRef.current) return;
        // Simple update logic could go here if we wanted smooth label movement
        // For now, React render cycle updates the cluster list, positioning is handled by Billboard children if mapped
    });

    return (
        <group ref={groupRef}>
            {clusters.map(cluster => {
                // Calculate static center for this render cycle
                let cx = 0, cy = 0, cz = 0;
                let count = 0;
                cluster.members.forEach(id => {
                    const v = sovereignCore.directCurrentEngine.getAgentVector(id);
                    if (v) {
                        cx += v.physics.x * SCALE;
                        cy += v.physics.y * SCALE;
                        cz += ((v.hyperIndex || 0.5) - 0.5) * (SCALE * 0.5);
                        count++;
                    }
                });
                
                if (count === 0) return null;
                const center = [cx/count, cy/count, cz/count] as [number, number, number];

                return (
                    <group key={cluster.id} position={center}>
                        <mesh>
                            <sphereGeometry args={[0.3, 8, 8]} />
                            <meshBasicMaterial color="#facc15" transparent opacity={0.5} />
                        </mesh>
                        <Billboard position={[0, 1.5, 0]}>
                            <Text fontSize={0.6} color="#facc15" outlineWidth={0.05} outlineColor="#000000">
                                {cluster.dominantArchetype}
                            </Text>
                            <Text position={[0, -0.5, 0]} fontSize={0.35} color="#ffffff" maxWidth={4} textAlign="center">
                                "{cluster.chorusMessage}"
                            </Text>
                        </Billboard>
                    </group>
                );
            })}
        </group>
    );
};

const VectorScope: React.FC<VectorScopeProps> = () => {
    // Get all agent IDs initially
    const [agentIds, setAgentIds] = useState<string[]>([]);
    const [gestalts, setGestalts] = useState<GestaltCluster[]>([]);

    useEffect(() => {
        const interval = setInterval(() => {
            const ids = sovereignCore.directCurrentEngine.getAllVectors().map(v => v.id);
            if (ids.length !== agentIds.length) {
                setAgentIds(ids);
            }
            const activeGestalts = sovereignCore.directCurrentEngine.getActiveGestalts();
            // Simple diff to avoid constant re-renders if content same
            if (JSON.stringify(activeGestalts.map(g => g.id)) !== JSON.stringify(gestalts.map(g => g.id))) {
                setGestalts(activeGestalts);
            }
        }, 500); // 2Hz Structural Update (Physics is 60Hz via useFrame)
        return () => clearInterval(interval);
    }, [agentIds, gestalts]);

    return (
        <div className="w-full h-full bg-black/40 relative">
            <Canvas camera={{ position: [0, 0, 25], fov: 45 }}>
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} intensity={1} />
                <Stars radius={50} depth={20} count={1000} factor={4} saturation={0} fade />

                {agentIds.map(id => <AgentNode key={id} id={id} />)}
                
                <GestaltLines clusters={gestalts} />
                <GestaltLabels clusters={gestalts} />
                
                <OrbitControls autoRotate autoRotateSpeed={0.5} enableZoom={true} />
                
                {/* Background Grid for Reference */}
                <gridHelper args={[40, 40, 0x333333, 0x111111]} rotation={[Math.PI / 2, 0, 0]} />
            </Canvas>
            
            {/* Overlay UI */}
            <div className="absolute bottom-2 right-2 text-[9px] font-mono text-cyan-500 pointer-events-none bg-black/50 px-2 py-1 rounded">
                3D VECTOR SPACE // LIVE
            </div>
        </div>
    );
};

export default VectorScope;
