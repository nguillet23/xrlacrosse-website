import { learningCategories, learnings } from '../../content/learnings.ts';
import type { LearningCategory } from '../../content/types.ts';
import shared from './blocks.module.css';
import styles from './Learnings.module.css';

/** Team-written lessons, grouped by category in the order the categories are defined. */
export function Learnings() {
  const categories = Object.keys(learningCategories) as LearningCategory[];

  return (
    <div className={styles.groups}>
      {categories.map((category) => {
        const items = learnings.filter((item) => item.category === category);
        if (items.length === 0) return null;
        return (
          <section key={category} aria-labelledby={`learnings-${category}`}>
            <h3 id={`learnings-${category}`} className={shared.blockTitle}>
              {learningCategories[category]}
            </h3>
            <ul className={shared.grid}>
              {items.map((item, index) => (
                <li key={index} className={shared.card}>
                  <h4 className={shared.cardTitle}>{item.title}</h4>
                  <p className={shared.cardBody}>{item.body}</p>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
