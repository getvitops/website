# Vitops site: items for the developer

Fixes the CMS couldn't do on its own, kept as we go through the pages against the mockups.
Re-triaged 2026-12-01 under the CMS-first approach: bespoke sections are composed in EmDash
(`vitops_*` blocks, HTML blocks, widget areas), not built as new block types, and only genuine
site code needs a developer and a deploy.

- **Site:** vitops-ca-v2 dev, https://vitops-ca-v2-dev.getvitops.workers.dev
- **Mockups:** Zoho WorkDrive › "Website Update_202610" (one `.html` per page)
- **Rule:** don't change any page wording. The copy on the dev site was keyword-optimized with Semrush.
- **CSS below is kept as tested.** Each item says where it now goes; the selectors and values don't change.

## How each item is delivered

| Route                 | Meaning                                                                                                                                                                |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **CMS now**           | An editor can do it today. No toolkit release, no deploy.                                                                                                              |
| **CMS after toolkit** | An editor can do it once the toolkit release with the HTML-block renderer is installed on this site (see "What waits on the toolkit"). Until then the item stays open. |
| **Developer deploy**  | Site code (`src/site.css`, a renderer). One deploy, batched together.                                                                                                  |

## What waits on the toolkit

Today EmDash's HTML block (inline mode) ignores its CSS tab and strips `<style>`, `style=""`, `aria-*`,
SVG, `<button>`, `<details>` and every `wc-*` element, so it can't carry these fixes. The toolkit needs a
Vitops renderer for it that keeps those and emits the CSS tab (a plain `<style>`, no `@import` or external
`url(`). Until that release is installed here, every item marked "after toolkit" stays open, and the
fallback is the developer route in the item's own section.

A widget area edit is also live on cached pages only after the toolkit change that tags
`vitops_widgetArea` pages with the area's cache hint. Until then, an edit to a shared widget may not
show until each page is republished.

## Prod-first and the alpha.17 upgrade (2026-12-12)

The site is now prod-first, with a stage worker at https://stage.vitops.ca that is pulled from
production. `AGENTS.md` ("Branch model") gives the flow. Steps only a person can do:

- **Stage admin:** turn on Settings → General → Staging (so EmDash serves noindex and `Disallow: /`).
- **Sync secrets:** mint an API token in each admin and store `EMDASH_TOKEN_STAGE` and `EMDASH_TOKEN_PROD`
  as repo secrets. Then delete `skip-schema: true` from `sync-stage.yml`.
- **Optional:** add `R2_ACCESS_KEY_ID` / `R2_SECRET_ACCESS_KEY` so a sync copies media as well. The first
  copy was done by hand.
- **Stage worker secrets:** the Turnstile secret and the CRM tokens are per worker. Turnstile is done
  (secret rotated and written to prod and stage on 2026-12-13; `vitops turnstile setup --rotate-secret`
  does the same from alpha.18). The CRM tokens are not on stage yet: run `vp exec vitops crm connect`.
- **Stage Site URL (alpha.18):** a stage copied before alpha.18 kept production's `site:url` and
  `emdash:site_url`, so stage magic links and invites point at prod. Check the stage `options` table,
  or delete both rows (`DELETE FROM options WHERE name IN ('site:url', 'emdash:site_url');` on the
  stage D1). Copies from now on fix this themselves.
- **Server-side Google Ads** (`site.ads.google.reporting: "server"`): it does nothing until Google Ads
  is enabled. Then fill `conversionActionId` and add the `VITOPS_GOOGLE_ADS_CLIENT_ID`,
  `_CLIENT_SECRET` and `_REFRESH_TOKEN` Worker secrets (the refresh token needs the `datamanager`
  scope). Run `vp exec vitops ads setup` for the platform-side steps.
- **Privacy policy (blocks the prod merge):** the lead log stores form submissions for 2 years, and the
  English `/privacy` entry must say so. The updated text is in `seed/seed.json`. Apply it with
  `vp exec node scripts/apply-seed-pages.mjs --url=https://stage.vitops.ca --token=<stage token> --slugs=privacy`,
  check it on stage, then run the same command with the prod URL and token **after** the code deploy. The
  generated French policy already says this.
- **Privacy meta description:** the English `/privacy` entry has no SEO description, so it falls back
  to the tagline (generated legal pages such as `/fr/confidentialite` now carry their own). Fill it in
  the admin's SEO panel.
