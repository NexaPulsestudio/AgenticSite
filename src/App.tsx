import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { DocsPage } from './pages/DocsPage';
import { DownloadPage } from './pages/DownloadPage';
import { ErrorPage } from './pages/ErrorPage';
import { FaqPage } from './pages/FaqPage';
import { FeaturesPage } from './pages/FeaturesPage';
import { HomePage } from './pages/HomePage';
import { HowItWorksPage } from './pages/HowItWorksPage';
import { ReleasesPage } from './pages/ReleasesPage';
import { DOC_ARTICLES } from './data/documentation';
import {
  getRouteTitle,
  parsePathRoute,
  type RouteState,
} from './utils/router';

interface AppProps {
  initialRoute?: RouteState;
}

export default function App({ initialRoute }: AppProps) {
  const [route, setRoute] = useState<RouteState>(() =>
    initialRoute ??
    (typeof window !== 'undefined'
      ? parsePathRoute(window.location.pathname)
      : { page: 'home' }),
  );

  useEffect(() => {
    const handlePopState = () => {
      setRoute(parsePathRoute(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    document.title = getRouteTitle(route);
  }, [route]);

  const invalidDoc =
    route.page === 'docs' &&
    Boolean(route.docSlug) &&
    !DOC_ARTICLES.some((article) => article.slug === route.docSlug);

  if (route.page === 'error' || invalidDoc) {
    return <ErrorPage code={invalidDoc ? 404 : route.errorCode ?? 404} />;
  }

  const renderPage = () => {
    switch (route.page) {
      case 'features':
        return <FeaturesPage />;
      case 'how-it-works':
        return <HowItWorksPage />;
      case 'docs':
        return <DocsPage docSlug={route.docSlug} />;
      case 'download':
        return <DownloadPage />;
      case 'releases':
        return <ReleasesPage />;
      case 'faq':
        return <FaqPage />;
      case 'home':
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="site-grid relative flex min-h-screen flex-col text-[#f4f4f5]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[#f4f4f5] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#0d0d0e]"
      >
        Skip to main content
      </a>
      <Navbar currentPage={route.page} />
      <main id="main-content" className="relative z-10 flex-1">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
}
