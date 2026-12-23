import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import { bookLink } from '../lib/bookLink';
import type { SiteValues } from '../lib/content';
import type { Resource } from '../lib/resource';
import { durationLabel, durationSpoken, priceLabel, serviceFor } from '../lib/services';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';

interface StudioProps {
  values: SiteValues;
  services: Resource<Service[]>;
  business: Business | null;
  onBook: StartBooking;
}

/** The room itself, edge to edge, and the one service that is only the room. */
export function Studio({ values, services, business, onBook }: StudioProps) {
  const locale = business?.locale ?? 'en-US';
  const service = services.status === 'ready' ? serviceFor(services.data, values['studio.service']) : null;
  return (
    <section id="studio" className="room" aria-labelledby="studio-title">
      {values['studio.photo'] && <Photo image={values['studio.photo']} sizes="100vw" small={{ key: '/photos/studio-tall-700.webp', media: '(max-width: 699px)', sizes: '100vw' }} className="room__photo" />}
      <div className="room__words">
        <h2 id="studio-title" className="big">
          <Emphasis text={values['studio.title']} />
        </h2>
        {values['studio.text'] && <p>{values['studio.text']}</p>}
        {service && (
          <p>
            {values['studio.line']}{' '}
            <a href="#book" onClick={bookLink(onBook, service.id)}>
              Book a {service.name}
            </a>
            ,{' '}
            <span className="keep">
              <span aria-hidden="true">{durationLabel(service.durationMinutes)}</span>
              <span className="sr-only">{durationSpoken(service.durationMinutes)}</span>, {priceLabel(service, locale)}.
            </span>
          </p>
        )}
      </div>
    </section>
  );
}
