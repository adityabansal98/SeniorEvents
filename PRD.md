# Product Requirement Document (PRD): Senior Event Aggregator (Boston/Cambridge)

## 1. Objective & Scope
An MVP web application that aggregates, categorizes, and displays events for older adults (60+) in the Cambridge and Greater Boston area. The platform pulls data from fragmented municipal and community sources, standardizes the information, and presents it in a highly accessible user interface.

## 2. Target Audience
*   **Older Adults (Seniors):** Requiring high visibility, low cognitive load, and dead-simple navigation.
*   **Family Caregivers:** Searching for culturally relevant, social, or wellness events for their parents.

## 3. Core Features (MVP)
### A. Automated Ingestion & Mock Architecture
*   A backend service/script that aggregates event listings from:
    1. Cambridge Senior Center (City website/PDF bulletin parsing)
    2. Cambridge Public Library (LibCal API or calendar scrape)
    3. Local cultural groups (e.g., local South Asian/Indian senior cohorts)
*   *MVP Implementation:* If live scraping is out of scope for step one, provide a robust node/python script with a unified schema that parses mock raw HTML/JSON feeds into a single SQLite database.

### B. Core Schema
Every event must be normalized to:
*   `title`, `description`, `organization_source`
*   `date` (ISO standard), `start_time`, `end_time`
*   `location` (Physical address, room number, or Virtual link)
*   `cost` (Free vs. Paid)
*   `categories` (e.g., Wellness/Yoga, Technology/Digital Literacy, Arts & Crafts, Social/Satsang)

### C. Frontend Interface (Accessibility-First)
*   **Typography:** Minimum font size of 18px for body text, 24px for headers. High-contrast color palette (AAA compliant).
*   **Navigation:** Large, easily clickable filter buttons (instead of tiny multi-select dropdowns).
*   **Search/Filter:** Filter by Category, Location/City, and Date (Today, This Week, Next Week).
*   **Clean Event Cards:** Every card must have an explicit "Add to Google Calendar" button and a "Map/Directions" link.

## 4. Tech Stack (Suggested)
*   **Frontend & Backend:** Next.js (App Router) or Vite + Express.
*   **Database:** SQLite or PostgreSQL (Prisma ORM) to store normalized events.
*   **Styling:** Tailwind CSS (configured for high-contrast/large text sizing).
