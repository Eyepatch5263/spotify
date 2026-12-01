# Spotify clone — migration and redesign plan

## Implementation

Migrate the browser application from Vite to Next.js App Router while keeping the existing Express, MongoDB, and Socket.IO backend as a separate service. Keep API paths, data models, auth token flow, upload routes, player state, and socket events intact. Replace React Router with filesystem routes for `/`, `/chat`, `/albums/[albumId]`, `/admin`, `/authcallback`, and `/sso-callback`. Keep interactive features in client components because they depend on Clerk, Zustand, browser audio, and Socket.IO. Use Next’s standalone server output for the frontend container and update Docker Compose so it builds the local Next app rather than pulling the old static Vite image. Update frontend API/socket configuration to use `NEXT_PUBLIC_*` variables and configure backend CORS from `CLIENT_URL`.

The frontend is in `frontend/src`: existing feature screens live in `features/`, shared shell/player components in `layout/`, reusable shadcn-style primitives in `components/ui/`, and Zustand stores in `stores/`. The `src/app/` directory owns Next route wrappers and the root layout; feature screens stay in `features/` so Next does not mistake them for a legacy Pages Router. The separate `backend/src/` remains the owner of API routes, auth middleware, database, uploads, and realtime chat.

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
