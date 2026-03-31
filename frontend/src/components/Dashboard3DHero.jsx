import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Icosahedron, MeshTransmissionMaterial, Sparkles, Float, Sphere } from '@react-three/drei';
import * as THREE from 'three';

function AICore() {
  const coreRef = useRef();
  const ringRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    
    // Complex, independent continuous rotations for the AI core elements
    if (coreRef.current) {
      coreRef.current.rotation.x = t * 0.2;
      coreRef.current.rotation.y = t * 0.3;
    }
    if (ringRef.current) {
      ringRef.current.rotation.x = t * -0.15;
      ringRef.current.rotation.z = t * 0.25;
    }
    
    // Highly responsive slight parallax based on mouse
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, state.pointer.x * 3, 0.05);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, state.pointer.y * 3, 0.05);
    state.camera.lookAt(0, 0, 0);
  });

  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1}>
      {/* Outer abstract ring mapping the AI logic field */}
      <group ref={ringRef}>
        <mesh>
          <torusGeometry args={[2.5, 0.02, 32, 100]} />
          <meshBasicMaterial color="#60a5fa" transparent opacity={0.3} wireframe />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.5, 0.02, 32, 100]} />
          <meshBasicMaterial color="#a78bfa" transparent opacity={0.3} wireframe />
        </mesh>
      </group>

      {/* Core glowing data sphere deep inside the crystal */}
      <Sphere args={[0.7, 32, 32]}>
        <meshBasicMaterial color="#ffffff" />
      </Sphere>

      {/* The main crystalline AI core bending processing light */}
      <Icosahedron ref={coreRef} args={[1.5, 0]}>
        <MeshTransmissionMaterial 
          backside
          backsideThickness={1}
          thickness={1.5}
          chromaticAberration={0.9}
          anisotropy={0.5}
          distortion={0.3}
          distortionScale={0.4}
          ior={1.2}
          color="#bfdbfe"
          roughness={0.1}
          clearcoat={1}
        />
      </Icosahedron>
      
      {/* Floating data bit processing particles */}
      <Sparkles count={200} scale={6} size={4} speed={0.4} opacity={0.6} color="#c4b5fd" />
    </Float>
  );
}

export default function Dashboard3DHero() {
  return (
    // Positioned absolutely so it lives entirely behind the AI Insights text
    <div className="w-full h-full absolute inset-0 z-0 overflow-hidden mix-blend-screen opacity-90">
      <Canvas shadows camera={{ position: [0, 0, 7], fov: 45 }}>
        
        <ambientLight intensity={0.5} color="#ffffff" />
        
        {/* Cinematic colorful rim backlighting for the glass */}
        <directionalLight position={[10, 10, 5]} intensity={2.5} color="#ffffff" />
        <spotLight position={[-5, 5, -5]} angle={0.8} penumbra={1} intensity={6} color="#3b82f6" />
        <spotLight position={[5, -5, -5]} angle={0.8} penumbra={1} intensity={6} color="#8b5cf6" />
        
        {/* Push it slightly to the right so it balances text on the left of the AI Insights card */}
        <group position={[3, 0, 0]}>
          <AICore />
        </group>
        
        <OrbitControls enableZoom={false} enablePan={false} enableRotate={false} />
      </Canvas>
    </div>
  );
}
