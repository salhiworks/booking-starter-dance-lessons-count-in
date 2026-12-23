import { useCallback, useEffect, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import { bookLink } from '../lib/bookLink';
import type { SiteValues } from '../lib/content';
import { BOX, SLOW_WALTZ, countOf, tempoOf } from '../lib/footwork';
import type { Role, Side } from '../lib/footwork';
import type { Resource } from '../lib/resource';
import { durationLabel, durationSpoken, priceLabel, serviceFor } from '../lib/services';
import { tick, wakeAudio } from '../lib/tick';
import { Emphasis } from './Emphasis';
import { Sole, SolePath } from './Sole';

/** One side of the box on the drawing. */
const SIDE = 400;
const px = (x: number) => x * SIDE;
const py = (y: number) => (1 - y) * SIDE;

/** The way each foot goes, in the leader's order (the follower dances the same six, starting from the fourth). */
const WAYS = [
  'M-68 290V112',
  'M56 290V176C56 138 78 122 116 122H404C432 122 444 118 444 108',
  'M-56 -108C-56 -172 344 -172 344 -112',
  'M468 110V288',
  'M344 110V224C344 262 322 278 284 278H-4C-32 278 -44 282 -44 292',
  'M456 508C456 572 56 572 56 512',
];
/** Where each number stands, beside its print. */
const NUMBERS = [
  [-140, 22],
  [540, 22],
  [262, 22],
  [540, 422],
  [-140, 422],
  [138, 422],
] as const;
const BEAT = 60000 / SLOW_WALTZ;

interface BoxStepProps {
  values: SiteValues;
  services: Resource<Service[]>;
  business: Business | null;
  onBook: StartBooking;
}

/** The signature: the waltz box, drawn on the floor, danced with two buttons. */
export function BoxStep({ values, services, business, onBook }: BoxStepProps) {
  const locale = business?.locale ?? 'en-US';
  const service = services.status === 'ready' ? serviceFor(services.data, values['step.service']) : null;
  const [role, setRole] = useState<Role>('leader');
  // Steps taken since the start; the box closes on itself, so it simply goes on.
  const [taken, setTaken] = useState(0);
  const [wrong, setWrong] = useState<Side | null>(null);
  const [showing, setShowing] = useState(false);
  const [counting, setCounting] = useState(false);
  const [beat, setBeat] = useState(0);
  const taps = useRef<number[]>([]);
  const [tempo, setTempo] = useState<number | null>(null);

  const { steps } = BOX[role];
  const next = steps[taken % 6];
  const last = taken ? steps[(taken - 1) % 6] : null;
  const closed = taken > 0 && taken % 6 === 0;

  const reset = (nextRole: Role = role) => {
    setRole(nextRole);
    setTaken(0);
    setWrong(null);
    setShowing(false);
    setTempo(null);
    taps.current = [];
  };

  const press = useCallback(
    (foot: Side, at: number) => {
      setShowing(false);
      if (foot !== steps[taken % 6].foot) {
        setWrong(foot);
        return;
      }
      setWrong(null);
      const long = taps.current.length > 0 && at - taps.current[taps.current.length - 1] > 3000;
      if (long || taken % 6 === 0) taps.current = [];
      taps.current.push(at);
      if (taken % 6 === 5) setTempo(taps.current.length === 6 ? tempoOf(taps.current) : null);
      setTaken((n) => n + 1);
    },
    [steps, taken],
  );

  // “Show me”: the box walks itself once, at the speed of a slow waltz.
  useEffect(() => {
    if (!showing) return;
    const timer = setTimeout(() => {
      setTaken((n) => n + 1);
      if (taken % 6 === 5) setShowing(false);
    }, taken === 0 ? BEAT * 0.6 : BEAT);
    return () => clearTimeout(timer);
  }, [showing, taken]);

  // “Count for me”: a tick on every beat, the first of three a little stronger. Stops by itself when the tab is hidden.
  useEffect(() => {
    if (!counting) return;
    let n = 0;
    const go = () => {
      tick(n % 3 === 0);
      setBeat((n % 3) + 1);
      n += 1;
    };
    go();
    const timer = setInterval(go, BEAT);
    const hide = () => document.hidden && setCounting(false);
    document.addEventListener('visibilitychange', hide);
    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', hide);
    };
  }, [counting]);

  const show = () => {
    reset();
    setShowing(true);
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const foot = event.key === 'ArrowLeft' ? 'L' : event.key === 'ArrowRight' ? 'R' : null;
    if (!foot || event.repeat || !(event.target as HTMLElement).closest('.pads')) return;
    event.preventDefault();
    press(foot, event.timeStamp);
  };

  // Which of the six places each foot is standing on, in the leader's order.
  const order = (i: number) => (role === 'leader' ? i : (i + 3) % 6);
  const standing = new Set<number>();
  if (taken > 0) for (const side of ['L', 'R'] as const) for (let k = taken - 1; k > taken - 7; k--) if (steps[((k % 6) + 6) % 6].foot === side) { standing.add(order(((k % 6) + 6) % 6)); break; }

  const say = wrong
    ? wrong === 'R'
      ? 'Your other left.'
      : 'The other one. The right one.'
    : last
      ? `${last.say}.`
      : `Start with your ${next.foot === 'L' ? 'left' : 'right'}.`;
  const then = wrong
    ? `${next.say}.`
    : closed && !showing
      ? values['step.done']
      : last
        ? `Then ${next.say[0].toLowerCase()}${next.say.slice(1)}.`
        : role === 'leader'
          ? 'Leaders go forward first.'
          : 'Followers go back first.';
  const speed =
    tempo === null || !closed
      ? null
      : tempo > 170
        ? `You did that at ${tempo} beats a minute. That is a race, not a waltz.`
        : tempo < 60
          ? `You did that at ${tempo} beats a minute. There’s no hurry, but the band will finish first.`
          : `You did that at about ${tempo} beats a minute. A slow waltz sits near ${SLOW_WALTZ}.`;

  return (
    <section id="step" className="box" aria-labelledby="step-title">
      <h2 id="step-title" className="big">
        <Emphasis text={values['step.title']} />
      </h2>
      <div className="box__words">
        {values['step.intro'] && <p className="box__intro">{values['step.intro']}</p>}
        <fieldset className="either">
          <legend className="sr-only">Which part do you dance?</legend>
          {(['leader', 'follower'] as const).map((r) => (
            <label key={r}>
              <input type="radio" name="role" checked={role === r} onChange={() => reset(r)} />
              <span>{r === 'leader' ? 'I lead' : 'I follow'}</span>
            </label>
          ))}
        </fieldset>
      </div>

      <figure className={`box__floor${taken || showing ? ' is-dancing' : ''}`}>
        <svg viewBox="-190 -178 780 764" role="img" aria-label={`The waltz box step for the ${role}: ${steps.map((s, i) => `${i + 1}, ${s.say.toLowerCase()}`).join('; ')}.`}>
          {WAYS.map((d, i) => (
            <path key={d} className={`way way--${i % 2 ? 'right' : 'left'}${order(taken % 6) === i ? ' is-next' : ''}`} d={d} markerEnd={`url(#tip-${i % 2 ? 'right' : 'left'})`} />
          ))}
          <defs>
            {(['left', 'right'] as const).map((s) => (
              <marker key={s} id={`tip-${s}`} className={`tip tip--${s}`} viewBox="0 0 12 12" refX="3" refY="6" markerWidth="5.4" markerHeight="5.4" orient="auto">
                <path d="M1 1 11 6 1 11Z" />
              </marker>
            ))}
          </defs>
          {BOX.leader.steps.map((s, i) => {
            const state = standing.has(i) ? 'is-here' : order(taken % 6) === i ? 'is-next' : 'is-away';
            const number = role === 'leader' ? i + 1 : ((i + 3) % 6) + 1;
            return (
              <g key={i} className={`print print--${s.foot === 'L' ? 'left' : 'right'} ${state}`}>
                <g transform={`translate(${px(s.x)} ${py(s.y)}) rotate(${s.foot === 'L' ? -4 : 4})`}>
                  <SolePath side={s.foot} size={196} />
                </g>
                <text x={NUMBERS[i][0]} y={NUMBERS[i][1]} textAnchor="middle">
                  {number}
                </text>
              </g>
            );
          })}
          <text className={`box__count${counting && beat === 1 ? ' is-one' : ''}`} key={counting ? `b${beat}` : `s${taken}`} x="200" y={taken || counting ? 246 : 222} textAnchor="middle">
            {counting ? beat : taken ? countOf((taken - 1) % 6) : 'and…'}
          </text>
        </svg>
      </figure>

      <div className="box__feet">
        <p className="box__say" aria-live="polite">
          <strong>{say}</strong> <span>{then}</span>
        </p>
        {/* Arrow keys work while either foot has the focus. */}
        {/* oxlint-disable-next-line jsx-a11y/no-static-element-interactions */}
        <div className="pads" onKeyDown={onKeyDown}>
          {(['L', 'R'] as const).map((foot) => (
            <button key={foot} type="button" className={`pad pad--${foot === 'L' ? 'left' : 'right'}${!showing && next.foot === foot ? ' is-next' : ''}`} onClick={(e) => press(foot, e.timeStamp)}>
              <Sole side={foot} />
              <span className="pad__name">{foot === 'L' ? 'Left' : 'Right'}</span>
              <span className="sr-only"> foot</span>
            </button>
          ))}
        </div>
        <div className="box__tools">
          <button type="button" className="plain" onClick={show} disabled={showing}>
            Show me
          </button>
          <button
            type="button"
            className="plain"
            aria-pressed={counting}
            onClick={() => {
              if (!counting) wakeAudio();
              setCounting((on) => !on);
            }}
          >
            {counting ? 'Stop counting' : 'Count for me, out loud'}
          </button>
        </div>
        {speed && <p className="box__speed">{speed}</p>}
        {service && (
          <p className="box__book">
            With a real floor and a real teacher:{' '}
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
