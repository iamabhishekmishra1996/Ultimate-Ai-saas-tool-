'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
// import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';

interface ProductModelProps {
  color?: string;
  position?: [number, number, number];
  scale?: number;
}

export default function ProductModel({ color = '#ffffff', position = [0, 0, 0], scale = 1 }: ProductModelProps) {
  const meshRef = useRef<THREE.Mesh>(null);

  // Since we don't have a real GLTF model, we'll use a stylized placeholder geometry
  // In production, you would use: const { nodes, materials } = useGLTF('/models/hoodie.glb')

  useFrame((state) => {
    if (meshRef.current) {
      // Add subtle breathing animation
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime) * 0.05;
    }
  });

  return (
    <group position={position} scale={scale}>
      <mesh ref={meshRef} castShadow receiveShadow>
        <torusKnotGeometry args={[0.8, 0.3, 128, 32]} />
        <meshStandardMaterial
          color={color}
          roughness={0.2}
          metalness={0.8}
          envMapIntensity={1.5}
        />
      </mesh>
    </group>
  );
}

// Preload would go here for real models
// useGLTF.preload('/models/hoodie.glb')
