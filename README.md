# Dance Lessons Booking Website: "Count In" Starter

A finished booking website for a teacher or a small studio that gives private dance lessons, ready to make your own with Claude Code and publish on Hostinger.
It ships as **Left Foot First**, a fictional dance studio on Milwaukee Avenue in Chicago (America/Chicago, USD, en-US).

A booking website for private dance lessons that teaches the first step before anybody books. A couple crosses the first screen on a count of three, the visitor dances a real waltz box with two giant soles, taps a record to find out which dances fit their song, and books one private lesson for one person or one couple.

- **First screen**: five photographs of one couple, from standing still to a full turn, over the numbered footprints of a real waltz. The headline shrinks word by word while the dancers grow.
- **The box step**: press the left and right sole in order. The page shows the next foot, catches the wrong one, and says how fast you danced. As leader or follower, by mouse, finger or keyboard.
- **Your song**: tap the record on the beat and the dances that suit that tempo light up.
- **Six weeks to a first dance**: a plan drawn as footprints, red for a lesson and black for practice at home, each lesson with its price and its own Book link.
- **The booking window**: one more footprint is filled at each step, and both feet stand together when the lesson is booked.
- **Online booking**: One booking is one private lesson for one person or one couple, on one floor. A day and time, contact details, an optional note and an emailed 6-digit code; the time is confirmed as soon as the code is entered.
- **The owner dashboard** at `/admin/`: lessons, services and prices, hours and closures, email health, and the website's own text, pictures and brand colour.

**The look.** Studio pink, a cream floor, one strong red and near-black. Playfair in italic only, very large, with Kumbh Sans for reading. Photographs of one couple seen from behind, a sunlit empty studio, a record from above.

Booking runs on [`@profitstudio/booking-engine`](https://www.npmjs.com/package/@profitstudio/booking-engine) **2.0.1** (pinned) with your own Supabase project and Resend for email.

## 1. Try it (no accounts needed)

```bash
npm install
npm run dev:demo   # the full Live Demo: book, then see it at /admin/
npm run dev        # preview mode: the website with sample times, nothing saved
```

In the Live Demo everything stays in your browser. Nothing is sent anywhere.

## 2. Make it yours with Claude Code

Open this folder in a Claude Code session and paste the prompt in [`CUSTOMIZE.md`](CUSTOMIZE.md), filled in with your business. Claude edits a short list of files (name, city, words, colours); the booking system, the dashboard and the layout stay as they are.

Services, prices, lengths, hours and contact details are **not** code: you set them in the dashboard once the booking backend is connected.

**Nothing is invented.** Every booking is for one person or one couple, at one price: a private lesson, or the floor for an hour. The website never offers places in a class, a choice of teacher or a package, and it says that the six-week plan is a plan and not a package.

## 3. Connect real bookings

You need a free Supabase project and a Resend account for booking emails.

```bash
cp .env.example .env.local    # your Supabase Project URL + Publishable key (Windows Command Prompt: copy .env.example .env.local)
npx supabase@2 login          # once, in your own terminal
npx booking-engine connect --admin you@example.com
```

`connect` links the project, sets up the database and the booking-email function, and tells you exactly what is left for you to do (your dashboard login and the two email secrets). Full steps: the Profit Studio guide *Build a Premium Booking Website with Claude Code*, Step 3, or `node_modules/@profitstudio/booking-engine/docs/INTEGRATION.md` §11.

Never put a Supabase **Secret** key or your Resend API key in `.env.local`, in a prompt or in Hostinger. The Resend key lives only in Supabase's Edge Function secrets.

**Currency.** Prices show in the business's own currency and locale (USD, en-US here). A new database starts at USD / en-US: set yours in the dashboard → Business before you open bookings.

## 4. Publish on Hostinger

Push this project to a private GitHub repository, then in Hostinger create a **Web App** from it (Websites → Create site → Web App → Import Git Repository):

| Setting | Value |
|---|---|
| Framework | Vite |
| Build command | `npm run build` (never `build:demo`) |
| Output directory | `dist` |
| Node.js | 22 or newer |
| Environment variables | `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY` (public values only) |

`dist/` contains the website and `dist/admin/` the dashboard. Every push to `main` redeploys.

## The sample services

| Service | Length | Buffer after | Price |
|---|---|---|---|
| First Lesson | 45 min | 15 min | $60 |
| Private Lesson | 60 min | 15 min | $95 |
| Swing in an Hour | 60 min | 15 min | $95 |
| First Dance Lesson | 60 min | 15 min | $110 |
| First Dance Finishing Touches | 45 min | 15 min | $90 |
| Practice Hour | 60 min | 0 min | $35 |

Hours: Monday 15:00–21:00 · Tuesday 12:00–21:00 · Wednesday 12:00–21:00 · Thursday 12:00–21:00 · Friday 12:00–18:00 · Saturday 10:00–16:00. Times every 30 minutes, 12 hours' notice, up to 90 days ahead.

## What is in this folder

| | |
|---|---|
| `src/site.config.ts` | The business name, time zone and preview contact details |
| `src/content/site.ts` | Everything the owner can edit in the dashboard → Website, with its default text and pictures |
| `src/content/words.ts` | The booking window's words (what a booking is called, the steps, the button) and its shape |
| `src/styles/tokens.css` | The design's colours, type and spacing in one file; [`DESIGN.md`](DESIGN.md) explains the system |
| `src/components/` | The website's sections; `src/components/booking/` is the booking flow |
| `src/lib/preset.ts` | The sample services and hours used by preview mode and offered in a new dashboard |
| `admin/` + `src/admin-main.tsx` | The packaged dashboard, mounted at `/admin/` |
| `src/demo/` | The Live Demo's in-browser engine and sample data, used only by `dev:demo` / `build:demo` |
| `supabase/` | The engine's database migrations and email function (managed by `npx booking-engine`; do not edit) |
| `CLAUDE.md`, `BOOKING_ENGINE.md` | Rules Claude Code follows in this project |
| `PHOTOS.md`, `photos.provenance.json`, `provenance/` | Where every picture comes from and what you may do with it |

## Commands

```bash
npm run dev          # preview mode (sample data) until .env.local exists: http://localhost:5421
npm run dev:demo     # the Live Demo (in-browser data, dashboard included)
npm run build        # production build → dist/
npm run build:demo   # the public Live Demo build → dist/ (never deploy this as your site)
npx booking-engine doctor             # checks versions, engine files and keys
npx booking-engine doctor --dist dist # after a build: also scans the output for secrets
```

## Licence

The code is MIT-licensed: see [`LICENSE`](LICENSE) (Copyright (c) 2026 Youssef Es-salhi). The pictures and typefaces keep their own terms, listed in [`ASSETS.md`](ASSETS.md) and [`PHOTOS.md`](PHOTOS.md).
