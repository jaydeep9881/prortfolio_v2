import { motion } from 'framer-motion';
import config from '../data/config';
import { useTheme } from '../context/ThemeContext';

interface HeroProfileCardProps {
  onHide?: () => void;
}

export default function HeroProfileCard({ onHide }: HeroProfileCardProps) {
  const h = config.hero;
  const { cardStyle, cycleCardStyle, toggleProfileCard } = useTheme();

  const handleHide = () => {
    if (onHide) onHide();
    else toggleProfileCard();
  };

  return (
    <div className="relative group w-full max-w-sm">
      {/* Dynamic Theme Glow Ring */}
      <div className="absolute -inset-1.5 bg-gradient-to-r from-primary via-accent to-highlight rounded-lg blur-md opacity-75 group-hover:opacity-100 transition duration-700 animate-pulse pointer-events-none" />

      {/* Render the selected Card Variant */}
      {cardStyle === 'dossier' && (
        <DossierCard h={h} onCycle={cycleCardStyle} onHide={handleHide} />
      )}
      {cardStyle === 'character-wheel' && (
        <CharacterWheelCard h={h} onCycle={cycleCardStyle} onHide={handleHide} />
      )}
      {cardStyle === 'license' && (
        <LicenseCard h={h} onCycle={cycleCardStyle} onHide={handleHide} />
      )}
      {cardStyle === 'compact-hud' && (
        <CompactHudCard h={h} onCycle={cycleCardStyle} onHide={handleHide} />
      )}
    </div>
  );
}

