function normalizeTime(value) {
  if (typeof value !== 'string') {
    throw new Error('Time value must be a string.');
  }

  const parts = value.trim().split(':').map((segment) => Number(segment));
  if (parts.length < 2 || parts.length > 3 || parts.some((part) => Number.isNaN(part))) {
    throw new Error(`Invalid time value: ${value}`);
  }

  const [hours, minutes, seconds = 0] = parts;
  const totalSeconds = (hours * 3600) + (minutes * 60) + seconds;

  if (hours < 0 || hours > 23 || minutes < 0 || minutes > 59 || seconds < 0 || seconds > 59) {
    throw new Error(`Invalid time value: ${value}`);
  }

  return totalSeconds;
}

function formatTime(totalSeconds) {
  const normalized = ((totalSeconds % 86400) + 86400) % 86400;
  const hours = String(Math.floor(normalized / 3600)).padStart(2, '0');
  const minutes = String(Math.floor((normalized % 3600) / 60)).padStart(2, '0');
  return `${hours}:${minutes}`;
}

function addMinutes(timeValue, minutes) {
  return formatTime(normalizeTime(timeValue) + (minutes * 60));
}

function compareTimeStrings(left, right) {
  return normalizeTime(left) - normalizeTime(right);
}

function startOfWeek(referenceDate = new Date()) {
  const date = new Date(referenceDate);
  const day = date.getDay();
  const diff = date.getDate() - day;
  date.setHours(0, 0, 0, 0);
  date.setDate(diff);
  return date;
}

function toIsoDateOnly(date) {
  return new Date(date.getTime() - (date.getTimezoneOffset() * 60000)).toISOString().slice(0, 10);
}

module.exports = {
  addMinutes,
  compareTimeStrings,
  formatTime,
  normalizeTime,
  startOfWeek,
  toIsoDateOnly
};
