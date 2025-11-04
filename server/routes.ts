import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { db } from "./db";
import { objections, insertObjectionSchema } from "@shared/schema";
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

  const httpServer = createServer(app);

  return httpServer;
}
