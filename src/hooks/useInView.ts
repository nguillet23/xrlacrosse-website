import { type RefObject, useEffect, useRef, useState } from 'react';

/**
 * Returns a ref and whether its element has scrolled into view. It flips to true
 * once and stays true, so content never hides again after it has been shown.
 * Without IntersectionObserver it reports true right away.
 */
export function useInView<T extends Element>(): [RefObject<T | null>, boolean] {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(() => typeof IntersectionObserver === 'undefined');

  useEffect(() => {
    const el = ref.current;
    if (!el || inView) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      // Trigger a little before the element's top reaches the bottom of the screen.
      { rootMargin: '0px 0px -10% 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [inView]);

  return [ref, inView];
}
