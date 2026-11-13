import { useEffect, useState } from 'react';

/** How far down the viewport a section's top must pass to count as current. */
const ACTIVATION_LINE = 0.33;

/**
 * Returns the id of the section the reader is in: the last section whose top
 * has scrolled above a line one-third of the way down the screen. This holds
 * for short sections too, so clicking a nav link always highlights that link.
 * At the very bottom of the page it returns the last id, since a short final
 * section may never reach the line.
 *
 * Pass a stable array (module-level or memoized), or the listener is rebuilt
 * on every render.
 */
export function useActiveSection(ids: readonly string[]): string | null {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const line = window.innerHeight * ACTIVATION_LINE;
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;

      let current: string | null = null;
      if (atBottom) {
        current = ids[ids.length - 1] ?? null;
      } else {
        for (const id of ids) {
          const el = document.getElementById(id);
          if (el && el.getBoundingClientRect().top <= line) current = id;
        }
      }
      setActive(current);
    };

    // Run at most once per animation frame while scrolling.
    const onScroll = () => {
      if (frame === 0) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [ids]);

  return active;
}
