import { motion } from 'framer-motion';
import {
  Bot,
  BrainCircuit,
  LineChart,
  Sparkles,
  FlaskConical,
} from 'lucide-react';
import config from '../data/config';

interface LabTrack {
  title: string;
  focus: string;
  icon: any;
  progress: number;
  tags: string[];
}

const TRACKS: LabTrack[] = [
  {
    title: 'Autonomous AI Agents',
    focus: 'Multi-agent orchestration, tool calling, MCP protocol integrations, and automated code generation workflows.',
    icon: Bot,
    progress: 88,
    tags: ['Agentic Workflows', 'MCP Protocol', 'LLM Function Calling', 'Prompt Design'],
  },
  {
    title: 'Machine Learning Foundations',
    focus: 'Model fine-tuning, neural networks, supervised classification, and mathematical algorithmic foundations.',
    icon: BrainCircuit,
    progress: 82,
    tags: ['PyTorch', 'Scikit-learn', 'Algorithms', 'Deep Learning'],
  },
  {
    title: 'Data Science & Analytics',
    focus: 'Large-scale exploratory data analysis, Pandas pipelines, statistical inference, and visual dashboards.',
    icon: LineChart,
    progress: 80,
    tags: ['Pandas', 'NumPy', 'Data Pipelines', 'Statistical Modeling'],
  },
  {
    title: 'Advanced WebGL & 3D Interfaces',
    focus: 'Interactive 3D WebGL scenes, shader lighting, glassmorphism, responsive micro-animations, and UX accessibility.',
    icon: Sparkles,
    progress: 92,
    tags: ['Three.js', 'Framer Motion', 'Tailwind CSS', 'A11y'],
  },
];

export default function Learning() {
  const learning = config.learning;
  if (!learning) return null;

  return (
    <section id="learning" className="pt-24 pb-16">
      {/* Section Header */}
      <div className="mb-14">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-primary font-mono text-xs font-semibold tracking-wider mb-4 shadow-sm">
          <FlaskConical className="w-3.5 h-3.5 text-primary" />
          <span>R&amp;D INITIATIVES</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-display font-black text-white tracking-tight">
          RESEARCH &amp;{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-highlight">
            ADVANCED LEARNING
          </span>
        </h2>
        <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent rounded-full mt-4" />
      </div>

      {/* Grid of R&D Bento Cards */}
      <div className="grid md:grid-cols-2 gap-6">
        {TRACKS.map((track, idx) => {
          const TrackIcon = track.icon;

          return (
            <motion.div
              key={track.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card p-6 sm:p-7 relative group flex flex-col justify-between"
            >
              <div>
                {/* Track Header */}
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center text-primary group-hover:scale-105 transition-transform">
                      <TrackIcon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold text-white group-hover:text-primary transition-colors">
                        {track.title}
                      </h3>
                      <span className="text-[10px] font-mono text-emerald-400 font-semibold uppercase tracking-wider">
                        ACTIVE R&amp;D INITIATIVE
                      </span>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-primary font-bold">
                    {track.progress}%
                  </span>
                </div>

                {/* Focus Description */}
                <p className="text-slate-300 text-sm leading-relaxed mb-5 font-normal">
                  {track.focus}
                </p>

                {/* Progress Bar */}
                <div className="w-full h-2 rounded-full bg-black/60 overflow-hidden border border-white/5 p-0.5 mb-5">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-primary via-accent to-highlight"
                    style={{ width: `${track.progress}%` }}
                  />
                </div>
              </div>

              {/* Tags */}
              <div className="pt-4 border-t border-white/10 flex flex-wrap gap-1.5">
                {track.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-xs font-mono text-slate-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
