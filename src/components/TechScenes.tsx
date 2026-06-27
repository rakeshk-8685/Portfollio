import { useEffect } from 'react';
import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { 
  Brain,
  Cloud,
  Lock
} from 'lucide-react';
import TechIcon from './TechIcon';

// --- Types ---
interface SceneProps {
  isHovered: boolean;
}

interface CubeProps {
  size: number;
  x?: number;
  y?: number;
  z?: number;
  rx?: number;
  ry?: number;
  rz?: number;
  className?: string;
  faceClassName?: string;
  children?: React.ReactNode;
}

// --- Reusable Scene Background (Seamless card integration) ---
export function SceneBackground({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative w-full h-[300px] bg-transparent flex items-center justify-center overflow-hidden group/scene select-none">
      {/* 1. Light mesh/grid texture (5% opacity) */}
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.05] dark:opacity-[0.025] pointer-events-none" />

      {/* 2. Diagonal Glossy highlight overlay */}
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.04] to-transparent pointer-events-none" />

      {/* Content */}
      {children}
    </div>
  );
}

// --- Reusable 3D Cube Component ---
export function Cube({
  size,
  x = 0,
  y = 0,
  z = 0,
  rx = 0,
  ry = 0,
  rz = 0,
  className = '',
  faceClassName = '',
  children
}: CubeProps) {
  const half = size / 2;

  return (
    <div
      style={{
        width: size,
        height: size,
        transform: `translate3d(${x}px, ${y}px, ${z}px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg)`,
        transformStyle: 'preserve-3d',
      }}
      className={`absolute transition-transform duration-300 ${className}`}
    >
      {/* Top Face */}
      <div
        style={{
          transform: `rotateX(90deg) translateZ(${half}px)`,
          width: size,
          height: size,
        }}
        className={`absolute inset-0 ${faceClassName}`}
      />
      {/* Bottom Face */}
      <div
        style={{
          transform: `rotateX(-90deg) translateZ(${half}px)`,
          width: size,
          height: size,
        }}
        className={`absolute inset-0 ${faceClassName} brightness-75`}
      />
      {/* Front Face */}
      <div
        style={{
          transform: `rotateY(0deg) translateZ(${half}px)`,
          width: size,
          height: size,
        }}
        className={`absolute inset-0 ${faceClassName} brightness-95`}
      >
        {children}
      </div>
      {/* Back Face */}
      <div
        style={{
          transform: `rotateY(180deg) translateZ(${half}px)`,
          width: size,
          height: size,
        }}
        className={`absolute inset-0 ${faceClassName} brightness-75`}
      />
      {/* Left Face */}
      <div
        style={{
          transform: `rotateY(-90deg) translateZ(${half}px)`,
          width: size,
          height: size,
        }}
        className={`absolute inset-0 ${faceClassName} brightness-90`}
      />
      {/* Right Face */}
      <div
        style={{
          transform: `rotateY(90deg) translateZ(${half}px)`,
          width: size,
          height: size,
        }}
        className={`absolute inset-0 ${faceClassName} brightness-85`}
      />
    </div>
  );
}

// --- Reusable 3D Floating Branded Keycap Node (Redesigned for realistic 3D cushion/keycap look) ---
interface TechNode3DProps {
  name: string;
  x: number;
  y: number;
  delay?: number;
  iconName: string;
  isHovered: boolean;
  children?: React.ReactNode;
}

