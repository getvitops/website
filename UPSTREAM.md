# UPSTREAM.md

Open gaps against `@getvitops/*` 9.0.0-alpha.15 (`@getvitops/emdash` 2.0.0-alpha.16, `emdash` 1.6.0), found building
vitops.ca from the Workdrive mockups. For the toolkit maintainers. One site and one author, so "universal" is a
judgement, not a second consumer. Closed items are deleted; git history has them.

Numbers are stable ids (code comments cite them), so gaps in the sequence are expected. Entry format: what we saw,
local workaround, suggested fix. Local rules in `src/site.css` that are upstream candidates say so.

Alpha.15 round (2026-11-27): the disputed items are met. `colors.tint` is accepted (item 30; `vitops.json` sets
`tint: { mix: "8%" }` and the local `.tone` rule is gone), the tailwind `.rhythm` gap now includes `.form-block`,
`.callout` and `.logos-block`, and items 32 and 33 (`.section__body` track, footer column gap) are fixed (their
local rules are deleted; 390px viewport has no sideways scroll on `/`). Entries marked **Confirmed** below were
acknowledged by the toolkit as real gaps.

## Open

### Layout and blocks

6. **Nested wrappers.** `vitops_section` with a hero or cards in its body renders `section > .centered >
   .section__inner > .section__body > section > …`. **Confirmed.** **Local fix:** `vt_section` (retired 2026-11-26: all 210 uses migrated to `vitops_section` with `stack: rhythm`; the extra wrappers are accepted). **Fix:** a `flat`
   value on `layout` (no `.centered` or `.section__inner`) and an `inner_class` field.
7. **`vitops_hero` heading accents are one style.** The site needs two (pine for IT, amber for marketing).
   `--accent-color` covers one; two accents in one heading is unsupported. `vt_hero` stays.
8. **No table, comparison, role-setup diagram or timeline block.** Product decision, not scheduled. Stay site-local.
9. **Link fields.** `vt_dashboard` (`caption_link_href`) is `string`. **Confirmed:** `url` hrefs arrive at the next
   `vitops_section` version. `vt_dashboard` moves to `url` at its next breaking version.
10. **No label-and-tags list.** Product decision, not scheduled. **Fix if taken:** `vitops_taglist` (label plus tags).
11. **No key/value comparison panel.** **Confirmed.** **Fix:** per-row tone and a panels variant on `vitops_entries`.
12. **No flow diagram.** Product decision, not scheduled. **Fix if taken:** a `flow` block of `from`, `to`, `tag`.

### Patterns and CSS

34. **`vitops_form` has no card look and no radio field.** **Confirmed.** Alpha.15 gives `.form-block` a card look,
    but only under `.tone--tint` or `.tone--solid`; our forms use `tone: neutral`, which paints neither, so the
    computed padding is still 0. **Local fix:** padding and border on `.form-block.tone` (site.css 35); the select stays. **Fix:** a `radio` field kind rendered as `.tag` options, plus card
    padding for a themed form.

### Tooling

`vitops emdash` help and completion lack `form-template`, `schema` and `db`. `skills experimental_sync` was dropped
from `prepare`; existing skill links survived, a fresh clone is untested.

Alpha.14 round: items 7b, 8, 29, 31, 33, 34, 37, 38, 43, 44, 45, 46 are met upstream and their local rules are
deleted (the footer keeps design-only rules; `a.btn` weight now comes from `patterns.items.btn` in `vitops.json`).
Not yet checked here: `vitops_band` + `<VitopsContent>` as a replacement for stacked sections.

### Motion (2026-11-26)

Item 47 is closed: alpha.15 emits `fade-slide-journey` in the Tailwind format. Content still uses
`fade-in slide-up animate-view` (174 seed uses, listed in `src/motion-classes.ts`); journeys animate over the whole
scroll range rather than the entry window, so switching is a visual change, not done here.

