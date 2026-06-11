const test = require('node:test');
const assert = require('node:assert/strict');

const {
  checkSlotAvailabilitySchema,
  dayOfWeekSchema,
  getAvailableSlotsSchema,
  getDoctorScheduleSchema,
  getTodayScheduleSchema,
  getWeekScheduleSchema,
  timeSchema
} = require('../src/validators/doctorScheduleValidators');

test('doctor schedule validators accept valid inputs', () => {
  assert.deepEqual(getDoctorScheduleSchema.parse({ doctor_id: '12' }), { doctor_id: 12 });
  assert.deepEqual(getTodayScheduleSchema.parse({ doctor_id: 12 }), { doctor_id: 12 });
  assert.deepEqual(getWeekScheduleSchema.parse({ doctor_id: 12 }), { doctor_id: 12 });
  assert.deepEqual(getAvailableSlotsSchema.parse({ doctor_id: 12, day_of_week: 'monday' }), { doctor_id: 12, day_of_week: 1 });
  assert.deepEqual(checkSlotAvailabilitySchema.parse({ doctor_id: 12, day_of_week: 1, time: '09:30' }), { doctor_id: 12, day_of_week: 1, time: '09:30' });
});

test('doctor schedule validators reject invalid inputs', () => {
  assert.throws(() => dayOfWeekSchema.parse('funday'));
  assert.throws(() => timeSchema.parse('25:00'));
  assert.throws(() => getDoctorScheduleSchema.parse({ doctor_id: 0 }));
});