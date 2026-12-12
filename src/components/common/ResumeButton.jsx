import { useState } from 'react';
import { Check, Download } from 'lucide-react';
import { personalInfo } from '../../data/personalInfo';

export default function ResumeButton({
  variant = 'secondary',
  size = 'md',
  className = '',
  label = personalInfo.resume.label,
  onClick,
}) {
  const [downloaded, setDownloaded] = useState(false);

  const handleDownload = () => {
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 2200);
    if (onClick) onClick();
  };

  const sizeStyles =
    size === 'sm'
      ? 'px-3.5 py-2 text-xs gap-1.5 rounded-lg'
      : 'px-5 py-3 text-sm gap-2 rounded-xl';

  const variantStyles =
    variant === 'primary'
      ? 'bg-[var(--accent-primary)] text-[#090909] font-semibold hover:bg-[var(--accent-primary-hover)] shadow-sm'
      : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface-elevated)]';

  return (
    <a
      href={personalInfo.resume.url}
      download={personalInfo.resume.fileName}
      onClick={handleDownload}
      className={`inline-flex items-center justify-center font-medium transition-all duration-300 focus-ring ${sizeStyles} ${variantStyles} ${className}`}
    >
      {downloaded ? (
        <>
          <Check className="h-4 w-4 text-[var(--accent-primary)] shrink-0" />
          <span>Resume Ready</span>
        </>
      ) : (
        <>
          <Download className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
          <span>{label}</span>
        </>
      )}
    </a>
  );
}
