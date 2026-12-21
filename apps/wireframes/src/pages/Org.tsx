import { Icon, type IconName } from '../components/icons';
import { Quotes } from '../components/Quotes';
import { AssessCta, Btn, Crumbs, Note, Photo, Section, Tag } from '../components/wf';

const VOLUNTEER = 'https://www.volunteerconnector.org/calgary/imagine-cities';

/** The organization's story, one line per step. */
const STORY: [string, string][] = [
  ['The World Is Changing Fast', 'The institutions that protected our access to the basics are fracturing.'],
  ['What We Need to Thrive Stays the Same', 'A decent home, nutritious food, accessible healthcare, quality education and safety.'],
  ['Access to Thriving Is in Decline', 'It has been decades in the making, and it reaches more residents every year.'],
  ['Neighbourhoods Are Lighting a New Path', 'Everyday residents are building homes, creating jobs, running childcare and opening music venues.'],
  ['New Tools Help Them Do More', 'Community bonds, employee ownership and land trusts put local investment to work.'],
  ['That’s Where We Come In', 'We provide the research, learning and measurement that help local leaders find problems and solve them.'],
];

export function About() {
  return (
    <>
      <Section label="About 01 · Intro" tone="gold">
        <div className="split">
          <div className="stack-lg">
            <Crumbs items={['Home', 'About Us']} />
            <h1 className="t-title-page">About Us</h1>
            <p className="t-subheadline">
              We’re a nonprofit that gives leaders the resources to learn, plan and act to build thriving
              neighbourhoods.
            </p>
            <Note>D3 · About text from the Nov 2026 deck; the official wording is a brand-owner decision.</Note>
          </div>
          <Photo name="cafe" alt="People meeting and working in a busy neighbourhood café" h={340} />
        </div>
      </Section>

      <Section label="About 02 · Our story">
        <div className="stack-lg">
          <h2 className="t-subtitle">Our Story</h2>
          <div className="grid grid-3">
            {STORY.map(([t, d], i) => (
              <div key={t} className={`card ${i < 3 ? 'card-azure' : i < 5 ? 'card-green' : 'card-gold'}`}>
                <span className="step-num t-p1-bold">{i + 1}</span>
                <h3 className="t-subheadline">{t}</h3>
                <p className="t-p1">{d}</p>
              </div>
            ))}
          </div>
          <Note>
            Colour marks the turn: the problem, what neighbourhoods are doing, our part. D12 · Step 3 needs a
            source.
          </Note>
        </div>
      </Section>

      <Quotes />

      <Section label="About 04 · How neighbourhood innovation labs help">
        <div className="split" style={{ alignItems: 'start' }}>
          <Photo name="planning-table" alt="Neighbours planning a project around a table" h={400} />
          <div className="stack-lg">
            <h2 className="t-subtitle">How Neighbourhood Innovation Labs Help</h2>
            {[
              ['Find the Problem', 'Name what is really holding the neighbourhood back.'],
              ['Try a Solution', 'Start small, with the people it affects.'],
              ['Measure It', 'See what changed, and what didn’t.'],
              ['Adapt and Share', 'Keep what works and pass it on.'],
            ].map(([t, d], i) => (
              <div key={t} className="row" style={{ flexWrap: 'nowrap', alignItems: 'flex-start', gap: 'var(--space-3)' }}>
                <span className="step-num t-p1-bold">{i + 1}</span>
                <div>
                  <h3 className="t-subheadline">{t}</h3>
                  <p className="t-p1">{d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section label="About 05 · Volunteer with us" tone="green">
        <div className="split">
          <Photo name="writing-together" alt="Volunteers writing together at a table" h={300} />
          <div className="stack-lg">
            <h2 className="t-subtitle">Volunteer With Us</h2>
            <p className="t-p1">
              Our volunteers come from many backgrounds and share one goal: more thriving neighbourhoods.
            </p>
            <Btn primary url={VOLUNTEER}>
              See Open Roles
            </Btn>
            <Note>Links to Volunteer Connector, as on today’s site.</Note>
          </div>
        </div>
      </Section>

      <Section label="About 06 · More under About Us">
        <div className="grid grid-2">
          <div className="card edge-azure">
            <h2 className="t-subheadline">For Organizations</h2>
            <p className="t-p1">Invite your residents and hear what your neighbourhood needs.</p>
            <Btn to="organizations" text>
              See How It Works
            </Btn>
          </div>
          <div className="card edge-azure">
            <h2 className="t-subheadline">Contact Us</h2>
            <p className="t-p1">Questions, ideas or feedback. We’d like to hear from you.</p>
            <Btn to="contact" text>
              Get in Touch
            </Btn>
          </div>
        </div>
      </Section>

      <AssessCta />
    </>
  );
}

/** Two kinds of organization, and what each one's report answers. */
const REPORTS: { t: string; who: string; report: string; q: string[]; tone: string }[] = [
  {
    t: 'Neighbourhood Organizations',
    who: 'Groups focused on solving local problems.',
    report: 'An annual insights report, once about 3% of local residents take part.',
    q: [
      'Which issues matter most to residents?',
      'How much hope is there that the neighbourhood can improve, and is there enough capacity to drive the change residents need?',
    ],
    tone: 'gold',
  },
  {
    t: 'Support Organizations',
    who: 'Government agencies, service providers and funders that back local solutions.',
    report: 'Insights reports across the neighbourhoods you serve.',
    q: [
      'Which issues matter most to residents?',
      'What is a neighbourhood’s capacity to help its residents thrive, and to sustain that over time?',
    ],
    tone: 'green',
  },
];

export function Organizations() {
  return (
    <>
      <Section label="Organizations 01 · Intro" tone="azure">
        <div className="split">
          <div className="stack-lg">
            <Crumbs items={['Home', 'About Us', 'For Organizations']} />
            <h1 className="t-title-page">For Organizations</h1>
            <p className="t-subheadline">
              We’re the research and insights arm supporting residents and neighbourhood organizations.
            </p>
            <div className="row">
              <Btn primary>Invite Your Residents</Btn>
              <Btn to="contact">Talk to Us</Btn>
            </div>
            <Note>D21 · Where the invite button leads is still open.</Note>
          </div>
          <Photo name="team-meeting" alt="An organizer and residents working through a plan together" h={380} />
        </div>
      </Section>

      <Section label="Organizations 02 · Insights reports for two kinds of organization">
        <div className="stack-lg">
          <div className="stack" style={{ maxWidth: 720 }}>
            <h2 className="t-subtitle">Insights Reports</h2>
            <p className="t-p1">Each report uses grouped, anonymized data to answer two questions.</p>
          </div>
          <div className="grid grid-2">
            {REPORTS.map((r) => (
              <div key={r.t} className={`card card-${r.tone}`}>
                <h3 className="t-subheadline">{r.t}</h3>
                <p className="t-p1">{r.who}</p>
                <p className="t-p1-bold">What You Get</p>
                <p className="t-p1">{r.report}</p>
                <p className="t-p1-bold">What It Answers</p>
                {r.q.map((x, i) => (
                  <div key={x} className="row" style={{ gap: 'var(--space-3)', flexWrap: 'nowrap', alignItems: 'flex-start' }}>
                    <span className="step-num t-p1-bold">{i + 1}</span>
                    <p className="t-p1">{x}</p>
                  </div>
                ))}
              </div>
            ))}
          </div>
          <Note>
            The participation threshold is still to be confirmed.
          </Note>
        </div>
      </Section>

      <Section label="Organizations 03 · Invite your residents" tone="gold">
        <div className="stack-lg">
          <h2 className="t-subtitle">Invite Your Residents</h2>
          <div className="grid grid-3">
            {[
              ['Get Your Link', 'We set one up for your neighbourhood.'],
              ['Share It', 'By email, at events, on a poster.'],
              ['Get Your Report', 'Free, once about 3% of residents take part.'],
            ].map(([t, d], i) => (
              <div key={t} className="card">
                <span className="step-num t-p1-bold">{i + 1}</span>
                <h3 className="t-subheadline">{t}</h3>
                <p className="t-p1">{d}</p>
              </div>
            ))}
          </div>
          <Btn primary>Invite Your Residents</Btn>
        </div>
      </Section>

      <Section label="Organizations 04 · Questions organizations ask">
        <div className="stack-lg">
          <h2 className="t-subtitle">Good to Know</h2>
          <div className="grid grid-3">
            <div className="card">
              <h3 className="t-p1-bold">What Do Residents See?</h3>
              <p className="t-p1">
                A copy of their own responses, and grouped responses from others in their neighbourhood to compare.
              </p>
            </div>
            <div className="card">
              <h3 className="t-p1-bold">Who Owns the Data?</h3>
              <p className="t-p1">[To confirm]</p>
            </div>
            <div className="card">
              <h3 className="t-p1-bold">Does It Cost Anything?</h3>
              <p className="t-p1">
                Neighbourhood organizations receive a free annual report when resident participation reaches about 3%.
                Support organizations pay a fee based on their size and financial position.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section label="Organizations 05 · Talk to us, leading to the assessments" tone="gold-solid">
        <div className="closing">
          <div className="stack">
            <h2 className="t-subtitle">Bring the Assessments to Your Neighbourhood</h2>
            <p className="t-p1">Tell us about your organization, or try an assessment yourself first.</p>
          </div>
          <div className="row">
            <Btn to="contact" dark>
              Talk to Us
            </Btn>
            <Btn to="assessments">See the Assessments</Btn>
          </div>
        </div>
        <Note>Two ways forward: talk to someone, or see the assessments first.</Note>
      </Section>
    </>
  );
}

export function Contact() {
  const emails: [string, string, IconName][] = [
    ['General', 'connect@imaginecities.com', 'mail'],
    ['Fundraising', 'funding@imaginecities.com', 'mail'],
    ['People & culture', 'talent@imaginecities.com', 'groups'],
  ];
  return (
    <>
      <Section label="Contact 01 · Intro" tone="azure">
        <div className="stack" style={{ maxWidth: 720 }}>
          <Crumbs items={['Home', 'About Us', 'Contact Us']} />
          <h1 className="t-title-page">Contact Us</h1>
          <p className="t-p1">We’re a small, but mighty virtual team. Here’s how to reach us.</p>
        </div>
      </Section>

      <Section label="Contact 02 · Contact details and social links">
        <div className="grid grid-2">
          <div className="card edge-azure">
            <h2 className="t-subtitle">Email Us</h2>
            {emails.map(([k, v, icon]) => (
              <div key={k} className="row" style={{ gap: 'var(--space-3)', flexWrap: 'nowrap' }}>
                <span style={{ color: 'var(--ic-color-deep-azure)' }}>
                  <Icon name={icon} size={32} />
                </span>
                <div>
                  <p className="t-p1-bold">{k}</p>
                  <p className="t-p1">{v}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="card edge-azure">
            <h2 className="t-subtitle">Follow Us</h2>
            {['[Social network 1]', '[Social network 2]', '[Social network 3]'].map((s) => (
              <div key={s} className="row" style={{ gap: 'var(--space-3)' }}>
                <span style={{ color: 'var(--ic-color-deep-azure)' }}>
                  <Icon name="public" size={32} />
                </span>
                <span className="t-p1">{s}</span>
              </div>
            ))}
            <Note>D23 · Which social accounts to list.</Note>
          </div>
        </div>
      </Section>

      <Section label="Contact 03 · Feedback" tone="green">
        <div className="closing">
          <div className="stack">
            <h2 className="t-subtitle">Tell Us How We’re Doing</h2>
            <p className="t-p1">A five-minute survey. We review feedback every year to set our goals.</p>
          </div>
          <Btn primary>Share Feedback</Btn>
        </div>
        <Note>“Grow with us” stays out for now. The newsletter sign-up lives only in the footer.</Note>
      </Section>
    </>
  );
}
