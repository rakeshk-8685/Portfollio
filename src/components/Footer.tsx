import { Mail, Heart } from 'lucide-react';
import { Github, Linkedin } from './Icons';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="relative bg-transparent border-t border-border-strong py-8 md:py-10 lg:py-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Brand */}
        <div className="flex flex-col items-center md:items-start gap-2">
          <a 
            href="#home" 
            onClick={handleLogoClick}
            className="flex items-center gap-2 font-mono font-bold text-lg tracking-tight text-cream group"
          >
            <div className="relative flex items-center justify-center w-7 h-7 rounded-lg overflow-hidden group-hover:rotate-12 transition-transform duration-300">
              <img src="/logo.png" alt="RK Logo" className="w-full h-full object-cover" />
            </div>
            <span className="text-cream">
              Rakesh<span className="text-accent font-sans font-extrabold">.</span>
            </span>
          </a>
          <p className="text-xs text-sage/60 font-sans mt-1">
            MCA Student | MERN Stack Developer & AI Engineer
          </p>
        </div>

        {/* Links */}
        <div className="flex flex-col items-center gap-4">
          <div className="flex gap-5 text-sage/70">
            <a href="https://github.com/rakeshk-8685" target="_blank" rel="noopener noreferrer" className="hover:text-cream transition-colors cursor-pointer" aria-label="GitHub">
              <Github size={18} />
            </a>
            <a href="https://linkedin.com/in/rakesh8kumar" target="_blank" rel="noopener noreferrer" className="hover:text-cream transition-colors cursor-pointer" aria-label="LinkedIn">
              <Linkedin size={18} />
            </a>
            <a href="mailto:rakeshkr8685@gmail.com" className="hover:text-cream transition-colors cursor-pointer" aria-label="Email">
              <Mail size={18} />
            </a>
          </div>
          <p className="text-[11px] text-sage/40 font-sans flex items-center gap-1 select-none">
            Designed & Built with <Heart size={10} className="text-primary animate-pulse" /> by Rakesh &copy; {currentYear}
          </p>
        </div>

      </div>
    </footer>
  );
}