- **Literal colours in `site.css` (alpha.21 lint):** `vitops lint --strict` now fails on literal
  colours. The 46 mockup colours in `src/site.css` (`#0f151e`, `#ff8a80`, `#fff`, …) are marked
  `/* vitops-lint-ignore: mockup colour, map to a token */` so the build passes unchanged. Map each to
  a palette or role token (`vp exec vitops docs tokens color`) and check the page visually, then drop
  the marker. Two dead rules were removed with no visual change: the `.vt-band__icon` border (it read
  an undefined `--tone-fill`, so it never drew) and the `font:` shorthand on the small pine badge (it
  ended in `inherit`, which is invalid there, so it never applied). If either look was wanted, restore
  it with `--tone-solid` and `font-weight: 600; font-size: 0.7rem; line-height: 1`.
- **Web manifest:** `public/site.webmanifest` is a static file from November with
  `display: "standalone"`, so the site stays installable. The toolkit's new default (`browser`) applies
  only to a manifest it generates; delete the static file or change `display` if you want that.
- **After the PR to `main` lands:**
  - Make `main` the default branch.
  - Delete the `dev` branch, the `DEV_D1_ID` / `VITOPS_DEV_D1_ID` secrets, and the
    `vitops-ca-v2-dev` worker and its D1 database.
  - Check that prod's `/robots.txt` allows indexing.

French: `site.locales.fr` is on. The legal documents are generated in French (`/fr/confidentialite`,
…), and the `<html lang>` follows the URL. There are no French marketing pages yet. A `/fr/<page>`
with no translation serves the English text, marked `lang="en"`, with its canonical on the English URL,
until a French translation is published (create it in the admin). The language switcher is not in the header yet: add `LanguageSwitcher` from
`@getvitops/astro` once there are French pages to switch to. The generated French legal pages use
`<LegalPage>`, not the site's own legal hero.

## Marketing first, and the pricing tabs (2026-12-17)

Where a page names both service lines, digital marketing now comes first, then managed software.
The content edits are `scripts/apply-marketing-first.mjs` (run on stage on 2026-12-17; run it on
production after the code deploy). The code half is the estimator, the dashboard figure, the
position-based dot colours in `src/site.css` and `public/llms.txt`.

**Pricing tabs are an HTML block until the toolkit can do this.** `/pricing` shows Packages, Websites
and Software as tabs, with the marketing services below as "Add-on services". `vitops_tabs` panels
take text only, so the plan cards can't be `vitops_pricing` blocks inside a tab. They are one HTML
block in the hero section: a `<wc-tabs>` with the markup `<Pricing>` renders. To change a price or a
feature, edit that HTML block in the admin (the `pricing-card` lists). Once the toolkit has a tabs
block whose panels hold other blocks, rebuild the three panels with `vitops_pricing` blocks.

**Website plan changes (same day).** Plus is $149 ($124 a month paid yearly, Growth upgrade +$110),
with a strategy review every 3 months, priority response times, an accessibility review on every
change and 4 small edits a month; Essentials leads with "A fast, modern, secure website". Content:
`scripts/apply-plus-plan.mjs`, run **after** `apply-marketing-first.mjs` (it edits the tabs block). The
estimator on this branch already prices Plus at $149.

**Business Health Dashboard price (same day).** $200 a month on its own, included free when the rest
of the monthly plan totals over $500 (was: included over $400, no price of its own). Content:
`scripts/apply-dashboard-price.mjs` (every page that states the rule, and the pricing add-on card's
tag). The estimator has a dashboard checkbox and the $500 threshold.

**Production order:** after the stage → main deploy, run `apply-marketing-first.mjs`, then
`apply-plus-plan.mjs`, then `apply-dashboard-price.mjs`, each with `--url=https://vitops.ca` and a
production token (`--dry-run` first).

## Also for the developer (once, before the items below)

1. Add `src/components/blocks/attrs.ts` (done in this repo) and deploy the renderers that use it. Each
   `vt_*` block then reads `anchor`, `className`, `style` and `theme`.
2. After that deploy, add those four fields to each `vt_*` block type in the CMS (full field list each time,
   with the current `expectedFingerprint`), run `export-seed` and commit `seed/seed.json`. Don't add the
   fields before the deploy.
3. The colleague's two files are now at the repo root (untracked): `vt-panel-redesign.css` (items 11 and 13)
   and `README(1).md`, the old `vt_stages` README with the wording map for item 1. The `VtStages.astro` and
   `block-type.json` it mentions were never shared, and aren't needed: item 1 no longer builds that block.

