export const STAYFLEXI_HOTEL_ID = '23696';
export const STAYFLEXI_BASE_URL = `https://bookingengine.stayflexi.com/${STAYFLEXI_HOTEL_ID}/`;

export interface BookingQuery {
  checkIn: string;
  checkOut: string;
  guests: number;
  roomType?: string;
}

export interface BookingValidationResult {
  valid: boolean;
  nights: number;
  error?: string;
}

export function formatIsoDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getDefaultBookingDates(now: Date = new Date()): { checkIn: string; checkOut: string } {
  const checkInDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const checkOutDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  return {
    checkIn: formatIsoDate(checkInDate),
    checkOut: formatIsoDate(checkOutDate),
  };
}

export function calculateNights(checkIn: string, checkOut: string): number {
  if (!checkIn || !checkOut) return 0;
  const start = Date.parse(`${checkIn}T00:00:00Z`);
  const end = Date.parse(`${checkOut}T00:00:00Z`);
  if (Number.isNaN(start) || Number.isNaN(end)) return 0;
  const diffDays = Math.round((end - start) / 86400000);
  return diffDays;
}

export function clampGuests(guests: number): number {
  if (!Number.isFinite(guests)) return 2;
  return Math.max(1, Math.min(8, Math.round(guests)));
}

export function validateBookingInput(query: BookingQuery): BookingValidationResult {
  if (!query.checkIn) {
    return { valid: false, nights: 0, error: 'Please select a check-in date.' };
  }
  if (!query.checkOut) {
    return { valid: false, nights: 0, error: 'Please select a check-out date.' };
  }
  const nights = calculateNights(query.checkIn, query.checkOut);
  if (nights <= 0) {
    return { valid: false, nights: 0, error: 'Check-out date must be after check-in date.' };
  }
  if (nights > 30) {
    return {
      valid: false,
      nights,
      error: 'For stays longer than 30 nights, please call +91-9930599308 for long-stay rates.',
    };
  }
  if (!Number.isFinite(query.guests) || query.guests < 1 || query.guests > 8) {
    return { valid: false, nights, error: 'Please choose between 1 and 8 guests.' };
  }
  return { valid: true, nights };
}

export function buildStayFlexiUrl(query: Partial<BookingQuery> = {}): string {
  const params = new URLSearchParams();
  const nights =
    query.checkIn && query.checkOut ? Math.max(1, calculateNights(query.checkIn, query.checkOut)) : 1;
  const guests = clampGuests(query.guests ?? 2);

  params.set('num_nights', String(nights));
  params.set('num_guests', String(guests));
  params.set('source', 'BE');
  params.set('hotel_id', STAYFLEXI_HOTEL_ID);

  if (query.checkIn) {
    params.set('checkin', query.checkIn);
  }
  if (query.checkOut) {
    params.set('checkout', query.checkOut);
  }

  return `${STAYFLEXI_BASE_URL}?${params.toString()}`;
}

export function formatReadableDate(isoDate: string): string {
  if (!isoDate) return '';
  const parts = isoDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return isoDate;
  const [year, month, day] = parts;
  const dt = new Date(Date.UTC(year, month - 1, day));
  return dt.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}
