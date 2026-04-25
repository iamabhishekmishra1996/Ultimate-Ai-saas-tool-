'use client';

import { Canvas } from '@react-three/fiber';
import { Environment, OrbitControls, ContactShadows, Float, Stars } from '@react-three/drei';
import { Suspense } from 'react';
import ProductModel from './ProductModel';

interface CanvasSceneProps {
  color?: string;
  isHomepage?: boolean;
}

export default function CanvasScene({ color = '#ffffff', isHomepage = false }: CanvasSceneProps) {
  return (
    <div className="w-full h-full absolute inset-0 -z-10 bg-black">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        gl={{ antialias: true, alpha: false }}
        dpr={[1, 2]}
      >
        <color attach="background" args={['#050505']} />

        {isHomepage && (
          <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        )}

        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />

        <Suspense fallback={null}>
          <Environment preset="city" />
          {isHomepage ? (
            <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
              <ProductModel color={color} position={[0, -0.5, 0]} />
            </Float>
          ) : (
            <ProductModel color={color} position={[0, -1, 0]} scale={1.5} />
          )}

          <ContactShadows
            position={[0, -1.5, 0]}
            opacity={0.4}
            scale={10}
            blur={2}
            far={4}
            color="#000000"
          />
        </Suspense>

        <OrbitControls
          enableZoom={!isHomepage}
          enablePan={false}
          minPolarAngle={Math.PI / 3}
          maxPolarAngle={Math.PI / 2}
          autoRotate={isHomepage}
          autoRotateSpeed={1}
        />
      </Canvas>
    </div>
  );
}
