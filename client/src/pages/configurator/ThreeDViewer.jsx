import React, { Suspense, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, OrbitControls, ContactShadows, useProgress, Html } from '@react-three/drei';

function Loader() {
  const { progress } = useProgress();
  return (
    <Html center>
      <div className="text-cyan-400 font-mono tracking-widest text-sm bg-black/80 px-4 py-2 border border-cyan-400/30 rounded-full backdrop-blur-md">
        {progress.toFixed(0)}% LOADED
      </div>
    </Html>
  );
}

// A sleek placeholder until a real model is loaded
function SleekPlaceholder({ color, caliperColor }) {
  const meshRef = useRef();
  
  return (
    <group position={[0, 0.5, 0]}>
      {/* Car Body */}
      <mesh ref={meshRef}>
        <boxGeometry args={[4, 0.8, 1.8]} />
        <meshPhysicalMaterial 
          color={color || '#222222'} 
          metalness={0.9} 
          roughness={0.1} 
          clearcoat={1} 
          clearcoatRoughness={0.05}
          reflectivity={1}
        />
      </mesh>

      {/* Cabin / Windshield */}
      <mesh position={[0.2, 0.6, 0]}>
        <boxGeometry args={[1.5, 0.5, 1.6]} />
        <meshPhysicalMaterial color="#050505" metalness={1} roughness={0.05} transmission={0.5} thickness={0.1} />
      </mesh>

      {/* Wheels & Calipers */}
      {[
        [1.2, -0.4, 0.9],   // Front Right
        [1.2, -0.4, -0.9],  // Front Left
        [-1.2, -0.4, 0.9],  // Rear Right
        [-1.2, -0.4, -0.9]  // Rear Left
      ].map((pos, i) => (
        <group key={i} position={pos}>
          {/* Wheel */}
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.4, 0.4, 0.25, 32]} />
            <meshStandardMaterial color="#1a1a1a" metalness={0.8} roughness={0.4} />
          </mesh>
          {/* Caliper */}
          <mesh position={[0, 0.25, 0.1]}>
            <boxGeometry args={[0.1, 0.2, 0.05]} />
            <meshStandardMaterial color={caliperColor || '#ff0000'} emissive={caliperColor} emissiveIntensity={0.2} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export default function ThreeDViewer({ selectedColor, selectedWheel, selectedCaliper, scenario = 'day' }) {
  const controlsRef = useRef();

  return (
    <div className="w-full h-full relative bg-gradient-to-b from-[#0a0a0a] to-[#000000]">
      <Canvas shadows camera={{ position: [6, 2, 6], fov: 45 }}>
        {/* Environment based on scenario */}
        {scenario === 'day' ? (
          <>
            <color attach="background" args={['#1a1c23']} />
            <ambientLight intensity={0.5} />
            <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
            <Environment preset="studio" />
          </>
        ) : (
          <>
            <color attach="background" args={['#050508']} />
            <ambientLight intensity={0.1} />
            <spotLight position={[5, 5, 0]} angle={0.3} penumbra={1} intensity={2} color="#00d4ff" castShadow />
            <spotLight position={[-5, 5, 0]} angle={0.3} penumbra={1} intensity={2} color="#ff0055" castShadow />
            <Environment preset="night" />
          </>
        )}

        <Suspense fallback={<Loader />}>
          <SleekPlaceholder color={selectedColor?.hex} caliperColor={selectedCaliper?.hex} />
          <ContactShadows resolution={1024} scale={20} blur={2} opacity={scenario === 'day' ? 0.4 : 0.8} far={10} color="#000000" />
        </Suspense>

        <OrbitControls 
          ref={controlsRef}
          enablePan={false}
          minPolarAngle={Math.PI / 6}
          maxPolarAngle={Math.PI / 2.05}
          minDistance={4}
          maxDistance={12}
        />
      </Canvas>
    </div>
  );
}
