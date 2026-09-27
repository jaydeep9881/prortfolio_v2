import { useState, useEffect } from 'react';
import { ArrowUp, Clock, Sparkles } from 'lucide-react';
import config from '../data/config';

export default function Footer() {
  const [time, setTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="mt-28 border-t border-white/10 bg-slate-950/80 backdrop-blur-2xl py-12 px-4 sm:px-6 relative z-10">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left: Branding & Tagline */}
        <div className="text-center md:text-left">
          <div className="font-display font-black text-xl text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-highlight tracking-wider">
            {config.hero.name.toUpperCase()}
          </div>
          <p className="text-xs font-mono text-slate-400 mt-1">
            FULL-STACK SOFTWARE ENGINEER • JAVA • SPRING BOOT • REACT.JS • PUNE, INDIA
          </p>
        </div>

        {/* Center: Live Los Santos Clock */}
        <div className="flex items-center gap-2.5 px-4 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-xs font-mono">
          <Clock className="w-3.5 h-3.5 text-primary" />
          <span className="text-slate-400">LOS SANTOS LOCAL:</span>
          <span className="text-white font-bold tracking-widest">{time || '12:00:00 PM'}</span>
        </div>

        {/* Right: Scroll to top */}
        <div className="flex items-center gap-4">
          <button
            onClick={scrollToTop}
            className="btn-luxury-secondary text-xs py-2 px-4 flex items-center gap-1.5"
            aria-label="Scroll to top"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="w-3.5 h-3.5 text-primary" />
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-slate-500">
        <div>
          © {new Date().getFullYear()} {config.site.author}. ALL RIGHTS RESERVED.
        </div>
        <div className="flex items-center gap-1.5 text-primary/80">
          <Sparkles className="w-3 h-3" />
          <span>INSPIRED BY GRAND THEFT AUTO V // LOS SANTOS EDITION</span>
        </div>
      </div>
    </footer>
  );
}
