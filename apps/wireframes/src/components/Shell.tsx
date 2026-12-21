import type { ReactNode } from 'react';
import { href, type Route } from '../routes';
import { Btn } from './wf';

// Three items only (D27): Assessments is the standalone button,
// and For Organizations and Contact moved to the footer under About Us. The leadership
// certificate stays a sub-page of Education. Login is a future feature, not part of this nav.
const NAV: { to: Route; label: string; match: Route[] }[] = [
  { to: 'education', label: 'Education', match: ['education', 'course', 'guide'] },
  { to: 'research', label: 'Research', match: ['research'] },
  { to: 'about', label: 'About Us', match: ['about', 'organizations', 'contact'] },
];

const ASSESSMENT_ROUTES: Route[] = ['assessments', 'assessment-neighbourhood', 'assessment-second'];

export function Shell({ route, children }: { route: Route; children: ReactNode }) {
  return (
    <div className="frame" data-frame={route}>
      <header className="header">
        <a href={href('home')}>
          <img className="logo" src="/site/logo-black.png" alt="Imagine Cities home" />
        </a>
        <nav className="nav t-p1" aria-label="Main">
          {NAV.map((n) => (
            <a key={n.to} href={href(n.to)} aria-current={n.match.includes(route) ? 'page' : undefined}>
              {n.label}
            </a>
          ))}
        </nav>
        <div className="row" style={{ flexWrap: 'nowrap', gap: 'var(--space-2)' }}>
          {/* The one action that is on every page, desktop and mobile. */}
          <Btn to="assessments" primary current={ASSESSMENT_ROUTES.includes(route)}>
            Take an Assessment
          </Btn>
          <span className="btn t-button menu-btn">Menu</span>
        </div>
      </header>
      <main>{children}</main>
      <Footer />
    </div>
  );
}

function Footer() {
  return (
    <footer className="footer t-small">
      <div className="stack">
        <img className="logo" src="/site/logo-white.png" alt="Imagine Cities" />
        <p className="t-small">A Calgary nonprofit helping neighbourhoods thrive.</p>
        {/* The only newsletter sign-up on the site, so it isn't duplicated on Contact. */}
        <span className="t-small-bold">Newsletter</span>
        <span className="input t-small">Email address</span>
      </div>
      <div>
        <span className="t-small-bold">Assessments</span>
        <a href={href('assessment-second')}>What’s Important to You</a>
        <a href={href('assessment-neighbourhood')}>Neighbourhood Adaptability</a>
      </div>
      <div>
        <span className="t-small-bold">Education &amp; Research</span>
        <a href={href('education')}>Learning guides</a>
        <a href={href('course')}>Leadership certificate</a>
        <a href={href('research')}>Research library</a>
      </div>
      <div>
        <span className="t-small-bold">About Us</span>
        <a href={href('about')}>Our story</a>
        <a href={href('organizations')}>For organizations</a>
        <a href={href('contact')}>Contact us</a>
      </div>
      <div>
        <span className="t-small-bold">Follow</span>
        <a href="#">[Social link 1]</a>
        <a href="#">[Social link 2]</a>
        <a href="#">Privacy</a>
        <a href="#">Terms of use</a>
      </div>
    </footer>
  );
}