export function TechNode3D({
  name,
  x,
  y,
  delay = 0,
  iconName,
  isHovered,
  children
}: TechNode3DProps) {
  const bobZ = useMotionValue(10);
  
  useEffect(() => {
    const controls = animate(bobZ, [8, 14, 8], {
      duration: 3 + Math.random() * 2,
      repeat: Infinity,
      ease: 'easeInOut',
      delay: delay
    });
    return () => controls.stop();
  }, [bobZ, delay]);

  // Combined translate + billboard rotation so it stands upright facing the screen
  const transform = useTransform(bobZ, (val) => {
    const dynamicZ = isHovered ? val + 4 : val;
    return `translate3d(${x}px, ${y}px, ${dynamicZ}px) rotateZ(45deg) rotateX(-60deg)`;
  });

  const norm = name.trim().toLowerCase();
  
  // Set up specific keycap gradients, borders, and shadows to simulate 3D keys exactly as in mockup
  let bgStyle = "";
  let borderStyle = "";
  
  if (norm === 'next.js' || norm === 'next') {
    bgStyle = "bg-gradient-to-b from-[#2d2d2d] to-[#141414] text-white";
    borderStyle = "border-t border-l border-white/10 border-b-[4px] border-r-[1.5px] border-[#000000]";
  } else if (norm === 'typescript' || norm === 'ts') {
    bgStyle = "bg-gradient-to-b from-[#2b9bf4] to-[#007acc] text-white";
    borderStyle = "border-t border-l border-white/20 border-b-[4px] border-r-[1.5px] border-[#00558f]";
  } else if (norm === 'tailwind css' || norm === 'tailwind') {
    bgStyle = "bg-gradient-to-b from-[#38bdf8] to-[#0ea5e9] text-white";
    borderStyle = "border-t border-l border-white/20 border-b-[4px] border-r-[1.5px] border-[#0369a1]";
  } else if (norm === 'javascript' || norm === 'js') {
    bgStyle = "bg-gradient-to-b from-[#ffe74c] to-[#f7df1e] text-black";
    borderStyle = "border-t border-l border-white/30 border-b-[4px] border-r-[1.5px] border-[#cbb300]";
  } else if (norm === 'html5' || norm === 'html') {
    bgStyle = "bg-gradient-to-b from-[#ff7a50] to-[#e34f26] text-white";
    borderStyle = "border-t border-l border-white/20 border-b-[4px] border-r-[1.5px] border-[#b83514]";
  } else if (norm === 'express.js' || norm === 'express') {
    bgStyle = "bg-gradient-to-b from-[#3a3a3a] to-[#1c1c1c] text-white";
    borderStyle = "border-t border-l border-white/10 border-b-[4px] border-r-[1.5px] border-[#0f0f0f]";
  } else {
    // White/light-grey glossy beveled keycaps for others, adapting cleanly to dark mode
    bgStyle = "bg-gradient-to-b from-white via-[#fcfdfe] to-[#f1f5f9] text-[#1e293b]";
    borderStyle = "border-t border-l border-white border-b-[4px] border-r-[1.5px] border-[#cbd5e1] dark:from-[#2e3545] dark:via-[#232938] dark:to-[#1e2230] dark:border-[#0f121d] dark:text-[#f1f5f9]";
  }

  const isCircle = norm === 'next.js' || norm === 'next' || norm === 'python' || norm === 'github';

  return (
    <div
      style={{
        transformStyle: 'preserve-3d',
      }}
      className="absolute"
    >
      {/* 1. Small circular glass base on the floor (z=0) - remains flat isometrically */}
      <div
        style={{
          transform: `translate3d(${x - 18}px, ${y - 18}px, 0px)`,
          width: 36,
          height: 36,
        }}
        className="absolute rounded-full border border-slate-300/30 dark:border-white/10 bg-slate-200/10 dark:bg-white/5 pointer-events-none"
      />

      {/* 2. Floating Billboarded container containing Icon Tile */}
      <motion.div
        style={{
          transform,
          transformStyle: 'preserve-3d',
        }}
        className="absolute flex flex-col items-center justify-center -translate-x-1/2 -translate-y-1/2 cursor-pointer select-none pointer-events-auto"
        whileHover={{ scale: 1.15 }}
      >
        {/* Extruded 3D Icon Tile keycap */}
        <div
          className={`w-9 h-9 flex items-center justify-center shadow-lg bg-gradient-to-br transition-all duration-300 relative ${
            isCircle ? 'rounded-full' : 'rounded-[9px]'
          } ${bgStyle} ${borderStyle}`}
        >
          {/* Gloss sheen overlay */}
          <div className={`absolute inset-0 bg-gradient-to-tr from-white/15 via-transparent to-transparent pointer-events-none ${isCircle ? 'rounded-full' : 'rounded-[9px]'}`} />
          
          {/* Render correct logos dynamically inside keycaps */}
          {norm === 'rest api' || norm === 'rest' ? (
            <Cloud size={16} className="text-[#0284c7] drop-shadow-[0_1px_1.5px_rgba(0,0,0,0.15)]" />
          ) : norm === 'jwt' ? (
            <Lock size={15} className="text-[#d97706] drop-shadow-[0_1px_1.5px_rgba(0,0,0,0.15)]" />
          ) : norm === 'mongoose' ? (
            <span className="text-[#c1272d] font-sans font-black text-[13px] select-none leading-none drop-shadow-[0_1px_1px_rgba(0,0,0,0.15)]">M</span>
          ) : norm === 'vector db' ? (
            <div className="grid grid-cols-3 gap-[1.5px] w-[11px] h-[11px] items-center justify-center">
              {[...Array(9)].map((_, i) => (
                <div key={i} className="w-[2.5px] h-[2.5px] rounded-full bg-[#1e40af] dark:bg-[#3b82f6]" />
              ))}
            </div>
          ) : norm === 'machine learning' ? (
            <Brain size={15} className="text-[#a78bfa] drop-shadow-[0_1px_1.5px_rgba(0,0,0,0.15)]" />
          ) : children ? (
            children
          ) : (
            <TechIcon name={iconName} size={18} className="drop-shadow-[0_1.5px_3px_rgba(0,0,0,0.2)]" />
          )}
        </div>
      </motion.div>

      {/* 3. Text Label on the floor (z=0) - stands upright, billboarded, shifted down-screen */}
      <div
        style={{
          transform: `translate3d(${x + 20}px, ${y + 20}px, 0px) rotateZ(45deg) rotateX(-60deg)`,
        }}
        className="absolute flex justify-center w-0 h-0"
      >
        <span className="font-sans text-[8.5px] font-bold text-slate-600 dark:text-slate-400 select-none whitespace-nowrap text-center drop-shadow-[0_1px_1px_rgba(255,255,255,0.9)] dark:drop-shadow-[0_1.5px_2px_rgba(0,0,0,1.0)]">
          {name}
        </span>
      </div>
    </div>
  );
}

