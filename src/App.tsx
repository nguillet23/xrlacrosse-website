import { Footer } from './components/layout/Footer.tsx';
import { Hero } from './components/layout/Hero.tsx';
import { Navbar, type NavItem } from './components/layout/Navbar.tsx';
import { SectionBlocks } from './components/blocks/SectionBlocks.tsx';
import { Section } from './components/layout/Section.tsx';
import { Trajectory } from './components/layout/Trajectory.tsx';
import { sections } from './content/sections.ts';
import { hero, site } from './content/site.ts';

// Built once at module level so the nav's scroll listener isn't rebuilt every render.
const navItems: NavItem[] = sections.map((section) => ({
  id: section.id,
  label: section.navLabel,
}));

export default function App() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navbar brand={site.shortTitle} homeId={hero.id} items={navItems} />
      <main id="main">
        <Hero
          id={hero.id}
          title={hero.title}
          subtitle={hero.subtitle}
          lead={hero.lead}
          action={hero.action}
          visual={<Trajectory />}
        />
        {sections.map((section) => (
          <Section
            key={section.id}
            id={section.id}
            title={section.title}
            lead={section.lead}
            variant={section.variant}
          >
            <SectionBlocks blocks={section.blocks} />
          </Section>
        ))}
      </main>
      <Footer title={site.title} tagline={site.tagline} homeId={hero.id} repo={site.repo} />
    </>
  );
}
