import { BUSINESS } from '../data/business';

export interface LagosOpenStatus {
  isOpen: boolean;
  label: 'Open Now' | 'Closed';
  dayName: string;
  timeText: string;
  detail: string;
}

const WEEKDAY_NAMES = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

export function getLagosOpenStatus(now: Date = new Date()): LagosOpenStatus {
  const formatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: BUSINESS.hours.timeZone,
    weekday: 'long',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  const parts = formatter.formatToParts(now);
  const dayName = parts.find((p) => p.type === 'weekday')?.value ?? 'Monday';
  const hourStr = parts.find((p) => p.type === 'hour')?.value ?? '09';
  const minuteStr = parts.find((p) => p.type === 'minute')?.value ?? '00';
  const hour = Number(hourStr);
  const minute = Number(minuteStr);

  const isWeekday = WEEKDAY_NAMES.includes(dayName);
  const minutesSinceMidnight = hour * 60 + minute;
  const openMinutes = BUSINESS.hours.openHour * 60;
  const closeMinutes = BUSINESS.hours.closeHour * 60;

  const isOpen = isWeekday && minutesSinceMidnight >= openMinutes && minutesSinceMidnight < closeMinutes;

  return {
    isOpen,
    label: isOpen ? 'Open Now' : 'Closed',
    dayName,
    timeText: `${hourStr}:${minuteStr} WAT`,
    detail: isOpen
      ? 'Showroom & Service open until 17:00'
      : 'Hours: Mon–Fri 09:00–17:00',
  };
}

export function isWeekdayDateString(dateStr: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return false;
  const [year, month, day] = dateStr.split('-').map(Number);
  const utcDay = new Date(Date.UTC(year, month - 1, day)).getUTCDay();
  return utcDay >= 1 && utcDay <= 5;
}

export function isWeekdayBusinessHour(timeStr: string): boolean {
  if (!/^\d{2}:\d{2}$/.test(timeStr)) return false;
  const [hour, minute] = timeStr.split(':').map(Number);
  if (Number.isNaN(hour) || Number.isNaN(minute)) return false;
  const totalMinutes = hour * 60 + minute;
  return totalMinutes >= 9 * 60 && totalMinutes <= 17 * 60;
}

export function getNextWeekdayDateString(from: Date = new Date()): string {
  const candidate = new Date(from);
  while (candidate.getDay() === 0 || candidate.getDay() === 6) {
    candidate.setDate(candidate.getDate() + 1);
  }
  const yyyy = candidate.getFullYear();
  const mm = String(candidate.getMonth() + 1).padStart(2, '0');
  const dd = String(candidate.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}
