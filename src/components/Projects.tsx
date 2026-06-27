import { ExternalLink, Sparkles } from 'lucide-react';
import { Github } from './Icons';
import { motion } from 'framer-motion';
import TechIcon from './TechIcon';

const PROJECTS = [
  {
    title: "JobMatcher AI",
    description: "AI-powered resume matchmaking and lexical ATS scoring system.",
    image: "/jobmatcher_ui.png",
    tech: ["React", "Node.js", "MongoDB", "FastAPI", "Python"],
    github: "https://github.com/rakeshk-8685",
    live: "https://github.com/rakeshk-8685"
  },
  {
    title: "Galgotias Telegram Bot",
    description: "Automated scraper and dispatcher for immediate announcements.",
    image: "/telegram_bot_ui.png",
    tech: ["Python", "Telegram API", "BeautifulSoup"],
    github: "https://github.com/rakeshk-8685",
    live: "https://github.com/rakeshk-8685"
  },
  {
    title: "E-Commerce Platform",
    description: "Full-stack MERN Application with secure authorization and Stripe.",
    image: "/ecommerce_ui.png",
    tech: ["React", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    github: "https://github.com/rakeshk-8685",
    live: "https://github.com/rakeshk-8685"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="relative py-10 md:py-14 lg:py-16 bg-transparent border-b border-border-subtle overflow-hidden">
      {/* Background accents */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div 
          style={{ background: 'radial-gradient(circle, rgba(16, 185, 129, 0.02) 0%, transparent 70%)' }}
          className="absolute top-[20%] right-[5%] w-[450px] h-[450px] rounded-full" 
        />
        <div className="absolute left-1/3 top-0 bottom-0 w-px bg-border-subtle/[0.04]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">

        {/* Title */}
        <div className="text-left max-w-3xl mb-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-[9px] font-bold uppercase tracking-widest text-accent font-mono">
            <Sparkles size={10} />
            <span>Product Registry</span>
          </div>
          <h3 className="text-3xl sm:text-5xl font-bold text-cream leading-tight font-display uppercase tracking-wide">
            FEATURED PROJECTS
          </h3>
          <div className="w-16 h-[2px] bg-gradient-to-r from-primary to-accent rounded-full" />
        </div>

        {/* 3-Column Grid Gallery Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {PROJECTS.map((project) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -6 }}
              className="glass-card rounded-[24px] border border-border-subtle hover:border-accent/40 overflow-hidden flex flex-col h-full group hover:shadow-2xl hover:shadow-primary/5 transition-all duration-300"
            >
              {/* Image Container with Zoom effect */}
              <div className="relative aspect-[16/10] overflow-hidden bg-inputbg">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 opacity-80 group-hover:opacity-100"
                  loading="lazy"
                />

                {/* Soft black gradient overlay over screenshot */}
                <div className="absolute inset-0 bg-gradient-to-t from-darkbg/95 via-darkbg/10 to-transparent pointer-events-none" />
              </div>

              {/* Card Contents */}
              <div className="p-6 flex flex-col flex-grow justify-between space-y-5 text-left">

                <div className="space-y-2">
                  {/* Title & One-line Description */}
                  <h4 className="text-xl font-bold text-cream group-hover:text-accent font-display uppercase tracking-wide transition-colors duration-300">
                    {project.title}
                  </h4>
                  <p className="text-sm text-sage leading-relaxed font-sans min-h-[40px]">
                    {project.description}
                  </p>
                </div>

                {/* Tech stack badges */}
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((chip) => (
                    <span
                      key={chip}
                      className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg bg-cardbg border border-border-subtle text-[10px] font-mono text-sage hover:border-accent/40 transition-colors duration-200"
                    >
                      <TechIcon name={chip} size={11} />
                      <span>{chip}</span>
                    </span>
                  ))}
                </div>

                {/* Foot Action links */}
                <div className="flex items-center justify-between pt-4 border-t border-border-strong text-sage/80 hover:text-cream text-xs font-semibold">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 hover:text-primary transition-colors cursor-pointer"
                  >
                    <Github size={14} />
                    <span>Source</span>
                  </a>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 hover:text-primary transition-colors cursor-pointer"
                  >
                    <ExternalLink size={14} />
                    <span>Live Demo</span>
                  </a>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
