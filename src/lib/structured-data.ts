// Structured data inputs for Layout.astro. Organization facts come from `vitops.json`
// (`organization`); this file only holds what the page route adds: which pages are services,
// and what each service is called. No prices or ratings are marked up on purpose.

/** Service pages (path slug to schema.org Service name). */
export const SERVICE_NAMES: Record<string, string> = {
  'managed-software': 'Managed software',
  'software-selection-setup': 'Business software selection and setup',
  'connected-software': 'Connected business software',
  'joining-and-leaving': 'Employee account onboarding and offboarding',
  'licences-cost-control': 'Software licence management and cost control',
  '_backup-security': 'Microsoft 365 and Google Workspace backup and account security',
  'support-vendor-management': 'Cloud software support and vendor management',
  ai: 'AI for small business',
  'software-crm': 'CRM software setup',
  'software-invoicing': 'Quote and invoice software setup',
  'software-hr': 'HR software setup',
  'software-communication': 'Business chat and meeting software setup',
  'software-productivity': 'Microsoft 365 and Google Workspace setup',
  'software-bookkeeping-payroll': 'Bookkeeping and payroll software setup',
  'software-job-tracking': 'Field service and job tracking software setup',
  'digital-marketing': 'Digital marketing',
  websites: 'Web design and website care',
  ads: 'Google and Meta ads management',
  'seo-ai-search': 'SEO and AI search optimization',
  'business-profiles': 'Google Business Profile setup and care',
  'social-media': 'Social media management',
  'reviews-email': 'Google reviews and client follow-up',
};

export const AREA_SERVED = ['Ottawa', 'Ontario', 'Canada'];

type Weekday = 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday';

/** Mon to Fri, 9 to 6 (Eastern). Must match the contact page and the Google Business Profile. */
export const OPENING_HOURS: { dayOfWeek: Weekday[]; opens: string; closes: string }[] = [
  {
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '09:00',
    closes: '18:00',
  },
];

/**
 * Pages where Layout adds a LocalBusiness block with hours. The toolkit already emits its own
 * LocalBusiness block on the home page (no hours), so adding one there would duplicate it.
 */
export const LOCAL_BUSINESS_PATHS = new Set(['/contact']);

/** E.164 form of the organization phone, for `tel:` links and structured data. */
export function e164(phone: string | undefined): string | undefined {
  const digits = (phone ?? '').replace(/\D/g, '');
  if (!digits) return undefined;
  return digits.length === 10 ? `+1${digits}` : `+${digits}`;
}
