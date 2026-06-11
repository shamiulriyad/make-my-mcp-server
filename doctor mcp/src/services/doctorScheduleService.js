const { getAvailableSlotsSchema, getDoctorScheduleSchema, getTodayScheduleSchema, getWeekScheduleSchema, checkSlotAvailabilitySchema } = require('../validators/doctorScheduleValidators');
const { findAvailabilityByDoctorId, findAvailabilityByDoctorIdAndDay } = require('../repositories/doctorAvailabilityRepository');
const { addMinutes, compareTimeStrings, normalizeTime, startOfWeek, toIsoDateOnly } = require('../utils/time');

function normalizeSlotTime(value) {
  return formatTimeFromSeconds(normalizeTime(value));
}

function formatTimeFromSeconds(totalSeconds) {
  const hours = String(Math.floor(totalSeconds / 3600)).padStart(2, '0');
  const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
  const seconds = String(totalSeconds % 60).padStart(2, '0');
  return `${hours}:${minutes}:${seconds}`;
}

function buildSlotsForAvailability(availability) {
  const slotDuration = Number(availability.slot_duration_minutes);
  const maxConsultations = Number(availability.max_consultations);
  const bookedCount = Number(availability.booked_count || 0);
  const slots = [];

  for (let currentTime = availability.start_time; compareTimeStrings(currentTime, availability.end_time) < 0; currentTime = addMinutes(currentTime, slotDuration)) {
    const slotEnd = addMinutes(currentTime, slotDuration);
    const availableConsultations = Math.max(maxConsultations - bookedCount, 0);

    slots.push({
      time: normalizeSlotTime(currentTime),
      start_time: normalizeSlotTime(currentTime),
      end_time: normalizeSlotTime(slotEnd),
      slot_duration_minutes: slotDuration,
      max_consultations: maxConsultations,
      booked_count: bookedCount,
      available_consultations: availableConsultations,
      is_available: availableConsultations > 0
    });
  }

  return slots;
}

function formatAvailabilityRow(row) {
  const bookedCount = Number(row.booked_count || 0);
  const maxConsultations = Number(row.max_consultations);
  const availableConsultations = Math.max(maxConsultations - bookedCount, 0);

  return {
    id: row.id,
    doctor_id: row.doctor_id,
    day_of_week: Number(row.day_of_week),
    start_time: row.start_time,
    end_time: row.end_time,
    slot_duration_minutes: Number(row.slot_duration_minutes),
    max_consultations: maxConsultations,
    booked_count: bookedCount,
    available_consultations: availableConsultations,
    is_available: availableConsultations > 0
  };
}

async function getDoctorSchedule(input) {
  const validated = getDoctorScheduleSchema.parse(input);
  const rows = await findAvailabilityByDoctorId(validated.doctor_id);

  return {
    doctor_id: validated.doctor_id,
    total_records: rows.length,
    schedule: rows.map(formatAvailabilityRow)
  };
}

async function getAvailableSlots(input) {
  const validated = getAvailableSlotsSchema.parse(input);
  const rows = await findAvailabilityByDoctorIdAndDay(validated.doctor_id, validated.day_of_week);

  const availability = rows.flatMap((row) => buildSlotsForAvailability(row)).filter((slot) => slot.is_available);

  return {
    doctor_id: validated.doctor_id,
    day_of_week: validated.day_of_week,
    total_slots: availability.length,
    available_slots: availability
  };
}

async function checkSlotAvailability(input) {
  const validated = checkSlotAvailabilitySchema.parse(input);
  const rows = await findAvailabilityByDoctorIdAndDay(validated.doctor_id, validated.day_of_week);
  const requestedTime = normalizeSlotTime(validated.time);

  const matchingSlot = rows.flatMap((row) => buildSlotsForAvailability(row)).find((slot) => slot.start_time === requestedTime || slot.time === requestedTime);

  if (!matchingSlot) {
    return {
      doctor_id: validated.doctor_id,
      day_of_week: validated.day_of_week,
      time: validated.time,
      is_available: false,
      reason: 'No matching slot found'
    };
  }

  return {
    doctor_id: validated.doctor_id,
    day_of_week: validated.day_of_week,
    time: requestedTime,
    is_available: matchingSlot.is_available,
    slot: matchingSlot
  };
}

