import { useEffect, useMemo, useState } from 'react';
import { useActiveSection } from '../../hooks/useActiveSection.ts';
import styles from './Navbar.module.css';

export interface NavItem {
  /** Section id, used as the `#anchor`. */
  id: string;
  label: string;
}

interface NavbarProps {
  brand: string;
  /** Id of the top section the brand link points to. */
  homeId: string;
  items: readonly NavItem[];
}

export function Navbar({ brand, homeId, items }: NavbarProps) {
  // Watch the home section too, so no link is highlighted while you're on the hero.
  const ids = useMemo(() => [homeId, ...items.map((item) => item.id)], [homeId, items]);
  const active = useActiveSection(ids);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={styles.bar}>
      <nav className={`container ${styles.inner}`} aria-label="Main">
        <a href={`#${homeId}`} className={styles.brand} onClick={close}>
          <span className={styles.ball} aria-hidden="true" />
          {brand}
        </a>

        <button
          type="button"
          className={styles.toggle}
          aria-expanded={open}
          aria-controls="nav-links"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="visually-hidden">{open ? 'Close menu' : 'Open menu'}</span>
          <span className={styles.bars} aria-hidden="true" />
        </button>

        <ul id="nav-links" className={styles.links} data-open={open}>
          {items.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={styles.link}
                aria-current={active === item.id ? 'location' : undefined}
                onClick={close}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
