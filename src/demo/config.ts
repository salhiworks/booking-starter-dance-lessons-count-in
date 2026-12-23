import type { DemoConfig } from './engine';
import { SITE } from '../site.config';
import { sitePreset } from '../lib/preset';

/**
 * The public Live Demo's sample business (`npm run dev:demo` / `npm run build:demo`).
 * Only demo builds read this file. Customizing the real website? Leave src/demo/ alone.
 * Sample notes are ordinary scheduling notes: never health, money or other sensitive details.
 */
export const demoConfig: DemoConfig = {
  id: 'dance-lessons-count-in',
  preset: sitePreset,
  business: {
    name: SITE.name,
    timezone: SITE.timezone,
    email: SITE.previewContact.email,
    phone: SITE.previewContact.phone,
    address: SITE.previewContact.address,
  },
  ownerEmail: 'owner@leftfootfirst.example',
  referencePrefix: 'LF',
  sampleNotes: [
    'Our song is about 88 beats a minute, in threes.',
    'Two of us. One of us is very keen.',
    'Coming straight from work, so office shoes.',
  ],
  // The site caches published content under this key (createSiteContentStore's default).
  resetKeys: ['pbe-site-content'],
  customers: [
    { name: 'Dana Whitlock', email: 'dana@example.com', phone: '(312) 555-0101' },
    { name: 'Marcus Oyelaran', email: 'marcus@example.com', phone: '(312) 555-0112' },
    { name: 'Priya Raman', email: 'priya@example.com', phone: '(773) 555-0123' },
    { name: 'Tomasz Zielinski', email: 'tomasz@example.com', phone: '(773) 555-0134' },
    { name: 'Eleanor Voss', email: 'eleanor@example.com', phone: '(312) 555-0145' },
    { name: 'Luis Arroyo', email: 'luis@example.com', phone: '(773) 555-0156' },
    { name: 'Hannah Kim', email: 'hannah@example.com', phone: '(312) 555-0167' },
    { name: 'Owen Prather', email: 'owen@example.com', phone: '(773) 555-0178' },
    { name: 'Simone Baptiste', email: 'simone@example.com', phone: '(312) 555-0189' },
    { name: 'Gil Ferreira', email: 'gil@example.com', phone: '(773) 555-0190' },
  ],
};
