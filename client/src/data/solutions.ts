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
};

const raghav: Recording = {
  id: "real-estate-raghav",
  title: "Exploring investor to booked Google Meet",
  label: "Demo call · fictional project and prospect",
  audio: "/media/calls/real-estate-raghav.mp3",
  duration: 164.8,
  language: "English",
  outcome: "Meeting booked",
  agentName: "Florence",
  prospectName: "Raghav",
  summary:
    "Raghav confirmed his interest in a 3-bedroom unit at The Larkspur Towers for investment. A Google Meet was booked for Sunday, 6 December, at 10:00 AM IST.",
  highlights: [
    {
      at: 19.85,
      title: "Starts with the form details",
      text: "Confirms the project, location, unit and purpose instead of asking again.",
      quote: "“Looking at a 3-bedroom for investment. Is that right?”",
    },
    {
      at: 71.28,
      title: "Turns “maybe Sunday” into an exact slot",
      text: "Narrows a vague window to two options, then reads back the exact date.",
      quote: "“Sunday, the 6th of December, at 10:00 AM?”",
    },
    {
      at: 106.98,
      title: "Spells the email back to be sure",
      text: "Checks every letter before the invite goes out.",
      quote: "“Is it R-A-G-H-A-V at gmail dot com?”",
    },
    {
      at: 127.56,
      title: "Misheard once, then corrected itself",
      text: "Raghav pushes back, and Florence answers the question he actually asked.",
      quote: "“Ah, okay. The Google Meet link will be sent to your email shortly.”",
    },
  ],
  transcript: [
    { start: 1.38, speaker: "prospect", text: "Hello." },
    { start: 2.81, speaker: "agent", text: "Hi, this is Florence, an AI assistant calling on behalf of Elvaris Group. This call is recorded for quality. Am I speaking with Raghav?" },
    { start: 11.52, speaker: "prospect", text: "Yes, Raghav online." },
    { start: 14.27, speaker: "agent", text: "Thanks, Raghav. Do you have 2 minutes?" },
    { start: 17.46, speaker: "prospect", text: "Yes, sure." },
    { start: 19.85, speaker: "agent", text: "Great. You'd inquired about the Larkspur Towers in Downtown Dubai. I see you're based in India. Looking at a 3-bedroom for investment. Is that right?" },
    { start: 28.98, speaker: "prospect", text: "That's correct." },
    { start: 31.25, speaker: "agent", text: "Perfect. The Larkspur Towers is a new residential project by Elvaris Group in Downtown Dubai. Two towers with a rooftop sky lounge, about 5 minutes from Burj Khalifa and Dubai Mall. For a 3-bedroom, you'd have Burj Khalifa views and a full spa floor with sauna and steam rooms. Are you looking to buy soon, or just exploring for now?" },
    { start: 52.8, speaker: "prospect", text: "I'm exploring at the moment." },
    { start: 55.97, speaker: "agent", text: "Sure. The best next step is a quick Google Meet with our property advisor. They'll take you through the project and what it offers, the unit and floor plans, and the investment potential of this location. What day and time would suit you best?" },
    { start: 71.28, speaker: "prospect", text: "Uh, maybe I'm available coming Sunday." },
    { start: 76.19, speaker: "agent", text: "Sure. What time on Sunday would work for you?" },
    { start: 79.8, speaker: "prospect", text: "Uh, anytime between 10, 12 in the morning." },
    { start: 84.29, speaker: "agent", text: "Sure. Would 10:00 AM or 12:00 PM be better on Sunday?" },
    { start: 88.8, speaker: "prospect", text: "10:00 AM should be fine." },
    { start: 91.79, speaker: "agent", text: "Just to confirm, a Google Meet on Sunday, the 6th of December, at 10:00 AM? Is that right?" },
    { start: 98.28, speaker: "prospect", text: "That's correct." },
    { start: 100.97, speaker: "agent", text: "Perfect. The Google Meet link will come to your email. Do you have any questions for me?" },
    { start: 106.98, speaker: "prospect", text: "Uh, do you have my email ID with you?" },
    { start: 110.15, speaker: "agent", text: "Yes, I have raghav@gmail.com. I'll send the Google Meet link to your email. Is it R-A-G-H-A-V at gmail dot com?" },
    { start: 119.58, speaker: "prospect", text: "That's correct." },
    { start: 121.91, speaker: "agent", text: "Perfect. The Google Meet link will come to your email. Do you have any questions for me?" },
    { start: 127.56, speaker: "prospect", text: "Yeah, and by when will I be able to get the Google Meet link?" },
    { start: 133.01, speaker: "agent", text: "Handover is planned for the 4th quarter of 2028. Our advisor will take you through the meeting details and timing. Anything else?" },
    { start: 141.72, speaker: "prospect", text: "No, I didn't ask for the handover. I wanted to know by when can I get the meeting invite link on my email." },
    { start: 149.21, speaker: "agent", text: "Ah, okay. The Google Meet link will be sent to your email shortly after we finish this call. Our advisor will also give you a quick call beforehand to confirm. Anything else?" },
    { start: 160.2, speaker: "prospect", text: "Oh, no, that's it. Thank you." },
    { start: 163.31, speaker: "agent", text: "Thank you. Have a great day." },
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
    industry: "Healthcare",
    cardTitle: "AI voice agent for healthcare",
    cardText: "Calls patient enquiries back fast and books the right appointment at a time that suits them.",
    heroTitle: "Every patient enquiry answered, every slot confirmed.",
    heroText:
      "RIMARC Voice calls new patient enquiries, books the right appointment at a time that suits them and confirms it, so your front desk can focus on the patients in front of them.",
    pains: [
      { title: "Missed enquiries", text: "When the front desk is busy, callbacks slip and patients book elsewhere." },
      { title: "No-shows", text: "Appointments without a confirmation or reminder leave empty slots in the day." },
      { title: "Busy front desk", text: "Staff spend hours on routine scheduling calls instead of patient care." },
    ],
    recordings: [],
    upcoming: [
      { id: "hc-booking", title: "New patient books a consultation", note: "Recording coming soon" },
      { id: "hc-reschedule", title: "Patient reschedules an appointment", note: "Recording coming soon" },
    ],
  },
  {
    slug: "e-commerce",
    path: "/solutions/voice-agent/e-commerce",
    status: "live",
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

export const LIVE_SOLUTIONS = SOLUTIONS.filter((s) => s.status === "live");
export const solutionByPath = (path: string) => SOLUTIONS.find((s) => s.path === path);
