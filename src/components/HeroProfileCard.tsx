import { motion } from 'framer-motion';
import {
  ShieldAlert,
  Zap,
  CreditCard,
  Radar,
  Star,
  Crosshair,
  MapPin,
  CheckCircle2,
  X,
  RefreshCw,
  Cpu,
  Layers,
  Activity,
  Terminal,
  ArrowRight,
} from 'lucide-react';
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
      {/* Dynamic Luxury Ambient Glow */}
      <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-primary via-accent to-highlight opacity-40 group-hover:opacity-75 blur-xl transition-all duration-500 pointer-events-none" />

      {/* Render the active Card Variant */}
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
    <div className="relative glass-card p-6 border border-white/10 shadow-2xl rounded-2xl overflow-hidden backdrop-blur-2xl">
      {/* Top Case Bar */}
      <div className="flex items-center justify-between pb-3 border-b border-white/10 text-xs font-mono mb-4">
        <div className="flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 text-primary" />
          <span className="font-bold text-white tracking-wider">
            FIB FILE // #LS-84920
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            onClick={onCycle}
            title="Switch HUD Card Style"
            className="p-1 rounded-lg hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={onHide}
            title="Hide Profile Card"
            className="p-1 rounded-lg hover:bg-white/10 text-slate-300 hover:text-rose-400 transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Wanted Stars Rating */}
      <div className="flex items-center justify-between mb-4 bg-black/40 px-3 py-1.5 rounded-xl border border-white/5">
        <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
          WANTED RATING
        </span>
        <div className="flex items-center gap-1 text-primary">
          {[1, 2, 3, 4, 5].map((s) => (
            <Star key={s} className="w-4 h-4 fill-primary text-primary" />
          ))}
        </div>
      </div>

      {/* Photo with Tactical Target Reticle */}
      <div className="relative rounded-xl overflow-hidden border border-white/10 mb-4 bg-slate-950">
        <img
          src={h.profileImage}
          alt={h.name}
          className="w-full h-44 object-cover object-top filter contrast-[1.05]"
        />
        <div className="absolute inset-0 scanline-overlay opacity-20 pointer-events-none" />

        {/* Target Reticle Elements */}
        <div className="absolute top-2 left-2 text-primary font-mono text-[9px] bg-black/70 px-2 py-0.5 rounded border border-primary/30 flex items-center gap-1">
          <Crosshair className="w-3 h-3 text-primary animate-spin" />
          <span>LOCKED ON TARGET</span>
        </div>

        <div className="absolute bottom-2 right-2 bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 text-[10px] font-mono px-2 py-0.5 rounded-md flex items-center gap-1">
          <CheckCircle2 className="w-3 h-3" />
          <span>VERIFIED ENGINEER</span>
        </div>
      </div>

      {/* Name and Designation */}
      <div className="mb-4">
        <div className="text-xl font-display font-black text-white">{h.name}</div>
        <div className="text-xs font-mono text-primary font-bold">
          {h.role} // FULL-STACK
        </div>
      </div>

      {/* Special Ability Recharge Gauge */}
      <div className="mb-4 bg-white/[0.03] p-3 rounded-xl border border-white/5">
        <div className="flex items-center justify-between text-xs font-mono mb-1.5">
          <span className="flex items-center gap-1 text-slate-300">
            <Zap className="w-3.5 h-3.5 text-primary" />
            <span>SPECIAL ABILITY</span>
          </span>
          <span className="text-primary font-bold">MAX CHARGE</span>
        </div>
        <div className="w-full h-2 rounded-full bg-black/60 overflow-hidden p-0.5 border border-white/10">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            transition={{ duration: 1.2 }}
            className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
          />
        </div>
      </div>

      {/* Tactical Attribute Meters */}
      <div className="space-y-2 mb-4">
        {[
          { label: 'Java & Spring Boot', val: 95 },
          { label: 'React.js & Frontend', val: 92 },
          { label: 'Distributed APIs', val: 94 },
        ].map((stat) => (
          <div key={stat.label}>
            <div className="flex justify-between text-[11px] font-mono mb-1">
              <span className="text-slate-300">{stat.label}</span>
              <span className="text-primary font-bold">{stat.val}%</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-black/50 overflow-hidden border border-white/5">
              <div
                className="h-full rounded-full bg-primary"
                style={{ width: `${stat.val}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Card Footer GPS */}
      <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-slate-400">
        <span className="flex items-center gap-1">
          <MapPin className="w-3 h-3 text-primary" />
          <span>LOS SANTOS // PUNE</span>
        </span>
        <button
          onClick={onCycle}
          className="text-primary hover:underline font-bold inline-flex items-center gap-1"
        >
          <span>NEXT HUD STYLE</span>
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// 2. CHARACTER SWITCHER WHEEL (MICHAEL / FRANKLIN / TREVOR / JAYDEEP)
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
    <div className="relative glass-card p-6 border border-white/10 shadow-2xl rounded-2xl overflow-hidden backdrop-blur-2xl">
      {/* Top Header */}
      <div className="flex items-center justify-between pb-3 border-b border-white/10 text-xs font-mono mb-4">
        <div className="flex items-center gap-2">
          <Zap className="w-4 h-4 text-primary" />
          <span className="font-bold text-white tracking-wider">
            CHARACTER SWITCHER // SLOT 4
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            onClick={onCycle}
            title="Switch HUD Card Style"
            className="p-1 rounded-lg hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={onHide}
            title="Hide Profile Card"
            className="p-1 rounded-lg hover:bg-white/10 text-slate-300 hover:text-rose-400 transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Signature 4-Slot Character Dial */}
      <div className="grid grid-cols-4 gap-2 mb-4">
        {[
          { name: 'MICHAEL', role: 'STRATEGY', active: false },
          { name: 'FRANKLIN', role: 'EXECUTION', active: false },
          { name: 'TREVOR', role: 'CHAOS', active: false },
          { name: 'JAYDEEP', role: 'ACTIVE', active: true },
        ].map((slot) => (
          <div
            key={slot.name}
            className={`p-2 rounded-xl text-center border transition-all duration-300 ${
              slot.active
                ? 'border-primary bg-primary/20 text-white shadow-lg shadow-primary/30 ring-1 ring-primary'
                : 'border-white/5 bg-black/40 text-slate-500'
            }`}
          >
            <div className="text-[10px] font-mono font-bold truncate">
              {slot.name}
            </div>
            <div className="text-[8px] font-mono uppercase tracking-tight text-slate-400">
              {slot.role}
            </div>
          </div>
        ))}
      </div>

      {/* Character Portrait with Active Glowing Ring */}
      <div className="relative rounded-xl overflow-hidden border-2 border-primary/60 mb-4 bg-slate-950 shadow-xl">
        <img
          src={h.profileImage}
          alt={h.name}
          className="w-full h-44 object-cover object-top"
        />
        <div className="absolute top-2 left-2 bg-primary text-black font-mono text-[10px] font-extrabold px-2 py-0.5 rounded shadow">
          PROTAGONIST ONLINE
        </div>
      </div>

      {/* Special Ability Meter */}
      <div className="mb-4 bg-white/[0.03] p-3 rounded-xl border border-white/5">
        <div className="flex items-center justify-between text-xs font-mono mb-1.5">
          <span className="text-slate-300 flex items-center gap-1">
            <Activity className="w-3.5 h-3.5 text-primary" />
            <span>ABILITY: SYSTEM OVERCLOCK</span>
          </span>
          <span className="text-primary font-bold">READY</span>
        </div>
        <div className="w-full h-2 rounded-full bg-black/60 overflow-hidden p-0.5 border border-white/10">
          <div className="h-full rounded-full bg-gradient-to-r from-primary via-accent to-highlight animate-pulse" />
        </div>
      </div>

      {/* Game Attributes */}
      <div className="space-y-2 mb-4">
        {[
          { label: 'Stamina (Problem Solving)', val: 96 },
          { label: 'Driving (Velocity)', val: 92 },
          { label: 'Shooting (Debugging)', val: 94 },
        ].map((attr) => (
          <div key={attr.label}>
            <div className="flex justify-between text-[11px] font-mono mb-1">
              <span className="text-slate-300">{attr.label}</span>
              <span className="text-primary font-bold">{attr.val}%</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-black/50 overflow-hidden border border-white/5">
              <div
                className="h-full rounded-full bg-primary"
                style={{ width: `${attr.val}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-slate-400">
        <span>STATUS: OPEN FOR WORK</span>
        <button
          onClick={onCycle}
          className="text-primary hover:underline font-bold inline-flex items-center gap-1"
        >
          <span>NEXT HUD STYLE</span>
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// 3. SAN ANDREAS EXECUTIVE ID & CREDENTIAL CARD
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
    <div className="relative glass-card p-6 border border-white/10 shadow-2xl rounded-2xl overflow-hidden backdrop-blur-2xl">
      {/* Top Card Title & State Banner */}
      <div className="flex items-center justify-between pb-3 border-b border-white/10 text-xs font-mono mb-4">
        <div className="flex items-center gap-2">
          <CreditCard className="w-4 h-4 text-primary" />
          <span className="font-bold text-white tracking-wider">
            STATE OF SAN ANDREAS
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            onClick={onCycle}
            title="Switch HUD Card Style"
            className="p-1 rounded-lg hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={onHide}
            title="Hide Profile Card"
            className="p-1 rounded-lg hover:bg-white/10 text-slate-300 hover:text-rose-400 transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* ID Header */}
      <div className="bg-gradient-to-r from-primary/20 via-accent/20 to-highlight/20 p-2.5 rounded-xl border border-white/10 mb-4 flex items-center justify-between">
        <div>
          <div className="text-[10px] font-mono font-bold text-primary">
            ENGINEERING LICENSE &amp; CREDENTIAL
          </div>
          <div className="text-xs font-mono text-white">ID: SA-9881-DEV</div>
        </div>
        <div className="w-6 h-6 rounded-full bg-primary/30 border border-primary flex items-center justify-center text-primary text-[10px] font-bold">
          ★
        </div>
      </div>

      {/* Photo and Bio Grid */}
      <div className="grid grid-cols-12 gap-3 mb-4">
        <div className="col-span-5 rounded-xl overflow-hidden border border-white/10 bg-slate-950">
          <img
            src={h.profileImage}
            alt={h.name}
            className="w-full h-32 object-cover object-top"
          />
        </div>

        <div className="col-span-7 flex flex-col justify-between text-xs font-mono">
          <div>
            <span className="text-[9px] text-slate-400 uppercase">HOLDER NAME</span>
            <div className="font-display font-extrabold text-white text-base leading-tight">
              {h.name}
            </div>
          </div>

          <div>
            <span className="text-[9px] text-slate-400 uppercase">CLASS</span>
            <div className="text-primary font-bold text-xs">CLASS A — FULL-STACK</div>
          </div>

          <div>
            <span className="text-[9px] text-slate-400 uppercase">INSTITUTION</span>
            <div className="text-slate-300 text-[11px] truncate">
              SPPU M.Sc. Comp Science
            </div>
          </div>
        </div>
      </div>

      {/* Verified Endorsements Chips */}
      <div className="mb-4">
        <div className="text-[10px] font-mono text-slate-400 mb-1.5 uppercase">
          OFFICIAL ENDORSEMENTS
        </div>
        <div className="flex flex-wrap gap-1">
          {['SPRING BOOT', 'REACT.JS', 'DJANGO', 'POSTGRESQL', 'DOCKER'].map((e) => (
            <span
              key={e}
              className="px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/10 text-[10px] font-mono text-slate-200"
            >
              {e}
            </span>
          ))}
        </div>
      </div>

      {/* Hologram Barcode Line */}
      <div className="p-2.5 rounded-xl bg-black/60 border border-white/5 flex items-center justify-between mb-4">
        <div className="flex items-center gap-1 tracking-widest text-[9px] font-mono text-slate-400">
          <span>|||||</span>
          <span>|||</span>
          <span>|||||||</span>
          <span>||||</span>
          <span>|||</span>
          <span>||||||</span>
        </div>
        <span className="text-[9px] font-mono text-emerald-400 flex items-center gap-1">
          <CheckCircle2 className="w-3 h-3" />
          VERIFIED DIGITAL ID
        </span>
      </div>

      <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-slate-400">
        <span>EXPIRES: NEVER (CONTINUOUS)</span>
        <button
          onClick={onCycle}
          className="text-primary hover:underline font-bold inline-flex items-center gap-1"
        >
          <span>NEXT HUD STYLE</span>
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// 4. MINIMALIST RADAR HUD (APPLE VISIONOS & MODERN GLASS)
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
    <div className="relative glass-card p-6 border border-white/10 shadow-2xl rounded-2xl overflow-hidden backdrop-blur-2xl">
      {/* Top Header */}
      <div className="flex items-center justify-between pb-3 border-b border-white/10 text-xs font-mono mb-4">
        <div className="flex items-center gap-2">
          <Radar className="w-4 h-4 text-primary animate-spin" />
          <span className="font-bold text-white tracking-wider">
            RADAR HUD // SYSTEM V2
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            onClick={onCycle}
            title="Switch HUD Card Style"
            className="p-1 rounded-lg hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={onHide}
            title="Hide Profile Card"
            className="p-1 rounded-lg hover:bg-white/10 text-slate-300 hover:text-rose-400 transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main Avatar & Radar Blip */}
      <div className="flex items-center gap-4 mb-5">
        <div className="relative w-20 h-20 rounded-2xl overflow-hidden border-2 border-primary/50 shadow-lg flex-shrink-0">
          <img
            src={h.profileImage}
            alt={h.name}
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 scanline-overlay opacity-30 pointer-events-none" />
          <span className="absolute bottom-1 right-1 w-3 h-3 bg-emerald-400 rounded-full border-2 border-black" />
        </div>

        <div>
          <div className="font-display font-black text-xl text-white">
            {h.name}
          </div>
          <div className="text-xs font-mono text-primary font-bold">
            {h.role}
          </div>
          <div className="text-[11px] font-mono text-slate-400 mt-1 flex items-center gap-1">
            <MapPin className="w-3 h-3 text-primary" />
            <span>Pune, Maharashtra // Remote</span>
          </div>
        </div>
      </div>

      {/* 4 Compact Stat Pills */}
      <div className="grid grid-cols-2 gap-2 mb-5">
        <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5">
          <div className="flex items-center gap-1 text-[10px] font-mono text-slate-400">
            <Cpu className="w-3 h-3 text-primary" />
            <span>CORE BACKEND</span>
          </div>
          <div className="text-xs font-bold text-white mt-1">
            Spring Boot &amp; Java
          </div>
        </div>

        <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5">
          <div className="flex items-center gap-1 text-[10px] font-mono text-slate-400">
            <Layers className="w-3 h-3 text-accent" />
            <span>FRONTEND</span>
          </div>
          <div className="text-xs font-bold text-white mt-1">
            React.js &amp; Tailwind
          </div>
        </div>

        <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5">
          <div className="flex items-center gap-1 text-[10px] font-mono text-slate-400">
            <Terminal className="w-3 h-3 text-highlight" />
            <span>PYTHON &amp; APIs</span>
          </div>
          <div className="text-xs font-bold text-white mt-1">
            Django &amp; RESTful
          </div>
        </div>

        <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5">
          <div className="flex items-center gap-1 text-[10px] font-mono text-slate-400">
            <Activity className="w-3 h-3 text-emerald-400" />
            <span>AVAILABILITY</span>
          </div>
          <div className="text-xs font-bold text-emerald-400 mt-1">
            Immediate Hires
          </div>
        </div>
      </div>

      {/* Quick Action Buttons */}
      <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-slate-400">
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span>RADAR ONLINE</span>
        </span>
        <button
          onClick={onCycle}
          className="text-primary hover:underline font-bold inline-flex items-center gap-1"
        >
          <span>NEXT HUD STYLE</span>
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
}
