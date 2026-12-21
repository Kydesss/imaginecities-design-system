import { href, routes, type Route } from '../routes';
import { Note, Section } from '../components/wf';

const PAGES: Route[] = [
  'home',
  'assessments',
  'assessment-second',
  'assessment-neighbourhood',
  'education',
  'course',
  'guide',
  'research',
  'organizations',
  'about',
  'contact',
];

export function Index() {
  return (
    <div className="frame">
      <Section label="Imagine Cities website redesign · prototype">
        <div className="stack-lg">
          <h1 className="t-title-page">Website Redesign Prototype</h1>
          <p className="t-p1" style={{ maxWidth: 760 }}>
            The redesign in brand colour, with photos and logos reused from the current site. Copy is a draft, and anything in [brackets] is still to be confirmed. “Show review notes” brings back
            the section labels and the open decisions (D#).
          </p>
          <div className="row">
            <a className="btn t-button btn-primary" href={href('ia')}>
              Information Architecture
            </a>
          </div>
          <table className="compare t-p1">
            <thead>
              <tr>
                <th className="t-p1-bold">Page</th>
                <th className="t-p1-bold">Proposed URL</th>
              </tr>
            </thead>
            <tbody>
              {PAGES.map((p) => (
                <tr key={p}>
                  <td>
                    <a href={href(p)}>{routes[p].title}</a>
                  </td>
                  <td>{routes[p].path}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <Note>Desktop frames are 1200px wide to match the existing Figma designs. Pages reflow below 720px.</Note>
        </div>
      </Section>
    </div>
  );
}
