import { Icon } from '../components/icons';
import { AssessCta, Btn, Crumbs, Lines, Note, Section, Tag } from '../components/wf';

// The first ten of today's 24 research categories.
const CATEGORIES = [
  'Accessibility',
  'Arts & Culture',
  'Biodiversity',
  'Climate Change, Energy & Pollution',
  'Density',
  'Diversity, Inclusion & Equity',
  'Economic Development',
  'Education',
  'Food Security',
  'Housing',
];

// Two recent results from today's search engine, then a placeholder.
const ARTICLES = [
  { t: 'The Corporate City: Three Models of Company Town Design', src: 'ArchDaily', tags: ['Housing', 'Density', 'Mobility'] },
  { t: 'Cities Need Care, Not Perfection: Rethinking How We Build the Urban Future', src: 'ArchDaily', tags: ['Engagement', 'Health', 'Arts & Culture'] },
  { t: '[Article title]', src: '[Source]', tags: ['Food Security'] },
];

export function Research() {
  return (
    <>
      <Section label="Research 01 · Search" tone="azure">
        <div className="stack-lg">
          <Crumbs items={['Home', 'Research']} />
          <h1 className="t-title-page">Research Library</h1>
          <p className="t-p1" style={{ maxWidth: 720 }}>
            Evidence on what makes neighbourhoods thrive, curated by our research team.
          </p>
          <div className="row" style={{ flexWrap: 'nowrap' }}>
            <span className="input t-p1" style={{ flex: 1 }}>
              <Icon name="search" />
              Try “affordable housing”
            </span>
            <Btn primary>Search</Btn>
          </div>
        </div>
      </Section>

      <Section label="Research 02 · Filters and results">
        <div className="sidebar-layout">
          <aside className="card" aria-label="Filters">
            <span className="t-p1-bold">Category</span>
            {CATEGORIES.map((c) => (
              <span key={c} className="t-small check">
                <Icon name="check_box_outline_blank" size={20} />
                {c}
              </span>
            ))}
            <Btn text>Show All 24</Btn>
            <span className="t-p1-bold">Year</span>
            <span className="input t-small">2026 – 2008</span>
            <Note>D9 · “My favourites” needs accounts, a future feature, so it’s left out here.</Note>
          </aside>
          <div className="stack-lg">
            <div className="row" style={{ justifyContent: 'space-between' }}>
              <span className="t-small">[N] results</span>
              <span className="t-small">Sort: Most recent</span>
            </div>
            {ARTICLES.map((a) => (
              <article key={a.t} className="card">
                <div className="row">
                  {a.tags.map((x) => (
                    <Tag key={x}>{x}</Tag>
                  ))}
                </div>
                <h2 className="t-subheadline" style={{ color: 'var(--ink)' }}>{a.t}</h2>
                <span className="t-small">{a.src}</span>
                <Lines n={2} />
                <div className="row" style={{ justifyContent: 'space-between' }}>
                  <Btn text>Read at Source</Btn>
                </div>
              </article>
            ))}
            <div className="row" style={{ justifyContent: 'center' }}>
              <Btn>Load More</Btn>
            </div>
          </div>
        </div>
      </Section>

      <AssessCta heading="Know Which Problem to Research" />
    </>
  );
}
