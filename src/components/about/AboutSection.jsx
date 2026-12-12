import { motion } from 'framer-motion';
import { BookOpen, Code2, Compass, Cpu, Lightbulb, Sparkles, Target } from 'lucide-react';
import { personalInfo } from '../../data/personalInfo';
import { cardVariant, fadeInUp, staggerContainer } from '../../utils/motionVariants';
import SectionHeader from '../common/SectionHeader';

const HIGHLIGHT_ICONS = {
  Code2,
  BookOpen,
  Cpu,
  Sparkles,
};

export default function AboutSection() {
  const { about } = personalInfo;

  return (
    <section id="about" className="py-20 sm:py-24 border-b border-[var(--border-subtle)]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="01 // About Me"
          title="Engineering Interfaces With Clarity & Intent"
          description={about.subtitle}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Profile Card + Career Objective */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-5 space-y-5"
          >
            <div className="surface-card rounded-2xl p-5 sm:p-6">
              <div className="relative aspect-square w-full max-w-[320px] mx-auto rounded-xl overflow-hidden border border-[var(--border-subtle)] bg-[#0B0D12]">
                <img
                  src={personalInfo.profileImage}
                  alt={personalInfo.profileImageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="mt-5 pt-5 border-t border-[var(--border-subtle)] space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display font-bold text-lg text-[var(--text-primary)]">
                    {personalInfo.name}
                  </span>
                  <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 border border-indigo-500/25">
                    {personalInfo.location}
                  </span>
                </div>
                <p className="text-sm text-[var(--text-secondary)]">{personalInfo.role}</p>
              </div>
            </div>

            <div className="surface-card rounded-2xl p-5 sm:p-6">
              <div className="flex items-center gap-2.5 text-indigo-400 mb-2.5">
                <Target className="h-4 w-4 shrink-0" aria-hidden="true" />
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider">
                  Career Objective
                </h3>
              </div>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {about.careerObjective}
              </p>
            </div>
          </motion.div>

          {/* Right: Structured Bio & 4 Highlight Cards */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="surface-card rounded-2xl p-6 sm:p-8 space-y-5"
            >
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-[var(--text-primary)]">Who I Am</h3>
                <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                  {about.introduction}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[var(--border-subtle)]">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-indigo-400">
                    <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Professional Goals</span>
                  </div>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {about.goals}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-400">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Development Interests</span>
                  </div>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {about.interests}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-400">
                    <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Problem-Solving Approach</span>
                  </div>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {about.problemSolving}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-violet-400">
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
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 mb-3.5">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[var(--text-secondary)] leading-relaxed">
                      {item.description}
                    </p>
                  </motion.article>
                );
              })}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
