import { db } from "./db";
import { objections } from "@shared/schema";

// Insurance objections
const insuranceObjections = [
  {
    id: "INS-001",
    category: "Life Insurance",
    industry: "Insurance",
    objection: "I don't think I need life insurance right now.",
    buyerMindset: "Complacent, short-term thinker",
    nlpTechnique: "Future Pacing + Reframing",
    nlpResponse:
      "I understand… [pause, calm tone] …Let's look at how securing it now protects your family in the future [slow, reassuring tone] …You'll feel confident knowing they're covered [assured tone].",
    roleplayPrompt: "Calm, reassuring tone, slow pace, emphasize long-term security.",
    difficulty: 2,
    emotionTone: "Cautious",
    salesStage: "Prospecting",
    tags: ["life insurance", "future planning", "security"],
  },
  {
    id: "INS-002",
    category: "Life Insurance",
    industry: "Insurance",
    objection: "Life insurance is too expensive.",
    buyerMindset: "Financially cautious",
    nlpTechnique: "Anchoring + Transparency",
    nlpResponse:
      "That's understandable… [pause, calm tone] …Let me show how small monthly payments provide big coverage [slow, structured tone] …You'll feel confident about the value you're getting [assured tone].",
    roleplayPrompt: "Calm, structured tone, slow pace, emphasize value and affordability.",
    difficulty: 2,
    emotionTone: "Cautious",
    salesStage: "Presentation",
    tags: ["price", "affordability", "value"],
  },
  {
    id: "INS-003",
    category: "Health Insurance",
    industry: "Insurance",
    objection: "I'm healthy; I don't need insurance.",
    buyerMindset: "Optimistic, risk-averse blind spot",
    nlpTechnique: "Future Pacing + Risk Reframing",
    nlpResponse:
      "I hear you… [pause, calm tone] …Even healthy people face unexpected medical costs [slow, reassuring tone] …You'll feel secure knowing you're prepared [assured tone].",
    roleplayPrompt: "Calm, reassuring tone, slow pace, emphasize preparedness and security.",
    difficulty: 2,
    emotionTone: "Optimistic",
    salesStage: "Prospecting",
    tags: ["health", "prevention", "security"],
  },
  {
    id: "INS-004",
    category: "Health Insurance",
    industry: "Insurance",
    objection: "I don't want to deal with paperwork.",
    buyerMindset: "Overwhelmed, avoidance",
    nlpTechnique: "Anchoring Simplicity + Rapport",
    nlpResponse:
      "That makes sense… [pause, calm tone] …I'll handle all the paperwork for you [slow, structured tone] …You'll feel stress-free and confident [assured tone].",
    roleplayPrompt: "Calm, structured tone, slow pace, emphasize simplicity and support.",
    difficulty: 2,
    emotionTone: "Overwhelmed",
    salesStage: "Presentation",
    tags: ["paperwork", "simplicity", "support"],
  },
  {
    id: "INS-005",
    category: "Auto Insurance",
    industry: "Insurance",
    objection: "I can get cheaper rates elsewhere.",
    buyerMindset: "Comparative, skeptical",
    nlpTechnique: "Social Proof + Value Anchoring",
    nlpResponse:
      "I understand… [pause, calm tone] …Many clients found our coverage saved them money and hassle in the long run [slow, confident tone] …You'll feel confident choosing the best value [assured tone].",
    roleplayPrompt: "Confident, calm tone, slow pace, emphasize value and social proof.",
    difficulty: 3,
    emotionTone: "Skeptical",
    salesStage: "Presentation",
    tags: ["price", "comparison", "value"],
  },
];

