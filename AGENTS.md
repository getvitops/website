This is an EmDash CMS website (Astro on Cloudflare Workers, D1 + R2) styled by the Vitops
design system. Public pages render on demand and are cached at the edge; the Worker serves them, the admin and the API.

## Ground rules

- `vitops.json` is the single source of truth: organization and site facts, plus the design
  system (colors, type, spacing, patterns) under `designSystem.themes.default`. Never edit
  `src/styles/tailwind.css`; it is generated from `vitops.json` and gitignored.
- Content lives in the EmDash database, not the repo. Query it with `getEmDashCollection` /
  `getEmDashEntry` from `emdash`; render Portable Text with `<PortableText />` from `emdash/ui`
  (the `vitops_*` blocks from `@getvitops/emdash` are merged in).
- `seed/seed.json` applies only to an empty database. Changing it does not migrate a running
  site; use the admin or the site's MCP server (`/_emdash/api/mcp`) for that.
- Prefer framework classes (`centered`, `region`, `rhythm`, `subgrid`, `cluster`, `font-*`)
  over bespoke CSS. `vpr lint:design` enforces it. Details: `vitops-design-system` skill.
- Public pages render on demand (no `prerender`) and set `Astro.cache.set(cacheHint)`, so Workers Cache serves them and EmDash purges the affected tags on publish: a publish is live on the next request with no build. A new public route must set the cache hint too. The contact
  form (`src/pages/api/track.ts`) is the endpoint that takes POSTs. Don't remove the Worker cron
  trigger in `wrangler.jsonc`. Hosting comes from `vitopsHosting()`; never hard-code an adapter.
- `SETUP.html` is the onboarding checklist: tick a box only for a step you completed, never a
  human-only one.
- `src/assets/placeholder/` is wireframe stand-in imagery; delete it once real assets land.

## Branch model

Prod-first. `main` is production: a push deploys vitops.ca (`deploy.yml`, behind the
`production` environment's approval). Never push or merge to `main` yourself; changes reach it
through a PR, merged by a person, and only when asked.

Small changes: a branch and a PR to `main`. Large changes (package upgrades, migrations, anything
touching routing, the schema or many pages) go through **stage** first:

1. `vp exec vitops emdash db snapshot --out .snapshots/prod-<date> --target prod` (gitignored backup).
2. Refresh stage from prod if it has drifted: run the "Sync stage from prod" workflow
   (`sync-stage.yml`), or locally `STAGE_D1_ID=<id> vp exec vitops emdash db copy --target stage`
   then `vp exec vitops emdash db mark-synced --target stage`. `db guard --target stage` reports whether stage
   holds work a copy would discard.
3. Push the work to the `stage` branch: `deploy-stage.yml` builds with `VITOPS_SITE_ENV=stage`, runs
   EmDash migrations on the stage database (a rehearsal on real prod data) and deploys
   https://stage.vitops.ca (noindex).
4. Content or schema changes the release needs are written as idempotent `scripts/apply-*.mjs`
   (`--url`, `EMDASH_TOKEN`) and run against stage. Nothing copies stage content to prod: the same
   scripts run against prod after the code deploy (additive changes after, removals before).
5. Once approved: PR `stage` → `main`.

`vpr deploy:stage` deploys stage from a local build. Never bind stage to the prod database:
`vitops emdash wrangler --env stage` refuses without a stage database.
The seeded `/terms` and `/privacy` pages are deliberate placeholders; don't polish them into
something that reads as finished. Replace them with `vp exec vitops legal` output.

## EmDash 1.x behaviours

- Passkeys are bound to the hostname; after a domain cutover use Settings, General, Change domain.
- Admin HTML blocks run JavaScript in a sandboxed iframe; don't enforce CSP without allowing for it.
- Link entries by `entry.data.slug`, never `entry.id`.
- Submit `/sitemap.xml`, not a per-collection sitemap.
- A stuck D1 migration lock: `vp exec emdash migrate --take-over-lock <id>`.
- Prefer the Astro and EmDash docs MCP servers (`.mcp.json`) over memory.

## Labels

`badge` is a static label; `tag` is static or dynamic. Never `chip` or `pill`. Buttons use `btn`.

## Commands

Vite+ project: use `vp` / `vpr` / `vp exec` / `vp dlx`, never pnpm/npm/npx. Astro scripts go
through `vpr` (`vpr dev`, `vpr build`, `vpr preview`); `vpr dev` returns immediately (check with
`vp exec astro dev status`, site at <http://localhost:4321>).

| To...                     | Run                                                |
| ------------------------- | -------------------------------------------------- |
| format, lint, typecheck   | `vp check` · `vpr typecheck` (Astro files)         |
| migrate and seed local DB | `vpr prepare-local-db` (before a first build)      |
| build                     | `vpr build` (`vitops emdash build`)                |
| deploy                    | `vpr deploy` / `vpr deploy:stage`, only when asked |
| validate config           | `vp exec vitops validate vitops.json`              |

EmDash skills are installed per project: `vp dlx skills add emdash-cms/skills --skill '*' -y`.

## This site (vitops.ca)

Lessons from building it that the generic rules above don't state:

- **Diff your markup against the component list before choosing how to build a section.** Run `vp exec vitops docs components` and `vp exec vitops docs blocks`. A hand-rolled stats figure was built next to an existing `Counter`, and an upstream block (`vitops_stats`) arrived later; check first, every time.
- **Bespoke sections are not new block types.** Do not add `vt_*` block types or renderers. Compose with `vitops_*` blocks; where that can't reach the mockup, use an HTML block (Tier 1 classes, `wc-*` elements, its CSS tab) or a widget area for anything shared across pages. If the CMS still can't reach it, publish the closest CMS version, write the exact gap into `DEV-HANDOFF.md` and carry on; never block an editor on a deploy. The existing `vt_*` blocks are frozen site code (see `UPSTREAM.md`).
- **`tone` select options are static** in EmDash, so they cannot follow `vitops.json` at runtime; the toolkit's `tones/list` route fills them for the admin. A site-local block must not hard-code a site's palette names into a seed option list.
- **Site-specific decorations stay site-local.** The line-grid backdrop was dropped for a minimal look; keep decoration light (heroes and bands, no patterns).
- **Comparing against the design mocks:** copy the mock HTML files into `mocks/` (gitignored), then run `vp exec node scripts/compare-mocks.mjs` (add `--only=about,funding` for a subset, `--site=` for another origin). It writes `.compare/<name>.png` (mock left, live page right) and `.compare/summary.md`, which ranks pages by height ratio and counts sections, headings and icons. Read the side-by-sides for the worst pages. Copy and the grid backdrop differ on purpose, so judge structure, spacing and type, not pixels.
- **Registry:** every `vt_*` block still in use, with verdict and status, is in `UPSTREAM.md` ("Local block registry").

<!-- vitops:start -->

Built with Vitops (`@getvitops/*`); tokens and site facts live in `vitops.json`.
Page UI, in this order:

1. The pattern's EmDash block (`vitops_*`). Minor tweaks use its escape hatches: `theme`, `className` (existing classes), `style` (defined CSS variables only).
2. An HTML block built from framework classes and `wc-*` elements, only for a bespoke design no block can express.
   Templates use the same patterns' Astro components. No new CSS files, components or literal colours for page UI.
   Look up before writing: `vp exec vitops docs pattern <name>`, `vp exec vitops docs tokens`.

<!-- vitops:end -->
