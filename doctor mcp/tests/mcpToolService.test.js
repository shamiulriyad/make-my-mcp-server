const test = require('node:test');
const assert = require('node:assert/strict');

const doctorScheduleServicePath = require.resolve('../src/services/doctorScheduleService');

function loadToolServiceWithStub(stubExports) {
  delete require.cache[doctorScheduleServicePath];
  require.cache[doctorScheduleServicePath] = {
    id: doctorScheduleServicePath,
    filename: doctorScheduleServicePath,
    loaded: true,
    exports: stubExports
  };

  const toolServicePath = require.resolve('../src/services/mcpToolService');
  delete require.cache[toolServicePath];

  return require('../src/services/mcpToolService');
}

test('listTools exposes all doctor scheduling tools', () => {
  const { listTools } = loadToolServiceWithStub({
    checkSlotAvailability: async () => ({}),
    getAvailableSlots: async () => ({}),
    getDoctorSchedule: async () => ({}),
    getTodaySchedule: async () => ({}),
    getWeekSchedule: async () => ({}),
    listDoctorTools: () => ([
      { name: 'get_doctor_schedule' },
      { name: 'get_available_slots' },
      { name: 'check_slot_availability' },
      { name: 'get_today_schedule' },
      { name: 'get_week_schedule' }
    ])
  });

  assert.equal(listTools().length, 5);
});

test('callTool dispatches to the matching handler', async () => {
  const { callTool } = loadToolServiceWithStub({
    checkSlotAvailability: async (input) => ({ tool: 'check_slot_availability', input }),
    getAvailableSlots: async (input) => ({ tool: 'get_available_slots', input }),
    getDoctorSchedule: async (input) => ({ tool: 'get_doctor_schedule', input }),
    getTodaySchedule: async (input) => ({ tool: 'get_today_schedule', input }),
    getWeekSchedule: async (input) => ({ tool: 'get_week_schedule', input }),
    listDoctorTools: () => ([])
  });

  const result = await callTool('get_doctor_schedule', { doctor_id: 12 });
  assert.deepEqual(result, { tool: 'get_doctor_schedule', input: { doctor_id: 12 } });
});

test('callTool rejects unknown tool names', async () => {
  const { callTool } = loadToolServiceWithStub({
    checkSlotAvailability: async () => ({}),
    getAvailableSlots: async () => ({}),
    getDoctorSchedule: async () => ({}),
    getTodaySchedule: async () => ({}),
    getWeekSchedule: async () => ({}),
    listDoctorTools: () => ([])
  });

  await assert.rejects(() => callTool('missing_tool', {}), /Unknown tool/);
});