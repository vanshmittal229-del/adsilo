import { Reveal } from "@/components/reveal";
import { services } from "@/lib/site-content";

function ServiceGraphic({ variant }: { variant: string }) {
  return <div className={`service-graphic graphic-${variant}`} aria-hidden="true"><span className="graphic-a" /><span className="graphic-b" /><span className="graphic-c" /></div>;
}
const serviceRoutes: Record<string, string> = {
  "ai-consulting": "/services/ai-consulting/",
  "ai-agents-automation": "/services/ai-automation/",
  "software-saas-development": "/services/custom-software/",
};
export function ServicesSection() {
  return <section className="services-section section-pad" id="services" aria-labelledby="services-title"><div className="site-width">
    <Reveal><p className="eyebrow">03 / WHAT WE MAKE POSSIBLE</p><div className="section-intro two-col"><h2 id="services-title">AI consulting, automation & custom software for business.</h2><p>From identifying the right AI use case to building software and connected workflows, choose the capability that solves the problem. <a href="#contact">Tell us what you want to change.</a></p></div></Reveal>
    <div className="services-grid">{services.map((service, i) => <Reveal key={service.number} delay={(i % 4) * 70}><article className="service-card" id={service.id}><div className="service-top"><span>{service.number} / 08</span><ServiceGraphic variant={service.graphic} /></div><div><h3><a className="service-anchor" href={serviceRoutes[service.id] ?? `#${service.id}`}>{service.title}</a></h3><p>{service.description}</p></div></article></Reveal>)}</div>
  </div></section>;
}
