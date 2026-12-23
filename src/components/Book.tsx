import { formatClockTime, formatDate } from '@profitstudio/booking-engine';
import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import type { SiteValues } from '../lib/content';
import { bookingReady, lastStep } from '../lib/booking';
import { bookLink } from '../lib/bookLink';
import type { Resource } from '../lib/resource';
import { ordered } from '../lib/services';
import { useNextTime } from '../lib/useNextTime';
import { BookingFallback } from './booking/BookingFallback';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';

interface BookProps {
  values: SiteValues;
  business: Resource<Business>;
  services: Resource<Service[]>;
  onRetry: () => void;
  onBook: StartBooking;
}

/**
 * The closing invitation. Every Book button lands here while online booking is off, so #book, #book-title and
 * <BookingFallback> stay.
 */
export function Book({ values, business, services, onRetry, onBook }: BookProps) {
  const ready = bookingReady(business, services);
  const data = business.status === 'ready' ? business.data : null;
  const last = data ? lastStep(data.policies.autoConfirm) : null;
  const first = services.status === 'ready' ? (ordered(services.data)[0] ?? null) : null;
  const next = useNextTime(data, first);
  return (
    <section id="book" className="book" aria-labelledby="book-title">
      <h2 id="book-title" className="book__title">
        <Emphasis text={values['book.title']} />
      </h2>
      <div className="book__act">
        {ready ? (
          <>
            <a className="go go--big" href="#book" onClick={bookLink(onBook)}>
              {values['hero.cta']}
            </a>
            <p>
              {values['book.intro']} {last?.text}
            </p>
            {next && data && first && (
              <p className="book__next">
                The floor is next free on{' '}
                <strong>
                  {formatDate(next.date, data.locale, { weekday: 'long', month: 'long', day: 'numeric' })}, <span className="keep">{formatClockTime(next.slot.time, data.locale)}</span>
                </strong>
                .{' '}
                <a href="#book" onClick={bookLink(onBook, first.id)}>
                  Book a {first.name}
                </a>
              </p>
            )}
          </>
        ) : (
          <BookingFallback business={business} services={services} onRetry={onRetry} />
        )}
      </div>
      {values['book.photo'] && <Photo image={values['book.photo']} sizes="100vw" small={{ key: '/photos/shoes-tall-700.webp', media: '(max-width: 699px)', sizes: '100vw' }} className="book__photo" />}
    </section>
  );
}
