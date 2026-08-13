
import React, { useRef, useMemo, useState, useEffect, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { 
  OrbitControls, Stars, Float, Sparkles, 
  Sphere, Torus, Box, Octahedron, Icosahedron, Cylinder,
  Trail, Line, Text, Billboard
} from '@react-three/drei';
import { EffectComposer, Bloom, Vignette, Noise } from '@react-three/postprocessing';
import * as THREE from 'three';
import { sovereignCore } from '../SovereignCore';
import { SystemSettings } from '../types';

// --- CONFIGURATION ---
const FLEET_SIZE = 15; // Optimized for performance/VRAM
const TRAFFIC_SPEED_SCALE = 0.02;

// --- GEOMETRY & MATERIALS ---
const NEON_CYAN = new THREE.Color("#22d3ee");
const NEON_PURPLE = new THREE.Color("#a855f7");
const NEON_ORANGE = new THREE.Color("#f97316");

// --- UTILS ---
const getSplineFromPoints = (points: THREE.Vector3[]) => {
    return new THREE.CatmullRomCurve3(points, true, 'catmullrom', 0.5);
};

const generateOrbitalPaths = (count: number, radius: number) => {
    const paths = [];
    for (let i = 0; i < count; i++) {
        const points = [];
        const yVar = (Math.random() - 0.5) * 20; 
        const xVar = (Math.random() - 0.5) * 10;
        const zVar = (Math.random() - 0.5) * 10;
        
        for (let j = 0; j <= 20; j++) {
            const angle = (j / 20) * Math.PI * 2;
            const x = Math.cos(angle) * (radius + Math.sin(angle * 3) * 10) + xVar;
            const z = Math.sin(angle) * (radius + Math.cos(angle * 2) * 10) + zVar;
            const y = Math.sin(angle * 2) * 10 + yVar;
            points.push(new THREE.Vector3(x, y, z));
        }
        paths.push(getSplineFromPoints(points));
    }
    return paths;
};

// --- COMPONENTS ---

const Megastructure: React.FC<{ epic: boolean }> = ({ epic }) => {
    const group = useRef<THREE.Group>(null);
    const ring1 = useRef<THREE.Group>(null);
    const ring2 = useRef<THREE.Group>(null);
    const ring3 = useRef<THREE.Group>(null);
    const core = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        if (group.current) group.current.rotation.y = t * 0.02;
        if (ring1.current) { ring1.current.rotation.x = t * 0.1; ring1.current.rotation.y = t * 0.05; }
        if (ring2.current) { ring2.current.rotation.x = t * -0.08; ring2.current.rotation.z = t * 0.05; }
        if (ring3.current) { ring3.current.rotation.y = t * 0.12; }
        
        if (core.current) {
            const s = 1 + Math.sin(t * 1.5) * 0.05;
            core.current.scale.set(s, s, s);
        }
    });

    const coreColor = epic ? NEON_ORANGE : NEON_CYAN;

    return (
        <group ref={group}>
            {/* Core - Scaled Up */}
            <mesh ref={core}>
                <icosahedronGeometry args={[6, 4]} />
                <meshStandardMaterial 
                    color={coreColor} 
                    emissive={coreColor} 
                    emissiveIntensity={3} 
                    wireframe 
                />
            </mesh>
            <mesh>
                <sphereGeometry args={[5.5, 32, 32]} />
                <meshBasicMaterial color="black" />
            </mesh>

            {/* Ring 1 */}
            <group ref={ring1}>
                <Torus args={[10, 0.4, 16, 100]}>
                    <meshStandardMaterial color={NEON_PURPLE} emissive={NEON_PURPLE} emissiveIntensity={1.5} />
                </Torus>
            </group>

            {/* Ring 2 */}
            <group ref={ring2}>
                <Torus args={[18, 0.8, 8, 6]} rotation={[Math.PI/2, 0, 0]}>
                    <meshStandardMaterial color="#334155" roughness={0.2} metalness={0.9} />
                </Torus>
                <Sparkles count={30} scale={35} size={6} color={epic ? "#f59e0b" : "#22d3ee"} />
            </group>

            {/* Ring 3 */}
            <group ref={ring3}>
                <Torus args={[30, 0.2, 16, 100]}>
                    <meshBasicMaterial color={NEON_CYAN} transparent opacity={0.2} />
                </Torus>
            </group>

            {/* Vertical Beam */}
            <Cylinder args={[0.2, 0.2, 200, 8]} position={[0, 0, 0]}>
                <meshBasicMaterial color={coreColor} transparent opacity={0.3} />
            </Cylinder>
        </group>
    );
};

