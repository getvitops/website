# Vitops dev site: design fixes to match the mockups

## The page mockups (source of truth)

**Design canvas (the main reference):** https://claude.ai/artifact/FAuqK1XUuA1LjSv4bj3vFw
Title: "Vitops website mockups: desktop, tablet and mobile". This canvas holds the approved design for every page and **overrides any other mockup files**. It already includes:

- every decision in this file;
- the dev site's current wording;
- the "lost lead" story on Home;
- the rebuilt Pricing page;
- the dev-style header with the mobile menu;
- the flat background;
- the linked footer headings.

How it's organised:

- **One tab per page** (Home, Managed software, Pricing…). Each tab has the page as artboards at **Desktop 1440**, **Tablet 768** and **Mobile 390**. Long pages are split into "part 1 of 2", "part 2 of 2" and so on; read them in order.
- The **"Full pages"** tab has each page as a single scrollable artboard. Open one to scroll the whole page.
- The mobile menu, open, has its own artboard.

**Offline copies of the same designs:**

- `Vitops_Responsive_Mockups.zip`: an export of the canvas. Unzip it into `/mockups-responsive`.
  - `pages/`: every page as HTML you can open and resize.
  - `screenshots/`: every page at 1440, 768 and 390px.
  - `css/`: the page styles.
    Use this whenever you can't open the canvas directly, and for screenshot comparisons.
- `Vitops_Website_HTML.zip`: the **original** desktop mockups, which Part 2 refers to by filename (unzip into `/mockups`). They are older than the canvas, so use them only to copy markup and CSS for a component. Where they differ from the canvas (wording, Home story, Pricing, header, background, footer), **the canvas wins**.

**Dev site:** https://vitops-ca-v2-dev.getvitops.workers.dev/

> **If you can't access the designs, stop and tell the user.** Before starting any work, check that you can open at least one of these: the canvas link, or the unzipped `/mockups-responsive` folder with its screenshots. The canvas is private unless it has been shared with you, so a sign-in page, "not found", "no access" or an empty page means you can't see it.
>
> - If you can't open the canvas, say so to the user plainly, e.g. _"I can't open the design canvas at https://claude.ai/artifact/FAuqK1XUuA1LjSv4bj3vFw. Can you share it with me, or add Vitops_Responsive_Mockups.zip to the repo?"_ If the responsive zip _is_ available, carry on with it and mention that you're using the export.
> - If you can open neither the canvas nor `Vitops_Responsive_Mockups.zip`, **don't start building from memory or from this file alone.** Ask the user for access first. Descriptions here aren't enough to match the design.
> - If a specific page, artboard or screenshot is missing or won't load, tell the user which one before working on that page. Don't guess it.

> ## ⚠️ Top priority: coloured words and figures
>
> This is where the dev site misses the mark most. **Before anything else, read G17 and Appendix A.** On every page, rebuild **every coloured word** and **every figure** (diagram, mock card, timeline, chart, before/after panel) exactly as it is in the mockup. Don't simplify a figure into a plain list or bullet cards, don't drop the colour from a number or label, and don't replace a figure with a stock icon. If you're unsure, open the mockup file and copy its markup and CSS for that block.
>
> **Take your time and work one page at a time.** Screenshot the mockup and the dev page often. Move to the next page only when a side-by-side screenshot shows no differences (see "Screenshot check, page by page" below). Speed doesn't matter here; matching the mockups does.

## Decisions already made (don't ask again)

1. **Coloured "subheaders":** only the small kicker label above each heading is coloured. Large headings stay white (G2).
2. **Homepage "two companies" graphic:** replace it with the "lost lead" story (Home, item 4). The canvas has the exact design.
3. **Backup and security page:** build later. Not part of this round (Part 3).
4. **Icons:** use the mockup's SVG line icons, or a similar, better-looking line icon from the site's icon library. Never emoji. Colour them exactly as in the mockup. **Checkmarks are the exception: copy them exactly as in the mockups** (G5).
5. **Website accessibility service page:** build at `/website-accessibility`. The legal statement stays at `/accessibility` (Part 3).
6. **Data privacy page:** build later. No link to it until it exists (Part 3).
7. **Funding banner on Contact:** remove it.
8. **Resources page:** build later. Hide it from the menu and footer for now (Part 3).
9. **Homepage H1:** "We run your software and your marketing." / "You run your business." on two lines.
10. **Industry "Learn more" links:** to the industry page if it exists, otherwise to `/contact`.
11. **Mobile menu:** the three services are always shown under "Services" in the burger menu (G15).
12. **Background:** keep the flat dark background, with no grid. The homepage hero glow stays (G3).

## How to use this file

- This file covers **design and layout only**. Keep the wording that's on the dev site now. Change text only where an item below says to.
- When an item says to "port" a mockup component, copy its markup structure and CSS from the named mockup file and class, then rebuild it as a component in the dev codebase (Astro). Use the dev site's tokens where they exist. The mockup values are:
  - `--bg #141b26`, `--card #1a2230`, `--line #ffffff26`, `--soft #ffffff14`
  - `--text #eef1f5`, `--muted #a7b0bd`, `--pine #81b9a1` (Managed software / general), `--pineD #4A9075`, `--amber #f5b94a` (Marketing)
  - Fonts: Geist and Geist Mono
- **Pillar colour rule:** Managed software pages, and general pages (Home, About, Contact, Pricing, Dashboard, Industries, Funding), use **pine green** for accents: kicker labels, buttons, check icons, step circles, text links and hero glow. Digital Marketing pages (Digital marketing, Websites, Ads, SEO, Business profiles, Social media, Reviews and email) use **amber**. Several marketing pages on dev mix in green buttons. Fix those too.
- Check every change at 1440px, 1024px, 768px and 390px wide.

### Screenshot check, page by page (required)

Take as many screenshots as you need. Screenshotting the mockups and the dev site several times per page is expected, not wasteful.

1. **One page at a time.** Pick a page, and finish it completely before you touch the next one. Follow the order in Part 2: Home first, then Managed software, Digital marketing, Pricing, and so on. Don't make quick passes across many pages.
2. **Screenshot the mockup first.** Use the page's canvas artboards, or `/mockups-responsive` (pages and screenshots).
   - Open `/mockups-responsive/pages/<page>.html` in a headless browser such as Playwright, at 1440px wide (or use the canvas artboard).
   - Take a full-page screenshot, plus close-up screenshots of each section that has coloured words or a figure (see Appendix A).
   - Use the real fonts (Geist and Geist Mono) so text wraps the same way.
3. **Build the page, then screenshot the dev page** at the same width and the same sections.
4. **Compare them side by side, section by section.** Check:
   - layout: columns, order, alignment and spacing;
   - every coloured word and its colour;
   - every figure, with all its labels, numbers, tags, ticks, timestamps, captions and lines;
   - icons: the same icon (or an equivalent library icon) in the same spot and the same colour, plus borders, backgrounds and tints;
   - font sizes and weights;
   - buttons and their colours;
   - how headings and paragraphs wrap.
     If you can, also run a pixel diff (e.g. `pixelmatch`) to find areas that differ. Treat it as a pointer only: the side-by-side check decides.
5. **Fix, re-screenshot, compare again.** Repeat until the screenshots show no differences, apart from the wording that's meant to come from the dev site.
6. **Repeat steps 2–5 at 768px and 390px.** Compare against `/mockups-responsive/screenshots/<page>_768.jpg` and `_390.jpg`, and follow the stacking rules in "Responsive layout" below. Check that the mobile menu opens correctly.
7. **Only then move on.** Before starting the next page, write a short note for the page you just finished:
   - the page name;
   - the screenshots compared, at 1440, 768 and 375px;
   - "Appendix A items all match";
   - any differences you couldn't fix, and why.
     If anything still differs and you can't fix it, flag it in that note. Don't skip past it silently.

Don't mark a page done from reading the code alone. A page is only done when a screenshot comparison confirms it matches the mockup.

### Working order and progress log (required)

This is a big job: 36 pages, plus global components. It will likely run over more than one session.

1. **Set up first:**
   - Unzip the mockups.
   - Check that you can access the designs (see the top of this file).
   - Make sure the local dev server runs and Playwright and the Geist fonts work for screenshots.
2. **Do the global fixes before the pages.** That's Part 1: G1–G17, header, footer, FAQ, ticks, pricing strip, CTA and form styles. Most pages reuse these components, so fixing them once fixes them everywhere. Screenshot one page that uses each component to confirm it.
3. **Then go page by page** in the Part 2 order, using the screenshot check above.
4. **Keep a progress log** in the repo at `docs/design-progress.md`. After each page, add:
   - the page name;
   - status (done, or done with flagged differences);
   - the screenshot widths checked;
   - any differences flagged for the user.
     Commit after each finished page with a clear message. If a session ends or runs out of context, the next session reads this log first and carries on from the next unfinished page. It doesn't redo finished pages.
5. **Stop and ask the user** whenever the canvas, this file and the dev site disagree in a way this file doesn't settle. Don't guess.

### What the mockups don't show (keep or add these)

The mockups are static pictures of each page. Keep everything that already works on dev, and only change how it looks:

- **Keep dev's behaviour.** Don't remove or break any of these:
  - forms: submission, validation, spam protection and success/error messages;
  - the estimator's calculations;
  - analytics and the cookie banner;
  - redirects;
  - SEO: page titles, meta descriptions, canonical tags, schema (including FAQPage), image alt text and heading order (one H1 per page).
    Restyle forms and the estimator to match the canvas, but keep their logic.
