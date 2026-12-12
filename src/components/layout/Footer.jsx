import { ArrowUp, Mail, Phone, Terminal } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa6';
import { useLocation, useNavigate } from 'react-router-dom';
import { personalInfo } from '../../data/personalInfo';
import { NAV_ITEMS } from './Navbar';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const location = useLocation();
  const navigate = useNavigate();

  const handleQuickNav = (sectionId) => {
    if (location.pathname !== '/') {
      navigate(`/#${sectionId}`);
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/60">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Developer Summary */}
          <div className="md:col-span-5 space-y-3">
            <div className="inline-flex items-center gap-2.5 font-display text-lg font-bold text-[var(--text-primary)]">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600/15 border border-indigo-500/30 text-indigo-400">
                <Terminal className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>{personalInfo.brandName}</span>
            </div>
            <p className="text-sm font-medium text-[var(--text-primary)]">
              {personalInfo.name} — {personalInfo.role}
            </p>
            <p className="font-mono text-xs text-[var(--text-muted)]">
              {personalInfo.location} • {personalInfo.email}
            </p>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-md">
              {personalInfo.description}
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-4">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-3.5">
              Quick Navigation
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`/#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleQuickNav(item.id);
                    }}
                    className="text-sm text-[var(--text-secondary)] hover:text-indigo-400 transition-colors focus-ring rounded"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & Back to Top */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Connect
            </h3>
            <div className="flex items-center gap-2.5">
              <a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                title="GitHub"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors focus-ring"
              >
                <FaGithub className="h-4 w-4" />
              </a>
              <a
                href={personalInfo.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                title="LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors focus-ring"
              >
                <FaLinkedin className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                aria-label="Send email"
                title={`Email ${personalInfo.email}`}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors focus-ring"
              >
                <Mail className="h-4 w-4" />
              </a>
              {personalInfo.phone && (
                <a
                  href={`tel:${personalInfo.phone}`}
                  aria-label="Call phone number"
                  title={`Call ${personalInfo.phone}`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors focus-ring"
                >
                  <Phone className="h-4 w-4" />
                </a>
              )}
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer focus-ring"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              <span>Back to Top</span>
            </button>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[var(--text-muted)]">
          <p>
            © {currentYear} {personalInfo.name} ({personalInfo.brandName}). All rights reserved.
          </p>
          <p className="font-mono">Built with React.js, Tailwind CSS &amp; Framer Motion</p>
        </div>
      </div>
    </footer>
  );
}
