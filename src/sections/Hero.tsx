import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Send,
  SlidersHorizontal,
  Eye,
  Copy,
  Check,
  GraduationCap,
  Code2,
  Server,
  Layers,
  Terminal,
  Zap,
} from 'lucide-react';
import config from '../data/config';
import { useTheme } from '../context/ThemeContext';
import HeroProfileCard from '../components/HeroProfileCard';
import { playHoverBlip, playNavClick, playActionSuccess } from '../utils/audio';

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
    if (themeContext?.soundEnabled) playActionSuccess(0.05);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="home" className="pt-20 sm:pt-28 pb-16 relative">
      <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Column: Headline & Intro */}
        <div
          className={`transition-all duration-500 ${
            showCard ? 'lg:col-span-7' : 'lg:col-span-12'
          }`}
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            {/* Top Eyebrow Badge Pill */}
            <div className="flex flex-wrap items-center gap-3 mb-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-xl shadow-lg">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="font-mono text-xs font-semibold text-slate-200 tracking-wider">
                  LOS SANTOS EDITION // FULL-STACK ARCHITECT
                </span>
              </div>

              {themeContext && (
                <button
                  type="button"
                  onClick={() => {
                    if (themeContext.soundEnabled) playNavClick(0.04);
                    themeContext.setRecruiterOpen(true);
                  }}
                  onMouseEnter={() => {
                    if (themeContext.soundEnabled) playHoverBlip(0.015);
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/40 text-amber-300 hover:bg-amber-500/25 font-mono text-xs font-bold transition-all duration-200 shadow-md group"
                >
                  <Zap className="w-3.5 h-3.5 text-amber-400 group-hover:scale-110 transition-transform" />
                  <span>60S RECRUITER SPEED-RUN [R]</span>
                </button>
              )}

              {themeContext && !showCard && (
                <button
                  onClick={themeContext.toggleProfileCard}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/15 border border-primary/40 text-primary hover:bg-primary/25 font-mono text-xs font-semibold transition-all duration-200 shadow-md"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>SHOW PROFILE CARD</span>
                </button>
              )}
            </div>

            {/* Massive Hero Name with Dynamic Luxury Gradient */}
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-display font-black tracking-tight text-white mb-4 drop-shadow-[0_8px_24px_rgba(0,0,0,0.8)]">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-highlight">
                {h.name}
              </span>
            </h1>

            {/* Role Title & Tech Stack Pills */}
            <div className="flex flex-wrap items-center gap-2.5 mb-6">
              <span className="font-display text-xl sm:text-2xl font-bold text-white tracking-wide">
                {h.role}
              </span>
              <div className="flex flex-wrap items-center gap-1.5">
                {['Java', 'Spring Boot', 'React.js', 'Django', 'PostgreSQL'].map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-0.5 rounded-lg bg-white/[0.05] border border-white/10 text-xs font-mono text-slate-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Tagline / Narrative */}
            <div className="relative mb-8 max-w-2xl">
              <div className="glass-card p-5 sm:p-6 border-l-4 border-l-primary">
                <p className="text-base sm:text-lg text-slate-200 leading-relaxed font-normal">
                  {h.tagline}
                </p>
              </div>
            </div>

            {/* Action Buttons Row */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-8">
              <a
                href="#projects"
                onClick={() => {
                  if (themeContext?.soundEnabled) playNavClick(0.04);
                }}
                className="btn-luxury-primary text-xs sm:text-sm px-6 py-3.5 flex items-center gap-2"
              >
                <span>EXPLORE WORK</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                onClick={() => {
                  if (themeContext?.soundEnabled) playNavClick(0.04);
                }}
                className="btn-luxury-secondary text-xs sm:text-sm px-6 py-3.5 flex items-center gap-2"
              >
                <Send className="w-4 h-4 text-primary" />
                <span>START CONVERSATION</span>
              </a>



              {themeContext && (
                <button
                  onClick={() => {
                    if (themeContext.soundEnabled) playNavClick(0.04);
                    themeContext.setProfileOpen(true);
                  }}
                  onMouseEnter={() => {
                    if (themeContext.soundEnabled) playHoverBlip(0.015);
                  }}
                  className="px-4 py-3.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-primary/50 text-slate-200 font-mono text-xs font-semibold transition-all duration-200 flex items-center gap-2 shadow-lg"
                >
                  <SlidersHorizontal className="w-4 h-4 text-primary" />
                  <span>THEMES &amp; HUD</span>
                </button>
              )}

              {themeContext && showCard && (
                <button
                  onClick={themeContext.toggleProfileCard}
                  title="Hide profile card to admire full GTA V wallpaper"
                  className="px-3.5 py-3.5 rounded-xl bg-black/40 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white font-mono text-xs transition-all duration-200 flex items-center gap-1.5"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">HIDE CARD</span>
                </button>
              )}
            </div>

            {/* Quick Contact & Verified Credentials Pill */}
            <div className="pt-6 border-t border-white/10 flex flex-wrap items-center gap-4 text-xs font-mono">
              <button
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 text-slate-200 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] px-3.5 py-2 rounded-xl border border-white/10 hover:border-primary/40 transition-all duration-200 shadow-sm"
              >
                <span className="text-primary">@</span>
                <span>{config.contact.email}</span>
                <span className="text-[10px] bg-primary/20 text-primary border border-primary/30 px-1.5 py-0.5 rounded-md font-bold flex items-center gap-1">
                  {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  {copied ? 'COPIED' : 'COPY'}
                </span>
              </button>

              <span className="text-slate-600 hidden sm:inline">•</span>

              <div className="flex items-center gap-2 text-slate-300 bg-white/[0.03] px-3 py-1.5 rounded-xl border border-white/5">
                <GraduationCap className="w-4 h-4 text-primary" />
                <span>SAVITRIBAI PHULE PUNE UNIVERSITY (M.Sc. CS)</span>
              </div>
            </div>

            {/* When Card is Hidden: Render 3-Card Bento Metric Display */}
            {!showCard && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="grid sm:grid-cols-3 gap-4 mt-10"
              >
                <div className="glass-card p-5 border-l-4 border-l-primary">
                  <div className="flex items-center gap-2 text-primary font-mono text-xs font-bold uppercase mb-1">
                    <Server className="w-4 h-4" />
                    <span>BACKEND ARCHITECTURE</span>
                  </div>
                  <div className="font-display text-xl font-bold text-white">
                    Spring Boot &amp; Microservices
                  </div>
                  <p className="text-xs text-slate-400 mt-1">
                    High-throughput RESTful APIs, Spring Security &amp; Hibernate ORM.
                  </p>
                </div>

                <div className="glass-card p-5 border-l-4 border-l-accent">
                  <div className="flex items-center gap-2 text-accent font-mono text-xs font-bold uppercase mb-1">
                    <Code2 className="w-4 h-4" />
                    <span>MODERN FRONTEND</span>
                  </div>
                  <div className="font-display text-xl font-bold text-white">
                    React.js &amp; Interactive UI
                  </div>
                  <p className="text-xs text-slate-400 mt-1">
                    Responsive component systems, Tailwind CSS, &amp; Framer Motion.
                  </p>
                </div>

                <div className="glass-card p-5 border-l-4 border-l-highlight">
                  <div className="flex items-center gap-2 text-highlight font-mono text-xs font-bold uppercase mb-1">
                    <Layers className="w-4 h-4" />
                    <span>INDUSTRY EXPERIENCE</span>
                  </div>
                  <div className="font-display text-xl font-bold text-white">
                    1.5+ Years Internships
                  </div>
                  <p className="text-xs text-slate-400 mt-1">
                    Bizmo Technologies &amp; A2Z Infotech production deployments.
                  </p>
                </div>
              </motion.div>
            )}
          </motion.div>
        </div>

        {/* Right Column: Character Card (5 cols) - Conditionally Rendered */}
        {showCard && (
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92 }}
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
