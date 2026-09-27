import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Volume2,
  VolumeX,
  Copy,
  Check,
  Send,
  Terminal,
  Shield,
  Layers,
  Server,
  Code2,
  Database,
  Clock,
  Sparkles,
  ArrowRight,
  FolderGit2,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import config from '../data/config';
import { playHoverBlip, playNavClick, playActionSuccess, playWaypointLock } from '../utils/audio';

type ArchitectureTier = 'fullstack' | 'microservices' | 'algorithmic' | 'stateless';
type FrontendTier = 'luxury' | 'responsive' | 'headless';
type DeliveryPace = 'sprint' | 'standard' | 'enterprise';

interface ArchOption {
  id: ArchitectureTier;
  title: string;
  badge: string;
  tech: string[];
  baseWeeks: number;
  complexity: string;
  description: string;
}

const ARCH_OPTIONS: ArchOption[] = [
  {
    id: 'fullstack',
    title: 'Enterprise Full-Stack Portal',
    badge: 'RECOMMENDED',
    tech: ['Java', 'Spring Boot', 'React.js', 'PostgreSQL'],
    baseWeeks: 4,
    complexity: 'Tier III // Enterprise',
    description: 'Stateless REST API backend paired with responsive React dashboard and PostgreSQL persistence.',
  },
  {
    id: 'microservices',
    title: 'Distributed Microservices System',
    badge: 'HIGH THROUGHPUT',
    tech: ['Spring Boot', 'Spring Security', 'Docker', 'API Gateway'],
    baseWeeks: 6,
    complexity: 'Tier IV // Mission Critical',
    description: 'Decoupled services, event-driven architecture, containerized microservices, and JWT token passing.',
  },
  {
    id: 'algorithmic',
    title: 'Python Django & Algorithmic Engine',
    badge: 'OPTIMIZATION',
    tech: ['Python', 'Django', 'MySQL', 'REST APIs'],
    baseWeeks: 3,
    complexity: 'Tier II // Algorithmic',
    description: 'Dynamic calculation engines, data modeling, custom heuristics (similar to Diet Planner).',
  },
  {
    id: 'stateless',
    title: 'High-Velocity REST API Backend',
    badge: 'CORE BACKEND',
    tech: ['Spring Boot', 'MySQL', 'Hibernate', 'Swagger'],
    baseWeeks: 3,
    complexity: 'Tier II // Rapid API',
    description: 'Clean REST endpoints, Swagger/OpenAPI documentation, Hibernate ORM, and Postman test collections.',
  },
];

const SECURITY_MODULES = [
  { id: 'jwt', label: 'Spring Security + JWT Auth', defaultChecked: true },
  { id: 'rbac', label: 'Role-Based Access Control (RBAC)', defaultChecked: true },
  { id: 'oauth', label: 'OAuth2 Social & Single Sign-On', defaultChecked: false },
  { id: 'rate', label: 'API Rate Limiting & CSRF Shield', defaultChecked: false },
];

const DEVOPS_MODULES = [
  { id: 'docker', label: 'Docker Containerization & Compose', defaultChecked: true },
  { id: 'db-schema', label: 'ACID Relational Schema Modeling', defaultChecked: true },
  { id: 'cicd', label: 'Automated CI/CD Pipeline Config', defaultChecked: false },
  { id: 'tests', label: 'Rigorous Unit & Integration Tests', defaultChecked: true },
];

