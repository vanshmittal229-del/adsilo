"use client";

import { useState, type ReactNode } from "react";
import { SituationSection } from "@/components/situation-section";
import { DecisionSection } from "@/components/decision-section";
import { ContactSection } from "@/components/contact-section";
import { situations, type Situation } from "@/lib/site-content";

// Static sections are rendered by the server and passed through as slots.
export function SitePage({ hero, services, founder }: { hero: ReactNode; services: ReactNode; founder: ReactNode }) {
  const [selected, setSelected] = useState<Situation>("idea");
  const [draft, setDraft] = useState(situations.idea.draft);
  const [menuOpen, setMenuOpen] = useState(false);
  const selectSituation = (value: Situation) => {
    setSelected(value);
    setDraft(situations[value].draft);
  };
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="site-width nav-row">
          <a className="wordmark" href="#top" aria-label="AdSilo, back to top">adsilo<span>.</span></a>
          <button className="menu-toggle" type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="site-nav" onClick={() => setMenuOpen(!menuOpen)}><span /><span /><span /></button>
          <nav className={menuOpen ? "nav open" : "nav"} id="site-nav" aria-label="Main navigation">
            <a href="#approach" onClick={() => setMenuOpen(false)}>Approach</a>
            <a href="#services" onClick={() => setMenuOpen(false)}>What we do</a>
            <a href="#founder" onClick={() => setMenuOpen(false)}>About</a>
            <a className="nav-contact" href="#contact" onClick={() => setMenuOpen(false)}>Start a conversation</a>
          </nav>
        </div>
      </header>
      <main id="main">
        {hero}
        <SituationSection selected={selected} onSelect={selectSituation} />
        <DecisionSection />
        {services}
        {founder}
        <ContactSection selected={selected} onSelect={selectSituation} draft={draft} onDraftChange={setDraft} />
      </main>
      <footer className="footer"><div className="site-width footer-inner"><a href="#top" className="wordmark" aria-label="AdSilo, back to top">adsilo<span>.</span></a><p>Find the friction. Build the fix. Grow what works. <a href="#questions">Quick answers</a></p><a href="mailto:hello@adsilo.in">hello@adsilo.in</a><small>© {new Date().getFullYear()} AdSilo</small></div></footer>
    </>
  );
}
