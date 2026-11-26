const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];
const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

/** Parses "YYYY-MM-DD" into { year, month, day } (validated) or null. */
export function parseDate(value) {
  if (!value || typeof value !== 'string') return null;
  const m = value.trim().match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!m) return null;
  const year = Number(m[1]);
  const month = Number(m[2]);
  const day = Number(m[3]);
  const d = new Date(Date.UTC(year, month - 1, day));
  if (d.getUTCFullYear() !== year || d.getUTCMonth() !== month - 1 || d.getUTCDate() !== day) return null;
  return { year, month, day };
}

/** "2026-12-27" -> "December 27, 2026" */
export function formatLongDate(value) {
  const p = parseDate(value);
  return p ? `${MONTHS[p.month - 1]} ${p.day}, ${p.year}` : value || '';
}

/** "2026-12-27" -> "Sunday" */
export function formatWeekday(value) {
  const p = parseDate(value);
  return p ? DAYS[new Date(Date.UTC(p.year, p.month - 1, p.day)).getUTCDay()] : '';
}

/** "19:00" -> "7:00 PM" */
export function formatTime(value) {
  if (!value) return '';
  const [h, min] = value.split(':');
  let hour = parseInt(h, 10);
  if (Number.isNaN(hour)) return value;
  const suffix = hour >= 12 ? 'PM' : 'AM';
  hour = hour % 12 || 12;
  return `${hour}:${min || '00'} ${suffix}`;
}

/** Local timestamp (ms) for a date + "HH:MM" time. Returns 0 when the date is invalid. */
export function toTimestamp(date, time = '00:00') {
  const p = parseDate(date);
  if (!p) return 0;
  const [h = '0', m = '0'] = (time || '00:00').split(':');
  const hour = Math.min(23, Math.max(0, Number(h) || 0));
  const minute = Math.min(59, Math.max(0, Number(m.slice(0, 2)) || 0));
  return new Date(p.year, p.month - 1, p.day, hour, minute, 0, 0).getTime();
}

/**
 * Groups program items by calendar day, sorted chronologically.
 * Item.dateTime format: "YYYY-MM-DDTHH:MM".
 */
export function groupProgramByDay(items) {
  const groups = [];
  items.forEach((item) => {
    const m = (item.dateTime || '').trim().match(/^(\d{4})-(\d{2})-(\d{2})(?:[T\s](\d{1,2}):(\d{2}))?/);
    let key = '';
    let heading = '';
    let time = '';
    if (m) {
      const y = +m[1];
      const mo = +m[2];
      const d = +m[3];
      const weekday = DAYS[new Date(Date.UTC(y, mo - 1, d)).getUTCDay()];
      key = `${m[1]}-${m[2]}-${m[3]}`;
      heading = `${weekday}, ${MONTHS_SHORT[mo - 1]} ${d}, ${y}`;
      if (m[4] && m[5]) {
        let hr = +m[4];
        const suffix = hr >= 12 ? 'PM' : 'AM';
        hr = hr % 12 || 12;
        time = `${hr}:${m[5]} ${suffix}`;
      }
    }
    let group = groups.find((g) => g.key === key);
    if (!group) {
      group = { key, heading, entries: [] };
      groups.push(group);
    }
    group.entries.push({ time, item });
  });
  groups.sort((a, b) => (a.key ? (b.key ? a.key.localeCompare(b.key) : -1) : 1));
  groups.forEach((g) =>
    g.entries.sort((a, b) => (a.item.dateTime || '').localeCompare(b.item.dateTime || '')),
  );
  return groups;
}
