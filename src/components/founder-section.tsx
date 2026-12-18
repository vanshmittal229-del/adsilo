import { Reveal } from "@/components/reveal";

export function FounderSection() {
  return <section className="founder-section section-pad" id="founder" aria-labelledby="founder-title"><div className="site-width founder-grid">
    <Reveal><p className="eyebrow">04 / THE PERSON BEHIND ADSILO</p><h2 id="founder-title">Why I started AdSilo</h2><div className="founder-copy"><p>I was learning digital marketing when I began using AI in my work. It helped me work faster and with greater accuracy. It also showed me that good results still depend on people understanding the business, asking the right questions, and making sound decisions.</p><p>I started AdSilo to help businesses in India use AI in ways that are practical and relevant to their goals. We apply the same approach within our agency, combining human expertise with AI across strategy, software, and marketing.</p></div><div className="founder-sign"><strong>Vansh Mittal</strong><span>Founder, AdSilo</span></div></Reveal>
    <Reveal delay={140}><div className="founder-panel"><span className="panel-overline">THE WORKING PRINCIPLE</span><div className="founder-principle"><span>01</span><p>Understand the business.</p></div><div className="founder-principle"><span>02</span><p>Choose the right problem.</p></div><div className="founder-principle"><span>03</span><p>Apply AI where it improves the work.</p></div><div className="founder-panel-bottom">Human judgment sets the direction.</div></div></Reveal>
  </div></section>;
}
