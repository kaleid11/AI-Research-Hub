# AI Research Portal — Tech Horizon Labs

## Overview
A comprehensive AI industry research portal (research.techhorizonlabs.com) featuring interactive analysis of 8 major AI companies. Free lead magnet with newsletter signup via Beehiiv.

## Architecture
- **Frontend**: React + Vite + TypeScript, Tailwind CSS, shadcn/ui components
- **Backend**: Express.js with Beehiiv newsletter API integration
- **Routing**: wouter (SPA), single-page portal design
- **Data**: Static TypeScript files per company in `client/src/data/`
- **State**: React useState for company selection, tab switching, modals

## Key Files
- `client/src/pages/home.tsx` — Main page with all panels, header, footer, newsletter
- `client/src/data/types.ts` — TypeScript interfaces for all data structures
- `client/src/data/index.ts` — Aggregator exporting all companies + utilities
- `client/src/data/{company}.ts` — Individual company research data (8 files)
- `server/routes.ts` — Beehiiv newsletter subscription endpoint
- `client/index.html` — Dark mode, SEO metadata, Google Fonts
- `tailwind.config.ts` — Custom fonts (Instrument Serif, JetBrains Mono, Inter)

## Companies Covered
Anthropic, OpenAI, Google DeepMind, Meta AI, xAI, Perplexity, Kimi/Moonshot, Mistral

## Panels/Features per Company
- Governance/Power Maps (board members, share structure, ownership)
- Funding Rounds (interactive bar chart with investor breakdown)
- Investor Distribution (aggregated totals with expandable profiles)
- Valuation Timeline
- Policy Tracker (before/after shifts)
- Supply Chain Analysis
- Competition Landscape
- Timeline Events, Safety Issues, Restructuring, Copyright Cases
- Pentagon Crisis (Anthropic-specific)

## Design
- Dark mode default (`class="dark"` on html)
- Orange primary accent (#F49C6C / hsl 25 85% 58%)
- Company-specific accent colors for visual distinction
- Instrument Serif for headings, JetBrains Mono for labels, Inter for body
- Mobile-optimized with responsive grid layouts

## Environment Variables
- `BEEHIIV_API_KEY` — Beehiiv API authentication
- `BEEHIIV_PUBLICATION_ID` — Beehiiv publication identifier
- `SESSION_SECRET` — Express session secret

## Running
`npm run dev` starts Express + Vite on port 5000
