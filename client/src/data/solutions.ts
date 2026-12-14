/**
 * Every solution shown on the home page and on its own page. Adding a solution or a call recording means
 * adding an entry here (and its page path in seo.ts); the cards, pages and players update themselves.
 */

export type Speaker = "agent" | "prospect";
export type TranscriptLine = { start: number; speaker: Speaker; text: string };
export type Highlight = { at: number; title: string; text: string; quote: string };

export type Recording = {
  id: string;
  title: string;
  label: string; // shown on the card, e.g. "Demo call · fictional project and prospect"
  audio: string;
  duration: number; // seconds
  language: string;
  outcome: string;
  agentName: string;
  prospectName: string;
  summary: string;
  highlights: Highlight[];
  transcript: TranscriptLine[];
};

/** A recording slot that is planned but not published yet. */
export type UpcomingRecording = { id: string; title: string; note: string };

export type Solution = {
  slug: string;
  path: string;
  status: "live" | "soon";
  product: string;
  industry: string;
  cardTitle: string;
  cardText: string;
  heroTitle: string;
  heroText: string;
  pains: { title: string; text: string }[];
  recordings: Recording[];
  upcoming: UpcomingRecording[];
  /** Product video shown big on the solution page. */
  video?: { src: string; poster: string; length: string };
  /** Downloadable use-case document. */
  useCase?: { pdf: string; title: string; pages: number; inside: string[] };
  /** Content for the large tile on the home page. */
  feature?: { tagline: string; points: string[]; accent: "orange" | "violet"; flow: [string, string, string] };
};

const raghav: Recording = {
  id: "real-estate-raghav",
  title: "Exploring investor to booked Google Meet",
  label: "Demo call · fictional project and prospect",
  audio: "/media/calls/real-estate-raghav-demo.mp3",
  duration: 154.9,
  language: "English",
  outcome: "Meeting booked",
  agentName: "Florence",
  prospectName: "Raghav",
  summary:
    "Raghav confirmed his interest in a 3-bedroom unit at The Larkspur Towers for investment. A Google Meet was booked for Sunday, 6 December, at 10:00 AM IST.",
  highlights: [
    {
      at: 19.62,
      title: "Knows the lead before asking",
      text: "Confirms the project, location, unit and purpose from the form instead of asking again.",
      quote: "“Looking at a 3-bedroom for investment. Is that right?”",
    },
    {
      at: 35.75,
      title: "Short pitch, then qualifies",
      text: "Gives the project highlights in a few lines, then asks how soon he wants to buy.",
      quote: "“Are you looking to buy soon, or just exploring for now?”",
    },
    {
      at: 64.6,
      title: "Turns “maybe Sunday” into an exact slot",
      text: "Narrows a vague window to two options, then reads back the exact date.",
      quote: "“Sunday, the 6th of December, at 10:00 AM?”",
    },
    {
      at: 122.33,
      title: "Spells the email back to be sure",
      text: "Checks every letter before the invite goes out.",
      quote: "“Is it R-A-G-H-A-V at gmail dot com?”",
    },
    {
      at: 131.37,
      title: "Clear answer, invite right after the call",
      text: "Answers exactly when the link arrives, then closes politely.",
      quote: "“The Google Meet link will be sent to your email shortly after we finish this call.”",
    },
  ],
  transcript: [
    { start: 0.6, speaker: "agent", text: "Hi, this is Florence, an AI assistant calling on behalf of Elvaris Group. This call is recorded for quality. Am I speaking with Raghav?" },
    { start: 9.15, speaker: "prospect", text: "Yes, this is Raghav speaking. Hi, Florence." },
    { start: 12.88, speaker: "agent", text: "Thanks, Raghav. Do you have 2 minutes?" },
    { start: 15.73, speaker: "prospect", text: "Yeah, sure. I have a few minutes right now, go ahead." },
    { start: 19.62, speaker: "agent", text: "Great. You'd inquired about the Larkspur Towers in Downtown Dubai. I see you're based in India. Looking at a 3-bedroom for investment. Is that right?" },
    { start: 28.52, speaker: "prospect", text: "Yes, that's right. I filled in the form last week. I'm looking at a 3-bedroom, mainly as an investment." },
    { start: 35.75, speaker: "agent", text: "Perfect. The Larkspur Towers is a new residential project by Elvaris Group in Downtown Dubai. Two towers with a rooftop sky lounge, about 5 minutes from Burj Khalifa and Dubai Mall. For a 3-bedroom, you'd have Burj Khalifa views and a full spa floor with sauna and steam rooms. Are you looking to buy soon, or just exploring for now?" },
    { start: 56.45, speaker: "prospect", text: "That sounds nice. Honestly, I'm just exploring at the moment. I'm comparing a few projects in Dubai before I decide anything." },
    { start: 64.6, speaker: "agent", text: "Sure. The best next step is a quick Google Meet with our property advisor. They'll take you through the project and what it offers, the unit and floor plans, and the investment potential of this location. What day and time would suit you best?" },
    { start: 78.37, speaker: "prospect", text: "Hmm, weekdays are quite busy for me with work. Maybe this coming Sunday would be better." },
    { start: 84.95, speaker: "agent", text: "Sure. What time on Sunday would work for you?" },
    { start: 87.73, speaker: "prospect", text: "Uh, morning would be best. Anytime between 10 and 12, I'm usually free then." },
    { start: 93.75, speaker: "agent", text: "Sure. Would 10:00 AM or 12:00 PM be better on Sunday?" },
    { start: 97.7, speaker: "prospect", text: "Let's keep it at 10 AM. That way I have the rest of the day free." },
    { start: 102.15, speaker: "agent", text: "Just to confirm, a Google Meet on Sunday, the 6th of December, at 10:00 AM? Is that right?" },
    { start: 108.29, speaker: "prospect", text: "Yes, that's perfect. Sunday at 10 works for me." },
    { start: 112.13, speaker: "agent", text: "Perfect. The Google Meet link will come to your email. Do you have any questions for me?" },
    { start: 117.48, speaker: "prospect", text: "Yes, just one thing. Do you have my correct email ID with you?" },
    { start: 122.33, speaker: "agent", text: "Yes, I have raghav@gmail.com. I'll send the Google Meet link to your email. Is it R-A-G-H-A-V at gmail dot com?" },
    { start: 131.37, speaker: "prospect", text: "Yes, that's correct. And by when will I get the meeting link? I'd like to block it on my calendar." },
    { start: 138.09, speaker: "agent", text: "The Google Meet link will be sent to your email shortly after we finish this call. Our advisor will also give you a quick call beforehand to confirm. Anything else?" },
    { start: 147.5, speaker: "prospect", text: "Okay, great. No, that's all from my side. Thank you so much, Florence." },
    { start: 153.27, speaker: "agent", text: "Thank you. Have a great day." },
  ],
};

