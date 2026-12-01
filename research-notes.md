# Reference notes for the Spotify clone redesign

## Design references

- Wensity component catalog: https://ui.wensity.com/components — catalog describes animated React UI built with TypeScript, Tailwind, and real motion; examples relevant here include Bento Grid, Aurora Background, Hover Image Gallery, and Animated Tabs.
- Wensity Hover Image Gallery: https://ui.wensity.com/components/hover-image-gallery — its detail page describes an artwork row where focus/hover raises a card, surfaces a label, supports keyboard movement, and replaces motion with instant poses for reduced-motion preferences. Applied here as a light touch to album-art cards rather than as a copied paid component.
- React Bits: https://reactbits.dev/ — describes a broad collection of configurable animated React components across text, animations, components, microinteractions, and backgrounds.
- React Bits installation: https://reactbits.dev/get-started/installation — explains that components can be copied into a project as source, with plain CSS/Tailwind and JS/TS variations. The redesign adapts its source-owned/staggered-card approach using the project’s installed Framer Motion rather than adding a React Bits runtime dependency.

## Framework and authentication references

- Next.js App Router installation: https://nextjs.org/docs/app/getting-started/installation — documents the `src/app/layout.tsx` root layout, filesystem route convention, Node.js 20.9 minimum, and `next dev` / `next build` / `next start` scripts.
- Next.js Vite migration guide: https://nextjs.org/docs/app/guides/migrating/from-vite — documents creating the App Router layout and page entrypoints, moving browser-exposed variables from `VITE_` to `NEXT_PUBLIC_`, adding `.next`/`next-env.d.ts` to ignore rules, and removing Vite entry/config files.
- Clerk Next.js quickstart: https://clerk.com/docs/nextjs/getting-started/quickstart — documents `@clerk/nextjs`, placing `ClerkProvider` inside the root layout body, and using Clerk hooks/components within the provider. This app keeps user-facing Clerk auth optional until the publishable key is configured, and keeps the Clerk secret on the Express service.

## Current Clerk redirect flow (SDK v7+)

- Clerk's current custom-flow guide for enterprise connections covers `@clerk/nextjs` v7+ and uses `useSignIn()` with `signIn.sso(...)`. It distinguishes `redirectUrl` for a completed sign-in from `redirectCallbackUrl` for additional requirements, and completes those flows with `<HandleSSOCallback />`: https://clerk.com/docs/guides/development/custom-flows/authentication/enterprise-connections
- Clerk's legacy OAuth guide explains that the previous `authenticateWithRedirect` hook is accessed from `@clerk/nextjs/legacy`; its redirect callback uses `<AuthenticateWithRedirectCallback />`: https://clerk.com/docs/guides/development/custom-flows/authentication/legacy/oauth-connections
- SignInFuture object reference: https://clerk.com/docs/nextjs/reference/objects/sign-in-future
