import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Server,
  Code2,
  Database,
  Cpu,
  Sparkles,
  Network,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface SkillItem {
  name: string;
  level: number;
  highlight?: boolean;
}

const SKILL_CATEGORIES: Record<
  string,
  {
    icon: any;
    subtitle: string;
    skills: SkillItem[];
  }
> = {
  Backend: {
    icon: Server,
    subtitle: 'High-throughput enterprise services & microservices',
    skills: [
      { name: 'Java (Core & Advanced)', level: 95, highlight: true },
      { name: 'Spring Boot & Microservices', level: 92, highlight: true },
      { name: 'RESTful API Architecture', level: 94, highlight: true },
      { name: 'Python & Django DRF', level: 90 },
      { name: 'Hibernate & JPA', level: 88 },
      { name: 'Spring Security & JWT', level: 90 },
    ],
  },
  Frontend: {
    icon: Code2,
    subtitle: 'Modern interactive web applications & component systems',
    skills: [
      { name: 'React.js', level: 92, highlight: true },
      { name: 'JavaScript (ES6+) & TypeScript', level: 90, highlight: true },
      { name: 'Tailwind CSS & Modern Layouts', level: 92, highlight: true },
      { name: 'HTML5 Semantic Web & A11y', level: 95 },
      { name: 'Framer Motion & WebGL 3D', level: 86 },
      { name: 'Responsive Mobile UI', level: 92 },
    ],
  },
  'Database & Tools': {
    icon: Database,
    subtitle: 'Persistent storage, version control & DevOps tools',
    skills: [
      { name: 'MySQL & Schema Architecture', level: 92, highlight: true },
      { name: 'PostgreSQL & Query Optimization', level: 88, highlight: true },
      { name: 'Git & GitHub Version Control', level: 94, highlight: true },
      { name: 'Postman API Automation', level: 92 },
      { name: 'Docker Containerization', level: 85 },
      { name: 'Linux CLI & Environment', level: 90 },
    ],
  },
};

export default function Skills() {
  const [activeTab, setActiveTab] = useState<string>('All');
  const categories = ['All', 'Backend', 'Frontend', 'Database & Tools'];
  const { toggleSkillGraph } = useTheme();

  const getFilteredCategories = () => {
    if (activeTab === 'All') return Object.keys(SKILL_CATEGORIES);
    return [activeTab];
  };

  return (
    <section id="skills" className="pt-24 pb-16">
      {/* Section Header */}
      <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-primary font-mono text-xs font-semibold tracking-wider mb-4 shadow-sm">
            <Cpu className="w-3.5 h-3.5 text-primary" />
            <span>TECHNICAL MATRIX</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-black text-white tracking-tight">
            ENGINEERING{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-highlight">
              CAPABILITIES
            </span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent rounded-full mt-4" />
        </div>

        {/* 3D Constellation Graph Launch + Category Filters */}
        <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
          <button
            type="button"
            onClick={toggleSkillGraph}
            className="group flex items-center gap-2.5 px-4 py-2.5 rounded-2xl border border-primary/40 bg-primary/10 hover:bg-primary/20 text-white text-xs font-mono font-bold transition-all hover:shadow-lg hover:shadow-primary/20 shrink-0"
            aria-label="Open 3D Constellation Skill Graph"
          >
            <Network className="w-4 h-4 text-primary group-hover:rotate-12 transition-transform" />
            <span>3D CONSTELLATION</span>
            <span className="px-1.5 py-0.5 rounded bg-primary/20 border border-primary/30 text-primary hidden lg:inline">G</span>
          </button>

          <div className="flex flex-wrap gap-2 font-mono text-xs font-semibold p-1.5 rounded-2xl bg-white/[0.03] border border-white/10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-4 py-2 rounded-xl transition-all duration-200 ${
                  activeTab === cat
                    ? 'bg-primary text-black font-bold shadow-lg shadow-primary/30'
                    : 'text-slate-300 hover:text-white hover:bg-white/[0.05]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid of Skill Categories */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {getFilteredCategories().map((catKey, catIdx) => {
          const category = SKILL_CATEGORIES[catKey];
          const CategoryIcon = category.icon;

          return (
            <motion.div
              key={catKey}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: catIdx * 0.1 }}
              className="glass-card p-6 sm:p-7 relative group flex flex-col justify-between"
            >
              {/* Category Header */}
              <div>
                <div className="flex items-center justify-between pb-4 mb-3 border-b border-white/10">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center text-primary">
                      <CategoryIcon className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-white">
                        {catKey}
                      </h3>
                      <p className="text-[11px] font-mono text-slate-400">
                        {category.subtitle}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Skills Progress List */}
                <div className="space-y-4 pt-2">
                  {category.skills.map((skill) => (
                    <div key={skill.name} className="group/item">
                      <div className="flex items-center justify-between text-xs font-mono mb-1.5">
                        <span className="text-slate-200 group-hover/item:text-primary transition-colors font-medium">
                          {skill.name}
                        </span>
                        <span className="text-primary font-bold">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-black/60 overflow-hidden border border-white/5 p-0.5">
                        <div
                          className={`h-full rounded-full transition-all duration-700 ${
                            skill.highlight
                              ? 'bg-gradient-to-r from-primary to-accent'
                              : 'bg-primary/80'
                          }`}
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Card Summary Pill */}
              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span className="flex items-center gap-1.5 text-emerald-400">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>PRODUCTION READY</span>
                </span>
                <span>{category.skills.length} TECHNOLOGIES</span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