const stephanie: Recording = {
  id: "clinic-stephanie",
  title: "Dental implant enquiry to booked consultation",
  label: "Demo call · fictional clinic and patient",
  audio: "/media/calls/clinic-stephanie-demo.mp3",
  duration: 98.5,
  language: "English",
  outcome: "Consultation booked",
  agentName: "Florence",
  prospectName: "Stephanie",
  summary:
    "Stephanie lost a tooth last week and wants to start this week. A consultation with Dr. Emily Carter at the downtown clinic was booked for Friday, 18 December, at 6:00 PM, with a text confirmation.",
  highlights: [
    { at: 0.6, title: "Says it's an AI, and the call is recorded", text: "An honest, compliant opening in the first sentence.", quote: "“This call is recorded for quality.”" },
    { at: 9.57, title: "Knows the enquiry already", text: "Brings up dental implants and the lost tooth from the form, then explains the first step.", quote: "“I see you mentioned you lost a tooth; is that right?”" },
    { at: 42.35, title: "Turns “Thursday or Friday” into an exact slot", text: "Picks up the urgency, then reads back doctor, branch, date and time.", quote: "“Friday, December 18, at 6:00 PM. Is that right?”" },
    { at: 61.85, title: "Confirms by text, and preps the patient", text: "Asks before texting the confirmation with a map link, and reminds her to bring X-rays.", quote: "“Please bring any old records or X-rays you have.”" },
    { at: 84.76, title: "Answers from the clinic's own information", text: "Gives the doctor's experience from the approved profile and leaves the rest to the consultation.", quote: "“Dr. Emily Carter is an implant dentist with 14 years' experience.”" },
  ],
  transcript: [
    { start: 0.6, speaker: "agent", text: "Hi, this is Florence, Sereva Clinic's AI assistant. This call is recorded for quality. Am I speaking with Stephanie?" },
    { start: 7.4, speaker: "prospect", text: "Yes, this is Stephanie." },
    { start: 9.57, speaker: "agent", text: "Thanks, Stephanie. You'd inquired with us about dental implants. Is this a good time for 2 minutes?" },
    { start: 15.34, speaker: "prospect", text: "Yes, sure. Go ahead." },
    { start: 17.71, speaker: "agent", text: "Great. We see a lot of patients for implants, and it starts with a short consultation and scan with our implant specialist. I see you mentioned you lost a tooth; is that right?" },
    { start: 27.61, speaker: "prospect", text: "Yes, that's right. I lost a tooth last week, and I'd like to get it sorted soon." },
    { start: 33.47, speaker: "agent", text: "I understand. How soon were you hoping to get started?" },
    { start: 36.76, speaker: "prospect", text: "As soon as possible, ideally this week. Thursday or Friday would work for me." },
    { start: 42.35, speaker: "agent", text: "Sure, Friday could work. What time would suit you?" },
    { start: 45.5, speaker: "prospect", text: "My mornings are full of meetings, so evening is better. Around 6 o'clock would be perfect." },
    { start: 51.97, speaker: "agent", text: "Sure. Just to confirm, a consultation with Dr. Carter at our downtown clinic on Friday, December 18, at 6:00 PM. Is that right?" },
    { start: 59.47, speaker: "prospect", text: "Yes, that's perfect." },
    { start: 61.85, speaker: "agent", text: "Great. I'll text the confirmation to this number, with the address and a map link. Is that okay?" },
    { start: 67.4, speaker: "prospect", text: "Yes, please. That works." },
    { start: 69.68, speaker: "agent", text: "Perfect. You're booked. You'll get the text confirmation shortly. Please bring any old records or X-rays you have. Do you have any questions for me?" },
    { start: 78.46, speaker: "prospect", text: "Just one. Could you tell me a little about the doctor? How experienced is she with implants?" },
    { start: 84.76, speaker: "agent", text: "Of course. Dr. Emily Carter is an implant dentist with 14 years' experience. The doctor can tell you more at your consultation. Anything else?" },
    { start: 93.39, speaker: "prospect", text: "No, that's all. Thank you so much, Florence." },
    { start: 97.23, speaker: "agent", text: "Thank you. Have a great day." },
  ],
};

