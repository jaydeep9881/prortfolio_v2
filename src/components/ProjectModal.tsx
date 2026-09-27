import { motion, AnimatePresence } from 'framer-motion';
import {
  ExternalLink,
  Layers,
  X,
  Sparkles,
} from 'lucide-react';
import { GithubIcon } from './BrandIcons';

export interface ProjectData {
  title: string;
  description: string;
  tech: string[];
  demo: string;
  repo: string;
  images: string[];
  details: string;
}

interface ProjectModalProps {
  project: ProjectData | null;
  open: boolean;
  onClose: () => void;
}

export default function ProjectModal({ project, open, onClose }: ProjectModalProps) {
  if (!open || !project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-xl"
        />

        {/* Modal Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-3xl glass-dock border border-white/10 shadow-2xl rounded-3xl overflow-hidden z-10 my-8 text-white backdrop-blur-3xl"
        >
          {/* Header Bar */}
          <div className="border-b border-white/10 px-6 py-4 flex items-center justify-between bg-white/[0.02]">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-primary/20 border border-primary/40 flex items-center justify-center text-primary">
                <Layers className="w-4 h-4" />
              </div>
              <div>
                <h2 className="font-display font-extrabold text-base sm:text-lg tracking-tight text-white uppercase">
                  CASE STUDY // {project.title}
                </h2>
                <p className="text-[11px] font-mono text-slate-400">
                  SYSTEM ARCHITECTURE &amp; SPECIFICATIONS
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 border border-transparent hover:border-white/10 transition-all font-mono text-xs flex items-center gap-1"
            >
              <span>ESC</span>
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-6 sm:p-8 space-y-6 max-h-[80vh] overflow-y-auto">
            {/* Project Image Preview */}
            {project.images && project.images.length > 0 && (
              <div className="rounded-2xl border border-white/10 bg-slate-950 overflow-hidden shadow-2xl">
                <img
                  src={project.images[0]}
                  alt={project.title}
                  className="w-full h-auto max-h-[360px] object-cover"
                />
              </div>
            )}

            {/* Description & Details */}
            <div>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white mb-3">
                {project.title}
              </h3>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-5 font-normal">
                {project.description}
              </p>
              <div className="p-5 rounded-2xl bg-white/[0.03] border-l-4 border-l-primary text-sm sm:text-base text-slate-200 leading-relaxed font-normal">
                <span className="font-mono font-bold text-primary block mb-1.5 text-xs uppercase flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-primary" />
                  <span>ARCHITECTURAL EXECUTION:</span>
                </span>
                {project.details}
              </div>
            </div>

            {/* Tech Stack */}
            <div>
              <div className="font-mono text-xs font-bold text-primary uppercase tracking-wider mb-2.5">
                TECHNOLOGIES UTILIZED:
              </div>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/10 text-slate-200 font-mono text-xs font-medium"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Links */}
            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-3">
              {project.repo && project.repo !== '#' && (
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-luxury-primary text-xs py-3 px-6 flex items-center gap-2"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>VIEW GITHUB REPOSITORY</span>
                </a>
              )}

              {project.demo && project.demo !== '#' && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-luxury-secondary text-xs py-3 px-6 flex items-center gap-2"
                >
                  <ExternalLink className="w-4 h-4 text-primary" />
                  <span>LIVE PRODUCTION DEMO</span>
                </a>
              )}

              <button
                onClick={onClose}
                className="btn-luxury-secondary text-xs py-3 px-6 ml-auto"
              >
                CLOSE
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
