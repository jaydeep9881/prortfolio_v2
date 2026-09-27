import React, { createContext, useContext, useEffect, useState } from 'react';

export type ColorMode = 'dark' | 'light' | 'system';
export type EffectiveMode = 'dark' | 'light';
export type FontStyleId = 'modern' | 'cyber' | 'editorial' | 'clean';
export type GlassStyleId =
  | 'liquid-ios'
  | 'liquid-android'
  | 'liquid-crystal'
  | 'frosted'
  | 'minimal'
  | 'liquid';
export type GlassDensity = 'clear' | 'balanced' | 'deep';

export type ThemeId =
  | 'los-santos'
  | 'vice-neon'
  | 'pacific-azure'
  | 'emerald-luxury'
  | 'amethyst-royal'
  | 'crimson-heist'
  | 'vice-dark'
  | 'vice-light'
  | 'vice-ocean';

export type TextSize = 'normal' | 'large' | 'xlarge';
export type BgOverlayMode = 'none' | 'subtle' | 'tinted';

export interface BgWallpaper {
  id: string;
  name: string;
  thumbnail: string;
  url: string;
  description: string;
}

export type CardStyle = 'dossier' | 'character-wheel' | 'license' | 'compact-hud';

export interface CardStyleOption {
  id: CardStyle;
  name: string;
  badge: string;
  icon: string;
  description: string;
}

export const CARD_STYLES: CardStyleOption[] = [
  {
    id: 'dossier',
    name: 'Classified Heist Dossier',
    badge: 'GTA V WANTED',
    icon: 'Shield',
    description: 'Police wanted level stars, tactical brackets, case number, and glowing stat bars.',
  },
  {
    id: 'character-wheel',
    name: 'GTA V Character Wheel',
    badge: 'SPECIAL ABILITY',
    icon: 'Zap',
    description: 'Iconic Michael/Franklin/Trevor switcher HUD, ability gauge & radial attributes.',
  },
  {
    id: 'license',
    name: 'San Andreas Driver License',
    badge: 'OFFICIAL ID',
    icon: 'CreditCard',
    description: 'State of San Andreas security ID card with hologram stamp, class & barcode.',
  },
  {
    id: 'compact-hud',
    name: 'Minimalist Radar HUD',
    badge: 'CLEAN HUD',
    icon: 'Radar',
    description: 'Ultra-clean, compact translucent HUD that lets the Los Santos wallpaper shine.',
  },
];

export interface VisibleSections {
  experience: boolean;
  skills: boolean;
  projects: boolean;
  learning: boolean;
  about: boolean;
  contact: boolean;
}

export const WALLPAPERS: BgWallpaper[] = [
  {
    id: 'gta-v-los-santos',
    name: 'GTA V Los Santos Sunset Skyline (Official)',
    thumbnail: '/gta_v_los_santos.jpg',
    url: '/gta_v_los_santos.jpg',
    description: 'Iconic Los Santos sunset overlooking Maze Bank, freeways & downtown towers',
  },
  {
    id: 'gta-v-downtown',
    name: 'GTA V Los Santos Night Highway & Vinewood',
    thumbnail: '/gta_v_downtown.jpg',
    url: '/gta_v_downtown.jpg',
    description: 'Panoramic night city lights, multi-tier freeway interchange & mountain',
  },
  {
    id: 'gta-v-franklin',
    name: 'GTA V Franklin Clinton Rooftop (4K)',
    thumbnail: '/gta_v_franklin.jpg',
    url: '/gta_v_franklin.jpg',
    description: 'Franklin Clinton overlooking the illuminated Los Santos towers at dusk',
  },
  {
    id: 'gta-v-del-perro',
    name: 'GTA V Arcadius & Maze Bank Sunrise',
    thumbnail: '/gta_v_del_perro.jpg',
    url: '/gta_v_del_perro.jpg',
    description: 'Arcadius Business Center and Del Perro freeway under golden morning sun',
  },
  {
    id: 'gta-v-sunset-beach',
    name: 'GTA V Olympic Freeway & Police Chopper',
    thumbnail: '/gta_v_sunset_beach.jpg',
    url: '/gta_v_sunset_beach.jpg',
    description: 'Sunset over Olympic Freeway with police helicopter and high-rise skyline',
  },
  {
    id: 'gta-v-vespucci',
    name: 'GTA V Vinewood Hills Mountain Road',
    thumbnail: '/gta_v_vespucci.jpg',
    url: '/gta_v_vespucci.jpg',
    description: 'Sports car winding through Vinewood Hills toward Los Santos skyline',
  },
  {
    id: 'gta-v-moon-vinewood',
    name: 'GTA V Crescent Moon & Vinewood',
    thumbnail: '/gta_v_moon_vinewood.jpg',
    url: '/gta_v_moon_vinewood.jpg',
    description: 'Night Los Santos skyline under crescent moon with official GTA V logo',
  },
  {
    id: 'gta-v-ocean',
    name: 'GTA V Golden Hour Skyline Bridge',
    thumbnail: '/gta_v_ocean.jpg',
    url: '/gta_v_ocean.jpg',
    description: 'Templar Hotel and downtown skyline illuminated by golden sunset',
  },
];

