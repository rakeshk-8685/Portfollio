import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Award } from 'lucide-react';

interface MetricRingProps {
  score: number;
  label: string;
  sublabel: string;
  color: string;
}

// Subcomponent: High-End Radial Dial
function RadialMetric({ score, label, sublabel, color }: MetricRingProps) {
  const [currentScore, setCurrentScore] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrentScore(score);
    }, 400);
    return () => clearTimeout(timer);
  }, [score]);

  // SVG parameters
  const size = 52;
  const radius = 21;
  const strokeWidth = 3.5;
  const circ = 2 * Math.PI * radius;
  const offset = circ - (circ * currentScore) / 100;

  return (
    <div className="flex items-center gap-3">
      <div className="relative" style={{ width: size, height: size }}>
        <svg className="w-full h-full transform -rotate-90">
          <circle 
            cx={size / 2} 
            cy={size / 2} 
            r={radius} 
            stroke="rgba(16, 185, 129, 0.05)" 
            strokeWidth={strokeWidth} 
            fill="transparent" 
          />
          <circle 
            cx={size / 2} 
            cy={size / 2} 
            r={radius} 
            stroke={color} 
            strokeWidth={strokeWidth} 
            fill="transparent" 
            strokeDasharray={circ} 
            strokeDashoffset={offset} 
            strokeLinecap="round"
            className="transition-all duration-1000 ease-out"
            style={{ filter: `drop-shadow(0 0 4px ${color}40)` }}
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center text-[10px] font-mono font-bold text-emerald-950">
          {currentScore}%
        </span>
      </div>
      <div className="text-left">
        <span className="block text-[11px] font-extrabold text-emerald-950 tracking-wide leading-tight">{label}</span>
        <span className="block text-[9px] font-mono text-emerald-600/70 uppercase tracking-widest">{sublabel}</span>
      </div>
    </div>
  );
}

