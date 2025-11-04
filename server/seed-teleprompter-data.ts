import { db } from "./db";
import { teleprompterTemplates, teleprompterQuickPhrases } from "@shared/schema";

async function seedTeleprompterData() {
  console.log("Seeding teleprompter templates...");
  
  const templates = [
    {
      title: "Cold Call Opener - General",
      industry: null,
      templateType: "cold_call",
      content: `Hi [Name], this is [Your Name] from [Company]. How are you today?

I know you're busy, so I'll be brief. The reason I'm calling is that we help [industry] companies like yours [key benefit].

I was hoping to ask you a few quick questions to see if this might be relevant for [Company Name]. Do you have 2 minutes?`,
      isDefault: true,
      userId: null
    },
    {
      title: "Discovery Call Framework",
      industry: null,
      templateType: "discovery",
      content: `Thank you for taking the time to meet with me today.

To make sure we use your time effectively, I'd like to start by understanding:

1. What are your biggest challenges with [area]?
2. What have you tried so far?
3. What would success look like 6 months from now?
4. What's your timeline for making a decision?
5. Who else needs to be involved in this conversation?

[Take notes and adapt based on responses]`,
      isDefault: true,
      userId: null
    },
    {
      title: "Follow-up Call - After Demo",
      industry: null,
      templateType: "follow_up",
      content: `Hi [Name], thanks for taking my call.

I wanted to follow up on our demo last [day]. I know we covered a lot - what stood out most to you?

[Wait for response]

Great! And were there any concerns or questions that came up after we spoke?

[Address concerns]

Based on what you've shared, I think the next step would be [specific action]. Does that work for you?`,
      isDefault: true,
      userId: null
    },
    {
      title: "Demo Presentation",
      industry: null,
      templateType: "demo",
      content: `Welcome! Before I jump into the demo, let me quickly recap what we'll cover today:

1. How [Product] solves [specific problem you identified]
2. The exact features that address your [pain point]
3. ROI and timeline expectations
4. Next steps

I'll pause throughout for questions. Sound good?

[Begin demo, focusing on their specific needs]`,
      isDefault: true,
      userId: null
    },
    {
      title: "Closing Script - Trial Close",
      industry: null,
      templateType: "closing",
      content: `Based on everything we've discussed, it sounds like [Product] could help you [achieve specific goal].

On a scale of 1-10, how confident are you that this solution would work for your team?

[If 8-10]: Great! What would it take to move forward?

[If 5-7]: I appreciate your honesty. What concerns are holding you back from a 9 or 10?

[If 1-4]: Help me understand - what would need to change for this to be a good fit?`,
      isDefault: true,
      userId: null
    },
    {
      title: "Real Estate - Listing Presentation",
      industry: "Real Estate",
      templateType: "demo",
      content: `Thank you for inviting me to present on listing your home.

I've prepared a comprehensive market analysis showing:
- Recent comparable sales in your neighborhood
- Current market conditions and trends
- My recommended listing price range
- My proven marketing strategy

Based on my research, I believe we can achieve [price range] within [timeframe].

Let me walk you through exactly how we'll get there...`,
      isDefault: true,
      userId: null
    }
  ];
  
  await db.insert(teleprompterTemplates).values(templates);
  console.log(`✅ Seeded ${templates.length} templates`);
  
  console.log("Seeding quick phrases...");
  
  const quickPhrases = [
    // Openers
    { phrase: "Thanks for taking my call today.", category: "opener", isFavorite: false, timesUsed: 0, userId: null },
    { phrase: "I really appreciate your time.", category: "opener", isFavorite: false, timesUsed: 0, userId: null },
    { phrase: "How have you been since we last spoke?", category: "opener", isFavorite: false, timesUsed: 0, userId: null },
    
    // Transitions
    { phrase: "That's a great question. Let me explain...", category: "transition", isFavorite: false, timesUsed: 0, userId: null },
    { phrase: "I'm glad you brought that up.", category: "transition", isFavorite: false, timesUsed: 0, userId: null },
    { phrase: "Before we move on, let me make sure I understand...", category: "transition", isFavorite: false, timesUsed: 0, userId: null },
    { phrase: "That brings me to an important point...", category: "transition", isFavorite: false, timesUsed: 0, userId: null },
    
    // Objection Responses
    { phrase: "I completely understand your concern. Many of our clients felt the same way before...", category: "objection_response", isFavorite: true, timesUsed: 0, userId: null },
    { phrase: "That's actually one of the reasons why our clients love us. Let me show you...", category: "objection_response", isFavorite: true, timesUsed: 0, userId: null },
    { phrase: "Help me understand what specifically concerns you about...", category: "objection_response", isFavorite: false, timesUsed: 0, userId: null },
    { phrase: "I appreciate you being upfront about that. Can I ask - is that your only concern?", category: "objection_response", isFavorite: false, timesUsed: 0, userId: null },
    
    // Closing
    { phrase: "Based on what you've shared, I think we're a great fit. Are you ready to move forward?", category: "closing", isFavorite: true, timesUsed: 0, userId: null },
    { phrase: "What questions do you still have before making a decision?", category: "closing", isFavorite: false, timesUsed: 0, userId: null },
    { phrase: "If we could address [concern], would you be ready to get started?", category: "closing", isFavorite: true, timesUsed: 0, userId: null },
    { phrase: "I'd love to have you as a client. What are your thoughts?", category: "closing", isFavorite: false, timesUsed: 0, userId: null },
    
    // Follow-up
    { phrase: "Let me send you a follow-up email with all the details we discussed.", category: "follow_up", isFavorite: false, timesUsed: 0, userId: null },
    { phrase: "When would be a good time to reconnect next week?", category: "follow_up", isFavorite: false, timesUsed: 0, userId: null },
    { phrase: "I'll put together a proposal and have it to you by [date].", category: "follow_up", isFavorite: false, timesUsed: 0, userId: null }
  ];
  
  await db.insert(teleprompterQuickPhrases).values(quickPhrases);
  console.log(`✅ Seeded ${quickPhrases.length} quick phrases`);
  
  console.log("Teleprompter data seeding complete!");
}

seedTeleprompterData()
  .then(() => {
    console.log("✅ Seeding successful");
    process.exit(0);
  })
  .catch((error) => {
    console.error("❌ Seeding failed:", error);
    process.exit(1);
  });
