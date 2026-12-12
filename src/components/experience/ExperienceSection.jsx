import { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Code2, FolderGit2, Layers } from 'lucide-react';
import {
  experienceEmptyStateMessage,
  experienceTracks,
  workExperience,
} from '../../data/experience';
import { cardVariant, fadeInUp, staggerContainer } from '../../utils/motionVariants';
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
    <section id="experience" className="py-20 sm:py-24 border-b border-[var(--border-subtle)]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="03 // Experience"
          title="Engineering Focus & Practical Journey"
          description="Transparent overview of professional work history, practical personal builds, freelance availability, internships, and open-source efforts."
        />

        {/* Work Experience Timeline or Honest Empty Focus Statement */}
        <div className="mb-12">
          <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-4">
            Professional Timeline
          </h3>

          {workExperience.length === 0 ? (
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              className="surface-card rounded-2xl p-6 sm:p-8 relative overflow-hidden"
            >
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-500/12 border border-indigo-500/25 text-indigo-400">
                  <Briefcase className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="space-y-1.5">
                  <div className="inline-flex items-center gap-2 font-mono text-xs text-emerald-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                    <span>Active Skill &amp; Project Building</span>
                  </div>
                  <p className="text-base sm:text-lg font-medium text-[var(--text-primary)] leading-relaxed">
                    {experienceEmptyStateMessage}
                  </p>
                  <p className="text-xs text-[var(--text-muted)]">
                    Add verified roles, internships, or employment entries in{' '}
                    <code className="font-mono text-indigo-400">src/data/experience.js</code>.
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
              className="relative pl-6 border-l border-[var(--border-subtle)] space-y-6"
            >
              {workExperience.map((item) => (
                <motion.article
                  key={item.id}
                  variants={cardVariant}
                  className="relative surface-card rounded-2xl p-6"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[31px] top-7 h-3 w-3 rounded-full bg-indigo-500 ring-4 ring-[var(--bg-canvas)]"
                  />
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h4 className="font-display text-lg font-bold text-[var(--text-primary)]">
                        {item.position}
                      </h4>
                      <p className="text-sm font-medium text-indigo-400">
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

        {/* Separate Area: Freelance, Internships, Personal Projects, Open-Source */}
        <div className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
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
                        ? 'bg-indigo-600 text-white'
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
                      <h4 className="font-display text-base font-bold text-[var(--text-primary)]">
                        {entry.title}
                      </h4>
                      <p className="font-mono text-xs text-[var(--text-muted)] mt-0.5">
                        {entry.subtitle}
                      </p>
                    </div>
                    {entry.status && (
                      <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-indigo-500/12 text-indigo-400 border border-indigo-500/25 shrink-0">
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
