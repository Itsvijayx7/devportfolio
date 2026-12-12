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
      className={`max-w-2xl mb-14 ${alignment} ${className}`}
    >
      {eyebrow ? (
        <div
          className={`inline-flex items-center gap-3 mb-4 ${
            align === 'center' ? 'justify-center' : ''
          }`}
        >
          <span className="h-[1px] w-7 bg-[var(--accent-primary)]/70" aria-hidden="true" />
          <span className="font-mono text-[11px] font-medium tracking-[0.22em] uppercase text-[var(--accent-primary)]">
            {eyebrow}
          </span>
        </div>
      ) : null}

      <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-tight text-[var(--text-primary)] leading-[1.12]">
        {title}
      </h2>

      {description ? (
        <p className="mt-4 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
          {description}
        </p>
      ) : null}
    </motion.div>
  );
}
