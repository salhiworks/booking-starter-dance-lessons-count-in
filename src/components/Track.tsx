import { closedChanges } from '../lib/footwork';
import { SolePath } from './Sole';

/** The first screen's floor on a 100 × 62.5 stage: the walk starts small at the back and ends in front of you. */
const PRINTS = closedChanges(7);
const START = -1;
const GROW = 0.155;
const STRIDE = 4.9;
/** The floor is seen at an angle, so everything on it is this much flatter than from above. */
const TILT = 0.64;

const place = (along: number, across: number) => {
  const unit = STRIDE * Math.exp(GROW * along);
  const x = START + (STRIDE * (Math.exp(GROW * along) - 1)) / GROW;
  return { unit, x, y: 50.2 + 0.094 * x + across * unit * TILT };
};
const at = (along: number, across: number) => {
  const p = place(along, across);
  return `${p.x.toFixed(2)} ${p.y.toFixed(2)}`;
};
/** The dashed line their middle draws: it swings right with a left change and left with a right change. */
const SWAY = Array.from({ length: 40 }, (_, i) => {
  const a = i * 0.24;
  const b = a + 0.13;
  const c = (v: number) => -0.2 * Math.cos((v * Math.PI) / 1.4);
  return { d: `M${at(a, c(a))}L${at(b, c(b))}`, w: place(a, 0).unit * 0.022 };
});

/** Waltz closed changes, left and right, walking across the first screen (decorative: the dancers above say it). */
export function Track() {
  return (
    <svg className="track" viewBox="0 0 100 62.5" preserveAspectRatio="xMaxYMax meet" aria-hidden="true" focusable="false">
      {SWAY.map((s) => (
        <path key={s.d} className="track__line" d={s.d} strokeWidth={s.w.toFixed(3)} />
      ))}
      {PRINTS.map((p, i) => {
        const spot = place(p.along, p.across);
        // The number stands behind the heel.
        const n = place(p.along - 0.4, p.across);
        return (
          <g key={i} className={p.foot === 'L' ? 'is-left' : 'is-right'}>
            <g transform={`translate(${spot.x.toFixed(2)} ${spot.y.toFixed(2)}) scale(1 ${TILT}) rotate(97)`}>
              <SolePath side={p.foot} size={spot.unit * 0.56} />
            </g>
            <text x={n.x.toFixed(2)} y={(n.y + spot.unit * 0.075).toFixed(2)} fontSize={(spot.unit * 0.24).toFixed(2)} textAnchor="middle">
              {p.count}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
