import { useEffect, type RefObject } from 'react';

export function useEditorialMotion(root: RefObject<HTMLDivElement | null>, enabled: boolean) {
  useEffect(() => {
    if (!enabled || !root.current || !('IntersectionObserver' in window)) return;
    const sections = [...root.current.querySelectorAll<HTMLElement>('[data-parallax]')];
    const media = window.matchMedia('(prefers-reduced-motion: no-preference) and (min-width: 768px) and (hover: hover) and (pointer: fine)');
    let stop = () => {};

    const sync = () => {
      stop();
      if (!media.matches) return;
      const visible = new Set<HTMLElement>();
      let frame = 0;
      const update = () => {
        frame = 0;
        // Read geometry together before writing; motion never changes document layout.
        const offsets = [...visible].map(section => {
          const image = section.querySelector('figure')!;
          const rect = image.getBoundingClientRect();
          const previous = parseFloat(section.style.getPropertyValue('--v2-parallax-y')) || 0;
          // Remove the last translation so image motion cannot feed back into its own geometry.
          const center = rect.top - previous + rect.height / 2;
          const progress = Math.max(-.5, Math.min(.5, (innerHeight / 2 - center) / (innerHeight * .7)));
          const range = Number(section.dataset.parallax);
          const origin = Number(section.dataset.parallaxOrigin || 0);
          return { section, offset: progress * range + origin };
        });
        for (const { section, offset } of offsets) section.style.setProperty('--v2-parallax-y', `${offset.toFixed(2)}px`);
      };
      const schedule = () => {
        if (!frame && visible.size) frame = requestAnimationFrame(update);
      };
      const observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target as HTMLElement);
          else visible.delete(entry.target as HTMLElement);
        }
        schedule();
      }, { rootMargin: '64px' });
      sections.forEach(section => observer.observe(section));
      window.addEventListener('scroll', schedule, { passive: true });
      window.addEventListener('resize', schedule);
      stop = () => {
        cancelAnimationFrame(frame);
        observer.disconnect();
        window.removeEventListener('scroll', schedule);
        window.removeEventListener('resize', schedule);
        sections.forEach(section => section.style.removeProperty('--v2-parallax-y'));
      };
    };
    sync();
    media.addEventListener('change', sync);
    return () => { stop(); media.removeEventListener('change', sync); };
  }, [root, enabled]);
}
