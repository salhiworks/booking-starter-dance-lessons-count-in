import type { SiteValues } from '../lib/content';
import { Emphasis } from './Emphasis';
import { Sole } from './Sole';

/** Questions, one foot after the other. */
export function Questions({ values }: { values: SiteValues }) {
  const items = values['questions.items'];
  if (!items.length) return null;
  return (
    <section id="questions" className="asked" aria-labelledby="questions-title">
      <h2 id="questions-title" className="big">
        <Emphasis text={values['questions.title']} />
      </h2>
      <dl>
        {items.map((item, i) => (
          <div key={i} className="ask">
            <dt>
              <Sole side={i % 2 ? 'R' : 'L'} />
              {item.q}
            </dt>
            <dd>{item.a}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
