import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';

export function CursorSpotlight() {
  const [pos, setPos] = useState({ x: -500, y: -500 });
  const [enabled, setEnabled] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);
    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <>
      {/* Top Scroll Progress Beam */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-cyan-400 via-[#d4af37] to-amber-400 z-[70] pointer-events-none"
        aria-hidden="true"
      />

      {/* Ambient Studio Cursor Aura */}
      {enabled && (
        <div
          className="fixed inset-0 pointer-events-none z-[1] transition-opacity duration-300"
          aria-hidden="true"
          style={{
            background: `radial-gradient(520px circle at ${pos.x}px ${pos.y}px, rgba(34, 211, 238, 0.055), rgba(212, 175, 55, 0.025) 40%, transparent 72%)`,
          }}
        />
      )}
    </>
  );
}