48. **Staggered cards need item classes.** `.stagger > *` only sets `--_stagger-index`; the children still need
    `fade-in slide-up animate-view`, and `vitops_cards`, `vitops_stats` and `vitops_steps` put no class on their items.
    **Fix:** an `animation` select (`none | fade | stagger`) on those blocks that adds the classes to the items.

### Rendering and caching (2026-11-29)

This site's dev deploy no longer prerenders. Public pages render on demand and Workers Cache serves them
(`cacheCloudflare()`, `Astro.cache.set(cacheHint)` on each page, `toolbar: 'client'`); EmDash purges the tags when an
editor publishes. Checked on the dev worker: a repeat request is a cache HIT, and an API edit plus publish turns the
next request into a MISS and then a HIT again, so a publish is live on the next request with no build. Prod still
prerenders (`deploy-prod.yml` untouched). Editors will work directly in EmDash, so the build stops being part of the
content path.

49. **The toolkit assumes prerendering.** `vpr build` (`vitops emdash build`) runs `check-prerender`; `pull-content`,
    `prepare-local-db` and the `deploy` scripts exist only to bake content into HTML; the reusable
    `site-deploy-emdash.yml` runs them; the `emdash-content-and-deploys` skill and the template pages all say
    "everything is prerendered". **Local workaround:** `deploy-dev.yml` runs `astro build` and skips those steps; the
    pages no longer export `prerender`. The "block type with no component" build check is lost, which is accepted:
    it cannot exist when pages render at request time. **Fix:** make on-demand rendering with route caching the
    template default (pages call `Astro.cache.set(cacheHint)`, `cache: { provider: cacheCloudflare() }`,
    `toolbar: 'client'`); keep `check-prerender` and `pull-content` only for sites that opt back in to prerendering;
    rewrite the skill and `AGENTS.md` text. (Open work upstream on making this the default.)
50. **Nothing warms the cache after a publish.** A publish purges the cache by tag, so the first visitor after it pays
    for a render from D1. **Fix:** the Vitops EmDash plugin (or a `content:afterPublish` hook) requests the affected
    URL after a save or publish to fill the cache, for example the entry's URL plus its listing pages and the home page.
    It needs the entry's public path (the collection's `urlPattern`), a short delay or a purge-complete signal so the
    request does not re-fill a stale entry, and a way to skip pages that are not public. Unverified: whether
    `content:afterPublish` fires for scheduled publishes and for REST writes, and whether a purge by tag is finished
    when the hook runs.
51. **The page template has to remember the cache hint.** A new public route that forgets `Astro.cache.set(cacheHint)`
    is cached for the 2-hour default and is not purged on publish. **Fix:** a helper in `@getvitops/astro` or
    `@getvitops/emdash` that does the query, the 404 and the hint in one call, or a lint rule for routes under
    `src/pages` that read EmDash content.
52. **Editor sees a cached page.** Set `toolbar: 'client'` here so the edit toolbar survives a cached anonymous page.
    Confirm that is also right for the Vitops design-system editor (`designSystemEditor`), which edits live.

### Cards, chips and sub-navigation (2026-11-29)

53. **`vitops_cards` has no icon.** Only `image` (a full image), `href` and `linkLabel`. The mocks put a small icon on
    most cards (about 10 to 20 per page). **Fix:** an `icon` field per card (the icon sprite name already used by
    `/vitops/icons.svg`), shown above or beside the title.
54. **Multiple-select chips.** The mock contact form picks topics with toggle chips. **Fix:** a web component in the
    toolkit (a group of checkbox-backed toggles that submits like a checkbox group and works without JavaScript).
    Interim here: a site.css rule lays a `fieldset.form-group` of `.custom-check` labels out as a wrapping row of
    outlined tags (checked = pine border, box hidden, the native input keeps focus). That covers the look; the
    component is still wanted for the single-select "I’m interested in" chips and for a shared pattern.
