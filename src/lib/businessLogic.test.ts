import test from 'node:test';
import assert from 'node:assert/strict';
import { getLagosOpenStatus, isWeekdayBusinessHour, isWeekdayDateString } from './format';
import { buildWhatsAppUrl } from './whatsapp';
import { buildAutoDealerSchema, buildFaqSchema } from './schema';
import { filterModels, MODELS } from '../data/models';
import { FAQ_ITEMS } from '../data/faq';

test('getLagosOpenStatus reports Open Now during Lagos weekday business hours', () => {
  // Wednesday 10:30 WAT = 09:30 UTC
  const wednesdayMorning = new Date('2026-12-16T09:30:00Z');
  const status = getLagosOpenStatus(wednesdayMorning);
  assert.equal(status.isOpen, true);
  assert.equal(status.label, 'Open Now');
});

test('getLagosOpenStatus reports Closed on weekends and after 17:00 WAT', () => {
  // Saturday 11:00 WAT = 10:00 UTC
  const saturday = new Date('2026-12-19T10:00:00Z');
  assert.equal(getLagosOpenStatus(saturday).isOpen, false);

  // Wednesday 18:00 WAT = 17:00 UTC
  const wednesdayEvening = new Date('2026-12-16T17:00:00Z');
  assert.equal(getLagosOpenStatus(wednesdayEvening).isOpen, false);
});

test('isWeekdayDateString rejects Saturdays and Sundays and accepts Monday-Friday', () => {
  assert.equal(isWeekdayDateString('2026-12-16'), true); // Wednesday
  assert.equal(isWeekdayDateString('2026-12-19'), false); // Saturday
  assert.equal(isWeekdayDateString('2026-12-20'), false); // Sunday
});

test('isWeekdayBusinessHour validates 09:00 to 17:00 inclusive', () => {
  assert.equal(isWeekdayBusinessHour('09:00'), true);
  assert.equal(isWeekdayBusinessHour('16:30'), true);
  assert.equal(isWeekdayBusinessHour('08:45'), false);
  assert.equal(isWeekdayBusinessHour('17:15'), false);
});

test('buildWhatsAppUrl encodes form fields into official WhatsApp number', () => {
  const url = buildWhatsAppUrl({ Name: 'Ayo', Model: 'GLE' }, 'Test Drive Request');
  assert.ok(url.startsWith('https://wa.me/2348084660259?text='));
  assert.ok(decodeURIComponent(url).includes('Name: Ayo'));
  assert.ok(decodeURIComponent(url).includes('Model: GLE'));
});

test('filterModels filters by category and search term cleanly', () => {
  const suvs = filterModels(MODELS, 'SUVs', '');
  assert.equal(suvs.length, 5);
  const gleOnly = filterModels(MODELS, 'SUVs', 'GLE');
  assert.equal(gleOnly.length, 1);
  assert.equal(gleOnly[0]?.slug, 'gle');
});

test('JSON-LD schemas contain verified dealership rating and FAQ entries', () => {
  const dealer = buildAutoDealerSchema('https://sunnymotors.example');
  assert.equal(dealer.aggregateRating.ratingValue, 4.4);
  assert.equal(dealer.aggregateRating.reviewCount, 37);
  const faq = buildFaqSchema(FAQ_ITEMS);
  assert.equal(faq.mainEntity.length, 12);
});