export default function JobMatcherShowcase() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Interactive mouse offset for parallax
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / 25;
    const y = (e.clientY - rect.top - rect.height / 2) / 25;
    setMouseOffset({ x, y });
  };

  const handleMouseLeave = () => {
    setMouseOffset({ x: 0, y: 0 });
  };

  // 3D Spherical & Orbital Ring math loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    const points: { x: number; y: number; z: number; baseSize: number }[] = [];
    const isMobile = typeof window !== 'undefined' ? window.innerWidth < 768 : false;
    const numPoints = isMobile ? 35 : 70;
    const sphereRadius = 80;
    const fov = 240;

    // Generate points on sphere
    const phi = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < numPoints; i++) {
      const y = 1 - (i / (numPoints - 1)) * 2;
      const rad = Math.sqrt(1 - y * y);
      const theta = phi * i;
      points.push({
        x: Math.cos(theta) * rad * sphereRadius,
        y: y * sphereRadius,
        z: Math.sin(theta) * rad * sphereRadius,
        baseSize: Math.random() * 1.5 + 1.2,
      });
    }

    let angleX = 0.003;
    let angleY = 0.005;

    // Orbital ring structure
    const ringRadius = 115;
    const numRingPoints = isMobile ? 20 : 40;
    const ringPoints: { x: number; y: number; z: number }[] = [];
    for (let i = 0; i < numRingPoints; i++) {
      const angle = (i / numRingPoints) * Math.PI * 2;
      ringPoints.push({
        x: Math.cos(angle) * ringRadius,
        y: 0,
        z: Math.sin(angle) * ringRadius,
      });
    }

    const resizeCanvas = () => {
      canvas.width = 440;
      canvas.height = 440;
    };
    resizeCanvas();

    const animate = () => {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const cx = canvas.width / 2;
      const cy = canvas.height / 2;

      // Add gentle rotation
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);
      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);

      // Rotate primary sphere points
      points.forEach(p => {
        // Rotate Y
        let x1 = p.x * cosY - p.z * sinY;
        let z1 = p.x * sinY + p.z * cosY;
        // Rotate X
        let y2 = p.y * cosX - z1 * sinX;
        let z2 = p.y * sinX + z1 * cosX;
        p.x = x1;
        p.y = y2;
        p.z = z2;
      });

      // Glass sphere container glow (background depth)
      const gradBg = ctx.createRadialGradient(cx, cy, 20, cx, cy, ringRadius + 20);
      gradBg.addColorStop(0, 'rgba(34, 211, 238, 0.03)'); // Cyan soft core
      gradBg.addColorStop(0.5, 'rgba(52, 211, 153, 0.015)'); // Mint glow
      gradBg.addColorStop(1, 'transparent');
      ctx.fillStyle = gradBg;
      ctx.beginPath();
      ctx.arc(cx, cy, ringRadius + 20, 0, Math.PI * 2);
      ctx.fill();

      // Sort points & rings for correct depth drawing (back to front)
      // We will project the ring points and sphere points, then draw them relative to Z
      const projectedSphere = points.map(p => {
        const scale = fov / (fov + p.z);
        return {
          px: cx + p.x * scale,
          py: cy + p.y * scale,
          pz: p.z,
          radius: p.baseSize * scale,
          scale,
        };
      });

      // Orbital ring rotation around X tilt and Y spin
      const ringTilt = 0.55; // Tilt of the orbit
      const ringCosT = Math.cos(ringTilt);
      const ringSinT = Math.sin(ringTilt);
      const orbitSpin = Date.now() * 0.0006;
      const cosSpin = Math.cos(orbitSpin);
      const sinSpin = Math.sin(orbitSpin);

      const projectedRing = ringPoints.map(p => {
        // Spin Y
        let x1 = p.x * cosSpin - p.z * sinSpin;
        let z1 = p.x * sinSpin + p.z * cosSpin;
        // Tilt X
        let y2 = p.y * ringCosT - z1 * ringSinT;
        let z2 = p.y * ringSinT + z1 * ringCosT;

        const scale = fov / (fov + z2);
        return {
          px: cx + x1 * scale,
          py: cy + y2 * scale,
          pz: z2,
        };
      });

      // 1. Draw back half of the orbital ring (z > 0)
      ctx.lineWidth = 1.2;
      for (let i = 0; i < projectedRing.length; i++) {
        const p1 = projectedRing[i];
        const p2 = projectedRing[(i + 1) % projectedRing.length];

        if (p1.pz > 0 && p2.pz > 0) {
          ctx.beginPath();
          ctx.moveTo(p1.px, p1.py);
          ctx.lineTo(p2.px, p2.py);
          ctx.strokeStyle = `rgba(34, 211, 238, 0.08)`;
          ctx.stroke();
        }
      }

      // 2. Draw back sphere connections
      ctx.lineWidth = 0.5;
      const connDistance = 45;
      for (let i = 0; i < projectedSphere.length; i++) {
        const p1 = projectedSphere[i];
        if (p1.pz > 0) {
          for (let j = i + 1; j < projectedSphere.length; j++) {
            const p2 = projectedSphere[j];
            if (p2.pz > 0) {
              const dx = p1.px - p2.px;
              const dy = p1.py - p2.py;
              const dist = Math.sqrt(dx * dx + dy * dy);
              if (dist < connDistance) {
                ctx.beginPath();
                ctx.moveTo(p1.px, p1.py);
                ctx.lineTo(p2.px, p2.py);
                ctx.strokeStyle = `rgba(16, 185, 129, ${(1 - dist / connDistance) * 0.06})`;
                ctx.stroke();
              }
            }
          }
        }
      }

      // 3. Draw back sphere points
      projectedSphere.forEach(p => {
        if (p.pz > 0) {
          ctx.beginPath();
          ctx.arc(p.px, p.py, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(52, 211, 153, 0.3)';
          ctx.fill();
        }
      });

      // 4. Draw outer glass sphere reflection rings (between back & front layers)
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, sphereRadius + 12, 0, Math.PI * 2);
      ctx.stroke();

      // Outer glass sphere highlight gradient rim
      const rimGrad = ctx.createLinearGradient(cx - sphereRadius, cy - sphereRadius, cx + sphereRadius, cy + sphereRadius);
      rimGrad.addColorStop(0, 'rgba(34, 211, 238, 0.25)'); // Cyan rim reflection
      rimGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.01)');
      rimGrad.addColorStop(1, 'rgba(52, 211, 153, 0.25)'); // Mint rim reflection
      ctx.strokeStyle = rimGrad;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(cx, cy, sphereRadius + 15, 0, Math.PI * 2);
      ctx.stroke();

      // 5. Draw front sphere connections
      ctx.lineWidth = 0.6;
      for (let i = 0; i < projectedSphere.length; i++) {
        const p1 = projectedSphere[i];
        if (p1.pz <= 0) {
          for (let j = i + 1; j < projectedSphere.length; j++) {
            const p2 = projectedSphere[j];
            const dx = p1.px - p2.px;
            const dy = p1.py - p2.py;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < connDistance) {
              ctx.beginPath();
              ctx.moveTo(p1.px, p1.py);
              ctx.lineTo(p2.px, p2.py);
              // Mint to Cyan gradient line based on position
              ctx.strokeStyle = `rgba(34, 211, 238, ${(1 - dist / connDistance) * 0.16})`;
              ctx.stroke();
            }
          }
        }
      }

      // 6. Draw front sphere points
      projectedSphere.forEach(p => {
        if (p.pz <= 0) {
          ctx.beginPath();
          ctx.arc(p.px, p.py, p.radius * 1.1, 0, Math.PI * 2);
          
          // Outer glow for front-facing particles
          ctx.shadowBlur = 6;
          ctx.shadowColor = '#22d3ee';
          ctx.fillStyle = '#ffffff';
          ctx.fill();
          
          ctx.beginPath();
          ctx.arc(p.px, p.py, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = '#22d3ee';
          ctx.fill();
          ctx.shadowBlur = 0; // reset
        }
      });

      // 7. Draw front half of the orbital ring (z <= 0)
      ctx.lineWidth = 1.8;
      for (let i = 0; i < projectedRing.length; i++) {
        const p1 = projectedRing[i];
        const p2 = projectedRing[(i + 1) % projectedRing.length];

        if (p1.pz <= 0 || p2.pz <= 0) {
          ctx.beginPath();
          ctx.moveTo(p1.px, p1.py);
          ctx.lineTo(p2.px, p2.py);
          
          // Draw with cyan-to-mint glow gradient
          const grad = ctx.createLinearGradient(p1.px, p1.py, p2.px, p2.py);
          grad.addColorStop(0, '#22d3ee');
          grad.addColorStop(1, '#34d399');
          ctx.strokeStyle = grad;
          ctx.stroke();
        }
      }

      // 8. Draw orbiting outer data particle
      const dataOrbTime = Date.now() * 0.0012;
      const dxo = Math.cos(dataOrbTime) * ringRadius;
      const dyo = Math.sin(dataOrbTime) * ringRadius * ringCosT;
      const dzo = Math.sin(dataOrbTime) * ringRadius * ringSinT;

      const scale = fov / (fov + dzo);
      const ox = cx + dxo * scale;
      const oy = cy + dyo * scale;

      ctx.beginPath();
      ctx.arc(ox, oy, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.shadowColor = '#34d399';
      ctx.shadowBlur = 12;
      ctx.fill();
      ctx.shadowBlur = 0;

      // Small secondary orbit point
      const dataOrbTime2 = Date.now() * -0.0008 + Math.PI;
      const dxo2 = Math.cos(dataOrbTime2) * (ringRadius - 20);
      const dyo2 = Math.sin(dataOrbTime2) * (ringRadius - 20) * Math.cos(-0.4);
      const dzo2 = Math.sin(dataOrbTime2) * (ringRadius - 20) * Math.sin(-0.4);

      const scale2 = fov / (fov + dzo2);
      const ox2 = cx + dxo2 * scale2;
      const oy2 = cy + dyo2 * scale2;

      ctx.beginPath();
      ctx.arc(ox2, oy2, 3, 0, Math.PI * 2);
      ctx.fillStyle = '#22d3ee';
      ctx.shadowColor = '#22d3ee';
      ctx.shadowBlur = 8;
      ctx.fill();
      ctx.shadowBlur = 0;

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <div 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="w-[290px] xs:w-[350px] sm:w-[460px] md:w-[540px] aspect-square relative flex items-center justify-center p-4 transition-transform duration-300 ease-out select-none cursor-pointer"
      style={{
        transform: `perspective(1000px) rotateY(${mouseOffset.x}deg) rotateX(${-mouseOffset.y}deg)`
      }}
    >
      {/* Scaled content wrapper */}
      <div className="relative w-full h-full flex items-center justify-center scale-[0.56] xs:scale-[0.68] sm:scale-[0.82] md:scale-100 transition-all duration-300 origin-center shrink-0">
        
        {/* Background Glow Layer (Volumetric Mint & Cyan Core Glow) */}
        <div className="absolute inset-12 rounded-full bg-gradient-to-br from-cyan-400/10 via-emerald-400/5 to-transparent blur-[70px] pointer-events-none -z-10" />

        {/* 3D Holographic AI Core Orb Canvas */}
        <div className="relative w-[400px] h-[400px] flex items-center justify-center z-10 transition-all duration-700">
          <canvas ref={canvasRef} className="w-full h-full scale-[1.05]" />
          
          {/* Soft center light source */}
          <div className="absolute w-[80px] h-[80px] rounded-full bg-gradient-to-tr from-cyan-400/20 to-emerald-400/20 blur-[15px] pointer-events-none mix-blend-screen" />
        </div>

        {/* LAYERED GLASS METRIC CARDS */}

        {/* Card 1: Top-Left (AI Core Affinity) */}
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-4 left-[-10px] md:left-[-30px] p-4 rounded-2xl bg-white/70 border border-emerald-500/10 backdrop-blur-xl shadow-lg shadow-emerald-950/[0.03] z-20 flex flex-col gap-2 min-w-[190px] border-white/60 hover:-translate-y-1 hover:border-emerald-300/30 transition-all duration-300"
        >
          <RadialMetric 
            score={96} 
            label="React.js" 
            sublabel="Frontend Core" 
            color="#06B6D4" 
          />
        </motion.div>

        {/* Card 2: Top-Right (Node.js Architecture) */}
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          className="absolute top-16 right-[-10px] md:right-[-20px] p-4 rounded-2xl bg-white/70 border border-emerald-500/10 backdrop-blur-xl shadow-lg shadow-emerald-950/[0.03] z-20 flex flex-col gap-2 min-w-[210px] border-white/60 hover:-translate-y-1 hover:border-emerald-300/30 transition-all duration-300"
        >
          <RadialMetric 
            score={94} 
            label="Node.js" 
            sublabel="Backend & Services" 
            color="#10B981" 
          />
        </motion.div>

        {/* Card 3: Bottom-Left (MongoDB & AI Engineering) */}
        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
          className="absolute bottom-12 left-[-15px] md:left-[-25px] p-5 rounded-2xl bg-white/70 border border-emerald-500/10 backdrop-blur-xl shadow-lg shadow-emerald-950/[0.03] z-20 flex flex-col gap-4 border-white/60 hover:-translate-y-1 hover:border-emerald-300/30 transition-all duration-300 min-w-[210px]"
        >
          <div className="flex flex-col gap-3.5">
            <RadialMetric 
              score={92} 
              label="MongoDB" 
              sublabel="Database Schema" 
              color="#0f766e" 
            />
            <div className="h-px bg-emerald-950/5 w-full" />
            <RadialMetric 
              score={90} 
              label="AI Engineering" 
              sublabel="Model Pipelines" 
              color="#10B981" 
            />
          </div>
        </motion.div>

        {/* Premium Floating Verification Badge (Bottom-Right) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8 }}
          className="absolute bottom-6 right-[-10px] md:right-[-30px] p-4.5 rounded-2xl bg-emerald-950 text-white border border-emerald-500/20 backdrop-blur-xl shadow-2xl flex items-center gap-3.5 max-w-[260px] z-30 select-none hover:scale-[1.03] transition-all duration-300"
        >
          <div className="p-2.5 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 text-white shadow-md shadow-emerald-500/20 shrink-0">
            <Award size={18} className="animate-pulse" />
          </div>
          <div className="text-left space-y-0.5">
            <span className="block text-[8px] font-mono text-emerald-400 font-extrabold tracking-widest uppercase">
              TOP 1% ENGINEERING PROFILE
            </span>
            <p className="text-[11px] font-extrabold text-white leading-tight font-display tracking-wide uppercase">
              AI VERIFIED
            </p>
            <p className="text-[9px] text-white/50 font-mono">
              PRODUCTION READY
            </p>
          </div>
        </motion.div>
      </div>

    </div>
  );
}
