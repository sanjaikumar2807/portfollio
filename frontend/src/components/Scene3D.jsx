import React, { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Stars, Float } from "@react-three/drei";

function AnimatedShape({ position, color, speed, scale, geometry }) {
  const meshRef = useRef();
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.x = t * speed * 0.2;
      meshRef.current.rotation.y = t * speed * 0.35;
    }
  });
  return (
    <Float speed={speed} rotationIntensity={0.3} floatIntensity={0.8}>
      <mesh ref={meshRef} position={position} scale={scale}>
        {geometry === "octa" ? <octahedronGeometry args={[1, 0]} /> : <icosahedronGeometry args={[1, 0]} />}
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.6}
          roughness={0.2}
          metalness={0.8}
          transparent
          opacity={0.7}
        />
      </mesh>
    </Float>
  );
}

function WebParticles() {
  const points = useRef();
  // Reduced from 120 → 60 particles: same visual effect, half the GPU geometry cost
  const count = 60;

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3]     = (Math.random() - 0.5) * 22;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 22;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 12;
    }
    return pos;
  }, []);

  useFrame((state) => {
    if (points.current) {
      // Slower rotation reduces per-frame work
      points.current.rotation.y = state.clock.getElapsedTime() * 0.008;
    }
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial color="#00f3ff" size={0.05} transparent opacity={0.35} sizeAttenuation />
    </points>
  );
}

const Scene3D = () => {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    // Only mount heavy background 3D Canvas on desktop screens to preserve 60fps on mobile
    const checkScreen = () => {
      setIsDesktop(window.innerWidth >= 768 && !window.matchMedia("(pointer: coarse)").matches);
    };
    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  if (!isDesktop) return null;

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none" }}>
      <Canvas
        camera={{ position: [0, 0, 9], fov: 60 }}
        dpr={[1, 1.2]}  /* Reduced ceiling 1.5→1.2: fewer pixels to render on HiDPI */
        gl={{ powerPreference: "high-performance", antialias: false }}
      >
        <ambientLight intensity={0.25} />
        <pointLight position={[10, 10, 8]} intensity={0.8} color="#00f3ff" />
        <pointLight position={[-10, -8, -8]} intensity={0.7} color="#bc13fe" />
        {/* Stars reduced 600→300: visual difference minimal, GPU savings significant */}
        <Stars radius={80} depth={50} count={300} factor={2.5} saturation={0} fade speed={0.2} />
        <WebParticles />
        <AnimatedShape position={[-3.5, 2.2, -2]} color="#00f3ff" speed={0.6} scale={0.85} geometry="octa" />
        <AnimatedShape position={[3.8, -1.8, -3]} color="#bc13fe" speed={0.75} scale={0.65} geometry="icosa" />
        <AnimatedShape position={[-1, -3.2, -1]} color="#f59e0b" speed={0.5} scale={0.4} geometry="octa" />
      </Canvas>
    </div>
  );
};

export default Scene3D;

