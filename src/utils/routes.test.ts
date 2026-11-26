import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizePathname, resolveRoute } from './routes';

test('normalizePathname strips trailing slashes, query strings, and case', () => {
  assert.equal(normalizePathname('/Room-Gallery-View/?ref=google'), '/room-gallery-view');
  assert.equal(normalizePathname('/'), '/');
  assert.equal(normalizePathname('/rooms/deluxe-a-c-room/'), '/rooms/deluxe-a-c-room');
});

test('all original hotelsealord.com backlink URLs resolve to canonical pages without 404', () => {
  assert.equal(resolveRoute('/').id, 'home');
  assert.equal(resolveRoute('/about-us/').id, 'about');
  assert.equal(resolveRoute('/services/').id, 'services');
  assert.equal(resolveRoute('/room-gallery-view/').id, 'rooms');
  assert.equal(resolveRoute('/banquet-conference/').id, 'conference');
  assert.equal(resolveRoute('/gallery-masonry/').id, 'gallery');
  assert.equal(resolveRoute('/contact-us/').id, 'contact');
});

test('legacy room slugs and WordPress hotel booking routes preserve link authority', () => {
  const deluxe = resolveRoute('/rooms/deluxe-a-c-room/');
  assert.equal(deluxe.id, 'room-detail');
  assert.equal(deluxe.roomSlug, 'deluxe-a-c-room');
  assert.equal(deluxe.canonicalPath, '/rooms/deluxe-a-c-room/');

  const nonAc = resolveRoute('/rooms/standard-non-a-c-room');
  assert.equal(nonAc.id, 'room-detail');
  assert.equal(nonAc.roomSlug, 'standard-non-a-c-room');

  const legacyCheckout = resolveRoute('/hotel-checkout/?no-cache=123');
  assert.equal(legacyCheckout.id, 'rooms');
  assert.equal(legacyCheckout.canonicalPath, '/room-gallery-view/');
});
