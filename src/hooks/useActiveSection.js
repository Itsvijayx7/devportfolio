import { useEffect, useState } from 'react';

/**
 * Tracks the currently visible section on the landing page for active nav highlighting.
 */
export function useActiveSection(sectionIds, enabled = true) {
  const [activeSection, setActiveSection] = useState(sectionIds[0] || 'home');

  useEffect(() => {
    if (!enabled || typeof window === 'undefined' || !sectionIds.length) return;

    const visibilityMap = new Map();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibilityMap.set(entry.target.id, {
            isIntersecting: entry.isIntersecting,
            ratio: entry.intersectionRatio,
            top: entry.boundingClientRect.top,
          });
        });

        // Pick the intersecting section closest to the upper viewport band
        let bestId = null;
        let bestScore = -Infinity;

        sectionIds.forEach((id) => {
          const record = visibilityMap.get(id);
          if (!record || !record.isIntersecting) return;
          const distancePenalty = Math.abs(record.top - 120) * 0.001;
          const score = record.ratio - distancePenalty;
          if (score > bestScore) {
            bestScore = score;
            bestId = id;
          }
        });

        if (bestId) {
          setActiveSection(bestId);
        }
      },
      {
        rootMargin: '-18% 0px -48% 0px',
        threshold: [0, 0.15, 0.35, 0.6],
      }
    );

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    elements.forEach((el) => observer.observe(el));

    const handleScrollTop = () => {
      if (window.scrollY < 80) {
        setActiveSection(sectionIds[0] || 'home');
      }
    };

    window.addEventListener('scroll', handleScrollTop, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScrollTop);
    };
  }, [sectionIds, enabled]);

  return [activeSection, setActiveSection];
}
