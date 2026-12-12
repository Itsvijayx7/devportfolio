import { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Code2, FolderGit2, Layers } from 'lucide-react';
import {
  experienceEmptyStateMessage,
  experienceTracks,
  workExperience,
} from '../../data/experience';
import { cardVariant, fadeInUp, smoothEase, staggerContainer } from '../../utils/motionVariants';
import SectionHeader from '../common/SectionHeader';

const TRACK_ICONS = {
  personal: Code2,
  freelance: Briefcase,
  internships: Layers,
  opensource: FolderGit2,
};

export default function ExperienceSection() {
  const [activeTrackId, setActiveTrackId] = useState(experienceTracks[0].id);

  const activeTrack =
    experienceTracks.find((track) => track.id === activeTrackId) || experienceTracks[0];

  return (
    <section
      id="experience"
      className="surface-secondary py-20 sm:py-28 border-b border-[var(--border-subtle)]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="03 — Experience"
          title="Engineering Focus & Practical Journey"
          description="Transparent overview of professional work history, practical personal builds, freelance availability, internships, and open-source efforts."
        />

        {/* Animated Vertical Timeline Line + Experience Content */}
        <div className="mb-14">
          <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-primary)] mb-5">
            Professional Timeline
          </h3>

          <div className="relative pl-6 sm:pl-8">
            <motion.div
              aria-hidden="true"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.85, ease: smoothEase }}
              style={{ originY: 0 }}
              className="absolute left-0 top-1 bottom-1 w-[1px] bg-gradient-to-b from-[var(--accent-primary)] via-[var(--border-strong)] to-transparent"
            />

            {workExperience.length === 0 ? (
              <motion.div
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                className="relative surface-card rounded-2xl p-6 sm:p-8"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[29px] sm:-left-[37px] top-8 h-2.5 w-2.5 rounded-full bg-[var(--accent-primary)] ring-4 ring-[var(--bg-secondary)]"
                />
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-primary)]/12 border border-[var(--border-subtle)] text-[var(--accent-primary)]">
                    <Briefcase className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="space-y-1.5">
                    <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[var(--accent-primary)]">
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]"
                        aria-hidden="true"
                      />
                      <span>Active Engineering Focus</span>
                    </div>
                    <p className="font-display text-lg sm:text-xl font-medium text-[var(--text-primary)] leading-relaxed">
                      {experienceEmptyStateMessage}
                    </p>
                    <p className="text-xs text-[var(--text-muted)]">
                      Verified roles, internships, or employment entries can be added in{' '}
                      <code className="font-mono text-[var(--accent-primary)]">
                        src/data/experience.js
                      </code>
                      .
                    </p>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="space-y-6"
              >
                {workExperience.map((item) => (
                  <motion.article
                    key={item.id}
                    variants={cardVariant}
                    className="relative surface-card rounded-2xl p-6"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -left-[29px] sm:-left-[37px] top-7 h-2.5 w-2.5 rounded-full bg-[var(--accent-primary)] ring-4 ring-[var(--bg-secondary)]"
                    />
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h4 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                          {item.position}
                        </h4>
                        <p className="text-sm font-medium text-[var(--accent-primary)]">
                          {item.company} • {item.employmentType}
                        </p>
                      </div>
                      <span className="font-mono text-xs px-2.5 py-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] text-[var(--text-secondary)]">
                        {item.duration}
                      </span>
                    </div>

                    {item.responsibilities?.length ? (
                      <ul className="mt-4 space-y-1.5 text-sm text-[var(--text-secondary)] list-disc list-inside">
                        {item.responsibilities.map((resp, idx) => (
                          <li key={idx}>{resp}</li>
                        ))}
                      </ul>
                    ) : null}

                    {item.technologies?.length ? (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {item.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="font-mono text-xs px-2.5 py-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] text-[var(--text-secondary)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    ) : null}
                  </motion.article>
                ))}
              </motion.div>
            )}
          </div>
        </div>

        {/* Additional Engineering Tracks */}
        <div className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-primary)]">
              Additional Engineering Tracks
            </h3>

            <div
              role="tablist"
              aria-label="Additional experience tracks"
              className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1"
            >
              {experienceTracks.map((track) => {
                const Icon = TRACK_ICONS[track.id] || Code2;
                const selected = track.id === activeTrack.id;
                return (
                  <button
                    key={track.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveTrackId(track.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer focus-ring ${
                      selected
                        ? 'bg-[var(--accent-primary)] text-[#090909] font-semibold'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{track.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {activeTrack.items.length === 0 ? (
            <div className="surface-card rounded-2xl p-6 text-sm text-[var(--text-secondary)]">
              {activeTrack.emptyMessage}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {activeTrack.items.map((entry) => (
                <article key={entry.id} className="surface-card rounded-2xl p-6 space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h4 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                        {entry.title}
                      </h4>
                      <p className="font-mono text-xs text-[var(--text-muted)] mt-0.5">
                        {entry.subtitle}
                      </p>
                    </div>
                    {entry.status && (
                      <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-[var(--accent-primary)]/12 text-[var(--accent-primary)] border border-[var(--border-subtle)] shrink-0">
                        {entry.status}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {entry.description}
                  </p>
                  {entry.technologies?.length ? (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {entry.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono text-[11px] px-2 py-0.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] text-[var(--text-secondary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  ) : null}
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
