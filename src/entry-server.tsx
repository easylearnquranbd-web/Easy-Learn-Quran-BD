import { renderToString } from 'react-dom/server';
import App, { type PublicRouteComponents } from './App';
import { AcademySections } from './components/AcademySections';
import { BlogArticlePage } from './components/BlogArticlePage';
import { CourseDetailPage } from './components/CourseDetailPage';
import { NotFoundView } from './components/NotFoundView';
import { PolicyPage } from './components/PolicyPage';
import { TrustSections } from './components/TrustSections';

export { PUBLIC_ROUTES } from './seo/routes';
export { injectRouteSeoHtml } from './seo/staticHtml';

const SSR_PUBLIC_COMPONENTS: PublicRouteComponents = {
  CourseDetailPage,
  BlogArticlePage,
  PolicyPage,
  AcademySections,
  TrustSections,
  NotFoundView,
};

/**
 * Synchronously renders a public route to static HTML for SEO prerendering.
 * Private modals/dashboards (AdminDashboard, PortalModal, AuthModal,
 * LiveClassroomModal) remain strictly client-side lazy chunks and are never
 * rendered or imported here.
 */
export function renderRoute(urlPath: string): string {
  return renderToString(
    <App initialPath={urlPath} publicComponents={SSR_PUBLIC_COMPONENTS} />
  );
}
