/**
 * The words the shared booking flow uses, in THIS business's own vocabulary.
 * The flow's logic lives in src/components/booking/ and never names a trade; everything it says about
 * the business comes from here. Plain statements only: nothing here may promise what the engine does
 * not do (no payments online, no reminders, no staff or room choice, no classes).
 */
export const WORDS = {
  /** Where it happens, with its article: "the studio", "the workshop", "the office". */
  place: 'the studio',
  /** Who does it, with its article: "the stylist", "the coach". */
  provider: 'your teacher',
  /** Who a visitor calls or emails: usually the same as `place`. */
  contact: 'the studio',
  /** Finishes "Times shown in Pacific Time, …". */
  zone: 'the studio’s local time',
  /** One booking, singular and plural, and with its article. */
  booking: 'lesson',
  bookings: 'lessons',
  aBooking: 'a lesson',

  /** The four steps of the booking sheet: short label (step list) and title (step heading). */
  steps: {
    service: { label: 'Lesson', title: 'Choose your lesson' },
    time: { label: 'Day & time', title: 'Choose a day and time' },
    details: { label: 'Your details', title: 'Who is dancing?' },
  },

  /** The booking summary. */
  lengthLabel: 'Length',
  priceLabel: 'Price, for one or two',
  /** Said under a price that is not free. */
  payNote: 'Paid at the studio, not online',
  /** Said under a starting price ("from …"). */
  fromNote: 'A starting price, confirmed with you before anything begins',
  freeNote: 'No charge',
  /** Shown when the owner leaves a price empty. */
  askPrice: 'Ask us',

  /** Hints in the details form. Never invite sensitive data (health, card, ID numbers). */
  nameHint: 'One name is enough, even if two of you are coming.',
  phoneHint: 'Only used if we need to reach you about this lesson.',
  notesLabel: 'Anything we should know',
  notesHint: 'Your song, your date, one of you or two. Please leave out card details and anything private.',

  /** Buttons. */
  confirmButton: 'Confirm my lesson',
  requestButton: 'Send my request',
  againButton: 'Book another lesson',

  /** After a request (autoConfirm off): who confirms it. */
  requestReview: 'while your teacher looks at your request',
  /** In the demo dashboard: "confirm it there as …". */
  demoRole: 'the teacher',
} as const;

/**
 * What to know or bring, shown once the booking is made — by the service's name. Practical only: never a
 * promised result. Return '' for nothing.
 */
export function afterBooking(serviceName: string, pending: boolean): string {
  if (pending) return 'Until it’s confirmed, this is a request, not a confirmed time.';
  if (/practice|floor/i.test(serviceName)) return 'The floor is yours for the hour. Bring your own music on a phone; there is a speaker.';
  if (/finishing/i.test(serviceName)) return 'Bring the shoes you will wear on the day, and the song.';
  if (/first dance|wedding/i.test(serviceName)) return 'Bring the song if you have one, and shoes that stay on your feet.';
  return 'Wear shoes that stay on your feet and slide a little. No rubber soles if you can help it.';
}

/**
 * How services are grouped on the page and in the booking sheet: read from each service's NAME, first match
 * wins, in this order. An owner who renames services sees them move; anything unmatched is listed last.
 * One group (or an empty list) shows no group titles.
 */
export const GROUPS: readonly { id: string; label: string; test: RegExp }[] = [
  { id: 'lessons', label: 'For anybody', test: /^(?!.*(first dance|wedding|practice|floor only|rent)).*(lesson|swing|hour|waltz|salsa|tango|foxtrot)/i },
  { id: 'wedding', label: 'For a wedding', test: /first dance|wedding/i },
  { id: 'floor', label: 'Just the floor', test: /practice|floor only|rent/i },
];
export const OTHER_GROUP = 'And also';

/** How the booking sheet is laid out from 900 px: a side panel, the whole screen, a centred card, or split with a brand pane. */
export const SHEET: { layout: 'side' | 'full' | 'card' | 'split'; picker: 'rows' | 'cards' | 'ledger' } = {
  layout: 'split',
  picker: 'cards',
};
