import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Palette,
  FileDown,
  Menu,
  X,
  Sliders,
  Sun,
  Moon,
  Monitor,
  Terminal,
  Zap,
} from 'lucide-react';
import config from '../data/config';
import { useTheme } from '../context/ThemeContext';
import BrandMonogram from './BrandMonogram';
import { playHoverBlip, playNavClick } from '../utils/audio';

type HeaderProps = {
  theme?: string;
  setTheme?: (_t: any) => void;
};

export default function Header({ theme: propTheme, setTheme: propSetTheme }: HeaderProps) {
  let themeContext;
  try {
    themeContext = useTheme();
  } catch {
    themeContext = null;
  }

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeTheme = themeContext?.theme || propTheme || 'los-santos';
  const handleToggleThemeMode = () => {
    if (themeContext?.soundEnabled) playNavClick(0.04);
    if (themeContext) {
      themeContext.cycleMode();
    } else if (propSetTheme) {
      propSetTheme(activeTheme === 'vice-light' || activeTheme === 'light' ? 'vice-dark' : 'vice-light');
    }
  };

  const handleCycleThemeColor = () => {
    if (themeContext?.soundEnabled) playNavClick(0.04);
    if (themeContext) {
      themeContext.cycleTheme();
    }
  };

  const allNavLinks = [
    { label: 'EXPERIENCE', href: '#experience', id: 'experience' as const },
    { label: 'SKILLS', href: '#skills', id: 'skills' as const },
    { label: 'PROJECTS', href: '#projects', id: 'projects' as const },
    { label: 'LEARNING', href: '#learning', id: 'learning' as const },
    { label: 'ABOUT', href: '#about', id: 'about' as const },
    { label: 'CONTACT', href: '#contact', id: 'contact' as const },
  ];

  const navLinks = allNavLinks.filter(
    (link) => !themeContext || themeContext.visibleSections[link.id]
  );

  return (
    <header className="sticky top-3 z-50 px-3 sm:px-6 transition-all duration-300">
      <div className="max-w-6xl mx-auto glass-dock rounded-2xl px-3.5 sm:px-5 py-2.5 flex items-center justify-between shadow-2xl gap-3">
        {/* Left: Brand Monogram & Status */}
        <div className="flex items-center gap-3 min-w-0 shrink-0">
          <a
            href="#home"
            className="group flex items-center gap-2.5 sm:gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xl p-1"
          >
            {/* Custom Unique Insignia Monogram */}
            <BrandMonogram />

            <div className="flex flex-col justify-center min-w-0">
              <span className="font-display font-black text-base sm:text-lg tracking-tight text-white group-hover:text-primary transition-colors leading-none">
                {config.site.title}
              </span>
              <span className="font-mono text-[9px] uppercase tracking-wider text-slate-400 leading-tight mt-0.5 truncate whitespace-nowrap hidden sm:block">
                LOS SANTOS // FULL-STACK ARCHITECT
              </span>
            </div>
          </a>
        </div>

        {/* Center: Desktop Navigation Pills */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-1 bg-white/[0.03] border border-white/[0.06] rounded-full px-2 py-1 shrink-0">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onMouseEnter={() => {
                if (themeContext?.soundEnabled) playHoverBlip(0.012);
              }}
              onClick={() => {
                if (themeContext?.soundEnabled) playNavClick(0.03);
              }}
              className="text-slate-300 hover:text-white hover:bg-white/[0.08] px-3 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Modern Luxury Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Appearance Mode Quick Toggle (Light / Dark / System Auto) */}
          <button
            aria-label="Toggle theme"
            title={`Appearance: ${themeContext?.mode ? themeContext.mode.toUpperCase() : 'AUTO'} (Click to cycle Light / Dark / Auto)`}
            onClick={handleToggleThemeMode}
            className="flex items-center justify-center p-2 rounded-xl border border-white/10 bg-white/[0.04] hover:bg-white/[0.08] hover:border-primary/50 text-slate-200 transition-all duration-200 shrink-0"
          >
            {themeContext?.mode === 'light' ? (
              <Sun className="w-3.5 h-3.5 text-amber-400" />
            ) : themeContext?.mode === 'dark' ? (
              <Moon className="w-3.5 h-3.5 text-sky-400" />
            ) : (
              <Monitor className="w-3.5 h-3.5 text-primary" />
            )}
          </button>

          {/* Theme Color Palette Quick Switcher */}
          {themeContext && (
            <button
              aria-label="Cycle theme color"
              title={`Color Palette: ${themeContext.currentThemeConfig.name} (Click to cycle)`}
              onClick={handleCycleThemeColor}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-white/10 bg-white/[0.04] hover:bg-white/[0.08] hover:border-primary/50 text-slate-200 transition-all duration-200 text-xs font-mono shrink-0"
            >
              <Palette className="w-3.5 h-3.5 text-primary" />
              <span
                className="w-2 h-2 rounded-full border border-white/40 shadow-xs"
                style={{
                  backgroundColor:
                    themeContext.effectiveMode === 'light'
                      ? themeContext.currentThemeConfig.lightColors.primary
                      : themeContext.currentThemeConfig.colors.primary,
                }}
              />
              <span className="hidden sm:inline text-[11px] font-semibold text-slate-200 tracking-wide">
                {themeContext.currentThemeConfig.badge}
              </span>
            </button>
          )}

          {/* Resume Download CTA */}
          <a
            href={config.contact.resumeUrl}
            download
            onClick={() => {
              if (themeContext?.soundEnabled) playNavClick(0.04);
            }}
            className="btn-luxury-primary text-[11px] py-1.5 px-3 sm:px-3.5 flex items-center gap-1.5 shadow-md shrink-0"
          >
            <FileDown className="w-3.5 h-3.5" />
            <span>RESUME</span>
          </a>

          {/* Profile / Customizer HUD Trigger */}
          {themeContext && (
            <button
              onClick={() => {
                if (themeContext.soundEnabled) playNavClick(0.04);
                themeContext.setProfileOpen(true);
              }}
              onMouseEnter={() => {
                if (themeContext.soundEnabled) playHoverBlip(0.015);
              }}
              title="Open Portfolio Customizer & Profile HUD"
              aria-label="Open Customizer HUD"
              className="shrink-0 flex items-center gap-1.5 p-1 pl-2.5 pr-1 rounded-xl border border-primary/40 bg-primary/10 hover:bg-primary/20 text-white transition-all duration-200 group"
            >
              <div className="flex items-center gap-1">
                <Sliders className="w-3.5 h-3.5 text-primary group-hover:rotate-90 transition-transform duration-300" />
                <span className="font-mono text-[10px] sm:text-[11px] font-bold text-primary tracking-wide">
                  HUD
                </span>
              </div>
              <div className="w-6 h-6 rounded-lg overflow-hidden border border-primary/50 shrink-0 bg-slate-900">
                <img
                  src={config.hero.profileImage}
                  alt="Jaydeep Profile"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </button>
          )}

          {/* Mobile Drawer Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
            className="lg:hidden p-1.5 rounded-xl text-slate-300 hover:text-white border border-white/10 hover:border-white/20 transition-colors shrink-0"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="lg:hidden mt-2 max-w-6xl mx-auto glass-dock rounded-2xl p-5 space-y-3 shadow-2xl border border-white/10"
          >
            <div className="grid grid-cols-2 gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 rounded-xl text-sm font-medium text-slate-200 hover:text-white hover:bg-white/10 transition-colors text-center"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="pt-3 border-t border-white/10 space-y-2">
              <span className="text-xs font-mono text-slate-400 block">TACTICAL INTELLIGENCE</span>
              <div className="grid grid-cols-2 gap-2">
                {themeContext && (
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      themeContext.setAiTerminalOpen(true);
                    }}
                    className="p-2 rounded-xl bg-primary/10 border border-primary/30 text-primary text-xs font-bold font-mono flex items-center justify-center gap-1.5"
                  >
                    <Terminal className="w-3.5 h-3.5" />
                    <span>AI HUD</span>
                  </button>
                )}
                {themeContext && (
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      themeContext.setRecruiterOpen(true);
                    }}
                    className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold font-mono flex items-center justify-center gap-1.5"
                  >
                    <Zap className="w-3.5 h-3.5" />
                    <span>SPEED-RUN</span>
                  </button>
                )}
              </div>
              {themeContext && (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    themeContext.setProfileOpen(true);
                  }}
                  className="w-full text-xs font-bold text-slate-300 hover:text-white p-2 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center gap-1.5 mt-2"
                >
                  <Palette className="w-3.5 h-3.5 text-primary" />
                  <span>CUSTOMIZE THEME &amp; HUD</span>
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
