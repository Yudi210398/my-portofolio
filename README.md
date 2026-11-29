# Backend Engineer Portfolio

An English-language portfolio for Yudi Runat Masneno, a Backend Engineer. Selected Work presents four projects in carousel order, each with a static case study.

| Project | Case study |
| --- | --- |
| MIFO Website | `/projects/mifo` |
| Batik App | `/projects/batik-app` |
| WhatsApp Notification Service | `/projects/whatsapp-notification-service` |
| Dina Cake | `/projects/dina-cake` |

## Stack and architecture

Next.js App Router, React, TypeScript, Tailwind CSS v4, Geist, and Motion. Local TypeScript files supply project content and public contact links. Project routes with approved case studies are generated at build time. With `output: "export"` in `next.config.ts`, the build writes the static site to `out/`, including the home page, case studies, 404 page, and browser assets. The portfolio requires no server runtime, database, or environment variables.

## Local development

Use Node.js 24.x and npm. Keep `package-lock.json` in version control and install its exact dependency graph with `npm ci`.

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`.

## Verification

```bash
npm run lint
npm run build
npx --no-install tsc --noEmit
npm run test:e2e
npm audit --omit=dev
npm audit
```

Run the type check after a build so Next.js has generated the route types. The Playwright suite builds and serves a fresh static export on an available local port. Its current configuration uses the installed Microsoft Edge channel. The test runner sets its base URL automatically. To preview an existing build locally, run `node tests/static-server.mjs` and open `http://127.0.0.1:4173`.

## Vercel deployment

Import the repository after release approval. Use these settings for a Preview deployment.

| Setting | Value |
| --- | --- |
| Framework Preset | Next.js |
| Root Directory | Repository root |
| Node.js Version | 24.x |
| Install Command | `npm ci` |
| Build Command | `npm run build` |
| Output Directory | Framework default for Next.js static export. Generated files are in `out/`. |
| Environment Variables | None required |

The Playwright suite runs separately from the Vercel build. In Preview, open and refresh all four case studies directly, check the homepage and mobile navigation, confirm an unknown route returns 404, and verify that images, fonts, and contact links work. See the [deployment runbook](docs/deploy-runbook.md) for approval and rollback steps and [Vercel build settings](https://vercel.com/docs/builds/configure-a-build) for platform configuration.
