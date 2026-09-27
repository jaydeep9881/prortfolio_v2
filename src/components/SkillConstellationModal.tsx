import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  RotateCcw,
  X,
  Volume2,
  VolumeX,
  Check,
  Compass,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { playHoverBlip, playNavClick, playWaypointLock } from '../utils/audio';

export type SkillCategory = 'all' | 'backend' | 'python' | 'frontend' | 'database' | 'devops';

export interface ConstellationNode {
  id: string;
  name: string;
  category: 'backend' | 'python' | 'frontend' | 'database' | 'devops';
  x: number;
  y: number;
  z: number;
  radius: number;
  color: string;
  proficiency: number;
  experience: string;
  projects: string[];
  description: string;
}

export interface ConstellationEdge {
  source: string;
  target: string;
}

export const NODES: ConstellationNode[] = [
  // Backend & Core (Cyan)
  { id: 'java', name: 'Java (Core & Advanced)', category: 'backend', x: 0, y: 0, z: 220, radius: 9, color: '#06b6d4', proficiency: 95, experience: '1.5+ Years', projects: ['HRMS Portal', 'E-Commerce Platform', 'Enterprise Services'], description: 'Core OOP architecture, multithreading, Streams API, memory tuning, and enterprise design patterns.' },
  { id: 'spring-boot', name: 'Spring Boot 3', category: 'backend', x: 70, y: -50, z: 180, radius: 8.5, color: '#06b6d4', proficiency: 92, experience: '1.5+ Years', projects: ['HRMS Portal', 'E-Commerce API', 'Microservices Gateway'], description: 'Rapid RESTful microservices, auto-configuration, dependency injection, and production actuators.' },
  { id: 'spring-security', name: 'Spring Security & JWT', category: 'backend', x: 130, y: -90, z: 120, radius: 7.5, color: '#06b6d4', proficiency: 90, experience: '1+ Year', projects: ['HRMS Role-Based Access Control', 'E-Commerce Auth'], description: 'Stateless JWT authentication filter chains, @PreAuthorize role validations, and password hashing.' },
  { id: 'rest-api', name: 'RESTful API Architecture', category: 'backend', x: 110, y: 40, z: 160, radius: 7.5, color: '#06b6d4', proficiency: 94, experience: '1.5+ Years', projects: ['HRMS REST Endpoints', 'Diet Planner API'], description: 'Idempotent HTTP verbs, clean status code contracts, OpenAPI 3.0 documentation, and pagination.' },
  { id: 'hibernate', name: 'Hibernate ORM & JPA', category: 'backend', x: -80, y: -70, z: 170, radius: 7, color: '#06b6d4', proficiency: 88, experience: '1+ Year', projects: ['HRMS Data Persistence', 'E-Commerce Catalog'], description: 'Entity relationship mapping, JPQL queries, dirty checking, caching, and transaction boundaries.' },
  { id: 'microservices', name: 'Microservices Patterns', category: 'backend', x: 170, y: 10, z: 90, radius: 7.5, color: '#06b6d4', proficiency: 86, experience: '1+ Year', projects: ['Distributed Architecture Prototypes'], description: 'Service decomposition, API gateway routing, inter-service HTTP communication, and containerization.' },
  // Python & Algorithmic (Amber)
  { id: 'python', name: 'Python 3', category: 'python', x: -140, y: 70, z: 130, radius: 8, color: '#f59e0b', proficiency: 90, experience: '1+ Year', projects: ['Personalized Diet Planner', 'Automation Scripts'], description: 'Object-oriented data processing, scientific calculations, scripting, and algorithmic modeling.' },
  { id: 'django', name: 'Django & Django REST Framework', category: 'python', x: -180, y: 120, z: 80, radius: 7.5, color: '#f59e0b', proficiency: 88, experience: '1+ Year', projects: ['Personalized Diet Planner'], description: 'MVT architecture, ModelViewSets, serializers, token authentication, and admin dashboards.' },
  { id: 'algorithms', name: 'Data Structures & Algorithms', category: 'python', x: -100, y: 130, z: 140, radius: 7, color: '#f59e0b', proficiency: 88, experience: 'Academic & Practical', projects: ['Harris-Benedict Metabolic Engine', 'Custom Heuristics'], description: 'Time & space complexity optimization, graph algorithms, dynamic programming, and search structures.' },
  // Frontend & UI (Emerald)
  { id: 'react', name: 'React.js 18', category: 'frontend', x: 40, y: 130, z: 150, radius: 8.5, color: '#10b981', proficiency: 92, experience: '1.5+ Years', projects: ['HRMS Dashboard', 'Portfolio v2', 'BookNest Web Client'], description: 'Functional component hierarchy, custom hooks, context state management, and virtual DOM optimization.' },
  { id: 'typescript', name: 'TypeScript', category: 'frontend', x: -30, y: 160, z: 110, radius: 8, color: '#10b981', proficiency: 90, experience: '1+ Year', projects: ['Portfolio v2 System', 'Enterprise Frontends'], description: 'Strict type contracts, generics, discriminated unions, interface modeling, and zero runtime errors.' },
  { id: 'javascript', name: 'JavaScript (ES6+)', category: 'frontend', x: 100, y: 140, z: 100, radius: 7.5, color: '#10b981', proficiency: 92, experience: '2+ Years', projects: ['Full-Stack Web Clients'], description: 'Asynchronous event loops, Promises, async/await, closures, DOM manipulation, and Web Audio.' },
  { id: 'tailwind', name: 'Tailwind CSS & Modern UI', category: 'frontend', x: 60, y: 180, z: 50, radius: 7, color: '#10b981', proficiency: 94, experience: '1.5+ Years', projects: ['Portfolio v2', 'HRMS Theme Engine'], description: 'Design token orchestration, mobile-first responsive utilities, liquid glassmorphism, and dark modes.' },
  { id: 'framer', name: 'Framer Motion & Animation', category: 'frontend', x: -80, y: 190, z: 70, radius: 7, color: '#10b981', proficiency: 86, experience: '1+ Year', projects: ['Portfolio v2 HUD Modals'], description: 'Physics-based spring transitions, layout animations, exit presence, and gestural interactions.' },
  // Databases & Storage (Purple)
  { id: 'mysql', name: 'MySQL RDBMS', category: 'database', x: -120, y: -120, z: 100, radius: 8, color: '#8b5cf6', proficiency: 92, experience: '1.5+ Years', projects: ['HRMS Database', 'Diet Planner Store'], description: 'Normalized schema modeling, indexing strategies, join query optimization, and referential integrity.' },
  { id: 'postgresql', name: 'PostgreSQL', category: 'database', x: -40, y: -150, z: 130, radius: 7.5, color: '#8b5cf6', proficiency: 88, experience: '1+ Year', projects: ['Enterprise Full-Stack Prototypes'], description: 'ACID transactional guarantees, complex CTE queries, JSONB columns, and connection pooling.' },
  // DevOps & Tooling (Sky Blue)
  { id: 'docker', name: 'Docker & Compose', category: 'devops', x: 160, y: -140, z: 60, radius: 7.5, color: '#38bdf8', proficiency: 85, experience: '1+ Year', projects: ['Multi-Container Environments'], description: 'Multi-stage Dockerfiles, microservice container orchestration, port bindings, and isolated volumes.' },
  { id: 'git', name: 'Git & GitHub Workflows', category: 'devops', x: 60, y: -170, z: 80, radius: 8, color: '#38bdf8', proficiency: 94, experience: '2+ Years', projects: ['All Repositories', 'Team Collaboration'], description: 'Feature branching workflows, pull request reviews, rebasing, merge conflict resolution, and CI hooks.' },
  { id: 'postman', name: 'Postman API Testing', category: 'devops', x: 140, y: 80, z: 80, radius: 7, color: '#38bdf8', proficiency: 92, experience: '1.5+ Years', projects: ['API Integration Test Suites'], description: 'Automated test scripts, environment token variables, endpoint collections, and mock servers.' },
  { id: 'linux', name: 'Linux CLI & Environments', category: 'devops', x: 190, y: -80, z: 40, radius: 7, color: '#38bdf8', proficiency: 90, experience: '2+ Years', projects: ['Server Deployment & Scripting'], description: 'Bash shell scripting, process management, SSH key management, cron scheduling, and server monitoring.' },
];