// --- Reusable Centerpiece Platform ---
interface Centerpiece3DProps {
  label: string;
  cubeSize: number;
  glowColor: string;
  cubeRotation: any;
  isHovered: boolean;
  faceClassName: string;
  lx?: number;
  ly?: number;
  children?: React.ReactNode;
}

export function Centerpiece3D({
  label,
  cubeSize,
  glowColor,
  cubeRotation,
  isHovered,
  faceClassName,
  lx = 22,
  ly = 22,
  children
}: Centerpiece3DProps) {
  return (
    <div style={{ transformStyle: 'preserve-3d' }} className="absolute flex items-center justify-center">
      {/* 1. Platform Base Ring on floor (z=0) */}
      <div
        style={{ transform: 'translate3d(-34px, -34px, 0px)', width: 68, height: 68 }}
        className="absolute rounded-full border border-slate-300/30 bg-slate-200/10 pointer-events-none"
      />

      {/* 2. Floating Platform Glass Disc (z=6) */}
      <div
        style={{ transform: 'translate3d(-34px, -34px, 6px)', width: 68, height: 68 }}
        className={`absolute rounded-full border border-white/40 bg-gradient-to-br from-white/20 to-white/5 dark:from-white/10 dark:to-transparent backdrop-blur-[1px] shadow-lg pointer-events-none transition-all duration-300 ${isHovered ? 'scale-105 border-white/60 shadow-cyan-500/10' : ''}`}
      >
        <div className={`absolute inset-1.5 rounded-full border border-dashed ${glowColor} opacity-30 animate-[spin_40s_linear_infinite]`} />
      </div>

      {/* 3. Centerpiece Glass Cube (z=12) */}
      <motion.div
        style={{
          transformStyle: 'preserve-3d',
          z: 12,
          rotateZ: cubeRotation,
        }}
        animate={{
          z: [12, 16, 12],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute flex items-center justify-center"
      >
        <Cube
          size={cubeSize}
          x={-cubeSize / 2}
          y={-cubeSize / 2}
          faceClassName={faceClassName}
        />
        {/* Element floating inside the cube */}
        <div style={{ transform: 'rotateZ(45deg) rotateX(-60deg)' }} className="absolute z-10 pointer-events-none flex items-center justify-center w-8 h-8">
          {children}
        </div>
      </motion.div>

      {/* 4. Center label on the floor (z=0) - billboarded for mockup layout accuracy (offset down-screen) */}
      {label && (
        <div
          style={{
            transform: `translate3d(${lx}px, ${ly}px, 0px) rotateZ(45deg) rotateX(-60deg)`,
          }}
          className="absolute flex justify-center w-0 h-0"
        >
          <span className="font-sans text-[9px] font-black text-slate-800 dark:text-cream select-none whitespace-nowrap text-center drop-shadow-[0_1px_1px_rgba(255,255,255,0.8)] dark:drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)] uppercase tracking-wider">
            {label}
          </span>
        </div>
      )}
    </div>
  );
}

// ==========================================
// 1. FRONTEND SCENE — React Ecosystem
// ==========================================
export function FrontendScene({ isHovered }: SceneProps) {
  const angle = useMotionValue(0);

  useEffect(() => {
    const controls = animate(angle, 360, {
      duration: isHovered ? 8 : 18,
      repeat: Infinity,
      ease: 'linear',
    });
    return () => controls.stop();
  }, [isHovered, angle]);

  const cubeRotation = useTransform(angle, (val) => val * 0.7);

  // Orbiting nodes definitions (re-spaced using isometric radius ~95-100 to prevent all clumping/overlaps)
  const nodes = [
    { name: 'Next.js', x: -95, y: -95, iconName: 'next', delay: 0 },
    { name: 'TypeScript', x: 40, y: -100, iconName: 'typescript', delay: 0.5 },
    { name: 'Tailwind CSS', x: 100, y: 10, iconName: 'tailwind', delay: 1.0 },
    { name: 'JavaScript', x: -10, y: 100, iconName: 'javascript', delay: 1.5 },
    { name: 'HTML5', x: -100, y: -10, iconName: 'html5', delay: 2.0 },
  ];

  return (
    <SceneBackground>
      {/* Large blurred cyan glow behind centerpiece */}
      <div className={`absolute w-[120px] h-[120px] rounded-full bg-cyan-400/20 dark:bg-cyan-500/10 blur-3xl pointer-events-none transition-transform duration-500 ${isHovered ? 'scale-125' : ''}`} />

      {/* Isometric 3D Space */}
      <div
        style={{
          perspective: 1000,
          transformStyle: 'preserve-3d',
        }}
        className="w-full h-full flex items-center justify-center"
      >
        <div
          style={{
            transform: 'rotateX(60deg) rotateZ(-45deg)',
            transformStyle: 'preserve-3d',
          }}
          className="relative w-0 h-0 flex items-center justify-center"
        >
          {/* Centerpiece platform & cube */}
          <Centerpiece3D
            label="React"
            cubeSize={30}
            glowColor="border-cyan-500"
            cubeRotation={cubeRotation}
            isHovered={isHovered}
            lx={22}
            ly={22}
            faceClassName="bg-gradient-to-tr from-cyan-400/25 to-white/5 border border-cyan-300/45 backdrop-blur-sm shadow-[0_0_20px_rgba(6,214,255,0.3)] rounded-[6px]"
          >
            <div className="absolute w-6 h-6 rounded-full bg-cyan-500/20 blur-md animate-pulse" />
            <TechIcon name="react" size={22} className="relative z-10 drop-shadow-[0_0_8px_rgba(6,214,255,0.95)]" />
          </Centerpiece3D>

          {/* SVG Connections & Request pulses */}
          <svg
            width="260"
            height="260"
            viewBox="-130 -130 260 260"
            className="absolute pointer-events-none"
            style={{ transform: 'translateZ(-4px)' }}
          >
            <defs>
              <filter id="glow-cyan-api" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="1.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Static Connection Lines */}
            <g stroke="rgba(6, 182, 212, 0.25)" strokeWidth="1.2" fill="none">
              {nodes.map((n, i) => (
                <path key={i} d={`M 0 0 L ${n.x} ${n.y}`} />
              ))}
            </g>

            {/* Glowing cyan pulse packets */}
            <g fill="#00f2fe" filter="url(#glow-cyan-api)">
              {nodes.map((n, i) => (
                <circle key={i} r="1.8">
                  <animateMotion
                    path={`M 0 0 L ${n.x} ${n.y}`}
                    dur={isHovered ? '0.8s' : '1.6s'}
                    begin={`${i * 0.3}s`}
                    repeatCount="indefinite"
                  />
                </circle>
              ))}
            </g>
          </svg>

          {/* Orbiting Technology Nodes */}
          {nodes.map((node) => (
            <TechNode3D
              key={node.name}
              name={node.name}
              x={node.x}
              y={node.y}
              delay={node.delay}
              iconName={node.iconName}
              isHovered={isHovered}
            />
          ))}

          {/* Floating Particles */}
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              style={{
                transformStyle: 'preserve-3d',
              }}
              animate={{
                x: [Math.sin(i) * 65, Math.sin(i) * 65 + (i % 2 === 0 ? 8 : -8)],
                y: [Math.cos(i) * 65, Math.cos(i) * 65 + (i % 2 === 0 ? -8 : 8)],
                z: [12 + i * 5, 28 + i * 5],
                opacity: [0, 0.7, 0],
              }}
              transition={{
                duration: 3.5 + (i % 3),
                repeat: Infinity,
                ease: 'easeInOut',
                delay: i * 0.4,
              }}
              className="absolute w-1 h-1 rounded-full bg-cyan-400"
            />
          ))}
        </div>
      </div>
    </SceneBackground>
  );
}

