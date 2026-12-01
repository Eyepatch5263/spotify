# Spotify frontend

The frontend is a Next.js App Router application. The Node.js/Express service in `../backend` remains the owner of API routes, MongoDB access, uploads, Clerk token verification, and Socket.IO chat.

## Local development

Use Node.js 20.9 or later. From the repository root, use one terminal for Express and another for Next.js. Configure the backend's MongoDB, Cloudinary, and Clerk values, and set the frontend Clerk publishable key if auth is enabled.

Backend terminal:

```bash
cp backend/.env.example backend/.env
cd backend && npm install && npm run dev
```

Frontend terminal:

```bash
cp frontend/.env.example frontend/.env.local
cd frontend && npm ci && npm run dev
```

The frontend defaults to the local Express service on port 5000. Keep the Clerk secret, Cloudinary secret, and Mongo connection string on the Express service. The UI renders without Clerk configuration, but sign-in, admin authorization, and authenticated chat require the public Clerk key and matching backend configuration.

For a local production build, run `npm run build` and then `npm start`; the build also copies public files and Next static assets into the standalone output, and the start script serves that generated server.

## Docker Compose

Use Docker Compose 2.24 or later. Copy the root `.env.example` to `.env` and set the browser-facing API and socket URLs, public Clerk publishable key, and exact frontend `CLIENT_URL`. Copy `backend/.env.example` to `backend/.env` and set the existing private backend credentials required for Clerk auth and Cloudinary uploads. The backend env file is optional for starting the local stack, but those authenticated/upload features need their values. Then run:

```bash
docker compose up --build
```

Compose builds a separate standalone Next.js frontend on port 3000 and Express backend on port 5000. `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_SOCKET_URL`, and `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` are public build-time frontend values. Compose reads `CLIENT_URL` from the root `.env` and passes it to both Express and Socket.IO so remote origins can be allowed.

## Routes

The Next.js App Router serves `/`, `/chat`, `/albums/[albumId]`, `/admin`, `/authcallback`, and `/sso-callback`. Interactive music and chat features remain client components backed by the existing Zustand stores and Express APIs.
