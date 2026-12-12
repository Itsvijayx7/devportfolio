import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PROFICIENCY_LEVELS, skillCategories, skillsData } from '../../data/skills';
import { smoothEase } from '../../utils/motionVariants';
import SectionHeader from '../common/SectionHeader';
import SkillIcon from '../common/SkillIcon';

const BADGE_CLASSES = {
  Beginner: 'bg-sky-500/12 text-sky-700 dark:text-sky-400 border-sky-500/30',
  Intermediate: 'bg-indigo-500/12 text-indigo-600 dark:text-indigo-400 border-indigo-500/30',
  Advanced: 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-400 border-emerald-500/30',
};

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredSkills = useMemo(() => {
    if (activeCategory === 'all') return skillsData;
    return skillsData.filter((skill) => skill.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="skills" className="py-20 sm:py-24 border-b border-[var(--border-subtle)]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <SectionHeader
            eyebrow="02 // Technical Skills"
            title="Tools, Languages & Engineering Foundations"
            description="Organized across frontend craft, core programming, developer tooling, and architectural concepts. Proficiency levels are editable in src/data/skills.js."
            className="mb-0"
          />

          {/* Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Skill categories"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1.5 self-start lg:self-auto"
          >
            {skillCategories.map((category) => {
              const selected = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveCategory(category.id)}
                  className={`relative px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer focus-ring ${
                    selected
                      ? 'text-white'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="skill-tab-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-indigo-600 -z-0"
                    />
                  )}
                  <span className="relative z-10">{category.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Skills Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => {
              const level = PROFICIENCY_LEVELS[skill.proficiency] || PROFICIENCY_LEVELS.Intermediate;
              const badgeStyle = BADGE_CLASSES[skill.proficiency] || BADGE_CLASSES.Intermediate;

              return (
                <motion.article
                  key={skill.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25, ease: smoothEase }}
                  whileHover={{ y: -3 }}
                  className="surface-card rounded-2xl p-5 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)]">
                          <SkillIcon iconKey={skill.iconKey} className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                            {skill.name}
                          </h3>
                          <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                            {skill.category}
                          </span>
                        </div>
                      </div>

                      <span
                        className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium shrink-0 ${badgeStyle}`}
                      >
                        {level.label}
                      </span>
                    </div>

                    <p className="mt-3 text-sm text-[var(--text-secondary)] leading-relaxed">
                      {skill.summary}
                    </p>
                  </div>

                  {/* 3-Tier Animated Proficiency Indicator (No fabricated percentages) */}
                  <div className="pt-2 border-t border-[var(--border-subtle)]">
                    <div className="flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)] mb-1.5">
                      <span>Proficiency Level</span>
                      <span>{level.label}</span>
                    </div>
                    <div
                      className="grid grid-cols-3 gap-1.5"
                      role="img"
                      aria-label={`${skill.name} proficiency: ${level.label}`}
                    >
                      {[1, 2, 3].map((step) => {
                        const active = step <= level.segments;
                        return (
                          <div
                            key={step}
                            className="h-1.5 rounded-full bg-[var(--bg-surface-elevated)] overflow-hidden"
                          >
                            <motion.div
                              initial={{ scaleX: 0 }}
                              whileInView={{ scaleX: active ? 1 : 0 }}
                              viewport={{ once: true, amount: 0.4 }}
                              transition={{ duration: 0.45, delay: step * 0.08, ease: smoothEase }}
                              style={{ originX: 0 }}
                              className={`h-full w-full rounded-full ${
                                active ? level.colorClass : 'bg-transparent'
                              }`}
                            />
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
