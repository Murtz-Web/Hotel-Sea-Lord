import { ArrowRight, ArrowUpRight, MapPin, Phone } from 'lucide-react';
import {
  GUEST_REVIEWS,
  HOTEL_INFO,
  LANDMARK_DISTANCES,
  ROOM_CATEGORIES,
} from '../../data/hotelData';
import { buildStayFlexiUrl } from '../../utils/booking';
import { BookingBar } from '../BookingBar';
import { ResilientImage } from '../ResilientImage';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const stayFlexiUrl = buildStayFlexiUrl();

  const handleNav = (event: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <div>
      {/* 1. Clean Photo-Led Hero */}
      <section className="relative overflow-hidden bg-[#1B1213] text-white">
        <div className="absolute inset-0">
          <ResilientImage
            src={HOTEL_INFO.heroImage}
            alt="Hotel Sea Lord Mumbai entrance on P. D'Mello Road opposite CSMT Platform 18"
            className="h-full w-full object-cover object-center"
            priority
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[#1A1011]/70 md:bg-transparent md:bg-gradient-to-r md:from-[#1A1011]/92 md:via-[#1A1011]/72 md:to-[#1A1011]/35"
          />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 pb-24 pt-16 sm:px-6 sm:pb-28 sm:pt-24 lg:px-8 lg:pb-32 lg:pt-28">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#E8C58E]">
              Opp. C.S.T. Railway Station (Platform 18) · South Mumbai
            </p>
            <h1 className="mt-3 font-serif text-[clamp(2.25rem,4.4vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-white">
              Affordable Comfort in the Heart of Mumbai
            </h1>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-[#F3EFEA] sm:text-lg">
              Traditional Hindustani hospitality, clean A/C & Non-A/C rooms, and 24/7 room
              service—just a 2-minute walk from CSMT.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href="#home-booking"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md bg-[#A61C24] px-6 py-3 text-base font-semibold text-white transition-colors duration-150 hover:bg-[#88141B] whitespace-nowrap"
              >
                Check Room Rates
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={HOTEL_INFO.primaryPhoneHref}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md border border-white/35 bg-black/30 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors duration-150 hover:bg-black/50 whitespace-nowrap tabular-nums"
              >
                <Phone className="h-4 w-4 text-[#E8C58E]" aria-hidden="true" />
                {HOTEL_INFO.primaryPhoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. StayFlexi Direct Booking Strip */}
      <div className="relative z-10 mx-auto -mt-12 max-w-6xl px-4 sm:px-6 lg:px-8">
        <BookingBar id="home-booking" />
      </div>

      {/* 3. Rooms Showcase (Visual-First, Light Copy) */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-18 lg:px-8">
        <div className="flex flex-col justify-between gap-3 border-b border-[#E6DFD7] pb-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold text-[#A61C24]">Rooms & Suites</p>
            <h2 className="mt-1 font-serif text-3xl font-bold tracking-tight text-[#1A1615]">
              Clean, Comfortable Rooms for Every Budget
            </h2>
          </div>
          <a
            href="/room-gallery-view/"
            onClick={(e) => handleNav(e, '/room-gallery-view/')}
            className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#A61C24] transition-colors hover:text-[#88141B] whitespace-nowrap"
          >
            Compare Rooms
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-3">
          {ROOM_CATEGORIES.map((room) => (
            <article
              key={room.slug}
              className="group flex flex-col overflow-hidden rounded-xl border border-[#E6DFD7] bg-white transition-transform duration-200 hover:-translate-y-0.5"
            >
              <a
                href={room.path}
                onClick={(e) => handleNav(e, room.path)}
                className="block aspect-[4/3] overflow-hidden bg-[#F3EFEA]"
              >
                <ResilientImage
                  src={room.image}
                  alt={room.imageAlt}
                  fallbackTitle={room.name}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </a>

              <div className="flex flex-1 flex-col p-5">
                <p className="truncate text-xs font-medium text-[#574E4A] tabular-nums">
                  <span>{room.climate === 'ac' ? 'Air Conditioned' : 'Non-A/C'}</span>
                  <span aria-hidden="true" className="mx-1.5">
                    ·
                  </span>
                  <span>{room.bedConfig}</span>
                  <span aria-hidden="true" className="mx-1.5">
                    ·
                  </span>
                  <span>Max {room.maxGuests}</span>
                </p>

                <h3 className="mt-1.5 font-serif text-xl font-bold text-[#1A1615]">
                  <a
                    href={room.path}
                    onClick={(e) => handleNav(e, room.path)}
                    className="transition-colors hover:text-[#A61C24]"
                  >
                    {room.name}
                  </a>
                </h3>

                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#574E4A]">{room.summary}</p>

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#F3EFEA] pt-4">
                  <a
                    href={room.path}
                    onClick={(e) => handleNav(e, room.path)}
                    className="inline-flex min-h-[40px] items-center gap-1 text-sm font-semibold text-[#1A1615] transition-colors hover:text-[#A61C24]"
                  >
                    Details
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href={stayFlexiUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1 rounded-md bg-[#FDF3F3] px-3.5 py-2 text-sm font-semibold text-[#A61C24] transition-colors hover:bg-[#A61C24] hover:text-white whitespace-nowrap"
                  >
                    Book Now
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4. Ideal Location + Guest Impressions (Concise, Scannable) */}
      <section className="border-y border-[#E6DFD7] bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-6">
              <p className="text-sm font-semibold text-[#A61C24]">Ideal Location</p>
              <h2 className="mt-1 font-serif text-3xl font-bold tracking-tight text-[#1A1615]">
                Right Across from CSMT Station
              </h2>
              <p className="mt-3 text-base text-[#574E4A]">
                Convenient for tourists and business travellers arriving by train or by air.
              </p>

              <dl className="mt-6 divide-y divide-[#E6DFD7] border-y border-[#E6DFD7]">
                {LANDMARK_DISTANCES.map((item) => (
                  <div key={item.name} className="flex items-center justify-between gap-4 py-3">
                    <dt className="text-sm font-medium text-[#1A1615]">{item.name}</dt>
                    <dd className="shrink-0 text-sm font-semibold text-[#A61C24] tabular-nums">
                      {item.distance}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <a
                  href={HOTEL_INFO.mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#D8CFC5] bg-[#FAF8F6] px-4 py-2 text-sm font-semibold text-[#1A1615] transition-colors hover:border-[#A61C24] hover:text-[#A61C24]"
                >
                  <MapPin className="h-4 w-4 text-[#A61C24]" aria-hidden="true" />
                  Google Maps
                </a>
                <a
                  href="/about-us/"
                  onClick={(e) => handleNav(e, '/about-us/')}
                  className="inline-flex min-h-[44px] items-center gap-1 text-sm font-semibold text-[#A61C24] hover:text-[#88141B]"
                >
                  About Hotel Sea Lord
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-xl border border-[#E6DFD7] bg-[#FAF8F6] p-6 sm:p-7">
                <p className="text-sm font-semibold text-[#9A7438]">Guest Reviews</p>
                <h3 className="mt-1 font-serif text-2xl font-bold text-[#1A1615]">
                  What Our Guests Say
                </h3>

                <div className="mt-5 space-y-5 divide-y divide-[#E6DFD7]">
                  {GUEST_REVIEWS.map((review, index) => (
                    <blockquote key={review.id} className={index === 0 ? '' : 'pt-5'}>
                      <p className="text-sm leading-relaxed text-[#1A1615] sm:text-base">
                        “{review.quote}”
                      </p>
                      <footer className="mt-2 text-xs font-semibold text-[#574E4A]">
                        — {review.author}
                      </footer>
                    </blockquote>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Compact Two-Card Visual Feature: Services & Conference */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-18 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <article className="overflow-hidden rounded-xl border border-[#E6DFD7] bg-white">
            <div className="aspect-[16/10] bg-[#F3EFEA]">
              <ResilientImage
                src={HOTEL_INFO.receptionImage}
                alt="Hotel Sea Lord 24-hour reception desk in South Mumbai"
                fallbackTitle="Service to Feel Well"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-6">
              <p className="text-xs font-semibold text-[#A61C24]">01. Service to Feel Well</p>
              <h2 className="mt-1 font-serif text-2xl font-bold text-[#1A1615]">
                24/7 Hospitality & Dining
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#574E4A]">
                24-hour room service, open-air Indian & Chinese restaurant, separate group kitchens,
                free Wi-Fi, travel desk, and car parking.
              </p>
              <a
                href="/services/"
                onClick={(e) => handleNav(e, '/services/')}
                className="mt-4 inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#A61C24] hover:text-[#88141B]"
              >
                View All Services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </article>

          <article className="overflow-hidden rounded-xl border border-[#E6DFD7] bg-white">
            <div className="aspect-[16/10] bg-[#F3EFEA]">
              <ResilientImage
                src={HOTEL_INFO.conferenceImage}
                alt="Hotel Sea Lord conference and meeting room set with white linens and red chairs"
                fallbackTitle="Banquet & Conference"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-6">
              <p className="text-xs font-semibold text-[#A61C24]">02. Meetings & Events</p>
              <h2 className="mt-1 font-serif text-2xl font-bold text-[#1A1615]">
                Banquet & Conference Hall
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#574E4A]">
                Flexible meeting rooms, 24-hour Business Centre, AV equipment, Wi-Fi, and in-house
                catering in a peaceful city-centre setting.
              </p>
              <a
                href="/banquet-conference/"
                onClick={(e) => handleNav(e, '/banquet-conference/')}
                className="mt-4 inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#A61C24] hover:text-[#88141B]"
              >
                Explore Conference Hall
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </article>
        </div>
      </section>

      {/* 6. Simple Direct Booking / Group Call Strip */}
      <section className="border-t border-[#E6DFD7] bg-[#F3EFEA] py-12">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-5 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div>
            <h2 className="font-serif text-2xl font-bold text-[#1A1615]">
              Group Bookings & Direct Enquiries
            </h2>
            <p className="mt-1 text-sm text-[#574E4A]">
              Moderate rates for groups, accessible rooms, and separate group kitchens available on
              request.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={stayFlexiUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-md bg-[#A61C24] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#88141B] whitespace-nowrap"
            >
              Book on StayFlexi
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="/contact-us/"
              onClick={(e) => handleNav(e, '/contact-us/')}
              className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#1A1615] bg-white px-5 py-2.5 text-sm font-semibold text-[#1A1615] transition-colors hover:bg-[#1A1615] hover:text-white whitespace-nowrap"
            >
              Contact Desk
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