55. **Sub-navigation bar.** Built here from a `vitops_widgetArea` holding one paragraph (the page name in bold, then
    links, the last link at the far end) plus `.vt-subnav` in `src/site.css`; four areas exist
    (`subnav-software`, `subnav-marketing`, `subnav-dashboard`, `subnav-software-detail`,
    `subnav-marketing-detail`). **Fix if taken:** a `vitops_subnav` block or widget with `label`, `links` and an
    accent colour; today the markup relies on a paragraph structure and `a:last-child`.
56. **Link bar and tool rows are classes on existing blocks.** `vt-bar` (a headingless `vitops_callout`, text left and
    link right), `vt-tools` (a one-column `vitops_cards` whose cards hold a title and a checklist, shown as outlined
    tags on one row) and `vt-rows` (cards as rows). **Fix if taken:** a `variant` on `vitops_callout` for the bar, and
    `rows` and `tags` variants on `vitops_cards`, so the site CSS can go.

57. **`.rhythm > * + *` counts hidden siblings.** `vitops_form` always renders its success and error notices
    (`.form-notice--target`, `display: none` until the URL fragment names one) before the `<form>`, so the form is the
    third child of `.form-block.rhythm` and takes the rhythm margin, which leaves a blank band at the top of every form
    card. The flow selector matches by position, so no change to `.rhythm` can know a sibling is hidden. **Local
    fix:** `.form-block:not(:has(.form-notice--target:target)) > form { margin-block-start: 0 }`. **Fix:** put that rule
    in the form block's own CSS, or render the notices after the form.

    **Same cause, second symptom (pricing cards):** `.rhythm :where(ul, ol) > li + li` gives every `li` after the first a
    top margin, so in a `.pricing-grid` the second card sits about 7px lower than the first and ends 7px shorter. Local
    fix: `.pricing-grid > .pricing-card { margin-block-start: 0 }`. The framework `.pricing-grid` also has no gap, so cards
    touch; we add a `column-gap`. **Fix:** exempt `.pricing-grid`, `.subgrid` and other grid lists from that rule, and
    give `.pricing-grid` a `--pricing-gap`.

