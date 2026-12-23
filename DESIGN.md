# Count In: the design of Left Foot First

## The idea
A dance lesson starts before the first step, on the word "and". The first screen is that count: "And… one, two, three." gets smaller as it goes, like somebody counting under their breath, while one couple gets bigger as they cross the floor, from standing still to a full turn. Everything after it is feet: red for the left, black for the right. The visitor's own two feet are on the page as buttons.

## Colours
| Token | Value | Role |
|---|---|---|
| `--pink` | `#f6c9d2` | The studio wall: first screen, header, the six weeks, the invitation |
| `--floor` | `#fbf3ea` | The floor: the box step, the room, questions, visit, the booking window |
| `--ink` | `#1b1418` | Text, right feet, the footer |
| `--accent` | `#ce1f3a` | The dress: left feet, Book buttons, the whole lessons section |
| `--accent-ink` | `#b01a31` | The red for small text on pink and cream |
| `--accent-light` | `#e87f8f` | The red on near-black |
| song background | `#1f1a18` | Taken from the edge of the record photograph, so the picture has no edge |

Red means left and black means right wherever feet are shown. In the six weeks red also means "with us" and black "at home", and the plan is written so both are true at once. On red, small text is white; pink is for large type only.

## Type
Playfair, in italic only (700 to 800), for everything said out loud: headings, lesson names, counts. Numbers are lining. Kumbh Sans for everything that is read. Sentences are never under 15 px. Playfair is not used upright: the slant is the movement.

## Composition
Every section stands differently: a diagonal of five photographs; a floor diagram beside two soles; a red field with a photograph that breaks its top edge; footprints that walk across the page (down it on a phone); a record that fills the width with a ruler under it; a photograph as wide as the page; questions placed left, right, left; one line of type from edge to edge above two pairs of shoes. Square corners, no shadows except where shoes meet the floor, no icons but the sole.

## The signature
**The box step.** Two giant soles are the visitor's feet. Press them in order and the diagram dims, lights the foot that just moved, outlines the next one and draws its way. The wrong foot gets "Your other left." and nothing moves. After six steps the page says how fast that was. "I follow" turns the figure round, "Show me" dances it, "Count for me, out loud" adds clicks.

**The record.** Tap it on every beat of a song and the ruler lights the dances that fit.

**The booking window** is the same walk: one more print is filled for each step, and both feet are together when the lesson is booked.

## Motion
The count and the five frames come in once, in time, on load. The number in the box beats once per step; the record rings once per tap. Nothing moves on scroll and nothing loops. Sound exists only after "Count for me, out loud". With reduced motion the first screen is complete at once, and the box step still works: prints change without moving.

## The steps are real
- **Waltz box step.** Leader: left forward, right to the side, left closes; right back, left to the side, right closes. Follower: the second half first. Checked against Wikipedia (Box step), ballroompages.com (Waltz, box step), Bethel University's social dance notes and dancewithmeusa.com.
- **First screen track.** Waltz closed changes: forward, side and slightly forward, close, first from the left foot and then from the right (Wikipedia, Change step; ballroomdancers.com).
- **Tempos.** The ranges Richard Powers publishes for social dances at Stanford (socialdance.stanford.edu/Syllabi/DJtips.htm), compared with ballroompages.com's tempo chart. Rumba is given in quarter notes, the way people tap it.

They all live in `src/lib/footwork.ts`. Change them only with a teacher in the room.

## What not to do
- Do not colour a left foot black or a right foot red.
- Do not put a word behind the dancers, or anything between the button and the turn.
- Do not add a dance to the ruler without a source for its tempo.
- Do not start a sound that nobody asked for.
- Do not add small labels above headings, rounded cards, shadows or sections that fade in.
- Do not replace one of the five first-screen photographs alone: they are one couple, one light, one lens height.

## Review rounds
1. **Weak:** the six weeks fell apart on a computer; the box step was too tall for one screen; the record's text ran down into the ruler; the room's text covered its floor; the last heading was timid. **Changed:** the walk became a real line of prints with text above and below, the heading moved over the diagram, the record was fitted to one screen, the room's photograph was cleared and the last heading fills the width.
2. **Weak:** tablets had a tiny diagram and empty right halves; the closing pair of feet was out of line; the address and a time broke badly; there was a hole at the top right of the questions; the phone's booking summary had a fake italic. **Changed:** a tablet composition of its own, aligned feet, kept lines, a wider stagger, the real italic.
3. **Weak:** the keyboard ring on the two soles was white on cream; at 1024 px the beginner's link touched the first dancer and the weeks used half the page. **Changed:** a dark ring, a narrower line, the full width. Also looked at with very long lesson names, online booking off, reduced motion, 1920 px and a short laptop window.

Before the page was built, two photographs were made again because a dancer or teacher would have noticed: the hand in the lessons picture lay across the spine instead of on the shoulder blade, and in the last picture she stepped with the wrong foot for his.
