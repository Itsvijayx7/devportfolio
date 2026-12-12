import { motion } from 'framer-motion';
import { ArrowRight, Mail, Send } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa6';
import { SiJavascript, SiReact, SiTailwindcss } from 'react-icons/si';
import { personalInfo } from '../../data/personalInfo';
import { smoothEase } from '../../utils/motionVariants';
import ResumeButton from '../common/ResumeButton';
import InteractiveCodeWindow from './InteractiveCodeWindow';

export default function HeroSection() {
  const scrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      aria-label="Hero Introduction"
      className="relative overflow-hidden bg-grid-pattern pt-10 pb-20 sm:pt-16 sm:pb-28 lg:pt-20 lg:pb-32 border-b border-[var(--border-subtle)]"
    >
      {/* Subtle Ambient Accent Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 h-[420px] w-[min(780px,95vw)] rounded-full bg-indigo-500/12 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 right-0 h-72 w-72 rounded-full bg-cyan-500/10 blur-[110px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Content Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: smoothEase }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Greeting Pill */}
            <div className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 px-3.5 py-1.5 shadow-sm">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="font-mono text-xs font-semibold tracking-wider text-indigo-400 uppercase">
                {personalInfo.greeting}
              </span>
              <span className="hidden sm:inline text-xs text-[var(--text-muted)]">•</span>
              <span className="hidden sm:inline text-xs text-[var(--text-secondary)]">
                {personalInfo.availabilityLabel}
              </span>
            </div>

            {/* Main Headline */}
            <div className="space-y-3">
              <h1 className="font-display font-extrabold tracking-tight text-[var(--text-primary)] text-[clamp(2rem,4.6vw,3.75rem)] leading-[1.08]">
                {personalInfo.headline}
              </h1>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-1">
                <span className="text-base sm:text-lg font-semibold text-[var(--text-primary)]">
                  {personalInfo.name}
                </span>
                <span className="text-[var(--text-muted)]" aria-hidden="true">
                  /
                </span>
                <p className="font-mono text-xs sm:text-sm text-indigo-400 font-medium">
                  {personalInfo.role}
                </p>
              </div>
            </div>

            {/* Description */}
            <p className="max-w-xl text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
              {personalInfo.description}
            </p>

            {/* Primary CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="group inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-600/20 hover:bg-indigo-500 transition-all cursor-pointer focus-ring"
              >
                <span>View My Projects</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-surface-elevated)] transition-all cursor-pointer focus-ring"
              >
                <Send className="h-4 w-4 text-indigo-400" />
                <span>Contact Me</span>
              </button>

              <ResumeButton />
            </div>

            {/* Social Links Row */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <span className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                Connect:
              </span>
              <div className="flex items-center gap-2">
                <a
                  href={personalInfo.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit GitHub profile"
                  className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors focus-ring"
                >
                  <FaGithub className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>

                <a
                  href={personalInfo.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit LinkedIn profile"
                  className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors focus-ring"
                >
                  <FaLinkedin className="h-3.5 w-3.5 text-sky-400" />
                  <span>LinkedIn</span>
                </a>

                <a
                  href={`mailto:${personalInfo.email}`}
                  aria-label="Send email"
                  className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors focus-ring"
                >
                  <Mail className="h-3.5 w-3.5 text-indigo-400" />
                  <span>Email</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Visual Showcase Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: smoothEase }}
            className="lg:col-span-5 relative space-y-4"
          >
            {/* Compact Profile Header Card */}
            <div className="surface-card rounded-2xl p-4 flex items-center gap-4">
              <div className="relative h-16 w-16 shrink-0 rounded-xl overflow-hidden border border-[var(--border-strong)] bg-[#0B0D12]">
                <img
                  src={personalInfo.profileImage}
                  alt={personalInfo.profileImageAlt}
                  width={64}
                  height={64}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-display font-bold text-sm sm:text-base text-[var(--text-primary)] truncate">
                    {personalInfo.name}
                  </span>
                  <span className="inline-flex items-center rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-medium text-emerald-400 border border-emerald-500/25 shrink-0">
                    Frontend
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-[var(--text-secondary)] truncate">
                  React.js • JavaScript ES6+ • Tailwind CSS
                </p>
                <p className="mt-1 font-mono text-[11px] text-[var(--text-muted)] truncate">
                  {personalInfo.location}
                </p>
              </div>
            </div>

            {/* Interactive Code Window */}
            <InteractiveCodeWindow />

            {/* Floating Technology Strip */}
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 px-4 py-2.5 shadow-sm"
            >
              <span className="font-mono text-[11px] text-[var(--text-muted)]">Core Stack</span>
              <div className="flex items-center gap-3 text-xs font-medium text-[var(--text-secondary)]">
                <span className="inline-flex items-center gap-1.5">
                  <SiReact className="h-3.5 w-3.5 text-cyan-400" />
                  React
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <SiJavascript className="h-3.5 w-3.5 text-amber-400" />
                  ES6+
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <SiTailwindcss className="h-3.5 w-3.5 text-teal-400" />
                  Tailwind
                </span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
