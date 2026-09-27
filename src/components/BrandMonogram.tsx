import { useTheme } from '../context/ThemeContext';

export default function BrandMonogram({ className = '' }: { className?: string }) {
  let currentThemeConfig;
  try {
    currentThemeConfig = useTheme()?.currentThemeConfig;
  } catch {
    currentThemeConfig = null;
  }
  const primaryColor = currentThemeConfig?.colors.primary || '#f59e0b';
  const accentColor = currentThemeConfig?.colors.accent || '#ec4899';

  return (
    <div
      className={`relative w-9 h-9 sm:w-10 sm:h-10 shrink-0 group-hover:scale-105 transition-all duration-300 ${className}`}
      title="Jaydeep Chaudhari Monogram Insignia"
    >
      {/* Ambient Luxury Glow */}
      <div
        className="absolute inset-0 rounded-xl opacity-40 blur-md transition-opacity duration-300 group-hover:opacity-75"
        style={{
          background: `radial-gradient(circle, ${primaryColor} 0%, ${accentColor} 70%, transparent 100%)`,
        }}
      />

      {/* Custom Vector Insignia SVG */}
      <svg
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative w-full h-full drop-shadow-md"
      >
        <defs>
          {/* Dynamic Theme Gradient */}
          <linearGradient id="jcThemeGrad" x1="0" y1="0" x2="44" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={primaryColor} />
            <stop offset="100%" stopColor={accentColor} />
          </linearGradient>

          {/* Background Gradient */}
          <linearGradient id="jcBgGrad" x1="0" y1="0" x2="44" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#181a24" />
            <stop offset="100%" stopColor="#0c0e14" />
          </linearGradient>

          {/* Inner Monogram Fill Gradient */}
          <linearGradient id="jcTextGrad" x1="8" y1="8" x2="36" y2="36" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="60%" stopColor={primaryColor} />
            <stop offset="100%" stopColor={accentColor} />
          </linearGradient>
        </defs>

        {/* Outer Chamfered Cyber-Shield Base */}
        <polygon
          points="10,2 34,2 42,10 42,34 34,42 10,42 2,34 2,10"
          fill="url(#jcBgGrad)"
          stroke="url(#jcThemeGrad)"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />

        {/* Subtle Tech Corner HUD Tick Marks */}
        <line x1="6" y1="6" x2="11" y2="6" stroke={primaryColor} strokeWidth="1" strokeOpacity="0.6" />
        <line x1="6" y1="6" x2="6" y2="11" stroke={primaryColor} strokeWidth="1" strokeOpacity="0.6" />
        <line x1="38" y1="38" x2="33" y2="38" stroke={accentColor} strokeWidth="1" strokeOpacity="0.6" />
        <line x1="38" y1="38" x2="38" y2="33" stroke={accentColor} strokeWidth="1" strokeOpacity="0.6" />

        {/* Bespoke Geometric "JC" Monogram */}
        {/* Letter "J": Left vertical column descending and hooking smoothly to the right */}
        <path
          d="M 17 12 L 21.5 12 L 21.5 25.5 C 21.5 28.5 19.5 31 16 31 C 13.5 31 11.5 29.5 11 27 L 14.5 25.8 C 14.8 26.8 15.3 27.2 16 27.2 C 17.2 27.2 17.8 26.3 17.8 25 L 17.8 12 Z"
          fill="url(#jcTextGrad)"
        />

        {/* Letter "C": Right hexagonal curved embrace framing the monogram */}
        <path
          d="M 33 17 L 29.5 19.2 C 28.8 17.8 27.6 16.8 26 16.8 C 23.2 16.8 21.2 19.2 21.2 22 C 21.2 24.8 23.2 27.2 26 27.2 C 27.6 27.2 28.8 26.2 29.5 24.8 L 33 27 C 31.8 29.5 29.2 31.2 26 31.2 C 20.8 31.2 17.2 27.2 17.2 22 C 17.2 16.8 20.8 12.8 26 12.8 C 29.2 12.8 31.8 14.5 33 17 Z"
          fill="url(#jcThemeGrad)"
          fillOpacity="0.95"
        />

        {/* Center Connection Pip */}
        <circle cx="21.5" cy="22" r="1.5" fill="#ffffff" />
      </svg>

      {/* Active Live Status Node on Top-Right Corner */}
      <span className="absolute -top-1 -right-1 flex h-3 w-3">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
        <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500 border-2 border-[#0a0b10]" />
      </span>
    </div>
  );
}
