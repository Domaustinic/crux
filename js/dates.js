// Dates are plain local "YYYY-MM-DD" strings. Arithmetic runs in UTC so
// daylight-saving changes can never move a session by a day.
const pad = n => String(n).padStart(2, '0');
export const today = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const isDate = s => /^\d{4}-\d{2}-\d{2}$/.test(s) && !isNaN(toUTC(s)) && new Date(toUTC(s)).toISOString().slice(0, 10) === s;
const toUTC = s => Date.parse(`${s}T00:00:00Z`);
export const addDays = (s, n) => new Date(toUTC(s) + n * 864e5).toISOString().slice(0, 10);
export const diffDays = (a, b) => Math.round((toUTC(b) - toUTC(a)) / 864e5);
export const weekday = s => new Date(toUTC(s)).getUTCDay();
export const addMonths = (s, n) => {
  const [y, m, d] = s.split('-').map(Number);
  const last = new Date(Date.UTC(y, m - 1 + n + 1, 0)).getUTCDate();
  return new Date(Date.UTC(y, m - 1 + n, Math.min(d, last))).toISOString().slice(0, 10);
};
export const fmt = (s, opts = { weekday: 'short', month: 'short', day: 'numeric' }) =>
  new Intl.DateTimeFormat('en-US', { ...opts, timeZone: 'UTC' }).format(new Date(toUTC(s)));
export const relative = (s, now = today()) => {
  const d = diffDays(now, s);
  if (d === 0) return 'Today';
  if (d === 1) return 'Tomorrow';
  if (d === -1) return 'Yesterday';
  return fmt(s, { weekday: 'short', month: 'short', day: 'numeric', ...(Math.abs(d) > 300 && { year: 'numeric' }) });
};
