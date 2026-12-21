import { Note, Section } from '../components/wf';

type Node = { t: string; route?: string; tbd?: boolean; ext?: boolean; children?: Node[] };

const TREE: Node[] = [
  {
    t: 'Assessments',
    route: '/assessments',
    // A sequence: what’s important to you, then Neighbourhood.
    children: [
      {
        t: '1 · What’s important to you',
        route: '/assessments/[tbd]',
        tbd: true,
        children: [{ t: 'Result: suggests the Neighbourhood assessment', tbd: true }],
      },
      {
        t: '2 · Neighbourhood Adaptability',
        route: '/assessments/neighbourhood',
        children: [{ t: 'Assessment tool (5 questions)', tbd: true }, { t: 'Result + guides for your stage' }],
      },
    ],
  },
  {
    t: 'Education',
    route: '/education',
    children: [
      {
        t: 'Adaptive Leadership Certificate',
        route: '/education/adaptive-leadership-certificate',
        children: [{ t: 'Register on Google Forms', ext: true }],
      },
      {
        t: 'Learning guides (filter by stage)',
        route: '/education#guides',
        children: [{ t: 'Guide reader (4 on site)', route: '/education/guides/:slug' }, { t: 'External guides (7)', ext: true }],
      },
    ],
  },
  {
    t: 'Research',
    route: '/research',
    children: [{ t: 'Search + filters' }, { t: 'Article at its source', ext: true }],
  },
  {
    t: 'About Us',
    route: '/about',
    children: [
      { t: 'Our story + quotes' },
      { t: 'How neighbourhood labs help' },
      { t: 'Volunteer with us', ext: true },
      {
        t: 'For Organizations (footer)',
        route: '/for-organizations',
        children: [{ t: 'Insights reports' }, { t: 'Invite your residents' }, { t: 'Talk to us' }],
      },
      { t: 'Contact Us (footer)', route: '/contact' },
    ],
  },
];

function NodeBox({ n, level }: { n: Node; level: number }) {
  return (
    <div className={`ia-node ia-l${level}${n.tbd ? ' ia-tbd' : ''}`}>
      <span className={level <= 1 ? 't-p1-bold' : 't-small-bold'}>
        {n.t}
        {n.ext ? ' ↗' : ''}
      </span>
      {n.route && <span className="t-label">{n.route}</span>}
    </div>
  );
}

function Branch({ n, level }: { n: Node; level: number }) {
  return (
    <div className="ia-branch">
      <NodeBox n={n} level={level} />
      {n.children && (
        <div className="ia-children">
          {n.children.map((c) => (
            <div key={c.t} className="ia-child">
              <Branch n={c} level={level + 1} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const JOURNEYS: { who: string; steps: string[] }[] = [
  {
    who: 'Neighbourhood leader (primary)',
    steps: ['Home (one call to action above the fold)', '1 · What’s important to you', '2 · Neighbourhood adaptability', 'Result: your stage', 'Guides for your stage', 'Course', 'Re-take the assessment'],
  },
  {
    who: 'Organization',
    steps: ['Home (partner logos) or footer', 'For Organizations', 'Invite your residents', 'Residents take the assessments', 'Insights report'],
  },
  {
    who: 'Learner',
    steps: ['Home', 'Education', 'Adaptive Leadership Certificate', 'Register interest'],
  },
];

export function IA() {
  return (
    <div className="ia" data-notes="on">
      <Section label="IA 01 · Site structure (proposed)">
        <div className="stack-lg">
          <h1 className="t-title-page">Information Architecture</h1>
          <p className="t-p1">
            Proposed structure for the redesigned imaginecities.com. Structure only.
          </p>
          <div className="row t-small">
            <span className="ia-node ia-legend">Page</span>
            <span className="ia-node ia-legend ia-tbd">Waiting on a decision</span>
            <span className="ia-node ia-legend">External ↗</span>
            <span className="ia-node ia-legend ia-global">Global: “Take an Assessment” in every header</span>
          </div>
          <div className="row t-small">
            <span className="t-small-bold">Header nav:</span>
            <span className="ia-node ia-legend">Education · Research · About Us</span>
            <span className="ia-node ia-legend ia-global">
              Assessments: reached through the standalone “Take an Assessment” button, not a nav link
            </span>
          </div>

          <div className="ia-tree">
            <div className="ia-root">
              <NodeBox n={{ t: 'Home', route: '/' }} level={0} />
            </div>
            <div className="ia-l1-row" style={{ gridTemplateColumns: 'repeat(4, minmax(0, 1fr))' }}>
              {TREE.map((n) => (
                <div key={n.t} className="ia-col">
                  <Branch n={n} level={1} />
                </div>
              ))}
            </div>
          </div>

          <div className="row t-small">
            <span className="t-small-bold">Footer only:</span>
            <span className="ia-node ia-legend">Newsletter (only sign-up on the site)</span>
            <span className="ia-node ia-legend">Social links</span>
            <span className="ia-node ia-legend">Privacy</span>
            <span className="ia-node ia-legend ia-tbd">Terms of use (doesn’t exist yet)</span>
          </div>
          <div className="row t-small">
            <span className="t-small-bold">Parked, not built now:</span>
            <span className="ia-node ia-legend ia-tbd">Neighbourhood Lab: returns later with project stories</span>
            <span className="ia-node ia-legend ia-tbd">Login and accounts: future</span>
            <span className="ia-node ia-legend ia-tbd">AI-enabled research services: not now</span>
            <span className="ia-node ia-legend ia-tbd">Year in Review (“Grow with us”): removed for now</span>
          </div>
        </div>
      </Section>

      <Section label="IA 02 · Key journeys">
        <div className="stack-lg">
          {JOURNEYS.map((j) => (
            <div key={j.who} className="stack">
              <span className="t-p1-bold">{j.who}</span>
              <div className="ia-flow">
                {j.steps.map((s, i) => (
                  <span key={s + i} className="ia-flow-step">
                    <span className="ia-node ia-l2 t-small-bold">{s}</span>
                    {i < j.steps.length - 1 && <span className="ia-arrow" aria-hidden="true">→</span>}
                  </span>
                ))}
              </div>
            </div>
          ))}
          <Note>The assessment result is the hub: your stage filters the learning guides on Education.</Note>
        </div>
      </Section>

      <Section label="IA 03 · Today's URLs and where they go">
        <table className="compare t-small">
          <thead>
            <tr>
              <th className="t-small-bold">Today</th>
              <th className="t-small-bold">Proposed</th>
            </tr>
          </thead>
          <tbody>
            {[
              ['/', '/'],
              ['/about', '/about (overhauled)'],
              ['/ourtools', '/education (page removed)'],
              ['/searchengine', '/research (kept)'],
              ['/learning-guides', '/education'],
              ['/learning-guides/learningguide/:id', '/education/guides/:slug'],
              ['/lab/search/* and /lab/*/:id', 'Taken down for now; redirect target TBD (D2)'],
              ['/contactus', '/contact (simplified, linked from the footer)'],
              ['(none)', '/assessments, /assessments/*, /for-organizations, /education/adaptive-leadership-certificate'],
            ].map(([a, b]) => (
              <tr key={a}>
                <td>{a}</td>
                <td>{b}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Section>
    </div>
  );
}
