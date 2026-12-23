import { Sole } from './Sole';

/** The booking window's brand pane: one footprint per step, lit as the booking goes on (site.css), and both feet together at the end. */
export function Walk() {
  return (
    <div className="walk" aria-hidden="true">
      {(['L', 'R', 'L', 'R'] as const).map((side, i) => (
        <span key={i} className={`walk__step walk__step--${i + 1}`}>
          <Sole side={side} />
          <b>{i + 1}</b>
        </span>
      ))}
      <span className="walk__step walk__step--5">
        <Sole side="L" />
        <Sole side="R" />
      </span>
    </div>
  );
}
