import test from 'node:test';
import assert from 'node:assert/strict';
import { STUDIO_SERVICES } from '../data/studio';
import {
  calculateBookingSummary,
  filterServices,
  formatCurrency,
  formatDuration,
  getAvailableSlotsForDate,
  validateBookingForm,
} from './booking';

test('filterServices filters by category and search query', () => {
  const pedis = filterServices(STUDIO_SERVICES, 'Pedicures & Toes');
  assert.equal(pedis.length, 3);
  assert.ok(pedis.every((s) => s.category === 'Pedicures & Toes'));

  const jelly = filterServices(STUDIO_SERVICES, 'All', 'jelly');
  assert.equal(jelly.length, 1);
  assert.equal(jelly[0]?.id, 'jelly-pedi');
});

test('calculateBookingSummary totals price, duration, and starting-plus flag', () => {
  const summary = calculateBookingSummary(['gel-manicure', 'art-level-1'], STUDIO_SERVICES);
  assert.equal(summary.count, 2);
  assert.equal(summary.totalPrice, 55);
  assert.equal(summary.totalMinutes, 60);
  assert.equal(summary.hasStartingPlus, false);

  const plusSummary = calculateBookingSummary(['gel-tips'], STUDIO_SERVICES);
  assert.equal(plusSummary.hasStartingPlus, true);
  assert.equal(formatCurrency(plusSummary.totalPrice, plusSummary.hasStartingPlus), '$70.00+');
});

test('getAvailableSlotsForDate enforces real Mon-Sat studio hours and Sunday closure', () => {
  // 2026-12-06 is a Sunday
  assert.deepEqual(getAvailableSlotsForDate('2026-12-06'), []);
  // 2026-12-07 is a Monday (opens 8 AM)
  const monSlots = getAvailableSlotsForDate('2026-12-07');
  assert.ok(monSlots[0]?.startsWith('8:30'));
  // 2026-12-05 is a Saturday (10 AM - 3 PM)
  const satSlots = getAvailableSlotsForDate('2026-12-05');
  assert.equal(satSlots.length, 4);
  assert.equal(satSlots[0], '10:00 AM');
});

test('validateBookingForm catches missing fields and Sunday bookings', () => {
  const invalid = validateBookingForm({
    name: '',
    contact: 'abc',
    specialistId: 'any',
    date: '2026-12-06', // Sunday
    timeSlot: '',
    serviceIds: [],
  });
  assert.ok(invalid.name);
  assert.ok(invalid.contact);
  assert.ok(invalid.date?.includes('Sunday'));
  assert.ok(invalid.serviceIds);

  const valid = validateBookingForm({
    name: 'Maria Gonzalez',
    contact: '216-555-0192',
    specialistId: 'ashley',
    date: '2026-12-08', // Tuesday
    timeSlot: '11:00 AM',
    serviceIds: ['structure-manicure'],
  });
  assert.deepEqual(valid, {});
});

test('formatDuration produces clean human-readable durations', () => {
  assert.equal(formatDuration(45), '45 min');
  assert.equal(formatDuration(60), '1 hr');
  assert.equal(formatDuration(90), '1 hr 30 min');
});