const HyperShip: React.FC<{ 
    path: THREE.Curve<THREE.Vector3>; 
    speedOffset: number; 
    color: string;
    scale?: number;
}> = ({ path, speedOffset, color, scale = 1 }) => {
    const group = useRef<THREE.Group>(null);
    const engine = useRef<THREE.Mesh>(null);
    
    useFrame((state) => {
        if (!path || !group.current) return;
        const t = (state.clock.getElapsedTime() * TRAFFIC_SPEED_SCALE + speedOffset) % 1;
        const pos = path.getPointAt(t);
        const tangent = path.getTangentAt(t).normalize();
        
        group.current.position.copy(pos);
        const lookAtPos = path.getPointAt((t + 0.01) % 1);
        group.current.lookAt(lookAtPos);
        group.current.rotateZ(tangent.x * -0.5);

        if (engine.current) {
            engine.current.scale.setScalar(0.8 + Math.random() * 0.4);
        }
    });

    return (
        <group ref={group} scale={scale}>
            {/* Removed explicit target={group} to prevent ref errors on unmount */}
            <Trail
                width={1.2 * scale}
                length={8}
                color={new THREE.Color(color)}
                attenuation={(t) => t * t}
            >
                <group rotation={[0, Math.PI, 0]}>
                    <mesh rotation={[Math.PI/2, 0, 0]}>
                        <coneGeometry args={[0.6, 2, 4]} />
                        <meshStandardMaterial color="#cbd5e1" roughness={0.3} metalness={0.8} />
                    </mesh>
                    <mesh ref={engine} position={[0, 0, 1]} rotation={[Math.PI/2, 0, 0]}>
                        <cylinderGeometry args={[0.3, 0.1, 0.5, 8]} />
                        <meshBasicMaterial color={color} toneMapped={false} />
                    </mesh>
                </group>
            </Trail>
        </group>
    );
};

const FleetSystem = () => {
    const paths = useMemo(() => generateOrbitalPaths(8, 50), []);
    
    return (
        <group>
            {Array.from({ length: FLEET_SIZE }).map((_, i) => {
                const pathIndex = i % paths.length;
                const path = paths[pathIndex];
                const speedOffset = i / FLEET_SIZE;
                const type = i % 3;
                const color = type === 0 ? "#22d3ee" : type === 1 ? "#f97316" : "#a855f7";
                const scale = type === 1 ? 1.5 : 0.8;

                return (
                    <HyperShip 
                        key={i} 
                        path={path} 
                        speedOffset={speedOffset} 
                        color={color} 
                        scale={scale} 
                    />
                );
            })}
        </group>
    );
};

const DistrictStation: React.FC<{ position: [number, number, number], color: string, label: string }> = ({ position, color, label }) => {
    const ref = useRef<THREE.Group>(null);
    const vecPos = useMemo(() => new THREE.Vector3(...position), [position]);
    
    // Explicit array for line points to ensure stability
    const points = useMemo(() => [new THREE.Vector3(0,0,0), new THREE.Vector3().copy(vecPos).negate()], [vecPos]);

    useFrame((state) => {
        if (ref.current) {
            ref.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.5 + position[0]) * 2;
            ref.current.rotation.y += 0.005;
        }
    });

    return (
        <group position={position} ref={ref}>
            <Line points={points} color={color} transparent opacity={0.15} lineWidth={1} />
            
            <Float floatIntensity={2} rotationIntensity={1} speed={1}>
                <group>
                    <Octahedron args={[4, 0]}>
                        <meshStandardMaterial color={color} wireframe emissive={color} emissiveIntensity={0.8} />
                    </Octahedron>
                    <Box args={[6, 0.2, 6]}>
                        <meshStandardMaterial color="#0f172a" />
                    </Box>
                    <Box args={[0.5, 8, 0.5]}>
                        <meshBasicMaterial color={color} />
                    </Box>
                </group>
            </Float>

            <Billboard position={[0, 8, 0]}>
                <Text 
                    fontSize={3} 
                    color={color} 
                    anchorY="bottom"
                    outlineWidth={0.1}
                    outlineColor="#000000"
                >
                    {label}
                </Text>
                <Text position={[0, -1.2, 0]} fontSize={1} color="#94a3b8">
                    SECTOR ACTIVE
                </Text>
            </Billboard>
        </group>
    );
};

