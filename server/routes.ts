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
  insertInteractiveScenarioSessionSchema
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

  const httpServer = createServer(app);

  return httpServer;
}