export const SOLUTIONS: Solution[] = [
  {
    slug: "real-estate",
    path: "/solutions/voice-agent/real-estate",
    status: "live",
    product: "RIMARC Voice",
    industry: "Real estate",
    cardTitle: "AI voice agent for real estate",
    cardText: "Calls every property enquiry within a minute, qualifies the buyer and books the site visit or video call.",
    heroTitle: "Every property enquiry called within a minute.",
    heroText:
      "RIMARC Voice calls new leads from your ads and website, confirms what they're looking for, answers from verified project facts and books a meeting with your advisor.",
    pains: [
      { title: "Leads go cold overnight", text: "An enquiry at 7 PM often waits until morning. By then the buyer has spoken to someone else." },
      { title: "Advisors repeat the same first call", text: "Budget, unit type, timeline: every lead needs the same questions before a real conversation starts." },
      { title: "Notes get lost", text: "What the buyer said on the first call rarely reaches the advisor who meets them." },
    ],
    recordings: [raghav],
    video: { src: "/media/rimarc-voice-product-video.mp4", poster: "/media/rimarc-voice-real-estate-poster.jpg", length: "3 min" },
    useCase: {
      pdf: "/media/use-cases/rimarc-voice-real-estate-use-case.pdf",
      title: "RIMARC Voice for Real Estate",
      pages: 11,
      inside: ["Who it's built for and where leads drop out", "The 8 steps from enquiry to booked meeting", "Revenue impact, with a worked example", "UAE and India calling rules, timeline and pricing"],
    },
    feature: {
      tagline: "Every property enquiry called within a minute, qualified and booked with your advisor.",
      points: ["Calls in English, Hindi and Hinglish", "Books video calls and site visits", "Advisor briefed before the meeting"],
      accent: "orange",
      flow: ["Meta ad enquiry", "Called in 1 min", "Meeting booked"],
    },
    upcoming: [
      { id: "re-hinglish", title: "Prospect switches to Hinglish", note: "Recording coming soon" },
      { id: "re-busy", title: "Busy prospect asks for a callback", note: "Recording coming soon" },
    ],
  },
  {
    slug: "healthcare",
    path: "/solutions/voice-agent/healthcare",
    status: "live",
    product: "RIMARC Voice",
    industry: "Clinics",
    cardTitle: "AI voice agent for clinics",
    cardText: "Calls every patient enquiry within a minute, answers from your clinic's information and books the consultation.",
    heroTitle: "Every patient enquiry turned into a booked consultation.",
    heroText:
      "RIMARC Voice calls new patient enquiries within a minute, answers from your clinic's approved information, books the consultation and calls again before the visit. It never gives medical advice.",
    pains: [
      { title: "Paid enquiries wait", text: "Healthcare practices take about 2 hours to call a new lead back. By then, patients have called another clinic." },
      { title: "The front desk is stretched", text: "Walk-ins, billing and phones come first, so evening and weekend enquiries wait." },
      { title: "Booked patients don't show", text: "Each missed consultation costs you a slot and, often, a patient." },
    ],
    recordings: [stephanie],
    upcoming: [
      { id: "hc-reminder", title: "Reminder call the day before the visit", note: "Recording coming soon" },
      { id: "hc-later", title: "Patient asks to be called back later", note: "Recording coming soon" },
    ],
    video: { src: "/media/rimarc-voice-clinics-video.mp4", poster: "/media/rimarc-voice-clinics-video-poster.jpg", length: "4 min" },
    useCase: {
      pdf: "/media/use-cases/rimarc-voice-clinics-use-case.pdf",
      title: "RIMARC Voice for Clinics",
      pages: 12,
      inside: ["Built for IVF, dental, hair and skin clinics", "The 9 steps from enquiry to booked consultation", "Revenue impact, with an illustrative IVF clinic", "HIPAA mode for US clinics, timeline and pricing"],
    },
    feature: {
      tagline: "Every patient enquiry called within a minute, answered from your clinic's information and booked.",
      points: ["Never gives medical advice", "Reminder calls cut no-shows", "HIPAA mode for US clinics"],
      accent: "violet",
      flow: ["Google ad enquiry", "Called in 1 min", "Consultation booked"],
    },
  },
  {
    slug: "e-commerce",
    path: "/solutions/voice-agent/e-commerce",
    status: "soon",
    product: "RIMARC Voice",
    industry: "E-commerce",
    cardTitle: "AI voice agent for e-commerce",
    cardText: "Confirms orders, follows up on abandoned carts and answers common questions, in English, Hindi or Hinglish.",
    heroTitle: "Every order confirmed, every cart followed up.",
    heroText:
      "RIMARC Voice calls customers to confirm orders, follow up on abandoned carts and answer common questions, and logs every outcome for your team.",
    pains: [
      { title: "Unconfirmed orders", text: "Cash-on-delivery orders that are never confirmed lead to returns and wasted shipping." },
      { title: "Abandoned carts", text: "Most carts are left without a single personal follow-up." },
      { title: "Repetitive questions", text: "Your team answers the same delivery and product questions all day." },
    ],
    recordings: [],
    upcoming: [
      { id: "ec-confirm", title: "Customer confirms a cash-on-delivery order", note: "Recording coming soon" },
      { id: "ec-cart", title: "Abandoned cart follow-up", note: "Recording coming soon" },
    ],
  },
  {
    slug: "sales-intelligence",
    path: "/contact",
    status: "soon",
    product: "Sales intelligence",
    industry: "All sales teams",
    cardTitle: "Sales intelligence",
    cardText: "Insights from every sales conversation, so your team knows what to say next.",
    heroTitle: "",
    heroText: "",
    pains: [],
    recordings: [],
    upcoming: [],
  },
];

export const FEATURED_SOLUTIONS = SOLUTIONS.filter((s) => s.feature);
export const LIVE_SOLUTIONS = SOLUTIONS.filter((s) => s.status === "live");
export const solutionByPath = (path: string) => SOLUTIONS.find((s) => s.path === path);
