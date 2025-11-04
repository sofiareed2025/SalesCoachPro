# Design Guidelines: Sales Training Platform

## Design Approach

**Reference-Based Strategy** drawing from premium coaching and productivity platforms:
- **Masterclass** for premium educational feel and professional polish
- **Notion** for goal tracking and journal interface design patterns
- **Linear** for clean, modern dashboard and navigation
- **Headway/Calm** for motivational energy and visual hierarchy

**Core Principle:** Create an inspiring, professional coaching platform that balances motivational energy with focused productivity tools. The design should feel premium, trustworthy, and energizing while maintaining clarity for complex features like AI role-play and video recording.

---

## Typography System

**Font Families** (via Google Fonts CDN):
- **Primary (Headings):** Inter Bold/Extrabold - confident, modern, professional
- **Secondary (Body/UI):** Inter Regular/Medium - clean, highly readable
- **Accent (Stats/Numbers):** Inter Semibold - for metrics and progress indicators

**Type Scale:**
- **Hero Headlines:** text-5xl md:text-6xl font-extrabold (Landing page, major section titles)
- **Page Titles:** text-4xl font-bold (Dashboard, feature page headers)
- **Section Headers:** text-2xl md:text-3xl font-bold (Card titles, major sections)
- **Subsection Headers:** text-xl font-semibold (Feature descriptions, form labels)
- **Body Text:** text-base font-normal leading-relaxed (Paragraphs, descriptions)
- **Small Text:** text-sm (Metadata, timestamps, helper text)
- **Tiny Text:** text-xs (Labels, badges, fine print)

**Line Height:** Use `leading-tight` for headings, `leading-relaxed` for body text to enhance readability in training content.

---

## Layout System

**Spacing Primitives** (Tailwind units): **4, 6, 8, 12, 16, 24**

**Application:**
- **Micro spacing:** gap-4, p-4 (icon-to-text, tight card padding)
- **Standard spacing:** gap-6, p-6, mb-8 (card padding, element separation)
- **Section spacing:** py-12, gap-12 (between dashboard sections)
- **Large spacing:** py-16, py-24 (page sections, hero padding)

**Container Widths:**
- **Full Dashboard:** max-w-7xl mx-auto (main application container)
- **Content Pages:** max-w-4xl mx-auto (journal, instructions, forms)
- **Narrow Content:** max-w-2xl mx-auto (focused reading, teleprompter settings)

**Grid Patterns:**
- **Dashboard Cards:** grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6
- **Feature Navigation:** grid grid-cols-2 md:grid-cols-4 gap-4 (mobile-friendly icon grid)
- **Goals List:** Single column with checkboxes and progress bars
- **AI Chat:** Single column message thread

---

## Component Library

### Navigation & Layout

**Sidebar Navigation** (Desktop):
- Fixed left sidebar (w-64) with logo at top
- Icon + text menu items with hover states
- Vertical stack of: Dashboard, New Agent, Scenarios, Goals, Journal, Recording, Teleprompter, Million Dollar Play, Million Dollar Instructions
- User profile section at bottom
- Icons from Heroicons (outline for inactive, solid for active state)

**Mobile Navigation:**
- Bottom navigation bar (fixed) with 5 primary items
- Hamburger menu for overflow items
- Full-screen overlay menu when opened

**Dashboard Layout:**
- Welcome header with user name and motivational tagline
- Quick stats row: Total practice sessions, goals completed, journal entries
- Feature cards grid showcasing all 8 main features
- Recent activity timeline

### Feature Cards

**Card Structure:**
- Elevated card with rounded-xl borders
- Icon at top-left (w-12 h-12, Heroicons solid)
- Feature title (text-xl font-bold)
- Description text (text-sm, 2-3 lines)
- "Launch" or action button at bottom
- Padding: p-6
- Hover: subtle lift effect (transform scale)

### AI Conversation Interface (Interactive Scenarios)

**Layout:**
- Full-screen conversation view
- Scenario context card at top (p-6, describing the sales situation)
- Message thread in center (max-w-3xl mx-auto)
- User messages: right-aligned, rounded-2xl, p-4
- AI messages: left-aligned, rounded-2xl, p-4, with avatar
- Voice controls at bottom: Record button (large, circular), Stop, Play back
- Visual indicator when AI is "speaking" (animated pulse)

### Video Recording Interface

**Full-Screen Recording Mode:**
- Camera preview taking majority of screen
- Recording controls overlay at bottom-center (blur background)
- Timer display (text-2xl font-mono)
- Record button (large, prominent), Stop, Pause
- Settings icon for camera/mic selection (top-right corner)
- Gallery view (bottom drawer) showing previous recordings as thumbnails

**Recording Gallery:**
- Grid of video thumbnails (grid-cols-2 md:grid-cols-4)
- Thumbnail shows first frame + duration overlay
- Play, Delete, Share actions on hover

### Teleprompter