| #   | Page                                              | Item                                                                                                                             | Route                                                              | Waits on                |
| --- | ------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ | ----------------------- |
| 1   | Managed software                                  | Team-size cards (5 / 15 / 40 people)                                                                                             | CMS after toolkit (HTML block; no new block type)                  | Toolkit                 |
| 2   | Managed software                                  | "Enter it once" diagram: arrow + closing-line spacing                                                                            | Developer deploy (`site.css` + `Figure.astro`): in code, committed |                         |
| 3   | Pricing                                           | Ads card price: "+ ad spend" on its own line, smaller                                                                            | CMS after toolkit (CSS), then a CMS edit                           | Toolkit                 |
| 4   | About                                             | Team cards: Justin's tags stretch into tall ovals                                                                                | CMS after toolkit                                                  | Toolkit                 |
| 5   | About                                             | "What we don't do": ✓ ticks should be "–" dashes                                                                                 | CMS after toolkit                                                  | Toolkit                 |
| 6   | About                                             | "Where we work": keep the paragraph break                                                                                        | CMS after toolkit (CSS), then a CMS edit                           | Toolkit                 |
| 7   | Home, Managed software, Digital marketing, About  | Industry chips start level with the heading, not the kicker                                                                      | CMS after toolkit (one widget area)                                | Toolkit                 |
| 8   | Site-wide                                         | Section spacing for `vt_*` blocks (panels, figures, dashboard)                                                                   | Developer deploy (`site.css` tokens): in code, committed           |                         |
| 9   | Dashboard (and every page with `vt_dashboard`)    | Sample dashboard: inline dots, padding, shorter tiles, white number badges                                                       | Developer deploy (`site.css`): in code, committed                  |                         |
| 10  | Dashboard                                         | Client portal feature list: pine bar on the left of each item                                                                    | Developer deploy (`site.css`): in code, committed                  |                         |
| 11  | Site-wide (`vt_panel`)                            | Panel redesign: shortlist table, "Doing it yourself" rows, recommendation card, panel aligned with first list item, stats layout | Developer deploy (`site.css`)                                      |                         |
| 12  | Site-wide                                         | Link strips (`vt-strip--link`) show an outlined button instead of a plain link                                                   | CMS now (check against mockup), else one CSS line                  |                         |
| 13  | Connected software (and any panel like it)        | Step panels with numbered circles and arrows; "A → B" connection chips; "A · Built by Vitops · B" link bar                       | CMS after toolkit (replace three panels with HTML blocks)          | Toolkit, item 11 deploy |
| 14  | Every service page with a pricing note (12 pages) | Pricing note under the strip: two-colour dot, 15px text, no odd gaps around the links                                            | CMS after toolkit (one widget area); the gap part is done          | Toolkit                 |

---

## 1. Managed software: team-size cards ("Built to grow with you")

**Route: CMS after toolkit. Do not build `vt_stages`.** Rebuild section `h155` as an HTML block: the theme's
`section` / `region` / `centered` / `list` classes for the layout, the dots as `<span>`s, and the mockup's CSS
(`.grow`, `.stage`, `.ppl`, `.sz`, `.callout`) in the block's CSS tab, with selectors prefixed by the section
anchor so they can't leak. The "Fix" and "Still to do" parts below describe the block-type route and are
superseded; the findings, the mockup comparison and the wording map (the table in `README(1).md` at the repo
root, which is the old `vt_stages` README) are still the reference for what the section must look like. The
CMS-only spacing tweaks already on the live page stay until the HTML block replaces the section.

**Page:** `/managed-software`, section `_key: h155`
**Mockup:** `managed-it.html` › "Built to grow with you" (`.grow` / `.stage`)

**What's wrong:** the dev site shows three plain text cards. The mockup has, per card:

- a row of dots for the team size
- a small green mono label ("5 PEOPLE")
- a title
- a list of points with a divider above each
- a green-tinted border on the third card
- the closing line and "See pricing ›" link directly under the cards

No existing card style in the toolkit can draw this.

**Fix:** a new page-section block, `vt_stages`, in `vt_stages/`:

- `VtStages.astro`: the component (markup + scoped CSS)
- `block-type.json`: editor fields
- `README.md`: install steps and the exact values to enter for this page

**Already done (2026-12-01):**

