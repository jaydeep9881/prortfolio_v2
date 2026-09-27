import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { playCheatSuccess, playMatrixSound, playWarpSound } from '../utils/audio';

/**
 * Cheat Code Engine
 * Registers hidden GTA V / Konami-inspired cheat sequences triggered by keyboard input.
 * Displays cinematic notification overlays on activation and fires special visual/audio effects.
 */

export type CheatId =
  | 'KONAMI'
  | 'MATRIX'
  | 'JARVIS'
  | 'HEIST'
  | 'WARP'
  | 'SKILL3D'
  | 'SPEEDRUN';

export interface CheatCode {
  id: CheatId;
  sequence: string[];
  label: string;
  subtitle: string;
  effect: string;
  color: string;
}

export const CHEAT_CODES: CheatCode[] = [
  {
    id: 'KONAMI',
    sequence: ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'],
    label: 'KONAMI CODE ACTIVATED',
    subtitle: '↑↑↓↓←→←→BA — Classic infinite lives mode engaged.',
    effect: 'gold-flash',
    color: '#f59e0b',
  },
  {
    id: 'MATRIX',
    sequence: ['m', 'a', 't', 'r', 'i', 'x'],
    label: 'MATRIX RAIN INITIATED',
    subtitle: 'Wake up, Neo... The portfolio has you.',
    effect: 'matrix',
    color: '#10b981',
  },
  {
    id: 'JARVIS',
    sequence: ['j', 'a', 'r', 'v', 'i', 's'],
    label: 'JARVIS AI TERMINAL LAUNCHED',
    subtitle: 'Good evening. I am ready to assist.',
    effect: 'launch-ai',
    color: '#06b6d4',
  },
  {
    id: 'HEIST',
    sequence: ['h', 'e', 'i', 's', 't'],
    label: 'LESTER\'S HEIST BOARD UNLOCKED',
    subtitle: 'Alright, listen up. Here\'s the plan...',
    effect: 'launch-heist',
    color: '#f59e0b',
  },
  {
    id: 'WARP',
    sequence: ['w', 'a', 'r', 'p'],
    label: 'HYPERSPACE WARP ENGAGED',
    subtitle: 'Jumping to lightspeed. Hold on.',
    effect: 'warp',
    color: '#8b5cf6',
  },
  {
    id: 'SKILL3D',
    sequence: ['s', 'k', 'i', 'l', 'l'],
    label: '3D CONSTELLATION GRAPH UNLOCKED',
    subtitle: 'Explore the full-stack skill universe in 3D.',
    effect: 'launch-skill-graph',
    color: '#06b6d4',
  },
  {
    id: 'SPEEDRUN',
    sequence: ['s', 'p', 'e', 'e', 'd'],
    label: '60-SECOND SPEED-RUN ENGAGED',
    subtitle: 'You have exactly 60 seconds. Make them count.',
    effect: 'launch-speedrun',
    color: '#f59e0b',
  },
];

// Maximum key sequence window (seconds) before reset
const SEQUENCE_TIMEOUT_MS = 2000;

export interface ActiveCheat {
  code: CheatCode;
  activatedAt: number;
}

