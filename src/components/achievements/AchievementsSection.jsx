import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Trophy } from 'lucide-react';
import { achievementCategories, achievementsData } from '../../data/achievements';
import { cardVariant, staggerContainer } from '../../utils/motionVariants';
import SectionHeader from '../common/SectionHeader';

/**
 * Optional Achievements Section
 * Automatically hides when no verified achievements are present in src/data/achievements.js.
 */
export default function AchievementsSection() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const verifiedItems = useMemo(
    () => achievementsData.filter((item) => item && item.verified === true),
    []
  );

  if (verifiedItems.length === 0) {
    return null;
  }

  const visibleItems =
    selectedCategory === 'All'
      ? verifiedItems
      : verifiedItems.filter((item) => item.category === selectedCategory);

  return (
    <section id="achievements" className="py-20 sm:py-28 border-b border-[var(--border-subtle)]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="06 — Achievements"
          title="Verified Milestones & Recognition"
          description="Documented coding milestones, competitions, hackathons, and verified contributions."
        />

        <div className="flex flex-wrap gap-1.5 mb-8">
          {achievementCategories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer focus-ring ${
                  active
                    ? 'bg-[var(--accent-primary)] text-[#090909] border-[var(--accent-primary)] font-semibold'
                    : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:text-[var(--text-primary)]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {visibleItems.map((item) => (
            <motion.article
              key={item.id}
              variants={cardVariant}
              className="surface-card rounded-2xl p-6 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent-primary)]/12 border border-[var(--border-subtle)] text-[var(--accent-primary)]">
                    <Trophy className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] text-[var(--text-secondary)]">
                    {item.category}
                  </span>
                </div>

                <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="font-mono text-xs text-[var(--text-muted)]">
                  {item.organization} • {item.date}
                </p>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {item.description}
                </p>
              </div>

              {item.proofUrl && (
                <a
                  href={item.proofUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--accent-primary)] hover:underline focus-ring rounded"
                >
                  <span>View Credential / Proof</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
