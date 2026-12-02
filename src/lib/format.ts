import type { Shift } from "./types";

const ZONE = "Australia/Adelaide";
const money = new Intl.NumberFormat("en-AU", { style: "currency", currency: "AUD" });
const day = new Intl.DateTimeFormat("en-AU", { timeZone: ZONE, weekday: "short", day: "numeric", month: "short" });
const clock = new Intl.DateTimeFormat("en-AU", { timeZone: ZONE, hour: "numeric", minute: "2-digit" });
const shortDate = new Intl.DateTimeFormat("en-AU", { timeZone: "UTC", day: "numeric", month: "short" });

export const formatMoney = (amount: number) => money.format(amount);
export const formatDay = (iso: string) => day.format(new Date(iso));
export const formatTime = (iso: string) => clock.format(new Date(iso));

// plain dates like "2026-11-30" have no time zone, so read them as utc or they can slip a day
export const formatDate = (date: string) => shortDate.format(new Date(`${date}T00:00:00Z`));

// paid hours, so the break comes off
export function paidHours(shift: Shift) {
  const ms = new Date(shift.endTime).getTime() - new Date(shift.startTime).getTime();
  const minutes = ms / 60000 - shift.breakMinutes;
  return Math.round((minutes / 60) * 100) / 100;
}
