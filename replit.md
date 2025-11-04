# Sales Training Platform

## Overview

This is a sales training platform designed to help sales professionals improve their skills through AI-powered practice sessions, interactive scenarios, and structured learning frameworks. The platform supports multiple industries (Auto Sales, Mortgage, Direct Marketing MLM, Financial Services, Insurance, Medical/Pharmaceutical, Real Estate, and Solar) and provides tools for goal tracking, journaling, voice training, and teleprompter practice.

The application features a premium, motivational design inspired by platforms like Masterclass, Notion, Linear, and Headway/Calm, emphasizing professional polish and focused productivity.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- **React 18** with TypeScript for component-based UI
- **Wouter** for client-side routing (lightweight alternative to React Router)
- **TanStack Query (React Query)** for server state management and data fetching
- **Vite** as the build tool and development server

**UI Component System:**
- **shadcn/ui** component library with Radix UI primitives
- **Tailwind CSS** for styling with custom design system
- **CVA (Class Variance Authority)** for component variant management
- Components use the "new-york" style variant from shadcn/ui

**Design System:**
- Custom color tokens using CSS variables for theming (light/dark mode support)
- Typography based on Inter font family from Google Fonts
- Consistent spacing primitives (4, 6, 8, 12, 16, 24 in Tailwind units)
- Responsive breakpoints with mobile-first approach

**Key UI Patterns:**
- Sidebar navigation with collapsible states (20rem expanded, 4rem collapsed)
- Theme toggle for dark/light mode with localStorage persistence
- Toast notifications for user feedback
- Form validation using React Hook Form with Zod schemas

### Backend Architecture

**Server Framework:**
- **Express.js** for HTTP server and API routing
- **TypeScript** throughout the codebase
- Development uses `tsx` for running TypeScript directly
- Production build uses `esbuild` for server bundling

**Project Structure:**
- `/server` - Backend code (routes, storage, database connection)
- `/client` - Frontend React application
- `/shared` - Shared types and schemas between frontend and backend
- Monorepo-style structure with separate build outputs

**API Design:**
- RESTful API with all routes prefixed with `/api`
- Request/response logging middleware
- JSON body parsing with raw body preservation for webhooks
- Session-based approach (express-session with connect-pg-simple for session storage)

**Storage Layer:**
- Abstracted storage interface (`IStorage`) for CRUD operations
- In-memory storage implementation (`MemStorage`) for development
- Ready to swap for database-backed storage implementation

### Data Storage

**Database:**
- **PostgreSQL** via Neon serverless database
- **Drizzle ORM** for type-safe database queries and schema management
- WebSocket connection using `@neondatabase/serverless` with `ws` library

**Schema Design:**
- `users` table - Authentication (username, password, UUID primary keys)
- `userProfiles` table - User settings, industry selection, onboarding status, goals
- `interactiveScenarios` table - Branching conversation scenarios with scored responses
- `scenarioSteps` table - Individual conversation steps with prospect statements and endings
- `scenarioChoices` table - Response options at each step with points and next-step branching
- `interactiveScenarioSessions` table - User progress tracking and results
- `objections` table - 555+ objections across 6 industries with NLP responses and frameworks
- Industry types defined as TypeScript union type with 8 supported industries
- Zod schemas generated from Drizzle schemas for validation

**Migration Strategy:**
- Drizzle Kit for schema migrations
- `drizzle.config.ts` configured for PostgreSQL dialect
- Push-based migrations using `db:push` script

### Authentication & Authorization

**Current Implementation:**
- Basic user schema with username/password fields
- Session middleware setup (connect-pg-simple for PostgreSQL session store)
- Storage interface includes methods for user lookup by ID and username

**Security Considerations:**
- Passwords stored in database (should be hashed in production)
- Session-based authentication approach
- CORS and credential handling configured for Vite proxy in development

### Key Application Features

**Training Modules:**
- **Interactive Scenarios (NEW!)** - 10 branching conversation scenarios with multiple-choice responses:
  - "I Need to Think About It" (Real Estate) - 9 steps with complex branching
  - "The Price is Too High" (Auto Sales) - 6 steps with value-based responses
  - "I'm Happy with My Current Provider" (Insurance)
  - "Send Me Information" (Direct Marketing MLM)
  - "I Don't Have Time Right Now" (Financial Services)
  - "I Need to Talk to My Spouse" (Mortgage)
  - "I'm Not Interested" (Solar)
  - "How Are You Different?" (Medical/Pharmaceutical)
  - "Can You Give Me a Discount?" (Auto Sales)
  - "I'm Just Looking" (Real Estate)
  - Each scenario features scored responses (max 2215 points), branching conversation paths, letter grades (A-F), final outcomes, and personalized coach feedback
