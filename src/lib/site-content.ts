export type Situation = "idea" | "time" | "growth";

export const situations: Record<Situation, { label: string; visitor: string; question: string; subject: string; draft: string }> = {
  idea: {
    label: "I have an idea",
    visitor: "I have an idea, but I’m not sure what the first version should do.",
    question: "Who will use it, and what is the one thing they need to do on day one?",
    subject: "Let’s talk about my idea",
    draft: "Hi AdSilo, I have an idea for my business and would like to discuss how to make it work.",
  },
  time: {
    label: "Work takes too long",
    visitor: "Our team spends too much time on the same tasks each week.",
    question: "Which repeated task takes the most time each week?",
    subject: "A workflow I want to improve",
    draft: "Hi AdSilo, a repeated task is taking too much time in my business. I would like to explore a better way to handle it.",
  },
  growth: {
    label: "We need to grow",
    visitor: "People find us, but we need a better way to turn interest into customers.",
    question: "Where do potential customers stop before contacting or buying from you?",
    subject: "Let’s talk about growth",
    draft: "Hi AdSilo, I want to grow my business, but I am not sure what is holding us back. I would like to discuss where to start.",
  },
};

export const diagnoses = [
  { id: "audience", title: "Wrong audience", stage: "GROW", move: "Adjust the audience, channels, and content before increasing spend.", detail: "More traffic helps only when the right people see the offer." },
  { id: "offer", title: "Unclear offer", stage: "SHAPE", move: "Clarify the positioning and message before buying more traffic.", detail: "Visitors need to understand the value before they enquire." },
  { id: "path", title: "Hard to enquire", stage: "BUILD", move: "Simplify the website and enquiry path before adding campaigns.", detail: "Remove the steps that interrupt a ready customer." },
] as const;

export const services = [
  { id: "ai-consulting", number: "01", title: "AI consulting", description: "Find useful AI opportunities and decide where they fit your business.", graphic: "consulting" },
  { id: "software-saas-development", number: "02", title: "Custom software & SaaS development", description: "Build tools and products around a real job people need to get done.", graphic: "software" },
  { id: "ai-agents-automation", number: "03", title: "AI agents & automation", description: "Reduce repetitive work with connected, dependable workflows.", graphic: "agents" },
  { id: "generative-ai", number: "04", title: "Generative AI solutions", description: "Create practical AI experiences for content, knowledge, and customer work.", graphic: "generative" },
  { id: "website-development", number: "05", title: "Website design & development", description: "Make a clear, fast website that helps visitors take the next step.", graphic: "websites" },
  { id: "brand-strategy", number: "06", title: "Brand strategy", description: "Define a useful position and a consistent way to express it.", graphic: "brand" },
  { id: "content-marketing-strategy", number: "07", title: "Content & marketing strategy", description: "Plan what to say, who it is for, and where it should appear.", graphic: "content" },
  { id: "performance-marketing", number: "08", title: "Performance marketing", description: "Run and improve campaigns around a clear offer and measurable goals.", graphic: "performance" },
] as const;
