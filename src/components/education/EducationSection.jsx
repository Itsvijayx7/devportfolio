import { motion } from 'framer-motion';
import { Award, BookOpen, ExternalLink, GraduationCap } from 'lucide-react';
import { certificationsData, educationData } from '../../data/education';
import { cardVariant, fadeInUp, smoothEase, staggerContainer } from '../../utils/motionVariants';
import SectionHeader from '../common/SectionHeader';

export default function EducationSection() {
  return (
    <section
      id="education"
      className="surface-secondary py-20 sm:py-28 border-b border-[var(--border-subtle)]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="05 — Education"
          title="Academic Background & Credentials"
          description="Editable academic timeline and verified certification records maintained cleanly in src/data/education.js."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Education Timeline */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-7 space-y-5"
          >
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-primary)]">
              Academic Timeline
            </h3>

            <div className="relative pl-6 sm:pl-8 space-y-6">
              <motion.div
                aria-hidden="true"
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.85, ease: smoothEase }}
                style={{ originY: 0 }}
                className="absolute left-0 top-1 bottom-1 w-[1px] bg-gradient-to-b from-[var(--accent-primary)] via-[var(--border-strong)] to-transparent"
              />

              {educationData.map((edu) => (
                <motion.article
                  key={edu.id}
                  variants={cardVariant}
                  className="relative surface-card rounded-2xl p-6 sm:p-7 space-y-4"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[29px] sm:-left-[37px] top-8 h-2.5 w-2.5 rounded-full bg-[var(--accent-primary)] ring-4 ring-[var(--bg-secondary)]"
                  />

                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="flex items-start gap-3.5">
                      <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-primary)]/12 border border-[var(--border-subtle)] text-[var(--accent-primary)]">
                        <GraduationCap className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h4 className="font-display text-lg sm:text-xl font-semibold text-[var(--text-primary)]">
                          {edu.degree}
                        </h4>
                        <p className="text-sm font-medium text-[var(--text-secondary)]">
                          {edu.institution}
                        </p>
                      </div>
                    </div>

                    {edu.isTemplate && (
                      <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full border border-[var(--border-strong)] bg-[var(--accent-primary)]/10 text-[var(--accent-primary)]">
                        Editable Template
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-[var(--border-subtle)] text-xs">
                    <div>
                      <span className="block font-mono uppercase text-[var(--text-muted)]">
                        Branch
                      </span>
                      <span className="mt-0.5 block font-medium text-[var(--text-primary)]">
                        {edu.branch}
                      </span>
                    </div>
                    <div>
                      <span className="block font-mono uppercase text-[var(--text-muted)]">
                        Graduation Year
                      </span>
                      <span className="mt-0.5 block font-medium text-[var(--text-primary)]">
                        {edu.graduationYear}
                      </span>
                    </div>
                    <div>
                      <span className="block font-mono uppercase text-[var(--text-muted)]">
                        Academic Status
                      </span>
                      <span className="mt-0.5 block font-medium text-[var(--text-primary)]">
                        {edu.academicStatus}
                      </span>
                    </div>
                  </div>

                  {edu.relevantCoursework?.length ? (
                    <div className="pt-2">
                      <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)] mb-2">
                        <BookOpen
                          className="h-3.5 w-3.5 text-[var(--accent-primary)]"
                          aria-hidden="true"
                        />
                        <span>Relevant Coursework</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {edu.relevantCoursework.map((course) => (
                          <span
                            key={course}
                            className="font-mono text-xs px-2.5 py-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] text-[var(--text-secondary)]"
                          >
                            {course}
                          </span>
                        ))}
                      </div>
                    </div>
                  ) : null}
                </motion.article>
              ))}
            </div>
          </motion.div>

          {/* Certifications Column */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-5 space-y-5"
          >
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-primary)]">
              Verified Certifications
            </h3>

            {certificationsData.length === 0 ? (
              <div className="surface-card rounded-2xl p-6 space-y-3">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-primary)]/12 border border-[var(--border-subtle)] text-[var(--accent-primary)]">
                  <Award className="h-5 w-5" aria-hidden="true" />
                </div>
                <h4 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                  Certifications Ready to Add
                </h4>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  Only real, earned certifications should be listed here. Update{' '}
                  <code className="font-mono text-xs text-[var(--accent-primary)]">
                    certificationsData
                  </code>{' '}
                  in{' '}
                  <code className="font-mono text-xs text-[var(--accent-primary)]">
                    src/data/education.js
                  </code>{' '}
                  when adding verified credentials.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {certificationsData.map((cert) => (
                  <article key={cert.id} className="surface-card rounded-2xl p-5 space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="font-display text-base font-semibold text-[var(--text-primary)]">
                          {cert.title}
                        </h4>
                        <p className="text-sm text-[var(--text-secondary)]">
                          {cert.issuer} • {cert.issuedDate}
                        </p>
                      </div>
                      {cert.credentialUrl && (
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Verify ${cert.title} credential`}
                          className="inline-flex items-center gap-1 font-mono text-xs text-[var(--accent-primary)] hover:underline focus-ring rounded"
                        >
                          <span>Verify</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