**Full-Screen Mode:**
- Clean, distraction-free interface
- Text content centered, large readable font (text-2xl to text-4xl)
- Floating controls (semi-transparent, blur background)
- Speed slider, Font size controls, Start/Pause
- Auto-scroll with adjustable speed
- Progress indicator (subtle, top of screen)

**Setup View:**
- Text input area (textarea with generous padding)
- Speed and font size preview settings
- "Start Teleprompter" button (prominent)

### Goals Page

**Layout:**
- Page title with "Add New Goal" button (top-right)
- Tabs: Active Goals, Completed, All
- Goal cards in vertical list
- Each goal card includes:
  - Goal title (text-lg font-semibold)
  - Progress bar (rounded-full, h-2)
  - Percentage complete (text-sm)
  - Due date and category tags
  - Checkbox to mark complete
  - Expand icon for details/subtasks

**Add/Edit Goal Modal:**
- Clean modal overlay (max-w-lg)
- Goal title input
- Description textarea
- Target date picker
- Category dropdown
- Save/Cancel buttons

### Journal Page

**Writing Interface:**
- Minimalist design inspired by Notion
- Date selector at top
- Large textarea for writing (min-h-96)
- Auto-save indicator (text-xs)
- Previous entries accessible via calendar or list view
- Rich text formatting toolbar (bold, italic, lists)
- Word count display

**Entry List View:**
- Cards showing date, title (first line), preview (2-3 lines)
- Search and filter by date range
- Grid or list toggle view

### Million Dollar Play & Instructions

**Play Interface:**
- Step-by-step framework presentation
- Large numbered sections (1, 2, 3...)
- Each step in expandable accordion card
- Progress tracker showing current step
- Navigation: Previous/Next buttons
- "Save My Play" button to journal

**Instructions Page:**
- Clean documentation layout (max-w-4xl)
- Table of contents sidebar (sticky on desktop)
- Headers with anchor links
- Code examples or templates in distinct blocks
- "Print" or "Download PDF" options

### Buttons & CTAs

**Primary Action Buttons:**
- Rounded-lg, px-6 py-3, font-semibold
- Prominent on page (Launch feature, Start Recording, Save Goal)
- Icons positioned left of text (Heroicons)

**Secondary Buttons:**
- Outlined style or subtle fill
- px-4 py-2, text-sm
- Used for Cancel, Secondary actions

**Icon Buttons:**
- Circular or square with rounded corners
- p-2 or p-3
- Used for Settings, Close, More options

**Blur Background for Overlays:**
- Buttons on hero images or video overlays use `backdrop-blur-md` with semi-transparent backgrounds
- No hover/active color changes - maintain consistent appearance

### Forms & Inputs

**Input Fields:**
- Rounded-lg borders
- px-4 py-3 (generous padding)
- Placeholder text with helpful hints
- Focus: ring treatment for accessibility
- Labels: text-sm font-medium mb-2

**Select/Dropdown:**
- Match input styling
- Chevron down icon on right

**Textarea:**
- Larger padding (p-4)
- Min height appropriate to use case
- Resize-y enabled

---

## Accessibility Standards

- **Focus Indicators:** Consistent ring treatment on all interactive elements
- **Icon + Text:** Always pair icons with text labels for clarity
- **ARIA Labels:** On icon-only buttons and complex interactions
- **Keyboard Navigation:** Full support for tab navigation through all features
- **Color Independence:** Never rely solely on visual treatment for critical information (use icons, text, patterns)

---

## Images

**Hero Section (Login/Welcome Page):**
- Large, inspiring hero image (h-96 md:h-screen)
- Professional business/coaching context (handshake, presentation, motivational setting)
- Overlay with semi-transparent treatment for readability
- CTA buttons with blur background on image

**Dashboard:**
- Small motivational illustrations or abstract graphics in feature cards (optional accent)
- User avatar/profile image in sidebar

**Feature Cards:**
- Heroicons for all feature representations (no photos needed in cards)
- Consistent icon style across platform

**Instructions/Content Pages:**
- Diagrams or infographics for complex concepts
- Screenshots for step-by-step guides (if applicable)

---

## Special Feature Considerations

**AI Voice Interaction:**
- Visual feedback during conversation (animated waveform or pulse)
- Clear "Listening..." and "AI Speaking..." states
- Microphone permission prompt design

**Video Recording:**
- Camera permission handling
- Loading states for video processing
- Thumbnail generation for gallery

**Responsive Behavior:**
- Sidebar collapses to bottom nav on mobile
- Dashboard cards stack to single column
- Teleprompter maintains readability on small screens
- Video recording interface adapts to portrait orientation

---

## Animation Philosophy

**Minimal, Purposeful Motion:**
- Card hover: subtle lift (translate-y-1)
- Button press: slight scale feedback
- Page transitions: simple fade
- Loading states: clean spinner or skeleton screens
- AI speaking: gentle pulse animation
- **Avoid:** Excessive parallax, complex scroll animations, distracting motion