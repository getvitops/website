import react from '@astrojs/react';
import { cloudflareEmail } from '@emdash-cms/cloudflare/plugins';
import vitops, { i18nFromConfig } from '@getvitops/astro';
import { resolveOrganizationName } from '@getvitops/astro/routes';
import { vitopsEmdash, vitopsHosting } from '@getvitops/emdash';
import { defineConfig } from 'astro/config';
import emdash from 'emdash/astro';
import config from './vitops.json' with { type: 'json' };

// vitops.json's organization.name is the one build-time-readable source for a
// display name — EmDash's own getSiteSettings() only resolves inside a live
// Worker request (AsyncLocalStorage + a DB binding), so it can't be read here
// even though it's what Layout.astro shows on rendered pages. See AGENTS.md's
// "EmDash plugin as the design-system editing surface".
const organizationName = resolveOrganizationName(config) ?? 'My EmDash Site';

// Which environment this build is for: `production` (main, deploy.yml) or `stage` (the stage
// branch, deploy-stage.yml sets VITOPS_SITE_ENV=stage). It picks site.environments.<env> for
// canonicals and robots, and stops a stage worker's design-system edits being pushed to main.
const siteEnv = process.env.VITOPS_SITE_ENV ?? 'production';

// Hosting seam: adapter + EmDash database/storage for the configured target.
// Default 'cloudflare' (Workers + D1 + R2 — see wrangler.jsonc / src/worker.ts).
// To move to a Node host (VPS / docker-compose / k8s) later:
//   pnpm add @astrojs/node better-sqlite3
// then pass { target: 'node' } here (or set the HOSTING env var, which wins).
// Content lives in the database and media in storage, so switching hosts is a
// data migration, not a rewrite — see README "Hosting".
const { adapter, database, storage, cache, routeRules } = await vitopsHosting();

export default defineConfig({
  output: 'server',
  // /managed-it is served as managed-it.html: no 307 to a trailing-slash URL, canonicals match links.
  trailingSlash: 'never',
  build: { format: 'file' },
  adapter,
  // Public pages render on demand and are cached at the edge (Workers Cache). EmDash tags each
  // response from the content it read and purges those tags when an editor publishes, so a
  // publish is visible on the next request with no build. See AGENTS.md.
  cache,
  // Astro matches route rules by URL path, so the toolkit's `/[...slug]` rule (one day) also
  // covers `/_emdash/...`. EmDash's sign-in redirect carries no `private, no-store`, so an
  // anonymous visit to /_emdash/admin/device cached its 302 to the login page and every editor,
  // signed in or not, was sent there (stage, 2026-12-13). The more specific rule wins and keeps
  // the admin and API out of the edge cache. Drop it once @getvitops/emdash ships the same rule.
  routeRules: { ...routeRules, '/_emdash/[...path]': { maxAge: 0 } },
  // The build's environment, for Layout.astro: anything but production is noindex in code, because
  // a stage sync copies production's `site:staging = false` setting over stage's.
  vite: { define: { 'import.meta.env.VITOPS_SITE_ENV': JSON.stringify(siteEnv) } },
  // English at /, French under /fr (site.locales). Stated here because EmDash reads `i18n` in its
  // own setup hook, before vitops() could derive it.
  i18n: i18nFromConfig(config),
  image: {
    layout: 'constrained',
    responsiveStyles: true,
  },
  integrations: [
    // The EmDash admin UI (/_emdash/admin) is a React app.
    react(),
    emdash({
      database,
      storage,
      // Vitops design-system blocks (link/button, image compare, copy snippet,
      // banner, disclosure, accordion, hero, carousel, gallery, cards, marquee) in the
      // editor slash menu. Narrow them with `vitopsEmdash({ blocks: { exclude } })`. Default 'integration'
      // script delivery: Layout.astro renders <Head /> from @getvitops/astro,
      // which emits the web-component runtime tags.
      //
      // designSystemEditor mounts a live <wc-theme-editor> admin page at
      // /design-system — edits are visible site-wide immediately (no
      // rebuild) and auto-sync back to source once site.deployment.repo and
      // a VITOPS_GITHUB_TOKEN secret are set (see SETUP.html) — see
      // AGENTS.md's "EmDash plugin as the design-system editing surface".
      // Until then the live half still works; only the sync half is skipped.
      //
      // cloudflareEmail sends magic-link sign-in, invites and account recovery
      // through Cloudflare Email Sending (the EMAIL binding in wrangler.jsonc).
      // Magic link is how an editor gets into a site whose database was copied
      // from another origin: a passkey only works at the origin it was
      // registered on, so a stage database copied from prod
      // (`vitops setup stage`, sync-stage.yml) would otherwise lock everyone out of stage. The
      // cloned users already exist, so the same email signs in on both origins.
      // `from` must be on a domain onboarded with Cloudflare Email Sending —
      // `npx vitops email setup send.<your-domain>` — and is usually the
      // subdomain, not the apex (see AGENTS.md's "Sender-domain onboarding").
      // Without it, magic link answers "Email is not configured".
      plugins: [
        vitopsEmdash({
          designSystemEditor: { config, siteEnv },
          // /fr/confidentialite etc.: legal documents generated from site.legal, per language. An
          // English entry at /privacy or /terms still wins over the generated document.
          legal: true,
          // site.notifications.persist: the Leads admin page (search, export, erase submissions).
          leads: Boolean(config.site?.notifications?.persist),
        }),
        cloudflareEmail({
          from: { email: 'cms@send.vitops.ca', name: organizationName },
        }),
      ],
      // 1.0's runtime migration mode defaults to 'auto' (apply pending core
      // migrations on first request) — fine for local dev, but a deploy
      // should have already migrated before traffic arrives. 'check' 503s a
      // request instead of migrating behind it if the explicit `emdash
      // migrate` step in site-deploy-emdash.yml (see AGENTS.md's CI/CD
      // section) was skipped or failed. `dev: 'auto'` keeps the convenient
      // first-run behaviour for `pnpm dev`.
      migrations: { runtime: 'check', dev: 'auto' },
      // A cached page can reach a signed-in editor; the client toolbar keeps the edit toolbar working on it.
      toolbar: 'client',
    }),
    vitops({
      // inject: false — Layout.astro imports the generated stylesheet, so
      // EmDash's /_emdash/admin routes don't inherit the design system while
      // your pages (and EmDash previews rendered through the layout) do.
      //
      // vitops.json is the umbrella Config — organization + site facts plus the
      // design system at designSystem.themes.default — so css.input points
      // there instead of a bare design-system.json. legal/fonts/search/ads/
      // reviews all read the same file (see AGENTS.md's "Client onboarding").
      css: { format: 'tailwind', inject: false, input: 'vitops.json' },
      site: { input: 'vitops.json', siteEnv },
      // Writes design-manifest.json + editor assets to public/vitops/ for the
      // EmDash /design-system admin page (without loading the editor publicly).
      editorManifest: true,
    }),
  ],
});
