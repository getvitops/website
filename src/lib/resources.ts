// Shared bits for the /resources index and the post page: labels for the two select fields,
// a date format and a reading time. Labels live here (not in the CMS) so the index filters and the
// cards cannot disagree; the select options in `seed/seed.json` must list the same keys.

export const KIND_LABELS: Record<string, string> = {
  guide: 'Guide',
  'blog-post': 'Blog post',
  'case-study': 'Case study',
};

export const TOPIC_LABELS: Record<string, string> = {
  'managed-software': 'Managed software',
  'digital-marketing': 'Digital marketing',
  funding: 'Funding',
};

/** "Nov 29, 2026" for a Date or ISO string; empty when there is no date. */
export function formatDate(value: Date | string | null | undefined): string {
  if (!value) return '';
  const d = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-CA', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'America/Toronto',
  });
}

/** Machine-readable date (YYYY-MM-DD) for a `<time datetime>`. */
export function isoDate(value: Date | string | null | undefined): string {
  if (!value) return '';
  const d = value instanceof Date ? value : new Date(value);
  return Number.isNaN(d.getTime()) ? '' : d.toISOString().slice(0, 10);
}

type PortableBlock = { children?: { text?: string }[] };

/** Whole minutes to read a Portable Text body at 200 words a minute (at least 1). */
export function readMinutes(content: unknown): number {
  const blocks = Array.isArray(content) ? (content as PortableBlock[]) : [];
  const words = blocks
    .flatMap((b) => b.children ?? [])
    .map((c) => c.text ?? '')
    .join(' ')
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}
