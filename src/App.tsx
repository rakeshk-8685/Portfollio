import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import MouseSpotlight from './components/MouseSpotlight';
import PortfolioBackground from './components/PortfolioBackground';

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      if (saved === 'dark' || saved === 'light') return saved;
      const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      return systemPrefersDark ? 'dark' : 'light';
    }
    return 'dark';
  });

  useEffect(() => {
    if (theme === 'light') {
      document.documentElement.setAttribute('data-theme', 'light');
      localStorage.setItem('theme', 'light');
    } else {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('theme', 'dark');
    }
  }, [theme]);

  return (
    <div className="min-h-screen bg-darkbg text-sage relative font-sans overflow-x-hidden selection:bg-primary/30 selection:text-white">
      {/* Premium Full-Page Background */}
      <PortfolioBackground theme={theme} />

      {/* Tactile film noise overlay */}
      <div className="noise-overlay" />

      {/* Interactive Cursor Spotlight Glow */}
      <MouseSpotlight />

      {/* Startup Header Navigation */}
      <Navbar theme={theme} setTheme={setTheme} />

      {/* Main SaaS Sections */}
      <main className="w-full relative z-10">
        {/* Hero Banner Section */}
        <Hero />

        {/* Value Splitter */}
        <div className="h-px bg-gradient-to-r from-transparent via-white/5 to-transparent max-w-7xl mx-auto" />

        {/* Biography Section */}
        <About />

        {/* Value Splitter */}
        <div className="h-px bg-gradient-to-r from-transparent via-white/5 to-transparent max-w-7xl mx-auto" />

        {/* Skills Stack Matrix */}
        <Skills />

        {/* Value Splitter */}
        <div className="h-px bg-gradient-to-r from-transparent via-white/5 to-transparent max-w-7xl mx-auto" />

        {/* Experience Timelines */}
        <Experience />

        {/* Value Splitter */}
        <div className="h-px bg-gradient-to-r from-transparent via-white/5 to-transparent max-w-7xl mx-auto" />

        {/* Product Releases Gallery */}
        <Projects />

        {/* Value Splitter */}
        <div className="h-px bg-gradient-to-r from-transparent via-white/5 to-transparent max-w-7xl mx-auto" />

        {/* Request Integration Channel */}
        <Contact />
      </main>

      {/* Footer copyright */}
      <Footer />
    </div>
  );
}


