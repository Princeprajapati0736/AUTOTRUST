import React, { Suspense, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, OrbitControls, ContactShadows, useProgress, Html } from '@react-three/drei';
import CarModel from './CarModel';
import PaintSelector from './PaintSelector';
import WheelSelector from './WheelSelector';
import './StudioScene.css';

function Loader() {
  const { progress } = useProgress();
  return (
    <Html center>
      <div className="text-orange font-heading text-xl">{progress.toFixed(0)}% loaded</div>
    </Html>
  );
}

export default function StudioScene() {
  const controlsRef = useRef();

  const handleCameraChange = (view) => {
    if (!controlsRef.current) return;
    const camera = controlsRef.current.object;
    
    // Animate or jump to preset views
    switch (view) {
      case 'front':
        camera.position.set(0, 1, 5);
        break;
      case 'side':
        camera.position.set(6, 1, 0);
        break;
      case 'rear':
        camera.position.set(0, 1, -5);
        break;
      default:
        break;
    }
  };

  return (
    <div className="studio-container">
      {/* 3D Canvas */}
      <div className="canvas-wrapper">
        <Canvas shadows camera={{ position: [5, 2, 5], fov: 45 }}>
          <color attach="background" args={['#0a0a0a']} />
          <ambientLight intensity={0.5} />
          <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
          
          <Suspense fallback={<Loader />}>
            <CarModel />
            <Environment preset="studio" />
            <ContactShadows resolution={1024} scale={10} blur={2} opacity={0.5} far={10} color="#000000" />
          </Suspense>

          <OrbitControls 
            ref={controlsRef}
            enablePan={false}
            minPolarAngle={Math.PI / 4}
            maxPolarAngle={Math.PI / 2.1}
            minDistance={4}
            maxDistance={10}
          />
        </Canvas>

        {/* Camera Controls Overlay */}
        <div className="camera-controls">
          <button onClick={() => handleCameraChange('front')} className="btn-ghost text-xs">Front</button>
          <button onClick={() => handleCameraChange('side')} className="btn-ghost text-xs">Side</button>
          <button onClick={() => handleCameraChange('rear')} className="btn-ghost text-xs">Rear</button>
        </div>
      </div>

      {/* Configuration Sidebar */}
      <div className="studio-sidebar glass">
        <div className="panel-header mb-6">
          <span className="badge badge-cyan">Customizer</span>
        </div>
        
        <PaintSelector />
        <div className="divider my-4"></div>
        <WheelSelector />
        
        <div className="mt-8 p-4 bg-black/40 rounded border border-white/10">
          <p className="text-xs text-muted mb-2 font-heading">INFO</p>
          <p className="text-sm">You can drop your custom GLB files from Sketchfab in /public/models/ and rename them to car.glb to see them in the visualizer.</p>
        </div>
      </div>
    </div>
  );
}