export interface ThemeColors {
  background: string;
  surface: string;
  surfaceCard: string;
  muted: string;
  primary: string;
  accent: string;
  highlight: string;
}

export interface ThemeConfig {
  id: ThemeId;
  name: string;
  badge: string;
  description: string;
  colors: ThemeColors;
  lightColors: ThemeColors;
}

export const THEMES: Record<ThemeId, ThemeConfig> = {
  'los-santos': {
    id: 'los-santos',
    name: 'Los Santos Sunset Gold',
    badge: 'GOLD',
    description: 'Vinewood sunset gold & warm obsidian',
    colors: {
      background: '#0a0b10',
      surface: '#10121b',
      surfaceCard: '#181b28',
      muted: '#94a3b8',
      primary: '#f59e0b', // Rich Amber Gold
      accent: '#ec4899',  // Sunset Rose
      highlight: '#38bdf8', // Horizon Sky Blue
    },
    lightColors: {
      background: '#f8fafc',
      surface: '#ffffff',
      surfaceCard: '#f1f5f9',
      muted: '#64748b',
      primary: '#d97706', // High-contrast Deep Amber
      accent: '#db2777',  // Rich Rose
      highlight: '#0284c7', // Sky Azure
    },
  },
  'vice-neon': {
    id: 'vice-neon',
    name: 'Vice Neon Pulse',
    badge: 'NEON',
    description: 'Vibrant hot rose & electric violet glow',
    colors: {
      background: '#080612',
      surface: '#120e1e',
      surfaceCard: '#1c162e',
      muted: '#a1a1aa',
      primary: '#f43f5e', // Hot Coral Pink
      accent: '#8b5cf6',  // Electric Violet
      highlight: '#06b6d4', // Laser Aqua
    },
    lightColors: {
      background: '#faf5ff',
      surface: '#ffffff',
      surfaceCard: '#f3e8ff',
      muted: '#64748b',
      primary: '#e11d48', // High-contrast Coral
      accent: '#7c3aed',  // Royal Violet
      highlight: '#0891b2', // Deep Laser Aqua
    },
  },
  'pacific-azure': {
    id: 'pacific-azure',
    name: 'Pacific Cobalt & Cyan',
    badge: 'COBALT',
    description: 'Deep coastal cobalt & crisp aqua horizon',
    colors: {
      background: '#060b14',
      surface: '#0c1527',
      surfaceCard: '#13223f',
      muted: '#94a3b8',
      primary: '#3b82f6', // Royal Cobalt
      accent: '#06b6d4',  // Pure Aqua Cyan
      highlight: '#60a5fa', // Ice Cerulean
    },
    lightColors: {
      background: '#f0f9ff',
      surface: '#ffffff',
      surfaceCard: '#e0f2fe',
      muted: '#64748b',
      primary: '#2563eb', // Royal Cobalt Blue
      accent: '#0d9488',  // Pacific Teal
      highlight: '#0284c7', // Sky
    },
  },
  'emerald-luxury': {
    id: 'emerald-luxury',
    name: 'Rockford Hills Emerald',
    badge: 'EMERALD',
    description: 'Beverly Hills emerald with champagne gold',
    colors: {
      background: '#050e0b',
      surface: '#0a1c15',
      surfaceCard: '#112b20',
      muted: '#94a3b8',
      primary: '#10b981', // Radiant Emerald
      accent: '#14b8a6',  // Lagoon Teal
      highlight: '#f59e0b', // Champagne Gold
    },
    lightColors: {
      background: '#f0fdf4',
      surface: '#ffffff',
      surfaceCard: '#dcfce7',
      muted: '#64748b',
      primary: '#059669', // Deep Emerald
      accent: '#0f766e',  // Forest Lagoon
      highlight: '#d97706', // Champagne Gold
    },
  },
  'amethyst-royal': {
    id: 'amethyst-royal',
    name: 'Vinewood Royal Amethyst',
    badge: 'AMETHYST',
    description: 'Deep imperial violet & radiant magenta',
    colors: {
      background: '#0c0716',
      surface: '#170e28',
      surfaceCard: '#22143c',
      muted: '#a1a1aa',
      primary: '#a855f7', // Imperial Violet
      accent: '#d946ef',  // Vivid Magenta
      highlight: '#38bdf8', // Ice Blue
    },
    lightColors: {
      background: '#faf5ff',
      surface: '#ffffff',
      surfaceCard: '#f5f3ff',
      muted: '#64748b',
      primary: '#9333ea', // Deep Amethyst
      accent: '#c026d3',  // Fuchsia
      highlight: '#2563eb', // Indigo
    },
  },
  'crimson-heist': {
    id: 'crimson-heist',
    name: 'Los Santos Crimson Heist',
    badge: 'CRIMSON',
    description: 'High-stakes scarlet red & blazing amber',
    colors: {
      background: '#120606',
      surface: '#1f0d0d',
      surfaceCard: '#2d1414',
      muted: '#a1a1aa',
      primary: '#ef4444', // Scarlet Crimson
      accent: '#f97316',  // Fire Orange
      highlight: '#fbbf24', // Amber
    },
    lightColors: {
      background: '#fef2f2',
      surface: '#ffffff',
      surfaceCard: '#fee2e2',
      muted: '#64748b',
      primary: '#dc2626', // Deep Crimson
      accent: '#ea580c',  // Burnt Orange
      highlight: '#d97706', // Gold
    },
  },
  'vice-dark': {
    id: 'vice-dark',
    name: 'Stealth Titanium Carbon',
    badge: 'TITANIUM',
    description: 'Monochrome obsidian with electric blue',
    colors: {
      background: '#07080b',
      surface: '#111318',
      surfaceCard: '#1a1d24',
      muted: '#94a3b8',
      primary: '#f8fafc', // Titanium Platinum
      accent: '#38bdf8',  // Sky Horizon
      highlight: '#818cf8', // Electric Indigo
    },
    lightColors: {
      background: '#f8fafc',
      surface: '#ffffff',
      surfaceCard: '#f1f5f9',
      muted: '#475569',
      primary: '#0f172a', // Obsidian Platinum
      accent: '#0284c7',  // Sky Horizon
      highlight: '#475569', // Cool Slate
    },
  },
  'vice-light': {
    id: 'vice-light',
    name: 'Coastal Sapphire Luxe',
    badge: 'SAPPHIRE',
    description: 'Mediterranean sapphire ocean & coastal cyan',
    colors: {
      background: '#080e14',
      surface: '#101c27',
      surfaceCard: '#182939',
      muted: '#94a3b8',
      primary: '#38bdf8', // Mediterranean Sapphire
      accent: '#2dd4bf',  // Seafoam
      highlight: '#fb923c', // Sunset Tangerine
    },
    lightColors: {
      background: '#f8fafc',
      surface: '#ffffff',
      surfaceCard: '#f1f5f9',
      muted: '#475569',
      primary: '#2563eb', // Rich Sapphire
      accent: '#0d9488',  // Teal
      highlight: '#f97316', // Sunset Tangerine
    },
  },
  // Alias for backwards compatibility
  'vice-ocean': {
    id: 'vice-ocean',
    name: 'Los Santos Sunset Gold',
    badge: 'GOLD',
    description: 'Vinewood sunset gold & warm obsidian',
    colors: {
      background: '#0a0b10',
      surface: '#10121b',
      surfaceCard: '#181b28',
      muted: '#94a3b8',
      primary: '#f59e0b',
      accent: '#ec4899',
      highlight: '#38bdf8',
    },
    lightColors: {
      background: '#f8fafc',
      surface: '#ffffff',
      surfaceCard: '#f1f5f9',
      muted: '#64748b',
      primary: '#d97706',
      accent: '#db2777',
      highlight: '#0284c7',
    },
  },
};

