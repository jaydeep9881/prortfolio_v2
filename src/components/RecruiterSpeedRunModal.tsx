import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Zap,
  X,
  FileDown,
  Copy,
  Check,
  Mail,
  GraduationCap,
  Briefcase,
  Terminal,
  Server,
  Layers,
  ArrowUpRight,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import config from '../data/config';
import { playActionSuccess } from '../utils/audio';
import { GithubIcon, LinkedinIcon } from './BrandIcons';

export default function RecruiterSpeedRunModal() {
  const {
    recruiterOpen,
    setRecruiterOpen,
    setAiTerminalOpen,
    soundEnabled,
  } = useTheme();

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedInMail, setCopiedInMail] = useState(false);
  const [secondsRemaining, setSecondsRemaining] = useState(60);

  // Speed-run countdown timer
  useEffect(() => {
    if (!recruiterOpen) {
      setSecondsRemaining(60);
      return;
    }

    const interval = setInterval(() => {
      setSecondsRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [recruiterOpen]);

  if (!recruiterOpen) return null;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(config.contact.email);
    if (soundEnabled) playActionSuccess(0.04);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleCopyInMail = () => {
    const template = `Hi Jaydeep,

I reviewed your portfolio and was impressed by your full-stack background (Java, Spring Boot, React, and Django) and production projects like your HRMS and Diet Planner.

We have an engineering opportunity that aligns with your profile and would love to connect for a brief introductory conversation.

Looking forward to hearing from you.

Best regards,`;

    navigator.clipboard.writeText(template);
    if (soundEnabled) playActionSuccess(0.04);
    setCopiedInMail(true);
    setTimeout(() => setCopiedInMail(false), 2500);
  };

  const handleOpenAiTerminal = () => {
    setRecruiterOpen(false);
    setAiTerminalOpen(true);
  };

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md"
        role="dialog"
        aria-modal="true"
        aria-labelledby="speedrun-modal-title"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="relative w-full max-w-5xl max-h-[92vh] flex flex-col glass-card border border-white/20 bg-slate-950/95 shadow-2xl rounded-2xl overflow-hidden text-slate-200"
        >
          {/* Top Header Bar */}
          <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 bg-white/[0.04] border-b border-white/10 shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-amber-500/15 border border-amber-500/40 flex items-center justify-center text-amber-400">
                <Zap className="w-4 h-4" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2
                    id="speedrun-modal-title"
                    className="font-display font-black text-white text-sm sm:text-lg tracking-tight"
                  >
                    60-SECOND RECRUITER SPEED-RUN
                  </h2>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-[10px] font-mono text-emerald-400 font-bold">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                    IMMEDIATE AVAILABILITY
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 font-mono hidden sm:block">
                  EXECUTIVE CANDIDATE DOSSIER // HIGH-DENSITY ENGINEERING BRIEFING
                </p>
              </div>
            </div>

            {/* Right: Stopwatch Timer & Dismiss */}
            <div className="flex items-center gap-3">
              {/* Gamified 60s Speed-Run Timer */}
              <div
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border font-mono text-xs font-bold transition-colors ${
                  secondsRemaining > 15
                    ? 'bg-primary/10 border-primary/30 text-primary'
                    : 'bg-red-500/15 border-red-500/40 text-red-400 animate-pulse'
                }`}
                title="60-Second Recruiter Evaluation Stopwatch"
              >
                <span>SPEED-RUN:</span>
                <span>{secondsRemaining}s</span>
              </div>

              <button
                type="button"
                onClick={() => setRecruiterOpen(false)}
                title="Close Speed-Run (Esc)"
                className="p-2 rounded-xl bg-white/[0.04] hover:bg-red-500/20 hover:text-red-400 border border-white/10 text-slate-300 transition-colors"
                aria-label="Close Recruiter Speed-Run"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Scrollable Executive Bento Grid Area */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
            {/* Top Quick Actions Banner */}
            <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-gradient-to-r from-primary/15 via-white/[0.03] to-accent/15 border border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl overflow-hidden border border-primary/40 shrink-0 bg-slate-900">
                  <img
                    src={config.hero.profileImage}
                    alt="Jaydeep Chaudhari"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div>
                  <h3 className="font-display font-black text-white text-base sm:text-lg">
                    Jaydeep Chaudhari
                  </h3>
                  <p className="text-xs font-mono text-slate-300">
                    Full-Stack Architect &amp; Software Developer • Pune, Maharashtra, India
                  </p>
                </div>
              </div>

              {/* Fast Direct Action Buttons */}
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={config.contact.resumeUrl}
                  download
                  className="btn-luxury-primary text-xs px-4 py-2 flex items-center gap-1.5 shadow-md"
                >
                  <FileDown className="w-3.5 h-3.5" />
                  <span>DOWNLOAD ATS RESUME (PDF)</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyInMail}
                  className="px-3.5 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-xs font-mono text-slate-200 hover:text-white transition-colors flex items-center gap-1.5"
                >
                  {copiedInMail ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-primary" />
                  )}
                  <span>{copiedInMail ? 'COPIED INMAIL' : 'COPY INMAIL TEMPLATE'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="px-3.5 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-xs font-mono text-slate-200 hover:text-white transition-colors flex items-center gap-1.5"
                >
                  {copiedEmail ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Mail className="w-3.5 h-3.5 text-primary" />
                  )}
                  <span>{copiedEmail ? 'COPIED EMAIL' : 'COPY EMAIL'}</span>
                </button>
              </div>
            </div>

            {/* Core Metrics Bento Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
              <div className="glass-card p-4 border-l-4 border-l-primary">
                <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider mb-1">
                  INDUSTRY GROUNDWORK
                </div>
                <div className="font-display text-2xl sm:text-3xl font-black text-white">
                  1.5+ Years
                </div>
                <div className="text-xs text-slate-300 mt-1 font-mono">
                  Bizmo Tech + A2Z Infotech
                </div>
              </div>

              <div className="glass-card p-4 border-l-4 border-l-accent">
                <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider mb-1">
                  PRODUCTION SYSTEMS
                </div>
                <div className="font-display text-2xl sm:text-3xl font-black text-white">
                  4 Active
                </div>
                <div className="text-xs text-slate-300 mt-1 font-mono">
                  HRMS, Diet Planner, Stores
                </div>
              </div>

              <div className="glass-card p-4 border-l-4 border-l-highlight">
                <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider mb-1">
                  ACADEMIC FOUNDATION
                </div>
                <div className="font-display text-2xl sm:text-3xl font-black text-white">
                  M.Sc. CS
                </div>
                <div className="text-xs text-slate-300 mt-1 font-mono">
                  Savitribai Phule Pune Univ
                </div>
              </div>

              <div className="glass-card p-4 border-l-4 border-l-emerald-500">
                <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider mb-1">
                  CORE SPECIALIZATION
                </div>
                <div className="font-display text-2xl sm:text-3xl font-black text-white">
                  Full-Stack
                </div>
                <div className="text-xs text-slate-300 mt-1 font-mono">
                  Java + Spring Boot + React
                </div>
              </div>
            </div>

            {/* Two-Column Section: Stack Matrix & Experience Highlights */}
            <div className="grid lg:grid-cols-12 gap-5">
              {/* Left Column: Technical Competency Matrix (7 cols) */}
              <div className="lg:col-span-7 space-y-4">
                <div className="glass-card p-5">
                  <div className="flex items-center gap-2 mb-4 pb-3 border-b border-white/10">
                    <Server className="w-4 h-4 text-primary" />
                    <h4 className="font-display font-bold text-white text-sm tracking-wide uppercase">
                      CORE ENGINEERING COMPETENCIES
                    </h4>
                  </div>

                  <div className="space-y-3.5">
                    <div>
                      <div className="flex items-center justify-between text-xs font-mono text-slate-300 mb-1.5">
                        <span className="font-bold text-primary">Backend &amp; Microservices</span>
                        <span className="text-slate-400">Advanced // Production Ready</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {[
                          'Java',
                          'Spring Boot',
                          'Spring Security',
                          'RESTful APIs',
                          'Hibernate ORM',
                          'Python',
                          'Django',
                          'Microservices',
                        ].map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-xs font-mono text-slate-200"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between text-xs font-mono text-slate-300 mb-1.5">
                        <span className="font-bold text-accent">Frontend &amp; Architecture</span>
                        <span className="text-slate-400">High Velocity // Component Systems</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {[
                          'React.js',
                          'TypeScript',
                          'Tailwind CSS',
                          'Bootstrap',
                          'State Machines',
                          'Framer Motion',
                          'Responsive UI',
                        ].map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-xs font-mono text-slate-200"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between text-xs font-mono text-slate-300 mb-1.5">
                        <span className="font-bold text-highlight">Databases, DevOps &amp; Tools</span>
                        <span className="text-slate-400">ACID // Version Control</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {[
                          'MySQL',
                          'PostgreSQL',
                          'Docker',
                          'Git & GitHub',
                          'Postman',
                          'Vite',
                          'Schema Design',
                        ].map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-xs font-mono text-slate-200"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Flagship Production Repositories */}
                <div className="glass-card p-5">
                  <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/10">
                    <div className="flex items-center gap-2">
                      <Layers className="w-4 h-4 text-primary" />
                      <h4 className="font-display font-bold text-white text-sm tracking-wide uppercase">
                        FLAGSHIP SYSTEMS
                      </h4>
                    </div>
                    <span className="text-[11px] font-mono text-slate-400">
                      4 VERIFIED PROJECTS
                    </span>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-3">
                    <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10 space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-white text-xs">HRMS Application</span>
                        <a
                          href="https://github.com/jaydeep9881/HRMS"
                          target="_blank"
                          rel="noreferrer"
                          className="text-primary hover:text-white"
                          title="View Repository"
                        >
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                      <p className="text-[11px] text-slate-300 leading-snug">
                        Spring Boot + React + Spring Security. Role-based access control, leave
                        workflow engine, JWT auth.
                      </p>
                      <span className="inline-block text-[10px] font-mono text-primary">
                        Spring Boot • React.js • MySQL
                      </span>
                    </div>

                    <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10 space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-white text-xs">Personalized Diet Planner</span>
                        <a
                          href="https://github.com/jaydeep9881/diet-planner"
                          target="_blank"
                          rel="noreferrer"
                          className="text-primary hover:text-white"
                          title="View Repository"
                        >
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                      <p className="text-[11px] text-slate-300 leading-snug">
                        Python + Django + MySQL. BMR/TDEE nutrition algorithms, dynamic meal
                        planner, macro tracker.
                      </p>
                      <span className="inline-block text-[10px] font-mono text-primary">
                        Django • Python • MySQL
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Work Experience & Academic Profile (5 cols) */}
              <div className="lg:col-span-5 space-y-4">
                {/* Career Milestones */}
                <div className="glass-card p-5">
                  <div className="flex items-center gap-2 mb-4 pb-3 border-b border-white/10">
                    <Briefcase className="w-4 h-4 text-primary" />
                    <h4 className="font-display font-bold text-white text-sm tracking-wide uppercase">
                      WORK TIMELINE
                    </h4>
                  </div>

                  <div className="space-y-4">
                    <div className="border-l-2 border-primary/40 pl-3.5 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-white text-xs">
                          Junior Developer Intern
                        </span>
                        <span className="text-[10px] font-mono text-primary font-bold">
                          Jun–Dec 2024
                        </span>
                      </div>
                      <p className="text-xs text-slate-300 font-mono">
                        Bizmo Technologies Pvt. Ltd (Pune)
                      </p>
                      <p className="text-[11px] text-slate-400 leading-relaxed">
                        Engineered enterprise features using Django and React.js, built RESTful APIs,
                        and participated in peer code reviews.
                      </p>
                    </div>

                    <div className="border-l-2 border-white/20 pl-3.5 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-white text-xs">
                          Software Developer Intern
                        </span>
                        <span className="text-[10px] font-mono text-slate-400">
                          2022–2023 (1 Yr)
                        </span>
                      </div>
                      <p className="text-xs text-slate-300 font-mono">
                        A2Z Infotech (Ahmednagar)
                      </p>
                      <p className="text-[11px] text-slate-400 leading-relaxed">
                        Built interactive UI components and backend logic with Java, MySQL, HTML5,
                        and JavaScript.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Academic Qualifications */}
                <div className="glass-card p-5">
                  <div className="flex items-center gap-2 mb-3 pb-2 border-b border-white/10">
                    <GraduationCap className="w-4 h-4 text-primary" />
                    <h4 className="font-display font-bold text-white text-sm tracking-wide uppercase">
                      ACADEMIC CREDENTIALS
                    </h4>
                  </div>

                  <div className="space-y-1 text-xs">
                    <div className="font-bold text-white">
                      Master of Science in Computer Science (M.Sc. CS)
                    </div>
                    <div className="text-slate-300 font-mono">
                      Savitribai Phule Pune University
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                      Advanced coursework in Algorithms, System Design, Concurrency, and Distributed
                      Architectures.
                    </p>
                  </div>
                </div>

                {/* Direct Connect & Social Links */}
                <div className="glass-card p-5 space-y-3">
                  <div className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider">
                    VERIFIED CHANNELS
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                    <a
                      href={config.contact.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 flex items-center gap-2 text-slate-200 hover:text-white transition-colors"
                    >
                      <LinkedinIcon className="w-4 h-4 text-sky-400" />
                      <span>LinkedIn Profile</span>
                    </a>

                    <a
                      href={config.contact.github}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 flex items-center gap-2 text-slate-200 hover:text-white transition-colors"
                    >
                      <GithubIcon className="w-4 h-4 text-white" />
                      <span>GitHub Repos</span>
                    </a>
                  </div>

                  {/* Switch to Lester/Jarvis AI Terminal HUD */}
                  <button
                    type="button"
                    onClick={handleOpenAiTerminal}
                    className="w-full py-2.5 px-3 rounded-xl bg-primary/10 hover:bg-primary/20 border border-primary/30 text-primary font-mono text-xs font-bold transition-all flex items-center justify-center gap-2"
                  >
                    <Terminal className="w-4 h-4" />
                    <span>HAVE SPECIFIC QUESTIONS? ASK LESTER HUD (Ctrl+K)</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