// Financial Services objections
const financialObjections = [
  {
    id: "FIN-001",
    category: "Financial Services",
    industry: "Financial Services",
    objection: "I already have a financial advisor.",
    buyerMindset: "Loyal, cautious",
    nlpTechnique: "Rapport building + Reframing",
    nlpResponse:
      "I completely understand… [pause] Many of my best clients already had an advisor before we met. They found that a second perspective helped them see opportunities they were missing.",
    roleplayPrompt: "Warm, conversational tone. Match pace, build rapport before offering reframe.",
    difficulty: 3,
    emotionTone: "Cautious",
    salesStage: "Prospecting",
    tags: ["existing advisor", "second opinion", "opportunity"],
  },
  {
    id: "FIN-002",
    category: "Financial Services",
    industry: "Financial Services",
    objection: "I don't have enough money to invest right now.",
    buyerMindset: "Defensive, scarcity mindset",
    nlpTechnique: "Future pacing + Chunking down",
    nlpResponse:
      "I hear you… [pause] Even starting small can build long-term results. The key is beginning the habit, not the size of the investment.",
    roleplayPrompt: "Empathetic tone, slow pace to lower resistance and future pace benefits.",
    difficulty: 2,
    emotionTone: "Defensive",
    salesStage: "Prospecting",
    tags: ["budget", "small start", "habit"],
  },
  {
    id: "FIN-003",
    category: "Financial Services",
    industry: "Financial Services",
    objection: "I'm not interested in taking any risks.",
    buyerMindset: "Fearful, security-focused",
    nlpTechnique: "Reframing + Values alignment",
    nlpResponse:
      "That makes perfect sense… [pause] It's not about risk; it's about finding the right balance between safety and growth so your money supports your goals.",
    roleplayPrompt: "Reassuring, calm voice. Use downward inflection to create security.",
    difficulty: 2,
    emotionTone: "Fearful",
    salesStage: "Presentation",
    tags: ["risk", "safety", "balance"],
  },
];

// Direct Marketing MLM objections
const directMarketingObjections = [
  {
    id: "DS-001",
    category: "Product Sales",
    industry: "Direct Marketing MLM",
    objection: "I'm not confident in my ability to sell this product.",
    buyerMindset: "Insecure, hesitant",
    nlpTechnique: "Rapport + Confidence Anchoring",
    nlpResponse:
      "I understand… [pause, calm tone] …We'll guide you step by step with proven scripts and techniques [slow, structured tone] …You'll feel confident and prepared [assured tone].",
    roleplayPrompt: "Calm, structured tone, slow pace, emphasize confidence and preparation.",
    difficulty: 2,
    emotionTone: "Insecure",
    salesStage: "Prospecting",
    tags: ["confidence", "training", "support"],
  },
  {
    id: "DS-002",
    category: "Recruitment",
    industry: "Direct Marketing MLM",
    objection: "I'm worried I won't be able to recruit anyone.",
    buyerMindset: "Anxious, hesitant",
    nlpTechnique: "Rapport + Empowerment Anchoring",
    nlpResponse:
      "I hear you… [pause, calm tone] …We'll teach you simple, effective recruitment strategies [slow, structured tone] …You'll feel empowered and capable [assured tone].",
    roleplayPrompt: "Calm, structured tone, slow pace, emphasize empowerment and capability.",
    difficulty: 2,
    emotionTone: "Anxious",
    salesStage: "Prospecting",
    tags: ["recruitment", "strategy", "empowerment"],
  },
];

// Mortgage objections
const mortgageObjections = [
  {
    id: "MOR-001",
    category: "Mortgage/Lending",
    industry: "Mortgage",
    objection: "We're happy with our current lender.",
    buyerMindset: "Satisfied, risk-averse",
    classicResponse: "I understand. Can I show you a quick comparison that might save you money or time?",
    difficulty: 2,
    emotionTone: "Satisfied",
    salesStage: "Prospecting",
    tags: ["existing lender", "comparison", "savings"],
  },
  {
    id: "MOR-002",
    category: "Mortgage/Lending",
    industry: "Mortgage",
    objection: "The rates are too high.",
    buyerMindset: "Cost-conscious",
    classicResponse: "I hear you. Many clients find better options once we explore all available programs—may I show you?",
    difficulty: 2,
    emotionTone: "Concerned",
    salesStage: "Presentation",
    tags: ["rates", "programs", "options"],
  },
  {
    id: "MOR-003",
    category: "Mortgage/Lending",
    industry: "Mortgage",
    objection: "I need to think about it.",
    buyerMindset: "Indecisive",
    classicResponse: "Of course. What's your top concern that I can help clarify?",
    difficulty: 2,
    emotionTone: "Uncertain",
    salesStage: "Closing",
    tags: ["hesitation", "clarification", "concern"],
  },
];

