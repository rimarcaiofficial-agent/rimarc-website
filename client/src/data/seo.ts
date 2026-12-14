/** Title and description for every page. Used in the browser and when pages are pre-rendered at build time. */
export const ORIGIN = "https://www.rimarcai.com";

export type PageMeta = { title: string; description: string; indexable?: boolean };

export const PAGES = {
  "/": {
    title: "RIMARC AI · AI Agents & Business Automation",
    description:
      "RIMARC AI builds AI agents and business automation. RIMARC Voice calls every new lead within a minute, qualifies them and books the meeting. Watch the video and hear real calls.",
  },
  "/solutions/voice-agent/real-estate": {
    title: "AI Voice Agent for Real Estate · RIMARC Voice",
    description:
      "RIMARC Voice calls every property enquiry within a minute, qualifies the buyer and books the meeting with your advisor. Hear a real demo call.",
  },
  "/solutions/voice-agent/healthcare": {
    title: "AI Voice Agent for Clinics · RIMARC Voice",
    description:
      "RIMARC Voice calls every patient enquiry within a minute, answers from your clinic's information and books the consultation. Watch the video and hear a real call.",
  },
  "/solutions/voice-agent/e-commerce": {
    title: "AI Voice Agent for E-commerce · RIMARC Voice",
    description:
      "RIMARC Voice calls customers to confirm orders and answer common questions in English, Hindi or Hinglish. Try a live demo call.",
  },
  "/demos/ai-voice-sales-agent": {
    title: "RIMARC Voice · Live Demo · RIMARC AI",
    description:
      "Enter your details and get a live call from RIMARC Voice, our AI voice agent, within a minute. It speaks English and Hinglish, answers questions and books a meeting at your time.",
  },
  "/about": {
    title: "About · RIMARC AI",
    description: "RIMARC AI helps businesses embrace intelligent operations with AI agents, voice AI and automation.",
  },
  "/contact": {
    title: "Contact · RIMARC AI",
    description: "Tell us what you'd like to automate with AI agents or voice AI. We reply within one working day.",
  },
  "/privacy": {
    title: "Privacy Policy · RIMARC AI",
    description: "How RIMARC AI collects, uses and protects the details you share for a demo call or enquiry.",
  },
  "/404": {
    title: "Page not found · RIMARC AI",
    description: "This page doesn't exist. Visit RIMARC AI to try our live AI voice sales agent demo.",
    indexable: false,
  },
} satisfies Record<string, PageMeta>;

export type PagePath = keyof typeof PAGES;
