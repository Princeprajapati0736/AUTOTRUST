import React, { useRef } from 'react';
import { useSelector } from 'react-redux';
import { useFrame } from '@react-three/fiber';
// import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';

export default function WheelModel({ side, ...props }) {
  const selectedWheel = useSelector((state) => state.configurator.selectedWheel);
  const wheelRef = useRef();

  // To load real wheel GLBs:
  // const wheel1 = useGLTF('/models/wheels/wheel1.glb');
  // const wheel2 = useGLTF('/models/wheels/wheel2.glb');
  // const wheel3 = useGLTF('/models/wheels/wheel3.glb');
  
  // const getWheelNodes = () => {
  //   if (selectedWheel === 'wheel2') return wheel2.nodes;
  //   if (selectedWheel === 'wheel3') return wheel3.nodes;
  //   return wheel1.nodes;
  // };
  // const nodes = getWheelNodes();

  // Spin the wheels slowly for visual effect
  useFrame((state, delta) => {
    if (wheelRef.current) {
      wheelRef.current.rotation.x -= delta * 2; // spin forward
    }
  });

  // Placeholder logic for swapping wheels
  const getPlaceholderGeometry = () => {
    switch (selectedWheel) {
      case 'wheel2':
        return <torusGeometry args={[0.3, 0.12, 16, 32]} />;
      case 'wheel3':
        return <cylinderGeometry args={[0.35, 0.35, 0.25, 12]} />;
      case 'wheel1':
      default:
        return <cylinderGeometry args={[0.35, 0.35, 0.2, 32]} />;
    }
  };

  const getPlaceholderColor = () => {
    switch (selectedWheel) {
      case 'wheel2': return '#cccccc'; // Silver
      case 'wheel3': return '#ffaa00'; // Bronze
      case 'wheel1': 
      default: return '#222222'; // Black
    }
  };

  return (
    <group {...props} dispose={null}>
      <group ref={wheelRef} rotation={[0, 0, Math.PI / 2]}>
        {/* 
          Replace with actual mesh:
          <mesh geometry={nodes.WheelMesh.geometry} material={nodes.WheelMesh.material} /> 
        */}
        <mesh castShadow receiveShadow>
          {getPlaceholderGeometry()}
          <meshStandardMaterial 
            color={getPlaceholderColor()} 
            metalness={0.8} 
            roughness={0.2} 
          />
        </mesh>
        
        {/* Hub/Spoke detail for placeholder */}
        {selectedWheel === 'wheel1' && (
          <mesh position={[0, side === 'left' ? 0.1 : -0.1, 0]}>
            <cylinderGeometry args={[0.1, 0.1, 0.22, 5]} />
            <meshStandardMaterial color="#555555" metalness={0.9} roughness={0.1} />
          </mesh>
        )}
      </group>
    </group>
  );
}

// Preload real models
// useGLTF.preload('/models/wheels/wheel1.glb');
// useGLTF.preload('/models/wheels/wheel2.glb');
// useGLTF.preload('/models/wheels/wheel3.glb');
