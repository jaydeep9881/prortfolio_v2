import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Terminal,
  X,
  Volume2,
  VolumeX,
  CornerDownLeft,
  Sparkles,
  Zap,
  FileDown,
  Mail,
  RotateCcw,
  Layers,
  ArrowRight,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { processQuery, TerminalResponse } from '../data/aiKnowledge';
import { playKeyClick, playTerminalBoot, playActionSuccess } from '../utils/audio';

interface LogEntry {
  id: string;
  sender: 'user' | 'system';
  query?: string;
  response: TerminalResponse;
  timestamp: string;
}

const INITIAL_LOG: LogEntry = {
  id: 'boot',
  sender: 'system',
  timestamp: '00:00:01',
  response: {
    type: 'text',
    title: 'TACTICAL INTELLIGENCE ONLINE // JAYDEEP CHAUDHARI',
    content: `OPERATIONAL BRIEFING:
I am the Lester/Jarvis tactical intelligence layer for Jaydeep Chaudhari (Full-Stack Architect & Backend Specialist).
Deep production expertise in Java, Spring Boot, React.js, and Django microservices.

DIRECTIVES & CAPABILITIES:
• Ask architectural questions regarding Jaydeep's production systems.
• Review enterprise internship milestones (Bizmo Technologies & A2Z Infotech).
• Type /help for full tactical directive directory, or type /speedrun for executive mode.`,
    suggestedPrompts: [
      'Explain HRMS Architecture',
      'What are Jaydeep\'s backend skills?',
      'Bizmo internship impact',
      '/speedrun',
    ],
  },
};

