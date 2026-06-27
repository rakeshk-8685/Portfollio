import { useState } from 'react';
import { Calendar, Sparkles, Terminal, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import TechIcon from './TechIcon';

const EXPERIENCES = [
  {
    index: "01",
    year: "2025",
    type: "AI & Systems Research",
    title: "AI & NLP Systems Engineering",
    organization: "Independent & Research Focus",
    duration: "Oct 2025 – Present",
    description: "Designed and engineered NLP-driven vector parsing pipelines and cosine matchmaking structures. Built FastAPI microservices to scrape PDF resumes and suggest missing tech stack chips dynamically.",
    skills: ["Python", "FastAPI", "NLP", "Vector Similarity", "React.js", "Node.js"],
    metrics: [
      { value: "94.8%", label: "Match Accuracy" },
      { value: "120ms", label: "API Latency" },
      { value: "FastAPI", label: "Core Engine" }
    ]
  },
  {
    index: "02",
    year: "2025",
    type: "Professional Training",
    title: "Java Full Stack Trainee",
    organization: "Wipro Limited",
    duration: "Jul 2025 – Oct 2025",
    description: "Completed comprehensive enterprise-scale development courses. Coded robust object-oriented CRUD applications, multithreaded connection managers, and clean code handlers with JDBC APIs.",
    skills: ["Java", "OOP principles", "JDBC", "Spring Boot", "Git", "SQL"],
    metrics: [
      { value: "120+", label: "Hours Coded" },
      { value: "Spring", label: "Boot Base" },
      { value: "Enterprise", label: "OOP Pattern" }
    ]
  },
  {
    index: "03",
    year: "2024",
    type: "Professional Experience",
    title: "Web Development Intern",
    organization: "Briztech Infosystems Pvt. Ltd.",
    duration: "Apr 2024 – Oct 2024",
    description: "Constructed responsive fluid containers to optimize page presentation for multiple screen displays. Refined and minified JS libraries, enhancing caching performance and reducing layout shift ratios.",
    skills: ["HTML5", "CSS3", "JavaScript", "UI-UX", "Performance"],
    metrics: [
      { value: "+15%", label: "Page Efficiency" },
      { value: "Mobile", label: "Fluid Grids" },
      { value: "UX Bug", label: "Resolutions" }
    ]
  },
  {
    index: "04",
    year: "2024",
    type: "Academic & Open Source",
    title: "Academic Systems & Open Source",
    organization: "Galgotias University / GitHub",
    duration: "2024 – 2025",
    description: "Developed scraping routines to retrieve university notice alerts. Engineered and programmed notification dispatcher modules that broadcast real-time announcements to student channels.",
    skills: ["Python", "BeautifulSoup", "Telegram API", "MongoDB", "Express", "JWT"],
    metrics: [
      { value: "1.2k+", label: "Active Students" },
      { value: "BeautifulSoup", label: "Scraper Engine" },
      { value: "Telegram", label: "Dispatcher API" }
    ]
  }
];

export default function Experience() {
  const [activeIdx, setActiveIdx] = useState(0);

  const handleScrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 90;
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
    <section id="experience" className="relative py-10 md:py-14 lg:py-16 bg-transparent border-b border-border-subtle overflow-hidden">
      {/* Background accents */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none">
        <div className="absolute left-1/4 top-0 bottom-0 w-px bg-border-subtle/[0.04]" />
        <div className="absolute left-3/4 top-0 bottom-0 w-px bg-border-subtle/[0.04]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-left max-w-3xl mb-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-[9px] font-bold uppercase tracking-widest text-accent font-mono">
            <Sparkles size={10} />
            <span>Timeline Register</span>
          </div>
          <h3 className="text-3xl sm:text-5xl font-bold text-cream leading-tight font-display uppercase tracking-wide">
            EXPERIENCE & CONTRIBUTIONS
          </h3>
          <div className="w-16 h-[2px] bg-gradient-to-r from-primary to-accent rounded-full" />
        </div>

        {/* Large Floating macOS Window Frame */}
        <div className="w-full rounded-[32px] border border-border-subtle bg-cardbg backdrop-blur-[20px] shadow-2xl shadow-black/25 overflow-hidden min-h-[500px] grid grid-cols-1 lg:grid-cols-12 relative items-stretch">
          
          {/* LEFT PANEL (30% - Navigator Column) */}
          <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-border-subtle p-5 lg:p-6 flex flex-col justify-start text-left bg-black/[0.08] dark:bg-white/[0.01] w-full">
            
            <span className="text-[9px] font-mono font-bold tracking-widest text-sage/40 uppercase mb-3 pl-2">
              [NAVIGATOR REGISTER]
            </span>

            {/* Navigator items */}
            <div className="flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-x-visible no-scrollbar w-full pb-2 lg:pb-0 relative z-10">
              {EXPERIENCES.map((exp, idx) => {
                const isActive = activeIdx === idx;
                return (
                  <button
                    key={exp.title}
                    onMouseEnter={() => setActiveIdx(idx)}
                    onClick={() => setActiveIdx(idx)}
                    className="relative flex-shrink-0 w-[230px] lg:w-full p-3.5 rounded-2xl text-left transition-colors duration-300 group cursor-pointer focus:outline-none flex gap-3 items-center"
                  >
                    {/* Active sliding background indicator */}
                    {isActive && (
                      <motion.div
                        layoutId="activeExperienceNav"
                        className="absolute inset-0 bg-white/[0.04] border border-border-subtle rounded-2xl shadow-sm z-0"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}

                    <div className="relative z-10 flex items-center gap-3 w-full">
                      {/* Large Index Number */}
                      <span className={`text-xl font-mono font-bold transition-colors duration-300 ${
                        isActive ? 'text-accent' : 'text-sage/20 group-hover:text-sage/40'
                      }`}>
                        {exp.index}
                      </span>
                      
                      {/* Divider */}
                      <span className="h-6 w-px bg-border-subtle" />

                      {/* Header details */}
                      <div className="flex-1 min-w-0">
                        <span className="block text-[8px] font-mono text-sage/40 uppercase tracking-widest">
                          /{exp.year}
                        </span>
                        <h4 className={`text-xs font-semibold truncate transition-colors duration-300 ${
                          isActive ? 'text-cream font-bold font-display' : 'text-sage group-hover:text-cream'
                        }`}>
                          {exp.title}
                        </h4>
                        <span className="block text-[9px] text-sage/60 font-sans truncate">
                          {exp.organization}
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* RIGHT PANEL (70% - Detailed View Column) */}
          <div className="lg:col-span-8 p-5 sm:p-8 lg:p-10 flex flex-col justify-between items-start text-left min-h-[350px] sm:min-h-[400px] lg:min-h-auto relative w-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIdx}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="w-full flex flex-col justify-between h-full space-y-8"
              >
                {/* Main Content Header */}
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2.5 items-center justify-between">
                    <span className="text-[10px] font-mono font-bold tracking-wider text-accent uppercase bg-accent/10 px-2.5 py-0.5 rounded-full border border-accent/20">
                      {EXPERIENCES[activeIdx].type}
                    </span>

                    <div className="flex items-center gap-1.5 text-xs text-sage/60 font-mono">
                      <Calendar size={12} className="text-primary" />
                      <span>{EXPERIENCES[activeIdx].duration}</span>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <h4 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-cream font-display uppercase tracking-wide">
                      {EXPERIENCES[activeIdx].title}
                    </h4>
                    <p className="text-base font-semibold text-primary font-sans">
                      {EXPERIENCES[activeIdx].organization}
                    </p>
                  </div>

                  {/* Impact Summary narrative */}
                  <p className="text-sm sm:text-base text-sage leading-relaxed font-sans pt-2 max-w-2xl">
                    {EXPERIENCES[activeIdx].description}
                  </p>
                </div>

                {/* 3 Key Achievements Metrics Card Grid */}
                <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {EXPERIENCES[activeIdx].metrics.map((m) => (
                    <div 
                      key={m.label}
                      className="p-4 rounded-2xl bg-white/[0.01] border border-border-subtle hover:border-border-strong hover:bg-white/[0.02] flex flex-col justify-center text-left transition-all duration-300 hover:scale-[1.02] shadow-sm"
                    >
                      <span className="text-2xl lg:text-3xl font-extrabold text-cream font-mono tracking-tighter uppercase">
                        {m.value}
                      </span>
                      <span className="text-[9px] font-mono text-sage/40 tracking-wider uppercase mt-1">
                        {m.label}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Technology Stack Pills & View Action */}
                <div className="w-full pt-6 border-t border-border-subtle flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div className="space-y-2 text-left">
                    <span className="flex items-center gap-1.5 text-[8px] font-bold text-sage/40 uppercase tracking-widest font-mono">
                      <Terminal size={10} /> Associated Modules
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {EXPERIENCES[activeIdx].skills.map((skill) => (
                        <span
                          key={skill}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary/10 border border-primary/20 text-[9px] font-mono text-accent select-none hover:border-accent/40 transition-colors duration-200"
                        >
                          <TechIcon name={skill} size={11} className="text-accent" />
                          <span>{skill}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Optional View Project interaction */}
                  <button 
                    onClick={() => handleScrollToSection('projects')}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/[0.02] border border-border-subtle text-xs text-cream font-semibold hover:text-primary hover:border-primary/20 hover:bg-primary/5 transition-all duration-300 cursor-pointer self-end sm:self-auto shrink-0 group/btn"
                  >
                    <span>View Project</span>
                    <ArrowRight size={12} className="text-sage group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
