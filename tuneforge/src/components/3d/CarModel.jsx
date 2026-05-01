import React, { useMemo, useRef, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';

export default function CarModel(props) {
  const { scene } = useGLTF('/models/car.glb');

  const selectedColor = useSelector((state) => state.configurator.selectedColor);
  const selectedMaterial = useSelector((state) => state.configurator.selectedMaterial);
  const carBodyRef = useRef();

  // Define material properties based on selection
  const materialProps = useMemo(() => {
    switch (selectedMaterial) {
      case 'matte':
        return { metalness: 0.1, roughness: 0.9 };
      case 'gloss':
        return { metalness: 0.5, roughness: 0.3 };
      case 'metallic':
        return { metalness: 1.0, roughness: 0.1 };
      default:
        return { metalness: 0.5, roughness: 0.5 };
    }
  }, [selectedMaterial]);

  // Create or update the material dynamically
  const paintMaterial = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: selectedColor,
      ...materialProps,
      envMapIntensity: 1.5, // Boost reflections from HDRI
    });
  }, [selectedColor, materialProps]);

  // Apply material to the main body meshes of the car
  // (We use a broad approach since we don't know the exact mesh names in this arbitrary GLB)
  useEffect(() => {
    if (scene) {
      scene.traverse((child) => {
        if (child.isMesh) {
          // If the material has "paint", "body", "color" in its name, or just apply it generically 
          // to large meshes. For now we will just apply it to meshes with 'body' or 'paint' in their name
          // or just any mesh that doesn't have 'glass' or 'wheel' etc.
          // Since it's arbitrary, let's just apply to the first few biggest meshes or ones containing 'body'
          const name = child.name.toLowerCase();
          if (name.includes('body') || name.includes('paint') || name.includes('car')) {
            child.material = paintMaterial;
          }
        }
      });
    }
  }, [scene, paintMaterial]);

  // Optional: add a slight hover animation to the whole car
  useFrame((state) => {
    if (carBodyRef.current) {
      carBodyRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.02 + 0.1;
    }
  });

  return (
    <group {...props} dispose={null} ref={carBodyRef}>
      <primitive object={scene} scale={[1, 1, 1]} position={[0, -0.2, 0]} />
    </group>
  );
}

// Preload the real GLB
useGLTF.preload('/models/car.glb');
