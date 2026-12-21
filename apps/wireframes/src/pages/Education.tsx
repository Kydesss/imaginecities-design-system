import { AssessCta, Btn, Crumbs, Lines, Note, Photo, Section, Tag } from '../components/wf';
import { Icon } from '../components/icons';
import { STAGES } from './Assessments';

// Titles, images and links as on today's /learning-guides page. Stage assignments are not
// decided (D20), so the filtered view is an example of the interaction, not a real match.
const GUIDES: { t: string; img: string; ext?: string; d: string; external?: boolean }[] = [
  { t: 'Design Thinking', img: 'guide-design', d: 'A human-centred way to find solutions through creativity.' },
  { t: 'Government Relations', img: 'guide-government', d: 'Work with the people who make local decisions.' },
  { t: 'The Neuroscience of Polarization', img: 'guide-polarization', d: 'Why groups divide, and what brings them back.' },
  { t: 'Theory of Change', img: 'guide-change', d: 'Connect what you do to the change you want to see.' },
  { t: 'Action Lab', img: 'guide-action-lab', ext: 'png', d: 'Answers and resources from Strong Towns.', external: true },
  { t: 'Community Tool Box', img: 'guide-toolbox', ext: 'png', d: 'Community-building tools from the University of Kansas.', external: true },
];

export function Education() {
  return (
    <>
      <Section label="Education 01 · Intro (renamed from Learning Guides)" tone="green">
        <div className="stack" style={{ maxWidth: 720 }}>
          <Crumbs items={['Home', 'Education']} />
          <h1 className="t-title-page">Education</h1>
          <p className="t-p1">
            Learning resources to build neighbourhoods where residents thrive.
          </p>
        </div>
      </Section>

      <Section label="Education 02 · The leadership certificate">
        <div className="split">
          <Photo name="certificate" alt="Two people reviewing notes pinned to a wall" h={320} />
          <div className="stack-lg">
            <Tag>Cohort-based course</Tag>
            <h2 className="t-subtitle">Adaptive Leadership Certificate</h2>
            <p className="t-p1">
              For people ready to use proven practices from the world’s top companies to strengthen their
              neighbourhood.
            </p>
            <Btn to="course" primary>
              About the Certificate
            </Btn>
          </div>
        </div>
      </Section>

      <Section label="Education 03 · Learning guides, filtered by stage">
        <div className="stack-lg">
          <div className="stack">
            <h2 className="t-subtitle">Learning Guides That Help Build Your Neighbourhood’s Capacity to Thrive</h2>
            <p className="t-p1">Pick your stage to see the guides that can be most helpful to you right now.</p>
          </div>
          <div className="row" style={{ gap: 'var(--space-2)' }}>
            <span className="chip chip-all t-tag">All stages</span>
            {STAGES.map((x) => (
              <span key={x.name} className={`chip t-tag ${x.cls}${x.name === 'Impasse' ? ' chip-on' : ''}`}>
                {x.name === 'Impasse' && <Icon name="check" size={20} />}
                {x.name}
              </span>
            ))}
          </div>
          <div className="row">
            <span className="t-p1">Don’t know your stage?</span>
            <Btn to="assessments" text>
              Take an Assessment
            </Btn>
          </div>
          <div className="grid grid-3">
            {GUIDES.map((g) => (
              <a key={g.t} className="card card-media" href={g.external ? '#' : '#/guide'}>
                <Photo name={g.img} ext={g.ext} alt="" h={168} />
                <div>
                  {g.external ? (
                    <span className="tag tag-external t-tag">
                      External site
                      <Icon name="open_in_new" size={18} />
                    </span>
                  ) : (
                    <Tag>On this site</Tag>
                  )}
                  <h3 className="t-subheadline">{g.t}</h3>
                  <p className="t-p1">{g.d}</p>
                </div>
              </a>
            ))}
          </div>
          <Btn>Show All 11 Guides</Btn>
          <Note>
            D20 · Which guides fit which stage hasn’t been mapped, so this filtered view is only an example. Guides on other
            sites carry an “External site” tag with the leaving-this-site arrow.
          </Note>
        </div>
      </Section>

      <AssessCta />
    </>
  );
}

