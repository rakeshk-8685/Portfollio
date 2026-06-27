import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { Github } from './Icons';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

interface NavbarProps {
  theme: 'dark' | 'light';
  setTheme: (theme: 'dark' | 'light') => void;
}

function ThemeSwitch({ theme, setTheme }: NavbarProps) {
  const isLight = theme === 'light';
  return (
    <button
      onClick={() => setTheme(isLight ? 'dark' : 'light')}
      className="relative flex items-center justify-between w-14 h-8 p-1 rounded-full bg-cardbg border border-border-subtle hover:bg-cardbg-hover hover:border-border-strong cursor-pointer transition-all duration-300 select-none overflow-hidden shadow-inner"
      title={isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
    >
      {/* Sliding Toggle Knob */}
      <motion.div
        layout
        transition={{ type: 'spring', stiffness: 500, damping: 28 }}
        className="absolute w-6 h-6 rounded-full bg-primary shadow-sm"
        style={{
          left: isLight ? '28px' : '4px'
        }}
      />
      
      {/* Moon Icon */}
      <span className={`z-10 pl-1 flex items-center justify-center transition-colors duration-300 ${!isLight ? 'text-slate-950 font-bold' : 'text-sage/60'}`}>
        <Moon size={11} />
      </span>

      {/* Sun Icon */}
      <span className={`z-10 pr-1 flex items-center justify-center transition-colors duration-300 ${isLight ? 'text-slate-950 font-bold' : 'text-sage/60'}`}>
        <Sun size={11} />
      </span>
    </button>
  );
}

export default function Navbar({ theme, setTheme }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('about');
  
  // Magnetic button state
  const [magneticPosition, setMagneticPosition] = useState({ x: 0, y: 0 });

  const handleMagneticMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const { clientX, clientY, currentTarget } = e;
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    const x = clientX - (left + width / 2);
    const y = clientY - (top + height / 2);
    setMagneticPosition({ x: x * 0.35, y: y * 0.35 });
  };

  const handleMagneticLeave = () => {
    setMagneticPosition({ x: 0, y: 0 });
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = NAV_ITEMS.map(item => item.href.substring(1));
      let currentSection = sections[0];
      
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          // Offset to trigger when section reaches near top of screen
          if (rect.top <= 160 && rect.bottom >= 160) {
            currentSection = section;
            break;
          }
        }
      }
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    
    const element = document.getElementById(href.substring(1));
    if (element) {
      const offset = 90; // height of floating navbar + padding
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 right-0 z-50 px-4 py-3 sm:px-6 sm:py-4 flex justify-center w-full"
      >
        <div 
          className={`w-full max-w-7xl flex items-center justify-between px-6 py-3 rounded-full bg-navbg/60 border border-border-subtle backdrop-blur-xl shadow-2xl shadow-black/10 relative aurora-glow-nav transition-all duration-500 ${
            scrolled ? 'border-primary/10' : ''
          }`}
        >
          {/* Left Section: Logo RK. */}
          <a 
            href="#home" 
            onClick={(e) => {
              e.preventDefault();
              setIsOpen(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2.5 group cursor-pointer"
          >
            <div className="flex items-center justify-center w-8 h-8 rounded-xl overflow-hidden group-hover:rotate-12 group-hover:scale-110 transition-all duration-300">
              <img src="/logo.png" alt="RK Logo" className="w-full h-full object-cover" />
            </div>
            <span className="text-cream font-bold text-lg tracking-wider font-display select-none">
              RK<span className="text-emerald-400">.</span>
            </span>
          </a>

          {/* Center Section: Navigation Links */}
          <div className="hidden md:flex items-center gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.href.substring(1);
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="relative px-4 py-2.5 text-xs font-semibold uppercase tracking-wider transition-colors duration-300 group overflow-hidden"
                >
                  {/* Underline indicators */}
                  <span className="relative z-10 flex flex-col h-[15px] overflow-hidden">
                    <span className={`block transition-transform duration-300 ease-out group-hover:-translate-y-full ${isActive ? 'text-cream font-bold' : 'text-sage/80'}`}>
                      {item.label}
                    </span>
                    <span className="absolute left-0 top-full block transition-transform duration-300 ease-out group-hover:-translate-y-full text-primary font-bold">
                      {item.label}
                    </span>
                  </span>
                  
                  {isActive && (
                    <motion.div
                      layoutId="activeUnderline"
                      className="absolute bottom-1 left-4 right-4 h-[2px] bg-gradient-to-r from-emerald-400 to-teal-300 rounded-full shadow-[0_1px_8px_rgba(52,211,153,0.4)]"
                      transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                    />
                  )}
                </a>
              );
            })}
          </div>

          {/* Right Section: Actions */}
          <div className="hidden md:flex items-center gap-4">
            {/* Theme switcher */}
            <ThemeSwitch theme={theme} setTheme={setTheme} />

            {/* Resume button (glass style) */}
            <a
              href="https://drive.google.com/file/d/1_8Uv786SJkCCJbZNI_5BE26kOE1rFCiO/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-sage hover:text-cream bg-cardbg hover:bg-cardbg-hover border border-border-subtle hover:border-border-strong rounded-full transition-all duration-300 backdrop-blur-md cursor-pointer animate-pulse"
            >
              Resume
            </a>

            {/* GitHub icon button */}
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-sage hover:text-cream transition-colors cursor-pointer"
              aria-label="GitHub Profile"
            >
              <Github size={18} />
            </a>

            {/* Magnetic CTA Let's Talk */}
            <motion.a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              onMouseMove={handleMagneticMove}
              onMouseLeave={handleMagneticLeave}
              animate={{ x: magneticPosition.x, y: magneticPosition.y }}
              transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 0.1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-5 py-2.5 rounded-full bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-500 text-slate-950 font-bold text-xs uppercase tracking-widest cursor-pointer shadow-[0_0_20px_rgba(52,211,153,0.2)] hover:shadow-[0_0_25px_rgba(52,211,153,0.45)] transition-shadow duration-300 border border-emerald-400/20"
            >
              Let's Talk
            </motion.a>
          </div>

          {/* Mobile menu trigger */}
          <div className="flex md:hidden items-center gap-2">
            {/* Theme Switcher */}
            <ThemeSwitch theme={theme} setTheme={setTheme} />

            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-sage hover:text-cream transition-colors"
              aria-label="GitHub Profile"
            >
              <Github size={18} />
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-sage hover:text-cream rounded-lg hover:bg-white/5 focus:outline-none transition-colors cursor-pointer"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer Overlay & Panel */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-md z-45 md:hidden"
            />

            {/* Slide-in Menu Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 350, damping: 32 }}
              className="fixed top-0 right-0 bottom-0 w-[280px] xs:w-[320px] border-l border-border-subtle shadow-2xl z-50 flex flex-col p-6 md:hidden overflow-y-auto"
              style={{
                background: theme === 'light' ? 'rgba(248, 250, 252, 0.98)' : 'rgba(5, 8, 22, 0.98)',
                backdropFilter: 'blur(25px)',
                WebkitBackdropFilter: 'blur(25px)'
              }}
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between pb-5 border-b border-border-subtle mb-6">
                <a 
                  href="#home" 
                  onClick={(e) => {
                    e.preventDefault();
                    setIsOpen(false);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="flex items-center gap-2.5 group cursor-pointer"
                >
                  <div className="flex items-center justify-center w-7 h-7 rounded-lg overflow-hidden">
                    <img src="/logo.png" alt="RK Logo" className="w-full h-full object-cover" />
                  </div>
                  <span className="text-cream font-bold text-base tracking-wider font-display select-none">
                    RK<span className="text-emerald-400">.</span>
                  </span>
                </a>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 text-sage hover:text-cream rounded-lg hover:bg-white/5 focus:outline-none transition-colors cursor-pointer"
                  aria-label="Close menu"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Navigation items in Drawer */}
              <div className="flex flex-col gap-2">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.href.substring(1);
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      className={`py-3 px-4 rounded-xl flex items-center text-xs font-semibold uppercase tracking-wider transition-all duration-300 min-h-[44px] ${
                        isActive
                          ? 'bg-primary/10 text-primary font-bold border border-primary/20'
                          : 'text-sage hover:text-cream hover:bg-white/[0.03]'
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                })}
              </div>

              {/* Action Buttons at bottom of Drawer */}
              <div className="mt-auto pt-6 border-t border-border-subtle flex flex-col gap-3">
                <a
                  href="https://drive.google.com/file/d/1_8Uv786SJkCCJbZNI_5BE26kOE1rFCiO/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-center py-3.5 rounded-full bg-cardbg border border-border-subtle text-sage font-semibold text-xs tracking-wider uppercase hover:text-cream hover:bg-cardbg-hover transition-colors min-h-[44px] flex items-center justify-center cursor-pointer"
                >
                  Resume
                </a>
                <a
                  href="#contact"
                  onClick={(e) => handleNavClick(e, '#contact')}
                  className="text-center py-3.5 rounded-full bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 font-bold text-xs tracking-widest uppercase shadow-[0_0_15px_rgba(52,211,153,0.15)] min-h-[44px] flex items-center justify-center cursor-pointer"
                >
                  Let's Talk
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
