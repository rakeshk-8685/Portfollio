import { useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function MouseSpotlight() {
  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);

  const springX = useSpring(mouseX, { stiffness: 120, damping: 25 });
  const springY = useSpring(mouseY, { stiffness: 120, damping: 25 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX + window.scrollX);
      mouseY.set(e.clientY + window.scrollY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <motion.div
      style={{
        left: springX,
        top: springY,
        background: 'radial-gradient(circle, rgba(52, 211, 153, 0.12) 0%, transparent 65%)',
      }}
      className="absolute pointer-events-none w-[600px] h-[600px] rounded-full -translate-x-1/2 -translate-y-1/2 z-0 opacity-70 hidden md:block"
    />
  );
}