- [x] Compared the dev section against the mockup with screenshots, and pulled the mockup's exact CSS (`.grow`, `.stage`, `.ppl`, `.sz`, `.callout`).
- [x] Confirmed the CMS can't do it: no card style in the theme has the dots, mono label, divided list or highlighted card.
- [x] Wrote the `vt_stages` component (`VtStages.astro`). It's built on the theme's `section` / `region` / `centered` classes and colour tokens, so it matches the other sections. It stacks to one column on narrow screens.
- [x] Wrote the editor fields (`block-type.json`). Every word is a CMS field: kicker, heading, lead-in, one card per stage (dot count, label, title, points, highlight), closing line, link.
- [x] Rendered a preview with the dev site's live CSS and screenshotted it next to the mockup. The dots, label, title, divided list, highlighted third card and closing line with link all match. The preview used a fallback font, not Geist.
- [x] Tuned it after the preview: brightened the list text (mockup `#c7cfd9`) and tightened the gap above the closing line.
- [x] Mapped the current page's wording into the new fields (the table in `vt_stages/README.md`). No words change; they're only regrouped.
- [x] On the live page in the meantime (CMS only): tightened the card spacing and padding, and moved "See pricing ›" directly under the "You pay $4 per licence…" sentence.
- [ ] Not done on purpose: the block type has **not** been created in the CMS. Without the component deployed, editors would get a block that renders nothing.

**Still to do (developer):**

1. Add `VtStages.astro` to the site and register it under `vt_stages`, next to `vt_figure`.
2. Deploy.
3. Create the block type in the CMS from `block-type.json`. Do this only after the deploy.
4. Replace section `h155` on `/managed-software` with the new block, using the values in `vt_stages/README.md`.
5. Screenshot it against the mockup with the real Geist font and adjust any spacing.

---

## 2. Managed software: "Enter it once. It shows up everywhere." diagram

**Route: developer deploy.** **Status (2026-12-03): done in code, not yet deployed.** The CSS is in `src/site.css`
and `preserveAspectRatio="none"` is on the flows arrow in `src/components/blocks/Figure.astro`. One difference
from the CSS below: the arrow selector is `.vt-flows__arrow:not(.vt-flowd__arrow) svg`, because the Business Health
Dashboard's "flowd" arrow also has `.vt-flows__arrow` and would have been stretched too. Checked locally at 1440px:
the arrow has 12px each side and the closing line has space above it.

**Page:** `/managed-software`, block `vt_figure` (`kind: flows`, `_key: vf-flows`)
**Mockup:** `managed-it.html` › "Connected software"

**What's wrong:**

- **Arrow:** the "Happens automatically" arrow sits at the left of its column instead of centred. It should stretch to leave an even gap on both sides. Cause: the theme's global `svg { display: block }` reset defeats the column's `text-align: center`, and the arrow is a fixed 56px drawing.
- **Closing line:** "No retyping, fewer mistakes, and your team gets that time back." sits right against the diagram with no space. Cause: `.vt-figure-section .vt-figure__text { margin: 0 }` overrides `.vt-figure__closing`'s top margin.

`vt_figure` has no style or class field, so neither can be fixed from the CMS.

**Fix (theme CSS):**

```css
/* Centre and stretch the arrow, with an even gap each side */
.vt-flows__arrow svg {
  inline-size: calc(100% - 1.5rem);
  margin-inline: auto;
}

/* Restore the space above the closing line */
.vt-figure-section .vt-figure__closing {
  margin-block-start: var(--space-l);
}
```

Also add `preserveAspectRatio="none"` to the arrow's `<svg>` in the flows figure
component, so the arrowhead doesn't distort when the line stretches.

---

## 3. Pricing: Ads card price, "+ ad spend" on its own line

**Route: CMS after toolkit.** Put the CSS below in a page-level HTML block on `/pricing` (CSS tab), then do the
CMS edit in the last step. Order matters: the edit goes only after the CSS is live.

**Page:** `/pricing`, section `sec-market`, cards block `c935` (`className: vt-adds`), card `Ads`
**Added:** 2026-12-01, at the user's request (a styling exception to the visuals-only rule)

**What's wrong:** the price label "$500 /mo + ad spend" wraps onto three lines
("$500 /mo" / "+ ad" / "spend") in the card's top-right corner. It should be:

- "$500 /mo" at the full price size (amber, like the other cards)
- "+ ad spend" on one line directly below it, in a smaller font

Cause: `.vt-adds>.card .cluster` is capped at `max-inline-size: 7rem`, and every
`.tag` shares one size (`--fs-tag`). The CMS can only set that size for all the
prices together.

**Tested (local copy of the live page, 2026-12-01):** splitting the label into
two tags from the CMS isn't enough. "+ ad spend" still wraps. Keeping its words
together makes it run past the 7rem box and overlap the description. So it needs
code.

**Fix (theme CSS):**

```css
/* Let the price corner size to its content; keep the two lines close */
.vt-adds > .card .cluster {
  max-inline-size: none;
  row-gap: 0.125rem;
}

/* Second price tag ("+ ad spend") is smaller than the price */
.vt-adds > .card .tag + .tag {
  font-size: var(--text-s);
  font-weight: 500;
}
```

