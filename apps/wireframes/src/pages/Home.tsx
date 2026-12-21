import { ExampleMap } from '../components/ExampleMap';
import { Icon, type IconName } from '../components/icons';
import { Btn, Fold, Note, Photo, Section } from '../components/wf';
import type { Route } from '../routes';

/*
 * Order: the
 * problem, a map of examples, How We Help without Measure, the assessment call to action
 * moved up, and partner logos moved to the bottom.
 */
const HELP: { icon: IconName; t: string; d: string; cta: string; to: Route; tone: string }[] = [
  { icon: 'fact_check', t: 'Assess', d: 'Spot what your neighbourhood is lacking and where you can help.', cta: 'Take an Assessment', to: 'assessments', tone: 'gold' },
  { icon: 'school', t: 'Educate', d: 'Get targeted learning matched to the challenges you’re facing.', cta: 'Explore Education', to: 'education', tone: 'green' },
  { icon: 'groups', t: 'Act', d: 'Discover practical actions you can take to create meaningful change.', cta: 'Learn to Act', to: 'course', tone: 'azure' },
];

const PARTNERS: [string, string][] = [
  ['hillhurst', 'Hillhurst Sunnyside Community Association'],
  ['horizon', 'Horizon Community League'],
  ['kitsilano', 'Kitsilano Neighbourhood House'],
  ['marpole', 'Marpole Neighbourhood House'],
  ['millhurst', 'Millhurst Community League'],
  ['sunalta', 'Sunalta Community Association'],
  ['sheridan', 'Sheridan College'],
  ['ualberta', 'University of Alberta'],
];

export function Home() {
  return (
    <>
      <Section label="Home 01 · Hero: the promise, the problem, one call to action" tone="gold">
        <div className="split split-hero">
          <div className="stack-lg">
            <h1 className="t-title-page">Building Neighbourhoods That Have Your Back, in the Good Times &amp; Bad</h1>
            <p className="t-subheadline">
              Rising living costs, stagnant wages and fragile career paths are making a stable, fulfilling life harder
              to reach.
            </p>
            <p className="t-p1">
              We give you clear, practical steps to regain your footing and create a thriving future.
            </p>
            <Btn to="assessments" primary>
              Take an Assessment
            </Btn>
            <Note>
              D3 · The headline is still a brand-owner decision. D12 · The
              problem statement needs a source.
            </Note>
          </div>
          <Photo name="family-park" alt="Two parents teaching their child to ride a bike in a neighbourhood park" h={440} />
        </div>
        <Fold />
      </Section>

      <ExampleMap />

      <Section label="Home 03 · How we help">
        <div className="stack-lg">
          <h2 className="t-subtitle">How We Help</h2>
          <div className="grid grid-3">
            {HELP.map((c) => (
              <div key={c.t} className={`card card-${c.tone}`}>
                <Icon name={c.icon} size={40} />
                <h3 className="t-subheadline">{c.t}</h3>
                <p className="t-p1">{c.d}</p>
                <div className="push">
                  <Btn to={c.to} text>
                    {c.cta}
                  </Btn>
                </div>
              </div>
            ))}
          </div>
          <Note>“Learn to Act” goes to the certificate for now; confirm where it should lead.</Note>
        </div>
      </Section>

      <Section label="Home 04 · Call to action: assessments and education" tone="gold-solid">
        <div className="stack-lg">
          <h2 className="t-subtitle">Assess Where You Are and Where You’d Like to Be</h2>
          <div className="grid grid-2">
            <div className="card card-media">
              <Photo name="aerial-homes" alt="A neighbourhood of homes and trees seen from above" h={220} />
              <div>
                <h3 className="t-subheadline">Know Your Neighbourhood</h3>
                <p className="t-p1">
                  Map out how your neighbourhood could improve and what you can do to spark local change.
                </p>
                <div className="push">
                  <Btn to="assessments" dark>
                    Take an Assessment
                  </Btn>
                </div>
              </div>
            </div>
            <div className="card card-media">
              <Photo name="library-group" alt="Three people studying together in a library" h={220} />
              <div>
                <h3 className="t-subheadline">Build Your Skills</h3>
                <p className="t-p1">Learning resources to build neighbourhoods where residents thrive.</p>
                <div className="push">
                  <Btn to="education">Explore Education</Btn>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section label="Home 05 · Partner logos">
        <div className="stack-lg">
          <div className="row" style={{ justifyContent: 'space-between' }}>
            <h2 className="t-subtitle">Neighbourhoods and Institutions We Work With</h2>
            <Btn to="organizations" text>
              For Organizations
            </Btn>
          </div>
          <div className="logos">
            {PARTNERS.map(([f, name]) => (
              <img key={f} src={`/site/${f}.png`} alt={name} />
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
