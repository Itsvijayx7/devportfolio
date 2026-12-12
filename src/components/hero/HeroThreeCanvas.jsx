import { Component, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function createSeededPrng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function canUseWebGL() {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

function LuxurySculpture({ isMobile, reducedMotion }) {
  const groupRef = useRef(null);
  const coreRef = useRef(null);
  const outerRingRef = useRef(null);
  const innerRingRef = useRef(null);
  const particlesRef = useRef(null);

  const particleCount = isMobile ? 48 : 110;
  const particlePositions = useMemo(() => {
    const rand = createSeededPrng(20261213);
    const arr = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i += 1) {
      const radius = 2.0 + rand() * 2.4;
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      arr[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = radius * Math.cos(phi);
    }
    return arr;
  }, [particleCount]);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const step = Math.min(delta, 0.05);

    if (coreRef.current) {
      coreRef.current.rotation.y += step * 0.28;
      coreRef.current.rotation.x += step * 0.12;
    }
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += step * 0.18;
      outerRingRef.current.rotation.x += step * 0.08;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.z -= step * 0.24;
      innerRingRef.current.rotation.y += step * 0.14;
    }
    if (particlesRef.current) {
      particlesRef.current.rotation.y += step * 0.05;
    }
    if (groupRef.current) {
      const targetX = state.pointer.y * 0.18;
      const targetY = state.pointer.x * 0.24;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, 0.05);
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetY, 0.05);
    }
  });

  return (
    <group ref={groupRef}>
      {/* Faceted champagne-gold geometric core */}
      <group ref={coreRef} scale={isMobile ? 0.84 : 1}>
        <mesh>
          <icosahedronGeometry args={[0.92, 0]} />
          <meshStandardMaterial
            color="#C5A46D"
            metalness={0.86}
            roughness={0.26}
          />
        </mesh>
        <mesh scale={1.18}>
          <icosahedronGeometry args={[0.92, 0]} />
          <meshBasicMaterial
            color="#E5D1A7"
            wireframe
            transparent
            opacity={0.22}
          />
        </mesh>
      </group>

      {/* Outer rotating champagne ring */}
      <mesh ref={outerRingRef} rotation={[Math.PI / 3.2, 0.35, 0]}>
        <torusGeometry args={[1.72, 0.012, 16, isMobile ? 64 : 110]} />
        <meshStandardMaterial
          color="#C5A46D"
          metalness={0.92}
          roughness={0.18}
          transparent
          opacity={0.78}
        />
      </mesh>

      {/* Inner counter-rotating bronze-gold ring */}
      <mesh ref={innerRingRef} rotation={[-Math.PI / 2.6, -0.45, 0]}>
        <torusGeometry args={[1.38, 0.009, 16, isMobile ? 56 : 96]} />
        <meshStandardMaterial
          color="#9A7D4E"
          metalness={0.9}
          roughness={0.24}
          transparent
          opacity={0.62}
        />
      </mesh>

      {/* Subtle gold dust particles */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#DFCFAF"
          size={isMobile ? 0.022 : 0.026}
          transparent
          opacity={0.55}
          sizeAttenuation
        />
      </points>
    </group>
  );
}

function WebGLFallbackRings() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
    >
      <div className="relative h-72 w-72 sm:h-96 sm:w-96 rounded-full border border-[#C5A46D]/20 animate-[spin_28s_linear_infinite]">
        <div className="absolute inset-6 rounded-full border border-dashed border-[#C5A46D]/25" />
        <div className="absolute inset-14 rounded-full border border-[#C5A46D]/15" />
      </div>
    </div>
  );
}

class ThreeErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export default function HeroThreeCanvas() {
  const [webglSupported, setWebglSupported] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setWebglSupported(canUseWebGL());
    const updateSize = () => setIsMobile(window.innerWidth < 768);
    updateSize();
    window.addEventListener('resize', updateSize, { passive: true });

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onMqChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener('change', onMqChange);

    return () => {
      window.removeEventListener('resize', updateSize);
      mq.removeEventListener('change', onMqChange);
    };
  }, []);

  if (!webglSupported) {
    return <WebGLFallbackRings />;
  }

  return (
    <ThreeErrorBoundary fallback={<WebGLFallbackRings />}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-80">
        <Canvas
          dpr={isMobile ? [1, 1.25] : [1, 1.75]}
          camera={{ position: [0, 0, 5.1], fov: 42 }}
          gl={{ alpha: true, antialias: !isMobile, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.45} color="#F5F0E8" />
          <directionalLight position={[4, 4, 4]} intensity={1.85} color="#DFCFAF" />
          <pointLight position={[-4, -3, 2]} intensity={1.1} color="#C5A46D" />
          <LuxurySculpture isMobile={isMobile} reducedMotion={reducedMotion} />
        </Canvas>
      </div>
    </ThreeErrorBoundary>
  );
}
