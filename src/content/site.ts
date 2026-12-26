import { defineSiteContent } from '@profitstudio/booking-engine';

/**
 * What the owner may change in the dashboard (Website). The defaults are the website's own copy and pictures:
 * until the owner publishes, the page shows exactly these. Services, prices, lengths, hours, the address, phone
 * and email are NOT here — they come from the engine.
 *
 * Never rename or reuse a field id once the site is live: the owner's text is stored under it. Add a new id.
 * This file is also imported by vite.config.ts (Node), so it imports nothing local. Default picture `src` values
 * are keys of src/content/photoVariants.ts. A list item cannot have a default picture (the engine refuses it).
 */
const EMPHASIS = 'Wrap a word or two in *asterisks* to emphasise them.';
const SERVICE = 'The name of the service its Book button opens. Leave empty for no button.';
const FRAMES = 'The five are one sequence: the same two dancers, cut out on a transparent background. Replace all five together, or none.';

const frame = (n: 1 | 2 | 3 | 4 | 5, label: string, src: string, alt: string, width: number, height: number) =>
  ({
    type: 'image',
    id: `hero.frame${n}`,
    label: `Dancers ${n}: ${label}`,
    help: FRAMES,
    default: { src, alt, width, height },
    aspectRatio: Number((width / height).toFixed(3)),
  }) as const;

