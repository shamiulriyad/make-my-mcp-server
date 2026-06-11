const { pool } = require('../db/pool');

let cachedBookedCountColumn = null;

async function hasBookedCountColumn() {
  if (cachedBookedCountColumn !== null) {
    return cachedBookedCountColumn;
  }

  const [rows] = await pool.execute(
    `
      SELECT COUNT(*) AS column_count
      FROM information_schema.columns
      WHERE table_schema = DATABASE()
        AND table_name = 'doctor_availability_slots'
        AND column_name = 'booked_count'
    `
  );

  cachedBookedCountColumn = Number(rows[0]?.column_count || 0) > 0;
  return cachedBookedCountColumn;
}

async function findAvailabilityByDoctorId(doctorId) {
  const hasBookedCount = await hasBookedCountColumn();
  const bookedCountColumn = hasBookedCount ? 'COALESCE(booked_count, 0) AS booked_count,' : '0 AS booked_count,';

  const [rows] = await pool.execute(
    `
      SELECT
        id,
        doctor_id,
        day_of_week,
        start_time,
        end_time,
        slot_duration_minutes,
        max_consultations,
        ${bookedCountColumn}
        created_at
      FROM doctor_availability_slots
      WHERE doctor_id = ?
      ORDER BY day_of_week ASC, start_time ASC, id ASC
    `,
    [doctorId]
  );

  return rows;
}

async function findAvailabilityByDoctorIdAndDay(doctorId, dayOfWeek) {
  const hasBookedCount = await hasBookedCountColumn();
  const bookedCountColumn = hasBookedCount ? 'COALESCE(booked_count, 0) AS booked_count' : '0 AS booked_count';

  const [rows] = await pool.execute(
    `
      SELECT
        id,
        doctor_id,
        day_of_week,
        start_time,
        end_time,
        slot_duration_minutes,
        max_consultations,
        ${bookedCountColumn}
        created_at
      FROM doctor_availability_slots
      WHERE doctor_id = ? AND day_of_week = ?
      ORDER BY start_time ASC, id ASC
    `,
    [doctorId, dayOfWeek]
  );

  return rows;
}

module.exports = {
  findAvailabilityByDoctorId,
  findAvailabilityByDoctorIdAndDay
};
