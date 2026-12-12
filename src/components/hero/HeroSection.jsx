import { lazy, Suspense, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Mail, Send } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa6';
import { personalInfo } from '../../data/personalInfo';
import { smoothEase } from '../../utils/motionVariants';
import MagneticButton from '../common/MagneticButton';
import ResumeButton from '../common/ResumeButton';
import Tilt3DCard from '../common/Tilt3DCard';

const HeroThreeCanvas = lazy(() => import('./HeroThreeCanvas'));

export default function HeroSection() {
  const heroRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const portraitParallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, 42]
  );

  const scrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      ref={heroRef}
      aria-label="Hero Introduction"
      className="relative overflow-hidden bg-grid-pattern pt-10 pb-20 sm:pt-14 sm:pb-28 lg:pt-18 lg:pb-32 border-b border-[var(--border-subtle)]"
    >
      {/* Fine luxury grain & warm champagne ambient light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-film-grain opacity-[0.035]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-[420px] w-[min(640px,92vw)] rounded-full bg-[#C5A46D]/[0.07] blur-[140px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: smoothEase }}
            className="lg:col-span-7 space-y-6 relative z-10"
          >
            {/* Classical Introduction Pill */}
            <div className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 px-4 py-1.5 shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]" aria-hidden="true" />
              <span className="font-mono text-[11px] font-medium tracking-[0.2em] text-[var(--accent-primary)] uppercase">
                {personalInfo.greeting}
              </span>
              <span className="hidden sm:inline text-xs text-[var(--text-muted)]">•</span>
              <span className="hidden sm:inline text-xs text-[var(--text-secondary)]">
                {personalInfo.availabilityLabel}
              </span>
            </div>

            {/* Name & Headline */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-display text-lg sm:text-xl italic font-medium text-[var(--accent-primary)]">
                  {personalInfo.name}
                </span>
                <span className="h-[1px] w-8 bg-[var(--border-strong)]" aria-hidden="true" />
                <p className="font-mono text-xs sm:text-[13px] tracking-wide text-[var(--text-secondary)]">
                  {personalInfo.role}
                </p>
              </div>

              <h1 className="font-display font-semibold tracking-tight text-[var(--text-primary)] text-[clamp(2.2rem,4.8vw,4.15rem)] leading-[1.07]">
                Building Digital Experiences That{' '}
                <span className="italic font-medium text-[var(--accent-primary)]">
                  Make an Impact.
                </span>
              </h1>
            </div>

            {/* Description */}
            <p className="max-w-xl text-base sm:text-[1.0625rem] text-[var(--text-secondary)] leading-relaxed">
              {personalInfo.description}
            </p>

            {/* Primary Magnetic CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <MagneticButton>
                <button
                  type="button"
                  onClick={() => scrollToSection('projects')}
                  className="group inline-flex items-center gap-2.5 rounded-xl bg-[var(--accent-primary)] px-6 py-3.5 text-sm font-semibold text-[#090909] shadow-lg shadow-[#C5A46D]/15 hover:bg-[var(--accent-primary-hover)] transition-all cursor-pointer focus-ring"
                >
                  <span>View My Projects</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </button>
              </MagneticButton>

              <MagneticButton>
                <button
                  type="button"
                  onClick={() => scrollToSection('contact')}
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-3.5 text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-surface-elevated)] transition-all cursor-pointer focus-ring"
                >
                  <Send className="h-4 w-4 text-[var(--accent-primary)]" />
                  <span>Contact Me</span>
                </button>
              </MagneticButton>

              <ResumeButton />
            </div>

            {/* Social Links Row */}
            <div className="flex flex-wrap items-center gap-3 pt-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                Connect
              </span>
              <span className="h-[1px] w-5 bg-[var(--border-subtle)]" aria-hidden="true" />
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={personalInfo.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit GitHub profile"
                  className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:border-[var(--border-strong)] transition-colors focus-ring"
                >
                  <FaGithub className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>

                <a
                  href={personalInfo.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit LinkedIn profile"
                  className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:border-[var(--border-strong)] transition-colors focus-ring"
                >
                  <FaLinkedin className="h-3.5 w-3.5" />
                  <span>LinkedIn</span>
                </a>

                <a
                  href={`mailto:${personalInfo.email}`}
                  aria-label="Send email"
                  className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:border-[var(--border-strong)] transition-colors focus-ring"
                >
                  <Mail className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                  <span>Email</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Ambient 3D Geometry + Interactive 3D Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.78, delay: 0.14, ease: smoothEase }}
            style={{ y: portraitParallaxY }}
            className="lg:col-span-5 relative flex items-center justify-center"
          >
            {/* Three.js 3D Metallic Geometry & Orbiting Rings Behind Portrait */}
            <div className="pointer-events-none absolute -inset-6 sm:-inset-10 z-0">
              <Suspense fallback={null}>
                <HeroThreeCanvas />
              </Suspense>
            </div>

            {/* Warm radial studio rim light */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 rounded-full bg-[#C5A46D]/12 blur-[70px] z-0"
            />

            {/* Interactive 3D Tilt Portrait Frame */}
            <Tilt3DCard
              maxTilt={8}
              scaleOnHover={1.015}
              className="relative z-10 w-full max-w-[360px] sm:max-w-[390px] rounded-2xl"
            >
              <div className="relative rounded-2xl border border-[var(--border-strong)] bg-[#0C0C0C] p-2.5 shadow-[0_28px_70px_-20px_rgba(0,0,0,0.85)]">
                {/* Architectural Gold Corner Accents */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-1.5 -left-1.5 h-5 w-5 border-t-2 border-l-2 border-[var(--accent-primary)] rounded-tl-md"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-1.5 -right-1.5 h-5 w-5 border-b-2 border-r-2 border-[var(--accent-primary)] rounded-br-md"
                />

                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[#090909]">
                  <img
                    src={personalInfo.profileImage}
                    alt={personalInfo.profileImageAlt}
                    width={768}
                    height={1024}
                    className="h-full w-full object-cover object-center grayscale contrast-[1.06] transition-transform duration-700 hover:scale-[1.03]"
                  />

                  {/* Subtle cinematic vignette */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090909] via-transparent to-black/20 opacity-85"
                  />

                  {/* Editorial Portrait Caption */}
                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex items-end justify-between gap-3">
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#C5A46D]">
                        Frontend Architect
                      </p>
                      <p className="font-display text-lg sm:text-xl font-semibold text-[#F5F0E8] mt-0.5">
                        {personalInfo.name}
                      </p>
                    </div>
                    <span className="font-mono text-[11px] px-2.5 py-1 rounded-full border border-[#C5A46D]/35 bg-[#090909]/75 text-[#F5F0E8] backdrop-blur-md">
                      {personalInfo.location}
                    </span>
                  </div>
                </div>
              </div>
            </Tilt3DCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
