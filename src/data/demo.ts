/**
 * DEMO CONTENT. Every value here is a visible placeholder, never a real Arkan
 * detail. Real values belong in company.ts: when a real value is supplied it
 * wins automatically, and with DEMO switched off any field still empty simply
 * disappears from the page.
 *
 * Nothing here may look like a working phone number, registration number or
 * link: a believable fake would read as a real Arkan detail (or reach a
 * stranger).
 */
import { contact } from './company';

export const DEMO = true;

const sample = {
  phone: '+966 5X XXX XXXX',
  hours: 'Sun–Thu · 08:00–17:00 (sample)',
  cr: '0000000000',
  vat: '3XXXXXXXXXXXXXX3',
  linkedin: 'linkedin.com/company/arkan-demo',
} as const;

const pick = (real: string, fake: string) => (real ? { v: real, demo: false } : DEMO ? { v: fake, demo: true } : { v: '', demo: false });

export const info = {
  email: contact.email,
  address: contact.address,
  addressLines: contact.addressLines,
  phone: pick(contact.phone, sample.phone),
  /** Working hours were never supplied. */
  hours: pick('', sample.hours),
  cr: pick(contact.cr, sample.cr),
  vat: pick(contact.vat, sample.vat),
  linkedin: pick(contact.linkedin, sample.linkedin),
  /** Careers opens an email to the real address; no separate page exists. */
  careersHref: contact.email ? `mailto:${contact.email}?subject=${encodeURIComponent('Careers enquiry')}` : '',
  /** Real WhatsApp opens wa.me; the demo button only shows a toast. */
  whatsappHref: contact.whatsapp ? `https://wa.me/${contact.whatsapp.replace(/\D/g, '')}` : '',
};
