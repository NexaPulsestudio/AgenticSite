import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { CommunityPage } from './pages/CommunityPage';
import { DocsPage } from './pages/DocsPage';
import { DownloadPage } from './pages/DownloadPage';
import { FaqPage } from './pages/FaqPage';
import { FeaturesPage } from './pages/FeaturesPage';
import { HomePage } from './pages/HomePage';
import { HowItWorksPage } from './pages/HowItWorksPage';
import { ReleasesPage } from './pages/ReleasesPage';
import {
  getRouteTitle,
  parseHashRoute,
  type RouteState,
} from './utils/router';

export default function App() {
  const [route, setRoute] = useState<RouteState>(() =>
    parseHashRoute(window.location.hash),
  );

  useEffect(() => {
    const handleHashChange = () => {
      const nextRoute = parseHashRoute(window.location.hash);
      setRoute(nextRoute);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    document.title = getRouteTitle(route);
  }, [route]);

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
      case 'community':
        return <CommunityPage />;
      case 'home':
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="relative flex min-h-screen flex-col text-[#f4f4f5]">
      <div
        aria-hidden="true"
        className="glossy-backdrop pointer-events-none fixed inset-0 z-0"
      />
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
