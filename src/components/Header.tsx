import { useEffect, useRef, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { HOTEL_INFO } from '../data/hotelData';
import { buildStayFlexiUrl } from '../utils/booking';
import type { RouteId } from '../utils/routes';

interface HeaderProps {
  currentRoute: RouteId;
  onNavigate: (path: string) => void;
}

const PRIMARY_NAV = [
  { id: 'rooms' as const, label: 'Rooms', href: '/room-gallery-view/' },
  { id: 'services' as const, label: 'Services', href: '/services/' },
  { id: 'conference' as const, label: 'Conference', href: '/banquet-conference/' },
  { id: 'gallery' as const, label: 'Gallery', href: '/gallery-masonry/' },
  { id: 'contact' as const, label: 'Contact', href: '/contact-us/' },
];

export function Header({ currentRoute, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const stayFlexiUrl = buildStayFlexiUrl();

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = (event: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-[#A61C24] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
      >
        Skip to main content
      </a>

      <header className="sticky top-0 z-40 border-b border-[#E6DFD7] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="font-serif text-xl font-bold tracking-tight text-[#1A1615] transition-colors duration-150 hover:text-[#A61C24] whitespace-nowrap shrink-0 sm:text-2xl"
          >
            Hotel Sea Lord
          </a>

          {/* Zone 2: 5 Concise Single-Line Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#574E4A]"
          >
            {PRIMARY_NAV.map((item) => {
              const isActive =
                currentRoute === item.id ||
                (item.id === 'rooms' && currentRoute === 'room-detail');
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className={`relative py-1 transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-[#A61C24] font-semibold after:absolute after:right-0 after:bottom-0 after:left-0 after:h-0.5 after:bg-[#A61C24]'
                      : 'hover:text-[#1A1615]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={stayFlexiUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center justify-center rounded-md bg-[#A61C24] px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#88141B] whitespace-nowrap shrink-0"
            >
              Book Now
            </a>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#E6DFD7] text-[#1A1615] transition-colors duration-150 hover:bg-[#F3EFEA] md:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Accessible Mobile Navigation Panel */}
        {mobileOpen && (
          <nav
            id="mobile-navigation-drawer"
            aria-label="Mobile navigation"
            className="border-t border-[#E6DFD7] bg-white px-4 pb-6 pt-3 shadow-lg md:hidden"
          >
            <ul className="flex flex-col divide-y divide-[#F3EFEA]">
              <li>
                <a
                  href="/"
                  aria-current={currentRoute === 'home' ? 'page' : undefined}
                  onClick={(e) => handleLinkClick(e, '/')}
                  className={`flex min-h-[48px] items-center text-base font-medium ${
                    currentRoute === 'home' ? 'text-[#A61C24] font-semibold' : 'text-[#1A1615]'
                  }`}
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/about-us/"
                  aria-current={currentRoute === 'about' ? 'page' : undefined}
                  onClick={(e) => handleLinkClick(e, '/about-us/')}
                  className={`flex min-h-[48px] items-center text-base font-medium ${
                    currentRoute === 'about' ? 'text-[#A61C24] font-semibold' : 'text-[#1A1615]'
                  }`}
                >
                  About Us
                </a>
              </li>
              {PRIMARY_NAV.map((item) => {
                const isActive =
                  currentRoute === item.id ||
                  (item.id === 'rooms' && currentRoute === 'room-detail');
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      aria-current={isActive ? 'page' : undefined}
                      onClick={(e) => handleLinkClick(e, item.href)}
                      className={`flex min-h-[48px] items-center text-base font-medium ${
                        isActive ? 'text-[#A61C24] font-semibold' : 'text-[#1A1615]'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="mt-4 flex flex-col gap-3 border-t border-[#E6DFD7] pt-4">
              <a
                href={HOTEL_INFO.primaryPhoneHref}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[#E6DFD7] bg-[#FAF8F6] px-4 py-2.5 text-sm font-semibold text-[#1A1615] tabular-nums"
              >
                <Phone className="h-4 w-4 text-[#A61C24]" aria-hidden="true" />
                Call Reception: {HOTEL_INFO.primaryPhoneDisplay}
              </a>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
