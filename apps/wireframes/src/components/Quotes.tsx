import { useState } from 'react';
import { Icon } from './icons';
import { Note, Section } from './wf';

/** From the quote carousel on today's About page, wording as published there (D12). */
const QUOTES = [
  {
    text: 'The health of a city is inextricably linked to health of its neighbourhoods... a vibrant and prosperous future for our cities can be created, but it needs to be created one neighbourhood at a time.',
    who: 'Shirley Franklin and David Edwards',
    org: 'San Francisco Federal Reserve',
  },
  {
    text: 'Every year you spend in a better [neighbourhood] makes you more likely to go to college, less likely to have teenage pregnancy, makes you earn more as an adult, makes you more likely to have a stable family situation...',
    who: 'Raj Chetty',
    org: 'Harvard University',
  },
  {
    text: '...Mobilizing resources and investments to create high-opportunity neighborhoods is a winning strategy to fix the U.S. health disadvantage.',
    who: 'US Surgeon General',
    org: '',
  },
  {
    text: '...over the past decade, innovators have been successful in breaking open... silos by creating tools that enable more people to apply their creativity to solving complex urban problems.',
    who: 'Boston Consulting Group',
    org: '',
  },
];
const PER_VIEW = 2;

/** Cards people flip through themselves. Nothing advances on a timer. */
export function Quotes({ start = 0 }: { start?: number }) {
  const [at, setAt] = useState(start);
  const step = (by: number) => setAt((at + by * PER_VIEW + QUOTES.length) % QUOTES.length);
  return (
    <Section label="About 03 · Quotes, moved here from Home" tone="azure-solid">
      <div className="stack-lg">
        <div className="row" style={{ justifyContent: 'space-between' }}>
          <h2 className="t-subtitle">Change Starts in the Neighbourhood</h2>
          <div className="quote-nav">
            <button type="button" className="round" aria-label="Previous quotes" onClick={() => step(-1)}>
              <Icon name="arrow_back" />
            </button>
            <button type="button" className="round" aria-label="Next quotes" onClick={() => step(1)}>
              <Icon name="arrow_forward" />
            </button>
          </div>
        </div>
        <div className="quotes" aria-live="polite">
          {QUOTES.slice(at, at + PER_VIEW).map((q) => (
            <figure key={q.who} className="card quote" style={{ margin: 0 }}>
              <blockquote className="t-subheadline" style={{ margin: 0 }}>
                “{q.text}”
              </blockquote>
              <figcaption className="stack" style={{ gap: 0 }}>
                <span className="t-p1-bold">{q.who}</span>
                {q.org && <span className="t-small">{q.org}</span>}
              </figcaption>
            </figure>
          ))}
        </div>
        <Note>
          D12 · Quotes are reused from today’s About page, shortened. Each one still needs checking against its
          original source before launch.
        </Note>
      </div>
    </Section>
  );
}
