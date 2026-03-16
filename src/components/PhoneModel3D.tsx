import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, ContactShadows, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

function PhoneGeometry() {
  const meshRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.15;
    }
  });

  return (
    <group ref={meshRef}>
      <Float speed={2.5} rotationIntensity={0.6} floatIntensity={1.5}>
        {/* Phone Body */}
        <RoundedBox args={[2.5, 5, 0.4]} radius={0.15} smoothness={4} position={[0, 0, 0]} castShadow>
          <meshPhysicalMaterial 
            color="#0f0f13" 
            metalness={0.9} 
            roughness={0.1}
            clearcoat={1}
            clearcoatRoughness={0.1}
          />
        </RoundedBox>
        
        {/* Screen Base */}
        <mesh position={[0, 0, 0.201]}>
          <planeGeometry args={[2.3, 4.8]} />
          <meshBasicMaterial color="#050508" />
        </mesh>

        {/* Holographic Glowing Overlay */}
        <mesh position={[0, 0, 0.21]}>
          <planeGeometry args={[2.3, 4.8]} />
          <meshBasicMaterial 
            color="#00f2fe" 
            transparent 
            opacity={0.2} 
            blending={THREE.AdditiveBlending}
            wireframe
          />
        </mesh>

        {/* Floating UI Elements inside Screen */}
        <mesh position={[0, 0.5, 0.22]}>
          <planeGeometry args={[1.5, 1.5]} />
          <meshBasicMaterial color="#b026ff" transparent opacity={0.3} blending={THREE.AdditiveBlending} wireframe />
        </mesh>
      </Float>
      
      <ContactShadows position={[0, -3.5, 0]} opacity={0.5} scale={15} blur={2.5} far={4} color="#00f2fe" />
    </group>
  );
}

export function PhoneModel3D() {
  return (
    <div className="w-full h-full min-h-[400px]">
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.2} penumbra={1} intensity={1.5} castShadow color="#00f2fe" />
        <pointLight position={[-10, -10, -10]} intensity={0.8} color="#b026ff" />
        <PhoneGeometry />
        <Environment preset="city" />
      </Canvas>
    </div>
  );
}
