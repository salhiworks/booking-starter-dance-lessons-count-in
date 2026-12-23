import type { Preset } from '@profitstudio/booking-engine';

/**
 * This business's preset (INTEGRATION.md §5): the sample services, hours and policies preview mode shows, and
 * the starter set the dashboard offers an owner who has no services yet. Prices are in cents.
 *
 * WHAT A BOOKING IS HERE: one private lesson for one couple or one person, on one floor
 */
export const sitePreset = {
  id: 'dance-lessons',
  label: 'Dance Lessons',
  terminology: { customer: 'dancer', customers: 'dancers', booking: 'lesson', bookings: 'lessons' },
  previewBusiness: {
    name: 'Sample Business',
    currency: 'USD',
    locale: 'en-US',
    contact: { email: 'hello@example.com', phone: '(312) 555-0174', address: '100 Example Street' },
  },
  policies: {
    slotIntervalMinutes: 30,
    minNoticeMinutes: 720,
    maxAdvanceDays: 90,
    autoConfirm: true,
    requirePhone: false,
    pendingHoldMinutes: 720,
    verificationWindowMinutes: 15,
  },
  workingHours: [
    { weekday: 1, start: '15:00', end: '21:00' },
    { weekday: 2, start: '12:00', end: '21:00' },
    { weekday: 3, start: '12:00', end: '21:00' },
    { weekday: 4, start: '12:00', end: '21:00' },
    { weekday: 5, start: '12:00', end: '18:00' },
    { weekday: 6, start: '10:00', end: '16:00' },
  ],
  services: [
    {
      name: 'First Lesson',
      description: 'How to stand, how to hold on, and one dance you can actually do. Good for: anybody who says they can’t',
      durationMinutes: 45,
      bufferAfterMinutes: 15,
      priceCents: 6000,
      priceFrom: false,
    },
    {
      name: 'Private Lesson',
      description: 'You say which dance, or we pick one that suits your music. Good for: carrying on after a first lesson',
      durationMinutes: 60,
      bufferAfterMinutes: 15,
      priceCents: 9500,
      priceFrom: false,
    },
    {
      name: 'Swing in an Hour',
      description: 'The basic, two turns, and how to stop without crashing. Good for: a party that is coming up soon',
      durationMinutes: 60,
      bufferAfterMinutes: 15,
      priceCents: 9500,
      priceFrom: false,
    },
    {
      name: 'First Dance Lesson',
      description: 'Your song: where to begin, what to do in the middle, and a way to end. Good for: two people with a date on the calendar',
      durationMinutes: 60,
      bufferAfterMinutes: 15,
      priceCents: 11000,
      priceFrom: false,
    },
    {
      name: 'First Dance Finishing Touches',
      description: 'The whole thing, start to finish, in the shoes you will wear. Good for: the last week or two',
      durationMinutes: 45,
      bufferAfterMinutes: 15,
      priceCents: 9000,
      priceFrom: false,
    },
    {
      name: 'Practice Hour',
      description: 'The floor, the mirror and the speaker. No teacher, no audience. Good for: couples whose kitchen is too small',
      durationMinutes: 60,
      bufferAfterMinutes: 0,
      priceCents: 3500,
      priceFrom: false,
    },
  ],
} satisfies Preset;
