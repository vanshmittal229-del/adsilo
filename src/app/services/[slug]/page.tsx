import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SITE_URL } from "@/lib/seo";
import "./service-page.css";

const pages = {
  "ai-consulting": {
    title: "AI Consulting Services in India",
    description: "Practical AI consulting for Indian businesses. Identify high-value AI use cases, assess readiness and build a clear implementation roadmap.",
    eyebrow: "AI STRATEGY · BUSINESS READINESS · IMPLEMENTATION",
    intro: "Make AI useful to the way your business actually works.",
    lead: "AdSilo helps businesses identify where AI can create practical value, what to prioritise first and how to move from an idea to a responsible implementation.",
    h2: "AI decisions should start with the business problem",
    paragraphs: ["Not every process needs AI, and not every AI tool solves a meaningful problem. We begin by understanding your goals, workflows, customers and constraints.", "From there, we identify opportunities, assess feasibility and recommend a sensible first step. The result is a clearer path to adoption—not technology for its own sake."],
    bullets: ["AI opportunity and use-case discovery", "Workflow and readiness assessment", "Solution planning and prioritisation", "Implementation roadmap and success measures"],
    faqs: [["What does an AI consultant help with?","An AI consultant helps identify valuable use cases, evaluate feasibility, choose an approach and plan implementation around business outcomes."],["Is AI consulting suitable for small businesses?","Yes. The right starting point may be a single workflow or customer task. Scope should match the business need and available resources."],["Do we need to know which AI tool to use?","No. Start with the problem. Tool selection should follow the workflow, data, security and outcome requirements."]]
  },
  "ai-automation": {
    title: "AI Automation Services in India",
    description: "Automate repetitive business workflows with AI and connected tools. AdSilo helps Indian teams reduce manual work and improve process consistency.",
    eyebrow: "WORKFLOW DESIGN · AI AGENTS · INTEGRATIONS",
    intro: "Give repetitive work a better way to get done.",
    lead: "AdSilo designs AI-powered automation around real business workflows—from repetitive internal tasks to connected customer and operations processes.",
    h2: "Automation should remove friction, not add complexity",
    paragraphs: ["Good automation starts with a process that is understood. We map the steps, identify hand-offs and exceptions, and decide where rules, integrations or AI can help.", "The goal is a dependable workflow with clear ownership, useful checks and a human involved wherever judgement is needed."],
    bullets: ["Workflow and process mapping", "AI agents and task automation", "CRM, forms and business-tool integrations", "Human review, exception handling and testing"],
    faqs: [["What business processes can be automated?","Common candidates include lead routing, data entry, document handling, reporting, customer follow-ups and internal approvals. Suitability depends on the process."],["Is AI automation the same as traditional automation?","Traditional automation follows defined rules. AI can help with less structured inputs such as language and documents. Many useful systems combine both."],["Can automation connect existing tools?","Often yes. We assess the tools and available integrations before recommending whether to connect, adapt or replace anything."]]
  },
  "custom-software": {
    title: "Custom Software & SaaS Development in India",
    description: "Custom software and SaaS product development for businesses in India. AdSilo helps shape, design and build digital products around real user needs.",
    eyebrow: "PRODUCT STRATEGY · SOFTWARE · SAAS",
    intro: "Build the product your users actually need.",
    lead: "AdSilo helps turn business requirements and product ideas into useful custom software and SaaS experiences—with a clear scope, user journey and build plan.",
    h2: "Start with the job the product needs to do",
    paragraphs: ["A strong product is more than a feature list. It needs a clear user, a real problem and a first version that proves value without unnecessary complexity.", "We help shape the product direction and translate it into a practical digital solution. Existing tools and integrations are considered where they make more sense than building from scratch."],
    bullets: ["Product discovery and MVP scope", "User journeys and feature prioritisation", "Custom web applications and SaaS products", "Integrations, iteration and product improvement"],
    faqs: [["When should a business choose custom software?","Custom software may make sense when existing tools cannot support an important workflow, integration or differentiated product requirement."],["Can you help validate an idea before development?","Yes. Clarifying the target user, core problem and smallest useful first version should happen before committing to a larger build."],["Do you build SaaS products?","AdSilo offers SaaS product development. Scope, integrations and delivery approach depend on the product requirements."]]
  }
} as const;

type Slug = keyof typeof pages;
export function generateStaticParams(){ return Object.keys(pages).map(slug=>({slug})); }
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{
  const {slug}=await params;
  if(!(slug in pages)) return {};
  const item=pages[slug as Slug];
  return {title:item.title,description:item.description,alternates:{canonical:`${SITE_URL}/services/${slug}/`},openGraph:{type:"website",url:`${SITE_URL}/services/${slug}/`,title:item.title,description:item.description,siteName:"AdSilo"}};
}
export default async function ServicePage({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;
 if(!(slug in pages)) notFound();
 const item=pages[slug as Slug];
 return <main className="service-page"><header className="service-page-nav"><Link className="service-wordmark" href="/">adsilo<span>.</span></Link><Link href="/#services">All services</Link></header>
 <section className="service-hero"><div className="service-page-width"><p className="service-eyebrow">{item.eyebrow}</p><h1>{item.intro}</h1><p className="service-lead">{item.lead}</p><div className="service-cta"><Link href="/#contact" className="service-button">Discuss your project</Link><Link href="/#services" className="service-back">Explore all services</Link></div></div></section>
 <section className="service-detail service-page-width"><div><p className="service-eyebrow">A PRACTICAL STARTING POINT</p><h2>{item.h2}</h2>{item.paragraphs.map(p=><p key={p}>{p}</p>)}</div><aside><p className="service-eyebrow">HOW WE CAN HELP</p><ul>{item.bullets.map(b=><li key={b}>{b}</li>)}</ul></aside></section>
 <section className="service-faq"><div className="service-page-width"><p className="service-eyebrow">COMMON QUESTIONS</p><h2>Before you get started</h2>{item.faqs.map(([q,a])=><article key={q}><h3>{q}</h3><p>{a}</p></article>)}</div></section>
 <footer className="service-page-footer"><div className="service-page-width"><p>Have a problem worth solving?</p><Link href="/#contact">Start a conversation with AdSilo →</Link><small>© {new Date().getFullYear()} AdSilo · India</small></div></footer></main>;
}
