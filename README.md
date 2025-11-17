# Aurora Safety – EHS Management Platform

Aurora Safety is a full-stack Environment, Health, and Safety (EHS) management workspace built with Next.js 14 for deployment on Vercel. It brings incidents, inspections, trainings, and corrective actions into a single control center with real-time analytics and collaboration tooling.

## Features

- **Executive dashboard** with key metrics, trending charts, and a dynamic risk heat map.
- **Incident lifecycle management** including severity tracking, status workflows, and corrective action linkage.
- **Inspection scheduling and closure** with focus areas, findings, and scoring.
- **Training calendar** to plan compliance programs and track completion status.
- **Corrective action tracker** tied to incidents, inspections, and trainings with due-date monitoring.
- **Activity timeline** surfacing the latest EHS events across the organization.

## Tech Stack

- [Next.js 14](https://nextjs.org/) with the App Router
- TypeScript, React 18, SWR for data fetching
- Tailwind CSS for styling and Headless UI for accessible dialogs
- File-based JSON data store (can be replaced with a persistent database for production)

## Getting Started

```bash
npm install
npm run dev
```

Visit `http://localhost:3000` to explore the dashboard. Data is stored in `data/ehs-data.json` while running locally.

## Production Build

```bash
npm run build
npm start
```

## Deploying to Vercel

```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-9a214002
```

Ensure the `VERCEL_TOKEN` environment variable is available in your shell session before deploying.

## Customization

- Replace the JSON datastore with your preferred database and update the API routes in `app/api`.
- Extend the analytics module in `lib/analytics.ts` to incorporate additional KPIs.
- Tailor the UI components in `components/` to align with your organization’s design system.

## License

MIT © 2024 Aurora Safety