- **States the mockups can't show.** Make these consistent across the site, in the mockup's style:
  - hover and focus on links, buttons, cards and pills;
  - the selected state of form pills;
  - error and success messages on forms;
  - the open state of the mobile menu (there's a canvas artboard for it);
  - FAQ open and closed (G16).
    Focus rings must be visible.
- **Accessibility:** don't go below WCAG AA contrast. Muted grey text on the dark background is the tightest, so check it. Coloured words and ticks need text or labels, not colour alone, to carry meaning.
- **Performance:** the Websites page promises a 90+ PageSpeed score, so the Vitops site itself must score 90+ too.
  - Build figures in HTML, CSS or inline SVG, not images.
  - Don't add heavy libraries.
  - Run Lighthouse (mobile) on Home, Pricing and one service page at the end.
- **Use dev's codebase conventions** (Astro components and the existing tokens). Make each repeated figure or card style one reusable component, rather than copying markup onto every page.

### Responsive layout: follow the tablet and phone mockups (required)

Don't guess how a page should collapse on smaller screens. The tablet (768px) and phone (390px) mockups show exactly how content should stack, reorder and resize. Use them as the spec for every page.

**Where they are**

- The canvas (see "The page mockups" at the top): each page's Tablet 768 and Mobile 390 artboards.
- `/mockups-responsive/pages/<page>.html`: the live responsive mockup. Open it in a browser (or Playwright) and resize to any width to see the layout at that size, not just at the two fixed sizes.
- `/mockups-responsive/screenshots/<page>_1440.jpg`, `_768.jpg` and `_390.jpg`: full-page references. Compare your screenshots against these.
- `/mockups-responsive/css/vitops-responsive.css`: the rules that produce the tablet and phone layouts. Read it to see the intent for each grid. Port the behaviour into the site's own CSS. Don't copy the file in wholesale: it uses container queries and helper attributes made for the canvas.

**What to take from them, section by section**

- **Column count at each size.** For example: 3-up cards → 2-up on tablet → 1-up on phone; 2-column text + figure → stacked on phone; the footer → 2 columns on tablet.
- **Stacking order.** When a 2-column section stacks, follow the mockup's order: usually the text first, then the figure. Some sections are different, so check each one.
- **What stays side by side.** Some small items stay in a row even on phone: stat pairs, price + "/month", tag rows and the bottom bar on tablet. Don't stack everything by default.
- **Figures on small screens.** Each figure either stacks in reading order, or keeps its drawn shape and scrolls sideways inside its card (wide tables, hub and flow diagrams). Match whichever one the mockup does.
- **Type and spacing scale:**
  - Tablet: H1 56px, H2 38px, section padding 88px, side padding 32px.
  - Phone: smaller again, as shown in the screenshots, with 20px side padding.
- **Header:** links show from 768px up. Below that, use the burger menu with the 3 services always listed (G15).
- **Buttons and chips** wrap onto a new line rather than shrinking or overflowing.

**Breakpoints:** desktop from 1280px, small desktop 1024–1279, tablet 768–1023, phone below 768. Inside phone, the tightest layouts apply below 640. Check the in-between widths as well (e.g. 900px and 600px) by resizing the responsive mockup. Nothing should overflow sideways or get clipped at any width.

**Process:** make this part of the screenshot check for each page. Desktop first, then at 768px compare against `<page>_768.jpg`, then at 390px against `<page>_390.jpg`. A page isn't done until all three match.

---

## Part 1: Global fixes (apply to every page)

### G1. Hero spacing and H1 (all pages)

The H1 runs as one very long line, and the paragraph sits right underneath it with no gap. On dev, `h1.section__title` has `max-width: none; margin: 0`, and the next `<p>` has `margin-top: 0`.

- Set the hero H1 to `max-width: 980px` (about 16 to 18 words per line at 76px), so most H1s wrap to **two lines**, as in the mockups.
- H1 size: `76px / line-height 1.02 / letter-spacing -0.035em / weight 600`. Margin: `22px 0 28px`. That gives space below the kicker and keeps the paragraph close to the H1.
- Hero paragraph (lede): `21px / 1.55`, colour `--muted`, `max-width: 800px`.
- Hero top padding about `96px` below the sub-nav. The hero ends with a `1px var(--line)` bottom border.
- Keep the accent words in the H1 coloured (pine or amber by pillar). They must not be italic.

### G2. Kicker labels above every H2 (all pages)

The small uppercase label above each heading (`.section__kicker`, for example "HOW IT WORKS") is white on dev. In the mockups it's coloured.

- Colour: `--pine` on Managed software and general pages, `--amber` on Marketing pages.
- Style: Geist Mono, `13px`, `letter-spacing .08em`, uppercase, `margin-bottom: 18px`.
- **Decided:** only this small label is coloured. The large H2 heading stays white (`--text`).

### G3. Background (decided: keep the live site's look)

- **Keep the dev site's flat background** (`#141b26`) on every page. **Don't add** the mockup's grid pattern; the canvas mockups have been updated to match.
- **Homepage only:** keep the soft green glow at the top right of the hero, as it is now (`radial-gradient(circle, rgba(74,144,117,.14) 0%, transparent 62%)`, 816px, top −256px, right −224px). No glow on other pages.
- The section dividers and section padding in the mockups are optional. Match the canvas.

### G4. "Getting started" step timelines (all pages that have one)

- Use the mockup's horizontal timeline component (`.steps` with 3 steps, `.steps4` with 4): numbered circles joined by a thin horizontal line, step title, then text. The steps sit in a row, not in boxes.
- **Make the numbers and circles green** (pine). Use amber on Marketing pages. On dev they're grey, which is your note on the homepage.
- Right now on dev this section is shown three different ways. Make them all match the mockup:
  - **Home:** correct layout, but the circles are grey.
  - **Digital marketing, Websites:** stacked vertically in a single column. This is wrong.
  - **Software selection, software category pages:** boxed cards with icons. This is wrong.
  - **Managed software:** the section is missing (see that page).

### G5. Icons, the "emojis" (all pages)

The mockups use small line icons, inline SVGs in a 40px rounded tile (`.sicon`, `.ib`), on service rows, category cards, problem cards and contact cards. Dev has removed almost all of them.

- Port the SVG icons from the mockup file for each section listed in Part 2.
- Icon tile style: `40×40`, `border-radius:10px`, `border:1px solid var(--line)`, icon stroke in the pillar colour.
- **Decided:** use the mockup's SVG line icons, not emoji characters.
- **Match the mockup's icons (priority).** Wherever the mockup shows an icon, the site must show an icon that means the same thing, in the same spot.
  - **Default:** copy the mockup's inline `<svg>`.
  - **Allowed:** if the site's icon library (e.g. Lucide) has a similar icon that looks cleaner or more polished, use it instead. It must still match:
    - the meaning (a calendar stays a calendar, a lock stays a lock);
    - the line style (outline, not filled; a similar stroke weight, about 1.5–2px; rounded ends);
    - the size and colour (below).
  - Use the same icon set across the whole site, so library icons and copied icons don't look mixed.
  - Don't drop an icon, and don't add icons where the mockup has none.
  - This covers every icon: service and category tiles, problem and contact cards, the ✓ ticks in lists, arrows (› ▲ ▼), status dots, the FAQ +, the burger menu and icons inside figures.
  - **Within figures** (diagrams, timelines, sample cards), keep the mockup's icons exactly as they are unless a library icon is clearly the same symbol.
- **Checkmarks are the exception: copy them exactly (high priority).** The library-icon allowance above **does not apply to checkmarks**. Ticks are a signature detail of the mockups, so they must match exactly: shape, size, fill, colour, tick glyph and alignment. Don't use a library check icon, an emoji (✅ ✔️), a bare tick with no circle, or a square box. The mockups use these tick styles:

  | Style                                   | Where it's used (examples)                                                                                                     | Exact spec                                                                                                          |
  | --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------- |
  | **Filled tick, green**                  | Home "Software services" card, Managed software outcomes, Pricing "Managed software plan" list, software-page include lists    | 20px circle, `background:#81b9a1`, ✓ in `#0f151e`, 11–12px, weight 700, centred (`display:grid;place-items:center`) |
  | **Filled tick, amber**                  | Home "Marketing" card, Websites paths and "what's included", Ads comparison ("Us" column), Pricing marketing cards and add-ons | Same as above, with `background:#f5b94a`                                                                            |
  | **Filled tick, amber, large**           | "What's included" checklist cards on Digital marketing, Business profiles and SEO and AI search (`.chk`, `.inc`)               | **22px** circle, amber, ✓ 12px weight 700. Rows are 15px top and bottom with a 1px `--line` divider between rows    |
  | **Split tick (half amber, half green)** | Pricing package lists, for items that cover both software and marketing                                                        | 20px circle, `background:linear-gradient(90deg,#f5b94a 50%,#81b9a1 50%)`, dark ✓                                    |
  | **Outlined tick, green**                | "Setup" checklists in figures (software category pages, AI where it helps): items not yet done                                 | 20px circle, transparent fill, `1.5px` border in `#81b9a1`, ✓ in `#81b9a1`, weight 600                              |
  | **Done tick, green**                    | Timelines (Joining and leaving, Support), finished setup steps, Backup and security list                                       | 20px circle, filled `#81b9a1` with a matching border, ✓ in `#0f151e`                                                |
  | **Faded tick**                          | The "them" column in comparisons (Ads, About)                                                                                  | 20px circle, transparent, `1px solid #ffffff40`, ✓ in `--muted`                                                     |
  - **Layout:**
    - The tick sits to the left of the text, `flex:none`, with a 12–14px gap.
    - It lines up with the **first line** of the text (`margin-top:1–2px`), so it stays put when the text wraps.
    - Rows use `display:flex; align-items:flex-start`.
  - **Colour follows the card or page:** green on software and general content, amber on marketing content, and split only where the mockup shows it. On Home and Pricing, each card uses its own pillar colour.
  - The ✓ can be the text character (as in the mockups) or an inline SVG check, as long as it looks identical: the same weight, the same size inside the circle, and dark on filled circles.
  - Check the ticks in **every** screenshot comparison, and zoom in on them. Wrong colour, wrong size, a missing circle or poor alignment all count as a difference.

- **Colour each icon exactly as the mockup does.** Match:
  - the stroke or fill colour (usually the pillar colour: `--pine` #81b9a1 on software and general pages, `--amber` #f5b94a on marketing pages; red #ff8a80 for problem icons);
  - the tile background and border tint;
  - the icon size (usually 28px inside a 40px tile).
    Where the mockup's SVG has the colour hard-coded (e.g. `stroke="#81b9a1"`), keep it, or set it with `currentColor` plus the matching CSS colour. Don't let icons fall back to white or grey. Check icon colours in the screenshot comparison for every page.

### G6. Illustrations and "visual components" replaced by plain cards (most pages)

This is the biggest difference. Almost every service page in the mockups pairs text with a small illustration: a comparison table, a checklist panel, a tracker, a connection map, a sample request, a log, and so on. On dev, nearly all of these have become plain cards with bullet points, and the 2-column "text + visual" layouts have been stacked into one column.

- Build these as reusable components, then restore them page by page as listed in Part 2:
  - `.ba` before/after comparison (two panels: red "Today" label, green "With Vitops" label, rows with a status on the right)
  - `.setup` checklist panel (title, "4 of 5 done" progress bar, rows with check circles)
  - `.rec` recommendation card ("Keep" and "Switch" tags, two-cell cost footer)
  - `.trk` table/tracker panel
  - `.cmap` connection map (from → to rows with "Built-in", "Custom built" or "AI step" tags)
  - `.prac` left-border practice list
  - `.split` 2-column layout
- Layout rule: when a mockup section shows text on one side and a visual on the other (`.prac` + panel, or `.split`), keep it as **2 columns at ≥1024px**, stacking only on mobile. Alternate which side the visual sits on, as the mockup does.
- Keep the small caption under sample visuals ("Sample business shown.", `.flowcap`), as in the mockups.

### G7. Pricing strip on service pages (all service and software pages)

The mockups end each service page with a `.pstrip` card: a mono "PRICING" label, a bold title ("Included with Managed software" or "$500 a month, plus ad spend"), one line of detail, and an outline "Estimate your cost" button on the right. Under the card is one line with a small coloured dot: "See … in your Business Health Dashboard … Estimate yours ›".

- On dev, this is loose text with a filled button and a text link. Rebuild it as the card.
- Keep dev's current prices and wording. Only the layout changes.

### G8. Final call-to-action band (all pages)

The mockups use `.ctab`: a full-width band with no card or border, a centred H2, a short paragraph, two buttons, and a soft radial glow behind it.

- On dev, this is a boxed card with a coloured border. Remove the box so it's a full-width band.

### G9. "You may qualify for funding" banner (all pages that have it)

The mockups use `.fund`: a **full-bleed band** (edge to edge, not a card) with a tinted background (`#81b9a112` on IT/general pages, `#f5b94a12` on Marketing pages), 1px tinted borders top and bottom, `padding: 44px 0`, a round "$" icon on the left, the title and text, and the button on the right.

- On dev, this is a centred boxed card, sometimes amber on IT pages. Rebuild it as the band, left-aligned, in the pillar colour.

### G10. Forms (Home, Managed software, Digital marketing, Dashboard, Pricing, Contact, Websites, Ads)

- **Choice fields as pills, not dropdowns.** "I'm interested in" and the page-specific multi-choice fields are `.chips` / `.chip` pill toggles in the mockups (`padding:10px 16px; border-radius:999px; border:1px solid var(--line)`, selected state has a pillar-colour border). Dev uses `<select>` for all of them.
- **Page-specific first field,** as in each mockup:
  - Digital marketing, Websites, Ads: "Your website" plus a service pick-list
  - Dashboard: "Which tools do you use?"
  - Pricing: "How many people are on your team?" pills
  - Managed software: "What software do you use?"
- **Submit button:** full width, filled in the pillar colour (green or amber), dark text. On dev it's grey and looks disabled.
- **"Or email hi@vitops.ca"** goes in the **left column, under the intro paragraph** of the "Tell us…" section, as in the mockup. On dev it sits under the form. _(Your note, homepage image 3.)_
- Contact page only: the left column also has the "Not ready to talk yet?" quick links (Free review ›, Funding programs ›).

### G11. Cross-link strips (service pages)

The mockups use `.linkbox`: a full-width bordered row with a sentence on the left and a pillar-coloured link on the right (for example "Paying for licences nobody uses? … Licences and cost control ›"). Dev shows these as plain text. Rebuild them as the strip.

### G12. Industry chips blocks (Home, Digital marketing, About)

- Use 2 columns: kicker + H2 + paragraph + link on the **left**, industry chips on the **right**.
- The "See industries we work with ›" link sits **under the heading on the left**, styled as an outline button on Digital marketing and About. _(Your note, homepage image 6.)_

### G15. Header and mobile menu (decided)

- **Keep the dev site's header as it is:** sticky glass bar, logo, Services ▾ / Industries / Pricing / About, and the "Talk to us" button. No Client portal button. The canvas mockups now match it.
- **Mobile menu change:** in the burger drawer, **show the three services all the time** under "Services", with no dropdown arrow and no tap to open: Managed software, Digital Marketing and Business Health Dashboard, each with its one-line description. Then Industries, Pricing and About.
  - On the dev site this means removing the `<details>` toggle (`.sitenav__disclosure`) in the drawer and always showing `.sitenav__submenu` below the burger breakpoint. Keep the desktop "Services ▾" dropdown as it is.
  - Reference: the "Home: Mobile menu open" artboard on the canvas.

### G13. Footer: match the mockup (applies to every page)

The footer content on dev is already right: the same 5 groups, links, address and legal links as the mockup. **Only the styling is off.** Dev uses larger type (17px everywhere), small uppercase mono headings, white address and tagline text, very little padding, and 5 squeezed columns on tablet. Change only the CSS. Keep the existing `.sitefooter__*` markup, the `<address>` element and the `tel:`/`mailto:` links.

**What's different on dev today (at 1440px)**

| Element                                            | Dev now                                                                              | Mockup (target)                                                                                                                 |
| -------------------------------------------------- | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------- |
| Footer padding                                     | 20px top and bottom                                                                  | **56px top, 48px bottom**                                                                                                       |
| Column gap                                         | 20px                                                                                 | **40px** (row gap 40px)                                                                                                         |
| Logo                                               | 27.8px wordmark                                                                      | **22px**, weight 600, mark 30×26, gap 10px                                                                                      |
| Description ("Marketing and software management…") | 17px, margin-top 21.6px                                                              | **15px / line-height 1.6**, `--muted` (#a7b0bd), margin-top 16px, max-width 300px                                               |
| Tagline ("Run the business, we run the rest.")     | 17px                                                                                 | **15px**, `--text` (#eef1f5), weight 400, margin-top 14px                                                                       |
| Column headings                                    | 13.3px **uppercase mono** eyebrow, weight 400, letter-spacing 1px, margin-bottom 8px | **14px Geist, weight 600, sentence case**, no letter-spacing, `--text`, margin-bottom 14px. Drop the `font-eyebrow` class here. |
| Heading text                                       | "Digital Marketing"                                                                  | **"Digital marketing"** (lower-case m, to match "Managed software")                                                             |
| Links                                              | 17px, `--muted`, 4px top/bottom padding                                              | **15px**, `--muted`, weight 400                                                                                                 |
| Space between links                                | 2px gap plus padding                                                                 | Each item on its own row, about **30px apart** (see below)                                                                      |
| Address lines                                      | 17px **in `--text` (white)**, so they look bold next to the links                    | **15px `--muted`**, same as the phone and email links below it, on the same 30px rhythm                                         |
| Bottom bar                                         | border colour #2b3340, padding-top 16px, border only at ≥768px                       | **margin-top 48px, padding-top 24px, border-top 1px `--line` (rgba(255,255,255,.15)) at every width**                           |
| Copyright                                          | 14.9px `--text`                                                                      | **14px `--muted`**                                                                                                              |
| Legal links                                        | 17px, gap 20px                                                                       | **14px `--muted`, gap 16px**                                                                                                    |

**Link spacing (the part that matters most for the look).** The mockup rows look evenly spaced at about 30px. Don't copy the mockup's `line-height:2`, though. With that, wrapped items like "Software selection and setup" or "Support and vendor management" get a 30px gap _inside_ the item, so they look like two separate links. Use this instead:

```css
.sitefooter__list--column {
  gap: 6px;
}
.sitefooter__link,
.sitefooter__address {
  font-size: 15px;
  line-height: 1.6;
  color: var(--color-text-neutral-muted);
} /* #a7b0bd */
.sitefooter__link {
  padding: 0;
  display: inline-block;
}
.sitefooter__address {
  font-style: normal;
  margin-bottom: 6px;
}
```

Single-line items then sit about 30px apart, like the mockup, and a wrapped item stays tight (24px line-height).

**Hover and focus:** links go `--muted` → `--text` on hover, with no underline. Footer heading links (see below) go `--text` → `--pine`. Show a visible focus ring.

**Heading links:** "Managed software" and "Digital marketing" become links, to `/managed-software` and `/digital-marketing` _(your note, footer image 5)_. They keep the heading style; only the colour changes on hover. "Company" and "Contact" stay plain text.

**Grid**

- **Desktop (≥1024px):** `grid-template-columns: 1.4fr repeat(4, minmax(0,1fr)); column-gap:40px`, inside the same 1200px container as the page (24px side padding). The brand column comes first. Contact is the last column.
- **Tablet (768–1023px):** dev squeezes all 5 columns into 768px, so every link wraps 2–4 times. Use the mockup's **2-column grid**: `grid-template-columns:1fr 1fr; gap:40px`, in the order Brand · Managed software / Digital marketing · Company / Contact. Container side padding is 32px.
- **Phone (<768px):** dev stacks everything in one long column of about 1,100px. The mockup uses 2 columns, but there the brand text gets squeezed into a 155px column. Use this instead: **brand spans both columns** (`grid-column:1/-1`, description max-width 300px), then 2 columns below it (Managed software + Digital marketing, then Company + Contact). Use 32px row gap, 24px column gap and 20px side padding. Links can wrap. Keep them at 15px.
- **Bottom bar:**
  - Copyright sits on the left and the legal links on the right, from 768px up.
  - Below 768px it stacks: copyright first, then the legal links wrapping on one or two lines, with a 12px gap.
  - The top border shows at every width. Dev currently drops it on phones.

**Footer top edge:** keep dev's 1px top border, but use `--line` (rgba(255,255,255,.15)) instead of #535b69 so it matches the section dividers and the bottom bar. The footer stays on the flat page background, with no card or fill.

**Check:**

- At 1440px the footer is about 465px tall, with 5 columns and headings in sentence case.
- At 768px it has 2 columns and no link wraps more than once.
- At 375px the brand is full width with 2 columns below it.
- The address looks the same weight as the phone and email links.

### G14. Count-up stats

Big stat numbers (11 hrs/week, 82%, 40%, 98 and so on) start at 0 and count up when scrolled into view. If someone scrolls quickly, or a screenshot is taken, they show "0 hrs/week", "1%" or "4". Render the **final number in the HTML**, and only animate when JS runs and `prefers-reduced-motion` is not set.

### G16. FAQs are drop-downs (decided)

The mockups show every FAQ answer open. That's only so the copy can be reviewed. **On the site, every "Common questions" section is an accordion:** show only the questions, and open an answer when its question is clicked. This applies to all 29 pages that have an FAQ, including Pricing, Funding, Contact and every service page.

- **Markup:** one `<details>` per question, with the question in `<summary>` and the answer below. Don't use the mockup's `<div class="q"><h4>…</h4><p>…</p></div>`. Keep the question text inside a heading for structure, e.g. `<summary><h3 class="q-title">…</h3></summary>`. Use `<details>`, which works without JS, rather than a JS-only toggle. That way the answers stay in the HTML for Google and AI search, and the FAQPage schema still matches what's on the page.
- **Default state:** all questions closed, including the first. Opening one does not need to close the others.
- **Layout:** keep the mockup's two-column grid on desktop and one column on tablet and phone. Each question is its own row with the same card or border style as now. The whole row is clickable, not just the text.
- **Indicator:** a `+` / chevron icon at the right of each question in `--pine` (`#81b9a1`). It rotates or turns into `−` when open. Hide the default marker with `summary{list-style:none}` and `summary::-webkit-details-marker{display:none}`.
- **Hover/focus:** the question text goes `--text` → `--pine` on hover. Show a visible focus ring for keyboard users. The minimum tap height is 48px.
- **Animation:** the answer fades or slides open over about 200ms. Turn it off under `prefers-reduced-motion`.
- **Spacing:** keep the open answer's padding and font as in the mockup (body text, `--muted` colour). There should be no layout jump in the second column when an item in the first column opens. Use `align-items:start` on the grid.

---

### G17. Coloured words and figures: rebuild them exactly (top priority)

The mockups use colour on **words** and detailed **figures** to tell the story at a glance. The dev site mostly loses both: numbers and labels come out white, and figures become simple card lists. That's the biggest reason the dev site doesn't feel like the mockups. Treat this as the most important work in this file.

**Colour rules (use the tokens, not new values)**

| Colour | Token / value     | Used for                                                                                                                                                                                     |
| ------ | ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Green  | `--pine` #81b9a1  | Software side, Vitops, good outcomes: "Job won", "Everyone protected", "▲ 8% from last month", big software stats (82%, 45%, 60%), step labels on software pages, "Vitops" nodes in diagrams |
| Amber  | `--amber` #f5b94a | Marketing side, plus anything that needs attention: "Worth a look", "3 unused", big marketing stats (11, 15+, 73%), journey step labels and tags on marketing pages                          |
| Red    | #ff8a80           | Problems, losses and "before" states: "Job lost", "Nobody", "Typed by hand", "Forgotten", crossed-out costs, the dashed break line                                                           |
| Muted  | `--muted` #a7b0bd | Secondary text in figures: captions, "Sample business shown.", timestamps                                                                                                                    |

- **Coloured words:**
  - Colour only the exact word, number or phrase that's coloured in the mockup. Usually that's a `<span>` or `<b>` inside a sentence or card, not the whole line.
  - Keep the same weight and size as the mockup. Big stats are large and semibold, and deltas are small.
  - Arrows (▲ ▼), ✓ ticks and status dots use the same colour as their word.
- **Pillar colour follows the page:**
  - Software pages: green highlights.
  - Marketing pages (Digital marketing, Websites, Ads, SEO and AI search, Business profiles, Social media, Reviews and email campaigns, Data privacy, Accessibility): amber highlights.
  - Red is used on both, only for problems.
  - Pages that cover both (Home, Pricing, Estimate, Dashboard, About, Industries) use each colour for its own side.
- **Tinted backgrounds:**
  - Tags, pills and badges in figures use the colour at about 12–15% opacity for the background, the full colour for the text, and a 1px border at about 30% opacity. For example: `background:rgba(129,185,161,.14); color:#81b9a1; border:1px solid rgba(129,185,161,.3)`.
  - Copy the exact values from the mockup CSS for each class.
- Don't add colour that isn't in the mockup. Headings stay white (Decision 1).

**Figures**

- Every figure listed in Appendix A must exist on the dev page, in the same section, with the same layout:
  - columns, rows and order;
  - the same contents: every label, number, tag, tick, timestamp, caption, arrow and connector line;
  - the same colours.
- **Build figures in HTML and CSS (or inline SVG where the mockup uses SVG), not images.** The text must be real, selectable text.
- **Copy, don't reinterpret.** Each figure's markup and CSS is in the mockup file. Port the class's CSS from the mockup's `<style>` block into the site's component CSS. Keep sample names and numbers (Maria Chen, Jordan, 22 people, $1,045 → $608, 5:00 pm…) exactly as shown.
- **Responsive:**
  - Figures keep their structure on tablet.
  - On phone, multi-column figures stack in the mockup's reading order.
  - Wide tables scroll sideways inside their card (`overflow-x:auto`) rather than squashing.
  - Diagrams with connector lines (hubs, flows) scale down as a whole. Don't let them break apart.
  - Check each figure at 1440, 768 and 375px against the canvas, which has all three sizes.
- **Captions:** keep the small muted caption under figures ("Sample business shown.", "Sample data shown.") so visitors know it's an example.
- Don't swap a figure for a generic icon grid, stock illustration or screenshot. If a figure can't be built yet, leave a TODO comment and flag it. Don't ship a simplified version silently.

**How to work through it**

- Go page by page using **Appendix A** at the end of this file. It lists every coloured word and every figure, by section, for every page.
- Open the mockup page and the dev page side by side at 1440px. Tick off each coloured word and each figure, then check 768px and 375px.
- Don't mark a page done until every item in its Appendix A entry matches.

---

## Part 2: Page by page

### Home: `/` (mockup `index.html`)

1. **H1: change the wording and the line break.** It should read **"We run your software and your marketing."** on line 1 and **"You run your business."** on line 2. Replace "You can run your business." with "You run your business." Force the break with a `<br>` (or a block span) at desktop sizes, and let it wrap naturally on mobile. Also update the page `<title>` / meta if it uses the old line. _(Your note.)_
2. **Hero:** add the grid and glow (G3). The two "door" cards keep a 4px top border in green and amber.
3. **"Software and marketing from one team" (two pillars). Needs fixing (your image 1).** Port `.pillars` / `.pillar` from the mockup:
   - Use **one** rounded panel split into two halves by a 1px divider, not two separate cards.
   - Body text and list text in `--muted` / `--text`. On dev, all the text in each card is green or amber, which makes it hard to read.
   - Each list item gets a **filled circle check icon** (green on the left half, amber on the right). Only the icon is coloured.
   - Replace the "Managed software" and "Marketing" pills with a mono label and a coloured dot ("● IT SERVICES", "● MARKETING").
   - Buttons are **outline** buttons in the pillar colour ("Learn about IT services ›", "Learn about marketing ›"), not large filled buttons.
4. **"One team doing both gives you the full picture" (two separate companies vs. Vitops). Replace the graphic with the "lost lead" story (decided).** Copy the exact design from the canvas (homepage, the `.story` section in `Main.dc.html` and its CSS at the end of `css/Main.css`). Keep the H2 and intro paragraph. Below them, use two cards side by side (`.side.apart` and `.side.together`, as now), each with:
   - the card title ("With two separate companies" / "With Vitops doing both")
   - a muted line: "Maria needs her deck repaired."
   - a numbered 4-step vertical timeline. Each step has a 28px numbered circle, the step text, and a small mono pill on the right showing **who handles that step**. A thin line joins the circles.
   - **Left card steps:** 1. "Maria clicks your ad" (amber pill "Marketing agency") · 2. "She fills in the form on your website" (amber pill "Marketing agency") · 3. "It lands in an inbox nobody checks" (soft-red dashed pill "Nobody") · 4. "She hires someone else" (red circle and red text, dashed red pill "Job lost"). The line between steps 2 and 3 is a **dashed red line**, showing where the handoff breaks.
   - **Left card closing line (muted):** "The agency counts a click. Your software provider never hears about it. Nobody notices the job you lost."
   - **Right card steps:** 1. "Maria clicks your ad" · 2. "She fills in the form on your website" · 3. "She's added to your CRM, and your team gets an alert" · 4. "You call her back within the hour and book the job". Every pill says "Vitops" in pine, and step 4's pill says "Job won". Step 4 has a filled pine circle and white, weight-500 text.
   - **Right card closing line:** "We connect your marketing to the tools your team uses, so every lead reaches someone and you can see which ads bring in real jobs." The underlined part links to `/connected-software`.
   - Soft red is `#f08a8a`. The left card keeps its darker background; the right card keeps its pine border.
   - **Phone width:** the pills move under each step's text instead of sitting on the right.
   - This replaces the old "1,310 ad clicks ? 12 support tickets closed" boxes and the clicks → leads → jobs → $41,600 row. Those numbers still appear in the dashboard preview just below.
5. **Dashboard preview:** matches the mockup. Add G3.
6. **"Other reasons to use one team":** fine.
7. **Key partners:** fine. Make sure it uses the G3 section divider.
8. **"Who we work with":** apply G12. Move "See industries we work with" under the H2 in the left column. _(Your image 6.)_
9. **Funding banner:** apply G9.
10. **"Getting started is simple":** apply G4. Green numbered circles. _(Your image 4.)_
11. **"Tell us what you'd like help with":** apply G10. Pills for "I'm interested in" (IT services / Marketing / Both / Not sure yet), full-width green button, and move "Or email hi@vitops.ca" under the intro text. _(Your image 3.)_

### Managed software: `/managed-software` (mockup `managed-it.html`)

1. **Hero:** G1 (your image 7: the H1 should be two lines, with the paragraph close underneath) and G3.
2. **"The order we work in":** OK in a 2×2 layout. Match the mockup `.four` / `.fcard`: a mono "Step 1" label above each title instead of numbered circle icons.
3. **"What we look after" (service list). Needs icons (your image 8).** Port `.slist` / `.srow` / `.sicon`: an icon tile on the left of every row (G5), the title, the description, and a pillar-coloured "Explore … ›" link on the right. Keep dev's **6 rows** for now. The mockup's 7th row, "Backup and security", is added later, when that page is built (see Part 3).
4. **"We manage the tools your business runs on" (8 category cards). Needs icons and links (your image 9).** Port `.cats` / `.cat`:
   - A small icon at the top of each card (G5)
   - A muted list of tools under the description
   - An "Explore CRM ›" style link at the bottom of each card, linking to `/software-productivity`, `/software-communication`, `/software-crm`, `/software-hr`, `/software-invoicing`, `/software-bookkeeping-payroll` and `/software-job-tracking`
   - The whole card is clickable
   - "Using something else?" has no border, and links to "Talk to us ›"
5. **"Enter it once. It shows up everywhere." Wrong infographic (your image 10).** Replace the two text cards with the mockup's `.flows` diagram. Each row (`.frow`) has:
   - a mono label ("WHEN YOU HIRE SOMEONE" / "WHEN A CUSTOMER BOOKS A JOB")
   - a trigger box on the left with a green border ("You add them to your HR system")
   - an arrow captioned "Happens automatically"
   - three result boxes, each with a green check circle ("Email account created", "Added to team chat", "Set up in payroll")

   Keep the closing line, with "your team gets that time back" in green.

6. **"One number for every vendor":** port the `.hub` / `.node` diagram on the right: "Your team" → "Vitops" box → curved lines out to Microsoft 365, QuickBooks, Rippling, Jobber and Zoho. Text on the left. Use 2 columns.
7. **"Your setup keeps up as your team grows":** fine.
8. **"All your software numbers in one place" (dashboard preview):** dev shows one row of 4 tiles. Port the full mockup preview:
   - **two** labelled rows ("COSTS AND LICENCES", "SECURITY AND SUPPORT")
   - the amber "Worth a look" box
   - the "Sample data shown…" caption
   - the cross-sell strip under it: "Also use our Digital Marketing services? … Explore Digital Marketing ›" (amber link)

   Put the "Learn about the dashboard" button on the right of the heading row, not under it.

9. **"Getting started is simple" is missing.** Add the 4-step timeline from the mockup (Free review, Your plan, Setup, Ongoing support) using G4. It goes before the form.
10. **Form:** G10, with "What software do you use?" and a full-width green button.
11. **Funding banner:** G9.

### Digital marketing: `/digital-marketing` (mockup `digital-marketing.html`)

1. Hero: G1 and G3 (amber glow).
2. **"What we handle" (6 services):** add icon tiles to every row (G5, `.sicon`). Make the "Explore … ›" links amber.
3. **"Customers check you out in more than one place":** dev shows a vertical list. Port `.journey`:
   - **6 steps in one horizontal row**, with amber numbered circles joined by a line
   - each step has a short title and an amber tag chip under it ("Social media and ads", "SEO and AI search", "Profiles and reviews", "Websites", "You get the lead", "Newsletter")
   - the closing callout, with "you look the same everywhere" in amber
4. **"We fix your website before we spend on ads":** dev shows 4 cards. Use 2 columns: text on the left, and on the right a **"What we check first" panel** (`.chk`) with 4 rows, each with an amber check circle.
5. **Dashboard preview:** as Managed software item 8, but with the rows "ADS AND LEADS" and "SEARCH, LISTINGS AND REVIEWS". The cross-sell strip says "Also use our Managed software services? … Explore Managed software ›" (green link). The button is amber.
6. **"Built for ongoing marketing":** G12. The button is an outline "See industries we work with ›".
7. **Funding banner:** G9 (amber tint).
8. **"Getting started is simple":** currently stacked vertically. Use the horizontal 4-step timeline with amber circles (G4).
9. **Form ("Send us your website"):** G10. Fields: "Your website", then "What would you like help with?" as amber pills (Websites, Ads, SEO and AI search, Business profiles, Social media, Reviews and email campaigns, Not sure yet). Full-width **amber** "Get my free review" button.

### Business Health Dashboard: `/dashboard` (mockup `dashboard.html`)

1. **Hero preview:** add the small **numbered markers** (1, 2, 3 in pine circles) next to "Marketing", "Software" and "Worth a look". They tie in to "What the dashboard shows" further down, so that section's items should be numbered 1–3 to match.
2. **"You shouldn't need five apps…":** add icon tiles to the 3 cards (G5).
3. **"We connect your tools. You see the results.":** dev shows tool chips and 3 cards. Port the mockup's `.flowd` diagram: a stack of source rows on the left (Accounting → QuickBooks, Zoho Books; CRM and job tracking; Website and search; Ads and listings), an arrow captioned "Updates on its own", and a green-bordered "Your dashboard" box with mini tile outlines. Below it, the 3 numbered steps as a G4 timeline.
4. **"What the dashboard shows":** use the mockup's `.legend`: 3 columns with a top rule and numbered circles, not boxed cards.
5. **"Everything we do for you, in one place" (client portal):** dev has 6 text cards. Use 2 columns: the 6 features as a compact 2×3 list on the left, and the **client portal mock-up** (`.cp`) on the right. It has a sidebar (Dashboard, Approvals with a badge, Requests, Reports, Vendors, Files), "Waiting for your OK" items with green "Approve" buttons, and an "Open requests" row. Caption underneath.
6. **"Every business tracks different numbers":** add the **mini metric tiles** (`.mtile`) inside each industry card: 3–4 small tiles with a big number and a change line (for example Dental clinic: New bookings 142, No-show rate 4%, Google rating 4.9). Dev shows bullet lists.
7. **"Built by Justin Lang, PhD":** make this a card. Port `.who`: a round "JL" avatar in pine, a mono label "DESIGNED BY A DATA SPECIALIST", the name in bold, a short bio, and "Meet our team ›" on the right. Dev shows it as a plain text section with a large H2.
8. **"Your numbers stay yours":** add icon tiles (G5).
9. **"Included with your plan":** 3 cards in the mockup (`.get` / `.gc`), each with a coloured dot label (green, two-tone, amber). Underneath, a full-width strip: "The dashboard is included when your monthly plan totals over $400. Estimate your cost ›" on the left, "See pricing ›" on the right. Dev shows 2 cards, then text and buttons.
10. **Form:** G10. Pills for "I'm interested in", and a "Which tools do you use?" textarea.

### Industries: `/industries` (mockup `industries.html`)

1. **Industry cards (8):** port `.ind`:
   - Each card has **two coloured-dot bullets**: green dot = IT line, amber dot = marketing line. The intro paragraph says IT is in green and marketing in amber, so this matters.
   - A mono line listing the tools
   - A **"Learn more ›" link** at the bottom of each card. Dev has none. **Decided:** link to the industry page if it exists, otherwise to `/contact` for now. Swap in the real page when it's built.
2. **"What our clients have in common":** use left-border items (`.fit` / `.prc`) in a 2×2 grid, not boxed cards.
3. **"Not on the list?":** dev shows plain text. Use a callout card with a pine left border, bold title and muted text.
4. **Final CTA:** G8.

### Pricing: `/pricing` (canvas "Pricing" tab: rebuilt, follow the canvas, not `pricing.html`)

The Pricing page was rebuilt on the canvas using **dev's current prices**, in the mockup's layout. The old `pricing.html` in the zip is out of date (it still shows a Faster response add-on, an extra licences box and a different order). **Build this page from the canvas artboards.** Sections, in order:

1. **Hero:** replace the two buttons with **jump-link pills** (`.jump`): "● Managed software" (green dot), "● Digital marketing" (amber dot), "● Packages" (split dot), "● Estimate your cost". Each one scrolls to its section.
2. **"Licence Based Plan"** (2 columns):
   - **Left:** the "Managed software plan" card (`.pcard`). It has a **green top border**, a large **$4**, the meta lines ("$4 per licence, per month", "No minimum. $200 setup, waived with a yearly commitment.", "Bigger work is $80 an hour.") and a list with **filled green ticks** (G5). At the bottom is the note box "We don't resell software…".
   - **Right:** only the **"Estimate your monthly cost"** card (`.calc`) with its button.
   - There are no add-on cards here. Faster response is now part of Growth, and the extra licences box has been removed.
3. **"Choose only what you need."** This comes **before** packages, as decided.
   - Marketing add-on cards (`.adds` / `.addon`), each with its price at the top right ("$600 /mo", "$500 /mo + ad spend"…) and an amber "Learn more ›". Prices wrap under the title on phone, not clipped.
   - The two website plans (`.tier`): Essentials $39 with the "Most businesses" badge and an amber border, and Plus $119. Each plan shows its yearly price line and uses amber ticks.
4. **"Packages for every stage."** 2 cards (`.pkg`):
   - **Micro:** $39/month + $200 setup, label "For early-stage and low-tech businesses".
   - **Growth:** $149/month + $500 setup, "Ready to grow" badge, "Saves about $30 a month" badge.
   - Lists are grouped under "● Marketing" / "● Software" labels. Use **split ticks** where the canvas shows them (G5).
   - Growth includes "Faster response: a reply within one business hour, with a named person". Each card ends in a full-width button.
5. **"Projects and advice":** show **"$80 /hour"** large on the right of the row.
6. **"Looking for something more custom?"** CTA (G8).
7. **FAQ:** accordion (G16).
8. **Form:** G10, with "How many people are on your team?" pills (Just me / 2 to 15 / 16 to 50 / 50+).
   There's no funding banner on Pricing (Decision: removed).

### About: `/about` (mockup `about.html`)

1. **"AI does the busy work…":** add an icon tile to each of the 4 cards and the 2 wide cards (G5). Put "What this means for you:" as a label before the green pills, on one line.
2. **Team ("Specialists in computer science and data"):** add the **round initial avatars** ("AG", "JL", 48px, pine background, dark text) at the top of each card. Show the credentials as **small tag pills** (`.tags`), not a bullet list.
3. **"A better way to run things":** use 2 columns, with the H2 on the left and the paragraph on the right at **22px** with a **pine left border** (quote style). Dev shows it stacked as normal body text.
4. **"What we promise":** use 4 columns separated by a top rule (`.vals` / `.val`), not boxed cards.
5. **"From solo owners to growing teams":** G12.
6. **"What we don't do / Where we work":** fine. Use the mockup's muted circle bullet icons on "What we don't do".
7. **Final CTA:** G8.

### Contact: `/contact` (mockup `contact.html`)

1. **"Call, email or meet us":** add an **icon tile** at the top of each of the 4 cards (phone, mail, clock, map pin), a mono label above each value, and the value larger. The "Already a client?" line becomes a strip with a dot and "Client portal ›" on the right.
2. **Form:** G10. Pills for "I'm interested in" and for "Want a free review? Pick what we should look at". The left column gets the "Not ready to talk yet?" box with the "Free review ›" and "Funding programs ›" rows.
3. **FAQ:** fine.
4. **Funding banner: remove it** from the Contact page. It isn't in the mockup.

### Estimate: `/estimate` (mockup `estimate.html`)

1. **Hero:** use pill links ("● See all pricing", "● Get an exact quote") instead of buttons, as on Pricing.
2. The calculator layout is close to the mockup. Check that the right-hand "Your estimate" card is **sticky** while scrolling.
3. **"Not sure what you need?":** G8 band, not a box.

### Resources: `/resources` (mockup `resources.html`)

**Build later, not part of this round.** For now:

- Leave the page as it is.
- **Remove Resources from the main menu and the footer**, so visitors can't find the unfinished page.

When it's built, the mockup has:

- an email signup in the hero, with topic checkboxes
- a filter bar (type pills All / Case studies / Guides / Blog posts, a search field, a sort dropdown)
- topic pills
- a 3-column card grid (type tag, topic tag, title, summary, date, read time)
- a "Load more" button

### Funding: `/funding` (mockup `funding.html`)

1. **Hero:** add the small "Last checked October 2026. Programs change often, so we're check every month." line at the bottom of the hero.
2. **Program cards (3):** port `.prog`:
   - mono region label ("ONTARIO" / "FEDERAL")
   - a status badge at the top right ("Grant, matched" / "Loan, not a grant")
   - the program name
   - the amount **large and green** ("Up to $15,000")
   - a short description, small bullets and "Learn more ›"

   On dev, the titles are long amber text with no amount line.

3. **CDAP note:** dev has a large centred box with an amber button. Use the mockup's compact `.closed` card: a red "No longer available" label and one paragraph. No button.
4. **"Start with what you're trying to do":** each row is a bordered box (`.fr`) with the situation on the left, a "→" arrow, and the program name in **green** on the right.
5. **"We'll tell you before you apply":** dev shows 4 step cards. Use 2 columns: text on the left, and on the right a **"Your first funding call — About 30 minutes"** checklist panel (`.setup` with a progress bar and 4 numbered rows).
6. **Final CTA:** G8.

### Software selection and setup: `/software-selection-setup` (mockup `software-selection-setup.html`)

1. **"We've already done the research":** port the `.ba` comparison:
   - **Left, "Doing it yourself"** (red label): research tag chips (CRM reviews 2026, Pricing plan A…), then big red and amber numbers in a list ("12 browser tabs open", "4 free trials…", "3 sales calls…", "2+ days of a team member's time…").
   - **Right, "With Vitops":** the "CRM shortlist" table (Jobber / Zoho Bigin / HubSpot with price, best for, connects-to columns, the top row highlighted) and a "Why Jobber" note.
2. **"We pick for how your team works":** 2 columns. On the left, 4 left-border practice items (`.prac`). On the right, the **"Our recommendation" card** (`.rec`): "Keep Microsoft 365. Replace your scheduling app.", with "Keep" (green) and "Switch" (amber) tags and a 2-cell footer (Cost to switch / Monthly change).
3. **"Set up right…":** 2 columns. On the left, the **"Jobber setup — 4 of 5 done"** checklist panel with a progress bar. On the right, the text and the 2 stat cards (40%, 89%). Dev's 4 small cards are removed. Add the "Connected software ›" strip below (G11).
4. **"Getting started":** G4 timeline, not cards.
5. **Pricing:** G7. **Final CTA:** G8.

### Connected software: `/connected-software` (mockup `connected-software.html`)

1. **"Type it once":** port `.ba` / `.flw`:
   - **Left, "Today"** (red label): a "New website enquiry: Maria Chen, deck repair" bar, then rows CRM / Quote / Invoice / Email list with red statuses ("Typed by hand", "Typed again", "Typed again, with a typo", "Forgotten"), and the footer "About **3 hours a week** of retyping".
   - **Right, "Connected"** (green label): the same rows with green ticks ("✓ Contact added"…), and the footer "Typed once, by Maria".
2. **"The right link for each job":** 2 columns. Practice list on the left (`.prac`). On the right, the **"Your connections — ● 6 running"** panel (`.cmap`): from → to rows with "Built-in", "Custom built" or "AI step" tags. Dev shows 4 cards and a bullet list.
3. **"No built-in connection? We build one":** 2 columns, with the **sync log panel** (`.sync`) on the left: "Your booking app —BUILT BY VITOPS— QuickBooks", then timestamped log lines (2:00 pm 12 invoices sent…). Text on the right.
4. **"Let AI do the reading and sorting":** keep the 3 steps, but add the arrows between them and the mini visuals inside each card: a red "PDF Invoice #4471.pdf" chip; the extracted fields (Supplier / Amount / Due); a "Draft bill — Waiting for your OK" row. Add the "AI where it helps ›" strip (G11).
5. **Pricing:** G7. **Final CTA:** G8.

### Joining and leaving: `/joining-and-leaving` (mockup `joining-and-leaving.html`)

1. **"One setup for every role":** `.ba` comparison. On the left, "Set up by whoever has time" (red): Alex / Sam / Jo rows with red problems. On the right, "Set up from a role": the Front desk / Technician / Manager role boxes. Dev shows 3 plain cards.
2. **"Ready on day one":** 2 columns. Practice list and the 46% stat card on the left. On the right, the **"New hire: Alex, technician — Starts Mon Nov 3"** checklist panel with 6 green checks. Dev shows 4 step cards.
3. **"Changing roles? One request":** 2 columns. On the left, the **request card** (`.rec`): "Priya moves to office manager on Nov 16", with "Add" and "Remove" tagged rows and a "Requested by / Status: Done Nov 13" footer. On the right, the text and the 55% stat card.
4. **"Their access leaves with them":** 2 columns. Text on the left. On the right, the **"Last day: Jordan, front desk"** timeline panel (timestamps with check circles). Dev shows the timeline as a plain list under the text. Add the "Licences and cost control ›" strip (G11).
5. **FAQ:** dev shows **only 1 question** (the mockup has 6). Check that all the FAQ items are rendering.
6. **Pricing:** G7. **Final CTA:** G8.

### Licences and cost control: `/licences-cost-control` (mockup `licences-cost-control.html`)

1. **"Most businesses pay for more than they use":** 2 columns. Text on the left. On the right, the **"Monthly software bill"** panel (`.bill`): app rows with small coloured problem tags ("3 not used", "Same job as OneDrive", "Teams already included", "Basic would do", "Renews in 3 weeks"), and a footer showing Today $1,045 vs **After changes $608** in green.
2. **"Every licence checked, every month":** 2 columns. Practice list on the left. On the right, the **"Licence tracker"** table (App / Paid / In use / Plan / Renews, with unused counts in amber). Dev shows 5 cards and a list.
3. **"No surprise renewals":** 2 columns, visual on the left. Port the **"Coming up for renewal — Next 90 days"** panel (`.renew`): date badges (DEC 1, JAN 15, MAR 3), the item, and an action tag ("Drop 2 seats", "Compare options", "Renew").
4. **"Get more from what you already pay for":** 2 columns. On the right, the `.rec` card **"Microsoft 365 covers two of your apps"** (Bookings / Teams rows with "Use" tags, and an "Apps you can drop: 2 / Monthly saving: About $150" footer). Add the "Software selection and setup ›" strip.
5. **Pricing:** G7. **Final CTA:** G8.

### Support and vendor management: `/support-vendor-management` (mockup `support-vendor-management.html`)

1. **"Ten vendors…":** `.ba` comparison. On the left, "Today" (red): Jobber support "That's a QuickBooks problem", QuickBooks support "Check with Jobber", Microsoft 365 "45 minutes on hold", Your office manager "Half a day gone". On the right, "With Vitops": "One call or email to Vitops" with green outcomes. Below, the "3 hours" stat card.
2. **"We take the call, and the follow-up":** 2 columns. Practice list on the left. On the right, the **request timeline panel** "Request: Jobber invoices not reaching QuickBooks — Fixed" (timestamps, ending with "Total — Your team's time: 2 minutes"). Dev shows 4 cards and a list.
3. **"Every vendor, in one place":** 2 columns, visual on the left. The **"Your vendors"** table (Vendor / Support plan / Renews / Admin login, with "Former staff" in amber). Add the "Licences and cost control ›" strip.
4. **"Know when you'll hear back":** 2 cards, each with a mono label and a large title: "INCLUDED WITH MANAGED SOFTWARE" / **Next business day**, and "FASTER RESPONSE, INCLUDED IN GROWTH" / **Within one business hour**. Dev still says Faster response is a $10 add-on. Use the canvas wording (Part 5).
5. **Pricing:** G7. **Final CTA:** G8.

### AI where it helps: `/ai` (mockup `ai-where-it-helps.html`)

1. **"We start with the task, not the tool":** 2 columns. Text on the left. On the right, the **"Where the week goes — Sample team of 8"** table (Task / Hours a week / AI fit, with "Good fit" in green and "Keep a person" in amber). Dev shows 2 bullet cards.
2. **"Small jobs that add up every week":** keep the 6 cards, but use the mockup's **before/after** inside each card (`.bf` muted with a left rule, then `.af` in `--text` with a green left rule).
3. **"Permissions first, then AI":** 2 columns. On the left, the **"Before AI is turned on — 5 of 5 done"** checklist panel with a progress bar. Text on the right.
4. **Stats:** fine (G14).
5. **Pricing:** G7. **Final CTA:** G8.

### Websites: `/websites` (mockup `websites.html`)

1. **"Keep your site or start fresh":** add an icon tile to each card, a 4px **amber top border**, and **amber check circles** on the list items.
2. **"See how your website scores":** dev shows "4 / 4 / 4 / 4" plain numbers. Port the **score rings** (`.scores` / `.ringw`): 4 circular gauges (Performance 98, Accessibility 100, Best practices 100, SEO 100) inside a "vitops.ca on mobile — PageSpeed Insights" card, with the caption "Example scores shown." Layout is 2 columns: text, "Test your website" button and the **guarantee card** ("Our guarantee: 90+ in every score", green title) on the left, rings on the right. Dev shows the guarantee as a large centred box with its own H2. Make it the smaller card, as in the mockup.
3. **"We handle hosting and care":** 2 cards with an **amber top border** and amber check circles.
4. **"English and French, built in":** 2 columns. H2 and text on the left, 3 small cards on the right (mono labels "EN / FR", "SEARCH", "PRICE").
5. **"A website that follows the rules":** add icon tiles. Add the amber "Learn about accessibility ›" link to `/website-accessibility`. The Data privacy card has no link for now, because that page is built later (see Part 3).
6. **"Know what your website brings in":** 3 cards with an amber top border.
7. **"Plans start at $39 a month" is missing.** Add the plan section back, using the current plan names and prices from `/pricing`: a mono label "WEBSITE PLANS", the H2, compact plan cards (`.mplans`), a note line, an amber "See full pricing ›" link, and the dashboard note line.
8. **"Getting started":** G4 (amber, horizontal). **Form:** G10 ("Your website", pills Keep my website / Redesign it / Not sure yet, amber button).

### Ads: `/ads` (mockup `ads.html`)

1. **"We don't work for Google or Facebook":** 2 cards in `.vs2` style. On the left, a muted "Agencies paid on ad spend" card with grey circle bullets. On the right, a highlighted "Vitops" card (amber border) with amber check circles.
2. **"Every search lands on the right page":** port the **search → ad group → landing page map** (`.map`): 3 columns of boxes ("emergency plumber ottawa" › Emergency repairs › /services/emergency-repairs…) and a "Blocked searches" row of chips. Then the 4 numbered practice cards (amber outline circles). The **"Run a trade? Ask about Local Services Ads."** note is a compact callout with an amber left border, not a large centred box.
3. **"Every dollar goes to what's working":** port the **ad test** (`.abtest`): 3 ad cards (Version A/B/C) with an image placeholder, cost per lead, and a tag ("Keep and add budget" green / "Pause" / "Keep testing"), plus the caption. Then the 4 practice cards.
4. **"More from the same budget":** add the **triangle arrow icons** (▲ green / ▼ green / ▲ green) above each of the 3 card titles.
5. **Pricing:** G7, with the amber "$500 a month, plus ad spend" card. **Form:** G10 (Your website, "Are you running ads now?" pills Google / Facebook and Instagram / Not yet, amber button).

### SEO and AI search: `/seo-ai-search` (mockup `seo-ai-search.html`)

1. **"Search has changed…":** port `.both`: 2 columns, each showing a sample, with a mock **Google results** box on one side and an **AI answer** box on the other. Below, a row of 4 small items with amber dots. Dev shows 2 small cards and a bullet card.
2. **"SEO shouldn't live in your inbox":** 2 columns. Text on the left. On the right, a mock **inbox** (`.inbox`): 4 email rows with sender, subject and an amber unread dot.
3. **"Everything happens in your client portal":** port the **portal mock-up** (`.portal2`): sidebar, "Proposed topics" list with checkboxes and search volumes, and a page preview with "Approve" / "Request changes" buttons. Then the 4-step timeline (G4, amber) and the 3 proof items.
4. **Pricing:** G7. **Final CTA:** G8.

### Business profiles: `/business-profiles` (mockup `business-profiles.html`)

1. **"Your business, on every major map":** 3 platform cards, each with a mono label, title, text and two small "where it shows" chips. Underneath, a "directories" row of chips.
2. **"The same details, everywhere":** port the `.ba` table comparison: on the left, mismatched details with red cells; on the right, the matched details. Below, the row of 8 field chips with amber check circles. Dev shows 2 small cards and 8 plain cards.
3. **"An active profile gets more calls":** 2 columns. Text and post-type chips on the left. On the right, the **Google post mock-up** (`.gpost`, white card with avatar, image, text and "Book" button).
4. **"We reply to every review":** 2 columns, visual on the left. The **review mock-up** (`.rev`: stars, reviewer, review text, owner reply), then text. Add the strip (G11).
5. **Pricing:** G7. **Final CTA:** G8.

### Social media: `/social-media` (mockup `social-media.html`)

1. **"We post where your customers already are":** 4 platform cards with a mono label and title, and a row of "Others we post to" chips.
2. **"Steady posts beat big campaigns":** port the **two calendars** (`.cal`): on the left, a red month calendar with a burst then gaps; on the right, an amber calendar with steady weekly posts. Dev shows 2 text cards.
3. **"A month planned…":** 2 columns. Practice list on the left. On the right, the **post queue panel** (`.queue`): thumbnail rows with date, platform and status tags ("Ready", "Waiting for your OK").
4. **"Need new photos or video?":** 2 columns, with the **"Creative quote"** card (`.quote`: line items with prices, total, amber button) on the left.
5. **Pricing:** G7. **Final CTA:** G8.

### Reviews and email: `/reviews-email` (mockup `reviews-email.html`)

1. **"Ask for a review when they pay":** 2 columns. Text on the left. On the right, the **thank-you email mock-up** (`.tymail`, white card: "Thanks for your payment of $1,240…", "How did we do?" button), with the small 4-step timeline under it (Paid → Thank-you email → Reminder → Review posted).
2. **"Reviews build trust…":** 2 stat cards (97%, 94%) and the strip (G11). Fine apart from G14.
3. **"Stay in touch with past clients":** 2 columns, with the **newsletter mock-up** (`.nlw`: list of sends and a white email preview with an amber image block) on the left.
4. **"Turn website visitors into subscribers":** 2 columns, with the **signup box mock-up** (`.sgw`, white card "Get our seasonal home tips" with an email field and button) on the right.
5. **Pricing:** G7. **Final CTA:** G8.

### Software category pages (template): `/software-crm`, `/software-hr`, `/software-communication`, `/software-productivity`, `/software-invoicing`, `/software-bookkeeping-payroll`, `/software-job-tracking` (mockups `software-*.html`)

All 7 use the same template, and I checked all 7 against their mockups. Each has the same gaps. For each page, using that page's own mockup:

1. **Product cards (section 1, for example "The right CRM depends on how you win work"):** each card has a mono category label above the product name, and 1–2 **small tag pills** at the bottom ("Sales pipeline", "Small teams"). Dev shows bullet lists.
2. **"More than a contact list" (tool rows):** close to the mockup. Highlight the "AI in your …" row with a green border and text, and add the "Using something else? …" caption.
3. **"… is usually a setup problem":** `.ba` comparison. On the left, "Set up from a demo" with red statuses; on the right, "Set up for your team" with green ticks. Add the "Sample business shown." caption. Dev shows bullet cards.
4. **"… entered once, followed all the way to paid":** 2 columns. Text on the left. On the right, the **connection map panel** (`.cmap`, "One lead, start to finish — ● Connected": from → to rows with "New lead", "Alert", "Invoice", "Marketing" tags). Add the strip (G11). Dev shows 5 step cards.
5. **"Clean, current and checked every month":** 2 columns. On the left, the **"Monthly check — October 2026"** checklist panel with a progress bar. Text on the right.
6. **"Off spreadsheets…":** G4 timeline, not cards.
7. **Pricing strip:** this section is in the mockups but is plain text on dev (G7).
8. **Final CTA:** G8.

**Extra sections on specific pages** (as well as the template fixes above):

- **`/software-productivity`:**
  - "AI that knows your files, set up safely": 2 columns, with the "Before Copilot or Gemini is turned on" checklist panel on the left. Dev shows a full-width list card.
  - "Your suite is the centre of everything else": port the **hub diagram**, a central "Your work account" box with the connected apps around it (CRM, HR, accounting, chat and so on). Dev shows 6 small cards.
- **`/software-communication`:** "The right message, in the right channel": 2 columns, text on the left and the **channel panel** on the right (channel names with what goes in each, and "Alert" / "Auto-post" tags). Dev shows 5 step cards.
- **`/software-bookkeeping-payroll`:**
  - "When systems disagree, someone fixes it by hand": the `.ba` comparison, plus the 2 stat cards under it (the "hours a week" and "days" figures, large, in pine).
  - "The line, stated plainly": 2 columns side by side, "What we do" (green checks) and "What your accountant does" (muted bullets). Dev's layout is close. Add the check icons.
- **`/software-hr`, `/software-invoicing`, `/software-job-tracking`:** template fixes only.

### Legal pages: `/privacy`, `/terms`, `/cookies` (mockups `privacy.html`, `terms.html`, `cookies.html`)

Keep the legal wording exactly as it is. These are layout fixes only.

1. **Short legal hero:** dev starts with a plain H1 on the page background. Add the mockup's short hero with the grid and glow (G3):
   - a "LEGAL" kicker in pine
   - the H1 at **48px** (the mockups use a smaller H1 on legal pages)
   - the mono "Last updated: August 4, 2026" line
   - a row of 3 **switch pills** ("Privacy policy", "Cookie notice", "Terms of service"), with the current page outlined in pine, linking between the three pages
   - a 1px border at the bottom of the hero
2. **Bullet lists are invisible.** On dev, `ul` has `list-style: none; padding-left: 0`, so every list looks like a stack of loose lines. Restore the bullets on legal pages (`list-style: disc; padding-left: 20px; margin: 8px 0 16px`), as in the mockups.
3. **Links:** the mockups link the site URL, the email addresses, the other policies ("Privacy Policy", "Cookie Notice") and the outside privacy-policy URLs (Microsoft, Cloudflare, Zoho, priv.gc.ca), in pine. Dev has **no links at all** in the main content. Add them back.
4. **Privacy Policy:**
   - The "Privacy Policy Summary" at the top is a **bordered card** with a bold title and its 4 items as pine jump links to the matching sections. Dev shows it as plain text.
   - "Full Privacy Policy" is the H2. Each sub-heading under it is an H3 at about 17px, weight 600.
5. **Cookie Notice:**
   - "Cookies Set on This Site" is a **table** in the mockup (Provider / Purpose / Cookies / Kept for, with cookie names in small mono chips). Dev shows plain text under an extra "Cookies We Set Ourselves" heading. Build the table.
   - Add the outline **"Change cookie preferences"** button under "Your Choices". It opens the consent banner once that's connected.
6. **Text column:** keep the body text in a single readable column of about 720px, left-aligned with the hero. Body text 16px / 1.65, in `--muted`. H2 26px, weight 600, with about 40px of space above each H2.

---

## Part 3: Pages in the mockups that aren't on the dev site

| Mockup                                                            | Dev URL            | Status                                                                                                                                                                                                                                                                                                   |
| ----------------------------------------------------------------- | ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `backup-security.html`                                            | `/backup-security` | **Missing: build later, not part of this round.** Don't link to it until it exists. When it's built: use the mockup, remove any device-management claims (Vitops doesn't do device management), then add it as the 7th row on the Managed software service list and to the footer and nav.               |
| `data-privacy.html`                                               | `/data-privacy`    | **Missing: build later, not part of this round.** Until it exists, show the Data privacy card on Websites **without** a "Learn about data privacy ›" link. When it's built: use the mockup (amber Marketing template), then add the link on Websites and add it to the Digital Marketing nav and footer. |
| `resources.html`                                                  | `/resources`       | **Build later, not part of this round.** Exists on dev as a placeholder. Hide it from the menu and footer until it has real posts (see the Resources section in Part 2).                                                                                                                                 |
| `accessibility.html` (service page, "A website everyone can use") | none               | `/accessibility` on dev is the **legal accessibility statement**, which is correct and should stay. **Decided:** build the service page at `/website-accessibility`, and link "Learn about accessibility ›" on Websites to it. Don't overwrite the legal page.                                           |

---

## Part 4: Final check (do this last)

- [ ] Every page at 1440px: H1 wraps to 2 lines with the paragraph close underneath; kicker labels coloured; flat background (no grid), hero glow on the homepage only; section dividers present.
- [ ] Marketing pages use amber throughout: buttons, checks, step circles, links, kickers, form button.
- [ ] Every "Getting started" section is a horizontal timeline with coloured circles.
- [ ] Every icon in the mockups is present on the matching page: the same SVG or an equivalent library icon, at the same size and in the same colour.
- [ ] Every checkmark matches the mockup exactly: the circle style (filled, outlined, faded or split), size (20 or 22px), colour, tick glyph and first-line alignment.
- [ ] Every 2-column text + visual section is 2 columns at ≥1024px and stacks cleanly at 375px.
- [ ] Stat numbers show their final values without scrolling or JS.
- [ ] Footer matches G13 at 1440, 768 and 375px: sentence-case 14px headings, 15px muted links about 30px apart, 56/48px padding, bottom bar with its border at every width.
- [ ] All "Learn more", "Explore … ›" and footer heading links go to real pages (no `#`, no 404).
- [ ] Forms: pill choices work with the keyboard (use `role="radio"`/`checkbox` or real inputs styled as pills), and the submit button is in the pillar colour.
- [ ] Every FAQ is a closed accordion (G16): questions only on load, each opens on click or Enter/Space, and the answers are still in the page HTML.
- [ ] **Appendix A is fully ticked off:** every coloured word is in the right colour, and every figure is present and complete on every page at 1440, 768 and 375px.
- [ ] Every page has a finished-page note confirming screenshot comparisons at 1440, 768 and 375px, with no unresolved differences, or the remaining ones flagged.
- [ ] `docs/design-progress.md` lists every page as done, and every flagged difference has been reported to the user.
- [ ] Forms, estimator, SEO tags and schema still work as they did on dev. Lighthouse mobile is 90+ on Home, Pricing and one service page.
- [ ] Compare each page side by side with its mockup file one more time.

---

## Part 5: Copy fixes on the dev site (found while syncing wording into the mockups)

These show up on the dev site too. Apply the same fix there.

| Page                                                                                                 | Problem                                                                                              | Fix                                                                                   |
| ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| AI where it helps, "Bills and forms" card                                                            | The "after" text repeats the "before" sentence                                                       | After text: "With AI, it reads them and fills in the right app, waiting for your OK." |
| Joining and leaving, pricing strip                                                                   | Heading and body both say "Included with Managed software"                                           | Body starts "$4 per licence per month. …"                                             |
| Managed software, HR systems card                                                                    | Tool names appear in the body and again in the grey tool line                                        | Body: "Your staff records control every other account."                               |
| Managed software, "One number for every vendor"                                                      | "Your team doesn't lose an afternoon…" appears twice                                                 | Keep it once                                                                          |
| Industries, "Not on the list?" box                                                                   | Heading is repeated as the first words of the body                                                   | Remove it from the body                                                               |
| Industries FAQ                                                                                       | "Startup package" no longer exists                                                                   | "Micro package"                                                                       |
| Ads, free review form                                                                                | "Or email hi@vitops.ca" appears twice                                                                | Keep only the separate email line                                                     |
| Pricing, Micro card                                                                                  | The label and the description both say "For early-stage and low-tech businesses"                     | Description: "Best if you mainly need a credible web presence."                       |
| Support and vendor management                                                                        | Still says to "add Faster response" (it's no longer an add-on)                                       | "Need faster help? Faster response is included in the Growth package."                |
| Managed software FAQ                                                                                 | Mentions a "backup add-on"                                                                           | Check that this add-on still exists, then update or remove it                         |
| Software selection and setup                                                                         | The link line lost its call to action                                                                | "New software works best when it talks to the rest. See how we connect your tools."   |
| Privacy, Terms, Cookies                                                                              | "Last updated: 2026-11-26"                                                                           | "Last updated: November 26, 2026"                                                     |
| Timelines (Joining and leaving, Support), setup checklist, Productivity hub, Digital marketing stats | Keep the timestamps (5:00 pm…), node labels (CRM, Booking app…) and example numbers from the mockups | Leave the visual details as they are in the mockups                                   |

---

## Appendix A: Coloured words and figures, page by page

Generated from the mockup files at 1440px. Work through every page, and tick off each coloured word and each figure against the dev page. **Colour key:** green = `--pine` #81b9a1, amber = `--amber` #f5b94a, red = #ff8a80. File names are the mockup files in `Vitops_Website_HTML.zip`. Buttons, kickers, links and form chips are left out because they are covered elsewhere. The wording here comes from the canvas, which carries the dev site's updated copy. Where the zip mockups use older wording, keep the dev wording but copy the mockup's colour and figure design.

### index.html (home)

- **Coloured words:**
  - amber: "11" · "Marketing" · "Marketing agency" · "3 unused" · "Worth a look"
  - green: "82%" · "Software services" · "Vitops" · "Job won" · "▲ 8% from last month" · "▲ 9 from last month" · "$41,600 in sales" · "Software" · "Everyone protected" · "All systems running"
  - red: "Nobody" · "Job lost"
- **Figures (section → block):**
  - **You didn’t start a business to manage software or post on Instagram.**: `.three` (Hire someoneA full-time IT or marketing person is expen…)
  - **Software and marketing from one team.**: `.pillar` ×2 (Software services The right software, set up and manage…)
  - **One team doing both gives you the full picture.**: `.side` ×2 (With two separate companies Maria needs her deck repair…); `.portal` (Business health Sample company, October 2026 Updated 2…)
  - **Getting started is simple.**: `.steps` (1Intro callTell us how things work today and what you’d…)

### managed-it.html

- **Coloured words:**
  - green: "45%" · "60%" · "When you hire someone" · "When a customer books a job" · "your team gets that time back" · "Vitops" · "5 people" · "15 people" · "40 people" · "only with the software you use" · "Costs and licences" · "All connected" · "Security and support" · "Everyone protected" · "All systems running" · "hours ago"
  - amber: "3 unused" · "per month" · "Worth a look"
- **Figures (section → block):**
  - **Software gets chosen once and never looked at again.**: `.probs` (Nobody keeps trackYou’re still paying for people who le…)
  - **The order we work in.**: `.four` (Step 1Choose the right softwareWe look at how your team…)
  - **What we look after.**: `.slist` (Software selection and setupWe help you choose the righ…)
  - **We manage the tools your business runs on.**: `.cats` (ProductivityEmail, files and documents.Microsoft 365, G…)
  - **Enter it once. It shows up everywhere.**: `.flows` (When you hire someone You add them to your HR systemOnc…)
  - **One number for every vendor.**: `.hub` (Your team Vitops Microsoft 365 QuickBooks Rippling Jobb…)
  - **Your setup keeps up as your team grows.**: `.grow` (5 peopleSet up properlyLogins set up when someone joins…)
  - **All your software numbers in one place**: `.portal` (Business health Sample company, October 2026 Updated 2…)
  - **Getting started is simple.**: `.steps4` (1Free reviewSend us a list of the software you use, or…)

### digital-marketing.html

- **Coloured words:**
  - amber: "15+" · "73%" · "Use them with your current website" · "Social media and ads." · "SEO and AI search." · "Profiles and reviews." · "Websites." · "Newsletter." · "Ads and leads" · "Search, listings and social" · "Worth a look"
  - green: "You get the lead." · "▲ 8% from last month" · "▼ $6 from last month" · "▲ 9 from last month" · "▲ 18% from last month" · "▲ 7 from last month" · "12 new reviews" · "▲ 11% from last month"
- **Figures (section → block):**
  - **Ads are only the start.**: `.probs` (Your website is slowMost local searches happen on a pho…)
  - **What we handle.**: `.slist` (WebsitesFast, modern websites that work well on phones…)
  - **Customers check you out in more than one place.**: `.journey` (1They see your post or adSocial media and ads. 2They se…)
  - **All your marketing numbers in one place**: `.portal` (Business health Sample company, October 2026 Updated 2…)
  - **Built for ongoing marketing.**: `.ichips` (Dental and health clinicsTrades and home servicesProfes…)
  - **Getting started is simple.**: `.steps4` (1Free reviewSend us your website. We’ll show you what’s…)

### pricing.html

- **Coloured words:**
  - green: "Included" · "Software"
  - amber: "Marketing"
- **Figures (section → block):**
  - **Licence Based Plan**: `.pcard` (Managed software plan $4$4 per licence, per month No mi…); `.calc` (Estimate your monthly costAdd up Managed software, add-…)
  - **Choose only what you need.**: `.adds` (SEO and AI search$600 /moOngoing work to rank on Google…); `.tier` ×2 (Most businessesEssentials$39/month$34 a month paid year…)
  - **Packages for every stage.**: `.pkg` ×2 (For early-stage and low-tech businessesMicro $39/month…)

### estimate.html

- **Coloured words:**
  - green: "Your estimate"
- **Figures (section → block):**
  - **(no heading)**: `.wrap` (Taxes and ad spend are extra, and your final quote may…)

### dashboard.html

- **Coloured words:**
  - green: "In progress" · "▲ 12 from last month" · "▼ 2% from last month" · "18 new reviews" · "▲ 5 from last month" · "$41,600 in sales" · "▼ $6 from last month" · "▲ 9% from last month" · "▲ 20 from last month" · "One service"
  - amber: "2 to remove"
- **Figures (section → block):**
  - **You shouldn’t need five apps to know how business is going.**: `.c3` (Too many appsYou check your ads, website, accounting an…)
  - **We connect your tools. You see the results.**: `.flowd` (AccountingQuickBooks CRM and job trackingHubSpot, Jobbe…); `.steps3` (1We connect your toolsYour accounting, CRM, website and…)
  - **What the dashboard shows.**: `.legend` (1Marketing resultsAd spend, clicks, new leads and jobs…)
  - **Everything we do for you in one place.**: `.cp` (Your Business Health DashboardYour key IT and marketing…)
  - **Every business tracks different numbers.**: `.inds` (Dental clinicKeeps the schedule full.New bookings142▲ 1…)
  - **(no heading)**: `.spec` (JL Designed by a data specialistBuilt by Justin Lang, P…)
  - **Your numbers stay yours.**: `.c3` (Only who you chooseOnly the people you pick on your tea…)
  - **Included with your plan.**: `.gc` ×2 (One serviceSee that side of your businessWith Managed s…)

### industries.html

- **Coloured words:**
  - green: "Learn more ›"
- **Figures (section → block):**
  - **Where we help most.**: `.inds` (Dental and health clinicsFront desks that can’t wait on…)
  - **What our clients have in common.**: `.fit` (Nobody’s actual job is the back officeIt’s split betwee…)

### about.html

- **Coloured words:**
  - green: "Lower prices" · "Faster turnaround" · "More done each month"
- **Figures (section → block):**
  - **AI does the busy work. People make the calls.**: `.ai4` (First drafts, done fasterAI writes the first draft of p…)
  - **Specialists in computer science and data.**: `.mem` ×2 (AGAlex GagnonAlex has a Master’s in Computer Science fo…)
  - **What we promise.**: `.vals` (We publish our pricesEvery price is on our pricing page…)
  - **From solo owners to growing teams.**: `.ichips` (Dental and health clinicsTrades and home servicesProfes…)
  - **(no heading)**: `.box` (Where we work Ottawa is home. We meet local clients in…)

### contact.html

- **Coloured words:**
  - green: "Free review ›" · "Funding programs ›"
- **Figures (section → block):**
  - **Call, email or send a note.**: `.ways` (Phone613-518-7984Goes straight to a partner. Emailhi@vi…)
  - **Tell us what you’d like help with.**: `.alts` (Not ready to talk yet? Pick what you’d like us to look…)

### funding.html

- **Coloured words:**
  - green: "Grant, matched" · "Up to $15,000" · "Learn more ›" · "Up to $5,000" · "$25,000 and up" · "DMAP" · "RMPG" · "BDC LIFT" · "Ask us"
  - red: "No longer available"
- **Figures (section → block):**
  - **The programs worth knowing.**: `.progs` (OntarioGrant, matchedDMAPUp to $15,000Pays half the cos…)
  - **Start with what you’re trying to do.**: `.fitrows` (You want help deciding what software to change, and in…)
  - **What usually stops people.**: `.fit` (DMAP and RMPG don’t mixYou can apply to only one of the…)
  - **We’ll tell you before you apply.**: `.setup` (Your first funding callAbout 30 minutes 1Your team size…)

### accessibility.html

- **Coloured words:**
  - amber: "50+" · "Required" · "New website"
  - green: "Recommended" · "Existing website" · "90+"
- **Figures (section → block):**
  - **What an accessible page looks like.**: `.mbody` (Book your appointment 1 Clear, readable text with stron…)
  - **New website or existing one, we build to the standard.**: `.tp` ×2 (New websiteBuilt in from day oneAccessible design and c…)

### ads.html

- **Coloured words:**
  - amber: "Google Ads" · "Facebook and Instagram ads" · "Pricing"
  - green: "/services/emergency-repairs" · "/services/water-heaters" · "/services/drain-cleaning"
- **Figures (section → block):**
  - **Every search lands on the right page.**: `.map` (What they searchAd groupWhere they land “emergency plum…); `.prs` (1Ad groups that match your servicesEach service gets it…)
  - **Every dollar goes to what’s working.**: `.abtest` (Photo of a finished jobVersion ACost per lead$22Keep an…); `.prs` (1Shown to people near youAds reach people in your servi…)
  - **More from the same budget.**: `.res` (▲Higher click-through rateAds that match what people se…)

### ai-where-it-helps.html

- **Coloured words:**
  - green: "Good fit" · "71%" · "27%" · "Pricing"
  - amber: "Keep a person"
- **Figures (section → block):**
  - **We start with the task.**: `.tscroll` (TaskHours a weekAI fit Typing up meeting notes3Good fit…)
  - **Small jobs that add up every week.**: `.uc` (Meeting notesSomeone types notes during the call, then…)
  - **Permissions first, then AI.**: `.setup` (Before AI is turned on5 of 5 done ✓Permissions cleaned…)

### backup-security.html

- **Coloured words:**
  - green: "1 in 6" · "26%" · "With Vitops backup" · "✓ Backed up daily" · "✓ Encrypted, stored in Canada" · "✓ Any day, any file" · "✓ On a schedule" · "Accounts" · "Access" · "Email" · "Backups" · "Pricing"
  - red: "Microsoft 365 on its own" · "Gone for good" · "Not built in"
  - amber: "14 days by default, up to 30" · "1 to review"
- **Figures (section → block):**
  - **Your cloud apps aren’t a backup.**: `.flw` ×2 (Email deletedDay 0 Can still be recovered14 days by def…)
  - **The basics, set up and checked.**: `.prac` (Accounts2-step login on every account, and admin access…); `.secl` (Security checkSample business, 22 people Accounts ✓2-st…)
  - **Your team is the first line of defence.**: `.phish` (MMicrosoft Supportsupport@micros0ft-billing.co Your pas…)
  - **A plan before you need it.**: `.setup` (Incident planOne page 1Call Vitops at one number 2We lo…)

### business-profiles.html

- **Coloured words:**
  - amber: "Google" · "Microsoft" · "Apple" · "Recent work" · "Seasonal tips" · "Offers" · "News and updates" · "Pricing"
  - red: "Before" · "613-555-0199" · "Missing" · "9 to 5"
  - green: "After"
- **Figures (section → block):**
  - **Your business on every major map.**: `.plats` (GoogleGoogle Business ProfileThe listing people see whe…)
  - **The same details everywhere.**: `.bat` ×2 (Before GoogleBingApple Phone613-555-0142613-555-0199Mis…); `.fields` (✓The right categories✓Services and description✓Hours an…)
  - **An active profile gets more calls.**: `.gpost` (YYour BusinessPosted 2 days ago Photo of a finished fur…)
  - **We reply to every review.**: `.rev` (★★★★☆ Sarah M. Great work on our water heater. Took a l…)

### connected-software.html

- **Coloured words:**
  - red: "Today" · "Typed by hand" · "Typed again" · "Typed again, with a typo" · "Forgotten"
  - green: "Connected" · "✓ Contact added" · "✓ Draft started" · "✓ Customer ready" · "✓ Added, with consent" · "● 6 running" · "Built-in" · "Built by Vitops" · "Finished with no errors" · "Pricing"
  - amber: "AI step" · "Waiting for your OK."
- **Figures (section → block):**
  - **Type it once.**: `.flw` ×2 (Today: a new website enquiry from Maria Chen, deck repa…)
  - **The right link for each job.**: `.prac` (We use built-in connections firstMost popular apps alre…); `.cmap` (Your connections● 6 running Website form→CRMBuilt-in CR…)
  - **No built-in connection? We build one.**: `.slog` (Sync log 2:00 am12 invoices sent to QuickBooks 2:00 am3…)
  - **Let AI do the reading and sorting.**: `.aif` (1A supplier emails a billPDFInvoice 4471.pdf → 2AI read…)

### cookies.html

- **Figures (section → block):**
  - **What Cookies Are**: `.ctable` (ProviderPurposeCookiesKept forMicrosoft ClaritySession…)

### data-privacy.html

- **Coloured words:**
  - amber: "PIPEDA" · "Quebec Law 25" · "PHIPA" · "CASL"
- **Figures (section → block):**
  - **Privacy is about trust, and it’s the law.**: `.cols3` (Customers expect itPeople trust businesses that are cle…)
  - **Which rules apply to you?**: `.rtable` (RuleWhat it coversApplies if PIPEDACanada’s privacy law…)
  - **Privacy basics, built into your website.**: `.mbody` (Get in touch Name Email 1 Send me news and offers by em…)

### joining-and-leaving.html

- **Coloured words:**
  - red: "Set up by whoever has time" · "No shared calendar" · "Admin access by mistake" · "No 2-step login"
  - green: "Set up from a role" · "Front desk" · "Technician" · "Manager" · "46%" · "Request in your client portal" · "Add" · "Done Nov 13" · "55%" · "Pricing"
  - amber: "Remove"
- **Figures (section → block):**
  - **One setup for every role.**: `.flw` (Alex, technicianNo shared calendar Sam, technicianAdmin…); `.roles` (Front deskEmail, calendar, booking appSees: schedule, c…)
  - **Ready on day one.**: `.prac` (We start when you hireYou tell us, or your HR system do…); `.setup` (New hire: Alex, technicianStarts Mon Nov 2 ✓Email and c…)
  - **Changing roles? One request.**: `.rec` (Request in your client portalPriya moves to office mana…)
  - **Their access leaves with them.**: `.setup` (Last day: Jordan, front deskFri Oct 30 ✓5:00 pmAll acco…)

### licences-cost-control.html

- **Coloured words:**
  - red: "3 not used" · "Same job as OneDrive" · "Teams already included" · "Basic would do"
  - amber: "Renews in 3 weeks" · "22" · "Drop 2 seats"
  - green: "$608 a month" · "22" · "Dec" · "Jan" · "Mar" · "Renew" · "You already pay for this" · "Use" · "About $150" · "Pricing"
- **Figures (section → block):**
  - **Most businesses pay for more than they use.**: `.bill` (Monthly software billSample business, 22 people Microso…)
  - **Every licence checked every month.**: `.prac` (We review your whole setupWe look for gaps, overspendin…); `.tscroll` (AppPaidIn usePlanRenewals Microsoft 3652522StandardMont…)
  - **No surprise renewals.**: `.renew` (Coming up for renewalNext 90 days Dec1Design app, yearl…)
  - **Get more from what you already pay for.**: `.rec` (You already pay for thisMicrosoft 365 covers two of you…)

### privacy.html

- **Figures (section → block):**
  - **Full Privacy Policy**: `.lsum` (Privacy Policy Summary.What Personal Information We Col…)

### resources.html

- **Coloured words:**
  - green: "Managed software"
  - amber: "Digital Marketing"
- **Figures (section → block):**
  - **(no heading)**: `.wrap` (TypeAllCase studiesGuidesBlog posts Search resourcesNew…)

### reviews-email.html

- **Coloured words:**
  - amber: "97%" · "94%" · "214" · "58" · "Pricing"
  - green: "New contact added to your CRM"
- **Figures (section → block):**
  - **Ask for a review when they pay.**: `.tyask` (How did we do?A quick Google review helps other homeown…)
  - **Stay in touch with past clients.**: `.nmail` (Your BusinessSpring is coming. Is your deck ready? Phot…)
  - **Turn website visitors into subscribers.**: `.sgin` (Get our seasonal home tips Four short emails a year. Un…)

### seo-ai-search.html

- **Coloured words:**
  - amber: "Your Business" · "Your comment:" · "Pricing"
- **Figures (section → block):**
  - **Search has changed. Your website needs to work for both.**: `.bcol` ×2 (Google searchemergency plumber ottawa Your Business: 24…)
  - **SEO shouldn’t live in your inbox.**: `.inbox` (RE: RE: FW: blog draft v3_FINALCan you approve this by…)
  - **Everything happens in your client portal.**: `.portal2` (Client portal SEO and AI search1 page waiting for your…); `.flow4` (1Choose your topicsWe suggest page topics based on what…)

### social-media.html

- **Coloured words:**
  - amber: "Instagram" · "Facebook" · "LinkedIn" · "YouTube" · "Wed 12 pm" · "Waiting for your OK" · "Quoted." · "Pricing"
  - red: "One big push" · "Needs a video"
  - green: "Steady posting" · "Approved"
- **Figures (section → block):**
  - **We post where your customers already are.**: `.plats` (InstagramPhotos and short videosGood for clinics, studi…)
  - **Steady posts beat big campaigns.**: `.bat` ×2 (One big push MonTueWedThuFriSatSun 6 posts in week 1, t…)
  - **A month planned and posted on time.**: `.prac` (You send the photos and videosUpload them to your clien…); `.queue` (Client portalUpcoming posts Best time this month Wed 12…)
  - **Need new photos or video? We know who to call.**: `.quote` (Creative contentSample business Half-day photo shoot at…)

### software-bookkeeping-payroll.html

- **Coloured words:**
  - green: "Bookkeeping" · "Payroll" · "AI that reads the paperwork" · "Connected" · "✓ Follows the HR record" · "✓ One source of truth" · "✓ Checked every month" · "✓ Photographed, read and filed" · "~20 hrs" · "~5 hrs" · "● Connected" · "Recorded." · "Synced daily." · "Filed." · "Posted." · "Updated." · "We do"
  - red: "Disconnected" · "Says part-time" · "Says full-time" · "Stopped syncing in March" · "In a shoebox until tax time"
- **Figures (section → block):**
  - **The tools for books and payroll.**: `.plats` (BookkeepingQuickBooksThe books most Canadian accountant…)
  - **Everything that feeds your books.**: `.stypes` (BookkeepingQuickBooks OnlineZoho BooksXeroWaveSage Payr…)
  - **Someone fixes disagreeing systems by hand.**: `.flw` ×2 (PayrollSays part-time HR systemSays full-time Bank feed…)
  - **Everything lands in your books on its own.**: `.cmap` (Paid invoice to your books● Connected Paid invoice→Your…)
  - **Checked every month, before your accountant needs it.**: `.setup` (Monthly checkOctober 2026 ✓Bank feeds connected and syn…)
  - **Off spreadsheets, desktop software or an old payroll.**: `.steps4` (1Plan with your accountantWe agree the switch date and…)

### software-communication.html

- **Coloured words:**
  - green: "Microsoft" · "Google" · "Zoho" · "Slack" · "AI meeting notes" · "One place" · "✓ Everyone, office and field" · "✓ One per job type or team" · "✓ Included, Zoom cancelled" · "✓ Removed the day they leave" · "● 4 connected" · "CRM" · "Jobber" · "QuickBooks" · "HR system"
  - red: "Spread out" · "Office staff" · "Field crew, plus 2 former staff" · "Job updates nobody else sees" · "Zoom: a paid account nobody remembers"
- **Figures (section → block):**
  - **The right one usually comes with your suite.**: `.plats` (MicrosoftMicrosoft TeamsChat, calls and meetings, with…)
  - **Everything your team talks through.**: `.stypes` (Team chatMicrosoft TeamsSlackGoogle ChatZoho Cliq Video…)
  - **One place to talk.**: `.flw` ×2 (TeamsOffice staff WhatsApp groupField crew, plus 2 form…)
  - **The right message in the right channel.**: `.cmap` (Posts to your team chat● 4 connected New website lead→#…)
  - **Tidy, private and checked every month.**: `.setup` (Monthly checkOctober 2026 ✓Guests from outside the comp…)
  - **Moving from Slack to Teams or the other way?**: `.steps4` (1Map your channelsWe list every channel, group and gues…)

### software-crm.html

- **Coloured words:**
  - green: "Zoho" · "HubSpot" · "Jobber" · "AI in your CRM" · "Set up for your team" · "✓ Arrive in the CRM on their own" · "✓ 8 that matter" · "✓ Reminders sent automatically" · "✓ The whole team, every day" · "● Connected" · "New lead" · "Alert" · "Invoice"
  - red: "Set up for a demo" · "Sitting in three inboxes" · "32, most left blank" · "On sticky notes" · "The owner, sometimes"
  - amber: "Marketing"
- **Figures (section → block):**
  - **The right CRM depends on how you win work.**: `.plats` (ZohoZoho BiginA simple sales pipeline for small teams.…)
  - **More than a contact list.**: `.stypes` (Sales pipelinesZoho BiginZoho CRMHubSpotPipedrive Field…)
  - **A CRM nobody uses is usually a setup problem.**: `.flw` ×2 (New leadsSitting in three inboxes Fields to fill32, mos…)
  - **A lead entered once and followed to paid.**: `.cmap` (One lead, start to finish● Connected Website form→CRMNe…)
  - **Clean, current and checked every month.**: `.setup` (Monthly checkOctober 2026 ✓Duplicate contacts merged ✓L…)
  - **Off spreadsheets and onto a better CRM.**: `.steps4` (1Map how you sellWe write down how a lead becomes a cus…)

### software-hr.html

- **Coloured words:**
  - green: "Zoho" · "Rippling" · "Collage" · "Rise" · "Connected for joining and leaving" · "Connected" · "✓ Setup starts on its own" · "✓ Created from their role" · "✓ Access updated" · "✓ Access removed that day" · "● Connected" · "Created" · "Added" · "Updated"
  - red: "Email chain" · "HR emails the manager" · "Forwards it a day later" · "Job app forgotten" · "Logins stay on for weeks"
  - amber: "Removed"
- **Figures (section → block):**
  - **The HR system is where every account starts.**: `.plats` (ZohoZoho PeopleRecords, time off and policies. A good f…)
  - **Everything that runs on the employee record.**: `.stypes` (HR records and time offZoho PeopleRipplingCollage HRRis…)
  - **The HR record should set up the accounts instead of an email chain.**: `.flw` ×2 (New hire added in HRHR emails the manager ManagerForwar…)
  - **One change in HR reaches everything.**: `.cmap` (Changes in your HR system● Connected New hire→Email and…)
  - **Private, accurate and checked every month.**: `.setup` (Monthly checkOctober 2026 ✓Every account matches someon…)
  - **Off spreadsheets and paper files.**: `.steps4` (1Pick the systemWe match it to your team size, payroll…)

### software-invoicing.html

- **Coloured words:**
  - green: "Ignition" · "Zoho" · "Intuit" · "Jobber" · "Set up properly" · "✓ Signed online, deposit paid" · "✓ Sent when the job is done" · "✓ Paid online from the invoice" · "✓ Polite reminders sent on their own" · "✓ Recorded and coded automatically" · "● Connected" · "Collected" · "The job is created." · "Sent" · "Recorded"
  - amber: "After payment" · "Sent"
  - red: "By hand" · "Word file, printed, signed and scanned" · "Made in Word, emailed as a PDF" · "Cheque, deposited Friday" · "Chased by phone, when someone remembers" · "Retyped at month end"
- **Figures (section → block):**
  - **The right tool depends on how you quote and bill.**: `.plats` (IgnitionIgnitionProposals and engagement letters client…)
  - **Everything between the quote and the bank.**: `.stypes` (Quotes and estimatesJobber quotesQuickBooks estimatesZo…)
  - **Set up once. Every quote and invoice runs the same way.**: `.flw` ×2 (QuoteWord file, printed, signed and scanned InvoiceMade…)
  - **From signed quote to review request.**: `.cmap` (From quote to paid● Connected Quote signed→DepositColle…)
  - **Checked every month, so quoting and billing never stall.**: `.setup` (Monthly checkOctober 2026 ✓Quote templates, taxes and t…)
  - **Off Word and spreadsheets and onto a better tool.**: `.steps4` (1Map how you quote and billWe look at how quotes and in…)

### software-job-tracking.html

- **Coloured words:**
  - green: "Field service" · "Projects" · "Connected to billing" · "One system" · "✓ Everyone sees the same calendar" · "✓ Job details on their phone" · "✓ Photos and notes on the job" · "✓ Created when the job is done" · "● Connected" · "Created" · "Sent" · "Added"
  - red: "Whiteboard and texts" · "On the office whiteboard" · "Gets job details by text" · "On paper, sometimes lost" · "Typed up days later from notes"
  - amber: "Sent"
- **Figures (section → block):**
  - **Jobs in the field or projects in the office.**: `.plats` (Field serviceJobberScheduling, dispatch, job notes and…)
  - **From the booked job to the finished one.**: `.stypes` (Field service and dispatchJobberHousecall ProZoho FSMSe…)
  - **Promised and done in the same place.**: `.flw` ×2 (ScheduleOn the office whiteboard CrewGets job details b…)
  - **From signed quote to paid job.**: `.cmap` (One job, start to finish● Connected Quote signed→JobCre…)
  - **Ready for busy season, and quiet season.**: `.setup` (Monthly checkOctober 2026 ✓Crew accounts match who’s wo…)
  - **Off the whiteboard and onto a better tool.**: `.steps4` (1Map how work movesFrom the booked job or new project t…)

### software-productivity.html

- **Coloured words:**
  - green: "Microsoft" · "Google" · "Zoho" · "AI business tools" · "Your work account"
- **Figures (section → block):**
  - **We help you pick the right suite.**: `.plats` (MicrosoftMicrosoft 365Outlook, Word, Excel, Teams and O…)
  - **More than email.**: `.stypes` (Email and calendarOutlookGmailZoho Mail Files and shari…)
  - **AI that knows your files, set up safely.**: `.setup` (Before AI tools are turned onEvery time ✓File sharing c…)
  - **Your suite is the centre of everything else.**: `.hub` (Signs in with your work account. Sends invites to your…)
  - **Checked every month.**: `.setup` (Monthly checkOctober 2026 ✓Licences match the people us…)
  - **Moving to a new suite? We move everything.**: `.steps4` (1Plan the moveWe list every mailbox, shared folder and…)

### software-selection-setup.html

- **Coloured words:**
  - red: "Doing it yourself" · "12" · "2+ days"
  - green: "With Vitops" · "Our pick for you" · "Yes" · "Our recommendation" · "Keep" · "40%" · "89%" · "Pricing"
  - amber: "Switch"
- **Figures (section → block):**
  - **We’ve already done the research.**: `.diy` (CRM reviews 2026Pricing: plan APricing: plan BFree tria…); `.shortlist` (CRM shortlist For a 9-person trades business Price per…)
  - **We pick for how your team works.**: `.prac` (We start with your dayThe right software depends on how…); `.rec` (Our recommendationKeep Microsoft 365. Replace your sche…)
  - **Set up right, because we run it after.**: `.setup` (Setup4 of 5 done ✓Accounts created ✓Customers and job h…)
  - **Getting started is simple.**: `.steps4` (1Free reviewSend us a list of what you use, or just you…)

### support-vendor-management.html

- **Coloured words:**
  - red: "Today" · "“That’s a QuickBooks problem”" · "“Check with Jobber”" · "45 minutes on hold" · "Half a day gone"
  - green: "With Vitops" · "✓ We fix them ourselves" · "✓ We call the vendor" · "✓ Back to work" · "3 hours" · "In your name" · "Faster response, included in Growth" · "Pricing"
  - amber: "Former staff"
- **Figures (section → block):**
  - **Ten vendors. None of them know your business.**: `.flw` ×2 (Jobber support“That’s a QuickBooks problem” QuickBooks…)
  - **We take the call and the follow-up.**: `.prac` (We answer firstMost problems are fixed without ever cal…); `.setup` (Request: Jobber invoices not reaching QuickBooksFixed ✓…)
  - **Every vendor, in one place.**: `.tscroll` (VendorSupport planRenewsAdmin login Microsoft 365Standa…)
  - **Know when you’ll hear back.**: `.rc` ×2 (Included with Managed softwareNext business dayCall, em…)

### terms.html

### websites.html

- **Coloured words:**
  - green: "Our guarantee: 90+ in every score" · "98" · "100"
  - amber: "EN / FR" · "Search" · "Price"
- **Figures (section → block):**
  - **Keep your site or start fresh.**: `.path` ×2 (Keep your websiteKeep your current design and pages. We…)
  - **See how your website scores.**: `.guar` (Our guarantee: 90+ in every scoreEvery website we build…); `.scores` (vitops.ca on mobilePageSpeed Insights 98Performance100A…)
  - **English and French built in.**: `.bpts` (EN / FRBoth languagesAn English and a French version of…)
  - **Know what your website brings in.**: `.c3a` (VisitsHow many people visit your site, and whether they…)
  - **Plans start at $39 a month.**: `.mp` ×2 (Essentials$39 /monthA fast website, hosting, security,…)
  - **Getting started is simple.**: `.steps4` (1Free reviewSend us your website. We’ll test it and sho…)
