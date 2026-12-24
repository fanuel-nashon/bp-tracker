# BP Tracker

Capture blood pressure readings from any home monitor (by photo or manual entry),
classify them against WHO/ISH guidelines, and get plain-language AI summaries.

## Why

1.4 billion people live with hypertension; only about 1 in 5 have it controlled (WHO, 2025).
Most cheap home monitors have no connectivity, so readings are never recorded.

## Structure

- `apps/api`: Node.js + Express + Prisma (MySQL)
- `apps/mobile`: React Native (Expo)
- `apps/admin`: React admin dashboard
- `packages/bp-core`: shared classification rules (the AI never decides the category)

## Requirements

- Node.js 24 LTS, pnpm, Docker Desktop

## Run locally

1. Copy `.env.example` to `.env` and set passwords
2. `pnpm install`
3. `pnpm db:up`
