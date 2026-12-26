import { createRoot, hydrateRoot } from 'react-dom/client';
import App, { type PublicRouteComponents } from './App.tsx';
import {
  getRedirectTarget,
  getRouteByPath,
  normalizePathname,
} from './seo/routes';
import './index.css';

async function loadPublicComponentsForPath(
  pathname: string
): Promise<PublicRouteComponents> {
  const redirect = getRedirectTarget(pathname);
  const cleanPath = redirect || normalizePathname(pathname);
  const route = getRouteByPath(cleanPath);

  if (!route) {
    const { NotFoundView } = await import('./components/NotFoundView');
    return { NotFoundView };
  }

  if (route.kind === 'home') {
    return {};
  }

  if (route.kind === 'course-detail') {
    const { CourseDetailPage } = await import('./components/CourseDetailPage');
    return { CourseDetailPage };
  }

  if (route.kind === 'blog-article') {
    const { BlogArticlePage } = await import('./components/BlogArticlePage');
    return { BlogArticlePage };
  }

  if (route.kind === 'policy') {
    const { PolicyPage } = await import('./components/PolicyPage');
    return { PolicyPage };
  }

  if (route.key === 'about' || route.key === 'how-it-works') {
    const [{ AcademySections }, { TrustSections }] = await Promise.all([
      import('./components/AcademySections'),
      import('./components/TrustSections'),
    ]);
    return { AcademySections, TrustSections };
  }

  if (
    route.key === 'teachers' ||
    route.key === 'testimonials' ||
    route.key === 'faq'
  ) {
    const { TrustSections } = await import('./components/TrustSections');
    return { TrustSections };
  }

  const { AcademySections } = await import('./components/AcademySections');
  return { AcademySections };
}

const rootEl = document.getElementById('root')!;

if (rootEl.firstElementChild) {
  void loadPublicComponentsForPath(window.location.pathname).then(
    (publicComponents) => {
      hydrateRoot(rootEl, <App publicComponents={publicComponents} />);
    }
  );
} else {
  createRoot(rootEl).render(<App />);
}