interface ThemeContextType {
  // Theme Color Palette
  theme: ThemeId;
  setTheme: (_t: ThemeId | 'light' | 'dark') => void;
  cycleTheme: () => void;
  currentThemeConfig: ThemeConfig;

  // Display Mode (Light / Dark / System)
  mode: ColorMode;
  setMode: (_m: ColorMode) => void;
  cycleMode: () => void;
  effectiveMode: EffectiveMode;

  // Typography Family & Sizing
  fontStyle: FontStyleId;
  setFontStyle: (_f: FontStyleId) => void;
  textSize: TextSize;
  setTextSize: (_s: TextSize) => void;
  cycleTextSize: () => void;

  // Glassmorphism & FX
  glassStyle: GlassStyleId;
  setGlassStyle: (_g: GlassStyleId) => void;
  glassDensity: GlassDensity;
  setGlassDensity: (_d: GlassDensity) => void;
  bgEffects: boolean;
  setBgEffects: (_b: boolean) => void;
  bgOverlay: BgOverlayMode;
  setBgOverlay: (_m: BgOverlayMode) => void;
  toggleBgOverlay: () => void;

  // Wallpaper & Modal
  wallpaper: string;
  setWallpaper: (_url: string) => void;
  profileOpen: boolean;
  setProfileOpen: (_open: boolean) => void;

