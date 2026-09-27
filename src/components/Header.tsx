import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Layers,
  Palette,
  Eye,
  EyeOff,
  FileDown,
  Menu,
  X,
  Sparkles,
} from 'lucide-react';
import config from '../data/config';
import { useTheme } from '../context/ThemeContext';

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
  const cycleTheme = () => {
    if (themeContext) {
      themeContext.cycleTheme();
    } else if (propSetTheme) {
      propSetTheme(activeTheme === 'vice-light' || activeTheme === 'light' ? 'vice-dark' : 'vice-light');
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
      <div className="max-w-6xl mx-auto glass-dock rounded-2xl px-4 sm:px-5 py-2.5 flex items-center justify-between shadow-2xl">
        {/* Left: Brand Monogram & Status */}
        <div className="flex items-center gap-3">
          <a
            href="#home"
            className="group flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xl p-1"
          >
            {/* Ambient Pulsing Brand Symbol */}
            <div className="relative w-8 h-8 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg shadow-primary/30 group-hover:scale-105 transition-transform duration-300">
              <Sparkles className="w-4 h-4 text-white animate-pulse" />
              <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-black" />
            </div>

            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="font-display font-extrabold text-base sm:text-lg tracking-tight text-white group-hover:text-primary transition-colors">
                  {config.site.title}
                </span>
                <span className="hidden xl:inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-[10px] font-mono text-emerald-400 font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  AVAILABLE
                </span>
              </div>
              <span className="font-mono text-[9px] uppercase tracking-widest text-slate-400 -mt-0.5 hidden sm:block">
                LOS SANTOS // {themeContext?.currentThemeConfig.name || 'FULL-STACK'}
              </span>
            </div>
          </a>
        </div>

        {/* Center: Desktop Navigation Pills */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-1 bg-white/[0.03] border border-white/[0.06] rounded-full px-2 py-1">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-slate-300 hover:text-white hover:bg-white/[0.08] px-3 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Modern Luxury Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Profile Card Visibility Toggle */}
          {themeContext && (
            <button
              onClick={themeContext.toggleProfileCard}
              title={`Profile Card: ${themeContext.showProfileCard ? 'VISIBLE' : 'HIDDEN'} (Click to toggle)`}
              aria-label="Toggle profile card visibility"
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-xs font-mono font-medium transition-all duration-200 ${
                themeContext.showProfileCard
                  ? 'border-primary/40 bg-primary/10 text-primary hover:bg-primary/20'
                  : 'border-slate-700 bg-black/40 text-slate-400 hover:text-slate-200'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span className="hidden md:inline text-[11px]">
                CARD: {themeContext.showProfileCard ? 'ON' : 'OFF'}
              </span>
            </button>
          )}

          {/* Background Tint Toggle (Removes Blue / Color Layer) */}
          {themeContext && (
            <button
              onClick={themeContext.toggleBgOverlay}
              title={`Wallpaper Tint: ${themeContext.bgOverlay.toUpperCase()} (Click to toggle)`}
              aria-label="Toggle background overlay"
              className={`hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-xs font-mono font-medium transition-all duration-200 ${
                themeContext.bgOverlay === 'none'
                  ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20'
                  : 'border-white/10 bg-white/[0.04] text-slate-300 hover:bg-white/[0.08]'
              }`}
            >
              {themeContext.bgOverlay === 'none' ? (
                <Eye className="w-3.5 h-3.5" />
              ) : (
                <EyeOff className="w-3.5 h-3.5" />
              )}
              <span className="hidden md:inline text-[11px]">
                {themeContext.bgOverlay === 'none' ? 'PURE BG' : 'TINTED'}
              </span>
            </button>
          )}

          {/* Theme Switcher Button */}
          <button
            aria-label="Toggle theme"
            title={`Active Theme: ${themeContext?.currentThemeConfig.name || activeTheme} (Click to cycle)`}
            onClick={cycleTheme}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-white/10 bg-white/[0.04] hover:bg-white/[0.08] hover:border-primary/50 text-slate-200 transition-all duration-200 text-xs font-mono"
          >
            <Palette className="w-3.5 h-3.5 text-primary" />
            <span
              className="w-2 h-2 rounded-full border border-white/40 shadow-xs"
              style={{
                backgroundColor: themeContext?.currentThemeConfig.colors.primary || '#f59e0b',
              }}
            />
            <span className="hidden md:inline text-[11px] font-semibold text-slate-200 tracking-wide">
              {themeContext?.currentThemeConfig.badge || 'THEME'}
            </span>
          </button>

          {/* Resume Download CTA */}
          <a
            href={config.contact.resumeUrl}
            download
            className="btn-luxury-primary text-[11px] py-1.5 px-3.5 flex items-center gap-1.5 shadow-md"
          >
            <FileDown className="w-3.5 h-3.5" />
            <span>RESUME</span>
          </a>

          {/* Profile / HUD Settings Trigger */}
          {themeContext && (
            <button
              onClick={() => themeContext.setProfileOpen(true)}
              title="Open Theme & Settings HUD"
              aria-label="Open Agent Profile"
              className="relative p-0.5 rounded-xl border-2 border-primary/50 hover:border-primary hover:scale-105 transition-all duration-200 overflow-hidden"
            >
              <img
                src={config.hero.profileImage}
                alt="Jaydeep Profile"
                className="w-7 h-7 object-cover rounded-lg"
              />
            </button>
          )}

          {/* Mobile Drawer Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
            className="lg:hidden p-1.5 rounded-xl text-slate-300 hover:text-white border border-white/10 hover:border-white/20 transition-colors"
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

            <div className="pt-3 border-t border-white/10 flex items-center justify-between">
              <span className="text-xs font-mono text-slate-400">THEME SETTINGS</span>
              {themeContext && (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    themeContext.setProfileOpen(true);
                  }}
                  className="text-xs font-bold text-primary hover:underline flex items-center gap-1"
                >
                  <Palette className="w-3.5 h-3.5" />
                  CUSTOMIZE THEME &amp; HUD
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
