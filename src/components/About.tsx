import { Code2, BrainCircuit, GraduationCap, User, Terminal } from 'lucide-react';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="relative py-10 md:py-14 lg:py-16 bg-transparent overflow-hidden border-b border-border-subtle">
      {/* Editorial Grid Indicators */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none overflow-hidden">
        <div className="absolute left-1/4 top-0 bottom-0 w-px bg-border-subtle/[0.04]" />
        <div className="absolute left-3/4 top-0 bottom-0 w-px bg-border-subtle/[0.04]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Glass Profile Placeholder with scanning lines */}
          <div className="md:col-span-5 flex justify-center w-full">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative w-full max-w-[380px] aspect-[4/5] rounded-[2.5rem] bg-cardbg border border-border-subtle backdrop-blur-2xl shadow-2xl p-6 overflow-hidden group flex flex-col justify-between"
            >
              {/* Corner photo-like framing ticks */}
              <div className="absolute top-4 left-4 w-3.5 h-3.5 border-t-2 border-l-2 border-primary/40 rounded-tl animate-pulse" />
              <div className="absolute top-4 right-4 w-3.5 h-3.5 border-t-2 border-r-2 border-primary/40 rounded-tr animate-pulse" />
              <div className="absolute bottom-4 left-4 w-3.5 h-3.5 border-b-2 border-l-2 border-primary/40 rounded-bl animate-pulse" />
              <div className="absolute bottom-4 right-4 w-3.5 h-3.5 border-b-2 border-r-2 border-primary/40 rounded-br animate-pulse" />

              {/* Scanning Laser Line */}
              <motion.div
                animate={{ top: ["5%", "95%", "5%"] }}
                transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                className="absolute left-4 right-4 h-[2px] bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-[0_0_12px_#10B981] z-20 pointer-events-none"
              />

              {/* Abstract Scanning Overlay Grid */}
              <div className="absolute inset-4 bg-grid-pattern opacity-[0.06] rounded-[2rem] pointer-events-none z-10" />

              {/* Header Info */}
              <div className="flex justify-between items-center z-10 relative">
                <span className="text-[9px] font-mono font-bold tracking-widest text-sage/50 uppercase">
                  [SCANNING IDENTITY...]
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[8px] font-mono text-emerald-400 font-bold uppercase tracking-wider">
                  SYSTEM READY
                </span>
              </div>

              {/* Avatar Center Graphic */}
              <div className="my-auto flex flex-col items-center justify-center relative z-10">
                {/* Outer pulsing ring */}
                <div className="absolute w-36 h-36 rounded-full border border-emerald-500/10 animate-ping opacity-30" />
                <div className="absolute w-28 h-28 rounded-full border border-emerald-500/20 animate-pulse" />
                
                <div className="w-24 h-24 rounded-full bg-white/[0.02] border border-border-subtle flex items-center justify-center relative overflow-hidden backdrop-blur-md">
                  <User size={40} className="text-sage group-hover:text-primary transition-colors duration-500" />
                  
                  {/* Subtle target lines inside avatar */}
                  <div className="absolute inset-0 border border-white/[0.02] rounded-full" />
                </div>

                <span className="mt-6 text-sm font-mono font-bold text-cream">
                  Rakesh Kumar
                </span>
                <span className="text-[10px] font-mono text-sage/60 mt-1">
                  Greater Noida, UP, India
                </span>
              </div>

              {/* Technical parameters footer */}
              <div className="z-10 relative pt-4 border-t border-border-strong grid grid-cols-2 gap-4 text-left font-mono text-[9px]">
                <div>
                  <span className="block text-sage/40 font-semibold uppercase">Degree Scope</span>
                  <span className="text-white">MCA [Galgotias]</span>
                </div>
                <div>
                  <span className="block text-sage/40 font-semibold uppercase">Focus Target</span>
                  <span className="text-white">MERN Stack / AI</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Personal Narrative Story & Value Modules */}
          <div className="md:col-span-7 flex flex-col justify-center text-left space-y-6 w-full">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-[9px] font-bold uppercase tracking-widest text-accent font-mono">
                <Terminal size={10} />
                <span>Developer Profile</span>
              </div>
              <h3 className="text-3xl sm:text-5xl font-bold text-cream leading-tight font-display uppercase tracking-wide">
                ENGINEERING INTELLIGENT APPLICATIONS
              </h3>
              <div className="w-16 h-[2px] bg-gradient-to-r from-primary to-accent rounded-full" />
            </div>

            <div className="space-y-4 text-sm sm:text-base text-sage leading-relaxed font-sans pr-4">
              <p>
                Currently pursuing my Master of Computer Applications (MCA) at <strong>Galgotias University</strong>, Greater Noida, I design and build highly optimized, functional web products. My technical expertise spans the entire MERN stack and AI engineering paradigms.
              </p>
              <p>
                My design philosophy is rooted in Vercel-like efficiency, Stripe-level visual clarity, and Linear-like precision. Whether integrating semantic matchmaking algorithms or scaling node backends, I write code that is clean, modular, and performant.
              </p>
            </div>

            {/* Quick credentials cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              <div className="glass-card p-5 rounded-2xl border border-border-subtle space-y-2">
                <GraduationCap className="text-accent" size={18} />
                <h5 className="text-[11px] font-mono font-bold text-cream uppercase">Galgotias MCA</h5>
                <p className="text-[10px] text-sage/75 font-sans leading-snug">
                  Pursuing Master of Computer Applications, specialized in modern database, network routing, and software architecture.
                </p>
              </div>

              <div className="glass-card p-5 rounded-2xl border border-border-subtle space-y-2">
                <Code2 className="text-primary" size={18} />
                <h5 className="text-[11px] font-mono font-bold text-cream uppercase">MERN Mastery</h5>
                <p className="text-[10px] text-sage/75 font-sans leading-snug">
                  Expertise in React, Node, Express, and MongoDB. Writing secure middleware, clean schemas, and optimized frontends.
                </p>
              </div>

              <div className="glass-card p-5 rounded-2xl border border-border-subtle space-y-2">
                <BrainCircuit className="text-glow" size={18} />
                <h5 className="text-[11px] font-mono font-bold text-cream uppercase">AI Integration</h5>
                <p className="text-[10px] text-sage/75 font-sans leading-snug">
                  Building NLP vector parses, similarity scoring indices, and embedding cognitive AI layers directly into production pipelines.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
