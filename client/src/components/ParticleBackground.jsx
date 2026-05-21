import { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, MeshDistortMaterial } from '@react-three/drei';

function Particles({ count = 400 }) {
  const mesh = useRef();
  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const palette = [
      [0.4, 1, 0.85],   // cyan
      [0.6, 0.4, 1],    // purple
      [1, 0.4, 0.7],    // pink
      [0.3, 0.6, 1],    // blue
    ];
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 30;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 30;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 20;
      const c = palette[Math.floor(Math.random() * palette.length)];
      col[i * 3] = c[0];
      col[i * 3 + 1] = c[1];
      col[i * 3 + 2] = c[2];
    }
    return { positions: pos, colors: col };
  }, [count]);

  useFrame((state) => {
    mesh.current.rotation.x = state.clock.elapsedTime * 0.01;
    mesh.current.rotation.y = state.clock.elapsedTime * 0.015;
  });

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={count} array={colors} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.04} vertexColors transparent opacity={0.7} sizeAttenuation />
    </points>
  );
}

function FloatingIcosahedron() {
  const meshRef = useRef();

  useFrame((state) => {
    meshRef.current.rotation.x = state.clock.elapsedTime * 0.12;
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.18;
    meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.4) * 0.6;
  });

  return (
    <mesh ref={meshRef} position={[4, 0, -4]}>
      <icosahedronGeometry args={[1.4, 1]} />
      <meshBasicMaterial color="#a855f7" wireframe transparent opacity={0.1} />
    </mesh>
  );
}

function FloatingTorus() {
  const meshRef = useRef();

  useFrame((state) => {
    meshRef.current.rotation.x = state.clock.elapsedTime * 0.08;
    meshRef.current.rotation.z = state.clock.elapsedTime * 0.12;
    meshRef.current.position.y = Math.cos(state.clock.elapsedTime * 0.3) * 0.5;
  });

  return (
    <mesh ref={meshRef} position={[-4, 1.5, -5]}>
      <torusGeometry args={[1, 0.3, 16, 40]} />
      <meshBasicMaterial color="#06b6d4" wireframe transparent opacity={0.08} />
    </mesh>
  );
}

function FloatingOctahedron() {
  const meshRef = useRef();

  useFrame((state) => {
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.2;
    meshRef.current.rotation.z = state.clock.elapsedTime * 0.1;
    meshRef.current.position.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.3;
    meshRef.current.position.y = Math.cos(state.clock.elapsedTime * 0.35) * 0.4;
  });

  return (
    <mesh ref={meshRef} position={[-2, -2, -3]}>
      <octahedronGeometry args={[0.8]} />
      <meshBasicMaterial color="#ec4899" wireframe transparent opacity={0.1} />
    </mesh>
  );
}

function GlowingSphere() {
  const meshRef = useRef();

  useFrame((state) => {
    meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.8;
    meshRef.current.position.x = Math.cos(state.clock.elapsedTime * 0.3) * 0.5;
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={meshRef} position={[2, 2, -6]}>
        <sphereGeometry args={[0.6, 32, 32]} />
        <MeshDistortMaterial color="#7c3aed" transparent opacity={0.08} distort={0.4} speed={2} />
      </mesh>
    </Float>
  );
}

function MouseTracker() {
  const mouse = useRef({ x: 0, y: 0 });
  const { camera } = useThree();

  useEffect(() => {
    const onMouseMove = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.current.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMouseMove);
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, []);

  useFrame(() => {
    camera.position.x += (mouse.current.x * 0.5 - camera.position.x) * 0.02;
    camera.position.y += (mouse.current.y * 0.3 - camera.position.y) * 0.02;
    camera.lookAt(0, 0, 0);
  });

  return null;
}

export default function ParticleBackground() {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas camera={{ position: [0, 0, 7], fov: 70 }}>
        <ambientLight intensity={0.1} />
        <MouseTracker />
        <Particles />
        <FloatingIcosahedron />
        <FloatingTorus />
        <FloatingOctahedron />
        <GlowingSphere />
      </Canvas>
      {/* Gradient overlays for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0f1a] via-transparent to-[#0a0f1a] pointer-events-none opacity-40" />
      <div className="absolute inset-0 bg-gradient-to-r from-purple-900/5 via-transparent to-cyan-900/5 pointer-events-none" />
    </div>
  );
}
