# Senior Events — Cambridge & Greater Boston

Accessible event aggregator MVP for older adults (60+). Step 1 provides the backend foundation; the accessibility-first frontend follows in Step 2.

## Tech stack

- **Next.js 15** (App Router, TypeScript)
- **Tailwind CSS 4**
- **Prisma** + **SQLite**
- **Zod** for API query validation

## Project structure

```
SeniorEvents/
├── prisma/
│   ├── schema.prisma      # Normalized event schema
│   └── seed.ts            # Cambridge mock data
├── src/
│   ├── app/
│   │   ├── api/events/route.ts
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   ├── lib/
│   │   ├── prisma.ts
│   │   └── events/
│   │       ├── constants.ts
│   │       ├── date-ranges.ts
│   │       ├── mapper.ts
│   │       ├── queries.ts
│   │       └── validation.ts
│   └── types/events.ts
├── .env
└── package.json
```

## Setup

```bash
npm install
npm run db:push
npm run db:seed
npm run dev
```

Open [http://localhost:3000/api/events](http://localhost:3000/api/events).

## API: `GET /api/events`

| Parameter | Description |
|-----------|-------------|
| `category` | `EventCategory` enum, comma-separated for multiple |
| `organizationSource` or `source` | `OrganizationSource` enum, comma-separated |
| `locationCity` | City filter (default seed data: Cambridge) |
| `datePreset` | `today` \| `this_week` \| `next_week` (America/New_York) |
| `dateFrom` / `dateTo` | `YYYY-MM-DD` range (mutually exclusive with `datePreset`) |

### Examples

```bash
# All events
curl "http://localhost:3000/api/events"

# Chair yoga & wellness at the Senior Center this week
curl "http://localhost:3000/api/events?category=WELLNESS_YOGA&organizationSource=CAMBRIDGE_SENIOR_CENTER&datePreset=this_week"

# Library technology programs
curl "http://localhost:3000/api/events?category=TECHNOLOGY_DIGITAL_LITERACY&source=CAMBRIDGE_PUBLIC_LIBRARY"

# Custom date range
curl "http://localhost:3000/api/events?dateFrom=2026-05-20&dateTo=2026-05-27"
```

## Scripts

| Script | Purpose |
|--------|---------|
| `npm run dev` | Start dev server |
| `npm run db:push` | Apply schema to SQLite |
| `npm run db:seed` | Load mock Cambridge events |
| `npm run db:reset` | Reset DB and re-seed |
| `npm run build` | Production build |
