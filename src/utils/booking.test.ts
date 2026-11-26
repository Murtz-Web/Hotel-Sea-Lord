import test from 'node:test';
import assert from 'node:assert/strict';
import {
  STAYFLEXI_HOTEL_ID,
  buildStayFlexiUrl,
  calculateNights,
  clampGuests,
  getDefaultBookingDates,
  validateBookingInput,
} from './booking';

test('calculateNights computes exact night spans', () => {
  assert.equal(calculateNights('2026-12-01', '2026-12-04'), 3);
  assert.equal(calculateNights('2026-12-01', '2026-12-01'), 0);
  assert.equal(calculateNights('2026-12-05', '2026-12-02'), -3);
});

test('validateBookingInput rejects invalid date ranges and long stays', () => {
  const sameDay = validateBookingInput({ checkIn: '2026-12-10', checkOut: '2026-12-10', guests: 2 });
  assert.equal(sameDay.valid, false);
  assert.match(sameDay.error ?? '', /after check-in/i);

  const tooLong = validateBookingInput({ checkIn: '2026-01-01', checkOut: '2026-03-01', guests: 2 });
  assert.equal(tooLong.valid, false);
  assert.match(tooLong.error ?? '', /30 nights/i);

  const ok = validateBookingInput({ checkIn: '2026-12-10', checkOut: '2026-12-12', guests: 3 });
  assert.equal(ok.valid, true);
  assert.equal(ok.nights, 2);
});

test('buildStayFlexiUrl preserves exact Hotel Sea Lord StayFlexi hotel_id and parameters', () => {
  const defaultUrl = buildStayFlexiUrl();
  assert.ok(defaultUrl.startsWith(`https://bookingengine.stayflexi.com/${STAYFLEXI_HOTEL_ID}/?`));
  const parsedDefault = new URL(defaultUrl);
  assert.equal(parsedDefault.searchParams.get('hotel_id'), '23696');
  assert.equal(parsedDefault.searchParams.get('source'), 'BE');
  assert.equal(parsedDefault.searchParams.get('num_nights'), '1');
  assert.equal(parsedDefault.searchParams.get('num_guests'), '2');

  const customUrl = buildStayFlexiUrl({
    checkIn: '2026-12-15',
    checkOut: '2026-12-18',
    guests: 4,
  });
  const parsedCustom = new URL(customUrl);
  assert.equal(parsedCustom.searchParams.get('num_nights'), '3');
  assert.equal(parsedCustom.searchParams.get('num_guests'), '4');
  assert.equal(parsedCustom.searchParams.get('checkin'), '2026-12-15');
  assert.equal(parsedCustom.searchParams.get('checkout'), '2026-12-18');
});

test('clampGuests bounds guest counts and getDefaultBookingDates returns next day checkout', () => {
  assert.equal(clampGuests(0), 1);
  assert.equal(clampGuests(99), 8);
  const dates = getDefaultBookingDates(new Date(2026, 10, 25));
  assert.equal(dates.checkIn, '2026-11-25');
  assert.equal(dates.checkOut, '2026-11-26');
});
