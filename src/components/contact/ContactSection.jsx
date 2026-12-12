import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa6';
import { personalInfo } from '../../data/personalInfo';
import {
  buildMailtoHref,
  getContactConfigStatus,
  submitContactMessage,
  validateContactForm,
} from '../../utils/contactService';
import { fadeInUp } from '../../utils/motionVariants';
import MagneticButton from '../common/MagneticButton';
import SectionHeader from '../common/SectionHeader';

const INITIAL_VALUES = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function ContactSection() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitState, setSubmitState] = useState({
    status: 'idle',
    feedback: '',
  });
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const configStatus = getContactConfigStatus();

  const handleChange = (e) => {
    const { name, value } = e.target;
    const nextValues = { ...values, [name]: value };
    setValues(nextValues);

    if (touched[name]) {
      const nextErrors = validateContactForm(nextValues);
      setErrors((prev) => ({ ...prev, [name]: nextErrors[name] }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const nextErrors = validateContactForm(values);
    setErrors((prev) => ({ ...prev, [name]: nextErrors[name] }));
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard blocked
    }
  };

  const handleCopyPhone = async () => {
    if (!personalInfo.phone) return;
    try {
      await navigator.clipboard.writeText(personalInfo.phone);
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      // Clipboard blocked
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateContactForm(values);
    setTouched({ name: true, email: true, subject: true, message: true });
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmitState({ status: 'submitting', feedback: '' });

    try {
      const result = await submitContactMessage(values);
      if (result.unconfigured) {
        setSubmitState({
          status: 'unconfigured',
          feedback: result.message,
        });
        return;
      }

      setSubmitState({
        status: 'success',
        feedback: result.message,
      });
      setValues(INITIAL_VALUES);
      setTouched({});
      setErrors({});
    } catch (err) {
      setSubmitState({
        status: 'error',
        feedback:
          err.message ||
          'Something went wrong while sending your message. Please try again or email directly.',
      });
    }
  };

  const mailtoHref = buildMailtoHref(personalInfo.email, values);

  return (
    <section id="contact" className="surface-secondary py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="08 — Contact"
          title="Let's Connect & Build Together"
          description="Reach out for frontend developer opportunities, collaborations, or project inquiries."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Information Cards */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-5 space-y-4"
          >
            {/* Email Card */}
            <div className="surface-card rounded-2xl p-5 flex items-start justify-between gap-4">
              <div className="flex items-start gap-3.5 min-w-0">
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-primary)]/12 border border-[var(--border-subtle)] text-[var(--accent-primary)]">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                    Email
                  </span>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="mt-0.5 block text-sm sm:text-base font-semibold text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition-colors break-all focus-ring rounded"
                  >
                    {personalInfo.email}
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                title="Copy email address"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors cursor-pointer focus-ring"
              >
                {copiedEmail ? (
                  <Check className="h-4 w-4 text-[var(--accent-primary)]" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>

            {/* Phone Card */}
            {personalInfo.phone && (
              <div className="surface-card rounded-2xl p-5 flex items-start justify-between gap-4">
                <div className="flex items-start gap-3.5 min-w-0">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-primary)]/12 border border-[var(--border-subtle)] text-[var(--accent-primary)]">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                      Phone
                    </span>
                    <a
                      href={`tel:${personalInfo.phone}`}
                      className="mt-0.5 block text-sm sm:text-base font-semibold text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition-colors focus-ring rounded"
                    >
                      {personalInfo.phone}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyPhone}
                  aria-label="Copy phone number"
                  title="Copy phone number"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors cursor-pointer focus-ring"
                >
                  {copiedPhone ? (
                    <Check className="h-4 w-4 text-[var(--accent-primary)]" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>
            )}

            {/* LinkedIn Card */}
            <a
              href={personalInfo.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="surface-card rounded-2xl p-5 flex items-center justify-between gap-4 hover:-translate-y-0.5 focus-ring"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-primary)]/12 border border-[var(--border-subtle)] text-[var(--accent-primary)]">
                  <FaLinkedin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                    LinkedIn
                  </span>
                  <p className="mt-0.5 text-sm sm:text-base font-semibold text-[var(--text-primary)] truncate">
                    Connect Professionally
                  </p>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 text-[var(--text-muted)] shrink-0" />
            </a>

            {/* GitHub Card */}
            <a
              href={personalInfo.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="surface-card rounded-2xl p-5 flex items-center justify-between gap-4 hover:-translate-y-0.5 focus-ring"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] text-[var(--text-primary)]">
                  <FaGithub className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                    GitHub
                  </span>
                  <p className="mt-0.5 text-sm sm:text-base font-semibold text-[var(--text-primary)] truncate">
                    Explore Repositories &amp; Code
                  </p>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 text-[var(--text-muted)] shrink-0" />
            </a>

            {/* Location Card */}
            {personalInfo.location && (
              <div className="surface-card rounded-2xl p-5 flex items-center gap-3.5">
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-primary)]/12 border border-[var(--border-subtle)] text-[var(--accent-primary)]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                    Location
                  </span>
                  <p className="mt-0.5 text-sm sm:text-base font-semibold text-[var(--text-primary)]">
                    {personalInfo.location}
                  </p>
                </div>
              </div>
            )}
          </motion.div>

          {/* Contact Form */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-7 surface-card rounded-2xl p-6 sm:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
              <h3 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
                Send a Message
              </h3>
              <span className="font-mono text-[11px] px-2.5 py-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] text-[var(--text-muted)]">
                {configStatus.configured
                  ? `Connected via ${configStatus.provider === 'formspree' ? 'Formspree' : 'EmailJS'}`
                  : 'EmailJS / Formspree Ready'}
              </span>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[11px] font-mono uppercase tracking-[0.18em] text-[var(--text-secondary)] mb-1.5"
                  >
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={values.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    placeholder="Your name"
                    className={`w-full rounded-xl border bg-[var(--bg-surface-elevated)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none transition-colors ${
                      errors.name
                        ? 'border-rose-500 focus:border-rose-500'
                        : 'border-[var(--border-subtle)] focus:border-[var(--accent-primary)]'
                    }`}
                  />
                  {errors.name && (
                    <p id="contact-name-error" role="alert" className="mt-1.5 text-xs text-rose-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[11px] font-mono uppercase tracking-[0.18em] text-[var(--text-secondary)] mb-1.5"
                  >
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={values.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    placeholder="you@company.com"
                    className={`w-full rounded-xl border bg-[var(--bg-surface-elevated)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none transition-colors ${
                      errors.email
                        ? 'border-rose-500 focus:border-rose-500'
                        : 'border-[var(--border-subtle)] focus:border-[var(--accent-primary)]'
                    }`}
                  />
                  {errors.email && (
                    <p id="contact-email-error" role="alert" className="mt-1.5 text-xs text-rose-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-[11px] font-mono uppercase tracking-[0.18em] text-[var(--text-secondary)] mb-1.5"
                >
                  Subject *
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={values.subject}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  placeholder="Frontend Developer role / Project collaboration"
                  className={`w-full rounded-xl border bg-[var(--bg-surface-elevated)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none transition-colors ${
                    errors.subject
                      ? 'border-rose-500 focus:border-rose-500'
                      : 'border-[var(--border-subtle)] focus:border-[var(--accent-primary)]'
                  }`}
                />
                {errors.subject && (
                  <p id="contact-subject-error" role="alert" className="mt-1.5 text-xs text-rose-400">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[11px] font-mono uppercase tracking-[0.18em] text-[var(--text-secondary)] mb-1.5"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={values.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  placeholder="Share details about your opportunity or project..."
                  className={`w-full rounded-xl border bg-[var(--bg-surface-elevated)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none transition-colors resize-y ${
                    errors.message
                      ? 'border-rose-500 focus:border-rose-500'
                      : 'border-[var(--border-subtle)] focus:border-[var(--accent-primary)]'
                  }`}
                />
                {errors.message && (
                  <p id="contact-message-error" role="alert" className="mt-1.5 text-xs text-rose-400">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Status Feedback Banners */}
              {submitState.status === 'success' && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-3.5 text-sm text-emerald-700 dark:text-emerald-300"
                >
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <p>{submitState.feedback}</p>
                </div>
              )}

              {submitState.status === 'error' && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-rose-500/35 bg-rose-500/10 p-3.5 text-sm text-rose-700 dark:text-rose-300"
                >
                  <AlertCircle className="h-4 w-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                  <p>{submitState.feedback}</p>
                </div>
              )}

              {submitState.status === 'unconfigured' && (
                <div
                  role="status"
                  className="rounded-xl border border-[var(--border-strong)] bg-[var(--accent-primary)]/10 p-4 space-y-2.5 text-sm"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="h-4 w-4 text-[var(--accent-primary)] shrink-0 mt-0.5" />
                    <p className="text-[var(--text-primary)]">{submitState.feedback}</p>
                  </div>
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-3.5 py-2 text-xs font-semibold text-[#090909] hover:bg-[var(--accent-primary-hover)] transition-colors focus-ring"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>Open Pre-Filled Email Client</span>
                  </a>
                </div>
              )}

              <div className="pt-1 flex flex-wrap items-center justify-between gap-3">
                <MagneticButton>
                  <button
                    type="submit"
                    disabled={submitState.status === 'submitting'}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent-primary)] px-6 py-3 text-sm font-semibold text-[#090909] shadow-md shadow-[#C5A46D]/15 hover:bg-[var(--accent-primary-hover)] disabled:opacity-60 disabled:cursor-not-allowed transition-all cursor-pointer focus-ring"
                  >
                    {submitState.status === 'submitting' ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Sending Message...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </MagneticButton>

                <span className="text-xs text-[var(--text-muted)]">Fields marked * are required</span>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
