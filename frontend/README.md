# Spotify app

The Next.js App Router owns the React UI and all HTTP APIs under `/api`. The separate Node.js service on port 5000 is Socket.IO-only; it keeps Mongo-backed realtime message persistence. Next.js handles the catalog, admin uploads, user and message-history APIs, Clerk authorization, MongoDB catalog data, and Cloudinary uploads.

## Local development

Use Node.js 20.9 or later and a MongoDB instance. From the repository root, create both environment files and configure the private Clerk, MongoDB, Cloudinary, and admin values. Use one terminal for Socket.IO and another for Next.js.

Socket.IO terminal:

```bash
cp backend/.env.example backend/.env
cd backend && npm ci && npm run dev
```

Next.js UI and API terminal:

```bash
cp frontend/.env.example frontend/.env.local
cd frontend && npm ci && npm run dev
```

The browser calls same-origin Next.js endpoints such as `/api/albums`, `/api/songs/featured`, `/api/admin/songs`, and `/api/users/messages/:userId`. Set `NEXT_PUBLIC_SOCKET_URL` to the externally reachable Socket.IO origin. `CLERK_SECRET_KEY`, `MONGO_DB_URI`, `ADMIN_EMAIL`, and Cloudinary credentials are server-only values; `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` is the public Clerk key. The UI can render without Clerk configuration, but protected APIs, sign-in, admin features, and chat require the matching Clerk keys.

For a local production build, run `npm run build` and then `npm start` in `frontend`; the generated standalone server serves both the UI and API routes.

## Docker Compose

Use Docker Compose 2.24 or later. Copy the root `.env.example` to `.env`, set both Clerk keys and the Cloudinary values, and use the correct `CLIENT_URL` and public `NEXT_PUBLIC_SOCKET_URL`. Compose reads the root `.env`; `backend/.env` is only for running the Socket.IO service directly during local development. Compose fails fast if the Clerk secret or publishable key is missing. Then run:

```bash
docker compose up --build
```

Compose runs the Next.js UI/API on port 3000, the Socket.IO-only service on port 5000, and MongoDB as a separate service. MongoDB and Cloudinary credentials are passed to Next.js at runtime; Clerk's secret is also passed to the Socket.IO service for token verification. No REST API or CORS proxy is provided by the backend.

## Routes

The App Router serves `/`, `/chat`, `/albums/[albumId]`, `/admin`, `/authcallback`, and `/sso-callback`. HTTP route handlers under `src/app/api` replace the old Express endpoints; interactive music, chat, and uploads remain client features backed by those handlers and Socket.IO.
