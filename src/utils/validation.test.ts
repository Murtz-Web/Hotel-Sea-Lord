import test from 'node:test';
import assert from 'node:assert/strict';
import { validateContactForm } from './validation';

test('validateContactForm flags missing required fields clearly', () => {
  const result = validateContactForm({
    name: '',
    email: 'invalid-email',
    phone: '123',
    inquiryType: 'Room Booking',
    message: 'Hi',
  });
  assert.equal(result.valid, false);
  assert.ok(result.errors.name);
  assert.ok(result.errors.email);
  assert.ok(result.errors.phone);
  assert.ok(result.errors.message);
});

test('validateContactForm accepts valid guest enquiry details', () => {
  const result = validateContactForm({
    name: 'Aarti Kulkarni',
    email: 'aarti.kulkarni@example.com',
    phone: '+91 98201 12345',
    inquiryType: 'Group Booking',
    message: 'Requesting 6 Deluxe A/C rooms for a family visit near CSMT next month.',
  });
  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, {});
});
