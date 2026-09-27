# Repository Guidelines & Standards: Jaydeep Chaudhari Portfolio

## Design & UI Engineering Rules

### 1. Professional Copywriting Standards
- **Zero Colloquial Slang**: Never include casual regional words (e.g. `Large (Badi)`) or informal slang in UI labels. All UI copy must be executive-level, clear, and professional international English.
- **Sizing Standards**: Text sizing controls must be labeled `Default (100%)`, `Large (110%)`, and `Extra Large (120%)`.

### 2. Iconography & Visual Assets
- **No Raw Emojis**: Never use crude Unicode emojis (👑, 🌆, 🌊, 💎, ⚡, ☀️, 🎭, 🖼️, 🪪, 🎯, etc.) as primary UI buttons, icons, or theme markers.
- **Vector Icons**: Exclusively use `lucide-react` or dedicated SVG vector components (e.g., `BrandIcons.tsx` for GitHub & LinkedIn).
- **Theme Previews**: Render clean geometric color swatches with subtle gradient halos, rather than emojis.

### 3. Layout, Contrast, and Copy Polish
- **No Awkward Truncation**: Write concise copy that fits comfortably without arbitrary `line-clamp-1` chopping text mid-sentence or mid-word (e.g. `hour,...`).
- **User-Centric Headings**: Avoid leaking developer implementation jargon in user-facing UI titles (e.g., avoid `(TOKEN-BASED)`). Keep headings polished, clean, and elegant.
- **Micro-Interactions**: Use vector arrows (`ArrowRight`, `ArrowUpRight`) rather than raw symbols (`➔`, `->`).

## Git & Version Control Rules

### Explicit Authorization Required for Git Commits & Pushes
- **No Automatic Commits**: NEVER run `git commit` automatically under any circumstances unless the USER explicitly requests a commit.
- **No Automatic Pushes**: NEVER run `git push` automatically under any circumstances unless the USER explicitly requests a push.
- **Verify Without Committing**: Run lints, type-checks, tests, and builds freely to ensure quality, but leave git staging (`git add`), committing (`git commit`), and pushing (`git push`) strictly for explicit user authorization.
