import React, { createContext, useContext, useEffect, useState } from 'react';

export type ThemeId = 'vice-ocean' | 'vice-neon' | 'vice-dark' | 'vice-light';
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
    icon: '⭐',
    description: 'Police wanted level stars, tactical brackets, case number, and glowing stat bars.',
  },
  {
    id: 'character-wheel',
    name: 'GTA V Character Wheel',
    badge: 'SPECIAL ABILITY',
    icon: '⚡',
    description: 'Iconic Michael/Franklin/Trevor switcher HUD, ability gauge & radial attributes.',
  },
  {
    id: 'license',
    name: 'San Andreas Driver License',
    badge: 'OFFICIAL ID',
    icon: '🪪',
    description: 'State of San Andreas security ID card with hologram stamp, class & barcode.',
  },
  {
    id: 'compact-hud',
    name: 'Minimalist Radar HUD',
    badge: 'CLEAN HUD',
    icon: '🎯',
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
  'vice-ocean': {
    id: 'vice-ocean',
    name: 'Vice Ocean',
    badge: '🌊',
    description: 'GTA VI Vice City tropical ocean & sky blue vibe',
    colors: {
      background: '#041224',
      surface: '#071f3a',
      surfaceCard: '#0c2e54',
      muted: '#94a3b8',
      primary: '#0ea5e9', // Sky blue
      accent: '#22d3ee', // Aqua cyan
      highlight: '#38bdf8', // Bright cerulean
    },
  },
  'vice-neon': {
    id: 'vice-neon',
    name: 'Vice Neon Sunset',
    badge: '🌆',
    description: 'Iconic magenta sunset & neon purple glow',
    colors: {
      background: '#0e0618',
      surface: '#1d0b30',
      surfaceCard: '#2d1448',
      muted: '#a8a29e',
      primary: '#f43f5e', // Hot pink
      accent: '#a855f7', // Electric purple
      highlight: '#f97316', // Sunset orange
    },
  },
  'vice-dark': {
    id: 'vice-dark',
    name: 'Midnight Vice',
    badge: '🌃',
    description: 'Deep stealth dark navy & electric laser cyan',
    colors: {
      background: '#030712',
      surface: '#0f172a',
      surfaceCard: '#1e293b',
      muted: '#64748b',
      primary: '#06b6d4', // Laser cyan
      accent: '#10b981', // Emerald
      highlight: '#38bdf8', // Ice blue
    },
  },
  'vice-light': {
    id: 'vice-light',
    name: 'Daylight Coast',
    badge: '☀️',
    description: 'Bright tropical daylight & crystal turquoise water',
    colors: {
      background: '#f0f9ff',
      surface: '#ffffff',
      surfaceCard: '#e0f2fe',
      muted: '#475569',
      primary: '#0284c7', // Ocean deep blue
      accent: '#0891b2', // Teal
      highlight: '#ea580c', // Tangerine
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
    if (saved && saved in THEMES) return saved as ThemeId;
    const legacy = localStorage.getItem('theme');
    if (legacy === 'light') return 'vice-light';
    return 'vice-ocean';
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
    let resolved: ThemeId = 'vice-ocean';
    if (t === 'light') resolved = 'vice-light';
    else if (t === 'dark') resolved = 'vice-ocean';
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
    const order: ThemeId[] = ['vice-ocean', 'vice-neon', 'vice-dark', 'vice-light'];
    const next = order[(order.indexOf(theme) + 1) % order.length];
    setTheme(next);
  };

  // Sync design tokens to DOM CSS variables
  useEffect(() => {
    const root = document.documentElement;

    // Reset classes
    root.classList.remove(
      'theme-vice-ocean',
      'theme-vice-neon',
      'theme-vice-dark',
      'theme-vice-light',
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
