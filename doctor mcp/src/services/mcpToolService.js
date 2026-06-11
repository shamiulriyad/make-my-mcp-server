const { z } = require('zod');
const {
  checkSlotAvailability,
  getAvailableSlots,
  getDoctorSchedule,
  getTodaySchedule,
  getWeekSchedule,
  listDoctorTools
} = require('./doctorScheduleService');

const toolHandlers = {
  get_doctor_schedule: getDoctorSchedule,
  get_available_slots: getAvailableSlots,
  check_slot_availability: checkSlotAvailability,
  get_today_schedule: getTodaySchedule,
  get_week_schedule: getWeekSchedule
};

function listTools() {
  return listDoctorTools();
}

async function callTool(name, args) {
  const handler = toolHandlers[name];

  if (!handler) {
    const error = new Error(`Unknown tool: ${name}`);
    error.statusCode = 404;
    error.details = {
      tool_name: name,
      available_tools: Object.keys(toolHandlers)
    };
    throw error;
  }

  try {
    return await handler(args || {});
  } catch (error) {
    if (error instanceof z.ZodError) {
      const validationError = new Error('Invalid tool input.');
      validationError.statusCode = 400;
      validationError.details = error.issues;
      throw validationError;
    }

    throw error;
  }
}

module.exports = {
  callTool,
  listTools
};
