# Soundroom deployment: Vercel + Render

Soundroom uses the Next.js application for the UI and `/api` endpoints. A separate Node.js process runs Socket.IO for realtime chat. Deploy the two services from this repository; do not move secrets into source control.

## Render: realtime Socket.IO service

Create a Render Blueprint from this repository and select `render.yaml` at the repository root. It creates `soundroom-socket` from the `backend` directory. Render supplies `PORT`; the service reads it automatically.

Set these Render environment variables in the service dashboard:

- `MONGO_DB_URI`: production MongoDB connection string. Use the same database for the Next.js API and Socket.IO message persistence.
- `CLERK_SECRET_KEY`: the server-only Clerk secret used to verify Socket.IO tokens.
- `CLIENT_URL`: the exact Vercel production origin, for example `https://your-domain.example`. The backend accepts a comma-separated list if you intentionally allow more than one origin.

Wait for the service to deploy and copy its public HTTPS origin. The browser Socket.IO client will negotiate WebSocket transport over that HTTPS URL.

## Vercel: Next.js UI and API

Import the GitHub repository into Vercel. Set the project **Root Directory** to `frontend`, keep the Next.js framework preset, and use `main` as the production branch. Feature branches can produce preview deployments when enabled in Vercel's Git settings.

Set these project environment variables for the environments where they are needed:

- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`: Clerk publishable key for this deployment's Clerk application.
- `CLERK_SECRET_KEY`: server-only Clerk secret.
- `MONGO_DB_URI`: production MongoDB connection string.
- `CLIENT_URL`: the exact public origin for the deployment; this is used for Clerk authorized-party validation.
- `NEXT_PUBLIC_SOCKET_URL`: the Render service's public HTTPS origin, without a `/socket.io` suffix.
- `ADMIN_EMAIL`: the authorized catalog administrator's email, if Studio administration is enabled.
- `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET`: server-only upload credentials for catalog artwork management.

Configure the matching production domain as an allowed origin in Clerk. If using preview deployments with authentication or chat, add their exact origins to the appropriate Clerk and Socket.IO origin allowlists; avoid broad wildcard CORS settings. Redeploy after changing `NEXT_PUBLIC_*` values because they are embedded into the client build.

## Production checks

1. Confirm the MongoDB provider is reachable from both Vercel and Render, and use separate least-privilege credentials where possible.
2. Verify `/api/songs`, `/api/albums`, and `/api/stats` on the Vercel origin.
3. Sign in, open Conversations, and verify the browser connects to the Render Socket.IO origin.
4. Verify Studio permissions and an artwork upload only after configuring the corresponding production secrets.
5. Keep `.env`, `.env.local`, and backend secret files out of Git. Do not use the example Docker Compose MongoDB credentials in production.
