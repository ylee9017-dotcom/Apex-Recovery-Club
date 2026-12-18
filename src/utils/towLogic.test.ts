import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateTowEstimate,
  getHeroSubheadFromSearch,
  DEFAULT_HERO_SUBHEAD,
  validateBookingForm,
  buildSmsLocationHref,
} from './towLogic';

test('calculateTowEstimate returns no price when rates are null', () => {
  const nullRates = {
    hookup: null,
    perMile: null,
    afterHours: null,
    winch: null,
    heavyMultiplier: null,
  };

  const result = calculateTowEstimate(
    { vehicle: 'car', miles: 10, timeTier: 'day', recovery: 'standard' },
    nullRates
  );

  assert.equal(result.hasQuote, false);
  assert.equal(result.lowEstimate, null);
  assert.equal(result.highEstimate, null);
  assert.equal(result.message, 'Exact rate confirmed by dispatch');
});

test('calculateTowEstimate returns no price if selected option rate is null', () => {
  const partialRates = {
    hookup: 85,
    perMile: 4,
    afterHours: null,
    winch: null,
    heavyMultiplier: null,
  };

  const dayStandard = calculateTowEstimate(
    { vehicle: 'car', miles: 10, timeTier: 'day', recovery: 'standard' },
    partialRates
  );
  assert.equal(dayStandard.hasQuote, true);
  assert.equal(dayStandard.lowEstimate, Math.round(125 * 0.95));
  assert.equal(dayStandard.highEstimate, Math.round(125 * 1.1));

  const nightStandard = calculateTowEstimate(
    { vehicle: 'car', miles: 10, timeTier: 'after_hours', recovery: 'standard' },
    partialRates
  );
  assert.equal(nightStandard.hasQuote, false);

  const winchCar = calculateTowEstimate(
    { vehicle: 'car', miles: 10, timeTier: 'day', recovery: 'winch' },
    partialRates
  );
  assert.equal(winchCar.hasQuote, false);

  const heavyCar = calculateTowEstimate(
    { vehicle: 'heavy', miles: 10, timeTier: 'day', recovery: 'standard' },
    partialRates
  );
  assert.equal(heavyCar.hasQuote, false);
});

test('calculateTowEstimate applies heavy multiplier, after-hours, and winch fees accurately', () => {
  const fullRates = {
    hookup: 100,
    perMile: 5,
    afterHours: 35,
    winch: 65,
    heavyMultiplier: 1.5,
  };

  // (100 + 10*5) * 1.5 + 35 + 65 = 225 + 100 = 325
  const result = calculateTowEstimate(
    { vehicle: 'heavy', miles: 10, timeTier: 'after_hours', recovery: 'winch' },
    fullRates
  );

  assert.equal(result.hasQuote, true);
  assert.equal(result.lowEstimate, Math.round(325 * 0.95));
  assert.equal(result.highEstimate, Math.round(325 * 1.1));
  assert.equal(result.message, 'Estimate only. Final quote confirmed by dispatch.');
});

test('getHeroSubheadFromSearch allows only whitelisted service values', () => {
  const flatbed = getHeroSubheadFromSearch('?service=flatbed-towing');
  assert.equal(flatbed.matchedService, 'flatbed-towing');
  assert.ok(flatbed.subhead.includes('flatbed towing'));

  const injection = getHeroSubheadFromSearch('?service=%3Cscript%3Ealert(1)%3C/script%3E');
  assert.equal(injection.matchedService, null);
  assert.equal(injection.subhead, DEFAULT_HERO_SUBHEAD);

  const empty = getHeroSubheadFromSearch('');
  assert.equal(empty.matchedService, null);
  assert.equal(empty.subhead, DEFAULT_HERO_SUBHEAD);
});

test('validateBookingForm enforces required fields and honeypot', () => {
  const empty = validateBookingForm({
    service: 'Tow',
    location: '',
    vehicle: 'car',
    phone: '',
    website: '',
  });
  assert.equal(empty.valid, false);
  assert.equal(empty.isBot, false);
  assert.ok(empty.errors.location);
  assert.ok(empty.errors.phone);

  const bot = validateBookingForm({
    service: 'Tow',
    location: '123 Main St',
    vehicle: 'car',
    phone: '555-0199',
    website: 'https://spam.example',
  });
  assert.equal(bot.valid, false);
  assert.equal(bot.isBot, true);

  const ok = validateBookingForm({
    service: 'Flatbed Tow',
    location: 'Exit 14 north shoulder',
    vehicle: 'suv',
    phone: '(555) 123-4567',
    website: '',
  });
  assert.equal(ok.valid, true);
  assert.equal(ok.isBot, false);
  assert.deepEqual(ok.errors, {});
});

test('buildSmsLocationHref safely encodes location text', () => {
  assert.equal(
    buildSmsLocationHref('[SMS NUMBER]'),
    'sms:[SMS NUMBER]?body=I%20need%20a%20tow%20at%3A%20'
  );
  assert.equal(
    buildSmsLocationHref('5551234567', 'I-95 Exit 12 & Oak'),
    'sms:5551234567?body=I%20need%20a%20tow%20at%3A%20I-95%20Exit%2012%20%26%20Oak'
  );
});
