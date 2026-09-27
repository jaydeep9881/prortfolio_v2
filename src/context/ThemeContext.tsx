import React, { createContext, useContext, useEffect, useState } from 'react';

export type ThemeId =
  | 'los-santos'
  | 'vice-neon'
  | 'pacific-azure'
  | 'emerald-luxury'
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

export interface ThemeConfig {
  id: ThemeId;
  name: string;
  badge: string;
  description: string;
  colors: {
    background: string;
    surface: string;
    surfaceCard: string;
    muted: string;
    primary: string;
    accent: string;
    highlight: string;
  };
}

export const THEMES: Record<ThemeId, ThemeConfig> = {
  'los-santos': {
    id: 'los-santos',
    name: 'Los Santos Sunset Gold',
    badge: '👑',
    description: 'Iconic Vinewood golden hour, amber glow & luxury obsidian glass',
    colors: {
      background: '#0a0b10',
      surface: '#10121b',
      surfaceCard: '#181b28',
      muted: '#94a3b8',
      primary: '#f59e0b', // Rich Amber Gold
      accent: '#ec4899',  // Sunset Rose
      highlight: '#38bdf8', // Horizon Sky Blue
    },
  },
  'vice-neon': {
    id: 'vice-neon',
    name: 'Vice Neon Pulse',
    badge: '🌆',
    description: 'High-fashion hot coral & electric violet night club aura',
    colors: {
      background: '#080612',
      surface: '#120e1e',
      surfaceCard: '#1c162e',
      muted: '#a1a1aa',
      primary: '#f43f5e', // Hot Coral Pink
      accent: '#8b5cf6',  // Electric Violet
      highlight: '#06b6d4', // Laser Aqua
    },
  },
  'pacific-azure': {
    id: 'pacific-azure',
    name: 'Pacific Cobalt & Cyan',
    badge: '🌊',
    description: 'Refined California deep coastal royal cobalt & aqua horizon',
    colors: {
      background: '#060b14',
      surface: '#0c1527',
      surfaceCard: '#13223f',
      muted: '#94a3b8',
      primary: '#3b82f6', // Royal Cobalt
      accent: '#06b6d4',  // Pure Aqua Cyan
      highlight: '#60a5fa', // Ice Cerulean
    },
  },
  'emerald-luxury': {
    id: 'emerald-luxury',
    name: 'Rockford Hills Emerald',
    badge: '💎',
    description: 'Vinewood Beverly luxury emerald with champagne gold accents',
    colors: {
      background: '#050e0b',
      surface: '#0a1c15',
      surfaceCard: '#112b20',
      muted: '#94a3b8',
      primary: '#10b981', // Radiant Emerald
      accent: '#14b8a6',  // Lagoon Teal
      highlight: '#f59e0b', // Champagne Gold
    },
  },
  'vice-dark': {
    id: 'vice-dark',
    name: 'Stealth Titanium Carbon',
    badge: '⚡',
    description: 'Ultra-clean monochrome obsidian with electric blue highlights',
    colors: {
      background: '#07080b',
      surface: '#111318',
      surfaceCard: '#1a1d24',
      muted: '#94a3b8',
      primary: '#f8fafc', // Titanium Platinum
      accent: '#38bdf8',  // Sky Horizon
      highlight: '#818cf8', // Electric Indigo
    },
  },
  'vice-light': {
    id: 'vice-light',
    name: 'Daylight Coast Luxe',
    badge: '☀️',
    description: 'Pristine frosted glass daylight & rich sapphire ocean tones',
    colors: {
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
    badge: '👑',
    description: 'Iconic Vinewood golden hour, amber glow & luxury obsidian glass',
    colors: {
      background: '#0a0b10',
      surface: '#10121b',
      surfaceCard: '#181b28',
      muted: '#94a3b8',
      primary: '#f59e0b',
      accent: '#ec4899',
      highlight: '#38bdf8',
    },
  },
};

interface ThemeContextType {
  theme: ThemeId;
  setTheme: (_t: ThemeId | 'light' | 'dark') => void;
  textSize: TextSize;
  setTextSize: (_s: TextSize) => void;
  cycleTextSize: () => void;
  bgEffects: boolean;
  setBgEffects: (_b: boolean) => void;
  bgOverlay: BgOverlayMode;
  setBgOverlay: (_m: BgOverlayMode) => void;
  toggleBgOverlay: () => void;
  wallpaper: string;
  setWallpaper: (_url: string) => void;
  profileOpen: boolean;
  setProfileOpen: (_open: boolean) => void;
  currentThemeConfig: ThemeConfig;
  cycleTheme: () => void;
  // Card & Display Controls
  showProfileCard: boolean;
  setShowProfileCard: (_show: boolean) => void;
  toggleProfileCard: () => void;
  cardStyle: CardStyle;
  setCardStyle: (_style: CardStyle) => void;
  cycleCardStyle: () => void;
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
  const [theme, setThemeState] = useState<ThemeId>(() => {
    const saved = localStorage.getItem('gta_theme');
    if (saved && saved in THEMES && saved !== 'vice-ocean') return saved as ThemeId;
    return 'los-santos';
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
    // Default to 'none' so user gets clean, natural, un-tinted GTA V background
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

  const setTheme = (t: ThemeId | 'light' | 'dark') => {
    let resolved: ThemeId = 'los-santos';
    if (t === 'light') resolved = 'vice-light';
    else if (t === 'dark') resolved = 'vice-dark';
    else if (t in THEMES) resolved = t as ThemeId;

    setThemeState(resolved);
    localStorage.setItem('gta_theme', resolved);
    localStorage.setItem('theme', resolved === 'vice-light' ? 'light' : 'dark');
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
      'vice-dark',
      'vice-light',
    ];
    const next = order[(order.indexOf(theme) + 1) % order.length];
    setTheme(next);
  };

  // Sync design tokens to DOM CSS variables
  useEffect(() => {
    const root = document.documentElement;

    // Reset classes
    root.classList.remove(
      'theme-los-santos',
      'theme-vice-neon',
      'theme-pacific-azure',
      'theme-emerald-luxury',
      'theme-vice-dark',
      'theme-vice-light',
      'theme-vice-ocean',
      'light',
      'dark',
      'overlay-none',
      'overlay-subtle',
      'overlay-tinted'
    );
    root.classList.remove('text-size-normal', 'text-size-large', 'text-size-xlarge');

    // Add theme & mode classes
    root.classList.add(`theme-${theme}`);
    root.classList.add(theme === 'vice-light' ? 'light' : 'dark');
    root.classList.add(`text-size-${textSize}`);
    root.classList.add(`overlay-${bgOverlay}`);

    // Update CSS variables for full token-based styling
    const conf = THEMES[theme];
    const setVar = (name: string, hex: string) => {
      const v = hexToRgb(hex);
      root.style.setProperty(`--${name}`, `${v.r} ${v.g} ${v.b}`);
    };

    setVar('background', conf.colors.background);
    setVar('surface', conf.colors.surface);
    setVar('surface-card', conf.colors.surfaceCard);
    setVar('muted', conf.colors.muted);
    setVar('primary', conf.colors.primary);
    setVar('accent', conf.colors.accent);
    setVar('highlight', conf.colors.highlight);

    // Font size scaling factors
    if (textSize === 'large') {
      root.style.setProperty('--font-scale', '1.125');
    } else if (textSize === 'xlarge') {
      root.style.setProperty('--font-scale', '1.25');
    } else {
      root.style.setProperty('--font-scale', '1');
    }
  }, [theme, textSize, bgOverlay]);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
        textSize,
        setTextSize,
        cycleTextSize,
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
        currentThemeConfig: THEMES[theme],
        cycleTheme,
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
