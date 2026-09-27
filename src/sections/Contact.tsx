import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import {
  Send,
  Copy,
  Check,
  CheckCircle2,
  MapPin,
  MessageSquare,
  ArrowUpRight,
} from 'lucide-react';
import { LinkedinIcon, GithubIcon } from '../components/BrandIcons';
import config from '../data/config';

export default function Contact() {
  const c = config.contact;
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(c.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const onSubmit = useCallback(
    (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      const data = new FormData(e.currentTarget);
      const name = String(data.get('name') || '');
      const subject = encodeURIComponent(
        `[Portfolio Inquiry] ${String(data.get('subject') || 'Project Collaboration')}`
      );
      const body = encodeURIComponent(
        `From: ${name}\n\n${String(data.get('message') || '')}`
      );
      setSubmitted(true);
      window.location.href = `mailto:${c.email}?subject=${subject}&body=${body}`;
    },
    [c.email]
  );

  return (
    <section id="contact" className="pt-24 pb-20">
      {/* Section Header */}
      <div className="mb-14">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-primary font-mono text-xs font-semibold tracking-wider mb-4 shadow-sm">
          <MessageSquare className="w-3.5 h-3.5 text-primary" />
          <span>DIRECT DISPATCH</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-display font-black text-white tracking-tight">
          GET IN{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-highlight">
            TOUCH
          </span>
        </h2>
        <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent rounded-full mt-4" />
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Contact Channels (5 cols) */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5 glass-card p-6 sm:p-8 space-y-6"
        >
          <div className="border-b border-white/10 pb-4">
            <h3 className="font-display text-2xl font-bold text-white">
              Direct Comm Channels
            </h3>
            <p className="text-sm text-slate-300 mt-1.5 leading-relaxed font-normal">
              Looking for a dedicated Full-Stack Software Developer for your engineering team? Let's connect.
            </p>
          </div>

          <div className="space-y-4">
            {/* Email Card with Quick Copy */}
            <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-between gap-3">
              <div className="overflow-hidden">
                <div className="text-[10px] font-mono text-primary uppercase font-bold tracking-wider">
                  OFFICIAL EMAIL
                </div>
                <a
                  href={`mailto:${c.email}`}
                  className="font-mono text-sm sm:text-base font-semibold text-white hover:text-primary transition-colors truncate block mt-0.5"
                >
                  {c.email}
                </a>
              </div>
              <button
                onClick={handleCopyEmail}
                className="px-3.5 py-1.5 rounded-lg bg-primary/15 hover:bg-primary text-primary hover:text-black font-mono text-xs font-bold border border-primary/40 transition-all flex items-center gap-1.5 flex-shrink-0"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'COPIED' : 'COPY'}</span>
              </button>
            </div>

            {/* LinkedIn */}
            <a
              href={c.linkedin}
              target="_blank"
              rel="noreferrer"
              className="p-4 rounded-xl bg-white/[0.03] border border-white/10 hover:border-primary/50 flex items-center justify-between gap-3 group transition-all block"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
                  <LinkedinIcon className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] font-mono text-slate-400 uppercase">
                    LINKEDIN PROFILE
                  </div>
                  <div className="font-display font-bold text-white group-hover:text-primary transition-colors">
                    Jaydeep Chaudhari
                  </div>
                </div>
              </div>
              <span className="text-primary font-mono text-xs flex items-center gap-1 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                <span>CONNECT</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </a>

            {/* GitHub */}
            <a
              href={c.github}
              target="_blank"
              rel="noreferrer"
              className="p-4 rounded-xl bg-white/[0.03] border border-white/10 hover:border-primary/50 flex items-center justify-between gap-3 group transition-all block"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-white/[0.05] border border-white/20 flex items-center justify-center text-white">
                  <GithubIcon className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] font-mono text-slate-400 uppercase">
                    GITHUB REPOSITORIES
                  </div>
                  <div className="font-display font-bold text-white group-hover:text-primary transition-colors">
                    jaydeep9881
                  </div>
                </div>
              </div>
              <span className="text-primary font-mono text-xs flex items-center gap-1 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                <span>EXPLORE</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </a>

            {/* Location Pill */}
            <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center text-primary">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[10px] font-mono text-slate-400 uppercase">
                  LOCATION &amp; RELOCATION
                </div>
                <div className="text-sm font-mono text-white font-medium">
                  Pune, India • Open to Global &amp; Remote
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Contact Form (7 cols) */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7 glass-card p-6 sm:p-8"
        >
          <div className="border-b border-white/10 pb-4 mb-6">
            <h3 className="font-display text-2xl font-bold text-white">
              Send Direct Message
            </h3>
            <p className="text-sm text-slate-300 mt-1.5 font-normal">
              Fill out the brief dispatch form below to immediately open your mail client with pre-filled details.
            </p>
          </div>

          <form onSubmit={onSubmit} className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-mono text-slate-300 mb-1.5 uppercase font-medium"
                >
                  YOUR NAME *
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  placeholder="e.g. Alex Vance"
                  className="input-luxury"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-mono text-slate-300 mb-1.5 uppercase font-medium"
                >
                  YOUR EMAIL *
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  placeholder="alex@company.com"
                  className="input-luxury"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block text-xs font-mono text-slate-300 mb-1.5 uppercase font-medium"
              >
                SUBJECT / OBJECTIVE *
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                placeholder="Software Engineering Role / Project Inquiry"
                className="input-luxury"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-mono text-slate-300 mb-1.5 uppercase font-medium"
              >
                MISSION BRIEF / MESSAGE *
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                placeholder="Describe your project, role specifications, or collaboration goals..."
                className="input-luxury resize-none"
              />
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
              <button
                type="submit"
                className="btn-luxury-primary text-xs py-3.5 px-8 flex items-center gap-2 shadow-lg"
              >
                <Send className="w-4 h-4" />
                <span>DISPATCH MESSAGE</span>
              </button>

              {submitted && (
                <div className="text-xs font-mono text-emerald-400 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>MAIL CLIENT DISPATCHED!</span>
                </div>
              )}
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
