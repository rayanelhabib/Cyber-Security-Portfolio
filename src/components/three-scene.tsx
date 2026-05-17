"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import { type Mesh, type Points } from "three";

function TorusKnot() {
  const ref = useRef<Mesh>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.12) * 0.08;
    ref.current.rotation.y += 0.003;
  });
  return (
    <Float speed={0.3} rotationIntensity={0.03} floatIntensity={0.2}>
      <mesh ref={ref} position={[0, 0, -5]} scale={1}>
        <torusKnotGeometry args={[0.8, 0.25, 100, 12]} />
        <MeshDistortMaterial color="#6366f1" roughness={0.1} metalness={0.9} transparent opacity={0.25} distort={0.1} speed={1.5} />
      </mesh>
    </Float>
  );
}

function Gem({ position, color, speed, scale }: { position: [number, number, number]; color: string; speed: number; scale: number }) {
  const ref = useRef<Mesh>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.x = Math.sin(clock.getElapsedTime() * speed * 0.3) * 0.2;
    ref.current.rotation.y += 0.003 * speed;
  });
  return (
    <Float speed={speed * 0.5} rotationIntensity={0.1} floatIntensity={0.3}>
      <mesh ref={ref} position={position} scale={scale}>
        <icosahedronGeometry args={[0.8, 0]} />
        <MeshDistortMaterial color={color} roughness={0.2} metalness={0.9} transparent opacity={0.3} distort={0.15} speed={1.2} />
      </mesh>
    </Float>
  );
}

function Wireframe({ position, color, speed, scale }: { position: [number, number, number]; color: string; speed: number; scale: number }) {
  const ref = useRef<Mesh>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.x = Math.sin(clock.getElapsedTime() * speed * 0.2) * 0.25;
    ref.current.rotation.z += 0.004 * speed;
  });
  return (
    <Float speed={speed * 0.3} rotationIntensity={0.05} floatIntensity={0.15}>
      <mesh ref={ref} position={position} scale={scale}>
        <octahedronGeometry args={[1, 0]} />
        <meshBasicMaterial color={color} wireframe transparent opacity={0.1} />
      </mesh>
    </Float>
  );
}

const PARTICLE_COUNT = 200;
const POS = new Float32Array(PARTICLE_COUNT * 3);
const COLS = new Float32Array(PARTICLE_COUNT * 3);
const pal = [
  [0.39, 0.4, 0.95], [0.51, 0.55, 0.97], [0.13, 0.77, 0.37], [0.2, 0.8, 0.5]
];
for (let i = 0; i < PARTICLE_COUNT; i++) {
  const t = Math.random() * Math.PI * 2, p = Math.acos(2 * Math.random() - 1), r = 6 + Math.random() * 12;
  POS[i*3] = r * Math.sin(p) * Math.cos(t);
  POS[i*3+1] = r * Math.cos(p);
  POS[i*3+2] = r * Math.sin(p) * Math.sin(t) - 5;
  const c = pal[Math.floor(Math.random() * pal.length)];
  COLS[i*3] = c[0]; COLS[i*3+1] = c[1]; COLS[i*3+2] = c[2];
}

function Particles() {
  const ref = useRef<Points>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.y = clock.getElapsedTime() * 0.015;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[POS, 3]} />
        <bufferAttribute attach="attributes-color" args={[COLS, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.03} vertexColors transparent opacity={0.4} sizeAttenuation blending={2} />
    </points>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[4, 4, 4]} intensity={0.6} color="#6366f1" />
      <pointLight position={[-4, -2, 4]} intensity={0.3} color="#22c55e" />
      <TorusKnot />
      <Gem position={[-4.5, 1, -2]} color="#6366f1" speed={0.5} scale={0.6} />
      <Gem position={[4.5, -1.5, -3]} color="#22c55e" speed={0.7} scale={0.5} />
      <Gem position={[0, 3, -4]} color="#818cf8" speed={0.4} scale={0.4} />
      <Wireframe position={[-3, -2.5, -5]} color="#6366f1" speed={0.4} scale={0.4} />
      <Wireframe position={[3, 2, -4]} color="#22c55e" speed={0.6} scale={0.35} />
      <Particles />
    </>
  );
}

export default function ThreeScene() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 9], fov: 50 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: true }}>
        <Scene />
      </Canvas>
    </div>
  );
}
