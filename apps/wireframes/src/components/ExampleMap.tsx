import { useState } from 'react';
import { CITY, LAND, MAP_H, MAP_W } from './mapData';
import { Note, Section } from './wf';

/**
 * Four examples of neighbourhood organizations. Descriptions were checked against
 * public sources and carry no figures, since published counts differ (D12).
 * `at` is in map units; the two Toronto dots are nudged apart so both can be clicked.
 */
const EXAMPLES: { name: string; place: string; kind: string; what: string; at: [number, number] }[] = [
  {
    name: 'Fernwood NRG',
    place: 'Victoria, BC',
    kind: 'Housing and childcare',
    what: 'Neighbours run affordable homes, childcare and a community centre.',
    at: [CITY.victoria[0], CITY.victoria[1]],
  },
  {
    name: 'Evergreen Cooperatives',
    place: 'Cleveland, OH',
    kind: 'Jobs',
    what: 'Employee-owned businesses that create living-wage jobs and share the profits.',
    at: [CITY.cleveland[0] - 14, CITY.cleveland[1] + 12],
  },
  {
    name: 'Parkdale Neighbourhood Land Trust',
    place: 'Toronto, ON',
    kind: 'Affordable housing',
    what: 'A community land trust that keeps rental homes affordable for good.',
    at: [CITY.toronto[0] - 14, CITY.toronto[1] - 14],
  },
  {
    name: 'Hugh’s Room Live',
    place: 'Toronto, ON',
    kind: 'Arts and culture',
    what: 'Fans and neighbours invested so a nonprofit music venue could own its home.',
    at: [CITY.toronto[0] + 26, CITY.toronto[1] + 6],
  },
];

/** Click a dot or a name: both select the same example. */
export function ExampleMap() {
  const [on, setOn] = useState(0);
  return (
    <Section label="Home 02 · What neighbourhood organizations really do: map with clickable examples" tone="azure-solid">
      <div className="stack-lg">
        <div className="stack" style={{ maxWidth: 860 }}>
          <h2 className="t-subtitle">Neighbourhood Organizations Transforming the World</h2>
          <p className="t-subheadline on-azure">
            New neighbourhood investment tools are directing billions into neighbourhoods just like yours, to improve
            the lives of residents.
          </p>
        </div>
        <div className="map-layout">
          <div className="map">
            <svg viewBox={`0 0 ${MAP_W} ${MAP_H}`} fill="currentColor" aria-hidden="true">
              {LAND.map((d) => (
                <path key={d.slice(0, 20)} d={d} />
              ))}
            </svg>
            {EXAMPLES.map((e, i) => (
              <button
                key={e.name}
                type="button"
                className={`map-dot t-small-bold${i === on ? ' map-dot-on' : ''}`}
                style={{ left: `${(e.at[0] / MAP_W) * 100}%`, top: `${(e.at[1] / MAP_H) * 100}%` }}
                aria-label={`${e.name}, ${e.place}`}
                aria-pressed={i === on}
                onClick={() => setOn(i)}
              >
                {i + 1}
              </button>
            ))}
          </div>
          <div className="stack" style={{ gap: 'var(--space-2)' }}>
            {EXAMPLES.map((e, i) => (
              <div key={e.name} className={`example${i === on ? ' example-on' : ''}`}>
                <button type="button" className="example-head" aria-expanded={i === on} onClick={() => setOn(i)}>
                  <span className="example-num t-small-bold">{i + 1}</span>
                  <span>
                    <span className="t-p1-bold" style={{ display: 'block' }}>
                      {e.name}
                    </span>
                    <span className="t-small">
                      {e.kind} · {e.place}
                    </span>
                  </span>
                </button>
                {i === on && <p className="t-p1">{e.what}</p>}
              </div>
            ))}
          </div>
        </div>
        <Note>
          Replaces the quotes, which moved to About. D12 · “Billions” needs a source. More examples can be added as dots.
        </Note>
      </div>
    </Section>
  );
}
