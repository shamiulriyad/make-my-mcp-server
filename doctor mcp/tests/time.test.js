const test = require('node:test');
const assert = require('node:assert/strict');

const { addMinutes, compareTimeStrings, formatTime, normalizeTime, startOfWeek, toIsoDateOnly } = require('../src/utils/time');

test('normalizeTime parses HH:MM and HH:MM:SS values', () => {
  assert.equal(normalizeTime('09:30'), 34200);
  assert.equal(normalizeTime('09:30:15'), 34215);
});

test('time helpers preserve ordering and formatting', () => {
  assert.equal(formatTime(34200), '09:30');
  assert.equal(addMinutes('09:30', 30), '10:00');
  assert.equal(compareTimeStrings('09:00', '10:00'), -3600);
});

test('startOfWeek and toIsoDateOnly produce stable dates', () => {
  const referenceDate = new Date('2026-06-11T12:00:00.000Z');
  const weekStart = startOfWeek(referenceDate);

  assert.equal(toIsoDateOnly(weekStart), '2026-06-07');
});