Check that `.cluster` stacks the two tags right-aligned (it's flex-wrap; add
`flex-direction: column; align-items: flex-end;` if they sit side by side), and
that the mobile rule (`@media (width<=40rem)`, which makes the cluster static
and left-aligned) still looks right.

**Then, in the CMS (after deploy):** change the Ads card's `tags` from
`$500 /mo + ad spend` to two lines, `$500 /mo` and `+ ad spend`. The wording
doesn't change. Don't make this edit before the CSS is live, because without
it the label wraps badly.

---

## 4. About: team-card tags stretch into tall ovals

**Route: CMS after toolkit.** One rule in a page-level HTML block on `/about`.

**Page:** `/about`, section `abo21-sec18`, cards `abo21-cards17` (`className: vt-team`)
**Added:** 2026-12-01 (a styling bug; the user approved it as an exception)

**What's wrong:** Justin's tags (PhD / 10+ years in data / Business Health
Dashboard) stretch into tall ovals. The cards share subgrid rows, so the tag
row takes the height of Alex's two rows of tags, and the flex cluster
stretches its items to fill it.

```css
.vt-team .cluster {
  align-items: start;
  align-content: start;
}
```

---

## 5. About: "What we don't do" uses ticks

**Route: CMS after toolkit.** One rule in the same page-level HTML block on `/about` as item 4.

**Page:** `/about`, section `abo21-sec42`, cards `abo21-cards41` (`className: vt-nots`)
**Added:** 2026-12-01 (the user approved it)

**What's wrong:** every item has a ✓ tick, which reads as "we do this". The
mockup uses a "–" dash in a faint circle. The theme's `.vt-nots` rule already
greys the marker out; only the character needs changing.

```css
.vt-nots .list--check .list__item:before {
  content: '–';
}
```

---

## 6. About: "Where we work" paragraph break

**Route: CMS after toolkit.** One rule in the same page-level HTML block on `/about`, then the CMS edit. The
edit goes only after the CSS is live.

**Page:** `/about`, section `abo21-sec42`, card "Where we work"
**Added:** 2026-12-01 (the user approved it)

**What's wrong:** the mockup has two paragraphs ("Ottawa is home…" /
"Ontario is our main focus…"). A card's `body` renders as one `<p>`, so a line
break typed in the CMS collapses. The card styles that keep line breaks
(`vt-ways`, `vt-prog`, `vt-mplans`, `vt-cats`) all also make the first line
large and bold, so none of them can be reused here.

```css
.vt-nots > .card p {
  white-space: pre-line;
}
```

**Then, in the CMS (after deploy):** in the "Where we work" card body, put a
blank line before "Ontario is our main focus". The wording doesn't change.

---

## 7. Industry chips: line up with the heading, not the kicker

**Route: CMS after toolkit.** The same CSS is needed on four pages, so put it in one widget area and place it
with `vitops_widgetArea` in each `industries` section (one placement per page is enough). Edit the CSS once and
all four pages follow. Keep the `#industries` selector as written.

**Pages:** every section with `anchor: industries`: Home (`hbadges01`),
Managed software (`ms-ind`), Digital marketing (`h219`), About (`abo21-sec38`).
All four have a kicker.
**Added:** 2026-12-01, at the user's request

**What's wrong:** the chips' first row sits level with the small kicker
("Who we work with"). It should be level with the first line of the heading.
Cause: `:is(#industries,#talk,#approach) .section__body>:not(p):not(a){grid-area:1/2/-1}`
places the chips from row 1. The whole `<header class="section__head">` is
row 1, so the chips start at the top of the kicker.

**Fix (tested on a local copy of /about and /home with the live CSS, 2026-12-01).**
The chips now start level with the heading, and the left column is unchanged:

```css
@container (width>=48rem) {
  #industries .section__head {
    display: contents;
  }
  #industries .section__head > * {
    grid-column: 1;
    margin: 0;
  }
  #industries .section__body > :not(p):not(a) {
    grid-area: 2 / 2 / -1;
  }
}
```

It must use `#industries`. A class-only selector loses to the theme's
`:is(#industries,…)` rule. `#talk` and `#approach` (the form and checklist
sections) use the same grid, but the user only asked about the chips, so
they're left out here.

---

## 8. Site-wide: section spacing for `vt_*` blocks

**Route: developer deploy.** **Status (2026-12-03): done in code, not yet deployed.** The **site's** `:root` in
`src/site.css` is now 2.5rem / 4.5rem (was 3.5rem / 7rem); not yet compared page by page. The design-system editor can't do this: `site.css` redefines these tokens, so an editor value
for `--region-space-min` / `--region-space-max` loses to it.

