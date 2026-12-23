import type { CSSProperties } from 'react';
import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import { bookLink } from '../lib/bookLink';
import type { SiteValues } from '../lib/content';
import type { Resource } from '../lib/resource';
import { priceLabel, serviceFor } from '../lib/services';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';
import { Sole } from './Sole';

interface WeddingProps {
  values: SiteValues;
  services: Resource<Service[]>;
  business: Business | null;
  onBook: StartBooking;
}

/** Six weeks as six footprints: red ones are lessons, black ones are your own kitchen. Advice, never a package. */
export function Wedding({ values, services, business, onBook }: WeddingProps) {
  const locale = business?.locale ?? 'en-US';
  const list = services.status === 'ready' ? services.data : [];
  return (
    <section id="wedding" className="weeks" aria-labelledby="wedding-title">
      <div className="weeks__head">
        <h2 id="wedding-title" className="big">
          <Emphasis text={values['wedding.title']} />
        </h2>
        {values['wedding.intro'] && <p>{values['wedding.intro']}</p>}
        <p className="weeks__key">
          <span>
            <Sole side="L" /> with us
          </span>
          <span>
            <Sole side="R" /> at home
          </span>
        </p>
      </div>
      {values['wedding.photo'] && <Photo image={values['wedding.photo']} sizes="(max-width: 899px) 100vw, 50vw" className="weeks__photo" />}
      <ol className="weeks__walk" role="list" style={{ '--weeks': values['wedding.weeks'].length } as CSSProperties}>
        {values['wedding.weeks'].map((week, i) => {
          const service = serviceFor(list, String(week.service ?? ''));
          const withUs = Boolean(week.service);
          return (
            <li key={i} className={`week week--${i % 2 ? 'right' : 'left'}${withUs ? ' is-lesson' : ''}`} style={{ '--n': i + 1 } as CSSProperties}>
              <Sole side={i % 2 ? 'R' : 'L'} />
              <div className="week__words">
                <p className="week__when">{week.when}</p>
                <h3>{week.title}</h3>
                {week.text && <p>{week.text}</p>}
                {service && (
                  <a href="#book" onClick={bookLink(onBook, service.id)}>
                    Book {service.name}, {priceLabel(service, locale)}
                  </a>
                )}
              </div>
            </li>
          );
        })}
        {values['wedding.day'] && (
          <li className="week week--day">
            <Sole side="L" />
            <Sole side="R" />
            <p>{values['wedding.day']}</p>
          </li>
        )}
      </ol>
    </section>
  );
}
