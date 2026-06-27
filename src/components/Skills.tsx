import { useState } from 'react';
import { Sparkles, Layers, Database, Terminal, Settings } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import TechIcon from './TechIcon';

interface Skill {
  name: string;
  description: string;
}

interface Category {
  title: string;
  description: string;
  icon: React.ReactNode;
  accentClass: string;
  hoverBorder: string;
  hoverGlow: string;
  hoverText: string;
  metrics: { label: string; value: string }[];
  skills: Skill[];
}

const categories: Category[] = [
  {
    title: "Frontend Development",
    description: "Building responsive client views, layouts, and interactive UI component architectures.",
    icon: <Layers className="w-5 h-5" />,
    accentClass: "from-emerald-500/10 to-teal-500/5",
    hoverBorder: "group-hover:from-emerald-500/40 group-hover:to-teal-500/10",
    hoverGlow: "hover:shadow-[0_0_30px_rgba(16,185,129,0.08)]",
    hoverText: "text-emerald-400",
    metrics: [
      { label: "UI Architecture", value: "Component Core" },
      { label: "Academic Scope", value: "BCA + MCA" }
    ],
    skills: [
      { name: "React.js", description: "Component-based UI library for building dynamic, interactive user interfaces with virtual DOM." },
      { name: "HTML5", description: "Standard markup language for structure and semantic accessibility." },
      { name: "CSS3", description: "Style sheet language for responsive layouts, styling, and animations." },
      { name: "JavaScript (ES6+)", description: "Modern client-side scripting language supporting async control flows and modules." }
    ]
  },
  {
    title: "Backend Development",
    description: "Designing server-side logic, routing systems, and modeling database APIs.",
    icon: <Terminal className="w-5 h-5" />,
    accentClass: "from-blue-500/10 to-indigo-500/5",
    hoverBorder: "group-hover:from-blue-500/40 group-hover:to-indigo-500/10",
    hoverGlow: "hover:shadow-[0_0_30px_rgba(59,130,246,0.08)]",
    hoverText: "text-blue-400",
    metrics: [
      { label: "Runtime Engine", value: "Node.js Core" },
      { label: "Router Engine", value: "Express.js" }
    ],
    skills: [
      { name: "Node.js", description: "V8-powered asynchronous JavaScript runtime for executing server-side scripts." },
      { name: "Express.js", description: "Minimalist, flexible web application framework for building robust HTTP routers." },
      { name: "RESTful APIs", description: "Standard architectural style for stateless, endpoint-driven communication services." },
      { name: "Mongoose", description: "Elegant MongoDB object modeling tool for managing database schemas and validations." }
    ]
  },
  {
    title: "Database",
    description: "Structuring, querying, and storing application datasets and JSON-like documents.",
    icon: <Database className="w-5 h-5" />,
    accentClass: "from-green-500/10 to-emerald-600/5",
    hoverBorder: "group-hover:from-green-500/40 group-hover:to-emerald-500/10",
    hoverGlow: "hover:shadow-[0_0_30px_rgba(34,197,94,0.08)]",
    hoverText: "text-green-400",
    metrics: [
      { label: "Storage Engine", value: "NoSQL DB" },
      { label: "Data Format", value: "BSON / Schema" }
    ],
    skills: [
      { name: "MongoDB (Basic)", description: "NoSQL document database utilizing flexible BSON document schemas." }
    ]
  },
  {
    title: "Development Tools",
    description: "Environments and tools to build, compile, version-control, and manage code history.",
    icon: <Settings className="w-5 h-5" />,
    accentClass: "from-purple-500/10 to-pink-500/5",
    hoverBorder: "group-hover:from-purple-500/40 group-hover:to-pink-500/10",
    hoverGlow: "hover:shadow-[0_0_30px_rgba(168,85,247,0.08)]",
    hoverText: "text-purple-400",
    metrics: [
      { label: "Code Editor", value: "VS Code Core" },
      { label: "Version Control", value: "Git & GitHub" }
    ],
    skills: [
      { name: "Git", description: "Distributed version control system for local history tracking." },
      { name: "GitHub", description: "Repository hosting platform featuring pull requests and automation workflows." },
      { name: "VS Code", description: "Source code editor with terminal workspace and extensive extension registry." }
    ]
  }
];

function LocalParticles() {
  const particles = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    size: Math.random() * 3 + 2,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    duration: Math.random() * 12 + 10,
    delay: Math.random() * -10
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-[1] opacity-30">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          animate={{
            y: [0, -120, 0],
            opacity: [0.1, 0.5, 0.1],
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
            backgroundColor: '#10B981',
            filter: 'blur(0.5px)',
          }}
        />
      ))}
    </div>
  );
}

