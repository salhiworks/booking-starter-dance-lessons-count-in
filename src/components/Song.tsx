import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import type { Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import { bookLink } from '../lib/bookLink';
import type { SiteValues } from '../lib/content';
import { DANCES, tempoOf } from '../lib/footwork';
import type { Dance } from '../lib/footwork';
import type { Resource } from '../lib/resource';
import { serviceFor } from '../lib/services';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';

interface SongProps {
  values: SiteValues;
  services: Resource<Service[]>;
  onBook: StartBooking;
}

const FROM = 60;
const TO = 200;
const at = (bpm: number) => ((Math.min(TO, Math.max(FROM, bpm)) - FROM) / (TO - FROM)) * 100;
const suits = (bpm: number, time: 3 | 4) => DANCES.filter((d) => d.time === time && bpm >= d.from && bpm <= d.to);
const list = (dances: readonly Dance[]) => {
  const names = dances.map((d, i) => (i ? d.name[0].toLowerCase() + d.name.slice(1) : d.name));
  return names.length < 2 ? (names[0] ?? '') : `${names.slice(0, -1).join(', ')} or ${names[names.length - 1]}`;
};

/** What to say about a tempo, always from the table: a dance, half or double speed, or the nearest one. */
function verdict(bpm: number, time: 3 | 4): string {
  const now = suits(bpm, time);
  if (now.length) return `${list(now)}.`;
  if (suits(bpm * 2, time).length && bpm < 80) return `Slow for the feet. Tap twice as fast and it’s ${list(suits(bpm * 2, time)).replace(/^./, (c) => c.toLowerCase())}.`;
  if (suits(Math.round(bpm / 2), time).length && bpm > 160) return `Fast for the feet. Tap half as fast and it’s ${list(suits(Math.round(bpm / 2), time)).replace(/^./, (c) => c.toLowerCase())}.`;
  const far = (d: Dance) => Math.min(Math.abs(d.from - bpm), Math.abs(d.to - bpm));
  const near = DANCES.filter((d) => d.time === time).sort((a, b) => far(a) - far(b))[0];
  return `In between. The nearest is ${near.name[0].toLowerCase()}${near.name.slice(1)}, a little ${bpm < near.from ? 'slower' : 'faster'} than usual.`;
}

/** Tap the record in time: the page finds the tempo and lights up the dances that suit it. */
export function Song({ values, services, onBook }: SongProps) {
  const service = services.status === 'ready' ? serviceFor(services.data, values['song.service']) : null;
  const [time, setTime] = useState<3 | 4>(3);
  const taps = useRef<number[]>([]);
  const [count, setCount] = useState(0);
  const [bpm, setBpm] = useState<number | null>(null);
  // Read out only when the tapping stops, not on every tap.
  const [spoken, setSpoken] = useState('');

  const tap = (now: number) => {
    const last = taps.current[taps.current.length - 1];
    if (last !== undefined && now - last > 2600) taps.current = [];
    taps.current = [...taps.current.slice(-15), now];
    setCount((n) => (taps.current.length === 1 ? 1 : n + 1));
    const tempo = tempoOf(taps.current);
    if (tempo !== null || taps.current.length === 1) setBpm(tempo);
  };
  const again = () => {
    taps.current = [];
    setCount(0);
    setBpm(null);
  };
  const real = bpm !== null && bpm >= 40 && bpm <= 240;
  const answer = real ? verdict(bpm, time) : null;
  useEffect(() => {
    const timer = setTimeout(() => setSpoken(real ? `About ${bpm} beats a minute. ${answer}` : ''), 1200);
    return () => clearTimeout(timer);
  }, [real, bpm, answer]);

  const photo = values['song.photo'];
  const note = real ? `Our song is about ${bpm} beats a minute and goes in ${time === 3 ? 'threes' : 'fours'}.` : undefined;
  return (
    <section id="song" className="song" aria-labelledby="song-title">
      <div className="song__deck">
        <div className="song__disc">
        {photo && <Photo image={photo} sizes="100vw" small={{ key: '/photos/record-disc-700.webp', media: '(max-width: 799px)', sizes: '100vw' }} className="song__photo" />}
        <button type="button" className="song__tap" onClick={(e) => tap(e.timeStamp)}>
          <span key={count} className={`song__ring${count ? ' is-hit' : ''}`} aria-hidden="true" />
          <span className="song__label">
            Tap<span className="sr-only"> the record on every beat</span>
          </span>
        </button>
        </div>
      </div>
      <div className="song__words">
        <h2 id="song-title" className="big">
          <Emphasis text={values['song.title']} />
        </h2>
        {values['song.intro'] && <p>{values['song.intro']}</p>}
        <fieldset className="either either--dark">
          <legend className="sr-only">How does your song count?</legend>
          {([3, 4] as const).map((t) => (
            <label key={t}>
              <input type="radio" name="time" checked={time === t} onChange={() => setTime(t)} />
              <span>{t === 3 ? 'It goes 1 2 3' : 'It goes 1 2 3 4'}</span>
            </label>
          ))}
        </fieldset>
      </div>
      <div className="song__answer">
        <p className="song__bpm">
          <span className="song__number">{real ? bpm : count && !real ? '…' : '?'}</span>
          <span className="song__unit">{real ? 'beats a minute' : count ? (count < 4 ? 'keep tapping' : 'try that again, on the beat') : 'beats a minute'}</span>
        </p>
        <p className="song__verdict">{answer ?? 'Tap along and the dances that suit it light up.'}</p>
        <p className="sr-only" role="status">
          {spoken}
        </p>
        <div className="song__act">
          {service && (
            <a className="go" href="#book" onClick={bookLink(onBook, service.id, note)}>
              Book a {service.name}
            </a>
          )}
          {count > 0 && (
            <button type="button" className="plain" onClick={again}>
              Start again
            </button>
          )}
        </div>
      </div>
      <div className={`tempo${real ? ' has-tempo' : ''}`} style={{ '--at': real ? at(bpm) : 0 } as CSSProperties}>
        <ul role="list" aria-label={`Dances that go in ${time === 3 ? 'threes' : 'fours'}, by beats a minute`}>
          {DANCES.filter((d) => d.time === time).map((d) => (
            <li key={d.name} className={real && bpm >= d.from && bpm <= d.to ? 'is-on' : undefined} style={{ '--from': at(d.from), '--to': at(d.to) } as CSSProperties}>
              <span className="tempo__name">{d.name}</span>
              <span className="tempo__lane">
                <span className="tempo__bar">
                  <span>
                    {d.from}
                    <span className="sr-only"> to </span>
                  </span>
                  <span>{d.to}</span>
                </span>
              </span>
            </li>
          ))}
        </ul>
        <span className="tempo__needle" aria-hidden="true" />
      </div>
    </section>
  );
}
