import { useState, useEffect } from 'react';
import {
  Compass,
  Volume2,
  VolumeX,
  Maximize2,
  Minimize2,
  EyeOff,
  Navigation,
  Crosshair,
  Briefcase,
  Code2,
  FolderGit2,
  BookOpen,
  User,
  Send,
  Zap,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import {
  playHoverBlip,
  playNavClick,
  playRadarPing,
  playWaypointLock,
  playAbilityWhoosh,
} from '../utils/audio';

interface Waypoint {
  id: string;
  name: string;
  shortLabel: string;
  icon: typeof Compass;
  targetId: string;
  angle: number; // in degrees around the radar
  distance: number; // percentage from center (0 to 1)
  zoneName: string;
}

const WAYPOINTS: Waypoint[] = [
  {
    id: 'home',
    name: 'Sanctuary Headquarters',
    shortLabel: 'HOME',
    icon: Compass,
    targetId: 'home',
    angle: 0, // Top / North
    distance: 0.35,
    zoneName: 'VINEWOOD HILLS // RESIDENCE',
  },
  {
    id: 'experience',
    name: 'Enterprise Production HQ',
    shortLabel: 'EXP',
    icon: Briefcase,
    targetId: 'experience',
    angle: 50,
    distance: 0.65,
    zoneName: 'BIZMO & A2Z INDUSTRIAL // PUNE',
  },
  {
    id: 'skills',
    name: 'Engineering Tech Arsenal',
    shortLabel: 'SKILLS',
    icon: Code2,
    targetId: 'skills',
    angle: 110,
    distance: 0.72,
    zoneName: 'JAVA & SPRING ARCHITECTURE CORRIDOR',
  },
  {
    id: 'projects',
    name: 'Heist Systems Depot',
    shortLabel: 'WORK',
    icon: FolderGit2,
    targetId: 'projects',
    angle: 175,
    distance: 0.78,
    zoneName: 'MAZE BANK // REPOSITORIES',
  },
  {
    id: 'learning',
    name: 'Applied AI & ML Lab',
    shortLabel: 'AI LAB',
    icon: BookOpen,
    targetId: 'learning',
    angle: 230,
    distance: 0.62,
    zoneName: 'RESEARCH VAULT // AUTONOMOUS SYSTEMS',
  },
  {
    id: 'about',
    name: 'Architect Classified File',
    shortLabel: 'BIO',
    icon: User,
    targetId: 'about',
    angle: 290,
    distance: 0.58,
    zoneName: 'SPPU ACADEMIC ARCHIVES',
  },
  {
    id: 'contact',
    name: 'Encrypted Transmission Array',
    shortLabel: 'COMMS',
    icon: Send,
    targetId: 'contact',
    angle: 335,
    distance: 0.75,
    zoneName: 'SECURE DISPATCH // AVAILABLE',
  },
];

export default function GPSRadarMinimap() {
  const {
    minimapVisible,
    toggleMinimap,
    minimapExpanded,
    toggleMinimapExpanded,
    soundEnabled,
    toggleSound,
    setAiTerminalOpen,
    visibleSections,
  } = useTheme();

  const [activeSection, setActiveSection] = useState<string>('home');
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [hoveredWaypoint, setHoveredWaypoint] = useState<Waypoint | null>(null);

  // Filter waypoints based on visible sections
  const activeWaypoints = WAYPOINTS.filter((wp) => {
    if (wp.targetId === 'home') return true;
    return visibleSections[wp.targetId as keyof typeof visibleSections] !== false;
  });

  // Track active section and scroll progress
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0;
      setScrollProgress(Math.min(100, Math.max(0, progress)));

      // Determine active section
      const sectionIds = ['home', 'experience', 'skills', 'projects', 'learning', 'about', 'contact'];
      let current = 'home';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.4) {
            current = id;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!minimapVisible) {
    return (
      <button
        type="button"
        onClick={() => {
          if (soundEnabled) playNavClick(0.04);
          toggleMinimap();
        }}
        title="Restore GPS Radar Minimap (M)"
        aria-label="Restore GPS Radar Minimap"
        className="fixed bottom-5 right-5 z-40 p-3 rounded-2xl glass-card border border-primary/40 bg-slate-950/80 text-primary shadow-2xl hover:scale-105 transition-all flex items-center gap-2 group"
      >
        <Navigation className="w-5 h-5 text-primary group-hover:rotate-45 transition-transform" />
        <span className="font-mono text-xs font-bold tracking-wider hidden sm:inline">
          RADAR [M]
        </span>
      </button>
    );
  }

  const currentWaypoint =
    WAYPOINTS.find((wp) => wp.targetId === activeSection) || WAYPOINTS[0];

  const handleWaypointClick = (wp: Waypoint) => {
    if (soundEnabled) {
      playWaypointLock(0.05);
    }
    const target = document.getElementById(wp.targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleWaypointHover = (wp: Waypoint) => {
    setHoveredWaypoint(wp);
    if (soundEnabled) {
      playHoverBlip(0.02);
    }
  };

  const handleToggleExpand = () => {
    if (soundEnabled) {
      playAbilityWhoosh(0.04);
    }
    toggleMinimapExpanded();
  };

  // Convert polar coordinates to Cartesian percentage offsets inside circle
  const getCoordinates = (angleDeg: number, distance: number) => {
    // 0 deg is North (top)
    const rad = ((angleDeg - 90) * Math.PI) / 180;
    const x = 50 + Math.cos(rad) * (distance * 42); // 42% max radius
    const y = 50 + Math.sin(rad) * (distance * 42);
    return { x, y };
  };

  return (
    <aside
      aria-label="GPS Radar Minimap Navigation"
      className={`fixed z-40 transition-all duration-300 ${
        minimapExpanded
          ? 'bottom-4 right-4 sm:bottom-6 sm:right-6 w-[320px] sm:w-[360px]'
          : 'bottom-4 right-4 sm:bottom-6 sm:right-6 w-[220px] sm:w-[250px]'
      }`}
    >
      <div className="relative glass-card border border-white/20 bg-slate-950/90 backdrop-blur-2xl rounded-2xl shadow-2xl p-3 sm:p-4 overflow-hidden">
        {/* Subtle Radar Halo Pulse */}
        <div className="absolute -top-12 -right-12 w-32 h-32 bg-primary/20 rounded-full blur-2xl pointer-events-none" />

        {/* Minimap Top Header Controls */}
        <div className="flex items-center justify-between pb-2 border-b border-white/10 mb-2.5">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-mono text-[10px] sm:text-[11px] font-black tracking-widest text-white uppercase">
              GPS RADAR // LOS SANTOS
            </span>
          </div>

          <div className="flex items-center gap-1">
            {/* Audio Toggle */}
            <button
              type="button"
              onClick={() => {
                playNavClick(0.03);
                toggleSound();
              }}
              title={soundEnabled ? 'Mute radar audio' : 'Enable radar audio'}
              className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
              aria-label={soundEnabled ? 'Mute radar audio' : 'Enable radar audio'}
            >
              {soundEnabled ? (
                <Volume2 className="w-3.5 h-3.5 text-primary" />
              ) : (
                <VolumeX className="w-3.5 h-3.5" />
              )}
            </button>

            {/* Expand / Minimize */}
            <button
              type="button"
              onClick={handleToggleExpand}
              title={minimapExpanded ? 'Compact radar' : 'Expand tactical radar'}
              className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Toggle radar size"
            >
              {minimapExpanded ? (
                <Minimize2 className="w-3.5 h-3.5" />
              ) : (
                <Maximize2 className="w-3.5 h-3.5" />
              )}
            </button>

            {/* Hide Minimap */}
            <button
              type="button"
              onClick={() => {
                if (soundEnabled) playNavClick(0.03);
                toggleMinimap();
              }}
              title="Hide radar minimap (Press M to restore)"
              className="p-1 rounded-lg text-slate-400 hover:text-red-400 hover:bg-white/10 transition-colors"
              aria-label="Hide radar minimap"
            >
              <EyeOff className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Circular Radar Scope Area */}
        <div className="relative flex justify-center items-center my-1 select-none">
          <div
            className={`relative rounded-full border-2 border-primary/40 bg-black/80 shadow-[inset_0_0_25px_rgba(0,0,0,0.9),0_0_20px_rgba(var(--primary),0.18)] overflow-hidden transition-all duration-300 ${
              minimapExpanded
                ? 'w-[200px] h-[200px] sm:w-[220px] sm:h-[220px]'
                : 'w-[150px] h-[150px] sm:w-[170px] sm:h-[170px]'
            }`}
          >
            {/* Concentric Radar Rings */}
            <div className="absolute inset-[15%] rounded-full border border-primary/20 pointer-events-none" />
            <div className="absolute inset-[32%] rounded-full border border-primary/20 pointer-events-none" />
            <div className="absolute inset-[50%] rounded-full border border-primary/25 pointer-events-none" />
            <div className="absolute inset-[70%] rounded-full border border-primary/15 pointer-events-none" />

            {/* Crosshair Grids */}
            <div className="absolute top-0 bottom-0 left-1/2 w-[1px] bg-primary/20 -translate-x-1/2 pointer-events-none" />
            <div className="absolute left-0 right-0 top-1/2 h-[1px] bg-primary/20 -translate-y-1/2 pointer-events-none" />

            {/* North Cardinal Indicator */}
            <div className="absolute top-1 left-1/2 -translate-x-1/2 text-[9px] font-mono font-black text-primary leading-none">
              N
            </div>
            <div className="absolute bottom-1 left-1/2 -translate-x-1/2 text-[8px] font-mono text-slate-500 leading-none">
              S
            </div>
            <div className="absolute left-1.5 top-1/2 -translate-y-1/2 text-[8px] font-mono text-slate-500 leading-none">
              W
            </div>
            <div className="absolute right-1.5 top-1/2 -translate-y-1/2 text-[8px] font-mono text-slate-500 leading-none">
              E
            </div>

            {/* Rotating Radar Sweep Cone */}
            <div
              className="absolute inset-0 rounded-full animate-radar-sweep pointer-events-none"
              style={{
                background:
                  'conic-gradient(from 0deg, rgba(var(--primary), 0.35) 0deg, rgba(var(--primary), 0.08) 35deg, transparent 70deg)',
              }}
            />

            {/* Center Player Reticle */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none flex items-center justify-center">
              <div className="w-3.5 h-3.5 rounded-full border-2 border-white bg-primary shadow-lg shadow-primary flex items-center justify-center">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
              </div>
            </div>

            {/* Waypoint Blips */}
            {activeWaypoints.map((wp) => {
              const { x, y } = getCoordinates(wp.angle, wp.distance);
              const isActive = activeSection === wp.targetId;
              const isHovered = hoveredWaypoint?.id === wp.id;
              const IconComp = wp.icon;

              return (
                <button
                  key={wp.id}
                  type="button"
                  onClick={() => handleWaypointClick(wp)}
                  onMouseEnter={() => handleWaypointHover(wp)}
                  onMouseLeave={() => setHoveredWaypoint(null)}
                  style={{ top: `${y}%`, left: `${x}%` }}
                  title={`${wp.name} - Click to navigate`}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 z-30 group p-1 transition-transform focus:outline-none ${
                    isActive ? 'scale-125' : 'hover:scale-125'
                  }`}
                  aria-label={`Navigate to ${wp.name}`}
                >
                  <div
                    className={`relative rounded-full flex items-center justify-center transition-all ${
                      isActive
                        ? 'w-5 h-5 bg-primary text-white border-2 border-white shadow-lg shadow-primary/80'
                        : 'w-4 h-4 bg-slate-900 text-slate-300 border border-white/40 hover:border-primary hover:text-primary shadow-md'
                    }`}
                  >
                    <IconComp className="w-2.5 h-2.5" />
                    {isActive && (
                      <span className="absolute inset-0 rounded-full border border-primary animate-ping" />
                    )}
                  </div>

                  {/* Floating Blip Label in Expanded View */}
                  {minimapExpanded && (
                    <span
                      className={`absolute top-full left-1/2 -translate-x-1/2 mt-1 px-1.5 py-0.5 rounded text-[8px] font-mono font-bold whitespace-nowrap pointer-events-none transition-opacity ${
                        isActive
                          ? 'bg-primary text-white opacity-100'
                          : isHovered
                          ? 'bg-slate-900/90 text-primary border border-primary/40 opacity-100'
                          : 'opacity-0 group-hover:opacity-100 bg-black/80 text-slate-300'
                      }`}
                    >
                      {wp.shortLabel}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* GTA V Triple HUD Gauges Underneath Radar */}
        <div className="mt-2 space-y-1 font-mono text-[9px] select-none">
          {/* Health Gauge: Scroll Progression */}
          <div className="flex items-center gap-1.5">
            <span className="text-emerald-400 font-bold w-10">HP</span>
            <div className="flex-1 h-1.5 rounded-full bg-slate-800 overflow-hidden border border-emerald-500/20">
              <div
                className="h-full bg-emerald-500 transition-all duration-150"
                style={{ width: `${scrollProgress}%` }}
              />
            </div>
            <span className="text-slate-400 text-[8px] w-7 text-right">
              {Math.round(scrollProgress)}%
            </span>
          </div>

          {/* Armor Gauge: Active Waypoint Index */}
          <div className="flex items-center gap-1.5">
            <span className="text-sky-400 font-bold w-10">ARMOR</span>
            <div className="flex-1 h-1.5 rounded-full bg-slate-800 overflow-hidden border border-sky-500/20">
              <div
                className="h-full bg-sky-400 transition-all duration-300"
                style={{
                  width: `${
                    ((WAYPOINTS.findIndex((w) => w.targetId === activeSection) + 1) /
                      WAYPOINTS.length) *
                    100
                  }%`,
                }}
              />
            </div>
            <span className="text-slate-400 text-[8px] w-7 text-right">
              {WAYPOINTS.findIndex((w) => w.targetId === activeSection) + 1}/
              {WAYPOINTS.length}
            </span>
          </div>

          {/* Ability Gauge: Full-Stack Overdrive (Clickable trigger for AI Terminal) */}
          <button
            type="button"
            onClick={() => {
              if (soundEnabled) playRadarPing(0.04);
              setAiTerminalOpen(true);
            }}
            title="Full-Stack Overdrive: Click to summon Lester/Jarvis AI HUD"
            className="w-full flex items-center gap-1.5 hover:opacity-90 transition-opacity text-left"
          >
            <span className="text-amber-400 font-bold w-10 flex items-center gap-0.5">
              <Zap className="w-2.5 h-2.5" />
              <span>SPEC</span>
            </span>
            <div className="flex-1 h-1.5 rounded-full bg-slate-800 overflow-hidden border border-amber-500/20">
              <div className="h-full bg-amber-400 animate-pulse w-full" />
            </div>
            <span className="text-amber-400 text-[8px] w-7 text-right font-bold">
              100%
            </span>
          </button>
        </div>

        {/* Zone Name & Tactical Telemetry */}
        <div className="mt-2 pt-2 border-t border-white/10 font-mono">
          <div className="flex items-center justify-between text-[9px] text-slate-400 mb-0.5">
            <span className="text-primary font-bold">ZONE OBJECTIVE:</span>
            <span className="text-[8px] text-slate-500">[M] TOGGLE</span>
          </div>
          <div className="text-[10px] sm:text-[11px] font-bold text-white tracking-wide truncate">
            {hoveredWaypoint ? hoveredWaypoint.zoneName : currentWaypoint.zoneName}
          </div>

          {minimapExpanded && (
            <div className="mt-1.5 flex items-center justify-between text-[9px] text-slate-400 bg-black/40 px-2 py-1 rounded-lg border border-white/5">
              <span className="flex items-center gap-1 text-slate-300">
                <Crosshair className="w-2.5 h-2.5 text-primary" />
                <span>HEADING: {currentWaypoint.shortLabel}</span>
              </span>
              <span className="text-primary font-bold">ACTIVE LOCK</span>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
