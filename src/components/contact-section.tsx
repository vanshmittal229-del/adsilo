"use client";

import { useState } from "react";
import { Reveal } from "@/components/reveal";
import { situations, type Situation } from "@/lib/site-content";

export function ContactSection({ selected, onSelect, draft, onDraftChange }: { selected: Situation; onSelect: (value: Situation) => void; draft: string; onDraftChange: (value: string) => void }) {
  const [copied, setCopied] = useState(false);
  const [switching, setSwitching] = useState(false);
  const [flow, setFlow] = useState(0);
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent("hello@adsilo.in")}&su=${encodeURIComponent(situations[selected].subject)}&body=${encodeURIComponent(draft)}`;
  const select = (value: Situation) => {
    if (value === selected) return;
    setSwitching(true); setFlow((n) => n + 1);
    onSelect(value);
    window.setTimeout(() => setSwitching(false), 250);
  };
  async function copy() {
    try { await navigator.clipboard.writeText(draft); setCopied(true); window.setTimeout(() => setCopied(false), 2000); }
    catch { const el = document.getElementById("contact-message") as HTMLTextAreaElement | null; el?.focus(); el?.select(); setCopied(false); }
  }
  return <section className="contact-section section-pad" id="contact" aria-labelledby="contact-title"><div className="site-width contact-grid">
    <Reveal><p className="eyebrow light">06 / START A CONVERSATION</p><h2 id="contact-title">Tell us whatâ€™s getting in the way.</h2><p className="contact-lea¶»§q«^