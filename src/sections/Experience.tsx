import { motion } from 'framer-motion';
import {
  Briefcase,
  MapPin,
  Calendar,
  CheckCircle2,
  Building2,
} from 'lucide-react';

interface ExperienceItem {
  id: string;
  missionNumber: string;
  role: string;
  company: string;
  location: string;
  period: string;
  duration: string;
  type: string;
  achievements: string[];
  tech: string[];
}

const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'tridiagona',
    missionNumber: 'MISSION 03',
    role: 'Full-Stack Developer Intern',
    company: 'Tridiagona',
    location: 'Remote / India',
    period: 'Mar 2026 – Present',
    duration: '6 Months',
    type: 'Full-Stack Enterprise Development',
    achievements: [
      'Designing and delivering full-stack enterprise features using Java, Spring Boot, and React.js across multiple product modules, directly contributing to production-grade systems.',
      'Building and consuming RESTful APIs with Spring Boot backends consumed by dynamic React.js frontends, ensuring seamless data flow and responsive UI performance.',
      'Collaborating in an agile engineering environment to ship iterative releases, conducting code reviews, and maintaining high code quality standards.',
    ],
    tech: ['Java', 'Spring Boot', 'React.js', 'REST APIs', 'MySQL', 'Git'],
  },
  {
    id: 'bizmo',
    missionNumber: 'MISSION 02',
    role: 'Junior Developer Intern',
    company: 'Bizmo Technologies Pvt. Ltd',
    location: 'Pune, Maharashtra',
    period: 'Jun 2024 – Dec 2024',
    duration: '6 Months',
    type: 'Full-Stack Development',
    achievements: [
      'Developed and maintained enterprise web applications using Django and React.js, significantly improving end-user responsiveness and feature velocity.',
      'Collaborated with cross-functional engineering teams to architect and implement RESTful APIs, enabling seamless real-time integration between frontend components and backend microservices.',
      'Implemented responsive UI components using Bootstrap and custom styles, enhancing accessibility standards and multi-device compatibility.',
      'Participated actively in peer code reviews, architectural discussions, and debugging sessions, contributing to clean code quality and latency optimization.',
    ],
    tech: ['Django', 'React.js', 'Python', 'REST APIs', 'Bootstrap', 'Git'],
  },
  {
    id: 'a2z',
    missionNumber: 'MISSION 01',
    role: 'Software Developer Intern',
    company: 'A2Z Infotech',
    location: 'Ahmednagar, Maharashtra',
    period: '2022 – 2023',
    duration: '6 Months',
    type: 'Full-Stack Core Foundations',
    achievements: [
      'Delivered live customer-facing modules using HTML5, CSS3, JavaScript, Java, and MySQL, solidifying foundational full-stack software development experience.',
      'Assisted in the architectural development of web applications and collaborated on crafting intuitive, interactive user interfaces.',
      'Contributed to rigorous regression testing, debugging, and resolving critical issues in the codebase, ensuring robust system reliability.',
    ],
    tech: ['Java', 'MySQL', 'JavaScript', 'HTML5', 'CSS3', 'OOP'],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="pt-24 pb-16">
      {/* Section Header */}
      <div className="mb-14">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-primary font-mono text-xs font-semibold tracking-wider mb-4 shadow-sm">
          <Briefcase className="w-3.5 h-3.5 text-primary" />
          <span>CAREER TIMELINE</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-display font-black text-white tracking-tight">
          PROFESSIONAL{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-highlight">
            EXPERIENCE
          </span>
        </h2>
        <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent rounded-full mt-4" />
      </div>

      {/* Timeline List */}
      <div className="relative border-l-2 border-primary/30 ml-4 sm:ml-8 space-y-12">
        {EXPERIENCES.map((exp, idx) => (
          <motion.div
            key={exp.id}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.15 }}
            className="relative pl-7 sm:pl-10"
          >
            {/* Milestone Glowing Marker */}
            <div className="absolute -left-[17px] top-1.5 w-8 h-8 rounded-full bg-slate-950 border-2 border-primary flex items-center justify-center shadow-lg shadow-primary/40">
              <span className="w-2.5 h-2.5 bg-primary rounded-full animate-ping" />
            </div>

            {/* Experience Card */}
            <div className="glass-card p-6 sm:p-8 relative group">
              {/* Card Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-4 border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  <span className="px-3 py-1 rounded-lg bg-primary/15 border border-primary/40 font-mono text-xs font-bold text-primary">
                    {exp.missionNumber}
                  </span>
                  <span className="text-xs font-mono text-slate-400">
                    {exp.type}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs font-mono text-primary font-bold">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>
                    {exp.period} <span className="text-slate-400">({exp.duration})</span>
                  </span>
                </div>
              </div>

              {/* Company & Role */}
              <div className="mb-5">
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white group-hover:text-primary transition-colors">
                  {exp.role}
                </h3>
                <div className="flex flex-wrap items-center gap-3 mt-1.5 text-sm font-mono text-slate-300">
                  <span className="flex items-center gap-1.5 text-primary font-bold">
                    <Building2 className="w-4 h-4" />
                    <span>{exp.company}</span>
                  </span>
                  <span className="text-slate-600">•</span>
                  <span className="flex items-center gap-1 text-slate-400 text-xs">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{exp.location}</span>
                  </span>
                </div>
              </div>

              {/* Achievements Bullet Points */}
              <ul className="space-y-3 mb-6">
                {exp.achievements.map((item, itemIdx) => (
                  <li
                    key={itemIdx}
                    className="flex items-start gap-3 text-sm sm:text-base text-slate-300 leading-relaxed font-normal"
                  >
                    <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Tech Stack Pills */}
              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-2">
                <span className="text-xs font-mono text-slate-400 mr-1 uppercase">
                  STACK APPLIED:
                </span>
                {exp.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-xs font-mono text-slate-200"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}