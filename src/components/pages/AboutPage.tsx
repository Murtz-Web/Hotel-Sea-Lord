import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { HOTEL_INFO, LANDMARK_DISTANCES } from '../../data/hotelData';
import { buildStayFlexiUrl } from '../../utils/booking';
import { ResilientImage } from '../ResilientImage';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const stayFlexiUrl = buildStayFlexiUrl();

  const handleNav = (event: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold text-[#A61C24]">About Hotel Sea Lord</p>
        <h1 className="mt-1 font-serif text-3xl font-bold tracking-tight text-[#1A1615] sm:text-4xl">
          Service to Feel Well in South Mumbai
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#574E4A]">
          An affordable, welcoming hotel offering traditional Hindustani hospitality right opposite
          C.S.T. Railway Station (Platform 18 Side).
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        <div className="overflow-hidden rounded-xl border border-[#E6DFD7] bg-[#F3EFEA] lg:col-span-7">
          <ResilientImage
            src={HOTEL_INFO.buildingImage}
            alt="Hotel Sea Lord Mumbai building exterior on P. D'Mello Road"
            priority
            className="aspect-[4/3] w-full object-cover"
          />
        </div>

        <div className="space-y-5 lg:col-span-5">
          <p className="text-base leading-relaxed text-[#574E4A]">
            Managed by <strong className="text-[#1A1615]">{HOTEL_INFO.proprietor}</strong>, Hotel
            Sea Lord offers quality, comfort, and convenience for holiday stays, shopping trips, and
            official business visits in Mumbai.
          </p>
          <p className="text-base leading-relaxed text-[#574E4A]">
            Only a 2-minute walk from historic Chhatrapati Shivaji Maharaj Terminus and easily
            connected to Mumbai Airport, we have become a trusted repeat stay for tourists and
            business travellers from across India.
          </p>

          <ul className="space-y-2.5 border-t border-[#E6DFD7] pt-5 text-sm font-medium text-[#1A1615]">
            <li>01. Warm, polite staff & 24/7 room service</li>
            <li>02. Clean A/C & Non-A/C rooms with private balcony options</li>
            <li>03. Accessible rooms & moderate rates for group bookings</li>
          </ul>

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={stayFlexiUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md bg-[#A61C24] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#88141B]"
            >
              Book Online
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="/room-gallery-view/"
              onClick={(e) => handleNav(e, '/room-gallery-view/')}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-[#D8CFC5] px-4 py-2.5 text-sm font-semibold text-[#1A1615] hover:border-[#1A1615]"
            >
              See Rooms
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Nearby Distances */}
      <section className="mt-12 rounded-xl border border-[#E6DFD7] bg-white p-6">
        <h2 className="font-serif text-xl font-bold text-[#1A1615]">Nearby Landmarks</h2>
        <dl className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {LANDMARK_DISTANCES.map((item) => (
            <div key={item.name} className="border-t border-[#E6DFD7] pt-3">
              <dd className="text-sm font-bold text-[#A61C24] tabular-nums">{item.distance}</dd>
              <dt className="mt-1 text-sm font-medium text-[#1A1615]">{item.name}</dt>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
