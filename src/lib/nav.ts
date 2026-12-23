/** The page's sections, in order — the header, the phone menu and the footer all read this list. */
export const NAV: readonly { href: string; label: string; header?: false }[] = [
  { href: '#step', label: 'Learn a step' },
  { href: '#lessons', label: 'Lessons' },
  { href: '#wedding', label: 'Weddings' },
  { href: '#song', label: 'Your song' },
  { href: '#questions', label: 'Questions', header: false },
  { href: '#visit', label: 'Visit' },
];
