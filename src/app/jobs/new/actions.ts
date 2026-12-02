"use server";

import { redirect } from "next/navigation";
import { api, ApiError } from "@/lib/api";

export type JobState = { error: string } | undefined;

export async function createJob(_prev: JobState, formData: FormData): Promise<JobState> {
  const rate = (name: string) => Number(formData.get(name));

  try {
    await api("/api/v1/jobs", {
      method: "POST",
      body: JSON.stringify({
        employerName: String(formData.get("employerName") ?? "").trim(),
        weekdayRate: rate("weekdayRate"),
        saturdayRate: rate("saturdayRate"),
        sundayRate: rate("sundayRate"),
        publicHolidayRate: rate("publicHolidayRate"),
      }),
    });
  } catch (e) {
    // show api errors on the form, let anything else through (like the login redirect)
    if (e instanceof ApiError) return { error: e.message };
    throw e;
  }

  redirect("/dashboard");
}
