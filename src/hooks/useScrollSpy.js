import { useEffect, useState } from 'react';

export function useScrollSpy(sectionIds) {
  const [activeId, setActiveId] = useState(sectionIds[0] ?? '');
  const sectionIdsKey = sectionIds.join(',');

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;

    const sections = sectionIdsKey
      .split(',')
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    if (!sections.length) return undefined;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { threshold: 0.4 },
    );

    sections.forEach((section) => io.observe(section));
    return () => io.disconnect();
  }, [sectionIdsKey]);

  return activeId;
}
