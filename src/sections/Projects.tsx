import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FolderGit2,
  ExternalLink,
  Layers,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react';
import { GithubIcon } from '../components/BrandIcons';
import ProjectModal, { ProjectData } from '../components/ProjectModal';
import config from '../data/config';

export default function Projects() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<ProjectData | null>(null);

  const handleOpen = (project: any) => {
    setActive(project);
    setOpen(true);
  };

  return (
    <section id="projects" className="pt-24 pb-16">
      {/* Section Header */}
      <div className="mb-14">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-primary font-mono text-xs font-semibold tracking-wider mb-4 shadow-sm">
          <FolderGit2 className="w-3.5 h-3.5 text-primary" />
          <span>PRODUCTION ARSENAL</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-display font-black text-white tracking-tight">
          FEATURED{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-highlight">
            PROJECTS
          </span>
        </h2>
        <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent rounded-full mt-4" />
      </div>

      {/* Projects Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-8">
        {config.projects.map((project, idx) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="group relative"
          >
            {/* Ambient card glow */}
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-primary via-accent to-highlight opacity-0 group-hover:opacity-40 blur-xl transition duration-500 pointer-events-none" />

            {/* Card Content */}
            <div className="relative glass-card overflow-hidden flex flex-col h-full border border-white/10 group-hover:border-primary/50 transition-all duration-300 rounded-2xl">
              {/* Card Image Preview Banner */}
              <div className="relative w-full h-52 sm:h-60 bg-slate-950 overflow-hidden border-b border-white/10">
                {project.images && project.images[0] ? (
                  <img
                    src={project.images[0]}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center font-display text-primary text-xl font-bold bg-surface">
                    FEATURED PROJECT
                  </div>
                )}

                {/* Subtle vignette gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-black/30 pointer-events-none" />

                {/* Mission Index Ribbon */}
                <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-md border border-white/10 px-3 py-1 rounded-lg font-mono text-[11px] font-bold text-primary">
                  SYSTEM 0{idx + 1}
                </div>

                {/* Verified Production Stamp */}
                <div className="absolute top-3 right-3 bg-primary/20 backdrop-blur-md border border-primary/40 text-primary font-mono text-[10px] font-bold px-2.5 py-1 rounded-lg flex items-center gap-1 shadow-lg">
                  <Sparkles className="w-3 h-3 text-primary" />
                  <span>PRODUCTION</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white group-hover:text-primary transition-colors mb-2.5">
                    {project.title}
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed mb-5 line-clamp-3">
                    {project.description}
                  </p>
                </div>

                <div>
                  {/* Tech stack tags */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-slate-200 font-mono text-xs font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                    <button
                      onClick={() => handleOpen(project)}
                      className="flex-1 btn-luxury-primary text-xs py-2.5 flex items-center justify-center gap-1.5"
                    >
                      <Layers className="w-3.5 h-3.5" />
                      <span>CASE STUDY</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>

                    {project.repo && project.repo !== '#' && (
                      <a
                        href={project.repo}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-luxury-secondary text-xs py-2.5 px-4 flex items-center gap-1.5"
                        title="View GitHub Repository"
                      >
                        <GithubIcon className="w-4 h-4 text-slate-300 group-hover:text-white" />
                        <span>CODE</span>
                      </a>
                    )}

                    {project.demo && project.demo !== '#' && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-slate-300 hover:text-white transition-colors"
                        title="Live Demo"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Modal */}
      <ProjectModal project={active} open={open} onClose={() => setOpen(false)} />
    </section>
  );
}
