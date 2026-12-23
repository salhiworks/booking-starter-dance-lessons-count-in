# Make this starter yours: the Claude Code prompt

Fill in the lines at the top, then paste the whole prompt into a Claude Code session opened in this folder. It changes identity and words only, so it finishes in one short session.

```text
Customize this dance lessons website starter for my business.

Business name: <YOUR BUSINESS NAME>
City and area: <CITY, AREA, COUNTRY>
Time zone (IANA): <e.g. America/Chicago>
Spelling and currency: <e.g. en-US, USD>
What I teach, in a few words: <e.g. ballroom and swing, for adults who have never danced>
Is a lesson one price for one person or a couple?: <e.g. yes; or $80 for one and $100 for two (then make two services)>
Does the teacher dance with somebody who comes alone?: <e.g. yes, either part>
How I would spread the lessons before a wedding: <e.g. two lessons in the spring, one the week before>
How people get up to the studio, and whether there is an elevator: <e.g. ground floor, step-free from the parking lot>

Follow CLAUDE.md (already loaded in this session, no need to open it again).
Open and change only these files; don't explore the rest of the project:
1. src/site.config.ts: name, timezone, and fictional previewContact details in my city.
2. index.html and admin/index.html: the business name, city and description in <title>,
   the meta description and the og tags.
3. src/content/site.ts: rewrite every DEFAULT text for my business, in my spelling:
   - Brand: name
   - First screen: headline, introduction, main button, beginner’s line, beginner’s service
   - Learn a step: heading, text, after the sixth step, service
   - Lessons: heading, text
   - Weddings: heading, text, the plan, the day itself
   - Your song: heading, text, service
   - The studio: heading, text, before the service, service
   - Questions: heading, questions
   - Booking: heading, text
   - Visit: heading, finding us
   - Footer: line
   - Search engines: page title and description
   Keep field ids, types, limits and pictures.
   Keep the copy as SHORT as the sample: a sentence where the sample has one.
4. src/content/words.ts: only the words that name a booking or a place, if mine differ.
5. Only if the brand colour clearly doesn't fit my business: the default of brand.accent in
   src/content/site.ts and both colours in src/admin-theme.css (text on each at 4.5:1 or more).

Keep the honesty rules:
- Every booking is for one person or one couple, at one price: a private lesson, or the floor for an hour. The website never offers places in a class, a choice of teacher or a package, and it says that the six-week plan is a plan and not a package.
- The steps and the tempos are real and have sources in DESIGN.md. They are general reference values: check them against how you teach.
- Nothing is claimed about awards, reviews, years, certificates or how good anybody will become.
- “Come alone and your teacher is your partner” and “one price, one or two of you” are promises of this fictional studio. Keep them only if they are true for yours.
- The stairs, the missing elevator and the walk from the Blue Line are examples. Write what is true about reaching your own door.
- No prices, lengths or opening hours written into the copy: those are set in the dashboard.

Do not change the layout, the booking flow, src/lib/, src/demo/, supabase/,
booking-engine.lock.json or package.json. Do not invent services, prices, hours, qualifications,
awards or reviews I haven't told you about. When done, run npm run build and fix any error, then
show me the result with npm run dev.
```

## After the prompt

- **Currency and locale:** dashboard → Business. A new database starts at USD / en-US.
- **Services:** dashboard → Services. The page and the booking window list the services in three groups, read from their names: “first dance” or “wedding” go under “For a wedding”, “practice”, “floor only” or “rent” under “Just the floor”, and names with “lesson”, “swing”, “waltz” and similar words under “For anybody”. Anything else is listed last. The text shown after booking also follows the name.
  - End a description with `Good for: …` to show who a service suits on its own line. Describe a situation, never a promised result.
  - A price of 0 is shown as *Free*; "Starting price" shows "from …"; an empty price shows "Ask us".
- **Headings:** wrap a word or two in *asterisks* to emphasise them.
- **Brand colour:** Website → Brand. The page works out readable tones of it by itself.
- **Pictures:** Website → each section. Replace the AI-made sample pictures with your own photographs before you open (see `PHOTOS.md`). The footer's note disappears once none of them is left.
- Replace the five first-screen photographs together: one couple, one light, the camera at the same height, each cut out on a transparent background.
- Dance the box step on the page yourself, as leader and as follower. If you name the steps differently, change the words in `src/lib/footwork.ts`.
- Check the tempo ranges in `src/lib/footwork.ts` and take out the dances you do not teach.
- In the Website tab, make sure each week of the wedding plan names a service that exists. A week with no service is a week at home, and its footprint turns black.
- If one person and a couple do not pay the same, change the lessons heading, its text and the partner question.
- **Online booking:** dashboard → Email & online booking, once email sending works (see `BOOKING_ENGINE.md`). Bookings are confirmed at once; switch to requests in Booking policies if you prefer to check each one.