**Added:** 2026-12-01, to finish the user's request for "the same gaps between
sections across the website"

**What's done in the CMS:** every `vitops_section` on every page now has
`--region-space-min: 2.5rem; --region-space-max: 4.5rem` (207 sections on 30
pages, plus Pricing). Sections with a deliberate value kept it: the subnav strip,
Home's lead-in and statement lines, the Digital marketing journey, and Pricing's
Website plans section.

**What's left:** page-level `vt_*` blocks (61 `vt_panel`, 5 `vt_figure`,
4 `vt_dashboard`, plus `vt_hero`, `vt_estimate`, `vt_compare`) have no style
field. They still use the theme default of up to 7rem, so the gap next to a
panel is larger than everywhere else.

```css
/* theme :root: make the default match what the CMS now sets on every section */
:root {
  --region-space-min: 2.5rem;
  --region-space-max: 4.5rem;
}
```

There are two `:root` declarations of these values (the toolkit's at 4rem/7rem
and the site's at 3.5rem/7rem). Change the site one. Once this ships, the
per-section CMS values are redundant but harmless.

---

## 9. Sample dashboard (`vt_dashboard`): match the mockup

**Route: developer deploy.** **Status (2026-12-03): done in code, not yet deployed**, in `src/site.css` after
`.vt-tile__of`. One change from the CSS below: `row-gap:0` applies only at 60rem and wider. Below that the
framework stacks the tiles and the same row gap is what separates them, so with `0` they touched on a phone.
Checked locally at 1440px (matches the mockup) and 390px (tiles stack with gaps).

**Pages:** `/dashboard` (`dash-sample`, top of the page). The same block is used
on 3 other pages, including Home, so the fix applies to all of them; check each one.
**Mockup:** `dashboard.html` › `.portal` / `.pbar` / `.tiles` / `.grp` / `.tile` / `.nb`
**Added:** 2026-12-01 (a visual block; the user approved it)

**What's wrong:**

- The coloured dot floats on its own line above "MARKETING" and "SOFTWARE",
  and the "Updated 2 minutes ago" dot sits above its text. Cause: those
  headings and the bar title use `.cluster`, which wraps and uses a large
  `--cluster-gap` (`space-s` / `space-xl`).
- The tile groups have little padding around them. The mockup has 28px.
- The tiles are tall. The subgrid's `--subgrid-gap: var(--space-s)` (set inline)
  adds a gap between the label, value and note rows inside each tile, and the
  value uses `--text-2xl`. The mockup has a 30px value, a 14px label and
  18px/20px tile padding.
- The number badges (1, 2, 3) are pine. The mockup's are white (`--text`).
- The bar text is larger than the mockup's (15px title, 13px muted "Updated…").

**Fix (tested on a local copy of /dashboard with the live CSS, 2026-12-01).** The
result matches the mockup's layout:

```css
.vt-portal__bar {
  font-size: 0.9375rem;
}
.vt-portal__bar .cluster,
.vt-portal__body h3.cluster {
  flex-wrap: nowrap;
  align-items: center;
  gap: 0.5rem;
}
.vt-portal__bar > :last-child {
  font-size: 0.8125rem;
  color: var(--color-text-neutral-muted);
}
.vt-portal__body {
  padding: 1.75rem;
  gap: 1rem;
}
.vt-portal .vt-tiles {
  row-gap: 0;
}
.vt-portal .vt-tile {
  padding: 1.125rem 1.25rem;
}
.vt-portal .vt-tile > span:first-child {
  font-size: 0.875rem;
}
.vt-portal .vt-tile__v {
  font-size: 1.875rem;
  margin: 0.375rem 0 0.25rem;
}
.vt-portal .vt-nb {
  background: var(--color-text-neutral);
  block-size: 1.375rem;
  inline-size: 1.375rem;
  font-size: 0.75rem;
}
```

`.vt-nb` is also used by the numbered "What the dashboard shows" cards
(`.vt-legend>.card:before`). The rule above is scoped to `.vt-portal`, so those
stay pine. Check at phone width that the 4-up tiles still stack
(`subgrid-responsive`) and that `row-gap:0` doesn't squash the stacked tiles.

---

## 10. Dashboard: pine bars on the client portal feature list

**Route: developer deploy.** **Status (2026-12-03): done in code, not yet deployed.** One rule in `src/site.css`,
checked locally at 1440px.

**Page:** `/dashboard`, block `vt_figure` (`_key: das-portal`), list `.vt-cp__list`
**Mockup:** `dashboard.html` › "Your client portal" (`.cpi{padding-left:16px;border-left:2px solid #81b9a1}`)
**Added:** 2026-12-01 (the user approved it)

**What's wrong:** the six features beside the sample portal (Your Business Health
Dashboard, Approvals, Requests, Monthly reports, Your vendors and accounts,
Files you send us) have no left bar. In the mockup each one has a 2px pine bar
with 16px of space before the text. `vt_figure` has no style or class field, so
the CMS can't add it.

