import { motion } from 'framer-motion';
import { BookOpen, Code2, Compass, Cpu, Lightbulb, Sparkles, Target } from 'lucide-react';
import { personalInfo } from '../../data/personalInfo';
import { cardVariant, fadeInUp, staggerContainer } from '../../utils/motionVariants';
import SectionHeader from '../common/SectionHeader';
import Tilt3DCard from '../common/Tilt3DCard';
import InteractiveCodeWindow from '../hero/InteractiveCodeWindow';

const HIGHLIGHT_ICONS = {
  Code2,
  BookOpen,
  Cpu,
  Sparkles,
};

export default function AboutSection() {
  const { about } = personalInfo;

  return (
    <section
      id="about"
      className="surface-secondary py-20 sm:py-28 border-b border-[var(--border-subtle)]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="01 — About Me"
          title="Engineering Interfaces With Classical Restraint & Modern Clarity"
          description={about.subtitle}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Tighter Editorial Portrait Composition + Career Objective */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-5 space-y-6"
          >
            <Tilt3DCard maxTilt={5} scaleOnHover={1.01} className="rounded-2xl">
              <div className="surface-card rounded-2xl p-4 sm:p-5">
                <div className="relative aspect-[3/4] w-full max-w-[340px] mx-auto rounded-xl overflow-hidden border border-[var(--border-subtle)] bg-[#090909]">
                  <img
                    src={personalInfo.aboutProfileImage || personalInfo.profileImage}
                    alt={personalInfo.profileImageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover object-center grayscale contrast-[1.05] transition-transform duration-700 hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent"
                  />
                </div>

                <div className="mt-5 pt-4 border-t border-[var(--border-subtle)] space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display font-semibold text-xl text-[var(--text-primary)]">
                      {personalInfo.name}
                    </span>
                    <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-[var(--accent-primary)]/12 text-[var(--accent-primary)] border border-[var(--border-subtle)]">
                      {personalInfo.location}
                    </span>
                  </div>
                  <p className="text-sm text-[var(--text-secondary)]">{personalInfo.role}</p>
                </div>
              </div>
            </Tilt3DCard>

            <div className="surface-card rounded-2xl p-6">
              <div className="flex items-center gap-2.5 text-[var(--accent-primary)] mb-3">
                <Target className="h-4 w-4 shrink-0" aria-hidden="true" />
                <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em]">
                  Career Objective
                </h3>
              </div>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {about.careerObjective}
              </p>
            </div>
          </motion.div>

          {/* Right: Structured Editorial Bio, Highlight Cards & Developer Spec Window */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="surface-card rounded-2xl p-6 sm:p-8 space-y-6"
            >
              <div className="space-y-2.5">
                <h3 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
                  Who I Am
                </h3>
                <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                  {about.introduction}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-5 border-t border-[var(--border-subtle)]">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.16em] text-[var(--accent-primary)]">
                    <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Professional Goals</span>
                  </div>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {about.goals}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.16em] text-[var(--accent-primary)]">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Development Interests</span>
                  </div>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {about.interests}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.16em] text-[var(--accent-primary)]">
                    <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Problem-Solving Approach</span>
                  </div>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {about.problemSolving}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.16em] text-[var(--accent-primary)]">
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Learning Mindset</span>
                  </div>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {about.learningMindset}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* 4 Highlight Cards */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {about.highlights.map((item) => {
                const Icon = HIGHLIGHT_ICONS[item.icon] || Code2;
                return (
                  <motion.article
                    key={item.id}
                    variants={cardVariant}
                    whileHover={{ y: -3 }}
                    className="surface-card rounded-2xl p-5"
                  >
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-primary)]/12 border border-[var(--border-subtle)] text-[var(--accent-primary)] mb-3.5">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[var(--text-secondary)] leading-relaxed">
                      {item.description}
                    </p>
                  </motion.article>
                );
              })}
            </motion.div>

            {/* Preserved Interactive Developer Spec Window */}
            <InteractiveCodeWindow />
          </div>
        </div>
      </div>
    </section>
  );
}
