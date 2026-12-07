/**
 * Single source of truth for company identity, contact and supplied facts.
 *
 * CONTENT INTEGRITY RULE
 * ----------------------
 * Every value here was supplied by the client (via the site owner) or is
 * derived from the approved scope. Empty fields stay hidden in the UI.
 * Never fill an empty field with an invented value: a fake phone, CR or VAT
 * number on a live site reads as a real Arkan detail.
 */

export const company = {
  name: 'Arkan Saudi',
  legalName: 'Arkan Al Tessa for Operation & Maintenance',
  short: 'Arkan',
  nameAr: 'أركان',
  /** Arabic line used under the hero headline. */
  taglineAr: 'التشغيل والصيانة والخدمات الصناعية في المملكة العربية السعودية',
  descriptor:
    'Operation, maintenance, fabrication, supply, manpower and logistics for industrial plants in Saudi Arabia.',
  /** About text, tightened from the client's own description. Facts unchanged. */
  about:
    'Arkan Al Tessa is a Saudi company delivering operation, maintenance and industrial services to plants across the Kingdom, with fabrication, procurement, manpower and logistics under one roof.',
  country: 'Saudi Arabia',
  countryCode: 'SA',
  locale: 'en',
} as const;

/** Supplied by the client. Wording kept exact: "implemented in line with", not "certified". */
export const quality = {
  iso: 'Quality management system implemented in line with ISO 9001:2015',
  vision: 'Supporting Saudi Vision 2030',
} as const;

/** From the client's former site, "Markets served across Saudi Arabia". */
export const sectors = [
  'Oil & Gas',
  'Power & Utilities',
  'Petrochemicals',
  'Manufacturing & Industrial Plants',
  'Water & Wastewater',
  'Infrastructure & Construction',
] as const;

/**
 * Client logos supplied by the site owner. Shown in their own colours.
 * Arkan must confirm these are current or past clients and that display is permitted.
 */
export const clients = [
  { name: 'Saudi Aramco', file: 'saudi-aramco.png' },
  { name: 'SAR', file: 'sar.png' },
  { name: 'Hyundai Engineering & Construction', file: 'hyundai-ec.png' },
  { name: 'Sedres', file: 'sedres.png' },
  { name: 'Almuzain', file: 'almuzain.png' },
  { name: 'SISCO', file: 'sisco.png' },
  { name: 'Emkan Holding', file: 'emkan.png' },
  { name: 'Abunayyan Trading', file: 'abunayyan.png' },
] as const;

export const contact = {
  email: 'info@arkansaudi.co',
  phone: '',
  /** Not supplied yet. The WhatsApp button renders as a dummy until filled. */
  whatsapp: '',
  address: 'Madinah Al Munawarah St., Al Jubail 35514, Eastern Province, Kingdom of Saudi Arabia',
  addressLines: ['Madinah Al Munawarah St.', 'Al Jubail 35514', 'Eastern Province', 'Kingdom of Saudi Arabia'],
  mapUrl: '',
  linkedin: '',
  instagram: '',
  /** Commercial registration and VAT numbers: not supplied, never invent. */
  cr: '',
  vat: '',
  enquiryEndpoint: '',
  enquiryFallbackNote:
    'Online delivery is not connected yet. Your enquiry has not been sent. Please email info@arkansaudi.co.',
} as const;

export const hasAnyContact = Boolean(
  contact.email || contact.phone || contact.whatsapp || contact.address,
);

export const siteUrl = 'https://www.arkansaudi.co';

export const nav = [
  { label: 'Company', href: '/company/', index: '01' },
  { label: 'Divisions', href: '/divisions/', index: '02' },
  { label: 'Enquire', href: '/enquire/', index: '03' },
] as const;

/** Primary navigation for the redesigned homepage. */
export const nav2 = [
  { label: 'Services', href: '/#divisions' },
  { label: 'Clients', href: '/#clients' },
  { label: 'About', href: '/#about' },
  { label: 'Contact', href: '/#contact' },
] as const;
