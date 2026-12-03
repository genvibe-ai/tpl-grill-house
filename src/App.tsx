import { MotionConfig } from "motion/react";
import { Fire } from "./components/sections/Fire";
import { Footer } from "./components/sections/Footer";
import { Hero } from "./components/sections/Hero";
import { Menu } from "./components/sections/Menu";
import { PrivateDining } from "./components/sections/PrivateDining";
import { Room } from "./components/sections/Room";
import { Visit } from "./components/sections/Visit";
import { site } from "./content";

/**
 * Page layout. Sections render top to bottom in this order; reorder or remove them here.
 * All words, links, prices, hours, colours and picture paths come from src/content.ts.
 */
export default function App() {
  return (
    // reducedMotion="user": people who ask their system for less motion get a still page.
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="pill sr-only z-[60] focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        {site.skipLink}
      </a>
      <Hero />
      <main id="main" tabIndex={-1} className="outline-none">
        <Fire />
        <Menu />
        <Room />
        <PrivateDining />
        <Visit />
      </main>
      <Footer />
    </MotionConfig>
  );
}