export default function CheatCodeEngine() {
  const {
    soundEnabled,
    toggleAiTerminal,
    setHeistPlannerOpen,
    setRecruiterOpen,
    setSkillGraphOpen,
  } = useTheme();

  const [activeCheat, setActiveCheat] = useState<ActiveCheat | null>(null);
  const [matrixActive, setMatrixActive] = useState(false);
  const [warpActive, setWarpActive] = useState(false);

  const keyBufferRef = useRef<string[]>([]);
  const bufferTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const matrixCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const matrixFrameRef = useRef<number | null>(null);

  const dismissCheat = useCallback(() => {
    setActiveCheat(null);
    setMatrixActive(false);
    setWarpActive(false);
    if (matrixFrameRef.current) {
      cancelAnimationFrame(matrixFrameRef.current);
    }
  }, []);

  // Matrix Rain Canvas Effect
  useEffect(() => {
    if (!matrixActive) {
      if (matrixFrameRef.current) cancelAnimationFrame(matrixFrameRef.current);
      return;
    }

    const canvas = matrixCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const fontSize = 14;
    const columns = Math.floor(canvas.width / fontSize);
    const drops: number[] = Array(columns).fill(1);
    const chars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789ABCDEF'.split('');

    let isRunning = true;

    const renderMatrix = () => {
      if (!isRunning) return;
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = '#10b981';
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const char = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(char, i * fontSize, drops[i] * fontSize);
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }

      matrixFrameRef.current = requestAnimationFrame(renderMatrix);
    };

    renderMatrix();

    // Auto-dismiss after 5 seconds
    const timer = setTimeout(() => {
      isRunning = false;
      dismissCheat();
    }, 5000);

    return () => {
      isRunning = false;
      clearTimeout(timer);
      if (matrixFrameRef.current) cancelAnimationFrame(matrixFrameRef.current);
    };
  }, [matrixActive, dismissCheat]);

  // Keyboard cheat sequence handler
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      const isTypingInInput =
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.isContentEditable;

      // Allow arrow keys even in input fields, but block letter-based sequences
      if (isTypingInInput && !e.key.startsWith('Arrow')) return;

      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      keyBufferRef.current.push(key);

      // Keep buffer trimmed to max length of any cheat sequence
      const maxLen = Math.max(...CHEAT_CODES.map((c) => c.sequence.length));
      if (keyBufferRef.current.length > maxLen) {
        keyBufferRef.current = keyBufferRef.current.slice(-maxLen);
      }

      // Reset buffer timer on every key
      if (bufferTimerRef.current) clearTimeout(bufferTimerRef.current);
      bufferTimerRef.current = setTimeout(() => {
        keyBufferRef.current = [];
      }, SEQUENCE_TIMEOUT_MS);

      // Test each cheat code
      for (const code of CHEAT_CODES) {
        const seqLen = code.sequence.length;
        const bufferTail = keyBufferRef.current.slice(-seqLen);

        if (
          bufferTail.length === seqLen &&
          bufferTail.every((k, i) => k === code.sequence[i])
        ) {
          // MATCH!
          keyBufferRef.current = [];
          if (bufferTimerRef.current) clearTimeout(bufferTimerRef.current);
          activateCheat(code);
          return;
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [soundEnabled]);

  const activateCheat = (code: CheatCode) => {
    setActiveCheat({ code, activatedAt: Date.now() });

    switch (code.effect) {
      case 'matrix':
        if (soundEnabled) playMatrixSound(0.05);
        setMatrixActive(true);
        break;

      case 'launch-ai':
        if (soundEnabled) playCheatSuccess(0.06);
        toggleAiTerminal();
        break;

      case 'launch-heist':
        if (soundEnabled) playCheatSuccess(0.06);
        setHeistPlannerOpen(true);
        break;

      case 'launch-skill-graph':
        if (soundEnabled) playCheatSuccess(0.06);
        setSkillGraphOpen(true);
        break;

      case 'launch-speedrun':
        if (soundEnabled) playCheatSuccess(0.06);
        setRecruiterOpen(true);
        break;

      case 'warp':
        if (soundEnabled) playWarpSound(0.06);
        setWarpActive(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setTimeout(() => setWarpActive(false), 1800);
        break;

      case 'gold-flash':
      default:
        if (soundEnabled) playCheatSuccess(0.07);
        break;
    }

    // Auto-dismiss notification after 3.5 seconds (except matrix which self-manages)
    if (code.effect !== 'matrix') {
      setTimeout(() => setActiveCheat(null), 3500);
    }
  };

  return (
    <>
      {/* Matrix Rain Canvas Overlay */}
      <AnimatePresence>
        {matrixActive && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[100] pointer-events-none"
          >
            <canvas
              ref={matrixCanvasRef}
              className="absolute inset-0 w-full h-full"
            />
            <div className="absolute inset-0 bg-black/60" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Warp Speed Flash */}
      <AnimatePresence>
        {warpActive && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.9, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.6, times: [0, 0.3, 1] }}
            className="fixed inset-0 z-[100] pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse at center, rgba(139,92,246,0.4) 0%, rgba(6,182,212,0.2) 40%, transparent 70%)',
            }}
          />
        )}
      </AnimatePresence>

      {/* Cheat Code Activated Notification Banner */}
      <AnimatePresence>
        {activeCheat && (
          <motion.div
            key={activeCheat.activatedAt}
            initial={{ opacity: 0, y: -60, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -60, scale: 0.92 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="fixed top-6 left-1/2 -translate-x-1/2 z-[110] pointer-events-none"
          >
            <div
              className="flex items-center gap-4 px-6 py-4 rounded-2xl border shadow-2xl"
              style={{
                background: `rgba(3, 7, 18, 0.96)`,
                borderColor: `${activeCheat.code.color}55`,
                boxShadow: `0 0 40px ${activeCheat.code.color}30`,
              }}
            >
              {/* Cheat Code GTA V Icon */}
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center font-mono text-lg font-black shrink-0"
                style={{
                  background: `${activeCheat.code.color}20`,
                  border: `1.5px solid ${activeCheat.code.color}50`,
                  color: activeCheat.code.color,
                }}
              >
                ✦
              </div>

              <div>
                <div
                  className="font-display font-black text-sm tracking-tight"
                  style={{ color: activeCheat.code.color }}
                >
                  {activeCheat.code.label}
                </div>
                <div className="font-mono text-xs text-slate-400 mt-0.5">
                  {activeCheat.code.subtitle}
                </div>
              </div>

              {/* Animated progress bar */}
              <div className="ml-4 w-1.5 h-10 rounded-full bg-white/10 overflow-hidden shrink-0">
                <motion.div
                  initial={{ height: '100%' }}
                  animate={{ height: '0%' }}
                  transition={{ duration: activeCheat.code.effect === 'matrix' ? 5 : 3.5, ease: 'linear' }}
                  className="w-full rounded-full"
                  style={{ backgroundColor: activeCheat.code.color }}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
