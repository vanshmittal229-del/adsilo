"use client";

import { useState, type ReactNode } from "react";
import { SituationSection } from "@/components/situation-section";
import { DecisionSection } from "@/components/decision-section";
import { ContactSection } from "@/components/contact-section";
import { BrandLogo } from "@/components/brand-logo";
import { FaqSection } from "@/components/faq-section";
import { StoryVideo } from "@/components/story-video";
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
          <a className="wordmark" href="#top" aria-label="AdSilo, back to top"><BrandLogo /></a>
          <button className="menu-toggle" type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="site-nav" onClick={() => setMenuOpen(!menuOpen)}><span /><span /><span /></button>
          <nav className={menuOp¶»§q«^