import { useEffect, useRef, useState } from 'react';
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

export default function Tilt3DCard({
  children,
  className = '',
  maxTilt = 7,
  scaleOnHover = 1.01,
  glare = true,
}) {
  const cardRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [canTilt, setCanTilt] = useState(false);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rawGlareX = useMotionValue(50);
  const rawGlareY = useMotionValue(50);
  const rawGlareOpacity = useMotionValue(0);

  const rotateX = useSpring(rawRotateX, { stiffness: 220, damping: 24, mass: 0.6 });
  const rotateY = useSpring(rawRotateY, { stiffness: 220, damping: 24, mass: 0.6 });
  const glareOpacity = useSpring(rawGlareOpacity, { stiffness: 200, damping: 28 });

  useEffect(() => {
    if (typeof window === 'undefined' || prefersReducedMotion) {
      setCanTilt(false);
      return;
    }
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    setCanTilt(finePointer);
  }, [prefersReducedMotion]);

  const glareBackground = useMotionTemplate`radial-gradient(420px circle at ${rawGlareX}% ${rawGlareY}%, rgba(197, 164, 109, 0.14), transparent 65%)`;

  const handleMouseMove = (e) => {
    if (!canTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width;
    const yPct = (e.clientY - rect.top) / rect.height;

    rawRotateX.set((0.5 - yPct) * 2 * maxTilt);
    rawRotateY.set((xPct - 0.5) * 2 * maxTilt);
    rawGlareX.set(xPct * 100);
    rawGlareY.set(yPct * 100);
    rawGlareOpacity.set(1);
  };

  const handleMouseLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
    rawGlareOpacity.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={canTilt ? { scale: scaleOnHover } : undefined}
      style={
        canTilt
          ? {
              transformPerspective: 1100,
              rotateX,
              rotateY,
              transformStyle: 'preserve-3d',
            }
          : undefined
      }
      className={`relative will-change-transform ${className}`}
    >
      {children}
      {glare && canTilt && (
        <motion.div
          aria-hidden="true"
          style={{
            background: glareBackground,
            opacity: glareOpacity,
          }}
          className="pointer-events-none absolute inset-0 rounded-[inherit] z-20"
        />
      )}
    </motion.div>
  );
}
