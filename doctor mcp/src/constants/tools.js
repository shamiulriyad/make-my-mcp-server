const TOOL_NAMES = {
  GET_DOCTOR_SCHEDULE: 'get_doctor_schedule',
  GET_AVAILABLE_SLOTS: 'get_available_slots',
  CHECK_SLOT_AVAILABILITY: 'check_slot_availability',
  GET_TODAY_SCHEDULE: 'get_today_schedule',
  GET_WEEK_SCHEDULE: 'get_week_schedule'
};

const TOOL_DESCRIPTIONS = {
  [TOOL_NAMES.GET_DOCTOR_SCHEDULE]: 'Get the full availability schedule for a doctor.',
  [TOOL_NAMES.GET_AVAILABLE_SLOTS]: 'Get available consultation slots for a doctor on a day of week.',
  [TOOL_NAMES.CHECK_SLOT_AVAILABILITY]: 'Check whether a doctor is available at a specific time on a day of week.',
  [TOOL_NAMES.GET_TODAY_SCHEDULE]: 'Get the current weekday schedule for a doctor.',
  [TOOL_NAMES.GET_WEEK_SCHEDULE]: 'Get the weekly schedule for a doctor.'
};

module.exports = {
  TOOL_NAMES,
  TOOL_DESCRIPTIONS
};
