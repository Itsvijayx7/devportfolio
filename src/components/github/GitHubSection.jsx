import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  AlertCircle,
  BookMarked,
  ExternalLink,
  GitFork,
  Loader2,
  RotateCcw,
  Search,
  Star,
} from 'lucide-react';
import { FaGithub } from 'react-icons/fa6';
import { personalInfo } from '../../data/personalInfo';
import { useGitHubData } from '../../hooks/useGitHubData';
import { fadeInUp } from '../../utils/motionVariants';
import SectionHeader from '../common/SectionHeader';

function formatRelativeDate(isoDate) {
  if (!isoDate) return '';
  try {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(new Date(isoDate));
  } catch {
    return '';
  }
}

export default function GitHubSection() {
  const { username, status, error, data, lookupUser, resetToConfigured } = useGitHubData(
    personalInfo.githubUsername
  );
  const [inputHandle, setInputHandle] = useState(personalInfo.githubUsername || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    lookupUser(inputHandle);
  };

  const handleReset = () => {
    setInputHandle(personalInfo.githubUsername || '');
    resetToConfigured();
  };

  return (
    <section id="github" className="py-20 sm:py-28 border-b border-[var(--border-subtle)]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <SectionHeader
            eyebrow="07 — GitHub Activity"
            title="Open-Source Footprint & Repositories"
            description="Powered directly by GitHub's public REST API with real loading, error, and fallback states—no fabricated statistics."
            className="mb-0"
          />

          <a
            href={data?.profile?.html_url || personalInfo.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start lg:self-auto rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] transition-colors focus-ring"
          >
            <FaGithub className="h-4 w-4" />
            <span>{username ? `@${username} on GitHub` : 'View GitHub Profile'}</span>
            <ExternalLink className="h-3.5 w-3.5 text-[var(--text-muted)]" />
          </a>
        </div>

        {/* Live GitHub Profile Lookup Bar */}
        <form
          onSubmit={handleSubmit}
          className="surface-card rounded-2xl p-4 sm:p-5 mb-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
        >
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--text-muted)]"
              aria-hidden="true"
            />
            <input
              type="text"
              value={inputHandle}
              onChange={(e) => setInputHandle(e.target.value)}
              aria-label="GitHub username"
              placeholder="Enter a GitHub username to fetch live public stats (e.g., Itsvijayx7)..."
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] pl-10 pr-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2">
            <button
              type="submit"
              disabled={!inputHandle.trim() || status === 'loading'}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent-primary)] px-4 py-2.5 text-sm font-semibold text-[#090909] hover:bg-[var(--accent-primary-hover)] disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer focus-ring"
            >
              {status === 'loading' ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Loading...</span>
                </>
              ) : (
                <span>Fetch Profile</span>
              )}
            </button>

            {username && (
              <button
                type="button"
                onClick={handleReset}
                aria-label="Reset GitHub preview"
                title="Reset"
                className="inline-flex items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2.5 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer focus-ring"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
            )}
          </div>
        </form>

        {/* State 1: Unconfigured Default */}
        {status === 'unconfigured' && (
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="surface-card rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6"
          >
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 font-mono text-xs text-[var(--accent-primary)]">
                <FaGithub className="h-4 w-4" />
                <span>GitHub Username Not Configured</span>
              </div>
              <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                Connect Your Live GitHub Public Stats
              </h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                Set <code className="font-mono text-[var(--accent-primary)]">githubUsername</code>{' '}
                in <code className="font-mono text-[var(--accent-primary)]">src/data/personalInfo.js</code>{' '}
                or enter any GitHub username above to test the live API integration.
              </p>
            </div>

            <a
              href={personalInfo.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface-elevated)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)] transition-colors shrink-0 focus-ring"
            >
              <FaGithub className="h-4 w-4" />
              <span>Open GitHub Profile</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </motion.div>
        )}

        {/* State 2: Loading */}
        {status === 'loading' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4" aria-busy="true">
            {[1, 2, 3].map((item) => (
              <div key={item} className="surface-card rounded-2xl p-6 space-y-3 animate-pulse">
                <div className="h-4 w-1/3 rounded bg-[var(--bg-surface-elevated)]" />
                <div className="h-8 w-1/2 rounded bg-[var(--bg-surface-elevated)]" />
                <div className="h-3 w-full rounded bg-[var(--bg-surface-elevated)]" />
              </div>
            ))}
          </div>
        )}

        {/* State 3: Error / Rate-limit Graceful Fallback */}
        {status === 'error' && (
          <div
            role="alert"
            className="surface-card rounded-2xl p-6 border-rose-500/35 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-rose-400 shrink-0 mt-0.5" />
              <div>
                <h3 className="font-display text-base font-semibold text-[var(--text-primary)]">
                  Unable to Load GitHub Data
                </h3>
                <p className="text-sm text-[var(--text-secondary)] mt-0.5">{error}</p>
              </div>
            </div>

            <a
              href={personalInfo.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface-elevated)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] shrink-0 focus-ring"
            >
              <span>Visit GitHub Directly</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        )}

        {/* State 4: Live Data Loaded */}
        {status === 'success' && data && (
          <div className="space-y-6">
            {/* Repository Statistics Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="surface-card rounded-2xl p-5">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  Public Repos
                </span>
                <p className="mt-1.5 font-display text-3xl font-semibold text-[var(--text-primary)]">
                  {data.totalRepos}
                </p>
              </div>
              <div className="surface-card rounded-2xl p-5">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  Total Stars
                </span>
                <p className="mt-1.5 font-display text-3xl font-semibold text-[var(--accent-primary)]">
                  {data.totalStars}
                </p>
              </div>
              <div className="surface-card rounded-2xl p-5">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  Total Forks
                </span>
                <p className="mt-1.5 font-display text-3xl font-semibold text-[var(--text-primary)]">
                  {data.totalForks}
                </p>
              </div>
              <div className="surface-card rounded-2xl p-5">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  Followers
                </span>
                <p className="mt-1.5 font-display text-3xl font-semibold text-[var(--text-primary)]">
                  {data.profile.followers ?? 0}
                </p>
              </div>
            </div>

            {/* Language Distribution & Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-6 surface-card rounded-2xl p-6 space-y-4">
                <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                  Language Distribution
                </h3>
                {data.languages.length === 0 ? (
                  <p className="text-sm text-[var(--text-secondary)]">
                    No primary repository languages reported yet.
                  </p>
                ) : (
                  <>
                    <div className="flex h-3 w-full overflow-hidden rounded-full bg-[var(--bg-surface-elevated)]">
                      {data.languages.map((lang) => (
                        <div
                          key={lang.language}
                          style={{
                            width: `${lang.share}%`,
                            backgroundColor: lang.color,
                          }}
                          title={`${lang.language}: ${lang.share}%`}
                        />
                      ))}
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-1">
                      {data.languages.map((lang) => (
                        <div key={lang.language} className="flex items-center gap-2 text-xs">
                          <span
                            className="h-2.5 w-2.5 rounded-full shrink-0"
                            style={{ backgroundColor: lang.color }}
                            aria-hidden="true"
                          />
                          <span className="font-medium text-[var(--text-primary)] truncate">
                            {lang.language}
                          </span>
                          <span className="font-mono text-[var(--text-muted)] ml-auto">
                            {lang.share}%
                          </span>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>

              <div className="lg:col-span-6 surface-card rounded-2xl p-6 space-y-4">
                <div className="flex items-center gap-2">
                  <Activity
                    className="h-4 w-4 text-[var(--accent-primary)]"
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                    Recent Public Contribution Activity
                  </h3>
                </div>
                {data.recentEvents.length === 0 ? (
                  <p className="text-sm text-[var(--text-secondary)]">
                    No recent public activity events returned by the API.
                  </p>
                ) : (
                  <ul className="space-y-2.5">
                    {data.recentEvents.map((event) => (
                      <li
                        key={event.id}
                        className="flex items-center justify-between gap-3 text-xs border-b border-[var(--border-subtle)] pb-2 last:border-b-0 last:pb-0"
                      >
                        <div className="min-w-0">
                          <span className="font-mono text-[var(--accent-primary)] mr-2">
                            {event.type}
                          </span>
                          <span className="text-[var(--text-primary)] truncate">
                            {event.repoName}
                          </span>
                        </div>
                        <span className="font-mono text-[var(--text-muted)] shrink-0">
                          {formatRelativeDate(event.createdAt)}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            {/* Public Repositories Grid */}
            {data.repos.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {data.repos.map((repo) => (
                  <a
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="surface-card rounded-2xl p-5 flex flex-col justify-between gap-4 hover:-translate-y-0.5 focus-ring"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <BookMarked className="h-4 w-4 text-[var(--accent-primary)] shrink-0" />
                          <h4 className="font-display text-base font-semibold text-[var(--text-primary)] truncate">
                            {repo.name}
                          </h4>
                        </div>
                        <ExternalLink className="h-3.5 w-3.5 text-[var(--text-muted)] shrink-0" />
                      </div>
                      <p className="mt-2 text-xs text-[var(--text-secondary)] line-clamp-2 leading-relaxed">
                        {repo.description || 'No repository description provided.'}
                      </p>
                    </div>

                    <div className="flex items-center justify-between text-xs font-mono text-[var(--text-muted)] pt-2 border-t border-[var(--border-subtle)]">
                      <span>{repo.language || 'Code'}</span>
                      <div className="flex items-center gap-3">
                        <span className="inline-flex items-center gap-1">
                          <Star className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                          {repo.stargazers_count}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <GitFork className="h-3.5 w-3.5" />
                          {repo.forks_count}
                        </span>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
