# Spotify clone — migration and redesign plan

## Implementation

Keep the existing Next.js App Router frontend and migrate every HTTP API from Express into Next route handlers under `frontend/src/app/api`. Next owns the existing users, admin, auth, songs, albums, and stats endpoints, Clerk identity/admin checks, application MongoDB access, and Cloudinary uploads. Preserve the existing API paths, response payloads, data fields, and frontend behavior. Replace React Router with filesystem routes for `/`, `/chat`, `/albums/[albumId]`, `/admin`, `/authcallback`, and `/sso-callback`. Keep interactive features in client components because they depend on Clerk, Zustand, browser audio, and Socket.IO. The `backend/` service becomes a bare Node HTTP server exposing Socket.IO only; keep its MongoDB connection and message model solely for message persistence from realtime socket events. Keep socket events and CORS behavior intact. Use Next’s standalone output and update Compose so the frontend/API and Socket.IO service run separately; move MongoDB and Cloudinary configuration to the Next runtime while preserving the socket service’s message persistence configuration.

The frontend is in `frontend/src`: route handlers and page wrappers live in `app/`, server-only database models, Clerk helpers, and Cloudinary helpers live in `lib/server/`, feature screens live in `features/`, shared shell/player components in `layout/`, reusable shadcn-style primitives in `components/ui/`, and Zustand stores in `stores/`. Keep interactive features client-side. The separate `backend/src/` contains only the Socket.IO server, its message persistence model, and the database connection it needs; it exposes no REST API.

## Design

**Design movement:** Midnight editorial listening lounge, with restrained aurora lighting and tactile album-art motion, drawing from Wensity’s Aurora / hover-gallery patterns and React Bits’ source-owned animated component approach.

**Core principles:** Let artwork lead; make emerald the single energetic accent; keep controls legible and close to their content; use motion to confirm actions rather than decorate continuously.

**Color philosophy:** Near-black ink and softened charcoal create a calm listening canvas. Warm off-white keeps metadata readable, while a mint-emerald accent signals playback, presence, and primary actions without turning the whole interface neon.

**Layout paradigm:** A three-part listening console: compact library/navigation rail, a flexible content stage, and a social listening rail, anchored by one persistent player. Collapse the activity rail on narrow screens and keep the essential navigation and player available.

**Signature elements:** A low-contrast aurora wash behind featured artwork; album cards that lift slightly with a quick, spring-soft hover; small presence pulses and equalizer marks for live activity.

**Interaction philosophy:** Keep song, album, upload, navigation, and message actions direct. Use clear hover/focus states and preserve keyboard access. Skeletons should match the final content shape and avoid layout jumps.

**Animation:** Use Framer Motion for short staggered reveals and hover/tap feedback (roughly 180–300 ms). Respect `prefers-reduced-motion`; avoid animating layout continuously or around the audio element.

**Typography system:** Use a clean UI sans-serif stack for navigation, tables, and controls; give featured titles a compact editorial scale with strong weight and tight line-height. Use muted text for metadata, not for action labels.

**Brand essence:** A shared listening room for people who want their music close and their friends in the loop. Personality: vivid, welcoming, intentional.

**Brand voice:** Headlines sound like an editorial music cue; action labels stay literal. Examples: “Find your next repeat.” “Your people, currently on.”

**Wordmark & logo:** Keep the existing record mark, refined as a small emerald waveform orbit around a disc; do not replace the repo’s existing brand asset with an unrelated stock logo.

**Signature brand color:** Mint emerald `#71e4a2`, reserved for playback, active state, and primary calls to action.