// Medical/Pharmaceutical objections
const medicalObjections = [
  {
    id: "MED-001",
    category: "Routine Resistance",
    industry: "Medical/Pharmaceutical",
    objection: "I prefer to stick with the medications I'm already taking.",
    buyerMindset: "Cautious, routine-oriented",
    nlpTechnique: "Rapport building + Reframing",
    nlpResponse:
      "I completely understand—when something has worked for you, it feels safe to continue. Many patients felt the same until they discovered how small improvements could make their treatment even more effective.",
    roleplayPrompt:
      "Warm, reassuring tone. Validate comfort with routine before gently introducing benefits of change.",
    difficulty: 2,
    emotionTone: "Cautious",
    salesStage: "Presentation",
    tags: ["routine", "comfort", "change resistance"],
  },
  {
    id: "MED-002",
    category: "Trust",
    industry: "Medical/Pharmaceutical",
    objection: "I don't trust new drugs; they haven't been around long enough.",
    buyerMindset: "Skeptical, risk-averse",
    nlpTechnique: "Validation + Transparency framing",
    nlpResponse:
      "That's a smart concern. New doesn't always mean risky—each medication undergoes years of testing and strict review to ensure safety before reaching patients.",
    roleplayPrompt: "Use calm authority and factual tone to reduce fear while affirming caution.",
    difficulty: 3,
    emotionTone: "Skeptical",
    salesStage: "Prospecting",
    tags: ["trust", "new medication", "safety"],
  },
];

// Auto Sales objections
const autoSalesObjections = [
  {
    id: "AS-P-001",
    category: "Price",
    industry: "Auto Sales",
    objection: "The monthly payment is too high.",
    buyerMindset: "Budget-conscious, worried about affordability.",
    classicResponse: "We can explore financing options to lower your monthly payment.",
    modernResponse: "Absolutely — let's find a plan that fits comfortably into your budget.",
    hybridResponse: "I get it. We can adjust terms or consider alternative models to match your budget.",
    textRoleplayPrompt: "Mention payment concern. 'The monthly payment is too high.'",
    voiceRoleplayPrompt: "We're worried the monthly payment is more than we can handle.",
    difficulty: 2,
    emotionTone: "Cautious",
    salesStage: "Presentation",
    tags: ["price", "payment", "budget"],
  },
  {
    id: "AS-T-003",
    category: "Timing",
    industry: "Auto Sales",
    objection: "We want to wait until the end-of-year sales event.",
    buyerMindset: "Looking for deals and incentives.",
    classicResponse: "We can explore current specials and compare with upcoming events.",
    modernResponse: "Makes sense — we'll evaluate the best timing for maximum value.",
    hybridResponse: "I get it. Let's plan to take advantage of incentives without missing out on the right car now.",
    textRoleplayPrompt: "Mention timing concern. 'We'll wait for end-of-year deals.'",
    voiceRoleplayPrompt: "We're considering holding off for the sales event.",
    difficulty: 2,
    emotionTone: "Neutral",
    salesStage: "Prospecting",
    tags: ["timing", "sales event", "incentives"],
  },
];