```css
.vt-cp__list > li {
  padding-inline-start: 1rem;
  border-inline-start: 2px solid var(--color-pine-400);
}
```

---

## 11. Panels (`vt_panel`): redesign to match the mockups

**Route: developer deploy.** **Status (2026-12-01): the CSS from `vt-panel-redesign.css` is added to
`src/site.css`** (a marked block above the legal-pages rules, so it follows every other `.vt-panel*` rule), not
yet committed or deployed. One change from the colleague's file: `.vt-link-bar > em` is now a three-column grid
instead of `display:flex`, because the strict design lint rejects flex plus `align-items:center`; the look is
the same. Checked locally at 1440px against the mockups: Software selection, Joining and leaving, and Connected
software match what is described below, with no sideways scroll. Still to check after deploy: the marketing
panels (Ads, Business profiles), Home and Dashboard, and phone width. The loose `vt-panel-redesign.css` can be
deleted once this is committed. After the deploy, panel tweaks go through the new `className` / `style` fields. The file also holds the item 13 rules
(`.vt-panel__num`, `.vt-flow`, `.vt-link-bar`, and the `--vt-panels:3` step rules), so deploying it covers
the CSS side of both items.

**CSS:** `C:\Users\PC\Documents\Vitops\site-blocks\vt-panel-redesign.css` (add it to the theme CSS after the existing `.vt-panel*` rules)
**Reference page:** `/software-selection-setup` (mockup `software-selection-setup.html`)
**Added:** 2026-12-01, at the user's request. Tested on local copies of
`/software-selection-setup`, `/joining-and-leaving` and `/support-vendor-management`
with the live CSS, at 1440px and 1024px.

`vt_panel` has no style or class field, so none of this can be done in the CMS.

**What it changes:**

1. **"Doing it yourself" + "CRM shortlist" pair**
   - Shortlist table no longer overflows: the headings wrap, the cell padding is
     tighter, the text is 14px, and the first column doesn't wrap. Before, the
     "Connects to QuickBooks" column was cut off, with a scrollbar.
   - Big-number rows: 22px number, 15px label on the same baseline. Before, the
     label floated tiny at the top.
   - Source chips look like tabs. The bad and good bars get a faint red or pine tint.
2. **Text-beside-panel sections (`--text-left` / `--text-right`, no stats)**
   - At 64rem and wider, the panel's top lines up with the first list item
     ("We start with your day"), not with the kicker. Method: `.section__head`
     becomes `display:contents`, and the last head item and the panel share grid row 20.
     The same idea as industry-chips item 7.
   - Good-tone cards: the bar's second label becomes a small mono kicker above a
     19px white title. Rows get more padding, with 15px titles and 14px muted text.
     The footer cells get a divider.
   - `.vt-pitems span` goes to 16px.
3. **Panel sections with stats (`:has(.vt-pstats)`)**
   - At 64rem and wider: the kicker, heading, lead-in and paragraph run full
     width (max 48rem), then the panel (left) and the stats (right) sit side by
     side below. This is what the user asked for on "Set up right by the team that runs it".
   - The stats are stacked, with 15px text and a 12px muted source line.
   - It also applies to Joining and leaving: "Ready on day one" and "Changing
     roles? One request." Checked, and it looks right.

Below 64rem, the theme's stacked layout is unchanged.

**After deploy:** check the other pages that use panels, such as Home, the marketing
pages and Dashboard, at desktop and phone width.

---

## 12. Link strips: plain link instead of an outlined button

**Route: CMS now, with a check.** In each `vitops_callout` strip, move the link from the primary fields to the
secondary fields. The callout then renders a plain `<a class="link">` instead of the `.cta` button, so the
specificity clash below doesn't apply. Compare the colour and weight with the mockup. If it doesn't match, use
the CSS line below as the developer fix (one rule in `src/site.css`).

**Pages:** every `vitops_callout` with `vt-strip vt-strip--link`. For example,
"Connected software ›" on Software selection, "Learn more ›" on Business
profiles, Pricing's website-upgrade strip, and the strips on the other software pages.
**Added:** 2026-12-01

