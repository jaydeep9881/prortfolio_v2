# Professional UI & Copywriting Guidelines

All user interfaces, design tokens, and application copy in this repository must adhere to executive-level software engineering and design standards (comparable to Apple, Linear, Stripe, and Rockstar Games).

## 1. Zero Slang & Informal Copy
- **Never use informal regional slang or colloquial translations** in user-facing UI labels (e.g., forbidden: `Large (Badi)`, `Chhota`, `Bada`, or casual shortcuts).
- Use clear, unambiguous, international English design terminology:
  - Text sizing: `Default (100%)`, `Large (110%)`, `Extra Large (120%)`.
  - Component sizing: `Compact`, `Default`, `Expanded`.
  - Statuses: `Available`, `Active`, `Production Ready`, `In Progress`.

## 2. Zero Crude Emojis as UI Controls or Icons
- **Never use raw Unicode emojis** (👑, 🌆, 🌊, 💎, ⚡, ☀️, 🎭, 🖼️, 🪪, 🎯, 🤖, ☕, 🐍, etc.) as primary UI icons, navigation buttons, or theme representations.
- Always use crisp, scalable vector icons from **`lucide-react`** or dedicated SVG components (e.g., `BrandIcons.tsx`).
- For theme representations, use visual color swatch gradients, ambient glowing rings, or semantic typography badges (`GOLD`, `NEON`, `COBALT`, `EMERALD`, `TITANIUM`, `DAYLIGHT`).

## 3. Zero Leaked Developer Implementation Jargon
- Never expose internal implementation details or developer notes in consumer-facing titles:
  - Bad: `SELECT THEME (TOKEN-BASED)` -> Good: `SELECT THEME PALETTE`
  - Bad: `BACKGROUND WALLPAPER (INTERNET & LOCAL)` -> Good: `CINEMATIC WALLPAPER GALLERY`
  - Bad: `HERO PROFILE CARD DESIGN (HUD STYLE)` -> Good: `HERO PROFILE CARD LAYOUT`
  - Bad: `PAGE DISPLAY & SHOW / HIDE OPTIONS` -> Good: `SECTION & COMPONENT VISIBILITY`
  - Bad: `MISSION 01 / PASSED ★★★` -> Good: `SYSTEM 01 / PRODUCTION READY`

## 4. Typography, Layout, and Truncation Polish
- Never allow text to truncate mid-word or leave dangling punctuation (e.g., `hour,...`).
- Write concise, punchy copy designed to fit its container without hard `line-clamp-1` chopping.
- Maintain high-contrast legibility across dark and light themes using the established CSS variable tokens.

## 5. Modern Glassmorphism & Micro-Interactions
- Use refined border radii (`rounded-xl`, `rounded-2xl`, `rounded-3xl`) with 1px subtle borders (`border-white/10`).
- Ensure hover states have smooth transitions (`transition-all duration-200` or `duration-300`) with subtle elevation and soft ambient glows.
- Use vector arrow icons (`ArrowRight`, `ArrowUpRight`) instead of raw Unicode arrow symbols (`➔`, `->`).