58. **No global `[hidden]` rule.** The generated stylesheet has no `[hidden] { display: none }` reset. The browser's own
    rule is the weakest in the cascade, so any component that sets `display` (`.callout`, `.banner`, `.consent`,
    `.tree`) shows an element that has the `hidden` attribute. The toolkit patches this one component at a time
    (`.banner[hidden]`, `.consent[hidden]`, `.tree__item > .tree[hidden]`), and each new component can repeat the
    mistake. Tailwind's own preflight ships the general rule, `[hidden]:where(:not([hidden='until-found'])) { display:
    none !important; }`, and the other formats' reset should match it. The browsers agree on the base rule; the gap is
    author CSS overriding it, which a reset with `!important` closes for good. **Fix:** add that rule to the shared
    reset in every output format and delete the per-component `[hidden]` patches. A component that needs to reveal
    itself without JavaScript (a `:target` notice) must not use the attribute; it keeps a class rule such as
    `.form-notice--target:not(:target)`.
    **Then (optional, wider):** with `[hidden]` reliable, the flow rule could skip hidden siblings: `.rhythm >
    :not(:where([hidden], template, dialog:not([open]), [popover]:not(:popover-open))) ~ :not(:where(...same...))`.
    `:where()` keeps the specificity at (0,1,0), so the `.rhythm > h2 + p` overrides still win. Leave out `[inert]`
    (an inert element is still painted and takes space) and note that the adjacency rules (`h2 + p`, `p + ul`) would need
    the same change. It does not fix item 57 by itself: the form notices are hidden by a class, not by `hidden`, so they
    would have to move to the attribute (and stop being revealed by `:target`) or be named in the list.

59. **Scaffolded `AGENTS.md` should say: token override before block or rule.** **Action item for the toolkit:** add this
    to the `AGENTS.md` that every scaffolded EmDash app gets. When one page or one section differs from the rest of
    the design, and the difference is an approved deviation, try the smallest tool first: override the design tokens on
    that section (the section `style` field, for example `--title-fs: var(--text-l)` or
    `--region-space-min: 1.5rem`), or add a utility class. Do not create a block or a `site.css` rule for it. A block
    or a rule is worth it only when the same difference repeats across pages. We hit this on the home page: the lead-in
    line and a small heading (two sections) first got a `vt-lead` class and a `site.css` rule. A token override in
    the section `style` field replaced both with no new CSS. Agents default to a block or a class because the
    scaffolded guidance only says `prefer framework classes over bespoke CSS`; it never names the token override
    as the first step. It also pairs with the existing `emdash-custom-blocks` skill, which decides whether a block
    is needed: that skill could list this as its first question.

60. **No posts list, post layout or complete article markup.** The toolkit has no block for a list of posts and no post
    template, so `/resources` and `/resources/[slug]` are hand-written Astro routes over a site-defined `posts`
    collection (title, summary, type, topic, related page, image, body). Gaps found: (a) no `vitops_posts` block
    (filter by type and topic, card per post on the subgrid pattern) so an editor can place a list on a page;
    (b) Portable Text bodies render bare `h2`, `ul` and `ol`, so headings are page-title size and lists lose their
    markers (local fix: a `--heading-fs` override on the wrapper and a few `.vt-post` list rules); (c) the
    `BlogPosting` that EmDash emits for an `article` page has no `datePublished`, `dateModified` or `author`, so
    the route adds its own with the same `@id` to merge; (d) `Layout` needed `collection`, `pageType`, `crumbs` props and
    a `head` slot, which the scaffolded layout lacks. **Fix:** ship a post layout and list block, fill the dates and
    author (from the byline) in the emitted `BlogPosting`, and give the Portable Text output a documented class.

### Blocks without an `@getvitops/astro` component (2026-12-05)

61. **Most `@getvitops/emdash` blocks have no standalone Astro component.** Checked against `blockComponents` in
    `emdash/src/astro/index.ts`. Only 12 of the 28 blocks are thin adapters over an `@getvitops/astro` component:
    `location` (`LocationPage`), `entries`, `form` (`ContactForm`), `tabs`, `reviews` (`Carousel`, `Marquee`,
    `ReviewCard`, `Subgrid`), `gallery`, `carousel`, `marquee`, `nav` (`SiteNav`), `tree`, `cards` (`Cards`,
    `Subgrid`) and `stats` (`Counter`). The rest:
    - **Half-split (3).** `hero` imports only `ScrollCue`; `accordion` and `testimonial` import only the JSON-LD
      schema (`schemas/FAQ`, `schemas/Review`). The visible markup is duplicated inside the block.
    - **Markup only (8).** `actionLink`, `badges`, `callout`, `details`, `embed`, `logos`, `pricing` and `steps` are
      framework CSS classes written inside the block renderer. No Astro component exists for a non-EmDash site.
    - **Bare web component (3).** `banner` (`wc-dismissable`), `copyButton` (`wc-copy`) and `imageCompare`
      (`wc-image-compare`) emit the element directly, with no typed-props wrapper.
    - **Structural, fine as is (2 plus `section`).** `band` and `widgetArea` (and `vitops_section` in
      `blockTypeComponents`) depend on Portable Text and EmDash widget areas, so they belong in the plugin.

    Name clashes to avoid: `astro/Details.astro` is a nav dropdown (`label` plus `items`), not the `vitops_details`
    block's native `<details>`; `astro/Stepper.astro` is a one-step-at-a-time form, not `vitops_steps` (an `<ol>` on
    the `.steps` pattern). **Effect:** those patterns are not reusable outside EmDash (Astro-only, Bricks, plain
    CSS) and do not appear in `vitops docs components`, so the "diff your markup against the component list" step
    cannot find them. **Fix:** move the markup-only and half-split renderers into `@getvitops/astro/components`
    (`Callout`, `Pricing`, `Steps`, `Logos`, `Badges`, `Banner`, and the visible parts of `Hero`, `Accordion` and
    `Testimonial`), leaving each block a field-mapping adapter like the 12 above. Bare web-component blocks can
    follow, lower priority. File upstream through the `vitops-report-issue` skill.

### Prod-first and the stage CLI, alpha.17 (2026-12-12)

Found while moving this site to prod-first with `vitops setup stage` and the `db … --target stage`
commands. File through the `vitops-report-issue` skill.

62. **`vitops setup stage` names resources from `package.json`, everything else from `wrangler.jsonc`.**
    `setup stage` uses `projectName()` (the package name, here `vitops-website`) for `<name>-stage` and
    `<name>-media-stage`, and for the stage `defaultUrl`. `db copy`, `guard-stage` and
    `emdash wrangler --env stage` derive the stage database from wrangler's `database_name` and the worker
    name (`vitops-ca-v2`). When they differ, `setup stage` creates `vitops-website-stage` and every later
    command looks for `vitops-ca-v2-stage`, which does not exist. **Workaround here:** renamed the
    package to `vitops-ca-v2`. **Fix:** derive the stage names from wrangler in `setup stage` too, or
    refuse when the package name and the wrangler names disagree.
63. **The generated stage workflows call `@v1`, which has no stage support.** `deploy-stage.yml` passes
    `site-env: stage` to `site-deploy-emdash.yml@v1`, but the `v1` tag predates that input, and
    `site-sync-stage.yml` does not exist at `v1`. The first stage push fails. **Workaround here:** both
    pinned to design-system `main@37372ec`. **Fix:** move `v1` (or cut `v2`) when the scaffold starts
    depending on a new input.
64. **No stage-to-prod path for content.** The CLI copies prod → stage only. A large change that needs
    content or schema edits must be done twice (stage, then prod) by hand or by a site script. **Ask:** a
    `vitops emdash schema diff|apply --from stage --to prod` (the promote workflow's schema diff, as a
    command) and a way to replay selected entries, behind the production approval.
65. **`db copy --target stage` does not look the stage database up by name.** Without `STAGE_D1_ID` in
    the environment it fails with "The target database id is not set.", while `emdash wrangler --env
    stage` finds the same database through `wrangler d1 info`. Make them agree.
66. **Media is skipped silently without R2 S3 keys.** `setup stage` copied the database and printed
    "Skipped media", leaving every image broken on stage. With few objects, `wrangler r2 object get/put`
    (or the R2 REST API with the Cloudflare token the command already has) would do. Copied by hand here
    (2 objects).
67. **`setup stage` does not mark the fresh copy as synced,** so the first `sync-stage` run and
    `db guard-stage` report "no sync marker" and need `--force` on a database that is an exact copy.
    Call `mark-synced` after the initial copy. The guard's messages also still say "Dev".
68. **`setup stage` rewrites `vitops.json` with `JSON.stringify`,** expanding every inline array. Patch
    the one key, or run the formatter after.

## Local block registry

All site-local blocks are `local (frozen)`: they are bespoke site code, not upstream candidates. Add no new `vt_*` types; compose with `vitops_*` blocks, HTML blocks and widget areas instead. Retire one only when its content can be rebuilt from those.

| Local block    | What it is                                         | Verdict           | Upstream shape                                                                                       |
| -------------- | -------------------------------------------------- | ----------------- | ---------------------------------------------------------------------------------------------------- |
| `vt_hero`      | Hero with two option cards, pine and amber accents | **Keep**          | two-colour accents and a cards slot (item 9)                                                         |
| `vt_pillars`   | "Two services. One team." panels                   | **Deleted**       | renderer, block type and CSS removed; home uses `vt_section` + `vitops_cards`                        |
| `vt_compare`   | Two companies versus one connected funnel          | **Site-specific** | this site's argument; revisit only if a second site needs A-vs-B                                     |
| `vt_dashboard` | Sample dashboard with sample data in code          | **Site-specific** | the product's portal mock; generic kernel is `vitops_stats` tiles                                    |
| `vt_estimate`  | Cost estimator (`src/components/blocks/Estimate`)  | **Site-specific** | this site's pricing logic; `Range`/`Stepper`/`Format` not yet adopted (see `vitops docs components`) |
