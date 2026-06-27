import { motion } from 'framer-motion';

interface ThemeProps {
  theme: 'dark' | 'light';
}

function FloatingParticles({ theme }: ThemeProps) {
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    size: Math.random() * 3 + 1.5,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    duration: Math.random() * 25 + 25, // Slow drifting
    delay: Math.random() * -30,
  }));

  const isLight = theme === 'light';

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-[1]">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          animate={{
            y: [0, -120, 0],
            x: [0, Math.random() * 50 - 25, 0],
            opacity: isLight ? [0.03, 0.18, 0.03] : [0.1, 0.4, 0.1],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeInOut"
          }}
          style={{
            position: 'absolute',
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            borderRadius: '50%',
            backgroundColor: isLight ? '#10B981' : '#34D399',
            filter: 'blur(0.8px)',
          }}
        />
      ))}
    </div>
  );
}

export default function PortfolioBackground({ theme }: ThemeProps) {
  const isLight = theme === 'light';

  return (
    <div 
      className={`absolute inset-0 -z-20 overflow-hidden pointer-events-none select-none w-full min-h-full transition-colors duration-500 ${
        isLight ? 'bg-[#F8FAFC]' : 'bg-[#030712]'
      }`}
    >
      {/* Aurora Blob 1 (Top Left) */}
      <motion.div
        animate={{
          x: [-30, 50, -30],
          y: [-50, 30, -50],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        style={{
          background: isLight 
            ? 'radial-gradient(circle, rgba(16, 185, 129, 0.03) 0%, transparent 70%)' 
            : 'radial-gradient(circle, rgba(52, 211, 153, 0.1) 0%, transparent 70%)'
        }}
        className="absolute -top-[10%] -left-[10%] w-[60vw] h-[60vw] max-w-[700px] rounded-full transition-colors duration-500"
      />

      {/* Aurora Blob 2 (Center Right) */}
      <motion.div
        animate={{
          x: [30, -50, 30],
          y: [50, -30, 50],
          scale: [1, 1.25, 1],
        }}
        transition={{
          duration: 35,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        style={{
          background: isLight 
            ? 'radial-gradient(circle, rgba(16, 185, 129, 0.03) 0%, transparent 70%)' 
            : 'radial-gradient(circle, rgba(6, 78, 59, 0.22) 0%, transparent 70%)'
        }}
        className="absolute top-[25%] -right-[15%] w-[55vw] h-[55vw] max-w-[650px] rounded-full transition-colors duration-500"
      />

      {/* Aurora Blob 3 (Bottom Left) */}
      <motion.div
        animate={{
          x: [-40, 40, -40],
          y: [30, -40, 30],
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 32,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        style={{
          background: isLight 
            ? 'radial-gradient(circle, rgba(16, 185, 129, 0.02) 0%, transparent 70%)' 
            : 'radial-gradient(circle, rgba(52, 211, 153, 0.08) 0%, transparent 70%)'
        }}
        className="absolute bottom-[15%] -left-[15%] w-[50vw] h-[50vw] max-w-[600px] rounded-full transition-colors duration-500"
      />

      {/* Aurora Blob 4 (Bottom Right) */}
      <motion.div
        animate={{
          x: [50, -30, 50],
          y: [-30, 50, -30],
          scale: [1.2, 0.95, 1.2],
        }}
        transition={{
          duration: 38,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        style={{
          background: isLight 
            ? 'radial-gradient(circle, rgba(16, 185, 129, 0.02) 0%, transparent 70%)' 
            : 'radial-gradient(circle, rgba(6, 78, 59, 0.12) 0%, transparent 70%)'
        }}
        className="absolute bottom-[-15%] right-[5%] w-[60vw] h-[60vw] max-w-[700px] rounded-full transition-colors duration-500"
      />

      {/* Diagonal light beam from top-right */}
      <div 
        className={`absolute top-0 right-0 w-[70%] h-[80%] pointer-events-none z-[1] transition-opacity duration-500 ${
          isLight ? 'opacity-[0.06]' : 'opacity-25'
        }`}
        style={{
          background: "linear-gradient(135deg, rgba(52,211,153,0.15) 0%, rgba(52,211,153,0) 65%)",
          maskImage: "radial-gradient(ellipse at top right, black, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse at top right, black, transparent 75%)"
        }}
      />

      {/* Soft ambient corner radial gradients */}
      <div 
        style={{
          background: isLight 
            ? 'radial-gradient(circle at top left, rgba(16, 185, 129, 0.015) 0%, transparent 70%)' 
            : 'radial-gradient(circle at top left, rgba(52, 211, 153, 0.04) 0%, transparent 70%)'
        }}
        className="absolute top-0 left-0 w-[400px] h-[400px] rounded-full transition-colors duration-500" 
      />
      <div 
        style={{
          background: isLight 
            ? 'radial-gradient(circle at bottom right, rgba(16, 185, 129, 0.015) 0%, transparent 70%)' 
            : 'radial-gradient(circle at bottom right, rgba(52, 211, 153, 0.04) 0%, transparent 70%)'
        }}
        className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full transition-colors duration-500" 
      />

      {/* Floating particles */}
      <FloatingParticles theme={theme} />
    </div>
  );
}