export default function HeistPlannerModal() {
  const {
    heistPlannerOpen,
    setHeistPlannerOpen,
    setCodeReplOpen,
    soundEnabled,
    toggleSound,
  } = useTheme();

  const [selectedArch, setSelectedArch] = useState<ArchitectureTier>('fullstack');
  const [selectedFrontend, setSelectedFrontend] = useState<FrontendTier>('luxury');
  const [selectedPace, setSelectedPace] = useState<DeliveryPace>('standard');
  const [activeSecurity, setActiveSecurity] = useState<string[]>(['jwt', 'rbac']);
  const [activeDevOps, setActiveDevOps] = useState<string[]>(['docker', 'db-schema', 'tests']);
  const [copied, setCopied] = useState(false);

  if (!heistPlannerOpen) return null;

  const currentArch = ARCH_OPTIONS.find((a) => a.id === selectedArch) || ARCH_OPTIONS[0];

  // Dynamic calculations
  let calculatedWeeks = currentArch.baseWeeks;
  if (selectedFrontend === 'luxury') calculatedWeeks += 2;
  else if (selectedFrontend === 'responsive') calculatedWeeks += 1;

  if (activeSecurity.length > 2) calculatedWeeks += 1;
  if (activeDevOps.length > 2) calculatedWeeks += 1;

  if (selectedPace === 'sprint') {
    calculatedWeeks = Math.max(2, Math.round(calculatedWeeks * 0.75));
  } else if (selectedPace === 'enterprise') {
    calculatedWeeks = Math.round(calculatedWeeks * 1.35);
  }

  const toggleSecurityModule = (id: string) => {
    if (soundEnabled) playNavClick(0.03);
    setActiveSecurity((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleDevOpsModule = (id: string) => {
    if (soundEnabled) playNavClick(0.03);
    setActiveDevOps((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const generateHeistBriefText = () => {
    return `========================================================
PROJECT HEIST SCOPE BLUEPRINT // JAYDEEP CHAUDHARI
========================================================
Architecture Tier: ${currentArch.title}
Complexity Rating: ${currentArch.complexity}
Estimated Timeline: ${calculatedWeeks - 1} – ${calculatedWeeks + 1} Weeks
Delivery Pace: ${selectedPace.toUpperCase()}

RECOMMENDED TECH STACK:
• ${currentArch.tech.join(', ')}
• Frontend Style: ${
      selectedFrontend === 'luxury'
        ? 'Executive Glassmorphism & Framer Motion'
        : selectedFrontend === 'responsive'
        ? 'Clean Responsive Web App'
        : 'Headless API Services'
    }

SECURITY & INFRASTRUCTURE MODULES:
${activeSecurity
  .map((s) => `• [x] ${SECURITY_MODULES.find((m) => m.id === s)?.label}`)
  .join('\n')}
${activeDevOps
  .map((d) => `• [x] ${DEVOPS_MODULES.find((m) => m.id === d)?.label}`)
  .join('\n')}

LEAD ARCHITECT: Jaydeep Chaudhari (Full-Stack Software Developer)
CONTACT: ${config.contact.email}
========================================================`;
  };

  const handleCopyBrief = () => {
    navigator.clipboard.writeText(generateHeistBriefText());
    if (soundEnabled) playActionSuccess(0.05);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleTransmitEmail = () => {
    if (soundEnabled) playWaypointLock(0.05);
    const subject = encodeURIComponent(`[Project Scope Brief] - ${currentArch.title}`);
    const body = encodeURIComponent(generateHeistBriefText());
    window.location.href = `mailto:${config.contact.email}?subject=${subject}&body=${body}`;
  };

  const handleOpenREPL = () => {
    if (soundEnabled) playWaypointLock(0.04);
    setHeistPlannerOpen(false);
    setCodeReplOpen(true);
  };

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md"
        role="dialog"
        aria-modal="true"
        aria-labelledby="heist-planner-title"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="relative w-full max-w-5xl max-h-[92vh] flex flex-col glass-card border border-white/20 bg-slate-950/95 shadow-2xl rounded-2xl overflow-hidden text-slate-200"
        >
          {/* Top Header Bar */}
          <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 bg-white/[0.04] border-b border-white/10 shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-amber-500/15 border border-amber-500/40 flex items-center justify-center text-amber-400">
                <FolderGit2 className="w-4 h-4" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2
                    id="heist-planner-title"
                    className="font-display font-black text-white text-sm sm:text-lg tracking-tight"
                  >
                    INTERACTIVE HEIST PLANNER
                  </h2>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-primary/20 border border-primary/30 text-[10px] font-mono text-primary font-bold">
                    <Sparkles className="w-2.5 h-2.5" />
                    DYNAMIC ESTIMATOR
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 font-mono hidden sm:block">
                  CONFIGURE SYSTEM ARCHITECTURE, SCOPE DELIVERABLES &amp; ESTIMATE TIMELINES
                </p>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleSound}
                title={soundEnabled ? 'Mute audio' : 'Enable audio'}
                className="p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-slate-300 transition-colors"
                aria-label={soundEnabled ? 'Mute audio' : 'Enable audio'}
              >
                {soundEnabled ? (
                  <Volume2 className="w-4 h-4 text-primary" />
                ) : (
                  <VolumeX className="w-4 h-4" />
                )}
              </button>

              <button
                type="button"
                onClick={() => setHeistPlannerOpen(false)}
                title="Close Heist Planner (Esc)"
                className="p-2 rounded-xl bg-white/[0.04] hover:bg-red-500/20 hover:text-red-400 border border-white/10 text-slate-300 transition-colors"
                aria-label="Close Heist Planner"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Body Content */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
            {/* Step 1: Architecture Blueprint Selection */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Server className="w-4 h-4 text-primary" />
                <h3 className="font-display font-bold text-white text-xs sm:text-sm tracking-wide uppercase">
                  STEP 1: ARCHITECTURE TIER &amp; FOUNDATION
                </h3>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                {ARCH_OPTIONS.map((arch) => {
                  const isSelected = selectedArch === arch.id;
                  return (
                    <button
                      key={arch.id}
                      type="button"
                      onClick={() => {
                        if (soundEnabled) playNavClick(0.04);
                        setSelectedArch(arch.id);
                      }}
                      onMouseEnter={() => {
                        if (soundEnabled) playHoverBlip(0.015);
                      }}
                      className={`p-4 rounded-xl text-left border transition-all duration-200 ${
                        isSelected
                          ? 'border-primary bg-primary/15 shadow-lg shadow-primary/20'
                          : 'border-white/10 bg-white/[0.02] hover:border-white/30'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="font-display font-bold text-sm text-white">
                          {arch.title}
                        </span>
                        <span className="font-mono text-[9px] font-bold text-primary bg-primary/20 px-1.5 py-0.5 rounded border border-primary/30">
                          {arch.badge}
                        </span>
                      </div>
                      <p className="text-xs text-slate-300 mb-3 leading-relaxed">
                        {arch.description}
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {arch.tech.map((t) => (
                          <span
                            key={t}
                            className="px-2 py-0.5 rounded-md bg-white/[0.05] border border-white/10 text-[10px] font-mono text-slate-300"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Frontend & Client Tier */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Code2 className="w-4 h-4 text-accent" />
                <h3 className="font-display font-bold text-white text-xs sm:text-sm tracking-wide uppercase">
                  STEP 2: FRONTEND &amp; CLIENT EXPERIENCE
                </h3>
              </div>
              <div className="grid sm:grid-cols-3 gap-3">
                {[
                  {
                    id: 'luxury' as FrontendTier,
                    label: 'Executive React Dashboard',
                    desc: 'Liquid glass, Tailwind CSS, Framer Motion, high accessibility',
                  },
                  {
                    id: 'responsive' as FrontendTier,
                    label: 'Responsive Web Client',
                    desc: 'Fast, clean responsive multi-device component system',
                  },
                  {
                    id: 'headless' as FrontendTier,
                    label: 'Headless API Backend Only',
                    desc: 'RESTful API endpoints + Swagger docs & Postman suites',
                  },
                ].map((fe) => {
                  const isSelected = selectedFrontend === fe.id;
                  return (
                    <button
                      key={fe.id}
                      type="button"
                      onClick={() => {
                        if (soundEnabled) playNavClick(0.04);
                        setSelectedFrontend(fe.id);
                      }}
                      className={`p-3.5 rounded-xl text-left border transition-all ${
                        isSelected
                          ? 'border-accent bg-accent/15 text-white'
                          : 'border-white/10 bg-white/[0.02] text-slate-300 hover:border-white/30'
                      }`}
                    >
                      <div className="font-display font-bold text-xs text-white mb-1">
                        {fe.label}
                      </div>
                      <div className="text-[11px] text-slate-400 leading-snug">{fe.desc}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Security & DevOps Checklists */}
            <div className="grid sm:grid-cols-2 gap-4">
              {/* Security Modules */}
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10">
                <div className="flex items-center gap-2 mb-3">
                  <Shield className="w-4 h-4 text-primary" />
                  <span className="font-display font-bold text-xs uppercase tracking-wider text-white">
                    SECURITY &amp; ACCESS CONTROL
                  </span>
                </div>
                <div className="space-y-2">
                  {SECURITY_MODULES.map((m) => {
                    const isChecked = activeSecurity.includes(m.id);
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => toggleSecurityModule(m.id)}
                        className={`w-full p-2.5 rounded-lg text-left border text-xs font-mono transition-all flex items-center justify-between ${
                          isChecked
                            ? 'border-primary/50 bg-primary/10 text-white'
                            : 'border-white/10 bg-black/40 text-slate-400'
                        }`}
                      >
                        <span>{m.label}</span>
                        <span className="font-bold text-primary">
                          {isChecked ? '✓' : '+'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* DevOps Modules */}
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10">
                <div className="flex items-center gap-2 mb-3">
                  <Database className="w-4 h-4 text-highlight" />
                  <span className="font-display font-bold text-xs uppercase tracking-wider text-white">
                    DATABASE &amp; CONTAINER INFRASTRUCTURE
                  </span>
                </div>
                <div className="space-y-2">
                  {DEVOPS_MODULES.map((m) => {
                    const isChecked = activeDevOps.includes(m.id);
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => toggleDevOpsModule(m.id)}
                        className={`w-full p-2.5 rounded-lg text-left border text-xs font-mono transition-all flex items-center justify-between ${
                          isChecked
                            ? 'border-highlight/50 bg-highlight/10 text-white'
                            : 'border-white/10 bg-black/40 text-slate-400'
                        }`}
                      >
                        <span>{m.label}</span>
                        <span className="font-bold text-highlight">
                          {isChecked ? '✓' : '+'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Step 4: Pace Selection */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-primary" />
                  <h3 className="font-display font-bold text-white text-xs sm:text-sm tracking-wide uppercase">
                    STEP 3: TARGET VELOCITY
                  </h3>
                </div>
                <span className="font-mono text-xs text-primary font-bold">
                  ESTIMATED DURATION: {calculatedWeeks - 1}–{calculatedWeeks + 1} WEEKS
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { id: 'sprint' as DeliveryPace, label: 'Rapid Sprint', hint: 'Fast MVP delivery' },
                  { id: 'standard' as DeliveryPace, label: 'Balanced Pace', hint: 'Standard milestones' },
                  { id: 'enterprise' as DeliveryPace, label: 'Enterprise Deep', hint: 'Full QA & load test' },
                ].map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      if (soundEnabled) playNavClick(0.04);
                      setSelectedPace(p.id);
                    }}
                    className={`p-3 rounded-xl border text-center font-mono text-xs transition-all ${
                      selectedPace === p.id
                        ? 'border-primary bg-primary/20 text-white font-bold'
                        : 'border-white/10 bg-white/[0.02] text-slate-400 hover:text-white'
                    }`}
                  >
                    <div>{p.label}</div>
                    <div className="text-[10px] text-slate-500 mt-0.5">{p.hint}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Real-Time Blueprint Summary Output Card */}
            <div className="p-5 rounded-2xl bg-gradient-to-r from-primary/10 via-black/60 to-accent/10 border border-primary/40 shadow-xl space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <Layers className="w-4 h-4 text-primary" />
                  <span className="font-display font-bold text-sm text-white uppercase tracking-wider">
                    CALCULATED BLUEPRINT SUMMARY
                  </span>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 font-mono text-xs font-bold">
                  READY FOR EXECUTION
                </span>
              </div>

              <div className="grid sm:grid-cols-3 gap-3 font-mono text-xs">
                <div>
                  <span className="text-slate-400 text-[10px] uppercase block">TARGET TIMELINE</span>
                  <span className="font-display text-lg font-black text-white">
                    {calculatedWeeks - 1}–{calculatedWeeks + 1} Weeks
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 text-[10px] uppercase block">COMPLEXITY RATING</span>
                  <span className="font-display text-sm font-bold text-primary">
                    {currentArch.complexity}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 text-[10px] uppercase block">ASSIGNED LEAD</span>
                  <span className="font-display text-sm font-bold text-white">
                    Jaydeep Chaudhari
                  </span>
                </div>
              </div>

              {/* Action Buttons Row */}
              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={handleTransmitEmail}
                  className="btn-luxury-primary text-xs px-5 py-3 flex items-center gap-2 shadow-lg"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>TRANSMIT HEIST BRIEF (EMAIL)</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className="px-4 py-3 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-xs font-mono text-slate-200 hover:text-white transition-colors flex items-center gap-2"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-primary" />
                  )}
                  <span>{copied ? 'COPIED TO CLIPBOARD' : 'COPY SPECIFICATION'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleOpenREPL}
                  className="px-4 py-3 rounded-xl bg-primary/10 hover:bg-primary/20 border border-primary/30 text-xs font-mono text-primary font-bold transition-colors flex items-center gap-2 ml-auto"
                >
                  <Terminal className="w-3.5 h-3.5" />
                  <span>TEST CODE IN REPL (C)</span>
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