**What's wrong:** these strips are set up to show a plain link, but
`.callout.vt-strip .cta{border:1px solid …}` (specificity 0,3,0) beats
`.vt-strip--link .cta{border:0…}` (0,2,0). So they show an outlined button.
Tested; this matches the mockup.

```css
.callout.vt-strip.vt-strip--link .cta {
  border: 0;
  background: 0 0;
  padding: 0;
}
```

**Item 11 update (2026-12-01, Connected software review).** `vt-panel-redesign.css` now also:

- Aligns the panel with the list **only when the section has a list** (`:has(.vt-pitems)`).
  Without a list, the panel sits level with the heading (`margin-block-start:2rem`).
  Before, "No built-in connection?" had its panel pushed down to its last paragraph.
- Pair panels: statuses are plain coloured text on the right, not pills ("Typed by
  hand", "✓ Contact added"), and the group line ("New website enquiry: …") is a dashed box.
- Rows with a mark and a time (sync log, request timelines): the time is a mono
  column on the left, and dots are hidden on those rows.

---

## 13. Panels that need a small markup change (Connected software)

**Route: CMS after toolkit. Do not add title-parsing to `Panel.astro`.** Replace panels `vp005`, `vp007` and
`vp011` with HTML blocks that use the markup described below. The HTML must reuse the `.vt-panel*` classes, and
the `.vt-panel__num`, `.vt-flow` and `.vt-link-bar` rules come from the item 11 deploy, so this item waits on
that deploy as well as the toolkit. The markup rules below are what each HTML block should contain; nothing in
the panel component changes.

**Page:** `/connected-software` (mockup `connected-software.html`). Panels `vp005`, `vp007`, `vp011`.
**CSS:** already in `vt-panel-redesign.css` (`.vt-panel__num`, `.vt-flow`, `.vt-link-bar`, and the `--vt-panels:3` step rules).
**Added:** 2026-12-01, at the user's request ("this graphic needs to be added to the dev handoff").
Tested by applying the same markup to a local copy; the result matches the mockup.

Change the panel component's output as follows. The CMS text stays the same; only the markup changes.

1. **Step number** (`vp011`, "Let AI do the reading and sorting."). When a panel title
   starts with a number and spaces (`1  A supplier emails a bill`), render the number
   as `<i class="vt-panel__num">1</i>` inside the title `<b>`. The CSS draws it as a
   pine outlined circle above the title, drops the bar border, and puts → arrows
   between the three panels.
   - The step CSS targets `.vt-panels[style*="--vt-panels:3"]`. Swap it for a real
     class (for example `vt-panels--steps`) if you add one.
2. **Connection rows** (`vp005`, "Your connections"). When a row title contains `→`,
   render `<span class="vt-panel__text vt-flow"><span>Website form</span><i>→</i><span>CRM</span></span>`.
   That gives two boxed chips with an arrow, as in the mockup.
3. **Link bar** (`vp007`, the sync log). When a panel title has two `·` separators
   (`Your booking app · Built by Vitops · QuickBooks`), render
   `<b class="vt-link-bar"><span>Your booking app</span><em>Built by Vitops</em><span>QuickBooks</span></b>`.
   That gives two boxed app names joined by a pine line labelled BUILT BY VITOPS.

---

## 14. Pricing note under the pricing strip

**Route: CMS after toolkit.** Same approach as item 7: the two CSS rules in one widget area, placed in each
`pstrip` section.

**Pages:** every section with `anchor: pstrip` (12 service pages). The note reads
"● See your … in your Business Health Dashboard, included when … Estimate yours ›".
**Added:** 2026-12-01, at the user's request ("fix this on all the pages").

**What's wrong:**

- The dot is one colour. It should be half amber, half pine, because the
  dashboard covers both services.
- The text is about 13px.
- `display:flex` with `gap:.6rem` puts odd gaps around the links.

**Already done in the CMS:** `--section-body-gap: .75rem` on all 12 `pstrip` sections,
so the note sits right under the strip box.

```css
#pstrip .section__body > p {
  display: block;
  position: relative;
  padding-inline-start: 1.15rem;
  font-size: 0.9375rem;
  line-height: 1.55;
}
#pstrip .section__body > p:before,
[data-pillar='marketing'] #pstrip .section__body > p:before {
  position: absolute;
  inset-inline-start: 0;
  top: 0.55em;
  background: linear-gradient(90deg, var(--color-amber-300) 50%, var(--color-pine-400) 50%);
}
```

Tested on a local copy of /connected-software. It matches the mockup.
