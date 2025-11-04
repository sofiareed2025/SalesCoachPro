import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Industry types
export const industryTypes = [
  "Auto Sales",
  "Mortgage",
  "Direct Marketing MLM",
  "Financial Services",
  "Insurance",
  "Medical/Pharmaceutical",
  "Real Estate",
  "Solar"
] as const;

export type Industry = typeof industryTypes[number];

// User profiles with industry selection
export const userProfiles = pgTable("user_profiles", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  industry: text("industry").notNull(),
  yearsExperience: integer("years_experience"),
  goals: text("goals").array(),
  completedOnboarding: boolean("completed_onboarding").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertUserProfileSchema = createInsertSchema(userProfiles).omit({
  id: true,
  createdAt: true,
});

export type InsertUserProfile = z.infer<typeof insertUserProfileSchema>;
export type UserProfile = typeof userProfiles.$inferSelect;

// AI Role-play Scenarios
export const scenarios = pgTable("scenarios", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description").notNull(),
  industry: text("industry").notNull(),
  difficulty: text("difficulty").notNull(), // "Beginner", "Intermediate", "Advanced"
  aiPersona: text("ai_persona").notNull(),
  objectives: text("objectives").array(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertScenarioSchema = createInsertSchema(scenarios).omit({
  id: true,
  createdAt: true,
});

export type InsertScenario = z.infer<typeof insertScenarioSchema>;
export type Scenario = typeof scenarios.$inferSelect;

// User scenario attempts/sessions
export const scenarioSessions = pgTable("scenario_sessions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  scenarioId: varchar("scenario_id").notNull().references(() => scenarios.id),
  transcript: jsonb("transcript"), // Conversation history
  score: integer("score"),
  feedback: text("feedback"),
  completedAt: timestamp("completed_at"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertScenarioSessionSchema = createInsertSchema(scenarioSessions).omit({
  id: true,
  createdAt: true,
});

export type InsertScenarioSession = z.infer<typeof insertScenarioSessionSchema>;
export type ScenarioSession = typeof scenarioSessions.$inferSelect;

// NLP Objections - Common objections by industry
export const objections = pgTable("objections", {
  id: varchar("id").primaryKey(),
  industry: text("industry").notNull(),
  objection: text("objection").notNull(),
  category: text("category").notNull(), // "Price", "Timing", "Trust", "Need", "Authority"
  buyerMindset: text("buyer_mindset"),
  
  // Different response types from various sources
  classicResponse: text("classic_response"),
  modernResponse: text("modern_response"),
  hybridResponse: text("hybrid_response"),
  
  // NLP specific data
  nlpTechnique: text("nlp_technique"),
  nlpResponse: text("nlp_response"),
  
  // Roleplay prompts
  roleplayPrompt: text("roleplay_prompt"),
  textRoleplayPrompt: text("text_roleplay_prompt"),
  voiceRoleplayPrompt: text("voice_roleplay_prompt"),
  
  // Metadata
  difficulty: integer("difficulty"), // 1-5 scale
  emotionTone: text("emotion_tone"),
  salesStage: text("sales_stage"), // "Prospecting", "Presentation", "Closing", etc.
  tags: text("tags").array(),
  
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertObjectionSchema = createInsertSchema(objections).omit({
  createdAt: true,
});

export type InsertObjection = z.infer<typeof insertObjectionSchema>;
export type Objection = typeof objections.$inferSelect;

// User objection practice sessions
export const objectionSessions = pgTable("objection_sessions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  objectionId: varchar("objection_id").notNull().references(() => objections.id),
  userResponse: text("user_response").notNull(),
  aiAnalysis: text("ai_analysis"),
  score: integer("score"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertObjectionSessionSchema = createInsertSchema(objectionSessions).omit({
  id: true,
  createdAt: true,
});

export type InsertObjectionSession = z.infer<typeof insertObjectionSessionSchema>;
export type ObjectionSession = typeof objectionSessions.$inferSelect;

// NLP Voice Training - Voice analysis sessions
export const voiceTrainingSessions = pgTable("voice_training_sessions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  audioUrl: text("audio_url"),
  transcript: text("transcript"),
  metrics: jsonb("metrics"), // Pace, tone, confidence, clarity, filler words
  feedback: text("feedback"),
  score: integer("score"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertVoiceTrainingSessionSchema = createInsertSchema(voiceTrainingSessions).omit({
  id: true,
  createdAt: true,
});

export type InsertVoiceTrainingSession = z.infer<typeof insertVoiceTrainingSessionSchema>;
export type VoiceTrainingSession = typeof voiceTrainingSessions.$inferSelect;

// Goals
export const goals = pgTable("goals", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  title: text("title").notNull(),
  description: text("description"),
  targetDate: timestamp("target_date"),
  completed: boolean("completed").default(false),
  progress: integer("progress").default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertGoalSchema = createInsertSchema(goals).omit({
  id: true,
  createdAt: true,
});

export type InsertGoal = z.infer<typeof insertGoalSchema>;
export type Goal = typeof goals.$inferSelect;

// Journal entries
export const journalEntries = pgTable("journal_entries", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  title: text("title"),
  content: text("content").notNull(),
  mood: text("mood"),
  tags: text("tags").array(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertJournalEntrySchema = createInsertSchema(journalEntries).omit({
  id: true,
  createdAt: true,
});

export type InsertJournalEntry = z.infer<typeof insertJournalEntrySchema>;
export type JournalEntry = typeof journalEntries.$inferSelect;

// Interactive Scenarios - Branching conversation scenarios with scored responses
export const interactiveScenarios = pgTable("interactive_scenarios", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  industry: text("industry").notNull(),
  description: text("description"),
  maxScore: integer("max_score").notNull().default(2215), // Total possible points
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertInteractiveScenarioSchema = createInsertSchema(interactiveScenarios).omit({
  id: true,
  createdAt: true,
});

export type InsertInteractiveScenario = z.infer<typeof insertInteractiveScenarioSchema>;
export type InteractiveScenario = typeof interactiveScenarios.$inferSelect;

// Scenario Steps - Each step in the conversation with prospect's statement
export const scenarioSteps = pgTable("scenario_steps", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  scenarioId: varchar("scenario_id").notNull().references(() => interactiveScenarios.id),
  stepNumber: integer("step_number").notNull(),
  prospectStatement: text("prospect_statement").notNull(), // What the prospect says
  isEndingStep: boolean("is_ending_step").default(false), // True if this step ends the scenario
  finalOutcome: text("final_outcome"), // What prospect says at the end
  coachFeedback: text("coach_feedback"), // Personalized feedback for this path
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertScenarioStepSchema = createInsertSchema(scenarioSteps).omit({
  id: true,
  createdAt: true,
});

export type InsertScenarioStep = z.infer<typeof insertScenarioStepSchema>;
export type ScenarioStep = typeof scenarioSteps.$inferSelect;

// Scenario Choices - Response options at each step
export const scenarioChoices = pgTable("scenario_choices", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  stepId: varchar("step_id").notNull().references(() => scenarioSteps.id),
  choiceText: text("choice_text").notNull(), // The response option
  points: integer("points").notNull(), // Points awarded for this choice
  nextStepId: varchar("next_step_id"), // Which step comes next (null if it ends)
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertScenarioChoiceSchema = createInsertSchema(scenarioChoices).omit({
  id: true,
  createdAt: true,
});

export type InsertScenarioChoice = z.infer<typeof insertScenarioChoiceSchema>;
export type ScenarioChoice = typeof scenarioChoices.$inferSelect;

// Interactive Scenario Sessions - User progress and results
export const interactiveScenarioSessions = pgTable("interactive_scenario_sessions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id"), // Nullable until auth is implemented
  scenarioId: varchar("scenario_id").notNull().references(() => interactiveScenarios.id),
  currentStepId: varchar("current_step_id"), // Current position in scenario
  totalScore: integer("total_score").default(0),
  pathTaken: jsonb("path_taken"), // Array of choice IDs showing the path
  completed: boolean("completed").default(false),
  completedAt: timestamp("completed_at"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertInteractiveScenarioSessionSchema = createInsertSchema(interactiveScenarioSessions).omit({
  id: true,
  createdAt: true,
});

export type InsertInteractiveScenarioSession = z.infer<typeof insertInteractiveScenarioSessionSchema>;
export type InteractiveScenarioSession = typeof interactiveScenarioSessions.$inferSelect;

// Teleprompter Sessions - Live call sessions with AI assistance
export const teleprompterSessions = pgTable("teleprompter_sessions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id"), // Nullable until auth is implemented
  
  // Contact information
  contactName: text("contact_name"),
  contactTitle: text("contact_title"),
  contactCompany: text("contact_company"),
  callContext: text("call_context"), // What you're meeting about, goals, topics
  
  // AI-generated content
  aiSuggestions: jsonb("ai_suggestions"), // Talking points, follow-up questions
  
  // Call data
  notes: text("notes"), // Free-form notes during call
  checklist: jsonb("checklist"), // Array of checklist items with completed status
  callDuration: integer("call_duration"), // Seconds
  callOutcome: text("call_outcome"), // "Won", "Lost", "Follow-up", "Discovery", "Qualifying"
  
  // Integrations
  linkedGoalId: varchar("linked_goal_id").references(() => goals.id),
  savedToJournal: boolean("saved_to_journal").default(false),
  
  // Timestamps
  createdAt: timestamp("created_at").defaultNow(),
  completedAt: timestamp("completed_at"),
});

export const insertTeleprompterSessionSchema = createInsertSchema(teleprompterSessions).omit({
  id: true,
  createdAt: true,
});

export type InsertTeleprompterSession = z.infer<typeof insertTeleprompterSessionSchema>;
export type TeleprompterSession = typeof teleprompterSessions.$inferSelect;

// Teleprompter Templates - Script templates for different scenarios
export const teleprompterTemplates = pgTable("teleprompter_templates", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id"), // Null for system templates
  title: text("title").notNull(),
  industry: text("industry"), // Null for "All Industries"
  templateType: text("template_type").notNull(), // "cold_call", "discovery", "follow_up", "demo", "closing"
  content: text("content").notNull(), // The actual script/template
  isDefault: boolean("is_default").default(false), // System template vs user-created
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertTeleprompterTemplateSchema = createInsertSchema(teleprompterTemplates).omit({
  id: true,
  createdAt: true,
});

export type InsertTeleprompterTemplate = z.infer<typeof insertTeleprompterTemplateSchema>;
export type TeleprompterTemplate = typeof teleprompterTemplates.$inferSelect;

// Teleprompter Quick Phrases - Library of quick phrases/snippets
export const teleprompterQuickPhrases = pgTable("teleprompter_quick_phrases", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id"), // Nullable until auth
  phrase: text("phrase").notNull(),
  category: text("category").notNull(), // "objection_response", "transition", "closing", "follow_up", "opener"
  isFavorite: boolean("is_favorite").default(false),
  timesUsed: integer("times_used").default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertTeleprompterQuickPhraseSchema = createInsertSchema(teleprompterQuickPhrases).omit({
  id: true,
  createdAt: true,
});

export type InsertTeleprompterQuickPhrase = z.infer<typeof insertTeleprompterQuickPhraseSchema>;
export type TeleprompterQuickPhrase = typeof teleprompterQuickPhrases.$inferSelect;
