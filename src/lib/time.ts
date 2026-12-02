const zone = new Intl.DateTimeFormat("en-AU", {
  timeZone: "Australia/Adelaide",
  timeZoneName: "longOffset",
});

// adelaide's offset at a moment, "+10:30" in summer and "+09:30" in winter
function offsetAt(moment: Date) {
  const name = zone.formatToParts(moment).find((p) => p.type === "timeZoneName")?.value;
  return (name ?? "GMT+09:30").replace("GMT", "");
}

// "2026-12-02" + "09:00" in adelaide time -> "2026-12-02T09:00:00+10:30"
export function adelaideDateTime(date: string, time: string) {
  const local = `${date}T${time}:00`;
  // guess first, then check again at the real moment in case daylight saving flips that night
  const guess = offsetAt(new Date(`${local}Z`));
  return local + offsetAt(new Date(local + guess));
}

// today's date in adelaide, like "2026-12-02" (en-CA happens to write dates that way)
export function adelaideToday() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Australia/Adelaide" }).format(new Date());
}

// "2026-12-31" plus 1 -> "2027-01-01"
export function addDays(date: string, days: number) {
  const d = new Date(`${date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

// the monday on or before a date
export function mondayOf(date: string) {
  const day = new Date(`${date}T00:00:00Z`).getUTCDay(); // sunday is 0
  return addDays(date, -((day + 6) % 7));
}
