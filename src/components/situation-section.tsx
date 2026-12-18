"use client";

import { useState } from "react";
import { Reveal } from "@/components/reveal";
import { situations, type Situation } from "@/lib/site-content";

export function SituationSection({ selected, onSelect }: { selected: Situation; onSelect: (value: Situation) => void }) {
  const [key, setKey] = useState(0);
  function choose(value: Situation) { if (value !== selected) { onSelect(value); setKey((n) => n + 1); } }
  return <section className="situation-section section-pad" id="approach" aria-labelledby="situation-title">
    <div className="site-width">
      <Reveal><p className="eyebrow">01 / A HUMAN OPENING</p><div className="section-intro two-col"><h2 id="situation-title">You donâ€™t need a perfect brief.</h2><p>Tell us what feels stuck. Weâ€™ll ask one useful question to get started.</p></div></Reveal>
      <div className="situation-layout">
        <Reveal className="situation-left"><p className="small-label">WHERE ARE YOU STARTING?</p><div className="situation-options" role="group" aria-label="Choose your situation">
          {(Object.keys(situations) as Situation[]).map((value, i) => <button type="button" key={value} className={`situation-option ${selected === value ? "active" : ""}`} aria-pressed={selected === value} onClick={() => choose(value)}><span className="option-num">0{i + 1}</span><span>{situations[value].label}</span><span className="option-mark" aria-hidden="true" /></button>)}
        </div><p className="side-caption">Choose one. Thereâ€™s no f¶»§q«^