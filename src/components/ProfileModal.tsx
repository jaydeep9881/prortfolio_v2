import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Palette,
  Eye,
  Sliders,
  X,
  RotateCcw,
  Sparkles,
  Layers,
  Image,
  Type,
  FileDown,
} from 'lucide-react';
import {
  useTheme,
  THEMES,
  ThemeId,
  TextSize,
  WALLPAPERS,
  BgOverlayMode,
  CARD_STYLES,
  VisibleSections,
} from '../context/ThemeContext';
import config from '../data/config';

export default function ProfileModal() {
  const {
    theme,
    setTheme,
    textSize,
    setTextSize,
    bgEffects,
    setBgEffects,
    bgOverlay,
    setBgOverlay,
    wallpaper,
    setWallpaper,
    profileOpen,
    setProfileOpen,
    cardStyle,
    setCardStyle,
    showProfileCard,
    toggleProfileCard,
    visibleSections,
    toggleSectionVisibility,
    resetSectionVisibility,
  } = useTheme();

  const [customUrl, setCustomUrl] = useState('');
  const [customError, setCustomError] = useState('');

  if (!profileOpen) return null;

  const handleApplyCustomUrl = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customUrl.trim()) return;
    try {
      new URL(customUrl.trim());
      setWallpaper(customUrl.trim());
      setCustomError('');
    } catch {
      setCustomError('Please enter a valid HTTP/HTTPS image URL');
    }
  };

  // Unique theme list for buttons (deduplicating vice-ocean alias)
  const themeKeys: ThemeId[] = [
    'los-santos',
    'vice-neon',
    'pacific-azure',
    'emerald-luxury',
    'vice-dark',
    'vice-light',
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[90] flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        {/* Backdrop Blur */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setProfileOpen(false)}
          className="fixed inset-0 bg-black/80 backdrop-blur-xl"
        />

        {/* Modal Window (Luxury Glass Control Center) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-2xl glass-dock border border-white/10 rounded-3xl shadow-2xl overflow-hidden z-10 my-8 text-white backdrop-blur-3xl"
        >
          {/* Header Bar */}
          <div className="border-b border-white/10 px-6 py-4 flex items-center justify-between bg-white/[0.02]">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-primary/20 border border-primary/40 flex items-center justify-center text-primary">
                <Sliders className="w-4 h-4" />
              </div>
              <div>
                <h2 className="font-display font-extrabold text-base sm:text-lg tracking-tight text-white uppercase">
                  PORTFOLIO CUSTOMIZER &amp; PROFILE HUD
                </h2>
                <p className="text-[11px] font-mono text-slate-400">
                  GTA V LOS SANTOS LUXURY EDITION
                </p>
              </div>
            </div>
            <button
              onClick={() => setProfileOpen(false)}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 border border-transparent hover:border-white/10 transition-all font-mono text-xs flex items-center gap-1"
            >
              <span>ESC</span>
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
            {/* Character Header Card */}
            <div className="flex flex-col sm:flex-row items-center gap-5 p-4 rounded-2xl bg-white/[0.03] border border-white/10">
              <div className="relative w-20 h-20 sm:w-24 sm:h-24 flex-shrink-0 rounded-2xl border-2 border-primary/60 overflow-hidden shadow-lg">
                <img
                  src={config.hero.profileImage}
                  alt={config.hero.name}
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute top-0 right-0 bg-primary text-black font-mono text-[9px] font-extrabold px-1.5 py-0.5 rounded-bl">
                  LVL 99
                </div>
              </div>

              <div className="flex-1 text-center sm:text-left space-y-1">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 font-mono text-[11px] font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  STATUS: AVAILABLE FOR HIRE
                </div>
                <h3 className="font-display text-2xl font-extrabold text-white">
                  {config.hero.name}
                </h3>
                <p className="text-primary font-mono font-medium text-xs">
                  {config.hero.role} • Savitribai Phule Pune University
                </p>
                <p className="text-slate-400 text-xs pt-0.5 font-mono">
                  Java, Spring Boot, React.js, Django, PostgreSQL
                </p>
              </div>
            </div>

            {/* 1. BLUE OVERLAY REMOVAL / ADJUSTMENT SECTION */}
            <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10">
              <div className="flex items-center justify-between mb-2">
                <label className="font-display text-sm font-bold text-white tracking-wide flex items-center gap-2">
                  <Eye className="w-4 h-4 text-primary" />
                  <span>BACKGROUND BLUE OVERLAY LAYER</span>
                </label>
                <span className="text-xs font-mono font-bold text-primary">
                  CURRENT: {bgOverlay.toUpperCase()}
                </span>
              </div>
              <p className="text-xs text-slate-300 mb-4 font-normal">
                Remove the blue overlay layer to view the background image in 100% natural, crisp, original daylight colors!
              </p>

              <div className="grid grid-cols-3 gap-2.5">
                {(
                  [
                    {
                      id: 'none',
                      label: 'OFF (Clear Image)',
                      desc: '0% Blue tint layer (Natural wallpaper)',
                    },
                    {
                      id: 'subtle',
                      label: 'Subtle Scrim',
                      desc: 'Minimal dark edge vignette',
                    },
                    {
                      id: 'tinted',
                      label: 'Themed Tint',
                      desc: 'Full atmospheric colored overlay',
                    },
                  ] as Array<{ id: BgOverlayMode; label: string; desc: string }>
                ).map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => setBgOverlay(opt.id)}
                    className={`p-3 text-left rounded-xl border transition-all duration-200 ${
                      bgOverlay === opt.id
                        ? 'border-primary bg-primary/20 text-white shadow-lg shadow-primary/20'
                        : 'border-white/10 bg-white/[0.02] text-slate-300 hover:border-white/20 hover:text-white'
                    }`}
                  >
                    <div className="font-mono text-xs font-bold">{opt.label}</div>
                    <div className="text-[10px] text-slate-400 mt-1 line-clamp-1">{opt.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* 2. BACKGROUND IMAGE SELECTION (FROM INTERNET & LOCAL) */}
            <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10">
              <div className="flex items-center justify-between mb-2">
                <label className="font-display text-sm font-bold text-white tracking-wide flex items-center gap-2">
                  <Image className="w-4 h-4 text-primary" />
                  <span>BACKGROUND WALLPAPER (INTERNET &amp; LOCAL)</span>
                </label>
                <span className="text-xs font-mono text-slate-400">
                  {WALLPAPERS.length} PRESETS
                </span>
              </div>
              <p className="text-xs text-slate-300 mb-4 font-normal">
                Select from authentic 1080p &amp; 4K GTA V Los Santos wallpapers or enter any custom image URL from the internet.
              </p>

              {/* Wallpaper Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-4">
                {WALLPAPERS.map((wp) => {
                  const isSelected = wallpaper === wp.url;
                  return (
                    <button
                      key={wp.id}
                      onClick={() => setWallpaper(wp.url)}
                      className={`group relative overflow-hidden rounded-xl border text-left transition-all duration-200 ${
                        isSelected
                          ? 'border-primary ring-2 ring-primary/60 shadow-lg shadow-primary/30'
                          : 'border-white/10 opacity-75 hover:opacity-100 hover:border-white/30'
                      }`}
                    >
                      <div className="h-20 sm:h-24 w-full bg-slate-950 overflow-hidden relative">
                        <img
                          src={wp.thumbnail}
                          alt={wp.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          loading="lazy"
                        />
                        {isSelected && (
                          <div className="absolute inset-0 bg-primary/20 backdrop-blur-xs flex items-center justify-center">
                            <span className="font-mono text-[10px] font-bold text-white bg-black/80 px-2 py-0.5 rounded border border-primary">
                              ACTIVE ✓
                            </span>
                          </div>
                        )}
                      </div>
                      <div className="p-2 bg-slate-950/80">
                        <div className="font-mono text-[10px] font-semibold text-slate-200 line-clamp-1">
                          {wp.name}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Custom Internet URL Input */}
              <form onSubmit={handleApplyCustomUrl} className="space-y-2">
                <label className="block text-[11px] font-mono text-slate-300 uppercase">
                  ENTER CUSTOM IMAGE URL FROM THE INTERNET:
                </label>
                <div className="flex gap-2">
                  <input
                    type="url"
                    value={customUrl}
                    onChange={(e) => setCustomUrl(e.target.value)}
                    placeholder="https://example.com/wallpaper.jpg"
                    className="input-luxury text-xs py-2 flex-1"
                  />
                  <button
                    type="submit"
                    className="btn-luxury-primary text-xs py-2 px-4 whitespace-nowrap"
                  >
                    APPLY URL
                  </button>
                </div>
                {customError && <p className="text-rose-400 text-xs font-mono">{customError}</p>}
              </form>
            </div>

            {/* 3. HERO PROFILE CARD DESIGN SELECTOR (GTA V HUD STYLES) */}
            <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10">
              <div className="flex items-center justify-between mb-2">
                <label className="font-display text-sm font-bold text-white tracking-wide flex items-center gap-2">
                  <Layers className="w-4 h-4 text-primary" />
                  <span>HERO PROFILE CARD DESIGN (HUD STYLE)</span>
                </label>
                <span className="text-xs font-mono font-bold text-primary uppercase">
                  ACTIVE: {CARD_STYLES.find((c) => c.id === cardStyle)?.name}
                </span>
              </div>
              <p className="text-xs text-slate-300 mb-4 font-normal">
                Switch between 4 authentic GTA V styled card designs, from tactical heist dossier to character wheel or San Andreas ID.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {CARD_STYLES.map((c) => {
                  const isSelected = cardStyle === c.id;
                  return (
                    <button
                      key={c.id}
                      onClick={() => setCardStyle(c.id)}
                      className={`text-left p-3.5 rounded-xl border transition-all duration-200 flex items-start gap-3 relative ${
                        isSelected
                          ? 'border-primary bg-primary/20 shadow-lg shadow-primary/20 ring-1 ring-primary'
                          : 'border-white/10 bg-white/[0.02] hover:border-white/30 hover:bg-white/[0.05]'
                      }`}
                    >
                      <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center text-primary flex-shrink-0 mt-0.5">
                        <Sparkles className="w-4 h-4 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-1">
                          <span className="font-display font-bold text-sm text-white truncate">
                            {c.name}
                          </span>
                          <span className="font-mono text-[9px] text-primary bg-primary/20 px-1.5 py-0.5 rounded border border-primary/30 whitespace-nowrap font-semibold">
                            {c.badge}
                          </span>
                        </div>
                        <p className="text-xs text-slate-300 mt-1 line-clamp-2 font-normal">
                          {c.description}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4. PAGE DISPLAY & SHOW/HIDE CONTROLS */}
            <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10">
              <div className="flex items-center justify-between mb-2">
                <label className="font-display text-sm font-bold text-white tracking-wide flex items-center gap-2">
                  <Eye className="w-4 h-4 text-primary" />
                  <span>PAGE DISPLAY &amp; SHOW / HIDE OPTIONS</span>
                </label>
                <button
                  onClick={resetSectionVisibility}
                  className="text-xs font-mono text-primary hover:underline flex items-center gap-1 font-semibold"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>RESET ALL TO VISIBLE</span>
                </button>
              </div>
              <p className="text-xs text-slate-300 mb-4 font-normal">
                Customize your page by showing or hiding the hero profile card or any section.
              </p>

              {/* Hero Card Visibility Toggle */}
              <div className="flex items-center justify-between p-3.5 rounded-xl bg-white/[0.02] border border-white/10 mb-3">
                <div>
                  <div className="font-display font-bold text-sm text-white">
                    HERO PROFILE CARD (DOSSIER / HUD)
                  </div>
                  <div className="text-xs text-slate-400 mt-0.5">
                    {showProfileCard
                      ? 'Visible on page (click to hide for full panoramic GTA V wallpaper)'
                      : 'Hidden from page (pure cinematic Los Santos wallpaper view)'}
                  </div>
                </div>
                <button
                  onClick={toggleProfileCard}
                  className={`px-3 py-1.5 rounded-lg font-mono text-xs font-bold border transition-colors ${
                    showProfileCard
                      ? 'border-emerald-500/40 bg-emerald-500/20 text-emerald-400'
                      : 'border-amber-500/40 bg-amber-500/20 text-amber-300'
                  }`}
                >
                  {showProfileCard ? 'VISIBLE [ON]' : 'HIDDEN [OFF]'}
                </button>
              </div>

              {/* Section Visibility Chips */}
              <div>
                <span className="block text-[11px] font-mono text-slate-400 mb-2 uppercase">
                  TOGGLE PAGE SECTIONS VISIBILITY:
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {(
                    [
                      { key: 'experience', label: 'Experience Missions' },
                      { key: 'skills', label: 'Skills Arsenal' },
                      { key: 'projects', label: 'Projects & Heists' },
                      { key: 'learning', label: 'Certifications' },
                      { key: 'about', label: 'Dossier Bio' },
                      { key: 'contact', label: 'Contact Terminal' },
                    ] as Array<{ key: keyof VisibleSections; label: string }>
                  ).map((sec) => {
                    const isVisible = visibleSections[sec.key];
                    return (
                      <button
                        key={sec.key}
                        onClick={() => toggleSectionVisibility(sec.key)}
                        className={`p-2.5 rounded-xl text-left border text-xs font-mono transition-all duration-200 flex items-center justify-between ${
                          isVisible
                            ? 'border-primary/50 bg-primary/15 text-white'
                            : 'border-white/10 bg-black/40 text-slate-500 line-through'
                        }`}
                      >
                        <span className="truncate">{sec.label}</span>
                        <span className="font-bold text-[11px] ml-1">
                          {isVisible ? '✓' : '✕'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* 5. THEME COLOR PALETTE */}
            <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10">
              <div className="flex items-center justify-between mb-3">
                <label className="font-display text-sm font-bold text-white tracking-wide flex items-center gap-2">
                  <Palette className="w-4 h-4 text-primary" />
                  <span>THEME COLOR PALETTE</span>
                </label>
                <span className="text-xs text-primary font-mono font-bold">
                  ACTIVE: {THEMES[theme]?.name}
                </span>
              </div>
              <p className="text-xs text-slate-300 mb-4 font-normal">
                Curated high-contrast luxury palettes designed for GTA V Los Santos scenery.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {themeKeys.map((themeKey) => {
                  const t = THEMES[themeKey];
                  const isSelected = theme === themeKey;
                  return (
                    <button
                      key={themeKey}
                      onClick={() => setTheme(themeKey)}
                      className={`text-left p-3.5 rounded-xl border transition-all duration-200 flex items-start gap-3 relative ${
                        isSelected
                          ? 'border-primary bg-primary/20 shadow-lg shadow-primary/20 ring-1 ring-primary'
                          : 'border-white/10 bg-white/[0.02] hover:border-white/30 hover:bg-white/[0.05]'
                      }`}
                    >
                      {/* Modern Luxury Visual Swatch */}
                      <div
                        className="w-10 h-10 rounded-xl p-1 border border-white/15 flex items-center justify-center shrink-0 shadow-inner mt-0.5"
                        style={{
                          background: `linear-gradient(135deg, ${t.colors.surfaceCard}, ${t.colors.surface})`,
                        }}
                      >
                        <div
                          className="w-7 h-7 rounded-lg shadow-sm flex items-center justify-center border border-white/20"
                          style={{
                            background: `linear-gradient(135deg, ${t.colors.primary}, ${t.colors.accent})`,
                          }}
                        >
                          <Sparkles className="w-3.5 h-3.5 text-black/80" />
                        </div>
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-1">
                          <span className="font-display font-bold text-sm text-white">
                            {t.name}
                          </span>
                          {isSelected ? (
                            <span className="font-mono text-[9px] text-primary bg-primary/20 px-1.5 py-0.5 rounded border border-primary/40 font-bold">
                              ACTIVE
                            </span>
                          ) : (
                            <span className="font-mono text-[9px] text-slate-400 bg-white/5 px-1.5 py-0.5 rounded border border-white/10 font-medium">
                              {t.badge}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-300 mt-1 font-normal leading-relaxed">
                          {t.description}
                        </p>
                        {/* Color Swatch Dots */}
                        <div className="flex gap-1.5 mt-2.5">
                          <span
                            className="w-4 h-4 rounded-full border border-white/30 shadow-sm"
                            style={{ backgroundColor: t.colors.primary }}
                            title="Primary Color"
                          />
                          <span
                            className="w-4 h-4 rounded-full border border-white/30 shadow-sm"
                            style={{ backgroundColor: t.colors.accent }}
                            title="Accent Color"
                          />
                          <span
                            className="w-4 h-4 rounded-full border border-white/30 shadow-sm"
                            style={{ backgroundColor: t.colors.highlight }}
                            title="Highlight Color"
                          />
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 6. ADJUSTABLE TEXT SIZING */}
            <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10">
              <div className="flex items-center justify-between mb-3">
                <label className="font-display text-sm font-bold text-white tracking-wide flex items-center gap-2">
                  <Type className="w-4 h-4 text-primary" />
                  <span>ADJUSTABLE TEXT SIZING</span>
                </label>
                <span className="text-xs text-slate-400 font-mono">
                  CURRENT: {textSize.toUpperCase()}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {(
                  [
                    { id: 'normal', label: 'Regular', scale: '100%' },
                    { id: 'large', label: 'Large', scale: '110%' },
                    { id: 'xlarge', label: 'Extra Large', scale: '120%' },
                  ] as Array<{ id: TextSize; label: string; scale: string }>
                ).map((size) => (
                  <button
                    key={size.id}
                    onClick={() => setTextSize(size.id)}
                    className={`py-3 px-2 rounded-xl border text-center transition-all duration-200 ${
                      textSize === size.id
                        ? 'border-primary bg-primary/20 text-white font-bold'
                        : 'border-white/10 bg-white/[0.02] text-slate-400 hover:border-white/30 hover:text-white'
                    }`}
                  >
                    <div className="font-display font-semibold text-sm">{size.label}</div>
                    <div className="font-mono text-xs text-primary font-bold">{size.scale}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Ambient Parallax Effects Toggle */}
            <div className="flex items-center justify-between p-4 rounded-2xl bg-white/[0.02] border border-white/10">
              <div>
                <div className="font-display font-bold text-sm text-white">
                  Parallax &amp; Motion Drift
                </div>
                <div className="text-xs text-slate-400">
                  Subtle mouse-tracking background movement
                </div>
              </div>
              <button
                onClick={() => setBgEffects(!bgEffects)}
                className={`px-3.5 py-1.5 rounded-lg font-mono text-xs font-bold border transition-colors ${
                  bgEffects
                    ? 'border-emerald-500/40 bg-emerald-500/20 text-emerald-400'
                    : 'border-white/10 bg-black/40 text-slate-500'
                }`}
              >
                {bgEffects ? 'ENABLED' : 'DISABLED'}
              </button>
            </div>

            {/* Actions Footer */}
            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={config.contact.resumeUrl}
                download
                className="flex-1 min-w-[140px] btn-luxury-primary text-center text-xs py-3 flex items-center justify-center gap-1.5"
              >
                <FileDown className="w-4 h-4" />
                <span>DOWNLOAD RESUME / CV</span>
              </a>
              <button
                onClick={() => setProfileOpen(false)}
                className="btn-luxury-secondary px-7 py-3 text-xs"
              >
                SAVE &amp; CLOSE
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
