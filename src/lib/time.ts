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

// "2026-12-31" -> "2027-01-01"
export function nextDay(date: string) {
  const d = new Date(`${date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10);
}
