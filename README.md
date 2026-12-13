# One More Game

One More Game is being migrated from a separate Vite/Express setup to a unified Next.js App Router application.

## Stack

- Next.js 16.5.1 (App Router)
- React 19
- JavaScript
- MongoDB + Mongoose
- JWT authentication
- Existing React UI and CSS retained during the migration

## Getting started

1. Copy `.env.example` to `.env.local`.
2. Set `MONGO_URI` and `JWT_SECRET`.
3. Install dependencies with `npm install`.
4. Start the development server with `npm run dev`.

The application runs at http://localhost:3000.

## Migration notes

- The original `client/` and `server/` directories are retained temporarily as a rollback/reference copy while migration is verified.
- The original frontend source is copied under `src/legacy/` and mounted through App Router pages.
- Authentication endpoints are implemented as Next.js Route Handlers under `src/app/api/auth/`.
- Existing MongoDB user schema and password hashing are retained.
- The repository README advertises Socket.IO multiplayer, but the inspected Express package and server entry point do not contain a Socket.IO dependency or server implementation. Real-time functionality must be located and verified before it can be migrated safely.
- Unity project files under `games/` are intentionally untouched.