async function getTodaySchedule(input) {
  const validated = getTodayScheduleSchema.parse(input);
  const today = new Date();
  const dayOfWeek = today.getDay();
  const rows = await findAvailabilityByDoctorIdAndDay(validated.doctor_id, dayOfWeek);

  return {
    doctor_id: validated.doctor_id,
    date: toIsoDateOnly(today),
    day_of_week: dayOfWeek,
    schedule: rows.map(formatAvailabilityRow),
    available_slots: rows.flatMap((row) => buildSlotsForAvailability(row)).filter((slot) => slot.is_available)
  };
}

async function getWeekSchedule(input) {
  const validated = getWeekScheduleSchema.parse(input);
  const weekStart = startOfWeek(new Date());
  const schedule = [];

  for (let offset = 0; offset < 7; offset += 1) {
    const day = new Date(weekStart);
    day.setDate(weekStart.getDate() + offset);
    const dayOfWeek = day.getDay();
    const rows = await findAvailabilityByDoctorIdAndDay(validated.doctor_id, dayOfWeek);

    schedule.push({
      date: toIsoDateOnly(day),
      day_of_week: dayOfWeek,
      schedule: rows.map(formatAvailabilityRow),
      available_slots: rows.flatMap((row) => buildSlotsForAvailability(row)).filter((slot) => slot.is_available)
    });
  }

  return {
    doctor_id: validated.doctor_id,
    week_start: toIsoDateOnly(weekStart),
    schedule
  };
}

function listDoctorTools() {
  return [
    {
      name: 'get_doctor_schedule',
      description: 'Get the full availability schedule for a doctor.',
      inputSchema: {
        type: 'object',
        properties: {
          doctor_id: { type: 'integer', minimum: 1 }
        },
        required: ['doctor_id'],
        additionalProperties: false
      }
    },
    {
      name: 'get_available_slots',
      description: 'Get available consultation slots for a doctor on a day of week.',
      inputSchema: {
        type: 'object',
        properties: {
          doctor_id: { type: 'integer', minimum: 1 },
          day_of_week: { type: ['integer', 'string'], description: '0-6 or weekday name' }
        },
        required: ['doctor_id', 'day_of_week'],
        additionalProperties: false
      }
    },
    {
      name: 'check_slot_availability',
      description: 'Check whether a doctor is available at a specific time on a day of week.',
      inputSchema: {
        type: 'object',
        properties: {
          doctor_id: { type: 'integer', minimum: 1 },
          day_of_week: { type: ['integer', 'string'], description: '0-6 or weekday name' },
          time: { type: 'string', description: 'HH:MM or HH:MM:SS' }
        },
        required: ['doctor_id', 'day_of_week', 'time'],
        additionalProperties: false
      }
    },
    {
      name: 'get_today_schedule',
      description: 'Get the current weekday schedule for a doctor.',
      inputSchema: {
        type: 'object',
        properties: {
          doctor_id: { type: 'integer', minimum: 1 }
        },
        required: ['doctor_id'],
        additionalProperties: false
      }
    },
    {
      name: 'get_week_schedule',
      description: 'Get the weekly schedule for a doctor.',
      inputSchema: {
        type: 'object',
        properties: {
          doctor_id: { type: 'integer', minimum: 1 }
        },
        required: ['doctor_id'],
        additionalProperties: false
      }
    }
  ];
}

module.exports = {
  getDoctorSchedule,
  getAvailableSlots,
  checkSlotAvailability,
  getTodaySchedule,
  getWeekSchedule,
  listDoctorTools
};
