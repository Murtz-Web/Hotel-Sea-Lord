import { ArrowLeft, ArrowUpRight, Check, Landmark, Phone } from 'lucide-react';
import { HOTEL_INFO, ROOM_CATEGORIES } from '../../data/hotelData';
import { buildStayFlexiUrl } from '../../utils/booking';
import { BookingBar } from '../BookingBar';
import { ResilientImage } from '../ResilientImage';

interface RoomDetailPageProps {
  roomSlug: string;
  onNavigate: (path: string) => void;
}

export function RoomDetailPage({ roomSlug, onNavigate }: RoomDetailPageProps) {
  const room = ROOM_CATEGORIES.find((r) => r.slug === roomSlug) ?? ROOM_CATEGORIES[0];
  const otherRooms = ROOM_CATEGORIES.filter((r) => r.slug !== room.slug);
  const stayFlexiUrl = buildStayFlexiUrl({ roomType: room.slug });

  const handleNav = (event: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      {/* Accessible Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex flex-wrap items-center gap-2 text-sm text-[#574E4A]">
          <li>
            <a
              href="/"
              onClick={(e) => handleNav(e, '/')}
              className="transition-colors hover:text-[#A61C24]"
            >
              Home
            </a>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <a
              href="/room-gallery-view/"
              onClick={(e) => handleNav(e, '/room-gallery-view/')}
              className="transition-colors hover:text-[#A61C24]"
            >
              Rooms & Suites
            </a>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-semibold text-[#1A1615]">
            {room.name}
          </li>
        </ol>
      </nav>

      {/* Main Split */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-7">
          <div className="overflow-hidden rounded-xl border border-[#E6DFD7] bg-[#F3EFEA]">
            <ResilientImage
              src={room.image}
              alt={room.imageAlt}
              fallbackTitle={room.name}
              priority
              className="aspect-[4/3] w-full object-cover"
            />
          </div>

          <div className="mt-8">
            <h2 className="font-serif text-2xl font-semibold text-[#1A1615]">Room Amenities</h2>
            <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {room.amenities.map((amenity) => (
                <li
                  key={amenity}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#1A1615]"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#A61C24]" aria-hidden="true" />
                  <span>{amenity}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-5">
          <p className="text-sm font-medium text-[#9A7438] tabular-nums">
            {room.climateLabel} · {room.bedConfig} · Up to {room.maxGuests} guests
          </p>
          <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#1A1615] sm:text-4xl">
            {room.name}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#574E4A]">{room.description}</p>

          <div className="mt-6 border-y border-[#E6DFD7] py-4">
            <p className="text-xs font-semibold text-[#574E4A]">Key Highlights</p>
            <p className="mt-1.5 text-sm font-medium text-[#1A1615]">
              {room.highlights.join(' · ')}
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={stayFlexiUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-1.5 rounded-md bg-[#A61C24] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#88141B] whitespace-nowrap"
            >
              Reserve on StayFlexi
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={`#booking-${room.slug}`}
              className="inline-flex min-h-[48px] items-center justify-center rounded-md border border-[#1A1615] bg-white px-4 py-3 text-sm font-semibold text-[#1A1615] transition-colors hover:bg-[#1A1615] hover:text-white whitespace-nowrap"
            >
              Choose Dates
            </a>
          </div>

          {/* Direct Bank / Group Reservation Option preserved from original hotelsealord.com */}
          <div className="mt-6 rounded-xl border border-[#E6DFD7] bg-white p-5">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#1A1615]">
              <Landmark className="h-4 w-4 text-[#A61C24]" aria-hidden="true" />
              Direct Desk & Group Reservation Options
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[#574E4A]">
              Book instantly online via StayFlexi below, or confirm group / corporate stays directly
              with our Mumbai desk:
            </p>
            <dl className="mt-3 space-y-1.5 text-sm text-[#1A1615] tabular-nums">
              <div>
                <dt className="inline font-semibold">Bank Deposit: </dt>
                <dd className="inline text-[#574E4A]">
                  {HOTEL_INFO.bankDeposit.bankName} A/C No. {HOTEL_INFO.bankDeposit.accountNumber}
                </dd>
              </div>
              <div>
                <dt className="inline font-semibold">Beneficiary: </dt>
                <dd className="inline text-[#574E4A]">{HOTEL_INFO.bankDeposit.beneficiary}</dd>
              </div>
            </dl>
            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href={HOTEL_INFO.primaryPhoneHref}
                className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#A61C24] hover:underline tabular-nums"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                {HOTEL_INFO.primaryPhoneDisplay}
              </a>
              <span aria-hidden="true" className="text-[#D8CFC5]">
                |
              </span>
              <a
                href={`mailto:${HOTEL_INFO.bookingsEmail}`}
                className="inline-flex min-h-[40px] items-center text-sm font-semibold text-[#A61C24] hover:underline"
              >
                {HOTEL_INFO.bookingsEmail}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Live StayFlexi Booking Bar pre-selected to this room */}
      <div className="mt-12">
        <BookingBar id={`booking-${room.slug}`} defaultRoomSlug={room.slug} compact />
      </div>

      {/* Other Rooms */}
      <section className="mt-14 border-t border-[#E6DFD7] pt-10" aria-labelledby="other-rooms-title">
        <div className="flex items-center justify-between gap-4">
          <h2 id="other-rooms-title" className="font-serif text-2xl font-semibold text-[#1A1615]">
            Explore Other Room Categories
          </h2>
          <a
            href="/room-gallery-view/"
            onClick={(e) => handleNav(e, '/room-gallery-view/')}
            className="inline-flex items-center gap-1 text-sm font-semibold text-[#A61C24] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All Rooms
          </a>
        </div>
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {otherRooms.map((other) => (
            <a
              key={other.slug}
              href={other.path}
              onClick={(e) => handleNav(e, other.path)}
              className="group flex items-center gap-4 rounded-xl border border-[#E6DFD7] bg-white p-4 transition-colors hover:border-[#A61C24]"
            >
              <div className="h-20 w-24 shrink-0 overflow-hidden rounded-lg bg-[#F3EFEA]">
                <ResilientImage
                  src={other.image}
                  alt={other.imageAlt}
                  fallbackTitle={other.name}
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <p className="text-xs text-[#574E4A]">{other.climateLabel}</p>
                <h3 className="mt-0.5 font-serif text-lg font-semibold text-[#1A1615] group-hover:text-[#A61C24]">
                  {other.name}
                </h3>
                <p className="mt-1 text-xs text-[#574E4A]">{other.bedConfig}</p>
              </div>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