export const siteContent = defineSiteContent({
  sections: [
    {
      id: 'brand',
      label: 'Brand',
      description: 'Your name or logo and your colour.',
      fields: [
        { type: 'text', id: 'brand.wordmark', label: 'Name', help: 'Shown in the header.', default: 'Left Foot First', maxLength: 40, required: true },
        { type: 'image', id: 'brand.logo', label: 'Logo', help: 'Optional. Replaces the name in the header. It sits on pink.', default: null, aspectRatio: 4 },
        { type: 'color', id: 'brand.accent', label: 'Brand colour', help: 'The red: every left foot, every Book button and the lessons section. Text on it is chosen for you.', default: '#ce1f3a' },
      ],
    },
    {
      id: 'hero',
      label: 'First screen',
      description: 'The count, the introduction and the five pictures of the dancers.',
      fields: [
        { type: 'text', id: 'hero.title', label: 'Headline', help: 'Up to five words get smaller one by one, like somebody counting under their breath. A longer line is set in one size.', default: 'And… *one,* two, three.', maxLength: 60, required: true },
        { type: 'longText', id: 'hero.intro', label: 'Introduction', default: 'Private dance lessons on Milwaukee Avenue, for one person or one couple. Bring a wedding date, a song, or two left feet.', maxLength: 200 },
        { type: 'text', id: 'hero.cta', label: 'Main button', help: 'Keep the word “Book”.', default: 'Book a lesson', maxLength: 28, required: true },
        { type: 'text', id: 'hero.first', label: 'Beginner’s line', help: 'Shown before the service below, with its length and price.', default: 'Never danced?', maxLength: 40 },
        { type: 'text', id: 'hero.service', label: 'Beginner’s service', help: SERVICE, default: 'First Lesson', maxLength: 60 },
        frame(1, 'about to start', '/photos/step-and-300.webp', 'A couple in a dance hold, seen from behind, about to take the first step', 300, 594),
        frame(2, 'count one', '/photos/step-one-480.webp', 'Count one: the left foot goes forward', 480, 580),
        frame(3, 'count two', '/photos/step-two-560.webp', 'Count two: a wide step to the side, the red skirt swinging out', 560, 762),
        frame(4, 'count three', '/photos/step-three-560.webp', 'Count three: feet together, both up on their toes', 560, 1056),
        frame(5, 'the turn', '/photos/turn-800.webp', 'A turn under a raised arm, the red skirt flying out in a circle', 800, 892),
      ],
    },
    {
      id: 'step',
      label: 'Learn a step',
      description: 'The box step visitors can dance with two buttons. The steps themselves are fixed: they are the real figure.',
      fields: [
        { type: 'text', id: 'step.title', label: 'Heading', help: EMPHASIS, default: 'Stand up. It’s *six steps.*', maxLength: 60, required: true },
        { type: 'longText', id: 'step.intro', label: 'Text', default: 'This is the waltz box, the first thing most people learn. The two soles are your feet: press them in order and count out loud. Nobody can hear you.', maxLength: 240 },
        { type: 'text', id: 'step.done', label: 'After the sixth step', default: 'That’s the box. Do it twice and it’s a waltz.', maxLength: 90, required: true },
        { type: 'text', id: 'step.service', label: 'Service', help: SERVICE, default: 'First Lesson', maxLength: 60 },
      ],
    },
    {
      id: 'lessons',
      label: 'Lessons',
      description: 'The heading above your services. The services themselves are on the Services page of the dashboard.',
      fields: [
        { type: 'text', id: 'lessons.title', label: 'Heading', help: EMPHASIS, default: 'One price, *one or two* of you.', maxLength: 70, required: true },
        { type: 'longText', id: 'lessons.intro', label: 'Text', default: 'Come alone and your teacher is your partner. Come as a couple and nobody pays twice.', maxLength: 200 },
        { type: 'image', id: 'lessons.photo', label: 'Picture', default: { src: '/photos/shoulder-1000.webp', alt: 'A man’s hand resting lightly on his partner’s shoulder blade, late sun across her back', width: 1000, height: 1250 }, aspectRatio: 0.8 },
      ],
    },
    {
      id: 'wedding',
      label: 'Weddings',
      description: 'The six-week plan. It is advice, not something you sell: every lesson is booked on its own.',
      fields: [
        { type: 'text', id: 'wedding.title', label: 'Heading', help: EMPHASIS, default: 'Six weeks *to a first dance*', maxLength: 60, required: true },
        { type: 'longText', id: 'wedding.intro', label: 'Text', default: 'This is how we’d spread it out. It’s a plan, not a package: book each lesson when you want it, and stop whenever you like what you have.', maxLength: 240 },
        {
          type: 'list',
          id: 'wedding.weeks',
          label: 'The plan',
          itemLabel: 'Step',
          maxItems: 8,
          fields: [
            { type: 'text', id: 'when', label: 'When', default: '', maxLength: 24, required: true },
            { type: 'text', id: 'title', label: 'What', default: '', maxLength: 36, required: true },
            { type: 'longText', id: 'text', label: 'Text', default: '', maxLength: 140, rows: 2 },
            { type: 'text', id: 'service', label: 'Service', help: 'The lesson it needs. Leave empty for a week at home: its footprint turns black.', default: '', maxLength: 60 },
          ],
          default: [
            { when: 'Six weeks', title: 'Bring the song', text: 'We find the beat, a hold that suits you both, and a way around the floor.', service: 'First Dance Lesson' },
            { when: 'Five weeks', title: 'Your kitchen', text: 'Ten minutes, three evenings. Socks are fine.', service: '' },
            { when: 'Four weeks', title: 'One turn', text: 'The middle of a song needs one thing to happen in it. One is plenty.', service: 'First Dance Lesson' },
            { when: 'Three weeks', title: 'Your kitchen again', text: 'All the way through without stopping, mistakes included.', service: '' },
            { when: 'Two weeks', title: 'In the shoes', text: 'How it starts, how it ends, and what to do if the band plays it slower.', service: 'First Dance Finishing Touches' },
            { when: 'One week', title: 'Leave it alone', text: 'Once, on Thursday. Then go and worry about the seating plan.', service: '' },
          ],
        },
        { type: 'text', id: 'wedding.day', label: 'The day itself', default: 'Then stand up together.', maxLength: 50 },
        { type: 'image', id: 'wedding.photo', label: 'Picture', default: { src: '/photos/kitchen-1000.webp', alt: 'Two people practising a slow dance in socks on a checkered kitchen floor', width: 1000, height: 800 }, aspectRatio: 1.25 },
      ],
    },
    {
      id: 'song',
      label: 'Your song',
      description: 'Visitors tap the record in time with their song. The page works out its tempo and the dances that suit it.',
      fields: [
        { type: 'text', id: 'song.title', label: 'Heading', help: EMPHASIS, default: 'Tap along to *your song.*', maxLength: 60, required: true },
        { type: 'longText', id: 'song.intro', label: 'Text', default: 'Put it on, then tap the record on every beat. After a few taps we can tell you what you could dance to it.', maxLength: 200 },
        { type: 'text', id: 'song.service', label: 'Service', help: SERVICE, default: 'First Dance Lesson', maxLength: 60 },
        { type: 'image', id: 'song.photo', label: 'Picture', help: 'A record seen from straight above, about two thirds of the way across, on black.', default: { src: '/photos/record-1500.webp', alt: '', width: 1500, height: 996 }, aspectRatio: 1.506 },
      ],
    },
    {
      id: 'studio',
      label: 'The studio',
      fields: [
        { type: 'text', id: 'studio.title', label: 'Heading', help: EMPHASIS, default: 'One lesson at a time. *Nobody watching.*', maxLength: 70, required: true },
        { type: 'longText', id: 'studio.text', label: 'Text', default: 'One floor, one calendar. The only other person in the room is your teacher, and they are looking at your feet.', maxLength: 200 },
        { type: 'text', id: 'studio.line', label: 'Before the service', default: 'Know your steps already? Have the room to yourselves.', maxLength: 80 },
        { type: 'text', id: 'studio.service', label: 'Service', help: SERVICE, default: 'Practice Hour', maxLength: 60 },
        { type: 'image', id: 'studio.photo', label: 'Picture', default: { src: '/photos/studio-1600.webp', alt: 'An empty studio with pink plaster walls, a long mirror and low sun across a worn maple floor', width: 1600, height: 900 }, aspectRatio: 1.778 },
      ],
    },
    {
      id: 'questions',
      label: 'Questions',
      fields: [
        { type: 'text', id: 'questions.title', label: 'Heading', help: EMPHASIS, default: 'Asked *at the top of the stairs*', maxLength: 60, required: true },
        {
          type: 'list',
          id: 'questions.items',
          label: 'Questions',
          itemLabel: 'Question',
          maxItems: 10,
          fields: [
            { type: 'text', id: 'q', label: 'Question', default: '', maxLength: 90, required: true },
            { type: 'longText', id: 'a', label: 'Answer', default: '', maxLength: 320, rows: 3, required: true },
          ],
          default: [
            { q: 'I have two left feet.', a: 'Good. The leader’s half of the box step uses the left one three times out of six. We’ll find work for the other.' },
            { q: 'Do I need a partner?', a: 'No. Come alone and your teacher dances the other half. Come as two and the price is the same.' },
            { q: 'What do we wear?', a: 'Shoes that stay on and slide a little, so leather or a hard sole before rubber. Clothes you can lift an arm in.' },
            { q: 'The wedding is in two weeks.', a: 'Then we’d spend it on how you start and how you finish. People forgive the middle.' },
            { q: 'Can we bring our own music?', a: 'Please do. A phone is fine, there’s a speaker. If you haven’t chosen a song yet, come and try three.' },
            { q: 'What if we have to move the lesson?', a: 'Call or email the studio and we’ll find another time.' },
          ],
        },
      ],
    },
    {
      id: 'book',
      label: 'Booking',
      description: 'The booking section and the title of the booking window.',
      fields: [
        { type: 'text', id: 'book.title', label: 'Heading', help: EMPHASIS, default: 'Left foot *first.*', maxLength: 40, required: true },
        { type: 'longText', id: 'book.intro', label: 'Text', default: 'Pick a lesson, pick a time that’s free, and tell us who is dancing.', maxLength: 200 },
        { type: 'image', id: 'book.photo', label: 'Picture', default: { src: '/photos/shoes-1600.webp', alt: 'Two pairs of feet mid-step on a sunlit wooden floor: his left shoe forward, her sandal stepping back', width: 1600, height: 900 }, aspectRatio: 1.778 },
      ],
    },
    {
      id: 'visit',
      label: 'Visit',
      description: 'Finding you. The address and hours come from the Business and Hours pages.',
      fields: [
        { type: 'text', id: 'visit.title', label: 'Heading', help: EMPHASIS, default: 'Up *one flight*', maxLength: 60, required: true },
        { type: 'longText', id: 'visit.note', label: 'Finding us', default: 'We’re on the second floor, with stairs and no elevator. If that’s a problem, call us first and we’ll talk it through. The Damen stop on the Blue Line is a short walk.', maxLength: 320 },
      ],
    },
    {
      id: 'footer',
      label: 'Footer',
      fields: [{ type: 'text', id: 'footer.tagline', label: 'Line', default: 'See you on the one.', maxLength: 60 }],
    },
    {
      id: 'seo',
      label: 'Search engines',
      description: 'How the site appears in search results.',
      fields: [
        { type: 'text', id: 'seo.title', label: 'Page title', default: 'Left Foot First · Private Dance Lessons in Chicago', maxLength: 70, required: true },
        { type: 'longText', id: 'seo.description', label: 'Description', default: 'Private dance lessons in Chicago for one person or one couple: first lessons, first dances, swing and practice time. See the prices and book a time online.', maxLength: 170, required: true },
      ],
    },
  ],
});
