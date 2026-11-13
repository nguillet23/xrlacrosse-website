import { Footer } from './components/Footer.tsx';
import { Hero } from './components/Hero.tsx';
import { Navbar } from './components/Navbar.tsx';
import { Section, type SectionVariant } from './components/Section.tsx';
import { navItems, site } from './content/site.ts';

const HOME_ID = 'home';

// Alternate white and gray backgrounds until task 7 moves variants into content.
const variantFor = (index: number): SectionVariant => (index % 2 === 0 ? 'light' : 'alt');

export default function App() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navbar brand={site.shortTitle} homeId={HOME_ID} items={navItems} />
      <main id="main">
        <Hero
          id={HOME_ID}
          eyebrow={site.eyebrow}
          title={site.title}
          lead="The new project site is under construction."
        />
        {navItems.map((item, index) => (
          <Section key={item.id} id={item.id} title={item.label} variant={variantFor(index)}>
            <p>Content for this section moves over from the old site in task 8.</p>
          </Section>
        ))}
      </main>
      <Footer title={site.title} tagline={site.tagline} homeId={HOME_ID} />
    </>
  );
}