  // Tactical AI Terminal HUD & Recruiter Speed-Run
  aiTerminalOpen: boolean;
  setAiTerminalOpen: (_open: boolean) => void;
  toggleAiTerminal: () => void;
  recruiterOpen: boolean;
  setRecruiterOpen: (_open: boolean) => void;
  toggleRecruiterOpen: () => void;
  soundEnabled: boolean;
  setSoundEnabled: (_enabled: boolean) => void;
  toggleSound: () => void;

  // Circular GPS Radar Minimap
  minimapVisible: boolean;
  setMinimapVisible: (_show: boolean) => void;
  toggleMinimap: () => void;
  minimapExpanded: boolean;
  setMinimapExpanded: (_exp: boolean) => void;
  toggleMinimapExpanded: () => void;

  // Phase 3: Interactive Heist Planner & Code REPL
  heistPlannerOpen: boolean;
  setHeistPlannerOpen: (_open: boolean) => void;
  toggleHeistPlanner: () => void;
  codeReplOpen: boolean;
  setCodeReplOpen: (_open: boolean) => void;
  toggleCodeRepl: () => void;

  // Phase 4: 3D Constellation Skill Graph
  skillGraphOpen: boolean;
  setSkillGraphOpen: (_open: boolean) => void;
  toggleSkillGraph: () => void;

  // Card & Display Controls
  showProfileCard: boolean;
  setShowProfileCard: (_show: boolean) => void;
  toggleProfileCard: () => void;
  cardStyle: CardStyle;
  setCardStyle: (_style: CardStyle) => void;
  cycleCardStyle: () => void;

  // Page Sections Visibility
  visibleSections: VisibleSections;
  toggleSectionVisibility: (_section: keyof VisibleSections) => void;
  resetSectionVisibility: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const DEFAULT_SECTIONS: VisibleSections = {
  experience: true,
  skills: true,
  projects: true,
  learning: true,
  about: true,
  contact: true,
};

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  // Theme Color Palette
  const [theme, setThemeState] = useState<ThemeId>(() => {
    const saved = localStorage.getItem('gta_theme');
    if (saved && saved in THEMES && saved !== 'vice-ocean') return saved as ThemeId;
    return 'los-santos';
  });

  // Display Mode: 'dark' | 'light' | 'system'
  const [mode, setModeState] = useState<ColorMode>(() => {
    const saved = localStorage.getItem('portfolio_mode') as ColorMode | null;
    return saved === 'dark' || saved === 'light' || saved === 'system' ? saved : 'system';
  });

