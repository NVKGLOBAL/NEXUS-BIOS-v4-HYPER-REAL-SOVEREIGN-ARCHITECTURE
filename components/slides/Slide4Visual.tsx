import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Trail } from '@react-three/drei';
import * as THREE from 'three';

const HiggsField = () => {
    const count = 1500;
    const mesh = useRef<THREE.Points>(null);
    const massRef = useRef<THREE.Mesh>(null);
    const trailMeshRef = useRef<THREE.Mesh>(null);
    const attractorPos = useRef(new THREE.Vector3(0, 0, 0));

    // Initial positions for elasticity (vacuum stability)
    const { particles, initialPositions } = useMemo(() => {
        const p = new Float32Array(count * 3);
        const ip = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
            const x = (Math.random() - 0.5) * 25;
            const y = (Math.random() - 0.5) * 25;
            const x_coord = (Math.random() - 0.5) * 25;
            const y_coord = (Math.random() - 0.5) * 25;
            const z_coord = (Math.random() - 0.5) * 25;
            p[i * 3] = x_coord;
            p[i * 3 + 1] = y_coord;
            p[i * 3 + 2] = z_coord;
            ip[i * 3] = x_coord;
            ip[i * 3 + 1] = y_coord;
            ip[i * 3 + 2] = z_coord;
        }
        return { particles: p, initialPositions: ip };
    }, []);

    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        
        // Move the "Mass" (Attractor) in a complex orbit
        attractorPos.current.set(
            Math.sin(t * 0.4) * 8,
            Math.sin(t * 0.3) * 5,
            Math.cos(t * 0.5) * 8
        );

        // Update Mass mesh position
        if (massRef.current) {
            massRef.current.position.copy(attractorPos.current);
        }
        
        // Update Trail mesh position
        if (trailMeshRef.current) {
            trailMeshRef.current.position.copy(attractorPos.current);
        }

        if (mesh.current) {
            const positions = mesh.current.geometry.attributes.position.array as Float32Array;
            
            for (let i = 0; i < count; i++) {
                const i3 = i * 3;
                
                // Current Position
                let x = positions[i3];
                let y = positions[i3 + 1];
                let z = positions[i3 + 2];

                // Anchor Position (Vacuum State)
                const ix = initialPositions[i3];
                const iy = initialPositions[i3 + 1];
                const iz = initialPositions[i3 + 2];

                // Distance to Mass
                const dx = attractorPos.current.x - x;
                const dy = attractorPos.current.y - y;
                const dz = attractorPos.current.z - z;
                const dist = Math.sqrt(dx*dx + dy*dy + dz*dz);

                // 1. Higgs Interaction: Mass Drag
                const interactionRange = 5;
                if (dist < interactionRange) {
                    const force = (interactionRange - dist) * 0.08;
                    x += dx * force;
                    y += dy * force;
                    z += dz * force;
                }

                // 2. Elasticity (Return to Vacuum State)
                x += (ix - x) * 0.03;
                y += (iy - y) * 0.03;
                z += (iz - z) * 0.03;

                // 3. Quantum Fluctuations (Jitter)
                x += (Math.random() - 0.5) * 0.05;
                y += (Math.random() - 0.5) * 0.05;
                z += (Math.random() - 0.5) * 0.05;

                positions[i3] = x;
                positions[i3 + 1] = y;
                positions[i3 + 2] = z;
            }
            mesh.current.geometry.attributes.position.needsUpdate = true;
        }
    });

    return (
        <>
            <points ref={mesh}>
                <bufferGeometry>
                    <bufferAttribute
                        attach="attributes-position"
                        count={particles.length / 3}
                        array={particles}
                        itemSize={3}
                    />
                </bufferGeometry>
                <pointsMaterial
                    size={0.15}
                    color="#facc15" // Gold
                    transparent
                    opacity={0.8}
                    blending={THREE.AdditiveBlending}
                    sizeAttenuation={true}
                />
            </points>

            {/* The Mass Object */}
            <mesh ref={massRef} position={[0,0,0]}>
                <sphereGeometry args={[0.8, 32, 32]} />
                <meshStandardMaterial color="black" emissive="#facc15" emissiveIntensity={2} roughness={0.1} />
            </mesh>

            {/* Particle Trail */}
            <Trail width={3} length={12} color={new THREE.Color("#facc15")} attenuation={(t) => t * t}>
                <mesh ref={trailMeshRef} position={[0,0,0]}>
                    <sphereGeometry args={[0.1, 16, 16]} />
                    <meshBasicMaterial color="#facc15" />
                </mesh>
            </Trail>
        </>
    );
};

const Slide4Visual: React.FC<{ active: boolean }> = ({ active }) => {
    return (
        <div className={`w-full h-full relative bg-black flex items-center justify-center transition-opacity duration-1000 ${active ? 'opacity-100' : 'opacity-0'}`}>
            
            {/* 3D Scene */}
            <div className="absolute inset-0 z-0">
                <Canvas camera={{ position: [0, 0, 25], fov: 45 }}>
                    <ambientLight intensity={0.2} />
                    <pointLight position={[10, 10, 10]} intensity={1} color="#facc15" />
                    <HiggsField />
                    <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
                </Canvas>
            </div>

            {/* UI Overlay */}
            <div className="relative z-10 pointer-events-none text-center bg-black/40 p-8 rounded-2xl border border-yellow-500/20 backdrop-blur-md">
                <div className="inline-block px-4 py-1 rounded-full border border-yellow-500/30 bg-yellow-900/20 text-yellow-400 text-xs font-mono tracking-[0.3em] uppercase mb-6 animate-pulse">
                    Fundamental Forces
                </div>
                <h2 className="text-5xl md:text-6xl font-black font-orbitron text-transparent bg-clip-text bg-gradient-to-b from-white via-yellow-200 to-yellow-600 drop-shadow-[0_0_30px_rgba(250,204,21,0.3)] mb-2">
                    EXOTIC<br/>MECHANISMS
                </h2>
                <div className="w-24 h-1 bg-yellow-500 mx-auto mb-8 mt-4 rounded-full shadow-[0_0_10px_#eab308]"></div>
                
                <div className="flex gap-12 justify-center text-xs font-mono text-gray-300">
                    <div className="flex flex-col items-center gap-2 group">
                        <div className="w-10 h-10 rounded-full border border-yellow-500/50 flex items-center justify-center bg-yellow-900/10 group-hover:bg-yellow-500/20 transition-colors">
                            <span className="text-lg">⚛️</span>
                        </div>
                        <span className="tracking-widest opacity-70 group-hover:opacity-100 transition-opacity">HIGGS FIELD</span>
                    </div>
                    <div className="flex flex-col items-center gap-2 group">
                        <div className="w-10 h-10 rounded-full border border-yellow-500/50 flex items-center justify-center bg-yellow-900/10 group-hover:bg-yellow-500/20 transition-colors">
                            <span className="text-lg">🌊</span>
                        </div>
                        <span className="tracking-widest opacity-70 group-hover:opacity-100 transition-opacity">QUANTUM VACUUM</span>
                    </div>
                    <div className="flex flex-col items-center gap-2 group">
                        <div className="w-10 h-10 rounded-full border border-yellow-500/50 flex items-center justify-center bg-yellow-900/10 group-hover:bg-yellow-500/20 transition-colors">
                            <span className="text-lg">💠</span>
                        </div>
                        <span className="tracking-widest opacity-70 group-hover:opacity-100 transition-opacity">VIRTUAL PARTICLES</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Slide4Visual;