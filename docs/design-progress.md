# Design progress

Working through `docs/Vitops_Design_Fixes.md`. Source of truth for the design: the canvas
(https://claude.ai/artifact/FAuqK1XUuA1LjSv4bj3vFw) and its offline export `mockups-responsive/` (gitignored; unzip
`Vitops_Responsive_Mockups.zip`). Compare with `vp exec node scripts/compare-mocks.mjs --only=<mock> [--site=<url>]`
(1440, 768 and 390; output in `.compare/`).

Dev content is applied with `scripts/apply-seed-pages.mjs`, `apply-widget-areas.mjs` and `apply-block-types.mjs`
(`EMDASH_DEV_TOKEN` is in `.env`). Check that the dev page still equals the last applied seed before overwriting it.

## Global fixes (Part 1)

| Item                                           | Status                                                                                                                                                                                                  |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| G1 hero H1 and lede                            | Done (Home forced line break; spacing in `site.css`)                                                                                                                                                    |
| G2 pillar-coloured kickers                     | Done (`data-pillar` on `<body>`)                                                                                                                                                                        |
| G3 flat background, Home glow                  | Already the case                                                                                                                                                                                        |
| G4 horizontal step timelines                   | Done in code; **seed edited for every page, applied only to Home, Managed software, Digital marketing**                                                                                                 |
| G5 ticks and icon tiles                        | Ticks done (all variants as classes); icon tiles done for service rows and category cards                                                                                                               |
| G7 pricing strip, G8 CTA band, G11 link strips | Not started                                                                                                                                                                                             |
| G9 funding band                                | Done in code (`vt-fund`); applied on Home, Managed software, Digital marketing. Contact and Pricing still to remove or fix per their pages                                                              |
| G10 forms as option tags, pillar submit        | Done on Home, Managed software, Digital marketing. `/ads`, `/websites`, `/contact`, `/pricing`, `/dashboard` still to do                                                                                |
| G12 industry chips                             | Done on Home and Digital marketing; About still to do                                                                                                                                                   |
| G13 footer                                     | Done in CSS (type, spacing, grid, borders). Not done: heading links to /managed-software and /digital-marketing (the upstream footer renders headings as text; menu label is still "Digital Marketing") |
| G14 count-up stats show final value            | Not started                                                                                                                                                                                             |
| G15 mobile menu                                | Not started                                                                                                                                                                                             |
| G16 FAQ accordion                              | Done: `<details>`, closed by default, pine +/−, 48px rows; `scripts/close-faqs.mjs` closes every FAQ on a running site (seed items now `open: false`)                                                   |
| G17 coloured words and figures                 | In progress, per page (Appendix A)                                                                                                                                                                      |

## Pages (Part 2 order)

| Page                                                          | Status                             | Notes                                                                                                                                     |
| ------------------------------------------------------------- | ---------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Home                                                          | Done, on dev                       | 1440 checked against dev; 768 and 390 only checked on the local server                                                                    |
| Managed software                                              | Done, on dev                       | See flags below                                                                                                                           |
| Digital marketing                                             | Done, on dev                       | 1440 checked on the local server; 768 and 390 still to compare                                                                            |
| Business Health Dashboard                                     | Done, on dev                       | Numbered hero markers, flow diagram, legend, portal mock, industry tiles, Justin card, plan strip, form. 1440 checked; 768/390 local only |
| Industries                                                    | Not started                        |                                                                                                                                           |
| Pricing                                                       | Not started                        | Follow the canvas, not `pricing.html`; fold in `pricing-update.md`                                                                        |
| About, Contact, Estimate, Funding                             | Not started                        | Contact: remove the funding banner                                                                                                        |
| Software selection, Connected, Joining, Licences, Support, AI | Not started                        | Need panel, comparison, table and timeline figure kinds                                                                                   |
| Websites, Ads, SEO, Business profiles, Social, Reviews        | Not started                        |                                                                                                                                           |
| Software category pages (7)                                   | Not started                        |                                                                                                                                           |
| Legal pages                                                   | Not started                        |                                                                                                                                           |
| Resources                                                     | Hide from menu and footer (Part 3) |                                                                                                                                           |

## Block types added

- `vt_panel`: a section with text on one side and a panel on the other (checklist, before/after pair, table, request timeline, recommendation card). All content is editable text; row syntax is in the field labels and `Panel.astro`.

- `vt_figure`: a whole section with a code-owned illustration chosen by `kind` (`flows`, `hub`, `flowd`, `portal`, `inds`). Top-level only: site-local
  blocks do not resolve inside a `vitops_section` body. Add new kinds in `src/components/blocks/Figure.astro`.

## Flags for the user

- **Managed software dashboard preview** shows a "Last backup: 2 hrs ago" tile, copied from the mock. The Managed backup
  add-on was removed from pricing and the backup page is hidden, so this tile may claim something we no longer sell.
- **Category cards** (Managed software): the description wraps onto a second line in a smaller font because `::first-line`
  styles only the first visual line. Needs a separate paragraph field to fix properly (upstream candidate).
- **Step-timeline seed changes** are in `seed/seed.json` for about 28 other pages but not applied to dev, so those pages still
  show boxed step cards on dev until their page work is done and applied.
- Dev has the Managed software form wording "Send message" (kept), not the mock's "Get my free review".