  // System Dark Mode Preference Listener
  const [systemIsDark, setSystemIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return true;
    try {
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    } catch {
      return true;
    }
  });

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    try {
      const media = window.matchMedia('(prefers-color-scheme: dark)');
      const listener = (e: MediaQueryListEvent) => setSystemIsDark(e.matches);
      if (media.addEventListener) {
        media.addEventListener('change', listener);
        return () => media.removeEventListener('change', listener);
      }
    } catch {
      // Ignore if unsupported
    }
  }, []);

  const effectiveMode: EffectiveMode = mode === 'system' ? (systemIsDark ? 'dark' : 'light') : mode;

  // Typography Family
  const [fontStyle, setFontStyleState] = useState<FontStyleId>(() => {
    const saved = localStorage.getItem('portfolio_font_style') as FontStyleId | null;
    if (saved === 'modern' || saved === 'cyber' || saved === 'editorial' || saved === 'clean') return saved;
    return 'modern';
  });

  // Glassmorphism Refraction Style
  const [glassStyle, setGlassStyleState] = useState<GlassStyleId>(() => {
    const saved = localStorage.getItem('portfolio_glass_style') as GlassStyleId | null;
    if (
      saved === 'liquid-ios' ||
      saved === 'liquid-android' ||
      saved === 'liquid-crystal' ||
      saved === 'frosted' ||
      saved === 'minimal' ||
      saved === 'liquid'
    ) {
      return saved === 'liquid' ? 'liquid-ios' : saved;
    }
    return 'liquid-ios';
  });

  const [glassDensity, setGlassDensityState] = useState<GlassDensity>(() => {
    const saved = localStorage.getItem('portfolio_glass_density') as GlassDensity | null;
    if (saved === 'clear' || saved === 'balanced' || saved === 'deep') return saved;
    return 'balanced';
  });

  const [textSize, setTextSizeState] = useState<TextSize>(() => {
    const saved = localStorage.getItem('gta_text_size');
    if (saved === 'large' || saved === 'xlarge' || saved === 'normal') return saved;
    return 'normal';
  });

  const [bgEffects, setBgEffects] = useState<boolean>(() => {
    const saved = localStorage.getItem('gta_bg_effects');
    return saved !== 'false';
  });

  const [bgOverlay, setBgOverlayState] = useState<BgOverlayMode>(() => {
    const saved = localStorage.getItem('gta_bg_overlay');
    if (saved === 'none' || saved === 'subtle' || saved === 'tinted') return saved;
    return 'none';
  });

  const [wallpaper, setWallpaperState] = useState<string>(() => {
    const saved = localStorage.getItem('gta_wallpaper');
    if (!saved || saved === '/Grand Theft Auto 6.jpg' || saved.includes('unsplash')) {
      return '/gta_v_los_santos.jpg';
    }
    return saved;
  });

  // Card Design Style State
  const [cardStyle, setCardStyleState] = useState<CardStyle>(() => {
    const saved = localStorage.getItem('gta_card_style');
    if (saved === 'dossier' || saved === 'character-wheel' || saved === 'license' || saved === 'compact-hud') {
      return saved as CardStyle;
    }
    return 'dossier';
  });

  // Card Visibility State (Show / Hide on page)
  const [showProfileCard, setShowProfileCardState] = useState<boolean>(() => {
    const saved = localStorage.getItem('gta_show_profile_card');
    return saved !== 'false';
  });

  // Page Sections Visibility State
  const [visibleSections, setVisibleSectionsState] = useState<VisibleSections>(() => {
    try {
      const saved = localStorage.getItem('gta_visible_sections');
      if (saved) {
        return { ...DEFAULT_SECTIONS, ...JSON.parse(saved) };
      }
    } catch {
      // ignore
    }
    return DEFAULT_SECTIONS;
  });

  const [profileOpen, setProfileOpen] = useState(false);
  const [aiTerminalOpen, setAiTerminalOpen] = useState(false);
  const [recruiterOpen, setRecruiterOpen] = useState(false);
  const [soundEnabled, setSoundEnabledState] = useState<boolean>(() => {
    const saved = localStorage.getItem('portfolio_sound_enabled');
    return saved !== 'false';
  });

  // Circular GPS Radar Minimap State
  const [minimapVisible, setMinimapVisibleState] = useState<boolean>(() => {
    const saved = localStorage.getItem('gta_minimap_visible');
    return saved !== 'false';
  });
  const [minimapExpanded, setMinimapExpandedState] = useState<boolean>(() => {
    const saved = localStorage.getItem('gta_minimap_expanded');
    return saved === 'true';
  });

  const toggleAiTerminal = () => setAiTerminalOpen((prev) => !prev);
  const toggleRecruiterOpen = () => setRecruiterOpen((prev) => !prev);
  const setSoundEnabled = (enabled: boolean) => {
    setSoundEnabledState(enabled);
    localStorage.setItem('portfolio_sound_enabled', String(enabled));
  };
  const toggleSound = () => setSoundEnabled(!soundEnabled);

  const setMinimapVisible = (v: boolean) => {
    setMinimapVisibleState(v);
    localStorage.setItem('gta_minimap_visible', String(v));
  };
  const toggleMinimap = () => setMinimapVisible(!minimapVisible);

  const setMinimapExpanded = (exp: boolean) => {
    setMinimapExpandedState(exp);
    localStorage.setItem('gta_minimap_expanded', String(exp));
  };
  const toggleMinimapExpanded = () => setMinimapExpanded(!minimapExpanded);

  const [heistPlannerOpen, setHeistPlannerOpen] = useState(false);
  const [codeReplOpen, setCodeReplOpen] = useState(false);
  const [skillGraphOpen, setSkillGraphOpen] = useState(false);

  const toggleHeistPlanner = () => setHeistPlannerOpen((prev) => !prev);
  const toggleCodeRepl = () => setCodeReplOpen((prev) => !prev);
  const toggleSkillGraph = () => setSkillGraphOpen((prev) => !prev);

  // Global Keyboard Shortcuts (Ctrl+K for AI Terminal, R for Speed-Run, Esc to close)
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const activeEl = document.activeElement;
      const isInput =
        activeEl &&
        (activeEl.tagName === 'INPUT' ||
          activeEl.tagName === 'TEXTAREA' ||
          activeEl.getAttribute('contenteditable') === 'true');

      // Esc closes any open modal
      if (e.key === 'Escape') {
        setProfileOpen(false);
        setAiTerminalOpen(false);
        setRecruiterOpen(false);
        setHeistPlannerOpen(false);
        setCodeReplOpen(false);
        setSkillGraphOpen(false);
        return;
      }

      // Ctrl + K or Cmd + K opens AI Terminal
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setAiTerminalOpen((prev) => !prev);
        return;
      }

      // 'R' or 'r' opens Recruiter Speed-Run Dashboard when not typing in an input
      if (
        !isInput &&
        !e.ctrlKey &&
        !e.metaKey &&
        !e.altKey &&
        (e.key === 'r' || e.key === 'R')
      ) {
        e.preventDefault();
        setRecruiterOpen((prev) => !prev);
        return;
      }

      // 'H' or 'h' opens Interactive Heist Planner when not typing in an input
      if (
        !isInput &&
        !e.ctrlKey &&
        !e.metaKey &&
        !e.altKey &&
        (e.key === 'h' || e.key === 'H')
      ) {
        e.preventDefault();
        setHeistPlannerOpen((prev) => !prev);
        return;
      }

      // 'C' or 'c' opens Interactive Code REPL when not typing in an input
      if (
        !isInput &&
        !e.ctrlKey &&
        !e.metaKey &&
        !e.altKey &&
        (e.key === 'c' || e.key === 'C')
      ) {
        e.preventDefault();
        setCodeReplOpen((prev) => !prev);
        return;
      }

      // 'M' or 'm' toggles GPS Radar Minimap when not typing in an input
      if (
        !isInput &&
        !e.ctrlKey &&
        !e.metaKey &&
        !e.altKey &&
        (e.key === 'm' || e.key === 'M')
      ) {
        e.preventDefault();
        setMinimapVisibleState((prev) => {
          const next = !prev;
          localStorage.setItem('gta_minimap_visible', String(next));
          return next;
        });
        return;
      }

      // 'G' or 'g' opens 3D Constellation Skill Graph when not typing in an input
      if (
        !isInput &&
        !e.ctrlKey &&
        !e.metaKey &&
        !e.altKey &&
        (e.key === 'g' || e.key === 'G')
      ) {
        e.preventDefault();
        setSkillGraphOpen((prev) => !prev);
        return;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const setTheme = (t: ThemeId | 'light' | 'dark') => {
    if (t === 'light') {
      setMode('light');
      return;
    }
    if (t === 'dark') {
      setMode('dark');
      return;
    }
    let resolved: ThemeId = 'los-santos';
    if (t in THEMES) resolved = t as ThemeId;

    setThemeState(resolved);
    localStorage.setItem('gta_theme', resolved);
  };

  const setMode = (m: ColorMode) => {
    setModeState(m);
    localStorage.setItem('portfolio_mode', m);
    localStorage.setItem('theme', m === 'system' ? (systemIsDark ? 'dark' : 'light') : m);
  };

  const cycleMode = () => {
    const order: ColorMode[] = ['dark', 'light', 'system'];
    const next = order[(order.indexOf(mode) + 1) % order.length];
    setMode(next);
  };

  const setFontStyle = (f: FontStyleId) => {
    setFontStyleState(f);
    localStorage.setItem('portfolio_font_style', f);
  };

  const setGlassStyle = (g: GlassStyleId) => {
    setGlassStyleState(g);
    localStorage.setItem('portfolio_glass_style', g);
  };

  const setGlassDensity = (d: GlassDensity) => {
    setGlassDensityState(d);
    localStorage.setItem('portfolio_glass_density', d);
  };

  const setTextSize = (s: TextSize) => {
    setTextSizeState(s);
    localStorage.setItem('gta_text_size', s);
  };

  const setBgOverlay = (m: BgOverlayMode) => {
    setBgOverlayState(m);
    localStorage.setItem('gta_bg_overlay', m);
  };

  const toggleBgOverlay = () => {
    const order: BgOverlayMode[] = ['none', 'subtle', 'tinted'];
    const next = order[(order.indexOf(bgOverlay) + 1) % order.length];
    setBgOverlay(next);
  };

  const setWallpaper = (url: string) => {
    setWallpaperState(url);
    localStorage.setItem('gta_wallpaper', url);
  };

  const setCardStyle = (style: CardStyle) => {
    setCardStyleState(style);
    localStorage.setItem('gta_card_style', style);
  };

  const cycleCardStyle = () => {
    const order: CardStyle[] = ['dossier', 'character-wheel', 'license', 'compact-hud'];
    const next = order[(order.indexOf(cardStyle) + 1) % order.length];
    setCardStyle(next);
  };

  const setShowProfileCard = (show: boolean) => {
    setShowProfileCardState(show);
    localStorage.setItem('gta_show_profile_card', String(show));
  };

  const toggleProfileCard = () => {
    setShowProfileCard(!showProfileCard);
  };

  const toggleSectionVisibility = (section: keyof VisibleSections) => {
    setVisibleSectionsState((prev) => {
      const updated = { ...prev, [section]: !prev[section] };
      localStorage.setItem('gta_visible_sections', JSON.stringify(updated));
      return updated;
    });
  };

  const resetSectionVisibility = () => {
    setVisibleSectionsState(DEFAULT_SECTIONS);
    localStorage.setItem('gta_visible_sections', JSON.stringify(DEFAULT_SECTIONS));
  };

  const cycleTextSize = () => {
    const order: TextSize[] = ['normal', 'large', 'xlarge'];
    const next = order[(order.indexOf(textSize) + 1) % order.length];
    setTextSize(next);
  };

  const cycleTheme = () => {
    const order: ThemeId[] = [
      'los-santos',
      'vice-neon',
      'pacific-azure',
      'emerald-luxury',
      'amethyst-royal',
      'crimson-heist',
      'vice-dark',
      'vice-light',
    ];
    const next = order[(order.indexOf(theme) + 1) % order.length];
    setTheme(next);
  };

  // Sync design tokens to DOM CSS variables & classes
  useEffect(() => {
    const root = document.documentElement;

    // Reset mode classes
    root.classList.remove('light', 'dark');
    root.classList.add(effectiveMode);

    // Reset font styles
    root.classList.remove('font-modern', 'font-cyber', 'font-editorial', 'font-clean');
    root.classList.add(`font-${fontStyle}`);

    // Reset glass styles
    root.classList.remove(
      'glass-liquid',
      'glass-liquid-ios',
      'glass-liquid-android',
      'glass-liquid-crystal',
      'glass-frosted',
      'glass-minimal'
    );
    root.classList.add(`glass-${glassStyle}`);
    if (glassStyle === 'liquid-ios' || glassStyle === 'liquid') {
      root.classList.add('glass-liquid');
    }

    // Reset glass density
    root.classList.remove('glass-density-clear', 'glass-density-balanced', 'glass-density-deep');
    root.classList.add(`glass-density-${glassDensity}`);

    // Reset text scaling and overlay classes
    root.classList.remove('text-size-normal', 'text-size-large', 'text-size-xlarge');
    root.classList.add(`text-size-${textSize}`);
    root.classList.remove('overlay-none', 'overlay-subtle', 'overlay-tinted');
    root.classList.add(`overlay-${bgOverlay}`);

    // Theme CSS classes
    root.classList.remove(
      'theme-los-santos',
      'theme-vice-neon',
      'theme-pacific-azure',
      'theme-emerald-luxury',
      'theme-amethyst-royal',
      'theme-crimson-heist',
      'theme-vice-dark',
      'theme-vice-light',
      'theme-vice-ocean'
    );
    root.classList.add(`theme-${theme}`);

    // Resolve active palette based on light/dark mode
    const conf = THEMES[theme] || THEMES['los-santos'];
    const activePalette = effectiveMode === 'light' ? conf.lightColors : conf.colors;

    const setVar = (name: string, hex: string) => {
      const v = hexToRgb(hex);
      root.style.setProperty(`--${name}`, `${v.r} ${v.g} ${v.b}`);
    };

    setVar('background', activePalette.background);
    setVar('surface', activePalette.surface);
    setVar('surface-card', activePalette.surfaceCard);
    setVar('muted', activePalette.muted);
    setVar('primary', activePalette.primary);
    setVar('accent', activePalette.accent);
    setVar('highlight', activePalette.highlight);

    // Font size scaling factors
    if (textSize === 'large') {
      root.style.setProperty('--font-scale', '1.1');
    } else if (textSize === 'xlarge') {
      root.style.setProperty('--font-scale', '1.2');
    } else {
      root.style.setProperty('--font-scale', '1');
    }
  }, [theme, effectiveMode, fontStyle, glassStyle, glassDensity, textSize, bgOverlay]);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
        cycleTheme,
        currentThemeConfig: THEMES[theme] || THEMES['los-santos'],
        mode,
        setMode,
        cycleMode,
        effectiveMode,
        fontStyle,
        setFontStyle,
        textSize,
        setTextSize,
        cycleTextSize,
        glassStyle,
        setGlassStyle,
        glassDensity,
        setGlassDensity,
        bgEffects,
        setBgEffects: (b) => {
          setBgEffects(b);
          localStorage.setItem('gta_bg_effects', String(b));
        },
        bgOverlay,
        setBgOverlay,
        toggleBgOverlay,
        wallpaper,
        setWallpaper,
        profileOpen,
        setProfileOpen,
        aiTerminalOpen,
        setAiTerminalOpen,
        toggleAiTerminal,
        recruiterOpen,
        setRecruiterOpen,
        toggleRecruiterOpen,
        soundEnabled,
        setSoundEnabled,
        toggleSound,
        minimapVisible,
        setMinimapVisible,
        toggleMinimap,
        minimapExpanded,
        setMinimapExpanded,
        toggleMinimapExpanded,
        heistPlannerOpen,
        setHeistPlannerOpen,
        toggleHeistPlanner,
        codeReplOpen,
        setCodeReplOpen,
        toggleCodeRepl,
        skillGraphOpen,
        setSkillGraphOpen,
        toggleSkillGraph,
        showProfileCard,
        setShowProfileCard,
        toggleProfileCard,
        cardStyle,
        setCardStyle,
        cycleCardStyle,
        visibleSections,
        toggleSectionVisibility,
        resetSectionVisibility,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}

function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const cleaned = hex.replace('#', '');
  const full =
    cleaned.length === 3
      ? cleaned
          .split('')
          .map((c) => c + c)
          .join('')
      : cleaned;
  const num = parseInt(full, 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
}
