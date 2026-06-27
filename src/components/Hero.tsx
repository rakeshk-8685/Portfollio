import { FileText, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import JobMatcherShowcase from './JobMatcherShowcase';

const headingContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.15
    }
  }
};

const headingRow = {
  hidden: { y: "30%", opacity: 0 },
  show: { 
    y: "0%", 
    opacity: 1, 
    transition: { 
      type: "spring" as const, 
      stiffness: 90, 
      damping: 18,
      mass: 0.6
    } 
  }
};

export default function Hero() {
  const handleScrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 90; // navbar offset
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const offsetPosition = elementRect - bodyRect - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section id="home" className="relative pt-28 pb-8 md:pt-32 md:pb-12 lg:pt-36 lg:pb-14 flex items-center justify-center overflow-visible bg-transparent">
      {/* Background Volumetric Lighting & Gradients */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {/* Large mint aurora glow behind left-side text */}
        <div 
          className="absolute top-[10%] left-[-15%] w-[65vw] h-[65vw] rounded-full opacity-35 filter blur-[100px] mix-blend-multiply"
          style={{
            background: "radial-gradient(circle, rgba(16,185,129,0.2) 0%, rgba(52,211,153,0.08) 50%, transparent 100%)",
          }}
        />

        {/* Cyan ambient glow behind right-side dashboard */}
        <div 
          className="absolute top-[20%] right-[-10%] w-[55vw] h-[55vw] rounded-full opacity-30 filter blur-[110px] mix-blend-multiply"
          style={{
            background: "radial-gradient(circle, rgba(6,182,212,0.18) 0%, rgba(16,185,129,0.06) 60%, transparent 100%)",
          }}
        />

        {/* Subtle diagonal volumetric light ray */}
        <div 
          className="absolute top-0 right-0 w-[60%] h-[80%] opacity-[0.03]"
          style={{
            background: "linear-gradient(135deg, rgba(34,211,238,0.4) 0%, rgba(52,211,153,0) 65%)",
          }}
        />
        
        {/* Subtle grid pattern for enterprise texture */}
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.02]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center relative z-10">
        
        {/* Left Column: Bold Typography & Personal Branding */}
        <div className="lg:col-span-6 flex flex-col items-start text-left space-y-5 select-none w-full">
          
          {/* Small pill badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-xl shadow-sm hover:border-primary/30 transition-all duration-300"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
            </span>
            <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-accent font-mono">
              HI, I'M RAKESH KUMAR
            </span>
          </motion.div>

          {/* Large Bold Modern Typography Heading */}
          <motion.div
            variants={headingContainer}
            initial="hidden"
            animate="show"
            className="flex flex-col items-start space-y-1.5 w-full"
          >
            <div className="overflow-hidden py-0.5 w-full">
              <motion.h1
                variants={headingRow}
                className="text-3xl xs:text-4xl sm:text-5xl lg:text-[3.2rem] xl:text-[4rem] font-black tracking-tight leading-[1.05] bg-clip-text text-transparent bg-gradient-to-r from-emerald-600 to-teal-500 font-sans uppercase"
              >
                MERN STACK
              </motion.h1>
            </div>

            <div className="overflow-hidden py-0.5 w-full">
              <motion.h1
                variants={headingRow}
                className="text-3xl xs:text-4xl sm:text-5xl lg:text-[3.2rem] xl:text-[4rem] font-black tracking-tight leading-[1.05] text-cream font-sans uppercase"
              >
                DEVELOPER &
              </motion.h1>
            </div>

            <div className="overflow-hidden py-0.5 w-full">
              <motion.h1
                variants={headingRow}
                className="text-3xl xs:text-4xl sm:text-5xl lg:text-[3.2rem] xl:text-[4rem] font-black tracking-tight leading-[1.05] text-cream font-sans uppercase"
              >
                AI ENGINEER
              </motion.h1>
            </div>

            {/* Editorial Serif Subtitle */}
            <div className="overflow-hidden py-2 w-full font-serif">
              <motion.span
                variants={headingRow}
                className="block text-xl xs:text-2xl sm:text-3xl lg:text-[2rem] xl:text-[2.4rem] font-normal leading-[1.15] bg-clip-text text-transparent bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-500 italic tracking-normal"
              >
                Building AI-Powered Digital Experiences
              </motion.span>
            </div>
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="text-sm sm:text-base text-sage leading-relaxed font-sans max-w-lg"
          >
            I build scalable MERN applications, AI-powered platforms, and intelligent digital products using React, Node.js, Express, MongoDB, and Machine Learning.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto pt-4"
          >
            {/* Explore Work Primary Button */}
            <button
              onClick={() => handleScrollToSection('projects')}
              className="group w-full sm:w-auto px-8 py-4.5 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-teal-500 hover:to-cyan-500 text-white font-bold text-xs uppercase tracking-widest transition-all duration-300 hover:-translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-emerald-500/20 hover:shadow-cyan-500/30 min-h-[44px]"
            >
              <span>Explore Work</span>
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </button>
            
            {/* View Resume Secondary Button */}
            <a
              href="https://drive.google.com/file/d/1_8Uv786SJkCCJbZNI_5BE26kOE1rFCiO/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4.5 rounded-full bg-cardbg border border-border-subtle hover:border-border-strong text-cream font-bold text-xs uppercase tracking-widest transition-all duration-300 hover:-translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer shadow-sm min-h-[44px]"
            >
              <FileText size={13} className="text-emerald-500" />
              <span>View Resume</span>
            </a>
          </motion.div>

        </div>

        {/* Right Column: Floating 3D AI Orb + Glass Metric Cards */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 w-full flex justify-center mt-6 lg:mt-0 relative"
        >
          <JobMatcherShowcase />
        </motion.div>

      </div>
    </section>
  );
}
