import type { ReactNode } from 'react';
import { useInView } from '../../hooks/useInView.ts';
import styles from './Reveal.module.css';

interface RevealProps {
  className?: string;
  children: ReactNode;
}

/** Fades and slides its content up the first time it scrolls into view. */
export function Reveal({ className, children }: RevealProps) {
  const [ref, inView] = useInView<HTMLDivElement>();
  const classes = [styles.reveal, className].filter(Boolean).join(' ');

  return (
    <div ref={ref} className={classes} data-in-view={inView}>
      {children}
    </div>
  );
}
