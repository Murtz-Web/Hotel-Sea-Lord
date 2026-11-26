import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { HOTEL_INFO, ROOM_CATEGORIES } from '../data/hotelData';
import { buildStayFlexiUrl } from '../utils/booking';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const stayFlexiUrl = buildStayFlexiUrl();

  const handleNav = (event: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="border-t border-[#2E1E20] bg-[#1B1213] text-[#F3EFEA]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Address */}
          <div className="lg:col-span-4">
            <a
              href="/"
              onClick={(e) => handleNav(e, '/')}
              className="font-serif text-2xl font-semibold tracking-tight text-white"
            >
              {HOTEL_INFO.name}
            </a>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#D8CFC8]">
              Traditional Hindustani hospitality and affordable comfort opposite CSMT, Mumbai since{' '}
              {HOTEL_INFO.establishedYear}.
            </p>
            <address className="mt-5 flex items-start gap-2.5 not-italic text-sm leading-relaxed text-[#E6DFD7]">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#D4A76A]" aria-hidden="true" />
              <span>
                {HOTEL_INFO.addressLine1}
                <br />
                {HOTEL_INFO.addressLine2}
                <br />
                {HOTEL_INFO.cityPostal}
              </span>
            </address>
          </div>

          {/* Preserved Site Navigation Links */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-base font-semibold text-white">Explore</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#D8CFC8]">
              {[
                { label: 'Home', href: '/' },
                { label: 'About Us', href: '/about-us/' },
                { label: 'Services & Amenities', href: '/services/' },
                { label: 'Rooms & Suites', href: '/room-gallery-view/' },
                { label: 'Banquet & Conference', href: '/banquet-conference/' },
                { label: 'Photo Gallery', href: '/gallery-masonry/' },
                { label: 'Contact & Directions', href: '/contact-us/' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNav(e, link.href)}
                    className="inline-block py-0.5 transition-colors duration-150 hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Preserved Canonical Room URLs */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-base font-semibold text-white">Accommodations</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#D8CFC8]">
              {ROOM_CATEGORIES.map((room) => (
                <li key={room.slug}>
                  <a
                    href={room.path}
                    onClick={(e) => handleNav(e, room.path)}
                    className="inline-block py-0.5 transition-colors duration-150 hover:text-white"
                  >
                    {room.name}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href={stayFlexiUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#E8B878] transition-colors hover:text-white"
                >
                  StayFlexi Booking
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Reservations Desk */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-base font-semibold text-white">Reservations Desk</h3>
            <ul className="mt-4 space-y-3 text-sm text-[#D8CFC8] tabular-nums">
              <li>
                <a
                  href={HOTEL_INFO.primaryPhoneHref}
                  className="inline-flex items-center gap-2 transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#D4A76A]" aria-hidden="true" />
                  {HOTEL_INFO.primaryPhoneDisplay} (24/7 Booking)
                </a>
              </li>
              <li>
                <a
                  href={HOTEL_INFO.receptionPhoneHref}
                  className="inline-flex items-center gap-2 transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#D4A76A]" aria-hidden="true" />
                  {HOTEL_INFO.receptionPhoneDisplay} (Reception)
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${HOTEL_INFO.primaryEmail}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#D4A76A]" aria-hidden="true" />
                  {HOTEL_INFO.primaryEmail}
                </a>
              </li>
              <li className="text-xs text-[#B5AAA2]">
                Landlines: {HOTEL_INFO.landlines.map((l) => l.display).join(' / ')}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#B5AAA2] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {HOTEL_INFO.name} · Proprietor: {HOTEL_INFO.proprietor} All
            rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a
              href={HOTEL_INFO.mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white"
            >
              Google Maps Directions
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="/contact-us/"
              onClick={(e) => handleNav(e, '/contact-us/')}
              className="transition-colors hover:text-white"
            >
              Group Enquiries
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
