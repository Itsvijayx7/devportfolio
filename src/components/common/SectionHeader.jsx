import { motion } from 'framer-motion';
import { fadeInUp } from '../../utils/motionVariants';

export default function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
  className = '',
}) {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <motion.div
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      className={`max-w-2xl mb-12 ${alignment} ${className}`}
    >
      {eyebrow ? (
        <div
          className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] mb-4 ${
            align === 'center' ? 'mx-auto' : ''
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" aria-hidden="true" />
          <span className="font-mono text-xs font-medium tracking-wider uppercase text-[var(--text-secondary)]">
            {eyebrow}
          </span>
        </div>
      ) : null}

      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)] leading-[1.15]">
        {title}
      </h2>

      {description ? (
        <p className="mt-3.5 text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
          {description}
        </p>
      ) : null}
    </motion.div>
  );
}