// ==========================================
// 2. BACKEND SCENE — MERN Architecture
// ==========================================
export function BackendScene({ isHovered }: SceneProps) {
  const angle = useMotionValue(0);

  useEffect(() => {
    const controls = animate(angle, 360, {
      duration: isHovered ? 10 : 20,
      repeat: Infinity,
      ease: 'linear',
    });
    return () => controls.stop();
  }, [isHovered, angle]);

  const cubeRotation = useTransform(angle, (val) => val * 0.8);

  // Orbiting nodes definitions (radius ~95-100)
  const nodes = [
    { name: 'REST API', x: -95, y: -95, iconName: 'rest', delay: 0 },
    { name: 'JWT', x: 40, y: -100, iconName: 'jwt', delay: 0.5 },
    { name: 'Mongoose', x: 100, y: 10, iconName: 'mongoose', delay: 1.0 },
    { name: 'MongoDB', x: -10, y: 100, iconName: 'mongodb', delay: 1.5 },
    { name: 'Express.js', x: -100, y: -10, iconName: 'express', delay: 2.0 },
  ];

  return (
    <SceneBackground>
      {/* Large blurred emerald glow behind centerpiece */}
      <div className={`absolute w-[120px] h-[120px] rounded-full bg-emerald-500/10 dark:bg-emerald-500/5 blur-3xl pointer-events-none transition-transform duration-500 ${isHovered ? 'scale-125' : ''}`} />

      {/* Isometric 3D Space */}
      <div
        style={{
          perspective: 1000,
          transformStyle: 'preserve-3d',
        }}
        className="w-full h-full flex items-center justify-center"
      >
        <div
          style={{
            transform: 'rotateX(60deg) rotateZ(-45deg)',
            transformStyle: 'preserve-3d',
          }}
          className="relative w-0 h-0 flex items-center justify-center"
        >
          {/* Centerpiece platform & Node green crystal cube */}
          <Centerpiece3D
            label="Node.js"
            cubeSize={30}
            glowColor="border-emerald-500"
            cubeRotation={cubeRotation}
            isHovered={isHovered}
            lx={22}
            ly={22}
            faceClassName="bg-gradient-to-tr from-emerald-500/30 to-emerald-400/10 border border-emerald-400/40 backdrop-blur-sm shadow-[0_0_20px_rgba(52,211,153,0.3)] rounded-[6px]"
          >
            <div className="absolute w-6 h-6 rounded-full bg-emerald-500/20 blur-md animate-pulse" />
            <TechIcon name="node" size={20} className="relative z-10 drop-shadow-[0_0_8px_rgba(52,211,153,0.95)]" />
          </Centerpiece3D>

          {/* SVG Connections & API request packets */}
          <svg
            width="260"
            height="260"
            viewBox="-130 -130 260 260"
            className="absolute pointer-events-none"
            style={{ transform: 'translateZ(-4px)' }}
          >
            <defs>
              <filter id="glow-emerald-api" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="1.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Static connection lines */}
            <g stroke="rgba(16, 185, 129, 0.25)" strokeWidth="1.2" fill="none">
              {nodes.map((n, i) => (
                <path key={i} d={`M 0 0 L ${n.x} ${n.y}`} />
              ))}
            </g>

            {/* Glowing API pulse packets */}
            <g fill="#10B981" filter="url(#glow-emerald-api)">
              {nodes.map((n, i) => (
                <circle key={i} r="1.8">
                  <animateMotion
                    path={`M 0 0 L ${n.x} ${n.y}`}
                    dur={isHovered ? '0.8s' : '1.6s'}
                    begin={`${i * 0.3}s`}
                    repeatCount="indefinite"
                  />
                </circle>
              ))}
            </g>
          </svg>

          {/* Orbiting Technology Nodes */}
          {nodes.map((node) => (
            <TechNode3D
              key={node.name}
              name={node.name}
              x={node.x}
              y={node.y}
              delay={node.delay}
              iconName={node.iconName}
              isHovered={isHovered}
            />
          ))}

          {/* Floating Particles */}
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              style={{
                transformStyle: 'preserve-3d',
              }}
              animate={{
                x: [Math.sin(i) * 65, Math.sin(i) * 65 + (i % 2 === 0 ? 8 : -8)],
                y: [Math.cos(i) * 65, Math.cos(i) * 65 + (i % 2 === 0 ? -8 : 8)],
                z: [12 + i * 5, 28 + i * 5],
                opacity: [0, 0.7, 0],
              }}
              transition={{
                duration: 3.5 + (i % 3),
                repeat: Infinity,
                ease: 'easeInOut',
                delay: i * 0.4,
              }}
              className="absolute w-1 h-1 rounded-full bg-emerald-400"
            />
          ))}
        </div>
      </div>
    </SceneBackground>
  );
}

