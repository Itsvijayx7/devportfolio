import { motion } from 'framer-motion';
import { Award, BookOpen, ExternalLink, GraduationCap } from 'lucide-react';
import { certificationsData, educationData } from '../../data/education';
import { cardVariant, fadeInUp, staggerContainer } from '../../utils/motionVariants';
import SectionHeader from '../common/SectionHeader';

export default function EducationSection() {
  return (
    <section id="education" className="py-20 sm:py-24 border-b border-[var(--border-subtle)]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="05 // Education"
          title="Academic Background & Certifications"
          description="Editable academic timeline and verified certification records stored cleanly in src/data/education.js."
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
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Education Timeline
            </h3>

            <div className="relative pl-6 border-l border-[var(--border-subtle)] space-y-6">
              {educationData.map((edu) => (
                <motion.article
                  key={edu.id}
                  variants={cardVariant}
                  className="relative surface-card rounded-2xl p-6 space-y-4"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[31px] top-7 h-3 w-3 rounded-full bg-indigo-500 ring-4 ring-[var(--bg-canvas)]"
                  />

                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="flex items-start gap-3">
                      <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500/12 border border-indigo-500/25 text-indigo-400">
                        <GraduationCap className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h4 className="font-display text-base sm:text-lg font-bold text-[var(--text-primary)]">
                          {edu.degree}
                        </h4>
                        <p className="text-sm font-medium text-[var(--text-secondary)]">
                          {edu.institution}
                        </p>
                      </div>
                    </div>

                    {edu.isTemplate && (
                      <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full border border-amber-500/35 bg-amber-500/10 text-amber-700 dark:text-amber-400">
                        Editable Template
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-[var(--border-subtle)] text-xs">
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
                      <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-2">
                        <BookOpen className="h-3.5 w-3.5 text-indigo-400" aria-hidden="true" />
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
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Verified Certifications
            </h3>

            {certificationsData.length === 0 ? (
              <div className="surface-card rounded-2xl p-6 space-y-3">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/12 border border-cyan-500/25 text-cyan-400">
                  <Award className="h-5 w-5" aria-hidden="true" />
                </div>
                <h4 className="font-display text-base font-bold text-[var(--text-primary)]">
                  Certifications Ready to Add
                </h4>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  Only real, earned certifications should be listed here. Update{' '}
                  <code className="font-mono text-xs text-indigo-400">certificationsData</code> in{' '}
                  <code className="font-mono text-xs text-indigo-400">src/data/education.js</code>{' '}
                  when adding verified credentials.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {certificationsData.map((cert) => (
                  <article key={cert.id} className="surface-card rounded-2xl p-5 space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="font-display text-base font-bold text-[var(--text-primary)]">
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
                          className="inline-flex items-center gap-1 font-mono text-xs text-indigo-400 hover:text-indigo-300 focus-ring rounded"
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
