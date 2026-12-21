export const routes = {
  index: { title: 'Wireframe index', path: '(index)' },
  ia: { title: 'Information architecture', path: '(diagram)' },
  home: { title: 'Home', path: '/' },
  assessments: { title: 'Assessments', path: '/assessments' },
  'assessment-neighbourhood': {
    title: 'Neighbourhood Adaptability Assessment',
    path: '/assessments/neighbourhood',
  },
  'assessment-second': { title: 'What’s Important to You (first assessment)', path: '/assessments/[tbd]' },
  education: { title: 'Education', path: '/education' },
  course: { title: 'Adaptive Leadership Certificate', path: '/education/adaptive-leadership-certificate' },
  guide: { title: 'Learning guide', path: '/education/guides/:slug' },
  research: { title: 'Research', path: '/research' },
  organizations: { title: 'For Organizations', path: '/for-organizations' },
  about: { title: 'About Us', path: '/about' },
  contact: { title: 'Contact Us', path: '/contact' },
} as const;

export type Route = keyof typeof routes;

export const href = (r: Route) => (r === 'index' ? '#/' : `#/${r}`);

export function currentRoute(): Route {
  const key = window.location.hash.replace(/^#\/?/, '').split('?')[0];
  return (key in routes ? key : 'index') as Route;
}
