import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Clock, ExternalLink, Info, Layers, X } from 'lucide-react';
import { FaGithub } from 'react-icons/fa6';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.24 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-2xl overflow-hidden my-auto"
          >
            {/* Preview Banner */}
            <div className="relative aspect-[16/9] w-full bg-[#090909] overflow-hidden border-b border-[var(--border-subtle)]">
              <img
                src={project.thumbnail}
                alt={project.thumbnailAlt}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="absolute top-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/70 text-[#F5F0E8] border border-[var(--border-strong)] hover:bg-black/90 transition-colors cursor-pointer focus-ring"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="absolute bottom-3 left-3 flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-xs font-medium backdrop-blur-md border bg-[#090909]/80 text-[#C5A46D] border-[#C5A46D]/40">
                  {project.status === 'Completed' ? (
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  ) : (
                    <Clock className="h-3.5 w-3.5" />
                  )}
                  <span>{project.status}</span>
                </span>
                <span className="rounded-full bg-black/65 backdrop-blur-md border border-white/15 px-3 py-1 font-mono text-xs text-[#F5F0E8]">
                  {project.category}
                </span>
              </div>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-7 space-y-5 max-h-[60vh] overflow-y-auto">
              <div>
                <h3
                  id="project-modal-title"
                  className="font-display text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]"
                >
                  {project.title}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                  {project.fullDescription}
                </p>
              </div>

              {project.status !== 'Completed' && (
                <div className="flex items-start gap-3 rounded-xl border border-[var(--border-strong)] bg-[var(--accent-primary)]/10 p-3.5 text-xs sm:text-sm">
                  <Info
                    className="h-4 w-4 text-[var(--accent-primary)] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <p className="text-[var(--text-primary)]">
                    This sample project entry is currently marked <strong>In Progress</strong>. Once
                    implemented, tested, and deployed, update{' '}
                    <code className="font-mono text-[var(--accent-primary)]">status</code>,{' '}
                    <code className="font-mono text-[var(--accent-primary)]">liveUrl</code>, and{' '}
                    <code className="font-mono text-[var(--accent-primary)]">githubUrl</code> in{' '}
                    <code className="font-mono text-[var(--accent-primary)]">
                      src/data/projects.js
                    </code>
                    .
                  </p>
                </div>
              )}

              {/* Tech Stack */}
              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)] mb-2">
                  Technology Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-xs px-2.5 py-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] text-[var(--text-primary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Scope / Features */}
              {project.plannedFeatures?.length ? (
                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)] mb-2">
                    {project.status === 'Completed' ? 'Key Features' : 'Planned Scope & Features'}
                  </h4>
                  <ul className="space-y-1.5 text-sm text-[var(--text-secondary)]">
                    {project.plannedFeatures.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)] shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {project.architectureNotes && (
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] p-4">
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent-primary)] mb-1">
                    <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Component Architecture</span>
                  </div>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {project.architectureNotes}
                  </p>
                </div>
              )}

              {/* Footer Actions */}
              <div className="pt-3 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent-primary)] px-4 py-2 text-xs font-semibold text-[#090909] hover:bg-[var(--accent-primary-hover)] transition-colors focus-ring"
                    >
                      <span>Open Live Demo</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-3.5 py-2 text-xs font-medium text-[var(--text-muted)]">
                      <Clock className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                      <span>Live Demo Pending Deployment</span>
                    </span>
                  )}

                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-surface-elevated)] transition-colors focus-ring"
                    >
                      <FaGithub className="h-3.5 w-3.5" />
                      <span>View Repository</span>
                    </a>
                  ) : null}
                </div>

                <Link
                  to={`/projects/${project.slug}`}
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[var(--accent-primary)] hover:underline focus-ring rounded"
                >
                  <span>Full Project Page</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
