"use client";

import { useState } from "react";
import { faqs } from "@/lib/faqs";
import { Reveal } from "@/components/reveal";

export function FaqSection() {
  const [selected, setSelected] = useState(0);
  return <section className="faq-section section-pad" id="faqs" aria-labelledby="faq-title">
    <div className="site-width">
      <Reveal><p className="eyebrow">05 / BEFORE WE BEGIN</p>
        <div className="section-intro two-col"><h2 id="faq-title">Questions before we begin.</h2><p>Clear answers to the things businesses usually want to know before starting.</p></div>
      </Reveal>
      <div className="faq-desk">
        {faqs.map((faq, index) => {
          const active = selected === index;
          const number = String(index + 1).padStart(2, "0");
          return <div className="faq-item" key={faq.question}>
            <h3 className="faq-heading" style={{ gridRow: index + 1 }}>
              <button type="button" id={`faq-question-${index}`} className={`faq-question${active ? " is-active" : ""}`} aria-expanded={active} aria-controls={`faq-answer-${index}`} onClick={() => setSelected(index)}>
                <span className="faq-number" aria-hidden="true">{number}</span><span>{faq.question}</span><span className="faq-toggle" aria-hidden="true" />
              </button>
            </h3>
            <div className="faq-answer" id={`faq-answer-${index}`} role="region" aria-labelledby={`faq-question-${index}`} hidden={!active}>
              <div className="fa¶»§q«^