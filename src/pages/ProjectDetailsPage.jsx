import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft, CheckCircle2, Clock, ExternalLink, Info, Layers } from 'lucide-react';
import { FaGithub } from 'react-icons/fa6';
import { projectsData } from '../data/projects';
import { personalInfo } from '../data/personalInfo';

export default function ProjectDetailsPage() {
  const { slug } = useParams();
  const project = projectsData.find((p) => p.slug === slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [slug]);

  if (!project) {
    return (
      <main className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-24 text-center space-y-5">
        <Helmet>
          <title>Project Not Found | {personalInfo.name}</title>
        </Helmet>
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-primary)]">
          404 — Project Not Found
        </span>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--text-primary)]">
          This project entry does not exist.
        </h1>
        <p className="text-sm sm:text-base text-[var(--text-secondary)]">
          Check <code className="font-mono text-[var(--accent-primary)]">src/data/projects.js</code>{' '}
          or return to the projects showcase.
        </p>
        <Link
          to="/#projects"
          className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-semibold text-[#090909] hover:bg-[var(--accent-primary-hover)] transition-colors focus-ring"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Projects</span>
        </Link>
      </main>
    );
  }

  const isCompleted = project.status === 'Completed';

  return (
    <main className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-8">
      <Helmet>
        <title>
          {project.title} | {personalInfo.name}
        </title>
        <meta name="description" content={project.shortDescription} />
      </Helmet>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          to="/#projects"
          className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 text-xs sm:text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:border-[var(--border-strong)] transition-colors focus-ring"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Portfolio</span>
        </Link>

        <span className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-xs font-medium border bg-[var(--accent-primary)]/15 text-[var(--accent-primary)] border-[var(--border-strong)]">
          {isCompleted ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Clock className="h-3.5 w-3.5" />}
          <span>{project.status}</span>
        </span>
      </div>

      <header className="space-y-3">
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent-primary)]">
          {project.category}
        </span>
        <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[var(--text-primary)]">
          {project.title}
        </h1>
        <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
          {project.fullDescription}
        </p>
      </header>

      <div className="rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[#090909] shadow-xl">
        <img
          src={project.thumbnail}
          alt={project.thumbnailAlt}
          className="w-full aspect-[16/9] object-cover"
        />
      </div>

      {!isCompleted && (
        <div className="flex items-start gap-3 rounded-2xl border border-[var(--border-strong)] bg-[var(--accent-primary)]/10 p-4 text-sm">
          <Info
            className="h-5 w-5 text-[var(--accent-primary)] shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <p className="text-[var(--text-primary)] leading-relaxed">
            <strong>Status Note:</strong> This is an editable sample project entry currently marked{' '}
            <strong>In Progress</strong>. Once built, tested, and deployed, update{' '}
            <code className="font-mono text-[var(--accent-primary)]">src/data/projects.js</code>{' '}
            with real demo and GitHub links.
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <section className="md:col-span-7 surface-card rounded-2xl p-6 space-y-4">
          <h2 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
            {isCompleted ? 'Implemented Features' : 'Planned Scope & Features'}
          </h2>
          <ul className="space-y-2.5 text-sm text-[var(--text-secondary)]">
            {project.plannedFeatures?.map((feat, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)] shrink-0" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </section>

        <aside className="md:col-span-5 space-y-5">
          <div className="surface-card rounded-2xl p-6 space-y-3">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
              Technology Stack
            </h2>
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

          <div className="surface-card rounded-2xl p-6 space-y-3">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent-primary)]">
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Architecture Notes</span>
            </div>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              {project.architectureNotes}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-4 py-2.5 text-sm font-semibold text-[#090909] hover:bg-[var(--accent-primary-hover)] transition-colors focus-ring"
              >
                <ExternalLink className="h-4 w-4" />
                <span>Open Live Demo</span>
              </a>
            ) : null}

            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-surface-elevated)] transition-colors focus-ring"
              >
                <FaGithub className="h-4 w-4" />
                <span>View on GitHub</span>
              </a>
            ) : null}
          </div>
        </aside>
      </div>
    </main>
  );
}
