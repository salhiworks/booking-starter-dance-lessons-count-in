import { SOLE } from '../lib/footwork';
import type { Side } from '../lib/footwork';

/** One footprint inside an <svg>, centred on 0,0, `size` long, toes up. */
export function SolePath({ side, size, className }: { side: Side; size: number; className?: string }) {
  const k = size / 260;
  return (
    <g className={className} transform={`scale(${side === 'L' ? k : -k} ${k}) translate(-50 -128)`}>
      <path d={SOLE.front} />
      <path d={SOLE.heel} />
    </g>
  );
}

/** One footprint as a small mark of its own (decorative). */
export function Sole({ side, className = '' }: { side: Side; className?: string }) {
  return (
    <svg className={`sole sole--${side === 'L' ? 'left' : 'right'} ${className}`} viewBox="0 0 100 256" aria-hidden="true" focusable="false">
      <g transform={side === 'L' ? undefined : 'matrix(-1 0 0 1 100 0)'}>
        <path d={SOLE.front} />
        <path d={SOLE.heel} />
      </g>
    </svg>
  );
}
