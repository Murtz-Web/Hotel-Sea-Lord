import { ArrowRight, ArrowUpRight, Check, Phone } from 'lucide-react';
import { HOTEL_INFO, HOTEL_SERVICES } from '../../data/hotelData';
import { buildStayFlexiUrl } from '../../utils/booking';
import { ResilientImage } from '../ResilientImage';

interface ServicesPageProps {
  onNavigate: (path: string) => void;
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  const stayFlexiUrl = buildStayFlexiUrl();

  const handleNav = (event: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold text-[#A61C24]">Services & Facilities</p>
        <h1 className="mt-1 font-serif text-3xl font-bold tracking-tight text-[#1A1615] sm:text-4xl">
          Service to Feel Well
        </h1>
        <p className="mt-2.5 text-base text-[#574E4A]">
          Everything you need for a comfortable stay in Mumbai—available on a single call.
        </p>
      </div>

      {/* Real Reception Photo Banner */}
      <div className="mt-8 grid grid-cols-1 gap-6 overflow-hidden rounded-xl border border-[#E6DFD7] bg-white lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6">
          <ResilientImage
            src={HOTEL_INFO.receptionImage}
            alt="Hotel Sea Lord 24-hour reception counter in South Mumbai"
            priority
            className="aspect-[16/10] w-full object-cover"
          />
        </div>
        <div className="p-6 lg:col-span-6">
          <h2 className="font-serif text-2xl font-bold text-[#1A1615]">
            24/7 Front Desk & Group Facilities
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#574E4A]">
            Our housekeeping and reception teams operate round the clock. Travelling in a group?
            Ask about our separate group kitchens, car parking, and driver stay.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href="/contact-us/"
              onClick={(e) => handleNav(e, '/contact-us/')}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md bg-[#A61C24] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#88141B]"
            >
              Group Enquiry
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={HOTEL_INFO.primaryPhoneHref}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-[#D8CFC5] px-4 py-2.5 text-sm font-semibold text-[#1A1615] hover:border-[#1A1615] tabular-nums"
            >
              <Phone className="h-4 w-4 text-[#A61C24]" aria-hidden="true" />
              {HOTEL_INFO.primaryPhoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* Clean 3-Group Checklist */}
      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
        {HOTEL_SERVICES.map((group) => (
          <section
            key={group.number}
            className="rounded-xl border border-[#E6DFD7] bg-white p-6"
          >
            <p className="text-xs font-semibold text-[#9A7438] tabular-nums">{group.number}.</p>
            <h2 className="mt-1 font-serif text-xl font-bold text-[#1A1615]">{group.title}</h2>
            <ul className="mt-4 space-y-2.5">
              {group.items.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[#574E4A]">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#A61C24]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#E6DFD7] bg-[#F3EFEA] p-6">
        <p className="font-serif text-lg font-bold text-[#1A1615]">
          Ready to book your stay near CSMT?
        </p>
        <a
          href={stayFlexiUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md bg-[#A61C24] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#88141B]"
        >
          Book on StayFlexi
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
