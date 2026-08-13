
import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial } from '@react-three/drei';
import { sovereignCore } from '../SovereignCore';

const Substrate: React.FC = () => {
    const ref = useRef<any>(null);
    useFrame((state) => {
        if (ref.current) {
            const status = sovereignCore.getSystemStatus();
            // Map entropy to distort speed and distortion amount
            const entropy = status.systemEntropy || 0;
            ref.current.distort = 0.3 + (entropy / 200);
            ref.current.speed = 1 + (entropy / 50);
        }
    });

    return (
        <Sphere args={[1, 64, 64]} scale={2}>
            <MeshDistortMaterial 
                ref={ref}
                color="#4c1d95" 
                emissive="#a855f7"
                emissiveIntensity={0.5}
                roughness={0.1}
                metalness={0.8}
            />
        </Sphere>
    );
};

const PocketUniverse: React.FC = () => {
    return (
        <div className="w-full h-48 rounded-lg overflow-hidden border border-purple-500/30 bg-black/40">
            <Canvas camera={{ position: [0, 0, 5] }}>
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} />
                <Substrate />
            </Canvas>
        </div>
    );
};

export default PocketUniverse;
