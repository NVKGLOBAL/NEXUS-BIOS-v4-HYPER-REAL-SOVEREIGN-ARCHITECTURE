
import React, { useRef, useMemo, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars, Billboard, Text, Line, Float, Sphere, Html } from '@react-three/drei';
import * as THREE from 'three';
import { sovereignCore } from '../SovereignCore';
import { GalacticNode, GalacticLink } from '../types';

// --- CONFIGURATION ---
const NODE_COLORS = ['#22d3ee', '#f472b6', '#a855f7', '#facc15'];

const getNodePosition = (id: string): THREE.Vector3 => {
    let hash = 0;
    for (let i = 0; i < id.length; i++) hash = id.charCodeAt(i) + ((hash << 5) - hash);
    const radius = 25 + (Math.abs(hash) % 25);
    const theta = (Math.abs(hash) % 360) * (Math.PI / 180);
    const phi = (Math.abs(hash >> 3) % 180) * (Math.PI / 180);
    
    return new THREE.Vector3(
        radius * Math.sin(phi) * Math.cos(theta),
        radius * Math.sin(phi) * Math.sin(theta),
        radius * Math.cos(phi)
    );
};

const NetworkNode: React.FC<{ node: GalacticNode; onClick: (id: string) => void }> = ({ node, onClick }) => {
    const pos = useMemo(() => getNodePosition(node.id), [node.id]);
    const color = useMemo(() => NODE_COLORS[node.id.length % NODE_COLORS.length], [node.id]);
    const meshRef = useRef<THREE.Mesh>(null);
    const [hovered, setHovered] = useState(false);

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.x += 0.01;
            meshRef.current.rotation.y += 0.01;
            const s = hovered ? 1.5 : 1;
            meshRef.current.scale.lerp(new THREE.Vector3(s, s, s), 0.1);
        }
    });

    return (
        <group position={pos}>
            <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
                <mesh 
                    ref={meshRef}
                    onClick={(e) => { e.stopPropagation(); onClick(node.id); }}
                    onPointerOver={(e) => { e.stopPropagation(); setHovered(true); sovereignCore.audioController.triggerEvent('UI_HOVER'); }}
                    onPointerOut={() => setHovered(false)}
                >
                    <dodecahedronGeometry args={[1.2, 0]} />
                    <meshStandardMaterial 
                        color={color} 
                        emissive={color} 
                        emissiveIntensity={hovered ? 2 : 0.5}
                        wireframe
                    />
                </mesh>
                
                {/* Core */}
                <mesh>
                    <sphereGeometry args={[0.5, 16, 16]} />
                    <meshBasicMaterial color="white" />
                </mesh>
            </Float>

            <Billboard position={[0, 2.5, 0]}>
                <Text 
                    fontSize={1.5} 
                    color={color} 
                    outlineWidth={0.05} 
                    outlineColor="black"
                    anchorY="bottom"
                >
                    {node.starSystem}
                </Text>
                <Text position={[0, -0.8, 0]} fontSize={0.8} color="#cccccc">
                    POP: {(node.inhabitants / 1000000000).toFixed(1)}B
                </Text>
            </Billboard>

            {hovered && (
                <Html distanceFactor={15}>
                    <div className="bg-black/90 border border-white/20 p-2 rounded text-xs font-mono w-40 text-cyan-300 pointer-events-none backdrop-blur-md">
                        <div className="font-bold border-b border-white/10 pb-1 mb-1">{node.id}</div>
                        <div>CONN: {node.connectivity}%</div>
                        <div className="text-gray-400 mt-1 text-[9px] uppercase">Node Active</div>
                    </div>
                </Html>
            )}
        </group>
    );
};

const NetworkLink: React.FC<{ link: GalacticLink }> = ({ link }) => {
    const start = useMemo(() => getNodePosition(link.source), [link.source]);
    const end = useMemo(() => getNodePosition(link.target), [link.target]);
    
    return (
        <group>
            {/* Core Beam */}
            <Line 
                points={[start, end]} 
                color={link.stability > 0.8 ? "#22c55e" : "#facc15"} 
                lineWidth={1} 
                transparent 
                opacity={0.3} 
            />
            
            {/* Animated Packet */}
            <Packet start={start} end={end} speed={link.bandwidth / 500} />
        </group>
    );
};

const Packet: React.FC<{ start: THREE.Vector3, end: THREE.Vector3, speed: number }> = ({ start, end, speed }) => {
    const ref = useRef<THREE.Mesh>(null);
    const progress = useRef(Math.random());

    useFrame((state, delta) => {
        if (ref.current) {
            progress.current += delta * speed * 0.5;
            if (progress.current > 1) progress.current = 0;
            
            ref.current.position.lerpVectors(start, end, progress.current);
        }
    });

    return (
        <mesh ref={ref}>
            <sphereGeometry args={[0.3]} />
            <meshBasicMaterial color="white" />
        </mesh>
    );
};

const GalacticNetworkVisualizer: React.FC = () => {
    const [nodes, setNodes] = useState<GalacticNode[]>([]);
    const [links, setLinks] = useState<GalacticLink[]>([]);

    useEffect(() => {
        const update = () => {
            if (sovereignCore.galacticNetwork) {
                setNodes([...sovereignCore.galacticNetwork.nodes]);
                setLinks([...sovereignCore.galacticNetwork.links]);
            }
        };
        update();
        const interval = setInterval(update, 1000);
        return () => clearInterval(interval);
    }, []);

    const handleNodeClick = (id: string) => {
        sovereignCore.audioController.triggerEvent('UI_CLICK');
        console.log("Node Selected:", id);
    };

    return (
        <div className="w-full h-full bg-black relative rounded-lg overflow-hidden border border-white/10">
            <div className="absolute top-4 left-4 z-10 pointer-events-none">
                <h2 className="text-xl font-orbitron font-bold text-purple-400 tracking-widest">GALACTIC INTERLINK</h2>
                <div className="text-[10px] font-mono text-gray-400">NODES: {nodes.length} // LINKS: {links.length}</div>
            </div>

            <Canvas camera={{ position: [0, 30, 60], fov: 45 }}>
                <color attach="background" args={['#030712']} />
                <Stars radius={100} depth={50} count={3000} factor={4} saturation={0} fade speed={0.5} />
                <ambientLight intensity={0.2} />
                <pointLight position={[0, 0, 0]} intensity={2} color="#a855f7" />

                <OrbitControls autoRotate autoRotateSpeed={0.2} minDistance={20} maxDistance={150} />

                {nodes.map(node => (
                    <NetworkNode key={node.id} node={node} onClick={handleNodeClick} />
                ))}

                {links.map(link => (
                    <NetworkLink key={link.id} link={link} />
                ))}
            </Canvas>
            
            {/* Control hint */}
            <div className="absolute bottom-4 right-4 text-[9px] font-mono text-gray-500 bg-black/60 px-2 py-1 rounded">
                LMB: ROTATE // RMB: PAN // SCROLL: ZOOM
            </div>
        </div>
    );
};

export default GalacticNetworkVisualizer;
