import styles from './App.module.css';

// Placeholder page until the layout and content tasks (6–8) replace it.
// It doubles as a quick preview of the design tokens.
export default function App() {
  return (
    <main id="top">
      <header className={styles.hero}>
        <div className="container">
          <p className={styles.eyebrow}>Villanova senior design</p>
          <h1>XR Lacrosse Goalie Training</h1>
          <p className={styles.lead}>The new project site is under construction.</p>
        </div>
      </header>
      <section className={`container ${styles.body}`}>
        <h2>Coming soon</h2>
        <p>
          The Unity build, hardware, integration, testing, results, project timeline, and what we
          learned. <a href="#top">Links look like this.</a>
        </p>
      </section>
    </main>
  );
}