- **Recording** - Practice session recording with playback capabilities
- **Teleprompter (Sofia - AI Call Assistant) (NEW!)** - Comprehensive real-time call assistance tool with:
  - **Setup View**: Pre-call planning with contact info, context, goals, and topics
  - **AI-Powered Suggestions**: Generate talking points, follow-up questions, and objection previews
  - **Translucent Overlay Mode**: Floating 500px window with 30-100% opacity for screen sharing invisibility
  - **Three-Tab Interface**:
    - Say Tab: AI suggestions, knowledge base (pricing/features/competitors/case studies), call checklist
    - People Tab: Person/company search with meeting history, topics discussed, promises made
    - Notes Tab: Free-form notes with auto-save, call outcome selection
  - **Call Timer**: Start/pause/stop with MM:SS display and live/paused badge
  - **Call Checklist**: Track objectives (discuss pricing, address concerns, schedule follow-up, send proposal)
  - **Outcome Tracking**: End calls with Won/Lost/Follow-up/Discovery outcomes
  - **Auto-Save**: Notes and checklist automatically saved every 5 seconds
  - **AI Call Summary**: Auto-generated summary with key topics, action items, promises, next steps
  - **Save to Journal**: Call sessions automatically saved to journal with full context
  - **Font Size Control**: 4 sizes (small/medium/large/extra-large)
  - **Auto-Scroll**: Adjustable speed (off/slow/medium/fast) for talking points
  - **Minimize Mode**: Collapse to header bar to reduce screen space
  - **Script Templates**: 6 default templates (cold call, discovery, follow-up, demo, closing, industry-specific)
  - **Quick Phrases Library**: 18 pre-built phrases for openers, transitions, objections, closing, follow-up
- **Million Dollar Play** - Framework teaching based on Alex Hormozi's principles (Dream Outcome, Perceived Likelihood, Time Delay, Effort & Sacrifice)
- **NLP Voice Training** - Voice analysis for pace, clarity, confidence, tone, and filler words
- **NLP Objections** - 555+ objections across 6 industries with Classic/Modern/Hybrid response frameworks

**Productivity Tools:**
- **Goals** - Progress tracking with completion percentages and deadlines
- **Journal** - Reflection and learning documentation with word count tracking
- **Dashboard** - Central hub for accessing all features

**User Experience:**
- Industry-specific content and scenarios
- Onboarding flow for new users
- Mock data currently used throughout (marked with `todo: remove mock functionality`)
- Responsive design with mobile breakpoint at 768px

## External Dependencies

### Third-Party Services

**Database:**
- **Neon Database** - Serverless PostgreSQL hosting
  - Connection via `DATABASE_URL` environment variable
  - WebSocket-based connection for serverless compatibility

**Development Tools:**
- **Replit** - Development environment integration
  - Vite plugins for runtime error overlay, cartographer, and dev banner
  - Special handling for `REPL_ID` environment variable

### Key NPM Packages

**UI & Styling:**
- `@radix-ui/*` - Accessible component primitives (accordion, dialog, dropdown, select, toast, etc.)
- `tailwindcss` with `autoprefixer` for styling
- `class-variance-authority` and `clsx` for conditional class management
- `cmdk` for command palette functionality
- `lucide-react` for icons

**Forms & Validation:**
- `react-hook-form` with `@hookform/resolvers` for form state management
- `zod` for schema validation
- `drizzle-zod` for generating Zod schemas from database schemas

**Data Fetching:**
- `@tanstack/react-query` for server state management
- Custom query client configuration with credential handling

**Database:**
- `drizzle-orm` for ORM functionality
- `@neondatabase/serverless` for database connection
- `ws` for WebSocket support

**Session Management:**
- `express-session` (implied by connect-pg-simple usage)
- `connect-pg-simple` for PostgreSQL-backed session storage

**Utilities:**
- `date-fns` for date formatting and manipulation
- `nanoid` for generating unique IDs

### Build Tools

- **Vite** for frontend bundling and dev server
- **esbuild** for backend production builds
- **TypeScript** compiler for type checking
- **Drizzle Kit** for database migrations