// -------------------------------------------------------------
// 1. CLASSIFIED HEIST DOSSIER (GTA V WANTED & TACTICAL HUD)
// -------------------------------------------------------------
function DossierCard({
  h,
  onCycle,
  onHide,
}: {
  h: typeof config.hero;
  onCycle: () => void;
  onHide: () => void;
}) {
  return (
    <div className="relative bg-surface/95 border-2 border-primary p-5 shadow-2xl backdrop-blur-xl">
      {/* Corner Tactical Brackets */}
      <div className="absolute top-1 left-1 text-primary text-[10px] font-mono leading-none select-none">
        [+]
      </div>
      <div className="absolute top-1 right-1 text-primary text-[10px] font-mono leading-none select-none">
        [+]
      </div>

      {/* Card HUD Header with GTA Wanted Level Stars */}
      <div className="flex items-center justify-between pb-3 mb-3 border-b border-primary/30 font-hud text-xs">
        <div className="flex flex-col">
          <span className="text-accent font-bold tracking-widest flex items-center gap-1.5">
            <span>FIB // CASE #LS-9881</span>
          </span>
          {/* GTA 5 Wanted Stars */}
          <div className="flex items-center gap-1 mt-0.5" title="Wanted Level: 5 Stars Full-Stack Master">
            {[1, 2, 3, 4, 5].map((star) => (
              <span
                key={star}
                className="text-amber-400 text-xs drop-shadow-[0_0_6px_rgba(251,191,36,0.8)] animate-pulse"
              >
                ★
              </span>
            ))}
            <span className="text-[9px] text-amber-300 font-mono font-bold ml-1">LVL 99</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-2 py-0.5 bg-green-500/20 text-green-400 border border-green-400/40 font-bold text-[11px]">
            ACTIVE // READY
          </span>
          <button
            onClick={onHide}
            title="Hide this card from page"
            aria-label="Hide profile card"
            className="p-1 text-gray-400 hover:text-white hover:bg-red-500/20 border border-transparent hover:border-red-400/40 transition-colors text-xs"
          >
            ✕
          </button>
        </div>
      </div>

      {/* Profile Image Frame with GTA V HUD Accents */}
      <div className="relative w-full h-72 sm:h-80 overflow-hidden border border-accent/50 bg-black">
        <img
          src={h.profileImage}
          alt={h.name}
          className="w-full h-full object-cover object-top filter contrast-[1.06] group-hover:scale-105 transition-transform duration-700"
          loading="eager"
        />
        {/* Subtle scanline and grid */}
        <div className="absolute inset-0 scanline-overlay opacity-25 pointer-events-none" />

        {/* GPS Coordinates & Watermark */}
        <div className="absolute top-2 left-2 px-1.5 py-0.5 bg-black/75 border border-primary/40 text-[9px] font-mono text-primary flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-ping" />
          <span>34.0522° N, 118.2437° W // LS</span>
        </div>

        {/* Status overlay badge */}
        <div className="absolute bottom-3 left-3 right-3 bg-black/85 backdrop-blur-sm border border-primary/50 p-2 flex items-center justify-between">
          <div>
            <div className="text-[10px] font-hud text-accent uppercase">EXPERTISE</div>
            <div className="text-xs font-bold text-white">Full-Stack Architect</div>
          </div>
          <div className="text-right">
            <div className="text-[10px] font-hud text-accent uppercase">RANK</div>
            <div className="text-xs font-bold text-amber-400">LVL 99 MASTER</div>
          </div>
        </div>
      </div>

      {/* Special Ability Meter (GTA V Style) */}
      <div className="mt-3 p-2 bg-black/60 border border-primary/30">
        <div className="flex justify-between text-[11px] font-hud text-gray-200 mb-1">
          <span className="text-accent flex items-center gap-1">
            <span>⚡</span> SPECIAL ABILITY: RAPID ARCHITECTURE
          </span>
          <span className="text-amber-400 font-mono font-bold">READY (100%)</span>
        </div>
        <div className="w-full h-1.5 bg-gray-900 overflow-hidden border border-accent/40">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            transition={{ duration: 1.2 }}
            className="h-full bg-gradient-to-r from-amber-400 via-accent to-primary animate-pulse"
          />
        </div>
      </div>

      {/* Character Stat Bars */}
      <div className="mt-3 space-y-2 font-hud text-xs">
        <div>
          <div className="flex justify-between text-gray-200 mb-1">
            <span className="text-accent font-bold">BACKEND (Spring Boot / Java / Django)</span>
            <span className="text-primary font-mono font-bold">95%</span>
          </div>
          <div className="w-full h-2 bg-black border border-primary/30 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '95%' }}
              transition={{ duration: 1, delay: 0.3 }}
              className="h-full bg-gradient-to-r from-primary to-accent"
            />
          </div>
        </div>

        <div>
          <div className="flex justify-between text-gray-200 mb-1">
            <span className="text-accent font-bold">FRONTEND (React.js / Tailwind CSS)</span>
            <span className="text-primary font-mono font-bold">90%</span>
          </div>
          <div className="w-full h-2 bg-black border border-primary/30 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '90%' }}
              transition={{ duration: 1, delay: 0.5 }}
              className="h-full bg-gradient-to-r from-primary to-accent"
            />
          </div>
        </div>

        <div>
          <div className="flex justify-between text-gray-200 mb-1">
            <span className="text-accent font-bold">DATABASE &amp; SYSTEM DESIGN</span>
            <span className="text-primary font-mono font-bold">92%</span>
          </div>
          <div className="w-full h-2 bg-black border border-primary/30 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '92%' }}
              transition={{ duration: 1, delay: 0.7 }}
              className="h-full bg-gradient-to-r from-primary to-accent"
            />
          </div>
        </div>
      </div>

      {/* Card Quick Action Bar */}
      <div className="mt-4 pt-3 border-t border-primary/20 flex items-center justify-between text-[11px] font-hud">
        <button
          onClick={onCycle}
          title="Switch to next card design"
          className="px-2.5 py-1 bg-surface hover:bg-primary/20 border border-primary/40 hover:border-accent text-accent transition-all flex items-center gap-1.5"
        >
          <span>↻ STYLE: DOSSIER</span>
        </button>
        <button
          onClick={onHide}
          title="Hide card to see full GTA V wallpaper"
          className="text-gray-400 hover:text-white transition-colors flex items-center gap-1"
        >
          <span>👁️ HIDE CARD</span>
        </button>
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// 2. GTA V CHARACTER SWITCHER WHEEL (MICHAEL / FRANKLIN / TREVOR / JAYDEEP)
// -------------------------------------------------------------
function CharacterWheelCard({
  h,
  onCycle,
  onHide,
}: {
  h: typeof config.hero;
  onCycle: () => void;
  onHide: () => void;
}) {
  return (
    <div className="relative bg-black/90 border-2 border-accent p-5 shadow-2xl backdrop-blur-xl">
      {/* Switcher Header */}
      <div className="flex items-center justify-between pb-3 mb-3 border-b border-accent/40 font-hud text-xs">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-accent animate-ping" />
          <span className="text-white font-bold tracking-wider">GTA V CHARACTER SELECT</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-0.5 bg-amber-500/20 text-amber-300 border border-amber-400/40 text-[10px] font-bold">
            SLOT 4 // ACTIVE
          </span>
          <button
            onClick={onHide}
            aria-label="Hide profile card"
            className="p-1 text-gray-400 hover:text-white hover:bg-red-500/20 transition-colors text-xs"
          >
            ✕
          </button>
        </div>
      </div>

      {/* Character Switcher Radial Dial Display */}
      <div className="relative flex flex-col items-center py-2">
        {/* Dial Rings */}
        <div className="relative w-44 h-44 sm:w-48 sm:h-48 rounded-full p-1.5 bg-gradient-to-tr from-primary via-accent to-highlight shadow-[0_0_30px_rgba(var(--primary),0.5)]">
          <div className="w-full h-full rounded-full overflow-hidden border-2 border-black bg-black relative">
            <img
              src={h.profileImage}
              alt={h.name}
              className="w-full h-full object-cover object-top filter contrast-[1.08]"
            />
            {/* Scanline */}
            <div className="absolute inset-0 scanline-overlay opacity-30 pointer-events-none" />
          </div>

          {/* 4-Way Character Selector Badges */}
          <div className="absolute -top-2 left-1/2 -translate-x-1/2 px-2 py-0.5 bg-black/90 border border-primary text-[9px] font-hud text-primary font-bold">
            M
          </div>
          <div className="absolute top-1/2 -right-2 -translate-y-1/2 px-2 py-0.5 bg-black/90 border border-primary text-[9px] font-hud text-primary font-bold">
            F
          </div>
          <div className="absolute top-1/2 -left-2 -translate-y-1/2 px-2 py-0.5 bg-black/90 border border-primary text-[9px] font-hud text-primary font-bold">
            T
          </div>
          <div className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 px-3 py-0.5 bg-accent text-black font-hud text-[10px] font-black border border-white tracking-widest shadow-md">
            JC (ARCHITECT)
          </div>
        </div>

        {/* Character Title Callout */}
        <div className="text-center mt-4">
          <div className="font-display text-lg font-black text-white tracking-wide">
            {h.name.toUpperCase()}
          </div>
          <div className="text-xs font-hud text-accent font-semibold">
            LEAD FULL-STACK ARCHITECT // LEVEL 99
          </div>
        </div>
      </div>

      {/* Character Attributes (GTA V In-Game Radar Stats) */}
      <div className="mt-3 p-3 bg-surface/70 border border-accent/30 space-y-2 text-xs font-hud">
        <div>
          <div className="flex justify-between text-gray-300 text-[11px] mb-0.5">
            <span className="text-accent">SPECIAL ABILITY (RAPID CODE)</span>
            <span className="font-mono text-amber-400 font-bold">99%</span>
          </div>
          <div className="w-full h-1.5 bg-black border border-white/20">
            <div className="h-full bg-amber-400 w-[99%]" />
          </div>
        </div>

        <div>
          <div className="flex justify-between text-gray-300 text-[11px] mb-0.5">
            <span className="text-accent">STAMINA (JAVA &amp; SPRING BOOT)</span>
            <span className="font-mono text-primary font-bold">95%</span>
          </div>
          <div className="w-full h-1.5 bg-black border border-white/20">
            <div className="h-full bg-primary w-[95%]" />
          </div>
        </div>

        <div>
          <div className="flex justify-between text-gray-300 text-[11px] mb-0.5">
            <span className="text-accent">DRIVING (REACT.JS &amp; TAILWIND)</span>
            <span className="font-mono text-accent font-bold">90%</span>
          </div>
          <div className="w-full h-1.5 bg-black border border-white/20">
            <div className="h-full bg-accent w-[90%]" />
          </div>
        </div>

        <div>
          <div className="flex justify-between text-gray-300 text-[11px] mb-0.5">
            <span className="text-accent">STEALTH (SECURITY &amp; DATABASES)</span>
            <span className="font-mono text-primary font-bold">92%</span>
          </div>
          <div className="w-full h-1.5 bg-black border border-white/20">
            <div className="h-full bg-primary w-[92%]" />
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="mt-4 pt-3 border-t border-accent/30 flex items-center justify-between text-[11px] font-hud">
        <button
          onClick={onCycle}
          className="px-2.5 py-1 bg-surface hover:bg-accent/20 border border-accent/40 text-accent transition-all flex items-center gap-1.5"
        >
          <span>↻ STYLE: WHEEL</span>
        </button>
        <button onClick={onHide} className="text-gray-400 hover:text-white transition-colors">
          <span>👁️ HIDE CARD</span>
        </button>
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// 3. SAN ANDREAS DRIVER LICENSE (OFFICIAL LOS SANTOS ID CARD)
// -------------------------------------------------------------
function LicenseCard({
  h,
  onCycle,
  onHide,
}: {
  h: typeof config.hero;
  onCycle: () => void;
  onHide: () => void;
}) {
  return (
    <div className="relative bg-gradient-to-b from-slate-900/95 via-gray-950/95 to-black/95 border-2 border-amber-400/80 p-4 sm:p-5 shadow-2xl backdrop-blur-xl text-gray-100 rounded-sm">
      {/* State Header Banner */}
      <div className="flex items-center justify-between pb-2 mb-3 border-b-2 border-amber-400/60 font-sans">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-amber-400 text-black flex items-center justify-center font-bold text-xs shadow-inner">
            ★
          </div>
          <div>
            <div className="font-serif tracking-widest text-xs font-black text-amber-300 uppercase">
              STATE OF SAN ANDREAS
            </div>
            <div className="text-[9px] font-mono text-gray-400 tracking-wider uppercase">
              DEPARTMENT OF CYBERNETICS // ID CARD
            </div>
          </div>
        </div>
        <button
          onClick={onHide}
          aria-label="Hide profile card"
          className="p-1 text-gray-400 hover:text-white hover:bg-red-500/20 text-xs"
        >
          ✕
        </button>
      </div>

      {/* Main License Layout */}
      <div className="grid grid-cols-12 gap-3 items-center">
        {/* Photo Box */}
        <div className="col-span-5 relative border-2 border-amber-400/50 bg-black overflow-hidden h-36">
          <img
            src={h.profileImage}
            alt={h.name}
            className="w-full h-full object-cover object-top filter contrast-[1.05]"
          />
          {/* Holographic Security Overlay */}
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-amber-400/15 to-accent/20 pointer-events-none" />
          <div className="absolute bottom-1 right-1 px-1 py-0.5 bg-black/85 text-[8px] font-mono font-bold text-amber-300">
            SA SECURE ID
          </div>
        </div>

        {/* License Credentials */}
        <div className="col-span-7 space-y-1 text-[11px] font-mono">
          <div>
            <span className="text-gray-400 text-[9px] block">DL NUMBER:</span>
            <span className="font-bold text-amber-300">JC-9881-DEV-SA</span>
          </div>

          <div>
            <span className="text-gray-400 text-[9px] block">FULL NAME:</span>
            <span className="font-bold text-white uppercase">{h.name}</span>
          </div>

          <div>
            <span className="text-gray-400 text-[9px] block">CLASS / ROLE:</span>
            <span className="text-accent font-bold text-[10px] block">FULL-STACK ARCHITECT</span>
          </div>

          <div className="grid grid-cols-2 gap-1 text-[10px]">
            <div>
              <span className="text-gray-400 text-[8px] block">EXPIRES:</span>
              <span className="text-green-400 font-bold">2099 (INDEF)</span>
            </div>
            <div>
              <span className="text-gray-400 text-[8px] block">CITY:</span>
              <span className="text-white font-bold">LOS SANTOS</span>
            </div>
          </div>
        </div>
      </div>

      {/* Endorsements / Tech Stack Badges */}
      <div className="mt-3 p-2 bg-black/70 border border-amber-400/30 font-hud text-[10px]">
        <span className="text-amber-300 font-bold uppercase block mb-1">
          APPROVED ENDORSEMENTS &amp; FRAMEWORKS:
        </span>
        <div className="flex flex-wrap gap-1 text-[9px] font-mono">
          <span className="px-1.5 py-0.5 bg-primary/20 text-primary border border-primary/40">JAVA</span>
          <span className="px-1.5 py-0.5 bg-accent/20 text-accent border border-accent/40">SPRING BOOT</span>
          <span className="px-1.5 py-0.5 bg-primary/20 text-primary border border-primary/40">REACT.JS</span>
          <span className="px-1.5 py-0.5 bg-accent/20 text-accent border border-accent/40">DJANGO</span>
          <span className="px-1.5 py-0.5 bg-amber-400/20 text-amber-300 border border-amber-400/40">POSTGRES</span>
        </div>
      </div>

      {/* Signature & Barcode */}
      <div className="mt-3 pt-2 border-t border-amber-400/30 flex items-center justify-between">
        <div className="font-serif italic text-amber-200 text-sm tracking-wider">
          Jaydeep Chaudhari
        </div>
        <div className="font-mono text-[9px] text-gray-500 tracking-tighter">
          |||||| | ||||| || |||||| ||||
        </div>
      </div>

      {/* Card Controls */}
      <div className="mt-3 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-hud">
        <button
          onClick={onCycle}
          className="px-2.5 py-1 bg-black/80 hover:bg-amber-400/20 border border-amber-400/50 text-amber-300 transition-all flex items-center gap-1.5"
        >
          <span>↻ STYLE: LICENSE</span>
        </button>
        <button onClick={onHide} className="text-gray-400 hover:text-white transition-colors">
          <span>👁️ HIDE CARD</span>
        </button>
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// 4. MINIMALIST RADAR HUD (CLEAN & NON-INTRUSIVE)
// -------------------------------------------------------------
function CompactHudCard({
  h,
  onCycle,
  onHide,
}: {
  h: typeof config.hero;
  onCycle: () => void;
  onHide: () => void;
}) {
  return (
    <div className="relative bg-surface/75 border border-primary/40 p-4 shadow-xl backdrop-blur-md">
      {/* Header */}
      <div className="flex items-center justify-between pb-2 mb-2 border-b border-primary/20 font-hud text-xs">
        <div className="flex items-center gap-2">
          {/* Radar Blip */}
          <div className="relative w-3.5 h-3.5 rounded-full border border-green-400 flex items-center justify-center">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-ping" />
          </div>
          <span className="text-accent font-bold text-[11px]">RADAR // MINI-HUD</span>
        </div>
        <button
          onClick={onHide}
          aria-label="Hide profile card"
          className="p-1 text-gray-400 hover:text-white text-xs"
        >
          ✕
        </button>
      </div>

      {/* Compact Profile Row */}
      <div className="flex items-center gap-3 py-1">
        <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-primary flex-shrink-0">
          <img
            src={h.profileImage}
            alt={h.name}
            className="w-full h-full object-cover object-top"
          />
        </div>
        <div className="flex-1 min-w-0">
          <div className="font-display font-bold text-white text-base truncate">{h.name}</div>
          <div className="text-accent font-hud text-xs font-semibold">{h.role}</div>
          <div className="text-[10px] text-gray-300 font-mono">Rank: LVL 99 Master Architect</div>
        </div>
      </div>

      {/* Mini Stat Pills */}
      <div className="mt-3 grid grid-cols-3 gap-1.5 text-center font-hud text-[10px]">
        <div className="p-1.5 bg-black/50 border border-primary/30">
          <div className="text-accent font-bold">95%</div>
          <div className="text-gray-400 text-[9px]">BACKEND</div>
        </div>
        <div className="p-1.5 bg-black/50 border border-primary/30">
          <div className="text-accent font-bold">90%</div>
          <div className="text-gray-400 text-[9px]">FRONTEND</div>
        </div>
        <div className="p-1.5 bg-black/50 border border-primary/30">
          <div className="text-accent font-bold">92%</div>
          <div className="text-gray-400 text-[9px]">DATABASE</div>
        </div>
      </div>

      {/* Bottom Controls */}
      <div className="mt-3 pt-2 border-t border-primary/20 flex items-center justify-between text-[11px] font-hud">
        <button
          onClick={onCycle}
          className="px-2 py-0.5 bg-black/40 hover:bg-primary/20 border border-primary/30 text-accent transition-all text-[10px]"
        >
          <span>↻ STYLE: COMPACT</span>
        </button>
        <button onClick={onHide} className="text-gray-400 hover:text-white transition-colors text-[10px]">
          <span>👁️ HIDE CARD</span>
        </button>
      </div>
    </div>
  );
}
