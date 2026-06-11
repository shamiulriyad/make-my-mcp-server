const { z } = require('zod');

const dayOfWeekSchema = z.union([
  z.number().int().min(0).max(6),
  z.string().trim().transform((value, context) => {
    const normalized = value.toLowerCase();
    const weekdays = {
      sunday: 0,
      monday: 1,
      tuesday: 2,
      wednesday: 3,
      thursday: 4,
      friday: 5,
      saturday: 6
    };

    if (/^[0-6]$/.test(normalized)) {
      return Number(normalized);
    }

    if (weekdays[normalized] !== undefined) {
      return weekdays[normalized];
    }

    context.addIssue({ code: z.ZodIssueCode.custom, message: 'day_of_week must be a value from 0-6 or a weekday name' });
    return z.NEVER;
  })
]);

const doctorIdSchema = z.coerce.number().int().positive();
const timeSchema = z.string().trim().regex(/^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/, 'time must be in HH:MM or HH:MM:SS format');

const getDoctorScheduleSchema = z.object({
  doctor_id: doctorIdSchema
});

const getAvailableSlotsSchema = z.object({
  doctor_id: doctorIdSchema,
  day_of_week: dayOfWeekSchema
});

const checkSlotAvailabilitySchema = z.object({
  doctor_id: doctorIdSchema,
  day_of_week: dayOfWeekSchema,
  time: timeSchema
});

const getTodayScheduleSchema = z.object({
  doctor_id: doctorIdSchema
});

const getWeekScheduleSchema = z.object({
  doctor_id: doctorIdSchema
});

module.exports = {
  getDoctorScheduleSchema,
  getAvailableSlotsSchema,
  checkSlotAvailabilitySchema,
  getTodayScheduleSchema,
  getWeekScheduleSchema,
  dayOfWeekSchema,
  doctorIdSchema,
  timeSchema
};
