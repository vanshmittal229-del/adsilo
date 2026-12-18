"use client";
import { useState } from "react";
import { Reveal } from "@/components/reveal";
import { diagnoses } from "@/lib/site-content";
export function DecisionSection(){
 const [active,setActive]=useState(1); const choice=diagnoses[active];
 return <section className="decision-section section-pad" id="thinking" aria-labelledby="decision-title"><div className="site-width">
 <Reveal><p className="eyebrow light">02 / CHOOSING THE RIGHT FIRST MOVE</p><div className="section-intro two-col"><h2 id="decision-title">What’s really stopping enquiries?</h2><p>Same symptom. Different fix. The first investment depends on what is actually getting in the way.</p></div></Reveal>
 <div className="decision-workbench"><Reveal className="symptom-card"><span className="small-label">AN ILLUSTRATIVE SITUATION</span><p className="symptom-quote">“People visit our website, but few enquire.”</p><p className="symptom-foot">The symptom is visible. The cause still needs investigation.</p></Reveal>
 <Reveal className="diagnosis-card" delay={80}><span className="small-label">WHAT COULD BE HAPPENING?</span><div className="diagnosis-options" role="group" aria-label="Possible causes">{diagnoses.map((item,i)=><button type="button" key={item.id} className={i===active?"diagnosis active":"diagnosis"} aria-pressed={i===active} onClick={()=>setActive(i)}><span className="diagnosis-indicator"/><span>{item.title}</span></button>)}</div></Reveal>
 <Reveal className="recommendation" delay={160}><div className="recommendation-head"><span>FIRST MOVE</span><b>{choice.stage}</b></div><div className="recommendation-content" key={choice.id} aria-live="polite"><h3>{choice.title}</h3><p>{choice.move}</p><span>{choice.detail}</span></div><div className="rec-rail"><i style={{transform:`translateX(${active*100}%)`}}/></div></Reveal></div>
 <p className="illustrative-note">Illustrative decision logic. Real recommendations start with a review of the audience, page, and enquiry path.</p></div></section>;
}