export const EDGES: ConstellationEdge[] = [
  { source: 'java', target: 'spring-boot' },
  { source: 'spring-boot', target: 'spring-security' },
  { source: 'spring-boot', target: 'rest-api' },
  { source: 'spring-boot', target: 'hibernate' },
  { source: 'spring-boot', target: 'microservices' },
  { source: 'spring-security', target: 'microservices' },
  { source: 'hibernate', target: 'mysql' },
  { source: 'hibernate', target: 'postgresql' },
  { source: 'java', target: 'postgresql' },
  { source: 'django', target: 'mysql' },
  { source: 'python', target: 'django' },
  { source: 'python', target: 'algorithms' },
  { source: 'django', target: 'rest-api' },
  { source: 'react', target: 'typescript' },
  { source: 'react', target: 'javascript' },
  { source: 'react', target: 'tailwind' },
  { source: 'react', target: 'framer' },
  { source: 'typescript', target: 'javascript' },
  { source: 'react', target: 'rest-api' },
  { source: 'spring-boot', target: 'docker' },
  { source: 'microservices', target: 'docker' },
  { source: 'docker', target: 'linux' },
  { source: 'git', target: 'docker' },
  { source: 'postman', target: 'rest-api' },
];

export default function SkillConstellationModal() {
  const { skillGraphOpen, setSkillGraphOpen, soundEnabled, toggleSound } = useTheme();

  const [activeCategory, setActiveCategory] = useState<SkillCategory>('all');
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>('java');
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [zoomLevel, setZoomLevel] = useState<number>(1);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rotationRef = useRef<{ x: number; y: number }>({ x: 0.2, y: 0.4 });
  const isDraggingRef = useRef<boolean>(false);
  const lastMousePosRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const animFrameIdRef = useRef<number | null>(null);
  const photonPulseTimeRef = useRef<number>(0);

  const selectedNode = NODES.find((n) => n.id === selectedNodeId) || NODES[0];

  const project3D = useCallback(
    (
      x: number,
      y: number,
      z: number,
      width: number,
      height: number,
      fov: number = 420
    ): { screenX: number; screenY: number; scale: number; depthZ: number } => {
      const { x: ax, y: ay } = rotationRef.current;
      const cosY = Math.cos(ay);
      const sinY = Math.sin(ay);
      const x1 = x * cosY + z * sinY;
      const z1 = -x * sinY + z * cosY;
      const cosX = Math.cos(ax);
      const sinX = Math.sin(ax);
      const y2 = y * cosX - z1 * sinX;
      const z2 = y * sinX + z1 * cosX;
      const cameraZ = z2 + 380;
      const scale = (fov / Math.max(cameraZ, 40)) * zoomLevel;
      const screenX = width / 2 + x1 * scale;
      const screenY = height / 2 + y2 * scale;
      return { screenX, screenY, scale, depthZ: z2 };
    },
    [zoomLevel]
  );

  useEffect(() => {
    if (!skillGraphOpen) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let isRunning = true;

    const render = () => {
      if (!isRunning) return;
      const width = canvas.width;
      const height = canvas.height;

      ctx.fillStyle = '#030712';
      ctx.fillRect(0, 0, width, height);

      ctx.save();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
      ctx.lineWidth = 1;
      [80, 160, 240, 320].forEach((r) => {
        ctx.beginPath();
        ctx.arc(width / 2, height / 2, r * zoomLevel, 0, Math.PI * 2);
        ctx.stroke();
      });
      ctx.restore();

      if (autoRotate && !isDraggingRef.current) {
        rotationRef.current.y += 0.0035;
      }
      photonPulseTimeRef.current += 0.02;

      const projectedNodes = NODES.map((node) => {
        const { screenX, screenY, scale, depthZ } = project3D(node.x, node.y, node.z, width, height);
        return { ...node, screenX, screenY, scale, depthZ };
      });

      const isVisible = (node: ConstellationNode) => {
        if (activeCategory === 'all') return true;
        return node.category === activeCategory;
      };

      EDGES.forEach((edge) => {
        const source = projectedNodes.find((n) => n.id === edge.source);
        const target = projectedNodes.find((n) => n.id === edge.target);
        if (!source || !target) return;

        const isSourceVisible = isVisible(source);
        const isTargetVisible = isVisible(target);
        const isConnectedToSelected = selectedNodeId && (source.id === selectedNodeId || target.id === selectedNodeId);

        let baseOpacity = 0.14;
        let lineWidth = 1;
        if (isConnectedToSelected) { baseOpacity = 0.85; lineWidth = 2.2; }
        else if (!isSourceVisible || !isTargetVisible) { baseOpacity = 0.03; }

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(source.screenX, source.screenY);
        ctx.lineTo(target.screenX, target.screenY);
        if (isConnectedToSelected) {
          ctx.strokeStyle = 'rgba(6, 182, 212, 0.9)';
          ctx.shadowColor = '#06b6d4';
          ctx.shadowBlur = 8;
        } else {
          ctx.strokeStyle = `rgba(255, 255, 255, ${baseOpacity})`;
        }
        ctx.lineWidth = lineWidth;
        ctx.stroke();
        ctx.restore();

        if (isConnectedToSelected || (isSourceVisible && isTargetVisible)) {
          const t = photonPulseTimeRef.current % 1;
          const px = source.screenX + (target.screenX - source.screenX) * t;
          const py = source.screenY + (target.screenY - source.screenY) * t;
          ctx.save();
          ctx.beginPath();
          ctx.arc(px, py, isConnectedToSelected ? 2.5 : 1.5, 0, Math.PI * 2);
          ctx.fillStyle = isConnectedToSelected ? '#06b6d4' : 'rgba(255, 255, 255, 0.6)';
          ctx.fill();
          ctx.restore();
        }
      });

      const sortedNodes = [...projectedNodes].sort((a, b) => a.depthZ - b.depthZ);

      sortedNodes.forEach((node) => {
        const visible = isVisible(node);
        const isSelected = selectedNodeId === node.id;
        const nodeRadius = Math.max(node.radius * node.scale, 3.5);
        const depthAlpha = Math.max(0.25, Math.min(1, (node.depthZ + 250) / 450));
        const alpha = visible ? depthAlpha : 0.12;

        ctx.save();

        if (isSelected) {
          ctx.beginPath();
          ctx.arc(node.screenX, node.screenY, nodeRadius * 2.8, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(6, 182, 212, 0.25)';
          ctx.fill();
          ctx.beginPath();
          ctx.arc(node.screenX, node.screenY, nodeRadius * 1.8, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(6, 182, 212, 0.4)';
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(node.screenX, node.screenY, nodeRadius, 0, Math.PI * 2);
        ctx.fillStyle = node.color;
        ctx.globalAlpha = alpha;
        ctx.shadowColor = node.color;
        ctx.shadowBlur = isSelected ? 16 : 8;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(node.screenX, node.screenY, nodeRadius * 0.4, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.globalAlpha = Math.min(alpha * 1.2, 1);
        ctx.fill();

        if (visible && node.scale > 0.55) {
          ctx.font = `${isSelected ? 'bold 12px' : '10px'} monospace`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'top';
          ctx.fillStyle = isSelected ? '#ffffff' : 'rgba(226, 232, 240, 0.85)';
          ctx.fillText(node.name, node.screenX, node.screenY + nodeRadius + 4);
        }

        ctx.restore();
      });

      animFrameIdRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      isRunning = false;
      if (animFrameIdRef.current) cancelAnimationFrame(animFrameIdRef.current);
    };
  }, [skillGraphOpen, activeCategory, selectedNodeId, autoRotate, zoomLevel, project3D]);

  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      canvas.height = canvas.parentElement?.clientHeight || window.innerHeight;
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [skillGraphOpen]);

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    isDraggingRef.current = true;
    lastMousePosRef.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDraggingRef.current) return;
    const deltaX = e.clientX - lastMousePosRef.current.x;
    const deltaY = e.clientY - lastMousePosRef.current.y;
    rotationRef.current.y += deltaX * 0.006;
    rotationRef.current.x += deltaY * 0.006;
    rotationRef.current.x = Math.max(-Math.PI / 2.2, Math.min(Math.PI / 2.2, rotationRef.current.x));
    lastMousePosRef.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseUp = () => { isDraggingRef.current = false; };

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    for (const node of NODES) {
      const { screenX, screenY, scale } = project3D(node.x, node.y, node.z, canvas.width, canvas.height);
      const hitRadius = Math.max(node.radius * scale * 2.5, 18);
      const dist = Math.hypot(clickX - screenX, clickY - screenY);
      if (dist <= hitRadius) {
        if (soundEnabled) playWaypointLock(0.04);
        setSelectedNodeId(node.id);
        return;
      }
    }
  };

  const handleResetCamera = () => {
    if (soundEnabled) playNavClick(0.04);
    rotationRef.current = { x: 0.2, y: 0.4 };
    setZoomLevel(1);
    setSelectedNodeId('java');
  };

  const handleZoom = (delta: number) => {
    if (soundEnabled) playHoverBlip(0.02);
    setZoomLevel((prev) => Math.max(0.6, Math.min(1.8, prev + delta)));
  };

  if (!skillGraphOpen) return null;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/90 backdrop-blur-md"
        role="dialog"
        aria-modal="true"
        aria-labelledby="skill-graph-title"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="relative w-full max-w-6xl h-[92vh] flex flex-col glass-card border border-white/20 bg-slate-950 shadow-2xl rounded-2xl overflow-hidden text-slate-200"
        >
          {/* Top Header Bar */}
          <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 bg-white/[0.04] border-b border-white/10 shrink-0 z-10">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-primary/20 border border-primary/40 flex items-center justify-center text-primary">
                <Compass className="w-4 h-4" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2
                    id="skill-graph-title"
                    className="font-display font-black text-white text-sm sm:text-lg tracking-tight"
                  >
                    3D CONSTELLATION SKILL GRAPH
                  </h2>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-[10px] font-mono text-cyan-400 font-bold">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                    CELESTIAL MATRIX
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 font-mono hidden sm:block">
                  INTERACTIVE 3D PERSPECTIVE UNIVERSE OF FULL-STACK CORE COMPETENCIES
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleSound}
                title={soundEnabled ? 'Mute audio' : 'Enable audio'}
                className="p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-slate-300 transition-colors"
                aria-label={soundEnabled ? 'Mute audio' : 'Enable audio'}
              >
                {soundEnabled ? <Volume2 className="w-4 h-4 text-primary" /> : <VolumeX className="w-4 h-4" />}
              </button>
              <button
                type="button"
                onClick={() => setSkillGraphOpen(false)}
                title="Close Graph (Esc)"
                className="p-2 rounded-xl bg-white/[0.04] hover:bg-red-500/20 hover:text-red-400 border border-white/10 text-slate-300 transition-colors"
                aria-label="Close Skill Graph"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Filter & Camera Controls Bar */}
          <div className="px-4 py-2.5 bg-black/60 border-b border-white/10 flex flex-wrap items-center justify-between gap-2 shrink-0 z-10">
            <div className="flex flex-wrap items-center gap-1.5">
              {[
                { id: 'all' as SkillCategory, label: 'All Constellations', count: NODES.length },
                { id: 'backend' as SkillCategory, label: 'Core Java & Backend', count: 6 },
                { id: 'python' as SkillCategory, label: 'Python & Django', count: 3 },
                { id: 'frontend' as SkillCategory, label: 'React & Frontend', count: 5 },
                { id: 'database' as SkillCategory, label: 'Databases & Storage', count: 2 },
                { id: 'devops' as SkillCategory, label: 'DevOps & Tooling', count: 4 },
              ].map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    if (soundEnabled) playNavClick(0.035);
                    setActiveCategory(cat.id);
                  }}
                  className={`px-3 py-1 rounded-xl border text-xs font-mono transition-all flex items-center gap-1.5 ${
                    activeCategory === cat.id
                      ? 'border-primary bg-primary/20 text-white font-bold shadow-md shadow-primary/20'
                      : 'border-white/10 bg-white/[0.02] text-slate-400 hover:text-white'
                  }`}
                >
                  <span>{cat.label}</span>
                  <span className="text-[10px] text-slate-500">({cat.count})</span>
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setAutoRotate((prev) => !prev)}
                aria-label="Toggle auto-rotation"
                className={`px-2.5 py-1 rounded-lg border text-xs font-mono transition-colors ${
                  autoRotate
                    ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400'
                    : 'border-white/10 bg-white/[0.04] text-slate-400'
                }`}
              >
                ORBIT: {autoRotate ? 'AUTO' : 'MANUAL'}
              </button>
              <button type="button" onClick={() => handleZoom(0.15)} className="w-7 h-7 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs font-mono text-slate-200 flex items-center justify-center" title="Zoom In">+</button>
              <button type="button" onClick={() => handleZoom(-0.15)} className="w-7 h-7 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs font-mono text-slate-200 flex items-center justify-center" title="Zoom Out">-</button>
              <button type="button" onClick={handleResetCamera} className="p-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-slate-300 transition-colors" title="Reset Camera" aria-label="Reset Camera">
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Main Workspace */}
          <div className="flex-1 grid lg:grid-cols-12 overflow-hidden relative">
            {/* 3D Canvas Viewport */}
            <div className="lg:col-span-8 relative h-full w-full bg-[#030712] cursor-grab active:cursor-grabbing overflow-hidden">
              <canvas
                ref={canvasRef}
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onClick={handleCanvasClick}
                className="absolute inset-0 w-full h-full block"
              />
              <div className="absolute bottom-3 left-3 pointer-events-none font-mono text-[10px] text-slate-500 space-y-0.5 bg-black/60 p-2 rounded-lg border border-white/5 backdrop-blur-sm">
                <div>[DRAG] Rotate celestial sphere</div>
                <div>[CLICK STAR] Inspect technology node</div>
                <div>[ZOOM +/-] Scale perspective field</div>
              </div>
            </div>

            {/* Node Telemetry Inspector */}
            <div className="lg:col-span-4 p-4 sm:p-5 flex flex-col bg-slate-950/95 border-t lg:border-t-0 lg:border-l border-white/10 overflow-y-auto space-y-4">
              <div className="pb-3 border-b border-white/10 flex items-center justify-between">
                <span className="font-display font-bold text-xs uppercase tracking-wider text-primary flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-primary" />
                  NODE TELEMETRY INSPECTOR
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-primary/10 border border-primary/30 text-primary uppercase font-bold">
                  {selectedNode.category}
                </span>
              </div>

              <div>
                <h3 className="font-display text-xl font-black text-white">{selectedNode.name}</h3>
                <p className="text-xs text-slate-400 font-mono mt-1 leading-relaxed">{selectedNode.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-2 font-mono text-xs">
                <div className="p-3 rounded-xl bg-white/[0.02] border border-white/10">
                  <span className="text-[10px] text-slate-500 uppercase block">PROFICIENCY</span>
                  <div className="flex items-baseline gap-1 mt-0.5">
                    <span className="text-lg font-display font-bold text-primary">{selectedNode.proficiency}%</span>
                    <span className="text-[10px] text-slate-400">Mastery</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-black/60 mt-1.5 overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-primary to-accent rounded-full" style={{ width: `${selectedNode.proficiency}%` }} />
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-white/[0.02] border border-white/10">
                  <span className="text-[10px] text-slate-500 uppercase block">EXPERIENCE</span>
                  <span className="text-lg font-display font-bold text-white block mt-0.5">{selectedNode.experience}</span>
                  <span className="text-[10px] text-emerald-400">Production Tested</span>
                </div>
              </div>

              <div>
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block mb-2">DEPLOYED IN PRODUCTION SYSTEMS:</span>
                <div className="space-y-1.5 font-mono text-xs">
                  {selectedNode.projects.map((proj, idx) => (
                    <div key={idx} className="p-2.5 rounded-lg bg-white/[0.02] border border-white/10 flex items-center gap-2 text-slate-200">
                      <Check className="w-3.5 h-3.5 text-primary shrink-0" />
                      <span>{proj}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-auto pt-3 border-t border-white/10 space-y-2">
                <span className="text-[10px] font-mono text-slate-500 uppercase block">ORBITAL CLUSTER LEGEND:</span>
                <div className="grid grid-cols-2 gap-1.5 text-[10px] font-mono text-slate-400">
                  {[
                    { color: '#06b6d4', label: 'Core Java / Spring' },
                    { color: '#f59e0b', label: 'Python & Django' },
                    { color: '#10b981', label: 'React & TypeScript' },
                    { color: '#8b5cf6', label: 'SQL & Databases' },
                    { color: '#38bdf8', label: 'DevOps & Tooling' },
                  ].map((entry) => (
                    <div key={entry.label} className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: entry.color }} />
                      <span>{entry.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
