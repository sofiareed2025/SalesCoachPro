import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { db } from "./db";
import { 
  objections, 
  insertObjectionSchema,
  interactiveScenarios,
  scenarioSteps,
  scenarioChoices,
  interactiveScenarioSessions,
  insertInteractiveScenarioSessionSchema,
  teleprompterSessions,
  insertTeleprompterSessionSchema,
  teleprompterTemplates,
  insertTeleprompterTemplateSchema,
  teleprompterQuickPhrases,
  insertTeleprompterQuickPhraseSchema,
  journalEntries,
  insertJournalEntrySchema
} from "@shared/schema";
import { eq } from "drizzle-orm";

export async function registerRoutes(app: Express): Promise<Server> {
  // Objections API routes
  
  // GET /api/objections - Get all objections with optional filters
  app.get("/api/objections", async (req, res) => {
    try {
      const { industry, category, difficulty } = req.query;
      
      let query = db.select().from(objections);
      
      // Apply filters if provided
      if (industry) {
        query = query.where(eq(objections.industry, industry as string)) as any;
      }
      
      const results = await query;
      
      // Additional client-side filtering for category and difficulty
      let filteredResults = results;
      if (category && category !== "All") {
        filteredResults = filteredResults.filter(obj => obj.category === category);
      }
      if (difficulty && difficulty !== "All") {
        filteredResults = filteredResults.filter(obj => obj.difficulty === parseInt(difficulty as string));
      }
      
      res.json(filteredResults);
    } catch (error) {
      console.error("Error fetching objections:", error);
      res.status(500).json({ error: "Failed to fetch objections" });
    }
  });
  
  // GET /api/objections/:id - Get a specific objection
  app.get("/api/objections/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const result = await db.select().from(objections).where(eq(objections.id, id));
      
      if (result.length === 0) {
        return res.status(404).json({ error: "Objection not found" });
      }
      
      res.json(result[0]);
    } catch (error) {
      console.error("Error fetching objection:", error);
      res.status(500).json({ error: "Failed to fetch objection" });
    }
  });
  
  // POST /api/objections - Create a new objection
  app.post("/api/objections", async (req, res) => {
    try {
      const validatedData = insertObjectionSchema.parse(req.body);
      const result = await db.insert(objections).values(validatedData).returning();
      res.status(201).json(result[0]);
    } catch (error) {
      console.error("Error creating objection:", error);
      res.status(400).json({ error: "Failed to create objection" });
    }
  });
  
  // POST /api/objections/bulk - Bulk import objections
  app.post("/api/objections/bulk", async (req, res) => {
    try {
      const objectionsData = req.body;
      
      if (!Array.isArray(objectionsData)) {
        return res.status(400).json({ error: "Request body must be an array" });
      }
      
      // Validate each objection
      const validatedObjections = objectionsData.map(obj => insertObjectionSchema.parse(obj));
      
      // Insert all objections
      const result = await db.insert(objections).values(validatedObjections).returning();
      
      res.status(201).json({
        message: `Successfully imported ${result.length} objections`,
        count: result.length
      });
    } catch (error) {
      console.error("Error bulk importing objections:", error);
      res.status(400).json({ error: "Failed to bulk import objections" });
    }
  });

  // Interactive Scenarios API routes
  
  // GET /api/interactive-scenarios - Get all interactive scenarios
  app.get("/api/interactive-scenarios", async (req, res) => {
    try {
      const { industry } = req.query;
      
      let query = db.select().from(interactiveScenarios);
      
      if (industry) {
        query = query.where(eq(interactiveScenarios.industry, industry as string)) as any;
      }
      
      const results = await query;
      res.json(results);
    } catch (error) {
      console.error("Error fetching interactive scenarios:", error);
      res.status(500).json({ error: "Failed to fetch interactive scenarios" });
    }
  });
  
  // GET /api/interactive-scenarios/:id - Get a specific scenario with its first step
  app.get("/api/interactive-scenarios/:id", async (req, res) => {
    try {
      const { id } = req.params;
      
      const [scenario] = await db.select()
        .from(interactiveScenarios)
        .where(eq(interactiveScenarios.id, id));
      
      if (!scenario) {
        return res.status(404).json({ error: "Scenario not found" });
      }
      
      // Get the first step (stepNumber = 1)
      const steps = await db.select()
        .from(scenarioSteps)
        .where(eq(scenarioSteps.scenarioId, id));
      
      const firstStep = steps.find(s => s.stepNumber === 1);
      
      if (!firstStep) {
        return res.status(404).json({ error: "No steps found for this scenario" });
      }
      
      // Get choices for the first step
      const choices = await db.select()
        .from(scenarioChoices)
        .where(eq(scenarioChoices.stepId, firstStep.id));
      
      res.json({
        scenario,
        currentStep: firstStep,
        choices
      });
    } catch (error) {
      console.error("Error fetching scenario details:", error);
      res.status(500).json({ error: "Failed to fetch scenario details" });
    }
  });
  
  // POST /api/interactive-scenarios/:id/start - Start a new session
  app.post("/api/interactive-scenarios/:id/start", async (req, res) => {
    try {
      const { id } = req.params;
      const userId = "mock-user-id"; // TODO: Get from session when auth is implemented
      
      // Get the first step
      const steps = await db.select()
        .from(scenarioSteps)
        .where(eq(scenarioSteps.scenarioId, id));
      
      const firstStep = steps.find(s => s.stepNumber === 1);
      
      if (!firstStep) {
        return res.status(404).json({ error: "No steps found for this scenario" });
      }
      
      // Create a new session
      const [session] = await db.insert(interactiveScenarioSessions).values({
        userId,
        scenarioId: id,
        currentStepId: firstStep.id,
        totalScore: 0,
        pathTaken: [],
        completed: false
      }).returning();
      
      // Get choices for the first step
      const choices = await db.select()
        .from(scenarioChoices)
        .where(eq(scenarioChoices.stepId, firstStep.id));
      
      res.json({
        sessionId: session.id,
        currentStep: firstStep,
        choices,
        totalScore: 0
      });
    } catch (error) {
      console.error("Error starting scenario session:", error);
      res.status(500).json({ error: "Failed to start scenario session" });
    }
  });
  
  // POST /api/interactive-scenarios/sessions/:sessionId/choose - Make a choice
  app.post("/api/interactive-scenarios/sessions/:sessionId/choose", async (req, res) => {
    try {
      const { sessionId } = req.params;
      const { choiceId } = req.body;
      
      // Get the current session
      const [session] = await db.select()
        .from(interactiveScenarioSessions)
        .where(eq(interactiveScenarioSessions.id, sessionId));
      
      if (!session) {
        return res.status(404).json({ error: "Session not found" });
      }
      
      // Get the choice
      const [choice] = await db.select()
        .from(scenarioChoices)
        .where(eq(scenarioChoices.id, choiceId));
      
      if (!choice) {
        return res.status(404).json({ error: "Choice not found" });
      }
      
      // Update score and path
      const newScore = (session.totalScore || 0) + choice.points;
      const pathTaken = (session.pathTaken as any[]) || [];
      pathTaken.push(choiceId);
      
      // Get the next step
      let nextStep = null;
      let nextChoices: any[] = [];
      let isComplete = false;
      
      if (choice.nextStepId) {
        [nextStep] = await db.select()
          .from(scenarioSteps)
          .where(eq(scenarioSteps.id, choice.nextStepId));
        
        if (nextStep && !nextStep.isEndingStep) {
          nextChoices = await db.select()
            .from(scenarioChoices)
            .where(eq(scenarioChoices.stepId, nextStep.id));
        } else if (nextStep && nextStep.isEndingStep) {
          isComplete = true;
        }
      } else {
        isComplete = true;
      }
      
      // Update session
      await db.update(interactiveScenarioSessions)
        .set({
          currentStepId: nextStep?.id || session.currentStepId,
          totalScore: newScore,
          pathTaken: pathTaken as any,
          completed: isComplete,
          completedAt: isComplete ? new Date() : null
        })
        .where(eq(interactiveScenarioSessions.id, sessionId));
      
      // Get scenario for max score
      const [scenario] = await db.select()
        .from(interactiveScenarios)
        .where(eq(interactiveScenarios.id, session.scenarioId));
      
      res.json({
        isComplete,
        currentStep: nextStep,
        choices: nextChoices,
        totalScore: newScore,
        maxScore: scenario?.maxScore || 2215,
        pointsEarned: choice.points
      });
    } catch (error) {
      console.error("Error processing choice:", error);
      res.status(500).json({ error: "Failed to process choice" });
    }
  });

  // Teleprompter API routes
  
  // POST /api/teleprompter/sessions - Create a new teleprompter session
  app.post("/api/teleprompter/sessions", async (req, res) => {
    try {
      const validatedData = insertTeleprompterSessionSchema.parse(req.body);
      const result = await db.insert(teleprompterSessions).values({
        ...validatedData,
        userId: "mock-user-id" // todo: replace with actual user from session
      }).returning();
      res.status(201).json(result[0]);
    } catch (error) {
      console.error("Error creating teleprompter session:", error);
      res.status(400).json({ error: "Failed to create session" });
    }
  });
  
  // GET /api/teleprompter/sessions - Get user's call history
  app.get("/api/teleprompter/sessions", async (req, res) => {
    try {
      const { limit } = req.query;
      let query = db.select().from(teleprompterSessions)
        .orderBy(teleprompterSessions.createdAt);
      
      const results = await query;
      
      // Apply limit if provided
      const limitedResults = limit ? results.slice(0, parseInt(limit as string)) : results;
      
      res.json(limitedResults);
    } catch (error) {
      console.error("Error fetching teleprompter sessions:", error);
      res.status(500).json({ error: "Failed to fetch sessions" });
    }
  });
  
  // GET /api/teleprompter/sessions/:id - Get specific session
  app.get("/api/teleprompter/sessions/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const [result] = await db.select()
        .from(teleprompterSessions)
        .where(eq(teleprompterSessions.id, id));
      
      if (!result) {
        return res.status(404).json({ error: "Session not found" });
      }
      
      res.json(result);
    } catch (error) {
      console.error("Error fetching teleprompter session:", error);
      res.status(500).json({ error: "Failed to fetch session" });
    }
  });
  
  // PATCH /api/teleprompter/sessions/:id - Update session
  app.patch("/api/teleprompter/sessions/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const updateData = req.body;
      
      const [result] = await db.update(teleprompterSessions)
        .set(updateData)
        .where(eq(teleprompterSessions.id, id))
        .returning();
      
      if (!result) {
        return res.status(404).json({ error: "Session not found" });
      }
      
      res.json(result);
    } catch (error) {
      console.error("Error updating teleprompter session:", error);
      res.status(400).json({ error: "Failed to update session" });
    }
  });
  
  // POST /api/teleprompter/sessions/:id/complete - Complete session and generate AI summary
  app.post("/api/teleprompter/sessions/:id/complete", async (req, res) => {
    try {
      const { id } = req.params;
      const { saveToJournal } = req.body;
      
      // Get the session
      const [session] = await db.select()
        .from(teleprompterSessions)
        .where(eq(teleprompterSessions.id, id));
      
      if (!session) {
        return res.status(404).json({ error: "Session not found" });
      }
      
      // Generate AI summary (mock for now - todo: integrate with OpenAI)
      const aiSummary = {
        keyTopics: ["Product pricing", "Timeline expectations", "Budget constraints"],
        actionItems: ["Send proposal by Friday", "Schedule follow-up call", "Prepare ROI analysis"],
        promisesMade: ["Will include custom integration in quote", "24-hour response time guarantee"],
        nextSteps: "Follow up with detailed proposal within 48 hours. Address budget concerns with flexible payment options."
      };
      
      // Update session as completed
      const [updatedSession] = await db.update(teleprompterSessions)
        .set({
          completedAt: new Date(),
          savedToJournal: saveToJournal || false
        })
        .where(eq(teleprompterSessions.id, id))
        .returning();
      
      // If saving to journal, create journal entry (only if user is logged in)
      if (saveToJournal && session.userId) {
        const journalContent = `Call with ${session.contactName || "Contact"} (${session.contactCompany || "Company"})

Duration: ${Math.floor((session.callDuration || 0) / 60)} minutes
Outcome: ${session.callOutcome || "Not specified"}

Context:
${session.callContext || "No context provided"}

Notes:
${session.notes || "No notes taken"}

AI Summary:
Key Topics: ${aiSummary.keyTopics.join(", ")}
Action Items: ${aiSummary.actionItems.join(", ")}
Promises Made: ${aiSummary.promisesMade.join(", ")}
Next Steps: ${aiSummary.nextSteps}`;

        await db.insert(journalEntries).values({
          userId: session.userId,
          title: `Call: ${session.contactName || "Contact"} - ${new Date().toLocaleDateString()}`,
          content: journalContent,
          tags: ["teleprompter-call", session.callOutcome?.toLowerCase() || "call"]
        });
      }
      
      res.json({
        session: updatedSession,
        aiSummary
      });
    } catch (error) {
      console.error("Error completing teleprompter session:", error);
      res.status(500).json({ error: "Failed to complete session" });
    }
  });
  
  // POST /api/teleprompter/suggestions - Generate AI suggestions
  app.post("/api/teleprompter/suggestions", async (req, res) => {
    try {
      const { contactName, contactTitle, contactCompany, callContext, goals, topics } = req.body;
      
      // Mock AI suggestions (todo: integrate with OpenAI)
      const suggestions = {
        talkingPoints: [
          `Ask ${contactName} about their current challenges with ${topics?.[0] || "their business"}`,
          `Highlight how our solution addresses ${contactCompany}'s specific industry needs`,
          "Share relevant case study from similar company",
          "Discuss ROI timeline and expected outcomes",
          "Address potential objections proactively"
        ],
        followUpQuestions: [
          "What's your timeline for making a decision?",
          "Who else needs to be involved in this conversation?",
          "What would success look like for you in 6 months?",
          "Are there any budget constraints we should be aware of?",
          "What's your biggest concern about moving forward?"
        ],
        keyObjections: [
          "Price concerns",
          "Timeline/urgency",
          "Comparison to competitors",
          "Implementation complexity"
        ]
      };
      
      res.json(suggestions);
    } catch (error) {
      console.error("Error generating suggestions:", error);
      res.status(500).json({ error: "Failed to generate suggestions" });
    }
  });
  
  // POST /api/teleprompter/person-search - Search for person profile
  app.post("/api/teleprompter/person-search", async (req, res) => {
    try {
      const { name } = req.body;
      
      // Mock person data (todo: integrate with actual CRM/database)
      const mockPerson = {
        name: name || "John Smith",
        title: "VP of Sales",
        company: "Acme Corporation",
        linkedin: "https://linkedin.com/in/johnsmith",
        lastMeeting: "2025-10-15",
        topicsDiscussed: ["Pricing", "Integration options", "Timeline"],
        promisesMade: ["Send proposal by end of week", "Follow up on API documentation"],
        companyInfo: {
          industry: "Software",
          size: "500-1000 employees",
          recentNews: "Announced Series B funding round of $50M"
        }
      };
      
      res.json(mockPerson);
    } catch (error) {
      console.error("Error searching for person:", error);
      res.status(500).json({ error: "Failed to search for person" });
    }
  });
  
  // GET /api/teleprompter/templates - Get templates
  app.get("/api/teleprompter/templates", async (req, res) => {
    try {
      const { industry, templateType } = req.query;
      
      let query = db.select().from(teleprompterTemplates);
      const results = await query;
      
      // Client-side filtering
      let filtered = results;
      if (industry) {
        filtered = filtered.filter(t => !t.industry || t.industry === industry);
      }
      if (templateType) {
        filtered = filtered.filter(t => t.templateType === templateType);
      }
      
      res.json(filtered);
    } catch (error) {
      console.error("Error fetching templates:", error);
      res.status(500).json({ error: "Failed to fetch templates" });
    }
  });
  
  // POST /api/teleprompter/templates - Create custom template
  app.post("/api/teleprompter/templates", async (req, res) => {
    try {
      const validatedData = insertTeleprompterTemplateSchema.parse(req.body);
      const result = await db.insert(teleprompterTemplates).values({
        ...validatedData,
        userId: "mock-user-id" // todo: replace with actual user
      }).returning();
      res.status(201).json(result[0]);
    } catch (error) {
      console.error("Error creating template:", error);
      res.status(400).json({ error: "Failed to create template" });
    }
  });
  
  // GET /api/teleprompter/quick-phrases - Get quick phrases
  app.get("/api/teleprompter/quick-phrases", async (req, res) => {
    try {
      const { category } = req.query;
      
      let query = db.select().from(teleprompterQuickPhrases)
        .orderBy(teleprompterQuickPhrases.timesUsed);
      const results = await query;
      
      // Filter by category if provided
      const filtered = category 
        ? results.filter(p => p.category === category)
        : results;
      
      res.json(filtered);
    } catch (error) {
      console.error("Error fetching quick phrases:", error);
      res.status(500).json({ error: "Failed to fetch quick phrases" });
    }
  });
  
  // POST /api/teleprompter/quick-phrases - Create quick phrase
  app.post("/api/teleprompter/quick-phrases", async (req, res) => {
    try {
      const validatedData = insertTeleprompterQuickPhraseSchema.parse(req.body);
      const result = await db.insert(teleprompterQuickPhrases).values({
        ...validatedData,
        userId: "mock-user-id" // todo: replace with actual user
      }).returning();
      res.status(201).json(result[0]);
    } catch (error) {
      console.error("Error creating quick phrase:", error);
      res.status(400).json({ error: "Failed to create quick phrase" });
    }
  });
  
  // PATCH /api/teleprompter/quick-phrases/:id - Update quick phrase
  app.patch("/api/teleprompter/quick-phrases/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const updateData = req.body;
      
      const [result] = await db.update(teleprompterQuickPhrases)
        .set(updateData)
        .where(eq(teleprompterQuickPhrases.id, id))
        .returning();
      
      if (!result) {
        return res.status(404).json({ error: "Quick phrase not found" });
      }
      
      res.json(result);
    } catch (error) {
      console.error("Error updating quick phrase:", error);
      res.status(400).json({ error: "Failed to update quick phrase" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
