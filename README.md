# Support Ticket Dashboard

A beginner-friendly Support Ticket Dashboard built with **React**, **TypeScript**, **Vite**, **CSS**, and the **Fetch API**.

## Features

- Displays 10 fictional customer support tickets loaded from a local JSON file (`src/data/tickets.json`)
- Summary KPI cards:
  - Total Tickets
  - Open Tickets
  - Resolved Tickets
  - High Priority Tickets
- Search tickets by customer name or subject
- Filter by category (`Account`, `Billing`, `Technical`), priority (`High`, `Medium`, `Low`), and status (`Open`, `In Progress`, `Resolved`)
- Sidebar quick-view navigation with live ticket counts
- Loading spinner, error handling with retry button, and empty-state message
- Responsive layout with clear status and priority badges

## Project Structure

```text
src/
├── components/
│   ├── Dashboard.tsx
│   ├── Filters.tsx
│   ├── SummaryCards.tsx
│   └── TicketTable.tsx
├── data/
│   └── tickets.json
├── types/
│   └── Ticket.ts
├── App.css
├── App.tsx
├── index.css
└── main.tsx
```

## Getting Started

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

Open the local URL shown in your terminal (usually `http://localhost:5173/`).

## Available Scripts

- `npm run dev` — Start the Vite development server
- `npm run build` — Type-check and build for production (`dist/`)
- `npm run preview` — Preview the production build locally
- `npm run lint` — Run Oxlint checks
