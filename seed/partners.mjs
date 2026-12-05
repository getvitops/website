// Supported vendors shown in the home page's "Supported vendors" row (a `vitops_cards` block with the
// class `vt-vendors`: the logo on top, the name underneath).
// This is the one list to edit: comment a name out to hide it, then run
//   node scripts/sync-partners.mjs
// to write it into seed/seed.json. A seed only applies to an empty database, so a running
// site also needs the same change in the admin (edit the vendors block on the home page) or
// through the site's MCP server. Icons are in public/partners/ (simple-icons, plus Iconify
// for Microsoft, Azure and Rippling), recoloured neutral grey. Jobber's file is the icon mark
// only; the name is the card title, so no wordmark is needed.
const icon = (name, file = name.toLowerCase()) => ({ name, image: `/partners/${file}.svg` });

export const partners = [
  icon('Zoho'),
  icon('Google'),
  icon('Microsoft'),
  icon('QuickBooks'),
  icon('HubSpot'),
  icon('Zendesk'),
  icon('Anthropic'),
  icon('Rippling'),
  icon('Cloudflare'),
  icon('Azure'),
  icon('Jobber'),
  // icon('Slack'),
  // icon('1Password'),
  icon('Namecheap'),
];