export default function Skills() {
  const [hoveredTech, setHoveredTech] = useState<string | null>(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number]
      }
    }
  };

  return (
    <section id="skills" className="relative py-10 md:py-14 lg:py-16 bg-transparent border-b border-border-subtle overflow-hidden">
      {/* Background glowing elements & overlay grid */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none">
        {/* Soft background grid accent */}
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.02] pointer-events-none" />
        
        {/* Colorful gradient glows */}
        <div className="absolute top-[10%] left-[20%] w-[350px] h-[350px] rounded-full blur-[100px] bg-gradient-to-br from-emerald-500/5 to-teal-500/2 pointer-events-none" />
        <div className="absolute bottom-[10%] right-[20%] w-[400px] h-[400px] rounded-full blur-[120px] bg-gradient-to-br from-blue-500/5 to-purple-500/2 pointer-events-none" />
        
        <div className="absolute left-1/4 top-0 bottom-0 w-px bg-border-subtle/[0.04]" />
        <div className="absolute left-3/4 top-0 bottom-0 w-px bg-border-subtle/[0.04]" />
      </div>

      {/* Floating particles */}
      <LocalParticles />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Title Block */}
        <div className="text-left max-w-3xl mb-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-[9px] font-bold uppercase tracking-widest text-accent font-mono">
            <Sparkles size={10} />
            <span>Capability Index</span>
          </div>
          <h3 className="text-3xl sm:text-5xl font-bold text-cream leading-tight font-display uppercase tracking-wide">
            TECHNICAL SKILLS
          </h3>
          <div className="w-16 h-[2px] bg-gradient-to-r from-primary to-accent rounded-full" />
          <p className="text-sm sm:text-base text-sage/80 leading-relaxed font-sans max-w-2xl">
            Technologies and concepts I use to build modern, responsive, and scalable web applications.
          </p>
        </div>

        {/* 4-Category Premium Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch"
        >
          {categories.map((cat) => (
            <motion.div
              key={cat.title}
              variants={cardVariants}
              whileHover={{ y: -6 }}
              className={`relative rounded-[24px] p-[1px] bg-gradient-to-br from-border-subtle to-border-subtle group hover:from-white/15 ${cat.hoverBorder} transition-all duration-300 h-full`}
            >
              {/* Inner Card Container */}
              <div className={`rounded-[23px] p-6 sm:p-7 flex flex-col justify-between h-full relative overflow-hidden bg-cardbg/80 backdrop-blur-xl border border-white/5 ${cat.hoverGlow} transition-all duration-300`}>
                
                {/* Floating internal radial accent */}
                <div className={`absolute -top-24 -right-24 w-48 h-48 rounded-full blur-[60px] bg-gradient-to-br ${cat.accentClass} opacity-40 group-hover:opacity-80 transition-opacity duration-500 pointer-events-none`} />

                <div>
                  {/* Category Header */}
                  <div className="flex items-center gap-3 relative z-10">
                    <div className={`p-2.5 bg-white/[0.02] border border-border-subtle rounded-xl ${cat.hoverText} group-hover:bg-white/[0.06] transition-colors duration-300`}>
                      {cat.icon}
                    </div>
                    <h4 className="text-base font-bold text-cream font-display uppercase tracking-wide">
                      {cat.title}
                    </h4>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-sage leading-relaxed mt-4 mb-6 relative z-10">
                    {cat.description}
                  </p>
                </div>

                {/* Experience Metrics */}
                <div className="grid grid-cols-2 gap-4 border-y border-border-strong/40 py-4 text-left my-5 relative z-10">
                  {cat.metrics.map((metric) => (
                    <div key={metric.label}>
                      <span className="text-[9px] text-sage/45 font-mono uppercase tracking-wider block">{metric.label}</span>
                      <span className="text-xs font-bold text-cream font-mono mt-0.5 block">{metric.value}</span>
                    </div>
                  ))}
                </div>

                {/* Technologies Badge Group */}
                <div className="pt-4 relative z-10">
                  <span className="text-[8px] font-mono font-bold text-sage/40 uppercase tracking-widest block mb-3">Technologies</span>
                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((tech) => (
                      <motion.div
                        key={tech.name}
                        className="relative"
                        onMouseEnter={() => setHoveredTech(tech.name)}
                        onMouseLeave={() => setHoveredTech(null)}
                        whileHover={{ scale: 1.05 }}
                        transition={{ type: "spring", stiffness: 450, damping: 25 }}
                      >
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.02] dark:bg-white/[0.01] hover:bg-white/[0.06] dark:hover:bg-white/[0.04] border border-border-subtle hover:border-accent/40 shadow-[inset_0_1px_1px_rgba(255,255,255,0.02)] transition-all duration-300 cursor-pointer select-none text-left">
                          <TechIcon name={tech.name} size={13} className="flex-shrink-0" />
                          <span className="text-[10px] font-mono font-medium text-sage group-hover:text-cream transition-colors duration-200">
                            {tech.name}
                          </span>
                        </div>

                        {/* Custom Tooltip */}
                        <AnimatePresence>
                          {hoveredTech === tech.name && (
                            <motion.div
                              initial={{ opacity: 0, y: 8, x: "-50%", scale: 0.95 }}
                              animate={{ opacity: 1, y: -6, x: "-50%", scale: 1 }}
                              exit={{ opacity: 0, y: 8, x: "-50%", scale: 0.95 }}
                              transition={{ duration: 0.15, ease: "easeOut" }}
                              className="absolute bottom-full left-1/2 mb-2.5 px-3 py-2 bg-[#080d1a]/95 border border-border-strong rounded-xl shadow-[0_10px_30px_rgba(0,0,0,0.5)] text-xs text-cream z-50 w-44 sm:w-52 text-center backdrop-blur-md pointer-events-none"
                            >
                              <span className="block font-bold text-accent mb-0.5 text-[11px]">{tech.name}</span>
                              <p className="text-[10px] text-sage/90 leading-relaxed font-sans">{tech.description}</p>
                              
                              {/* Tooltip arrow */}
                              <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-[6px] border-transparent border-t-border-strong" />
                              <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-[5px] border-transparent border-t-[#080d1a]" />
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    ))}
                  </div>
                </div>

              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