const CityLoader = () => (
    <group>
        <mesh>
            <sphereGeometry args={[5]} />
            <meshBasicMaterial color="#22d3ee" wireframe />
        </mesh>
        <Billboard>
            <Text fontSize={2} color="#22d3ee" position={[0, -8, 0]}>
                INITIALIZING NEXUS...
            </Text>
        </Billboard>
    </group>
);

const NexusCity: React.FC = () => {
    const [settings, setSettings] = useState<SystemSettings>(sovereignCore.settings);
    const [epicMode, setEpicMode] = useState(false);

    useEffect(() => {
        const interval = setInterval(() => {
            const s = sovereignCore.getSystemStatus();
            if (s.settings) setSettings(s.settings);
            const cosmic = sovereignCore.getCosmicStatus();
            setEpicMode(cosmic?.epicConfig?.EPIC_MODE || false);
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    const useHighQuality = settings.graphicsQuality === 'HYPER';

    return (
        <div className="w-full h-full bg-[#020617] relative">
            <Canvas 
                camera={{ position: [50, 30, 60], fov: 50, near: 0.1, far: 2000 }} 
                gl={{ powerPreference: "high-performance", antialias: false, stencil: false, depth: true }}
                dpr={[1, 1.5]}
            >
                <color attach="background" args={['#020617']} />
                <fog attach="fog" args={['#020617', 60, 400]} />

                <ambientLight intensity={0.5} />
                <pointLight position={[0, 20, 0]} intensity={3} color={epicMode ? "#f97316" : "#22d3ee"} distance={150} decay={2} />
                <pointLight position={[-50, 0, 50]} intensity={2} color="#a855f7" distance={150} decay={2} />

                {/* Reduced star count for better VRAM hygiene */}
                <Stars radius={300} depth={100} count={useHighQuality ? 2000 : 800} factor={4} saturation={0} fade speed={0.2} />
                <Sparkles count={300} scale={120} size={4} speed={0.2} opacity={0.4} color={epicMode ? "#fcd34d" : "#cffafe"} />

                <Suspense fallback={<CityLoader />}>
                    <Megastructure epic={epicMode} />
                    <DistrictStation position={[45, 15, -25]} color="#22d3ee" label="CODEXA" />
                    <DistrictStation position={[-40, -10, 35]} color="#f97316" label="TALOS" />
                    <DistrictStation position={[-25, 25, -45]} color="#d8b4fe" label="MUSE" />
                    <DistrictStation position={[35, -25, 45]} color="#facc15" label="HELIOS" />
                    <FleetSystem />
                </Suspense>

                <OrbitControls 
                    enablePan={false} 
                    minDistance={20} 
                    maxDistance={250} 
                    autoRotate 
                    autoRotateSpeed={0.4} 
                    maxPolarAngle={Math.PI / 1.6}
                />

                <EffectComposer>
                    <Bloom 
                        luminanceThreshold={0.2} 
                        mipmapBlur 
                        intensity={1.2} 
                        radius={0.5}
                    />
                    <Noise opacity={0.03} />
                    <Vignette eskil={false} offset={0.1} darkness={0.6} />
                </EffectComposer>
            </Canvas>
        </div>
    );
};

export default NexusCity;
