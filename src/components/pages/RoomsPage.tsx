import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { HOTEL_INFO, ROOM_CATEGORIES } from '../../data/hotelData';
import { buildStayFlexiUrl } from '../../utils/booking';
import { BookingBar } from '../BookingBar';
import { ResilientImage } from '../ResilientImage';

interface RoomsPageProps {
  onNavigate: (path: string) => void;
}

type ClimateFilter = 'all' | 'ac' | 'non-ac';

export function RoomsPage({ onNavigate }: RoomsPageProps) {
  const [filter, setFilter] = useState<ClimateFilter>('all');
  const stayFlexiUrl = buildStayFlexiUrl();

  const filteredRooms = ROOM_CATEGORIES.filter((room) =>
    filter === 'all' ? true : room.climate === filter
  );

  const handleNav = (event: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="flex flex-col justify-between gap-5 border-b border-[#E6DFD7] pb-7 md:flex-row md:items-end">
        <div className="max-w-xl">
          <p className="text-sm font-semibold text-[#A61C24]">Rooms & Suites</p>
          <h1 className="mt-1 font-serif text-3xl font-bold tracking-tight text-[#1A1615] sm:text-4xl">
            Clean, Affordable Rooms
          </h1>
          <p className="mt-2.5 text-base text-[#574E4A]">
            Well-maintained A/C and Non-A/C rooms with free Wi-Fi and 24/7 room service.
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter rooms by air conditioning"
          className="inline-flex self-start rounded-lg border border-[#E6DFD7] bg-[#F3EFEA] p-1 md:self-end"
        >
          {(
            [
              { value: 'all', label: 'All Rooms (3)' },
              { value: 'ac', label: 'Air Conditioned (2)' },
              { value: 'non-ac', label: 'Non-A/C (1)' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.value}
              type="button"
              onClick={() => setFilter(tab.value)}
              aria-pressed={filter === tab.value}
              className={`min-h-[40px] rounded-md px-3.5 py-2 text-sm font-medium transition-colors whitespace-nowrap ${
                filter === tab.value
                  ? 'bg-white text-[#A61C24] shadow-sm font-semibold'
                  : 'text-[#574E4A] hover:text-[#1A1615]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 space-y-7">
        {filteredRooms.map((room) => (
          <article
            key={room.slug}
            className="grid grid-cols-1 overflow-hidden rounded-xl border border-[#E6DFD7] bg-white lg:grid-cols-12 lg:items-stretch"
          >
            <div className="aspect-[4/3] bg-[#F3EFEA] lg:col-span-5 lg:aspect-auto">
              <ResilientImage
                src={room.image}
                alt={room.imageAlt}
                fallbackTitle={room.name}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-between p-6 lg:col-span-7">
              <div>
                <p className="text-xs font-medium text-[#9A7438] tabular-nums">
                  {room.climateLabel} · {room.bedConfig} · Max {room.maxGuests} guests
                </p>
                <h2 className="mt-1.5 font-serif text-2xl font-bold text-[#1A1615]">
                  <a
                    href={room.path}
                    onClick={(e) => handleNav(e, room.path)}
                    className="transition-colors hover:text-[#A61C24]"
                  >
                    {room.name}
                  </a>
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#574E4A]">{room.description}</p>

                <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {room.amenities.slice(0, 4).map((amenity) => (
                    <li key={amenity} className="flex items-start gap-2 text-sm text-[#1A1615]">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#A61C24]"
                        aria-hidden="true"
                      />
                      <span>{amenity}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-[#F3EFEA] pt-4">
                <a
                  href={stayFlexiUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-md bg-[#A61C24] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#88141B] whitespace-nowrap"
                >
                  Check Rates on StayFlexi
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={room.path}
                  onClick={(e) => handleNav(e, room.path)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-md border border-[#D8CFC5] bg-[#FAF8F6] px-4 py-2.5 text-sm font-semibold text-[#1A1615] transition-colors hover:border-[#1A1615] whitespace-nowrap"
                >
                  Room Details
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Quick Comparison Table */}
      <section className="mt-12" aria-labelledby="room-compare-heading">
        <h2 id="room-compare-heading" className="font-serif text-xl font-bold text-[#1A1615]">
          Quick Room Comparison
        </h2>
        <div className="mt-4 overflow-x-auto rounded-xl border border-[#E6DFD7] bg-white">
          <table className="w-full min-w-[580px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#E6DFD7] bg-[#FAF8F6]">
                <th scope="col" className="px-4 py-3 font-semibold text-[#1A1615]">
                  Room Type
                </th>
                <th scope="col" className="px-4 py-3 font-semibold text-[#1A1615]">
                  A/C
                </th>
                <th scope="col" className="px-4 py-3 font-semibold text-[#1A1615]">
                  Beds
                </th>
                <th scope="col" className="px-4 py-3 font-semibold text-[#1A1615]">
                  Guests
                </th>
                <th scope="col" className="px-4 py-3 font-semibold text-[#1A1615]">
                  Booking
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F3EFEA] tabular-nums">
              {ROOM_CATEGORIES.map((room) => (
                <tr key={room.slug} className="hover:bg-[#FAF8F6]/70">
                  <th scope="row" className="px-4 py-3.5 font-semibold text-[#1A1615]">
                    <a
                      href={room.path}
                      onClick={(e) => handleNav(e, room.path)}
                      className="hover:text-[#A61C24]"
                    >
                      {room.name}
                    </a>
                  </th>
                  <td className="px-4 py-3.5 text-[#574E4A]">{room.climateLabel}</td>
                  <td className="px-4 py-3.5 text-[#574E4A]">{room.bedConfig}</td>
                  <td className="px-4 py-3.5 text-[#574E4A]">Max {room.maxGuests}</td>
                  <td className="px-4 py-3.5">
                    <a
                      href={stayFlexiUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[#A61C24] hover:underline"
                    >
                      Live Rates
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-[#574E4A]">
          Group bookings available at moderate rates · Call{' '}
          <a href={HOTEL_INFO.primaryPhoneHref} className="font-semibold text-[#A61C24] underline">
            {HOTEL_INFO.primaryPhoneDisplay}
          </a>
        </p>
      </section>

      <div className="mt-12">
        <BookingBar id="rooms-booking" compact />
      </div>
    </div>
  );
}