export default function AITerminalModal() {
  const {
    aiTerminalOpen,
    setAiTerminalOpen,
    setRecruiterOpen,
    setHeistPlannerOpen,
    setCodeReplOpen,
    soundEnabled,
    toggleSound,
  } = useTheme();

  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const [logs, setLogs] = useState<LogEntry[]>([INITIAL_LOG]);
  const [isProcessing, setIsProcessing] = useState(false);

  const logEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Play boot sound on open
  useEffect(() => {
    if (aiTerminalOpen) {
      if (soundEnabled) {
        playTerminalBoot(0.05);
      }
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    }
  }, [aiTerminalOpen, soundEnabled]);

  // Scroll to bottom on new log
  useEffect(() => {
    if (aiTerminalOpen) {
      logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs, aiTerminalOpen]);

  if (!aiTerminalOpen) return null;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputVal(e.target.value);
    if (soundEnabled && e.target.value.length > inputVal.length) {
      playKeyClick(0.03);
    }
  };

  const executeQuery = (queryText: string) => {
    const trimmed = queryText.trim();
    if (!trimmed) return;

    if (soundEnabled) {
      playActionSuccess(0.04);
    }

    // Command history
    setHistory((prev) => [trimmed, ...prev.slice(0, 19)]);
    setHistoryIndex(-1);

    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(
      now.getMinutes()
    ).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;

    setIsProcessing(true);

    setTimeout(() => {
      const response = processQuery(trimmed);

      if (response.content === '__CLEAR__') {
        setLogs([
          {
            id: String(Date.now()),
            sender: 'system',
            timestamp: timeStr,
            response: {
              type: 'text',
              title: 'TERMINAL BUFFER FLUSHED',
              content: 'Command buffer cleared. Terminal standing by for new directives.',
              suggestedPrompts: ['/help', '/skills', '/projects', '/speedrun'],
            },
          },
        ]);
      } else {
        setLogs((prev) => [
          ...prev,
          {
            id: String(Date.now()),
            sender: 'user',
            query: trimmed,
            response,
            timestamp: timeStr,
          },
        ]);
      }

      setIsProcessing(false);
      setInputVal('');
      inputRef.current?.focus();
    }, 150);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      executeQuery(inputVal);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length > 0 && historyIndex + 1 < history.length) {
        const nextIdx = historyIndex + 1;
        setHistoryIndex(nextIdx);
        setInputVal(history[nextIdx]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex > 0) {
        const nextIdx = historyIndex - 1;
        setHistoryIndex(nextIdx);
        setInputVal(history[nextIdx]);
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setInputVal('');
      }
    }
  };

  const handleActionClick = (action?: string, href?: string) => {
    if (action === 'speedrun') {
      setAiTerminalOpen(false);
      setRecruiterOpen(true);
    } else if (action === 'heist') {
      setAiTerminalOpen(false);
      setHeistPlannerOpen(true);
    } else if (action === 'repl') {
      setAiTerminalOpen(false);
      setCodeReplOpen(true);
    } else if (href) {
      window.open(href, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-md"
        role="dialog"
        aria-modal="true"
        aria-labelledby="ai-terminal-title"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 15 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="relative w-full max-w-4xl max-h-[92vh] flex flex-col glass-card border border-white/20 bg-slate-950/95 shadow-2xl rounded-2xl overflow-hidden text-slate-200 font-mono text-xs sm:text-sm"
        >
          {/* Top Window Chrome Bar */}
          <div className="flex items-center justify-between px-4 py-3 bg-white/[0.04] border-b border-white/10 shrink-0">
            {/* Title & Status */}
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-primary/15 border border-primary/40 flex items-center justify-center text-primary">
                <Terminal className="w-4 h-4" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2
                    id="ai-terminal-title"
                    className="font-display font-black text-white text-sm sm:text-base tracking-wider uppercase"
                  >
                    LESTER // JARVIS ARCHITECT HUD
                  </h2>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-[10px] font-bold text-emerald-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    ONLINE
                  </span>
                </div>
                <p className="text-[10px] text-slate-400 font-mono hidden sm:block">
                  TACTICAL INTELLIGENCE &amp; ARCHITECTURAL KNOWLEDGE ENGINE
                </p>
              </div>
            </div>

            {/* Window Controls */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={toggleSound}
                title={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
                className="p-1.5 sm:p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-slate-300 hover:text-white transition-colors"
                aria-label={soundEnabled ? 'Mute audio' : 'Enable audio'}
              >
                {soundEnabled ? (
                  <Volume2 className="w-4 h-4 text-primary" />
                ) : (
                  <VolumeX className="w-4 h-4 text-slate-500" />
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  setLogs([
                    {
                      id: String(Date.now()),
                      sender: 'system',
                      timestamp: '00:00:00',
                      response: {
                        type: 'text',
                        title: 'BUFFER RESET',
                        content: 'Terminal buffer cleared.',
                        suggestedPrompts: ['/help', '/skills', '/speedrun'],
                      },
                    },
                  ]);
                }}
                title="Clear terminal buffer"
                className="p-1.5 sm:p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-slate-300 hover:text-white transition-colors"
                aria-label="Clear terminal buffer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setAiTerminalOpen(false)}
                title="Close terminal (Esc)"
                className="p-1.5 sm:p-2 rounded-xl bg-white/[0.04] hover:bg-red-500/20 hover:text-red-400 border border-white/10 text-slate-300 transition-colors"
                aria-label="Close terminal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Telemetry Status Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 px-4 py-2 bg-black/50 border-b border-white/5 text-[10px] sm:text-[11px] text-slate-400 shrink-0">
            <div className="flex items-center gap-1.5">
              <span className="text-primary font-bold">NODE:</span>
              <span className="text-slate-200">Full-Stack Architect</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-primary font-bold">CORE:</span>
              <span className="text-slate-200">Java / Spring / Django</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-primary font-bold">INTERNSHIP:</span>
              <span className="text-slate-200">1.5+ Yrs Industry</span>
            </div>
            <div className="flex items-center gap-1.5 justify-end">
              <span className="text-emerald-400 font-bold">SECURITY:</span>
              <span className="text-slate-200">LEVEL 5 ACCESS</span>
            </div>
          </div>

          {/* Log Output Area */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
            {logs.map((log) => (
              <div key={log.id} className="space-y-2">
                {/* User query if present */}
                {log.sender === 'user' && log.query && (
                  <div className="flex items-start gap-2 text-primary font-semibold">
                    <span className="text-primary select-none">&gt;</span>
                    <span className="text-white">{log.query}</span>
                    <span className="text-[10px] text-slate-500 ml-auto font-normal">
                      {log.timestamp}
                    </span>
                  </div>
                )}

                {/* System response block */}
                <div className="p-3.5 sm:p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-2.5">
                  {log.response.title && (
                    <div className="flex items-center gap-2 text-xs font-bold text-primary uppercase tracking-wider pb-1.5 border-b border-white/5">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{log.response.title}</span>
                    </div>
                  )}

                  <div className="text-slate-200 leading-relaxed whitespace-pre-wrap font-mono text-xs sm:text-[13px]">
                    {log.response.content}
                  </div>

                  {/* Interactive Action Button (e.g., launch speed-run or download resume) */}
                  {log.response.actionLink && (
                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() =>
                          handleActionClick(
                            log.response.actionLink?.action,
                            log.response.actionLink?.href
                          )
                        }
                        className="btn-luxury-primary text-xs px-4 py-2 inline-flex items-center gap-2 shadow-lg"
                      >
                        {log.response.actionLink.action === 'speedrun' ? (
                          <Zap className="w-3.5 h-3.5" />
                        ) : log.response.actionLink.action === 'resume' ? (
                          <FileDown className="w-3.5 h-3.5" />
                        ) : (
                          <Mail className="w-3.5 h-3.5" />
                        )}
                        <span>{log.response.actionLink.label}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}

                  {/* Follow-up Suggested Prompts */}
                  {log.response.suggestedPrompts && (
                    <div className="pt-2 flex flex-wrap items-center gap-1.5">
                      <span className="text-[10px] text-slate-500 uppercase tracking-wider mr-1">
                        SUGGESTED:
                      </span>
                      {log.response.suggestedPrompts.map((prompt) => (
                        <button
                          key={prompt}
                          type="button"
                          onClick={() => executeQuery(prompt)}
                          className="px-2.5 py-1 rounded-lg bg-white/[0.04] hover:bg-primary/20 border border-white/10 hover:border-primary/40 text-[11px] text-slate-300 hover:text-primary transition-all duration-200 flex items-center gap-1"
                        >
                          <span>{prompt}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {isProcessing && (
              <div className="flex items-center gap-2 text-primary font-mono text-xs animate-pulse p-2">
                <span className="w-2 h-2 rounded-full bg-primary" />
                <span>QUERYING ARCHITECTURAL HEURISTICS...</span>
              </div>
            )}

            <div ref={logEndRef} />
          </div>

          {/* Quick Directive Command Chips */}
          <div className="px-4 py-2 bg-white/[0.02] border-t border-white/5 flex flex-wrap items-center gap-2 overflow-x-auto shrink-0">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
              <Layers className="w-3 h-3 text-primary" />
              DIRECTIVES:
            </span>
            {[
              { label: '/skills', hint: 'Tech Matrix' },
              { label: '/projects', hint: 'Systems' },
              { label: '/heist', hint: 'Planner' },
              { label: '/repl', hint: 'Code REPL' },
              { label: '/experience', hint: 'Timeline' },
              { label: '/education', hint: 'SPPU Degree' },
              { label: '/speedrun', hint: '60s Mode' },
            ].map((cmd) => (
              <button
                key={cmd.label}
                type="button"
                onClick={() => executeQuery(cmd.label)}
                className="px-2.5 py-1 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-primary/40 text-[11px] text-slate-300 transition-colors flex items-center gap-1.5"
              >
                <span className="font-bold text-primary">{cmd.label}</span>
                <span className="text-slate-500 text-[10px]">({cmd.hint})</span>
              </button>
            ))}
          </div>

          {/* Interactive Command Input Form */}
          <div className="p-3 sm:p-4 bg-slate-950/80 border-t border-white/10 shrink-0">
            <div className="flex items-center gap-2 bg-black/60 rounded-xl px-3.5 py-2.5 border border-white/15 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20 transition-all">
              <span className="text-primary font-bold select-none text-base">&gt;</span>
              <input
                ref={inputRef}
                type="text"
                value={inputVal}
                onChange={handleInputChange}
                onKeyDown={handleKeyDown}
                placeholder="Ask Lester anything about Jaydeep, or type /help, /speedrun..."
                className="flex-1 bg-transparent text-white placeholder-slate-500 focus:outline-none font-mono text-xs sm:text-sm"
                aria-label="Tactical Terminal Command Input"
              />
              <button
                type="button"
                onClick={() => executeQuery(inputVal)}
                disabled={!inputVal.trim()}
                className="p-1.5 rounded-lg bg-primary/20 hover:bg-primary/30 border border-primary/40 text-primary disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                title="Send Command (Enter)"
                aria-label="Send Directive"
              >
                <CornerDownLeft className="w-4 h-4" />
              </button>
            </div>
            <div className="flex items-center justify-between mt-2 text-[10px] text-slate-500">
              <span>Press [Enter] to execute • [↑/↓] for history</span>
              <span>[Esc] to close terminal</span>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
