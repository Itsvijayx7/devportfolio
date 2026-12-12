import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Clock, ExternalLink, Eye } from 'lucide-react';
import { FaGithub } from 'react-icons/fa6';
import { projectCategories, projectsData } from '../../data/projects';
import { smoothEase } from '../../utils/motionVariants';
import SectionHeader from '../common/SectionHeader';
import Tilt3DCard from '../common/Tilt3DCard';
import ProjectModal from './ProjectModal';

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState('All Projects');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All Projects') return projectsData;
    return projectsData.filter((project) =>
      project.filterCategories?.includes(activeCategory)
    );
  }, [activeCategory]);

  return (
    <section id="projects" className="py-20 sm:py-28 border-b border-[var(--border-subtle)]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <SectionHeader
            eyebrow="04 — Projects Showcase"
            title="Selected Builds & Engineering Work"
            description="Sample portfolio builds managed from src/data/projects.js. Unfinished builds display an honest In Progress status until deployed and tested."
            className="mb-0"
          />

          {/* Category Filters */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1.5 self-start lg:self-auto"
          >
            {projectCategories.map((category) => {
              const selected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveCategory(category)}
                  className={`relative px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer focus-ring ${
                    selected
                      ? 'text-[#090909] font-semibold'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: 'spring', stiffness: 340, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-[var(--accent-primary)] -z-0"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid with 3D Hover Tilt */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => {
              const isCompleted = project.status === 'Completed';
              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 16, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3, ease: smoothEase }}
                  className="flex"
                >
                  <Tilt3DCard maxTilt={6} scaleOnHover={1.015} className="w-full rounded-2xl flex">
                    <article className="group surface-card rounded-2xl overflow-hidden flex flex-col justify-between w-full">
                      <div>
                        {/* Large Thumbnail with Image Zoom */}
                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#090909] border-b border-[var(--border-subtle)]">
                          <img
                            src={project.thumbnail}
                            alt={project.thumbnailAlt}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                          />
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent"
                          />
                          <div className="absolute top-3 left-3 flex items-center gap-2">
                            <span
                              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-medium backdrop-blur-md border ${
                                isCompleted
                                  ? 'bg-[#090909]/80 text-[#DFCFAF] border-[#C5A46D]/45'
                                  : 'bg-[#090909]/80 text-[#C5A46D] border-[#C5A46D]/35'
                              }`}
                            >
                              {isCompleted ? (
                                <CheckCircle2 className="h-3 w-3" />
                              ) : (
                                <Clock className="h-3 w-3" />
                              )}
                              <span>{project.status}</span>
                            </span>
                          </div>
                        </div>

                        {/* Content */}
                        <div className="p-5 sm:p-6 space-y-3">
                          <div>
                            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--accent-primary)]">
                              {project.category}
                            </span>
                            <h3 className="mt-1 font-display text-2xl font-semibold text-[var(--text-primary)]">
                              {project.title}
                            </h3>
                          </div>

                          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                            {project.shortDescription}
                          </p>

                          {/* Technology Labels */}
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {project.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="font-mono text-[11px] px-2.5 py-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] text-[var(--text-secondary)]"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Card Footer Buttons */}
                      <div className="px-5 sm:px-6 pb-5 pt-3.5 border-t border-[var(--border-subtle)] flex flex-wrap items-center gap-2">
                        {project.liveUrl ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-primary)] px-3 py-1.5 text-xs font-semibold text-[#090909] hover:bg-[var(--accent-primary-hover)] transition-colors focus-ring"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                            <span>Live Demo</span>
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            title="Live demo is in progress — click to view planned scope"
                            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer focus-ring"
                          >
                            <Clock className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                            <span>Live Demo</span>
                          </button>
                        )}

                        {project.githubUrl ? (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors focus-ring"
                          >
                            <FaGithub className="h-3.5 w-3.5" />
                            <span>GitHub</span>
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            title="Repository pending publication — click for architecture details"
                            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer focus-ring"
                          >
                            <FaGithub className="h-3.5 w-3.5" />
                            <span>GitHub</span>
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="ml-auto inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--accent-primary)]/12 px-3 py-1.5 text-xs font-semibold text-[var(--accent-primary)] hover:bg-[var(--accent-primary)]/20 transition-colors cursor-pointer focus-ring"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          <span>Details</span>
                        </button>
                      </div>
                    </article>
                  </Tilt3DCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Interactive Project Details Modal */}
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
