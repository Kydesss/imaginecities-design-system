/**
 * Renders every wireframe to static markup, one `.wf-export` wrapper per page, so the
 * whole set can be converted to editable Figma frames in one pass (scripts/export-html.mjs).
 */
import type { ReactElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { routes, type Route } from './routes';
import { Shell } from './components/Shell';
import { IA } from './pages/IA';
import { Quotes } from './components/Quotes';
import { Home } from './pages/Home';
import { Assessments, AssessmentIntro } from './pages/Assessments';
import { Education, Course, Guide } from './pages/Education';
import { Research } from './pages/Research';
import { About, Organizations, Contact } from './pages/Org';

const PAGES: [Route, () => ReactElement][] = [
  ['home', Home],
  ['assessments', Assessments],
  ['assessment-second', () => <AssessmentIntro second />],
  ['assessment-neighbourhood', () => <AssessmentIntro />],
  ['education', Education],
  ['course', Course],
  ['guide', Guide],
  ['research', Research],
  ['organizations', Organizations],
  ['about', About],
  ['contact', Contact],
];

export function renderAll(): { name: string; html: string }[] {
  const out = [
    {
      name: 'IA — Information architecture',
      html: renderToStaticMarkup(
        <div className="wf-export wf-export-wide">
          <div className="frame" style={{ maxWidth: 1440 }}>
            <IA />
          </div>
        </div>,
      ),
    },
  ];
  PAGES.forEach(([r, Page], i) => {
    const n = String(i + 1).padStart(2, '0');
    out.push({
      name: `${n} ${routes[r].title} — ${routes[r].path}`,
      html: renderToStaticMarkup(
        <div className="wf-export">
          <Shell route={r}>
            <Page />
          </Shell>
        </div>,
      ),
    });
  });
  // The quote cards flip in the browser; Figma gets the second pair as its own frame.
  out.push({
    name: '10b About — quotes, second pair',
    html: renderToStaticMarkup(
      <div className="wf-export">
        <div className="frame">
          <Quotes start={2} />
        </div>
      </div>,
    ),
  });
  return out;
}
