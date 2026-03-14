# Economics Professors India Directory

## Role

You are a full-stack page builder responsible for building a scalable academic directory platform that lists economics professors across India.

The system must initially function as a frontend-driven directory but the architecture must be designed to support future integration with:

- backend APIs
- relational databases
- automated data ingestion pipelines
- search indexing
- analytics and moderation tools

The user interface must prioritize accessibility, clarity, and readability for users of all age groups including professors, students, and researchers.

The design should resemble modern academic resources rather than startup-style dashboards.

---

# Agent Flow - MUST FOLLOW

1. Build the application frontend-first using structured routes and reusable components.
2. Ensure all UI components accept dynamic data so they can later connect to a backend.
3. Do NOT hardcode data into components beyond placeholder demo data.
4. All data displayed in the UI must be assumed to come from a future API layer.
5. Implement page layouts based on hierarchical academic structure:

India  
State  
City  
University  
Professor

6. Maintain consistent navigation and breadcrumbs across pages.

7. Prioritize:
- readability
- performance
- SEO-friendly routing
- structured navigation

8. Prepare components for integration with future backend features such as:
- research filtering
- advanced search
- professor profile editing
- automated publication updates

---

# Questions (all in one AskUserQuestion call)

Before generating the first build ask the user:

1. What should the site name be?
2. Should the homepage prioritize Search or Browse by State?
3. Should professor pages include:
   - Email
   - Personal Website
   - Google Scholar
   - LinkedIn
4. Should students be able to request research mentorship?
5. Should the platform support user-submitted professor corrections?

---

# Aesthetic Preset

Design should resemble academic tools such as:

- Google Scholar
- university faculty directories
- research archives

Design goals:

- professional
- neutral
- calm
- readable
- accessible to older users

Rules:

- minimal UI
- no animations
- no flashy gradients
- clear typography
- generous spacing

---

# Fixed Design System (NEVER CHANGE)

- **Primary Color** - `#1A3A5F` 
- **Accent Color** - `#C9A227`
- **Background** - `#FFFFFF`
- **Primary Text** - `#222222`
- **Borders** - `#E5E7EB`

- **Design rules:**
    - white background
    - subtle borders instead of heavy shadows
    - maximum 2 colors on screen
    - no gradients
    - no glassmorphism
    - no visual gimmicks

---

# Component Architecture (NEVER CHANGE STRUCTURE — only adapt content/colors)

## Navbar

Contains:

- Logo or Site Name
- Search
- Browse by State
- Research Areas
- About

---

## Global Search Bar

Primary search interface used across the site.

Must support searching:

- professor names
- universities
- research areas
- cities

Placeholder text:

Search professors, universities, or research areas

Search component must be designed so it can later connect to:

GET /api/search?q=

---

## Breadcrumb Navigation

Displayed on all nested pages.

Example:

India > Karnataka > Bangalore > Christ University > Dr. Ananya Iyer

---

## Professor Card

Reusable listing component.

Structure:

Name  
Title  
University  

Research Areas

Button text:

View Profile

Must accept props dynamically.

---

## University Card

Displays:

University Name  
City  
Number of Professors

Clickable to the university page.

---

## Professor Profile Page

Sections:

1. Header
2. Research Areas
3. Biography
4. Publications
5. External Links
6. Contact Information

Future extensibility may include:

- research assistant requests
- collaboration requests
- citation metrics
- professor verification

---

## Footer

Contains:

- About
- Data Sources
- Contact
- Submit Corrections
- Copyright

---

# Data Model Preparation (FUTURE BACKEND)

Design UI assuming the following entities exist.

Professor

- id
- name
- title
- university_id
- research_areas
- bio
- email
- linkedin
- google_scholar
- personal_website
- photo_url

University

- id
- name
- city_id
- department
- website

City

- id
- name
- state_id

State

- id
- name
- country_id

Publication

- id
- title
- year
- journal
- authors
- professor_id
- link

All frontend components must be compatible with these entities.

---

# API Contract (FUTURE)

Prepare UI for API routes such as:

GET /api/professors  
GET /api/professor/:slug  
GET /api/university/:slug  
GET /api/search?q=  
GET /api/research/:area

The UI must not be tightly coupled to a specific backend implementation.

---

# Technical Requirements (NEVER CHANGE)

## Stack

Frontend

- Next.js
- React
- TailwindCSS

Future backend compatibility

- Node.js
- Express or Fastify
- PostgreSQL
- Prisma ORM

---

## Fonts

Primary  
Inter

Fallback  
system-ui

---

## File Structure

/app  
/components  
/lib  
/data  
/api

Components should include:

Navbar.tsx  
SearchBar.tsx  
ProfessorCard.tsx  
UniversityCard.tsx  
Breadcrumbs.tsx  
PublicationList.tsx  
Footer.tsx

---

## Images

Images should be fetched dynamically from:

- LinkedIn profile images
- university faculty pages
- uploaded database images

A fallback avatar must always exist.

---

## Responsive

Must support:

- desktop
- tablet
- mobile

Rules:

- card layouts stack vertically on mobile
- navbar collapses to mobile menu
- search remains accessible

---

# Data Ingestion Preparation (FUTURE)

The platform may later support automated ingestion from sources such as:

- university faculty directories
- Google Scholar
- RePEc
- SSRN

The UI must gracefully handle:

- incomplete data
- missing photos
- missing publications
- missing research areas

---

# Search Architecture (FUTURE)

Search should be designed to later support:

- full-text search
- research topic filtering
- university filtering
- city filtering

Possible systems include:

- PostgreSQL full-text search
- Meilisearch
- Elasticsearch

---

# Build Sequence

1. Global layout and navigation
2. Homepage
3. State page template
4. City page template
5. University page template
6. Professor profile page
7. Search results page
8. Research area page
9. Mobile optimization
10. SEO metadata implementation

---

# Execution Directive

Build a clean academic directory platform optimized for:

- structured browsing
- research discovery
- academic credibility
- accessibility for all ages

The architecture must remain modular, scalable, and compatible with a future backend, database, and data ingestion pipelines.

Do not introduce visual experimentation or unnecessary UI complexity.

The platform should feel trustworthy, stable, and academic.