// ==========================================
// 3. AI SCENE — AI Processing Engine
// ==========================================
export function AiScene({ isHovered }: SceneProps) {
  const angle = useMotionValue(0);

  useEffect(() => {
    const controls = animate(angle, 360, {
      duration: isHovered ? 6 : 14,
      repeat: Infinity,
      ease: 'linear',
    });
    return () => controls.stop();
  }, [isHovered, angle]);

  const cubeRotation = useTransform(angle, (val) => val * 0.5);

  // Orbiting nodes definitions (6 nodes re-spaced isometrically to prevent all overlaps)
  const nodes = [
    { name: 'Python', x: -95, y: -95, iconName: 'python', delay: 0 },
    { name: 'FastAPI', x: 40, y: -100, iconName: 'fastapi', delay: 0.4 },
    { name: 'Docker', x: 100, y: 10, iconName: 'docker', delay: 0.8 },
    { name: 'GitHub', x: 95, y: 95, iconName: 'github', delay: 1.2 },
    { name: 'Vector DB', x: -10, y: 100, iconName: 'vector similarity', delay: 1.6 },
    { name: 'Machine Learning', x: -100, y: -10, iconName: 'machine learning', delay: 2.0 },
  ];

  return (
    <SceneBackground>
      {/* Large blurred cyan/blue glow behind centerpiece */}
      <div className={`absolute w-[120px] h-[120px] rounded-full bg-blue-500/10 dark:bg-cyan-500/5 blur-3xl pointer-events-none transition-transform duration-500 ${isHovered ? 'scale-125' : ''}`} />

      {/* Isometric 3D Space */}
      <div
        style={{
          perspective: 1000,
          transformStyle: 'preserve-3d',
        }}
        className="w-full h-full flex items-center justify-center"
      >
        <div
          style={{
            transform: 'rotateX(60deg) rotateZ(-45deg)',
            transformStyle: 'preserve-3d',
          }}
          className="relative w-0 h-0 flex items-center justify-center"
        >
          {/* Centerpiece platform & AI text glass cube (label omitted below to match mockup) */}
          <Centerpiece3D
            label=""
            cubeSize={30}
            glowColor="border-[#00f2fe]"
            cubeRotation={cubeRotation}
            isHovered={isHovered}
            lx={18}
            ly={18}
            faceClassName="bg-gradient-to-tr from-[#00f2fe]/20 to-slate-900/40 border border-[#00f2fe]/45 backdrop-blur-md shadow-[0_0_20px_rgba(0,242,254,0.3)] rounded-[6px]"
          >
            <div className="absolute w-6 h-6 rounded-full bg-[#00f2fe]/20 blur-md animate-pulse" />
            <span className="text-white font-sans font-black text-[12px] tracking-wide drop-shadow-[0_0_6px_rgba(0,242,254,0.95)] select-none">
              AI
            </span>
          </Centerpiece3D>

          {/* SVG Connections & Particle flow */}
          <svg
            width="260"
            height="260"
            viewBox="-130 -130 260 260"
            className="absolute pointer-events-none"
            style={{ transform: 'translateZ(-4px)' }}
          >
            <defs>
              <filter id="glow-cyan-api" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="1.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Neural network link lines */}
            <g stroke="rgba(6, 182, 212, 0.2)" strokeWidth="1.2" fill="none">
              {nodes.map((n, i) => (
                <line key={i} x1="0" y1="0" x2={n.x} y2={n.y} />
              ))}
            </g>

            {/* Glowing energy pulses */}
            <g fill="#00f2fe" filter="url(#glow-cyan-api)">
              {nodes.map((n, i) => (
                <circle key={i} r="1.8">
                  <animateMotion
                    path={`M 0 0 L ${n.x} ${n.y}`}
                    dur={isHovered ? '0.7s' : '1.4s'}
                    begin={`${i * 0.2}s`}
                    repeatCount="indefinite"
                  />
                </circle>
              ))}
            </g>
          </svg>

          {/* Orbiting Technology Nodes */}
          {nodes.map((node) => (
            <TechNode3D
              key={node.name}
              name={node.name}
              x={node.x}
              y={node.y}
              delay={node.delay}
              iconName={node.iconName}
              isHovered={isHovered}
            />
          ))}

          {/* Floating Particles */}
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              style={{
                transformStyle: 'preserve-3d',
              }}
              animate={{
                x: [Math.sin(i) * 65, Math.sin(i) * 65 + (i % 2 === 0 ? 8 : -8)],
                y: [Math.cos(i) * 65, Math.cos(i) * 65 + (i % 2 === 0 ? -8 : 8)],
                z: [12 + i * 5, 28 + i * 5],
                opacity: [0, 0.7, 0],
              }}
              transition={{
                duration: 3.5 + (i % 3),
                repeat: Infinity,
                ease: 'easeInOut',
                delay: i * 0.4,
              }}
              className="absolute w-1 h-1 rounded-full bg-cyan-400"
            />
          ))}
        </div>
      </div>
    </SceneBackground>
  );
}
