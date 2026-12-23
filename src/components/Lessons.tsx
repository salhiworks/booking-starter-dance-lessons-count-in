import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import { bookLink } from '../lib/bookLink';
import type { SiteValues } from '../lib/content';
import type { Resource } from '../lib/resource';
import { durationLabel, durationSpoken, groups, priceLabel, splitDescription } from '../lib/services';
import { Emphasis } from './Emphasis';
import { Notice } from './Notice';
import { Photo } from './Photo';
import { Sole } from './Sole';

interface LessonsProps {
  values: SiteValues;
  services: Resource<Service[]>;
  business: Business | null;
  onRetry: () => void;
  onBook: StartBooking;
}

/** Every service with its length, its price and its own Book link, on the red of the dress. */
export function Lessons({ values, services, business, onRetry, onBook }: LessonsProps) {
  const locale = business?.locale ?? 'en-US';
  return (
    <section id="lessons" className="lessons" aria-labelledby="lessons-title">
      {values['lessons.photo'] && <Photo image={values['lessons.photo']} sizes="(max-width: 899px) 100vw, 40vw" className="lessons__photo" />}
      <div className="lessons__head">
        <h2 id="lessons-title" className="big">
          <Emphasis text={values['lessons.title']} />
        </h2>
        {values['lessons.intro'] && <p>{values['lessons.intro']}</p>}
      </div>
      <div className="lessons__list">
        {services.status === 'loading' && <span className="skeleton skeleton--block" />}
        {services.status === 'error' && services.error.code !== 'NOT_CONFIGURED' && (
          <Notice tone="error" action={{ label: 'Try again', onClick: onRetry }}>
            <p>We couldn't load the lessons just now.</p>
          </Notice>
        )}
        {services.status === 'ready' &&
          groups(services.data).map((g) => (
            <div key={g.id} className="lessons__group">
              {g.label && <h3>{g.label}</h3>}
              <ul role="list">
                {g.services.map((s) => (
                  <li key={s.id} className="lesson">
                    <Sole side="L" />
                    <h4>{s.name}</h4>
                    <p className="lesson__what">{splitDescription(s.description).lead}</p>
                    <p className="lesson__terms">
                      <span>
                        <span aria-hidden="true">{durationLabel(s.durationMinutes)}</span>
                        <span className="sr-only">{durationSpoken(s.durationMinutes)}</span>
                      </span>
                      <span className="lesson__price">{priceLabel(s, locale)}</span>
                    </p>
                    <a href="#book" className="lesson__book" onClick={bookLink(onBook, s.id)}>
                      Book<span className="sr-only"> {s.name}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
      </div>
    </section>
  );
}
