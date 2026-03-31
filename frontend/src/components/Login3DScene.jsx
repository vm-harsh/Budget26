import React, { useRef, useState, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, OrbitControls, ContactShadows, RoundedBox, Text3D, MeshTransmissionMaterial, Sphere, Sparkles, Stars } from '@react-three/drei';
import * as THREE from 'three';

function AmbientBackground() {
  const orb1Ref = useRef();
  const orb2Ref = useRef();
  const orb3Ref = useRef();

  useFrame(({ clock }) => {
    // Ultra-slow, soothing orbital math for massive background light sources
    const t = clock.getElapsedTime() * 0.15;
    
    if (orb1Ref.current) {
      orb1Ref.current.position.y = Math.sin(t) * 8;
      orb1Ref.current.position.x = Math.cos(t * 0.8) * 12 - 4;
    }
    if (orb2Ref.current) {
      orb2Ref.current.position.y = Math.cos(t * 1.2 + 2) * 6;
      orb2Ref.current.position.x = Math.sin(t + 2) * 14 + 4;
    }
    if (orb3Ref.current) {
      orb3Ref.current.position.y = Math.sin(t * 0.9 + 4) * 5;
      orb3Ref.current.position.x = Math.cos(t * 1.1 + 4) * 8;
    }
  });

  return (
    <group position={[0, 0, -25]}>
      {/* Massive soft glowing orbs deep in the background. Their colors will be refracted through the foreground glass text! */}
      <Sphere ref={orb1Ref} args={[8, 32, 32]} position={[-5, 0, 0]}>
        <meshBasicMaterial color="#3b82f6" transparent opacity={0.2} />
      </Sphere>
      <Sphere ref={orb2Ref} args={[10, 32, 32]} position={[6, 0, -5]}>
        <meshBasicMaterial color="#8b5cf6" transparent opacity={0.2} />
      </Sphere>
      <Sphere ref={orb3Ref} args={[6, 32, 32]} position={[0, -5, -10]}>
        <meshBasicMaterial color="#ec4899" transparent opacity={0.2} />
      </Sphere>
      
      {/* High-end cinematic ambient dust/particle field */}
      <Sparkles count={300} scale={50} size={5} speed={0.4} opacity={0.25} color="#e0e7ff" />
      
      {/* Deep-space twinkling starfield */}
      <Stars radius={40} depth={20} count={3000} factor={4} saturation={0} fade speed={2} />
    </group>
  );
}

function GlassText({ text }) {
  const meshRef = useRef();

  return (
    <Float speed={1.5} rotationIntensity={0.05} floatIntensity={0.2} position={[0, 1.5, -1]}>
      {/* Manually center the text layout to fix boundary calculation overflowing the screen */}
      <group position={[-2.8, 0, 0]}>
        <Text3D
          ref={meshRef}
          font="/fonts/helvetiker.json"
          size={1.1}
          height={0.2}
          curveSegments={24}
          bevelEnabled
          bevelThickness={0.02}
          bevelSize={0.015}
          bevelOffset={0}
          bevelSegments={8}
        >
          {text}
          <MeshTransmissionMaterial
            backside
            thickness={2}
            chromaticAberration={0.05}
            ior={1.5}
            color="#ffffff"
            roughness={0.05}
            clearcoat={1}
            envMapIntensity={2}
          />
        </Text3D>
      </group>
    </Float>
  );
}

function LiquidCard({ position, colorHex, index }) {
  const meshRef = useRef();
  const [hovered, setHovered] = useState(false);

  // Staggered animation offset for each card
  const floatOffset = useMemo(() => index * 0.8, [index]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    // Smoothly grow vertical height and position on mouse hover
    const targetScaleY = hovered ? 2.5 : 1.0;
    
    // Create an independent organic wave cycle for each un-hovered card
    const waveY = Math.sin(t * 1.5 + floatOffset) * 0.15;
    const targetPosY = hovered ? 0.6 : waveY;
    
    if (meshRef.current) {
      meshRef.current.scale.y = THREE.MathUtils.lerp(meshRef.current.scale.y, targetScaleY, 0.1);
      meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, targetPosY, 0.1);
      
      // Gives a slight inward tilt when expanded
      const targetRotX = hovered ? 0.15 : 0;
      meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, targetRotX, 0.1);
    }
  });

  return (
    <group position={[position[0], 0, position[2]]}>
      <RoundedBox 
        ref={meshRef}
        args={[1.6, 0.5, 1.2]} 
        radius={0.25} 
        smoothness={6}
        onPointerOver={(e) => { e.stopPropagation(); setHovered(true); document.body.style.cursor = 'pointer'; }}
        onPointerOut={(e) => { e.stopPropagation(); setHovered(false); document.body.style.cursor = 'default'; }}
      >
        {/* Advanced Apple-style liquid glass shader */}
        <MeshTransmissionMaterial 
          backside
          backsideThickness={1}
          thickness={1.5}
          chromaticAberration={0.6}
          anisotropy={0.3}
          distortion={0.4}
          distortionScale={0.5}
          temporalDistortion={0.3}
          ior={1.4}
          color={colorHex}
          roughness={0.1}
          clearcoat={1}
        />
      </RoundedBox>
    </group>
  );
}

