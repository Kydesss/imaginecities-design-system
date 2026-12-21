import { StrictMode, useEffect, useState, type ReactElement } from 'react';
import { createRoot } from 'react-dom/client';
import './tokens.css';
import './wireframe.css';
import { currentRoute, type Route } from './routes';
import { Shell } from './components/Shell';
import { Index } from './pages/Index';
import { IA } from './pages/IA';
import { Home } from './pages/Home';
import { Assessments, AssessmentIntro } from './pages/Assessments';
import { Education, Course, Guide } from './pages/Education';
import { Research } from './pages/Research';
import { About, Organizations, Contact } from './pages/Org';

const PAGES: Partial<Record<Route, () => ReactElement>> = {
  home: Home,
  assessments: Assessments,
  'assessment-neighbourhood': () => <AssessmentIntro />,
  'assessment-second': () => <AssessmentIntro second />,
  education: Education,
  course: Course,
  guide: Guide,
  research: Research,
  about: About,
  organizations: Organizations,
  contact: Contact,
};

function App() {
  const [route, setRoute] = useState<Route>(currentRoute());
  useEffect(() => {
    const onHash = () => {
      setRoute(currentRoute());
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  if (route === 'index') return <Index />;
  if (route === 'ia')
    return (
      <div className="frame" style={{ maxWidth: 1440 }}>
        <IA />
      </div>
    );
  const Page = PAGES[route]!;
  return (
    <Shell route={route}>
      <Page />
    </Shell>
  );
}

/** Shows or hides section labels, decision notes and the fold line. Off, so the design reads clean. */
function NotesToggle() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    document.documentElement.dataset.notes = on ? 'on' : 'off';
  }, [on]);
  return (
    <button type="button" className="notes-toggle t-small-bold" aria-pressed={on} onClick={() => setOn(!on)}>
      {on ? 'Hide review notes' : 'Show review notes'}
    </button>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
    <NotesToggle />
  </StrictMode>,
);
