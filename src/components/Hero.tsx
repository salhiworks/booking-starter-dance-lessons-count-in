import type { CSSProperties } from 'react';
import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import type { SiteValues } from '../lib/content';
import { bookLink } from '../lib/bookLink';
import type { Resource } from '../lib/resource';
import { durationLabel, durationSpoken, priceLabel, serviceFor } from '../lib/services';
import { Photo } from './Photo';
import { Track } from './Track';

interface HeroProps {
  values: SiteValues;
  services: Resource<Service[]>;
  business: Business | null;
  onBook: StartBooking;
}

/** Roughly how wide a word sets in the display italic, in ems: enough to size a line before the font has loaded. */
const widthOf = (word: string) =>
  [...word].reduce((w, c) => w + (/[.,;:!'’]/.test(c) ? 0.24 : c === '…' ? 0.72 : /[A-Z]/.test(c) ? 0.72 : /[mw]/.test(c) ? 0.76 : /[ijlt]/.test(c) ? 0.31 : 0.49), 0);
/** Each word of the count is this much of the one before. */
const HUSH = [1, 0.5, 0.32, 0.21, 0.15];

/** The headline: a count that gets quieter as the dancers get bigger. Longer lines than five words are set in one size. */
function Count({ text }: { text: string }) {
  const words = text.trim().split(/\s+/);
  const bare = words.map((w) => w.replace(/\*/g, ''));
  const starred = words.map((_, i) => (words.slice(0, i + 1).join(' ').match(/\*/g)?.length ?? 0) % 2 === 1 || words[i].endsWith('*'));
  if (words.length > HUSH.length || words.length < 2)
    return (
      <h1 id="hero-title" className="count count--plain">
        {bare.map((w, i) => (
          <span key={i} className={starred[i] ? 'em' : undefined}>
            {w}{' '}
          </span>
        ))}
      </h1>
    );
  const gap = 0.16;
  const line = bare.reduce((sum, w, i) => sum + (widthOf(w) + gap) * HUSH[i], 0);
  const rest = bare.slice(1).reduce((sum, w, i) => sum + (widthOf(w) + gap) * HUSH[i + 1], 0);
  return (
    <h1 id="hero-title" className="count" style={{ '--line': line, '--first': widthOf(bare[0]) + 0.02, '--rest': rest / HUSH[1] } as CSSProperties}>
      {bare.map((w, i) => (
        <span key={i} className={starred[i] ? 'em' : undefined} style={{ '--hush': HUSH[i], '--soft': i ? HUSH[i] / HUSH[1] : 1, '--i': i } as CSSProperties}>
          {w}{' '}
        </span>
      ))}
    </h1>
  );
}

/**
 * First screen: five photographs of one couple crossing the floor, from standing still to a full turn. They get
 * bigger as they come; the count gets quieter. Their footprints are real waltz steps and walk on into the next section.
 */
export function Hero({ values, services, business, onBook }: HeroProps) {
  const locale = business?.locale ?? 'en-US';
  const first = services.status === 'ready' ? serviceFor(services.data, values['hero.service']) : null;
  const frames = [
    { image: values['hero.frame1'], sizes: '(max-width: 599px) 15vw, 7vw' },
    { image: values['hero.frame2'], sizes: '(max-width: 599px) 36vw, 15vw' },
    { image: values['hero.frame3'], sizes: '18vw' },
    { image: values['hero.frame4'], sizes: '18vw' },
    { image: values['hero.frame5'], sizes: '(max-width: 599px) 84vw, 44vw' },
  ];
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="hero__words">
        <Count text={values['hero.title']} />
        {values['hero.intro'] && <p className="hero__intro">{values['hero.intro']}</p>}
        <a className="go go--big" href="#book" onClick={bookLink(onBook)}>
          {values['hero.cta']}
        </a>
        <p className="hero__first">
          {first && (
            <>
              {values['hero.first']}{' '}
              <a href="#book" onClick={bookLink(onBook, first.id)}>
                Book a {first.name}
              </a>
              <span className="hero__facts">
                <span aria-hidden="true">{durationLabel(first.durationMinutes)}</span>
                <span className="sr-only">{durationSpoken(first.durationMinutes)}</span>, {priceLabel(first, locale)}
              </span>
            </>
          )}
        </p>
      </div>
      <div className="hero__stage">
        <Track />
        {frames.map(({ image, sizes }, i) => image && <Photo key={i} image={image} sizes={sizes} priority={i === 4} className={`dancers dancers--${i + 1}`} />)}
      </div>
    </section>
  );
}