function HorizontalLiquidUI() {
  // Vibrant colorful pastel backsides for the glass to refract
  const colors = ['#fecaca', '#fef08a', '#bbf7d0', '#bfdbfe', '#e9d5ff'];
  const count = colors.length;
  const spacing = 1.9;
  const offset = (count * spacing - spacing) / 2;

  return (
    <group position={[0, -1.2, 0]}>
      {colors.map((color, i) => (
        <LiquidCard key={i} index={i} position={[(i * spacing) - offset, 0, 0]} colorHex={color} />
      ))}
    </group>
  );
}

function SweepingBacklight() {
  const lightRef = useRef();
  
  useFrame(({ clock }) => {
    // Dynamic sweeping backlight that slides back and forth behind the letters
    const t = clock.getElapsedTime();
    if (lightRef.current) {
      lightRef.current.position.x = Math.sin(t * 0.8) * 8;
    }
  });

  return (
    <pointLight 
      ref={lightRef} 
      position={[0, 2, -4]} 
      intensity={15} 
      color="#bfdbfe" 
      distance={15}
    />
  );
}

function SceneLayout() {
  const groupRef = useRef();

  useFrame((state) => {
    // Elegant slow sway effect added onto a fixed isometric base rotation
    const t = state.clock.getElapsedTime();
    
    // Calculate a dynamic parallax effect based on the user's mouse pointer
    const parallaxTargetY = (Math.PI / 9) + Math.sin(t * 0.15) * 0.1 + (state.pointer.x * 0.25);
    const parallaxTargetX = -(state.pointer.y * 0.15);
    
    // Smoothly interpolate current rotation to the target rotation
    if (groupRef.current) {
       groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, parallaxTargetY, 0.05);
       groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, parallaxTargetX, 0.05);
    }
  });

  return (
    // Pushed the group significantly to the left (-2.5) and slightly back (-1) to clear the Login UI on the right
    <group ref={groupRef} position={[-2.5, -0.2, -1]}>
      <GlassText text="Budget26" />
      <HorizontalLiquidUI />
    </group>
  );
}

export default function Login3DScene() {
  return (
    <div className="w-full h-full relative bg-[#020617]" style={{ minHeight: '100%', display: 'flex' }}>
      <div className="absolute inset-0 bg-gradient-to-br from-[#0f172a] via-[#020617] to-[#000000] pointer-events-none"></div>

      <Canvas shadows camera={{ position: [0, 2, 10], fov: 42 }} style={{ background: 'transparent' }}>
        
        {/* Soft magical background filler elements */}
        <AmbientBackground />
        
        <ambientLight intensity={0.4} color="#ffffff" />
        
        {/* Dynamic bright lighting pushes the iridescence and glass material */}
        <directionalLight position={[10, 15, 10]} intensity={2.5} color="#ffffff" />
        <spotLight position={[-10, 10, -5]} angle={0.8} penumbra={1} intensity={4} color="#60a5fa" />
        
        {/* Core Backlighting Setup - creating professional rim lights on the glass edges */}
        <spotLight position={[0, -5, -10]} angle={0.8} penumbra={1} intensity={5} color="#8b5cf6" />
        <spotLight position={[5, 10, -10]} angle={0.8} penumbra={1} intensity={6} color="#ffffff" />
        
        {/* Animated Sweeping Light */}
        <SweepingBacklight />
        
        <SceneLayout />
        
        {/* Studio preset enables the super crisp white reflections Apple UI has */}
        <Environment preset="studio" />
        <ContactShadows position={[0, -3.5, 0]} opacity={0.8} scale={30} blur={3.5} far={8} color="#000000" />
        
        <OrbitControls enableZoom={false} enablePan={false} maxPolarAngle={Math.PI / 2 + 0.15} minPolarAngle={Math.PI / 3} />
      </Canvas>
    </div>
  );
}
