import { motion } from 'framer-motion';
import {
  User,
  GraduationCap,
  Server,
  Code2,
  MapPin,
  FileDown,
  Send,
  Sparkles,
} from 'lucide-react';
import config from '../data/config';

export default function About() {
  const a = config.about;

  const STATS = [
    {
      icon: GraduationCap,
      label: 'ACADEMIC CREDENTIAL',
      value: 'M.Sc. Computer Science',
      sub: 'Savitribai Phule Pune University',
    },
    {
      icon: Server,
      label: 'CORE SPECIALTY',
      value: 'Backend & Distributed APIs',
      sub: 'Spring Boot • Hibernate • Django',
    },
    {
      icon: Code2,
      label: 'FRONTEND MASTERY',
      value: 'Modern React.js & WebGL',
      sub: 'Interactive Responsive Systems',
    },
    {
      icon: MapPin,
      label: 'LOCATION BASE',
      value: 'Pune, Maharashtra',
      sub: 'Open to Remote & Global Relocation',
    },
  ];

  return (
    <section id="about" className="pt-24 pb-16">
      {/* Section Header */}
      <div className="mb-14">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-primary font-mono text-xs font-semibold tracking-wider mb-4 shadow-sm">
          <User className="w-3.5 h-3.5 text-primary" />
          <span>DEVELOPER PROFILE</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-display font-black text-white tracking-tight">
          ABOUT{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-highlight">
            JAYDEEP CHAUDHARI
          </span>
        </h2>
        <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent rounded-full mt-4" />
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Narrative Biography (7 cols) */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7 glass-card p-6 sm:p-9 space-y-6"
        >
          <div className="border-b border-white/10 pb-4">
            <span className="font-mono text-xs font-bold text-primary tracking-wider uppercase">
              OPERATIONAL PHILOSOPHY
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white mt-1.5">
              Engineering High-Performance, Scalable Software Systems
            </h3>
          </div>

          <p className="text-base sm:text-lg text-slate-200 leading-relaxed font-normal">
            {a.summary1}
          </p>

          <p className="text-base text-slate-300 leading-relaxed font-normal">
            {a.summary2}
          </p>

          <div className="p-4 rounded-xl bg-white/[0.03] border-l-4 border-l-primary text-slate-200 text-sm font-mono flex items-center gap-3">
            <Sparkles className="w-4 h-4 text-primary flex-shrink-0" />
            <span>{a.roleLine}</span>
          </div>

          {/* Quick CTA Buttons */}
          <div className="pt-2 flex flex-wrap gap-4">
            <a
              href={config.contact.resumeUrl}
              download
              className="btn-luxury-primary text-xs py-3 px-6 flex items-center gap-2"
            >
              <FileDown className="w-4 h-4" />
              <span>DOWNLOAD OFFICIAL CV</span>
            </a>
            <a
              href="#contact"
              className="btn-luxury-secondary text-xs py-3 px-6 flex items-center gap-2"
            >
              <Send className="w-4 h-4 text-primary" />
              <span>DIRECT INQUIRY</span>
            </a>
          </div>
        </motion.div>

        {/* Highlight Stats Cards (5 cols) */}
        <div className="lg:col-span-5 grid sm:grid-cols-2 lg:grid-cols-1 gap-4">
          {STATS.map((stat, idx) => {
            const StatIcon = stat.icon;

            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-card p-5 sm:p-6 border-l-4 border-l-primary hover:border-l-accent transition-colors flex items-start gap-4"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center text-primary flex-shrink-0 mt-0.5">
                  <StatIcon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="font-mono text-[11px] font-bold text-primary tracking-widest uppercase mb-1">
                    {stat.label}
                  </div>
                  <div className="font-display text-lg sm:text-xl font-bold text-white">
                    {stat.value}
                  </div>
                  <div className="text-xs text-slate-400 mt-1">
                    {stat.sub}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
