import React, { useState } from 'react';
import { Mail, MapPin, Send, CheckCircle, AlertCircle, Phone } from 'lucide-react';
import { Github, Linkedin } from './Icons';
import { motion, AnimatePresence } from 'framer-motion';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('error');
      return;
    }
    
    setStatus('sending');
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
    }, 2000);
  };

  return (
    <section id="contact" className="relative py-10 md:py-14 lg:py-16 bg-transparent border-b border-border-subtle overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-left max-w-3xl mb-8 md:mb-10 space-y-3">
          <h3 className="text-3xl sm:text-5xl font-light text-cream leading-tight font-serif italic tracking-tight">
            Establish Connection
          </h3>
          <div className="w-16 h-[2px] bg-gradient-to-r from-primary to-accent rounded-full" />
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-5xl mx-auto items-stretch">
          
          {/* Left Side: Contact Information Cards */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6 text-left">
            <div className="space-y-4">
              <h4 className="text-2xl font-bold text-cream tracking-wide font-display uppercase">
                Request Integration
              </h4>
              <p className="text-sm sm:text-base text-sage leading-relaxed font-sans">
                Open to discussions about engineering placements, contract projects, or architecture consultancies. Submit your parameters here.
              </p>
            </div>

            {/* Info Items */}
            <div className="space-y-3.5 w-full">
              <div className="flex items-center gap-3.5 p-3.5 sm:p-4 rounded-2xl sm:rounded-[2rem] bg-cardbg border border-border-subtle shadow-sm w-full overflow-hidden">
                <div className="p-3 bg-primary/10 border border-primary/20 text-accent rounded-xl shrink-0">
                  <Mail size={18} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[9px] text-sage/60 font-semibold tracking-wider uppercase font-mono">Routing Endpoint</p>
                  <a 
                    href="mailto:rakeshkr8685@gmail.com" 
                    className="text-xs sm:text-sm font-semibold text-cream hover:text-accent transition-colors font-mono truncate max-w-[150px] xs:max-w-none block"
                    title="rakeshkr8685@gmail.com"
                  >
                    rakeshkr8685@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3.5 p-3.5 sm:p-4 rounded-2xl sm:rounded-[2rem] bg-cardbg border border-border-subtle shadow-sm w-full overflow-hidden">
                <div className="p-3 bg-primary/10 border border-primary/20 text-accent rounded-xl shrink-0">
                  <Phone size={18} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[9px] text-sage/60 font-semibold tracking-wider uppercase font-mono">Telecom Line</p>
                  <a href="tel:8226988306" className="text-xs sm:text-sm font-semibold text-cream hover:text-accent transition-colors font-mono block">
                    +91 8226988306
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3.5 p-3.5 sm:p-4 rounded-2xl sm:rounded-[2rem] bg-cardbg border border-border-subtle shadow-sm w-full overflow-hidden">
                <div className="p-3 bg-primary/10 border border-primary/20 text-accent rounded-xl shrink-0">
                  <MapPin size={18} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[9px] text-sage/60 font-semibold tracking-wider uppercase font-mono">Operations Zone</p>
                  <p className="text-xs sm:text-sm font-semibold text-cream font-sans block">
                    Greater Noida, India
                  </p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="space-y-3">
              <p className="text-xs text-sage/60 font-bold uppercase tracking-widest font-mono">
                Brand Registries
              </p>
              <div className="flex gap-4">
                <a 
                  href="https://github.com/rakeshk-8685" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-cardbg border border-border-subtle hover:border-accent/45 text-sage hover:text-cream transition-all cursor-pointer hover:-translate-y-1 shadow-sm"
                >
                  <Github size={18} />
                </a>
                <a 
                  href="https://linkedin.com/in/rakesh8kumar" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-cardbg border border-border-subtle hover:border-accent/45 text-sage hover:text-cream transition-all cursor-pointer hover:-translate-y-1 shadow-sm"
                >
                  <Linkedin size={18} />
                </a>
              </div>
            </div>
          </div>

          {/* Right Side: Message Form */}
          <div className="lg:col-span-7">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="glass-card p-6 sm:p-8 rounded-[2rem] border border-border-subtle relative h-full flex flex-col justify-center shadow-lg"
            >
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-1.5 text-left">
                  <label htmlFor="name" className="text-[10px] text-sage/70 font-bold uppercase tracking-wider font-mono">
                    Sender Parameter [Name]
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    disabled={status === 'sending'}
                    className="w-full px-4 py-3 bg-inputbg border border-border-strong rounded-xl focus:border-accent focus:ring-1 focus:ring-accent/20 text-cream font-sans text-sm outline-none transition-all placeholder:text-sage/40"
                    placeholder="e.g. Recruiter Lead"
                    required
                  />
                </div>

                <div className="space-y-1.5 text-left">
                  <label htmlFor="email" className="text-[10px] text-sage/70 font-bold uppercase tracking-wider font-mono">
                    Sender Parameter [Email]
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    disabled={status === 'sending'}
                    className="w-full px-4 py-3 bg-inputbg border border-border-strong rounded-xl focus:border-accent focus:ring-1 focus:ring-accent/20 text-cream font-sans text-sm outline-none transition-all placeholder:text-sage/40"
                    placeholder="e.g. contact@company.com"
                    required
                  />
                </div>

                <div className="space-y-1.5 text-left">
                  <label htmlFor="message" className="text-[10px] text-sage/70 font-bold uppercase tracking-wider font-mono">
                    Payload Context [Message]
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    disabled={status === 'sending'}
                    className="w-full px-4 py-3 bg-inputbg border border-border-strong rounded-xl focus:border-accent focus:ring-1 focus:ring-accent/20 text-cream font-sans text-sm outline-none transition-all resize-none placeholder:text-sage/40"
                    placeholder="Outline your requirements, positions, or projects..."
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="w-full py-3.5 rounded-full bg-gradient-to-r from-primary to-accent hover:from-accent hover:to-primary text-slate-950 font-bold text-xs uppercase tracking-wider transition-all shadow-md shadow-primary/10 hover:shadow-accent/20 hover:-translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75"
                >
                  {status === 'sending' ? (
                    <>
                      <div className="w-4 h-4 rounded-full border-2 border-slate-950/30 border-t-slate-950 animate-spin" />
                      <span>Transmitting payload...</span>
                    </>
                  ) : (
                    <>
                      <Send size={12} />
                      <span>Transmit Message</span>
                    </>
                  )}
                </button>
              </form>

              {/* Status Overlay */}
              <AnimatePresence>
                {status === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="absolute inset-0 bg-darkbg/95 backdrop-blur-sm rounded-[2rem] flex flex-col items-center justify-center p-6 text-center z-25"
                  >
                    <CheckCircle className="text-accent mb-4 animate-bounce" size={40} />
                    <h5 className="text-lg font-bold text-cream mb-2">Payload Transmitted</h5>
                    <p className="text-xs text-sage max-w-sm mb-6 leading-relaxed">
                      Thank you. Connection parameters have been successfully received and queue initialized.
                    </p>
                    <button
                      onClick={() => setStatus('idle')}
                      className="px-4 py-2 rounded-full bg-cardbg border border-border-subtle hover:bg-primary/10 text-cream font-bold text-xs uppercase transition-all cursor-pointer"
                    >
                      New Transmission
                    </button>
                  </motion.div>
                )}

                {status === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="absolute inset-0 bg-darkbg/95 backdrop-blur-sm rounded-[2rem] flex flex-col items-center justify-center p-6 text-center z-25"
                  >
                    <AlertCircle className="text-red-400 mb-4" size={40} />
                    <h5 className="text-lg font-bold text-cream mb-2">Parameter Mismatch</h5>
                    <p className="text-xs text-sage max-w-sm mb-6 leading-relaxed">
                      Please check the input arguments. Name, email, and message properties must be populated.
                    </p>
                    <button
                      onClick={() => setStatus('idle')}
                      className="px-4 py-2 rounded-full bg-cardbg border border-border-subtle hover:bg-primary/10 text-cream font-bold text-xs uppercase transition-all cursor-pointer"
                    >
                      Re-Validate
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
