// The `anchor` / `className` / `style` / `theme` escape hatches for the site-local `vt_*` blocks, so an
// editor can tune one from the CMS without a deploy (DEV-HANDOFF.md).
//
// This mirrors `rootAttrs` in `@getvitops/emdash` (src/astro/blocks/attrs.ts), which that package does
// not export yet. When it does, delete this file and import `rootAttrs` from '@getvitops/emdash/astro'
// instead; the signature is the same.
//
// All three strings land in attributes, so each is checked against a closed grammar and anything outside
// it is dropped. `style` is custom properties only: `--p-card: 2rem` tunes a framework hook, free-form
// declarations and `url(` are dropped.
import { themeAttrs } from '@getvitops/emdash/astro';

interface RootAttrs {
  id?: string;
  class?: string;
  style?: string;
}

const ANCHOR = /^[a-z][a-z0-9-]{0,63}$/;
const CLASS_TOKEN = /^[A-Za-z0-9_:@/.[\]-]{1,80}$/;
const MAX_CLASSES = 20;
const PROPERTY = /^--[a-zA-Z][a-zA-Z0-9-]{0,60}$/;
const FORBIDDEN_VALUE = /[\\<>@{}"'`]|url\(|expression\(|image-set\(|;/i;

function anchorId(input: unknown): string | undefined {
  if (typeof input !== 'string') return undefined;
  const slug = input
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return ANCHOR.test(slug) ? slug : undefined;
}

function classTokens(input: unknown): string | undefined {
  if (typeof input !== 'string') return undefined;
  const tokens = input
    .split(/\s+/)
    .filter((t) => CLASS_TOKEN.test(t))
    .slice(0, MAX_CLASSES);
  return tokens.length ? tokens.join(' ') : undefined;
}

function customProperties(input: unknown): string | undefined {
  if (typeof input !== 'string') return undefined;
  const kept: string[] = [];
  for (const decl of input.split(';')) {
    const at = decl.indexOf(':');
    if (at < 0) continue;
    const name = decl.slice(0, at).trim();
    const value = decl.slice(at + 1).trim();
    if (!PROPERTY.test(name) || !value || value.length > 200 || FORBIDDEN_VALUE.test(value))
      continue;
    kept.push(`${name}: ${value}`);
  }
  return kept.length ? kept.join('; ') : undefined;
}

/**
 * The attributes for a block's outermost element: its own classes with the editor's `anchor`,
 * `className`, `style` and `theme` merged in. Spread it on that element and give the element no
 * `class` or `style` of its own (two `class` attributes keep only the first).
 */
export function rootAttrs(value: object | undefined, own: string[] = []): RootAttrs {
  const v = value as Record<string, unknown> | undefined;
  const id = anchorId(v?.anchor);
  const theme = themeAttrs(typeof v?.theme === 'string' ? v.theme : undefined);
  const cls = [
    ...own,
    theme.class,
    id && 'block-anchor',
    classTokens(v?.className ?? v?.class_name),
  ]
    .filter(Boolean)
    .join(' ');
  const style = [theme.style, customProperties(v?.style)].filter(Boolean).join('; ');
  const out: RootAttrs = {};
  if (id) out.id = id;
  if (cls) out.class = cls;
  if (style) out.style = style;
  return out;
}
