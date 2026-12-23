/**
 * The footwork this site prints and animates. Every figure is a real one, checked against dance references
 * (DESIGN.md, "The steps are real"): change the numbers only with a teacher in the room.
 */
export type Side = 'L' | 'R';
export type Role = 'leader' | 'follower';

/** One sole, a left one, on a 100 × 260 grid with the toes up. Mirror it for a right foot. */
export const SOLE = {
  front: 'M58 2C78 4 92 30 93 62C94 92 82 118 76 142C74 152 73 160 73 168L27 168C25 150 16 128 9 104C1 76 6 44 22 22C32 8 44 1 58 2Z',
  heel: 'M28 184L73 184C76 200 77 222 70 238C64 252 38 253 31 238C24 222 26 200 28 184Z',
} as const;

export interface Step {
  foot: Side;
  /** Across the box, 0 to 1, left to right as the dancer sees it. */
  x: number;
  /** Along the box, 0 (behind) to 1 (in front). */
  y: number;
  /** Said to the visitor while they dance it. */
  say: string;
}

/** Two closed feet stand this far either side of their middle, in box sides. */
const HALF = 0.14;

/**
 * The waltz box step, two bars of three. The follower's part is the leader's second half first, seen from the
 * other side: the same six places on the floor, danced in another order.
 */
export const BOX: Record<Role, { start: Record<Side, { x: number; y: number }>; steps: readonly Step[] }> = {
  leader: {
    start: { L: { x: -HALF, y: 0 }, R: { x: HALF, y: 0 } },
    steps: [
      { foot: 'L', x: -HALF, y: 1, say: 'Left foot forward' },
      { foot: 'R', x: 1 + HALF, y: 1, say: 'Right foot to the side' },
      { foot: 'L', x: 1 - HALF, y: 1, say: 'Left foot closes' },
      { foot: 'R', x: 1 + HALF, y: 0, say: 'Right foot back' },
      { foot: 'L', x: -HALF, y: 0, say: 'Left foot to the side' },
      { foot: 'R', x: HALF, y: 0, say: 'Right foot closes' },
    ],
  },
  follower: {
    start: { L: { x: 1 - HALF, y: 1 }, R: { x: 1 + HALF, y: 1 } },
    steps: [
      { foot: 'R', x: 1 + HALF, y: 0, say: 'Right foot back' },
      { foot: 'L', x: -HALF, y: 0, say: 'Left foot to the side' },
      { foot: 'R', x: HALF, y: 0, say: 'Right foot closes' },
      { foot: 'L', x: -HALF, y: 1, say: 'Left foot forward' },
      { foot: 'R', x: 1 + HALF, y: 1, say: 'Right foot to the side' },
      { foot: 'L', x: 1 - HALF, y: 1, say: 'Left foot closes' },
    ],
  },
};

/** The count of each step in the bar: 1 2 3, 1 2 3. */
export const countOf = (index: number) => (index % 3) + 1;

export interface Print {
  foot: Side;
  count: number;
  /** Along the line of travel and across it (left is negative), in walking steps. */
  along: number;
  across: number;
}

/**
 * Waltz closed changes, which travel: left foot forward, right foot to the side and a little on, left foot
 * closes; then the same from the right foot. This is the track on the first screen.
 */
export function closedChanges(bars: number): Print[] {
  const out: Print[] = [];
  let along = 0;
  for (let bar = 0; bar < bars; bar++) {
    const lead: Side = bar % 2 === 0 ? 'L' : 'R';
    const other: Side = lead === 'L' ? 'R' : 'L';
    // The closed pair stands left of the line before a left change and right of it after.
    const near = lead === 'L' ? -0.34 : 0.34;
    out.push({ foot: lead, count: 1, along: along + 1, across: near });
    out.push({ foot: other, count: 2, along: along + 1.4, across: -near });
    out.push({ foot: lead, count: 3, along: along + 1.4, across: -near + (lead === 'L' ? -0.27 : 0.27) });
    along += 1.4;
  }
  return out;
}

/**
 * Good tempos for social dancing, in beats a minute (the ranges Richard Powers publishes for DJs at Stanford;
 * rumba is given here in quarter notes, which is how people tap it).
 */
export interface Dance {
  name: string;
  time: 3 | 4;
  from: number;
  to: number;
}
export const DANCES: readonly Dance[] = [
  { name: 'Slow waltz', time: 3, from: 80, to: 100 },
  { name: 'Cross-step waltz', time: 3, from: 108, to: 120 },
  { name: 'Turning waltz', time: 3, from: 138, to: 160 },
  { name: 'Viennese waltz', time: 3, from: 160, to: 190 },
  { name: 'Nightclub two-step', time: 4, from: 76, to: 88 },
  { name: 'West coast swing', time: 4, from: 100, to: 120 },
  { name: 'Hustle', time: 4, from: 110, to: 125 },
  { name: 'Cha-cha', time: 4, from: 112, to: 126 },
  { name: 'Rumba', time: 4, from: 116, to: 150 },
  { name: 'Lindy hop', time: 4, from: 116, to: 164 },
  { name: 'Foxtrot', time: 4, from: 120, to: 152 },
  { name: 'East coast swing', time: 4, from: 160, to: 200 },
];
/** The tempo the same source gives as best for a slow waltz: what the box step is measured against. */
export const SLOW_WALTZ = 88;

/** Beats a minute from the times (ms) of the taps, or null before there is something to measure. */
export function tempoOf(taps: readonly number[]): number | null {
  if (taps.length < 4) return null;
  const gaps = taps.slice(1).map((t, i) => t - taps[i]).sort((a, b) => a - b);
  // The middle half of the gaps: one late tap does not move the answer.
  const cut = Math.floor(gaps.length / 4);
  const middle = gaps.slice(cut, gaps.length - cut);
  return Math.round(60000 / (middle.reduce((a, b) => a + b, 0) / middle.length));
}
