"use client";
import { useState } from "react";
import { Reveal } from "@/components/reveal";
import { situations, type Situation } from "@/lib/site-content";
export function SituationSection({selected,onSelect}:{selected:Situation;onSelect:(value:Situation)=>void}){
 const [key,setKey]=useState(0);
 function choose(value:Situation){if(value!==selected){onSelect(value);setKey(n=>n+1);}}
 return <section className="situation-section section-pad" id="approach" aria-labelledby="situation-title"><div className="site-width">
 <Reveal><p className="eyebrow">01 / A HUMAN OPENING</p><div className="section-intro two-col"><h2 id="situation-title">You don’t need a perfect brief.</h2><p>Tell us what feels stuck. We’ll ask one useful question to get started.</p></div></Reveal>
 <div className="situation-layout"><Reveal className="situation-left"><p className="small-label">WHERE ARE YOU STARTING?</p><div className="situation-options" role="group" aria-label="Choose your situation">{(Object.keys(situations) as Situation[]).map((value,i)=><button type="button" key={value} className={`situation-option ${selected===value?"active":""}`} aria-pressed={selected===value} onClick={()=>choose(value)}><span className="option-num">0{i+1}</span><span>{situations[value].label}</span><span className="option-mark" aria-hidden="true"/></button>)}</div><p className="side-caption">Choose one. There’s no form to complete here.</p></Reveal>
 <Reveal className="conversation" delay={100}><div className="conversation-top"><span>THE FIRST CONVERSATION</span><span className="conversation-live">An example</span></div><div className="conversation-body" key={key} aria-live="polite"><div className="message visitor"><small>YOU MIGHT SAY</small><p>“{situations[selected].visitor}”</p></div><div className="message adsilo"><small>WE’D ASK</small><p>{situations[selected].question}</p></div></div><div className="conversation-bottom"><span className="conversation-line"/>One useful question can make the next step clearer.</div></Reveal></div></div></section>;
}