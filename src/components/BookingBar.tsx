import { useMemo, useState } from 'react';
import { ArrowUpRight, Calendar, CheckCircle2, Phone, Users } from 'lucide-react';
import { HOTEL_INFO, ROOM_CATEGORIES } from '../data/hotelData';
import {
  buildStayFlexiUrl,
  formatReadableDate,
  getDefaultBookingDates,
  validateBookingInput,
} from '../utils/booking';

interface BookingBarProps {
  defaultRoomSlug?: string;
  compact?: boolean;
  id?: string;
}

export function BookingBar({ defaultRoomSlug = 'any', compact = false, id = 'book-stay' }: BookingBarProps) {
  const defaults = useMemo(() => getDefaultBookingDates(), []);
  const [checkIn, setCheckIn] = useState(defaults.checkIn);
  const [checkOut, setCheckOut] = useState(defaults.checkOut);
  const [guests, setGuests] = useState(2);
  const [roomType, setRoomType] = useState(defaultRoomSlug);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const validation = useMemo(
    () => validateBookingInput({ checkIn, checkOut, guests, roomType }),
    [checkIn, checkOut, guests, roomType]
  );

  const stayFlexiUrl = useMemo(
    () =>
      buildStayFlexiUrl({
        checkIn,
        checkOut,
        guests,
        roomType,
      }),
    [checkIn, checkOut, guests, roomType]
  );

  const selectedRoomLabel =
    roomType === 'any'
      ? 'All Room Categories'
      : ROOM_CATEGORIES.find((r) => r.slug === roomType)?.name ?? 'All Room Categories';

  const handleCheckAvailability = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = validateBookingInput({ checkIn, checkOut, guests, roomType });
    if (!result.valid) {
      setErrorMessage(result.error ?? 'Please review your selected dates.');
      setSubmitted(false);
      return;
    }
    setErrorMessage(null);
    setSubmitted(true);
  };

  return (
    <section
      id={id}
      aria-label="Check room availability and reserve online"
      className={`rounded-xl border border-[#E6DFD7] bg-white shadow-sm ${
        compact ? 'p-5 sm:p-6' : 'p-5 sm:p-7'
      }`}
    >
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h2 className="font-serif text-xl font-semibold text-[#1A1615] sm:text-2xl">
            Book Direct Online
          </h2>
          <p className="mt-0.5 text-sm text-[#574E4A]">
            Official StayFlexi Booking Engine · Instant Confirmation
          </p>
        </div>
        {validation.valid && (
          <p className="text-sm font-medium text-[#9A7438] tabular-nums">
            {validation.nights} {validation.nights === 1 ? 'night' : 'nights'} · {guests}{' '}
            {guests === 1 ? 'guest' : 'guests'}
          </p>
        )}
      </div>

      <form
        onSubmit={handleCheckAvailability}
        noValidate
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:items-end"
      >
        <div className="lg:col-span-3">
          <label
            htmlFor={`${id}-checkin`}
            className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-[#1A1615]"
          >
            <Calendar className="h-4 w-4 text-[#A61C24]" aria-hidden="true" />
            Check-in Date
          </label>
          <input
            id={`${id}-checkin`}
            name="checkin"
            type="date"
            value={checkIn}
            min={defaults.checkIn}
            onChange={(e) => {
              setCheckIn(e.target.value);
              setSubmitted(false);
              setErrorMessage(null);
            }}
            className="min-h-[44px] w-full rounded-md border border-[#D8CFC5] bg-[#FAF8F6] px-3 py-2 text-base text-[#1A1615] tabular-nums transition-colors focus:border-[#A61C24] focus:bg-white"
            required
          />
        </div>

        <div className="lg:col-span-3">
          <label
            htmlFor={`${id}-checkout`}
            className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-[#1A1615]"
          >
            <Calendar className="h-4 w-4 text-[#A61C24]" aria-hidden="true" />
            Check-out Date
          </label>
          <input
            id={`${id}-checkout`}
            name="checkout"
            type="date"
            value={checkOut}
            min={checkIn || defaults.checkIn}
            onChange={(e) => {
              setCheckOut(e.target.value);
              setSubmitted(false);
              setErrorMessage(null);
            }}
            className="min-h-[44px] w-full rounded-md border border-[#D8CFC5] bg-[#FAF8F6] px-3 py-2 text-base text-[#1A1615] tabular-nums transition-colors focus:border-[#A61C24] focus:bg-white"
            required
          />
        </div>

        <div className="lg:col-span-2">
          <label
            htmlFor={`${id}-guests`}
            className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-[#1A1615]"
          >
            <Users className="h-4 w-4 text-[#A61C24]" aria-hidden="true" />
            Guests
          </label>
          <select
            id={`${id}-guests`}
            name="guests"
            value={guests}
            onChange={(e) => {
              setGuests(Number(e.target.value));
              setSubmitted(false);
            }}
            className="min-h-[44px] w-full rounded-md border border-[#D8CFC5] bg-[#FAF8F6] px-3 py-2 text-base text-[#1A1615] tabular-nums transition-colors focus:border-[#A61C24] focus:bg-white"
          >
            {[1, 2, 3, 4, 5, 6, 7, 8].map((count) => (
              <option key={count} value={count}>
                {count} {count === 1 ? 'Guest' : 'Guests'}
              </option>
            ))}
          </select>
        </div>

        <div className="lg:col-span-2">
          <label
            htmlFor={`${id}-room`}
            className="mb-1.5 block text-sm font-medium text-[#1A1615]"
          >
            Room Preference
          </label>
          <select
            id={`${id}-room`}
            name="roomType"
            value={roomType}
            onChange={(e) => {
              setRoomType(e.target.value);
              setSubmitted(false);
            }}
            className="min-h-[44px] w-full rounded-md border border-[#D8CFC5] bg-[#FAF8F6] px-3 py-2 text-base text-[#1A1615] transition-colors focus:border-[#A61C24] focus:bg-white"
          >
            <option value="any">All Rooms</option>
            {ROOM_CATEGORIES.map((room) => (
              <option key={room.slug} value={room.slug}>
                {room.name}
              </option>
            ))}
          </select>
        </div>

        <div className="lg:col-span-2">
          <button
            type="submit"
            className="inline-flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#A61C24] px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#88141B] whitespace-nowrap"
          >
            Check Rates
          </button>
        </div>
      </form>

      {errorMessage && (
        <div
          role="alert"
          className="mt-4 rounded-lg border border-[#E5B8BC] bg-[#FDF3F3] px-4 py-3 text-sm font-medium text-[#88141B]"
        >
          Error: {errorMessage}
        </div>
      )}

      {submitted && validation.valid && (
        <div
          role="status"
          aria-live="polite"
          className="mt-5 flex flex-col justify-between gap-4 rounded-lg border border-[#E6DFD7] bg-[#FAF8F6] p-4 sm:flex-row sm:items-center"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#A61C24]" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-[#1A1615]">
                Availability link ready on StayFlexi
              </p>
              <p className="mt-0.5 text-sm text-[#574E4A] tabular-nums">
                {formatReadableDate(checkIn)} to {formatReadableDate(checkOut)} ·{' '}
                {validation.nights} {validation.nights === 1 ? 'night' : 'nights'} · {guests}{' '}
                {guests === 1 ? 'guest' : 'guests'} · {selectedRoomLabel}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={stayFlexiUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-md bg-[#A61C24] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#88141B] whitespace-nowrap"
            >
              Continue to StayFlexi
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={HOTEL_INFO.primaryPhoneHref}
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-md border border-[#D8CFC5] bg-white px-4 py-2.5 text-sm font-medium text-[#1A1615] transition-colors duration-150 hover:bg-[#F3EFEA] whitespace-nowrap tabular-nums"
            >
              <Phone className="h-4 w-4 text-[#A61C24]" aria-hidden="true" />
              Call Desk
            </a>
          </div>
        </div>
      )}
    </section>
  );
}
