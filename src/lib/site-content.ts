export type Situation = "idea" | "time" | "growth";

export const situations: Record<Situation, { label: string; visitor: string; question: string; subject: string; draft: string }> = {
  idea: {
    label: "I have an idea",
    visitor: "I have an idea, but Iâ€™m not sure what the first version should do.",
    question: "Who will use it, and what is the one thing they need to do on day one?",
    subject: "Letâ€™s talk about my idea",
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
    subject: "Letâ€™s talk about growth",
    draft: "Hi AdSilo, I want to grow my business, but I am not sure what is holding us back. I would like to discuss where to start.",
  },
};

export const diagnoses = [
  { id: "audience", title: "Wrong audience", stage: "GROW", move: "Adjust the audience, channels, and content before increasing spend.", detail: "M¶»§q«^