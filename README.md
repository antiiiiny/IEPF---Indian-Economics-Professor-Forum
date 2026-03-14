# IEPF (Indian Economics Professor Forum)

A structured, accessible, frontend-first academic directory designed to list and index economics professors across Indian universities, think tanks, and research institutions. The platform prioritizes a minimal, clean, utility-driven aesthetic reminiscent of established academic tools like Google Scholar and SSRN.

## Project Architecture
Currently, the directory is built to operate autonomously as a Next.js application, utilizing mock data architectures structured logically across `Typescript` entities: **Professors, Universities, Cities, States,** and **Publications**.

This structured approach means the underlying frontend framework seamlessly scales upwards to a dedicated API layer without needing UI component refactoring.

## Built With
* **Next.js 15 (App Router)**
* **React 19**
* **TailwindCSS v4** (Strict layout configurations—no animations, max 2 colors, no gradients)
* **TypeScript**

## Future Scope (Roadmap)
The current UI components exist as building blocks anticipating a future transition into a robust, backend-driven platform:

1. **Relational Database Integration**
   - Hooking up the existing mock interfaces cleanly onto an ORM (like Prisma) connected to PostgreSQL.
   
2. **Automated Search Architecture**
   - Replacing local array string matching with PostgreSQL full-text search.
   
3. **Data Ingestion Pipelines**
   - Establishing automated web scrapers or integrations with OpenAlex, SSRN, and University Faculty directory APIs to continually sync and update missing citations or professor bios dynamically.

4. **Community Moderation Features**
   - Secure verification pages for professors to claim and lock profiles.
   - Enabling public submission of edits and corrections that pipeline directly into an admin verification dashboard.

5. **Mentorship Portals**
   - Providing encrypted form modules where researchers/students can propose research collaboration or request mentorship queries straight through the platform.

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. The directory UI will be viewable at `http://localhost:3000`.
