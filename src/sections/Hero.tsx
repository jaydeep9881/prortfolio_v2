import { useState } from 'react';
import { motion } from 'framer-motion';
import config from '../data/config';
import { useTheme } from '../context/ThemeContext';
import HeroProfileCard from '../components/HeroProfileCard';

export default function Hero() {
  const h = config.hero;
  const [copied, setCopied] = useState(false);

  let themeContext;
  try {
    themeContext = useTheme();
  } catch {
    themeContext = null;
  }

  const showCard = themeContext ? themeContext.showProfileCard : true;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(config.contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="home" className="pt-20 sm:pt-28 pb-16 relative">
      <div className="grid lg:grid-cols-12 gap-10 items-center">
        {/* Left Column: Mission Brief & Heading */}
        <div
          className={`transition-all duration-500 ${
            showCard ? 'lg:col-span-7' : 'lg:col-span-10 xl:col-span-9'
          }`}
        >
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            {/* GTA-style Mission Callout Tag & Quick Card Toggle */}
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-black/60 border-l-4 border-primary text-primary font-hud text-xs sm:text-sm font-bold tracking-widest shadow-md">
                <span className="w-2 h-2 rounded-full bg-accent animate-ping" />
                <span>CURRENT OBJECTIVE: HIRE FULL-STACK DEVELOPER</span>
              </div>

              {/* Show/Hide Card Button when hidden */}
              {themeContext && !showCard && (
                <button
                  onClick={themeContext.toggleProfileCard}
                  className="px-3 py-1 bg-primary/20 hover:bg-primary/40 border border-primary text-accent hover:text-white font-hud text-xs font-bold transition-all flex items-center gap-1.5 shadow-lg"
                >
                  <span>🪪</span>
                  <span>SHOW PROFILE CARD</span>
                </button>
              )}
            </div>

            {/* Massive Hero Name with Dynamic Theme Tokens */}
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-display font-black tracking-tight text-white mb-3 drop-shadow-[0_4px_12px_rgba(0,0,0,0.85)]">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-highlight">
                {h.name}
              </span>
            </h1>

            {/* Role Title with Theme Tokens */}
            <div className="font-hud text-xl sm:text-2xl font-bold text-accent tracking-wider mb-5 flex items-center gap-3 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
              <span className="text-primary">⚡</span>
              <span>{h.role}</span>
              <span className="hidden sm:inline text-xs font-mono text-gray-300 font-normal">
                [Java • Spring Boot • React • Django]
              </span>
            </div>

            {/* Tagline */}
            <p className="text-base sm:text-lg text-gray-100 light:text-slate-800 mb-8 leading-relaxed max-w-2xl font-normal drop-shadow-[0_2px_6px_rgba(0,0,0,0.85)] bg-black/30 p-3 border-l-2 border-accent/40 backdrop-blur-sm">
              {h.tagline}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <a
                href="#contact"
                className="gta-button-primary text-xs sm:text-sm px-6 py-3"
              >
                START MISSION (CONTACT)
              </a>

              <a
                href="#projects"
                className="gta-button-secondary text-xs sm:text-sm px-6 py-3"
              >
                VIEW ARSENAL (PROJECTS)
              </a>

              {themeContext && (
                <button
                  onClick={() => themeContext.setProfileOpen(true)}
                  className="px-4 py-3 bg-surface/90 hover:bg-primary/20 border border-primary/60 hover:border-accent text-accent font-hud text-xs font-bold transition-all flex items-center gap-2 shadow-lg"
                >
                  <span>⚙️</span>
                  <span>THEMES &amp; HUD</span>
                </button>
              )}

              {/* Quick Card Toggle Button */}
              {themeContext && showCard && (
                <button
                  onClick={themeContext.toggleProfileCard}
                  title="Hide profile card to admire full GTA V wallpaper"
                  className="px-3 py-3 bg-black/60 hover:bg-white/10 border border-white/20 text-gray-300 hover:text-white font-hud text-xs transition-all flex items-center gap-1.5"
                >
                  <span>👁️ HIDE CARD</span>
                </button>
              )}
            </div>

            {/* Quick Agent Contact Bar */}
            <div className="mt-8 pt-6 border-t border-primary/30 flex flex-wrap items-center gap-4 text-xs font-hud">
              <button
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 text-accent hover:text-white bg-black/60 hover:bg-primary/30 px-3 py-1.5 border border-primary/40 transition-colors shadow-sm"
              >
                <span>📧 {config.contact.email}</span>
                <span className="text-[10px] bg-primary text-black px-1 font-bold">
                  {copied ? 'COPIED!' : 'COPY'}
                </span>
              </button>

              <span className="text-gray-400 hidden sm:inline">•</span>
              <span className="text-gray-200 flex items-center gap-1.5 drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                SAVITRIBAI PHULE PUNE UNIVERSITY
              </span>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Character Card (5 cols) - Conditionally Rendered */}
        {showCard && (
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.6 }}
              className="w-full max-w-sm"
            >
              <HeroProfileCard onHide={themeContext?.toggleProfileCard} />
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
}
