# One More Game

One More Game is being migrated from a Vite + Express application to a Next.js 16 App Router application. The migration keeps the existing React UI, CSS, assets, Mongoose models, and Unity Chessmate project while moving the web entry point and API handlers into Next.js.

## Stack

- Next.js 16 App Router
- React 19
- JavaScript
- MongoDB + Mongoose
- JWT authentication with bcrypt password hashing
- Existing CSS and static assets
- Unity 6 project for Chessmate

## Run locally

1. Install Node.js compatible with Next.js 16.
2. Copy `.env.example` to `.env.local`.
3. Set `MONGO_URI` and a strong random `JWT_SECRET`.
4. Run `npm install`.
5. Run `npm run dev`.
6. Open http://localhost:3000.

## Current routes

- `/` landing page
- `/auth` login and registration
- `/dashboard` protected dashboard
- `/discover` protected game discovery
- `/library` protected library
- `/leaderboards` protected leaderboard page
- `/achievements` protected achievements page

The current UI is retained under `src/legacy/` and mounted through a Next.js catch-all page while the existing React Router route definitions remain in use. This is an intentional compatibility stage, not a claim that every component has already been rewritten to native App Router navigation.

## API routes currently migrated

- `GET /api/health`
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/games`
- `GET /api/leaderboards`
- `GET /api/achievements`
- `GET /api/sessions`

Protected API requests currently use the existing Bearer JWT in the Authorization header.

## Repository layout

- `src/app/`: Next.js pages and Route Handlers
- `src/components/`: Next.js shared components
- `src/lib/`: MongoDB and authentication utilities
- `src/models/`: Mongoose models
- `src/legacy/`: retained React UI and CSS during the transition
- `client/` and `server/`: original Vite and Express projects retained as migration references
- `games/Chessmate/`: Unity project, left intact

## Known migration limits

- The existing frontend contains several static/mock sections. Migrating the framework does not invent backend features that did not exist in the original Express server.
- The inspected Express server only registered authentication routes and a health endpoint. No Socket.IO server dependency or implementation was present, so multiplayer transport has not been fabricated.
- Chessmate's inspected Unity networking classes are placeholders; the Unity project is retained but not represented as a verified working multiplayer integration.
- The original Vite and Express folders remain for rollback until the new app is built, tested, and deployed successfully.

## Verification

A production build and end-to-end checks still need to be run in an environment with dependencies and MongoDB credentials. Do not deploy this branch as production-ready until those checks pass.
