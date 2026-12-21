import { Icon, type IconName } from '../components/icons';
import { Box, Btn, Crumbs, Note, Photo, Section, Tag } from '../components/wf';

function Facts({ rows }: { rows: [string, string][] }) {
  return (
    <dl className="facts">
      {rows.map(([k, v]) => (
        <div key={k}>
          <dt className="t-small-bold">{k}</dt>
          <dd className="t-small">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

/*
 * One after the other, not side by side: what’s important to you, then
 * whether your neighbourhood can help you get there. Only step 1 has the Gold button, so
 * there is one obvious place to start. The old comparison table put the two next to each
 * other again, so its facts now sit inside each step.
 */
export function Assessments() {
  return (
    <>
      <Section label="Assessments 01 · Intro" tone="gold">
        <div className="stack" style={{ maxWidth: 720 }}>
          <Crumbs items={['Home', 'Assessments']} />
          <h1 className="t-title-page">Find Out Where Your Neighbourhood Stands</h1>
          <p className="t-p1">
            See what matters most to you, where your neighbourhood falls short, and your community’s capacity to
            improve.
          </p>
        </div>
      </Section>

      <Section label="Assessments 02 · The two assessments, in order">
        <div className="sequence">
          <div className="card card-gold">
            <Photo name="community-gathering" alt="A group of neighbours talking together in a living room" h={260} />
            <div className="stack">
              <div className="row">
                <span className="step-num t-p1-bold">1</span>
                <Tag>Start here</Tag>
              </div>
              <h2 className="t-subtitle">What’s Important to You</h2>
              <p className="t-p1">Discover the ingredients you need to thrive and narrow down what matters most to you.</p>
              <Facts rows={[['For', 'Neighbourhood residents'], ['Length', 'About 10 minutes'], ['You get', 'What’s important to you and your neighbours']]} />
              <Btn to="assessment-second" primary>
                Start Step 1
              </Btn>
              <Note>D1 · In development. Title, copy and length may change.</Note>
            </div>
          </div>
          <div className="sequence-join t-p1-bold">Then</div>
          <div className="card card-azure">
            <Photo name="aerial-homes" alt="A neighbourhood of homes and trees seen from above" h={260} />
            <div className="stack">
              <span className="step-num t-p1-bold">2</span>
              <h2 className="t-subtitle">Neighbourhood Adaptability</h2>
              <p className="t-p1">Learn about your neighbourhood’s capacity to create the change needed for you to thrive.</p>
              <Facts rows={[['For', 'Neighbourhood residents'], ['Length', 'Five questions, about five minutes'], ['You get', 'Your neighbourhood’s capacity to improve, and how to strengthen it']]} />
              <Btn to="assessment-neighbourhood">Go to Step 2</Btn>
            </div>
          </div>
        </div>
        <Note>
          At launch only Neighbourhood Adaptability exists, so it shows alone, without step numbers, and takes the Gold
          button. Step 1’s result leads into step 2. The low-fi table says about 10 minutes for this one; the live
          assessment says about five, so five is used here.
        </Note>
      </Section>

      <Section label="Assessments 03 · Questions people ask">
        <div className="stack-lg">
          <h2 className="t-subtitle">Good to Know</h2>
          <div className="grid grid-3">
            <div className="card">
              <h3 className="t-p1-bold">Is It Free?</h3>
              <p className="t-p1">
                Yes, taking the assessment is free—with practical next steps you can explore at your own pace.
              </p>
            </div>
            <div className="card">
              <h3 className="t-p1-bold">Who Sees My Answers?</h3>
              <p className="t-p1">
                Only you and our data analyst can access your personal answers. Any public findings combine many
                responses together to protect your privacy, and your data is stored on secure cloud servers.
              </p>
            </div>
            <div className="card">
              <h3 className="t-p1-bold">What Happens After?</h3>
              <p className="t-p1">
                We’ll give you a copy of your responses and share grouped responses from others in your neighbourhood
                so you can compare.
              </p>
            </div>
          </div>
          <Note>
            These answers are promises about data, so check them against how the assessments really
            store and share answers before launch (docs/assessment-consent-notes.md).
          </Note>
        </div>
      </Section>
    </>
  );
}

/** `second` is a leftover route name: this is the FIRST assessment in the sequence. */
export function AssessmentIntro({ second }: { second?: boolean }) {
  return second ? <FirstAssessmentIntro /> : <NeighbourhoodIntro />;
}

function FirstAssessmentIntro() {
  return (
    <>
      <Section label="First assessment 01 · What this is" tone="gold">
        <div className="split">
          <div className="stack-lg">
            <Crumbs items={['Home', 'Assessments', 'What’s Important to You']} />
            <h1 className="t-title-page">What’s Important to You?</h1>
            <p className="t-p1">Every thriving neighbourhood starts with what its people care about. Start with you.</p>
            <Facts rows={[['Step', '1 of 2'], ['Length', 'About 10 minutes'], ['Cost', 'Free']]} />
            <Btn primary>Start the Assessment</Btn>
            <Note>D1 · In development, so this page is a placeholder. D5 · Runs in the site or the separate app?</Note>
          </div>
          <Photo name="community-gathering" alt="A group of neighbours talking together in a living room" h={400} />
        </div>
      </Section>

      <Section label="First assessment 02 · How it works">
        <div className="stack-lg">
          <h2 className="t-subtitle">How It Works</h2>
          <div className="grid grid-3">
            {[
              ['Say What’s Important', 'When it comes to thriving, what matters most to you?', 'gold'],
              ['See Your Result', 'Learn what’s important to you and your neighbours.', 'azure'],
              ['Go to Step 2', 'See if your neighbourhood can help you get there.', 'green'],
            ].map(([t, d, tone], i) => (
              <div key={t} className={`card edge-${tone}`}>
                <span className="step-num t-p1-bold">{i + 1}</span>
                <h3 className="t-subheadline">{t}</h3>
                <p className="t-p1">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section label="First assessment 03 · What comes next" tone="azure">
        <div className="closing">
          <div className="stack">
            <h2 className="t-subtitle">Next: Neighbourhood Adaptability</h2>
            <p className="t-p1">Five questions, about five minutes.</p>
          </div>
          <Btn to="assessment-neighbourhood">See Step 2</Btn>
        </div>
      </Section>
    </>
  );
}

/*
 * Mirrors the live assessment intro (apps/assessment/app/page.tsx) section for section,
 * with its real copy and its colours: Gold behind "Neighbourhood", and Gold, Deep Azure and
 * Forest Green edges on the three cards. Stage grounds follow docs/colour-emotion-map.md.
 */
export const STAGES: { name: string; line: string; cls: string }[] = [
  { name: 'Waiting Place', line: 'Nobody can quite name the problem.', cls: 's-waiting' },
  { name: 'Impasse', line: 'The problem is named. Action has stalled.', cls: 's-impasse' },
  { name: 'Catalytic', line: 'Small groups are testing what works.', cls: 's-catalytic' },
  { name: 'Growth', line: 'Progress is visible and spreading.', cls: 's-growth' },
  { name: 'Sustain & Renew', line: 'The neighbourhood adapts and keeps going.', cls: 's-sustain' },
];

const PILLARS: { t: string; d: string; icon: IconName; tone: string }[] = [
  {
    t: 'Capacity',
    d: 'Not all neighbourhoods are created equal. While some possess the resources needed for residents to flourish, others face significant local deficits.',
    icon: 'domain',
    tone: 'gold',
  },
  {
    t: 'Reflection',
    d: 'How well-equipped is your neighbourhood to support residents? Reflect on its capacity to bridge critical service gaps and sustain long-term resilience.',
    icon: 'psychology',
    tone: 'azure',
  },
  {
    t: 'Insight',
    d: 'What steps can your neighbourhood take to build a stronger foundation? Identify local gaps today to create an environment where future generations can thrive.',
    icon: 'lightbulb',
    tone: 'green',
  },
];

function NeighbourhoodIntro() {
  return (
    <>
      <Section label="Assessment 01 · Hero (same as the current intro)">
        <div className="split split-hero">
          <div className="stack-lg">
            <Crumbs items={['Home', 'Assessments', 'Neighbourhood Adaptability']} />
            <h1 className="t-title-page" style={{ color: 'var(--ink)' }}>
              Is Your <span className="gold-word">Neighbourhood</span> Ready for What’s Next?
            </h1>
            <p className="t-p1">
              Get an understanding of your neighbourhood’s capacity to build and maintain a thriving future.
            </p>
            <p className="t-p1-bold">Five questions, takes about five minutes.</p>
            <Btn primary>Start the Assessment</Btn>
            <p className="t-small">For residents. It’s free. No expertise needed.</p>
            <Note>D5 · “Start” opens the existing flow (apps/assessment): inside the site, or as the separate app.</Note>
          </div>
          <Photo name="aerial-homes" alt="A neighbourhood of homes and trees seen from above" h={360} />
        </div>
      </Section>

      <Section label="Assessment 02 · Neighbourhood life: four image tiles">
        <div className="grid grid-4">
          <Photo name="planning-table" alt="Collaboration: neighbours planning around a table" h={180} />
          <Photo name="community-gathering" alt="Creativity: people gathered at a community event" h={180} />
          <Photo name="family-park" alt="Parks: a family in a neighbourhood park" h={180} />
          <Box label="Transit: photo to come" h={180} />
        </div>
        <Note>The current site has no transit photo. A local stop, bike lane or main street would work.</Note>
      </Section>

      <Section label="Assessment 03 · Three things this assessment helps you understand">
        <div className="stack-lg">
          <h2 className="t-subtitle">Three Things This Assessment Helps You Understand</h2>
          <div className="grid grid-3">
            {PILLARS.map((p, i) => (
              <div key={p.t} className={`card edge-${p.tone}`}>
                <div className="row" style={{ justifyContent: 'space-between' }}>
                  <span className="t-small-bold">0{i + 1}</span>
                  <span style={{ color: 'var(--ic-color-deep-azure)' }}>
                    <Icon name={p.icon} size={32} />
                  </span>
                </div>
                <h3 className="t-subheadline">{p.t}</h3>
                <p className="t-p1">{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section label="Assessment 04 · The Five Stages of Neighbourhood Life">
        <div className="stack-lg">
          <h2 className="t-subtitle">The Five Stages of Neighbourhood Life</h2>
          <div className="stages">
            {STAGES.map((s) => (
              <div key={s.name} className="stage">
                <div className="stage-dot">
                  <i className={s.cls} />
                </div>
                <div className={`stage-body ${s.cls}`}>
                  <span className="t-p1-bold">{s.name}</span>
                  <span className="t-small">{s.line}</span>
                </div>
              </div>
            ))}
          </div>
          <p className="t-small" style={{ textAlign: 'center' }}>
            Neighbourhoods move in both directions, and a stage can be temporary.
          </p>
        </div>
      </Section>

      <Section label="Assessment 05 · Closing call to action" tone="gold-solid">
        <div className="closing">
          <div className="stack">
            <h2 className="t-subtitle">Five Questions, About Five Minutes</h2>
            <p className="t-p1">For residents. It’s free. No expertise needed.</p>
          </div>
          <Btn dark>Start the Assessment</Btn>
        </div>
        <Note>After the result: once the first assessment exists (D1), suggest it to anyone who hasn’t taken it.</Note>
      </Section>

      <Section label="Assessment 06 · Source attribution">
        <p className="t-small">
          The Five Stages of Neighbourhood Life come from the Harwood Institute’s Stages of Community Life, part of
          their Community Rhythms research.
        </p>
      </Section>
    </>
  );
}