// Solar Sales objections
const solarObjections = [
  {
    id: "SO-P-001",
    category: "Price",
    industry: "Solar",
    objection: "Solar panels are too expensive.",
    buyerMindset: "Focused on upfront cost, unaware of long-term savings and incentives.",
    classicResponse:
      "I understand — solar can seem like a big investment upfront. Many clients quickly see how incentives and energy savings make it pay off within a few years.",
    modernResponse:
      "Totally fair — upfront cost can shock people. But if we run the numbers, you'll see it actually saves thousands over time.",
    hybridResponse:
      "I get that — the sticker price can feel high. Factoring in tax credits, rebates, and energy savings, most homeowners see positive returns in 3–5 years. Want me to show you?",
    textRoleplayPrompt: "You're a homeowner worried about cost. Say: 'Solar panels are too expensive.'",
    voiceRoleplayPrompt: "Solar panels cost too much — I don't think I can afford that.",
    difficulty: 3,
    emotionTone: "Defensive",
    salesStage: "Presentation",
    tags: ["price", "ROI", "rebates", "incentives"],
  },
  {
    id: "SO-T-002",
    category: "Timing",
    industry: "Solar",
    objection: "I want to wait until next year to install.",
    buyerMindset: "Hesitant, postponing decision despite savings opportunities.",
    classicResponse: "That's reasonable. May I show you the savings you could miss by waiting?",
    modernResponse: "Waiting is fine, but delays cost money. Installing now locks in energy savings immediately.",
    hybridResponse:
      "I understand waiting. But each month you wait is extra cost. Let me show you the savings if we start now.",
    textRoleplayPrompt: "Act like a homeowner delaying decision. Say: 'I want to wait until next year.'",
    voiceRoleplayPrompt: "I'd rather wait until next year for solar installation.",
    difficulty: 3,
    emotionTone: "Neutral",
    salesStage: "Presentation",
    tags: ["timing", "delay", "savings"],
  },
];

// Real Estate objections
const realEstateObjections = [
  {
    id: "RE-P-001",
    category: "Price",
    industry: "Real Estate",
    objection: "Your commission seems too high.",
    buyerMindset: "Comparing with discount agents, unaware of full service value.",
    classicResponse:
      "I completely understand. Many sellers feel that way until they realize a skilled agent often nets them far more — even after commission.",
    modernResponse:
      "Totally fair — you can always find cheaper, but I don't do discount results. I get you more money for your home, faster. Want me to prove it?",
    hybridResponse:
      "I get that — and you're smart to ask. My commission reflects the full marketing and negotiation system that consistently sells homes 3–5% higher. Can I walk you through how that works?",
    textRoleplayPrompt:
      "You're a skeptical home seller comparing agents. Say: 'Your commission seems high — why should I pay that?'",
    voiceRoleplayPrompt: "Hmm, your commission seems a bit high. Why should I pay that much?",
    difficulty: 3,
    emotionTone: "Defensive",
    salesStage: "Closing",
    tags: ["price", "commission", "seller"],
  },
  {
    id: "RE-001",
    category: "Buyer",
    industry: "Real Estate",
    objection: "The price is too high.",
    buyerMindset: "Concerned about affordability and perceived value.",
    nlpTechnique: "Reframing + Embedded Commands",
    nlpResponse:
      "I understand… [pause, calm tone] …When you imagine living in this **home** [slow, emphasize 'home'] …and enjoying the lifestyle it offers [warm, reassuring tone] …you'll realize the true value beyond just the price [confident tone].",
    roleplayPrompt:
      "Speak slowly, pause after 'I understand', emphasize lifestyle and emotional benefits, confident finish.",
    difficulty: 2,
    emotionTone: "Concerned",
    salesStage: "Presentation",
    tags: ["price", "value", "lifestyle"],
  },
];

// Combine all objections
const allObjections = [
  ...insuranceObjections,
  ...financialObjections,
  ...directMarketingObjections,
  ...mortgageObjections,
  ...medicalObjections,
  ...autoSalesObjections,
  ...solarObjections,
  ...realEstateObjections,
];

export async function importObjections() {
  console.log(`Importing ${allObjections.length} objections...`);
  
  try {
    // Insert all objections
    await db.insert(objections).values(allObjections);
    console.log(`Successfully imported ${allObjections.length} objections!`);
  } catch (error) {
    console.error("Error importing objections:", error);
    throw error;
  }
}

// Run the import if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  importObjections()
    .then(() => {
      console.log("Import complete!");
      process.exit(0);
    })
    .catch((error) => {
      console.error("Import failed:", error);
      process.exit(1);
    });
}
