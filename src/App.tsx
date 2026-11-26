import { useCallback, useEffect, useMemo, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { AboutPage } from './components/pages/AboutPage';
import { ConferencePage } from './components/pages/ConferencePage';
import { ContactPage } from './components/pages/ContactPage';
import { GalleryPage } from './components/pages/GalleryPage';
import { HomePage } from './components/pages/HomePage';
import { RoomDetailPage } from './components/pages/RoomDetailPage';
import { RoomsPage } from './components/pages/RoomsPage';
import { ServicesPage } from './components/pages/ServicesPage';
import { resolveRoute } from './utils/routes';

export default function App() {
  const [pathname, setPathname] = useState<string>(() => window.location.pathname || '/');
  const [contactPreset, setContactPreset] = useState<string | undefined>(undefined);

  const route = useMemo(() => resolveRoute(pathname), [pathname]);

  // Keep browser history back/forward buttons in sync
  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname || '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Dynamically update document SEO metadata on every route transition
  useEffect(() => {
    document.title = route.title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', route.description);
    }

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', route.title);
    }

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) {
      ogDesc.setAttribute('content', route.description);
    }

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute('href', `https://hotelsealord.com${route.canonicalPath}`);
    }
  }, [route]);

  const navigate = useCallback((nextPath: string, inquiryPreset?: string) => {
    if (inquiryPreset) {
      setContactPreset(inquiryPreset);
    } else if (!nextPath.startsWith('/contact')) {
      setContactPreset(undefined);
    }

    if (nextPath !== window.location.pathname) {
      window.history.pushState({}, '', nextPath);
    }
    setPathname(nextPath);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const renderPage = () => {
    switch (route.id) {
      case 'home':
        return <HomePage onNavigate={navigate} />;
      case 'about':
        return <AboutPage onNavigate={navigate} />;
      case 'services':
        return <ServicesPage onNavigate={navigate} />;
      case 'rooms':
        return <RoomsPage onNavigate={navigate} />;
      case 'room-detail':
        return <RoomDetailPage roomSlug={route.roomSlug ?? 'deluxe-a-c-room'} onNavigate={navigate} />;
      case 'conference':
        return <ConferencePage onNavigate={navigate} />;
      case 'gallery':
        return <GalleryPage />;
      case 'contact':
        return <ContactPage initialInquiryType={contactPreset} />;
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF8F6] text-[#1A1615]">
      <Header currentRoute={route.id} onNavigate={navigate} />
      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        {renderPage()}
      </main>
      <Footer onNavigate={navigate} />
    </div>
  );
}
