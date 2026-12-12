import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft, Compass } from 'lucide-react';
import { personalInfo } from '../data/personalInfo';

export default function NotFoundPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-28 text-center space-y-6">
      <Helmet>
        <title>404 — Page Not Found | {personalInfo.name}</title>
      </Helmet>

      <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--accent-primary)]/12 border border-[var(--border-strong)] text-[var(--accent-primary)]">
        <Compass className="h-7 w-7" aria-hidden="true" />
      </div>

      <div className="space-y-2">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent-primary)]">
          Error 404
        </p>
        <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[var(--text-primary)]">
          Page Not Found
        </h1>
        <p className="text-base text-[var(--text-secondary)] max-w-md mx-auto">
          The page you are looking for does not exist or has been moved. Return to the main
          portfolio to continue exploring.
        </p>
      </div>

      <div className="pt-2">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-5 py-3 text-sm font-semibold text-[#090909] hover:bg-[var(--accent-primary-hover)] transition-colors focus-ring"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Return Home</span>
        </Link>
      </div>
    </main>
  );
}
