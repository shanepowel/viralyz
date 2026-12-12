# Viralyz marketing site (`apps/web`)

The public site at www.viralyz.com: home, platform pages, pricing, free tools, blog and legal pages. The product itself lives at app.viralyz.com in the separate `shanepowel/viralyzapp` repository.

This is Next.js 16 with the App Router, Tailwind v4 and next-themes. Read `node_modules/next/dist/docs/` before relying on older Next.js conventions.

## Working on it

```bash
pnpm install          # from the repo root
pnpm dev:web          # http://localhost:3000
pnpm --filter web build
pnpm --filter web lint
pnpm --filter web check-types
pnpm check:routes     # every app.viralyz.com link must be in appRoutes
CHECK_ORIGIN=http://localhost:3000 pnpm check:site   # broken links and banned claims
```

Blog posts, features and page-builder sections come from Sanity (project set in `sanity/env.ts`). When Sanity has nothing or can't be reached, pages fall back to the files in `data/` and `lib/blog.ts`.

## Where things live

- `lib/site.ts` holds every product number and link the copy uses: free credits, credits per ad, the pre-flight rule count, contrast and text-area limits, placements, credit packs and the calibration threshold. Keep it in step with the app and use it rather than typing numbers into copy.
- `components/ui` is the design system (tokens in `styles/tokens.css`). `components/studio` holds the illustrated product demos, which use fictional brands and must say so.
- `next.config.js` holds the redirects for retired creator-era pages and the old `/dashboard`.

See `CONTRIBUTING.md` for copy standards.
