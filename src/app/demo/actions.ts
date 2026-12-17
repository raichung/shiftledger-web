"use server";

import { redirect } from "next/navigation";
import { apiAs, ApiError } from "@/lib/api";
import { logIn, signUp } from "@/lib/auth";
import { addDays, adelaideDateTime, adelaideToday, mondayOf } from "@/lib/time";

const JOBS = [
  { employerName: "Corner Cafe", weekdayRate: 30.5, saturdayRate: 36.6, sundayRate: 42.7, publicHolidayRate: 61 },
  { employerName: "Campus IT Help Desk", weekdayRate: 32, saturdayRate: 38.4, sundayRate: 44.8, publicHolidayRate: 64 },
];

// [job, days after last monday, start, finish, break minutes]
const SHIFTS: [number, number, string, string, number][] = [
  [0, 0, "09:00", "17:00", 30], // last mon
  [1, 2, "12:00", "18:00", 0], // last wed
  [0, 4, "17:00", "23:00", 0], // last fri
  [0, 5, "20:00", "02:00", 0], // last sat into sunday, so it gets both rates
  [1, 7, "09:00", "15:00", 0], // this mon
  [0, 8, "09:00", "17:00", 30], // this tue
  [0, 12, "10:00", "16:00", 0], // this sat
];

export type DemoState = { error: string } | undefined;

export async function startDemo(): Promise<DemoState> {
  // every click gets its own fresh account so visitors never see each other's data
  const email = `demo-${crypto.randomUUID()}@example.com`;
  const password = crypto.randomUUID();

  try {
    await signUp("Demo", email, password);
    const token = await logIn(email, password);

    // jobs one at a time because the shifts need their ids
    const jobIds: number[] = [];
    for (const job of JOBS) {
      const saved = await apiAs<{ id: number }>(token, "/api/v1/jobs", {
        method: "POST",
        body: JSON.stringify(job),
      });
      jobIds.push(saved.id);
    }

    // dates move with the calendar so the demo always looks current
    const lastMonday = addDays(mondayOf(adelaideToday()), -7);
    await Promise.all(
      SHIFTS.map(([job, day, start, end, breakMinutes]) => {
        const date = addDays(lastMonday, day);
        const endDate = end < start ? addDays(date, 1) : date;
        return apiAs(token, "/api/v1/shifts", {
          method: "POST",
          body: JSON.stringify({
            jobId: jobIds[job],
            startTime: adelaideDateTime(date, start),
            endTime: adelaideDateTime(endDate, end),
            breakMinutes,
            note: null,
          }),
        });
      }),
    );
  } catch (e) {
    if (e instanceof ApiError) return { error: e.message };
    throw e;
  }

  redirect("/dashboard");
}