// The public sign-up form. To be confirmed before launch.
const SIGN_UP =
  'https://docs.google.com/forms/d/e/1FAIpQLSfIM87hZYjumjoKNbYukhITVQS5lD1XlXN3vqvuM28Hi3F-Vg/viewform';

/** Skills the course builds, with their source. */
const SKILLS = [
  'Self-awareness',
  'Creative thinking',
  'Analytical and systems thinking',
  'Active listening and empathy',
  'Agility, flexibility and resilience',
  'Curiosity',
  'Collaboration',
  'Math and statistical thinking',
  'Design and user experience',
  'Operations management',
];

export function Course() {
  const model = [
    ['Learn From Real Situations', 'Topics connect, the way they do in life.'],
    ['Work on Your Own Project', 'Assessed on your own neighbourhood.'],
    ['Guided, Not Lectured', 'Facilitators ask questions and support you.'],
    ['Solve Problems Together', 'Participants help each other.'],
    ['Embrace Struggle', 'Finding it hard is part of learning.'],
  ];
  return (
    <>
      <Section label="Course 01 · Hero" tone="green">
        <div className="split">
          <div className="stack-lg">
            <Crumbs items={['Home', 'Education', 'Adaptive Leadership Certificate']} />
            <h1 className="t-title-page">Adaptive Leadership Certificate</h1>
            <p className="t-p1">
              Find the right problem to solve, build a practical plan and show results in your own neighbourhood.
            </p>
            <Btn primary url={SIGN_UP}>
              Join the Next Cohort
            </Btn>
            <Note>Outline download removed: “What You’ll Learn” covers it.</Note>
          </div>
          <Photo name="workshop" alt="A facilitator leading a workshop around a table" h={360} />
        </div>
      </Section>

      <Section label="Course 02 · At a glance">
        <div className="grid grid-4">
          {[
            ['Format', '[To confirm]'],
            ['Length', '[To confirm]'],
            ['Cost', 'Contact us for group pricing'],
            ['Starts', 'When 10 people register'],
          ].map(([k, v]) => (
            <div key={k} className="card card-green">
              <span className="t-small-bold">{k}</span>
              <span className="t-p1-bold">{v}</span>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 'var(--space-4)' }}>
          <Note>D16 · Format, length and the individual price are still to confirm.</Note>
        </div>
      </Section>

      <Section label="Course 03 · Skills for new economy jobs" tone="gold">
        <div className="stack-lg">
          <div className="stack" style={{ maxWidth: 720 }}>
            <h2 className="t-subtitle">Skills for the New Economy</h2>
            <p className="t-p1">
              Improving your neighbourhood builds the skills employers are looking for. You’ll practise all of them.
            </p>
          </div>
          <ul className="skills">
            {SKILLS.map((k) => (
              <li key={k} className="t-p1-bold">
                <Icon name="check" />
                {k}
              </li>
            ))}
          </ul>
          <Btn text url="https://www.weforum.org/publications/the-future-of-jobs-report-2025">
            Source: World Economic Forum, Future of Jobs Report 2025
          </Btn>
          <Note>
            Collaboration, math and statistical thinking and systems thinking couldn’t be confirmed
            in the report, so check the wording against it before citing it as the source.
          </Note>
        </div>
      </Section>

      <Section label="Course 04 · What you’ll learn">
        <div className="stack-lg">
          <h2 className="t-subtitle">What You’ll Learn</h2>
          <div className="grid grid-2">
            {['Finding the Right Problem', 'Designing a Solution', 'Testing and Measuring', 'Leading Through Change'].map(
              (m) => (
                <div key={m} className="card edge-green">
                  <h3 className="t-subheadline">{m}</h3>
                  <Lines n={2} />
                </div>
              ),
            )}
          </div>
          <Note>D16 · Module list is a placeholder until the course outline is shared.</Note>
        </div>
      </Section>

      <Section label="Course 05 · How you'll learn (learning model)" tone="azure">
        <div className="stack-lg">
          <div className="stack">
            <h2 className="t-subtitle">How You’ll Learn</h2>
            <p className="t-p1">
              Our learning method draws on leading global models and adapts them for local neighbourhoods.
            </p>
          </div>
          <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))' }}>
            {model.map(([t, d], i) => (
              <div key={t} className="card">
                <span className="step-num t-p1-bold">{i + 1}</span>
                <h3 className="t-p1-bold">{t}</h3>
                <p className="t-small">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section label="Course 06 · Who it's for">
        <div className="split">
          <div className="stack">
            <h2 className="t-subtitle">For People Who Lead Change Locally</h2>
            <p className="t-p1">
              Learn how to find the right problem to solve, build a practical plan and show results.
            </p>
          </div>
          <div className="grid grid-2">
            {['Neighbourhood residents', 'Government agencies', 'Business owners', 'Nonprofits'].map((a) => (
              <div key={a} className="card card-gold">
                <span className="t-p1-bold">{a}</span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section label="Course 07 · Sign up, linking to the Google Form" tone="gold-solid">
        <div className="closing">
          <div className="stack">
            <h2 className="t-subtitle">Join the Next Cohort</h2>
            <p className="t-p1">We’ll email a proposed start date once 10 people have registered.</p>
          </div>
          <Btn dark url={SIGN_UP}>
            Register on Google Forms
          </Btn>
        </div>
        <Note>
          Uses the public “Adaptive Leadership Certificate” form. Confirm it’s the right one before launch.
        </Note>
      </Section>
    </>
  );
}

export function Guide() {
  const chapters = [
    'Reference guide',
    'What is Design Thinking?',
    'What is it good for?',
    'Using Design Thinking',
    'Case studies',
    'Exercises',
    'Other resources',
  ];
  return (
    <>
      <Section label="Guide 01 · Reader">
        <div className="stack-lg">
          <Crumbs items={['Home', 'Education', 'Design Thinking']} />
          <div className="sidebar-layout">
            <nav className="card card-green" aria-label="Chapters">
              <span className="t-small-bold">Chapters</span>
              {chapters.map((c, i) => (
                <span
                  key={c}
                  className={`chapter ${i === 1 ? 't-small-bold chapter-on' : 't-small'}`}
                  aria-current={i === 1 ? 'step' : undefined}
                >
                  <span className="chapter-mark">{i < 1 ? <Icon name="check" size={18} /> : i + 1}</span>
                  {c}
                </span>
              ))}
              <span className="t-small-bold">Helps most at</span>
              <Tag>[Stage to confirm]</Tag>
              <Btn to="education" text>
                Exit Guide
              </Btn>
            </nav>
            <article className="stack-lg">
              <div className="stack" style={{ gap: 'var(--space-2)' }}>
                <span className="t-small-bold">Chapter 2 of 7 · Design Thinking</span>
                <div className="progress" role="progressbar" aria-valuemin={0} aria-valuemax={7} aria-valuenow={2} aria-label="Guide progress">
                  <i style={{ width: `${(2 / 7) * 100}%` }} />
                </div>
              </div>
              <h1 className="t-title-page">What Is Design Thinking?</h1>
              <p className="t-p1">A human-centred and empathetic approach to solving problems.</p>
              <Photo name="guide-design" alt="Many hands stacked together" h={320} />
              <Lines n={5} last={70} />
              <div className="row" style={{ justifyContent: 'space-between' }}>
                <Btn>Back: Reference Guide</Btn>
                <Btn primary icon="arrow_forward">
                  Next: What Is It Good For?
                </Btn>
              </div>
              <Note>
                Same layout as today’s guides, plus a progress bar, ticks on finished
                chapters, and next and back buttons that name the chapter.
              </Note>
            </article>
          </div>
        </div>
      </Section>
      <AssessCta />
    </>
  );
}
