# Vitops website update: handoff

## What's in this package

| File                            | What it is                                                                                                                                                                 |
| ------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Vitops_Design_Fixes.md`        | The full instructions: decisions, global fixes, page-by-page fixes, the screenshot process, Appendix A (coloured words and figures on every page) and the final checklist. |
| `Vitops_Responsive_Mockups.zip` | An export of the design canvas: every page as HTML you can resize, plus screenshots at 1440, 768 and 390px. Unzip to `/mockups-responsive`.                                |
| `Vitops_Website_HTML.zip`       | The original desktop mockups, used to copy component code. Unzip to `/mockups`. These are older than the canvas, so where they differ, the canvas wins.                    |

**Design canvas (the main reference):** https://claude.ai/artifact/FAuqK1XUuA1LjSv4bj3vFw
It's shared with everyone in the Vitops Claude organization. The Claude account doing the work must be signed in to that organization to open it.

**Dev site:** https://vitops-ca-v2-dev.getvitops.workers.dev/

## How to hand it over

1. Put `Vitops_Design_Fixes.md` and both zips in the root of the website repo. Optionally, move the MD to `docs/`.
2. Start a new Claude Code session in that repo and paste the prompt below.
3. Review the first 2–3 finished pages yourself before letting it carry on through the rest.

## Prompt to paste

```
Read Vitops_Design_Fixes.md in full before doing anything. It's the spec for updating this website to match the approved mockups.

The approved design is the canvas at https://claude.ai/artifact/FAuqK1XUuA1LjSv4bj3vFw. An offline export of it is in Vitops_Responsive_Mockups.zip (unzip to /mockups-responsive), and the original desktop mockups are in Vitops_Website_HTML.zip (unzip to /mockups).

First, confirm you can open the canvas or the unzipped responsive mockups. If you can't access the designs, stop and tell me. Don't build from the descriptions alone.

Then follow the file's working order:
- global fixes first;
- then one page at a time, in the Part 2 order;
- screenshot the mockup and the site at 1440, 768 and 390px, and only move on when the screenshots match;
- top priorities: coloured words, figures, icons and checkmarks (G17, G5, Appendix A);
- keep a progress log in docs/design-progress.md and commit after each page.

Take your time. Matching the mockups matters more than speed. Ask me if the canvas, the file and the dev site disagree in a way the file doesn't settle.
```
