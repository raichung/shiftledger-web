"use server";

import { redirect } from "next/navigation";
import { api, ApiError } from "@/lib/api";
import { addDays, adelaideDateTime } from "@/lib/time";

type Values = { jobId: string; date: string; start: string; end: string; breakMinutes: string; note: string };
export type ShiftState = { error?: string; warnings?: string[]; values?: Values } | undefined;

export async function createShift(_prev: ShiftState, formData: FormData): Promise<ShiftState> {
  const get = (name: string) => String(formData.get(name) ?? "");
  const values: Values = {
    jobId: get("jobId"),
    date: get("date"),
    start: get("start"),
    end: get("end"),
    breakMinutes: get("breakMinutes"),
    note: get("note"),
  };

  // finish time earlier than start time means it went past midnight
  const endDate = values.end < values.start ? addDays(values.date, 1) : values.date;

  let warnings: string[];
  try {
    const res = await api<{ warnings: string[] }>("/api/v1/shifts", {
      method: "POST",
      body: JSON.stringify({
        jobId: Number(values.jobId),
        startTime: adelaideDateTime(values.date, values.start),
        endTime: adelaideDateTime(endDate, values.end),
        breakMinutes: Number(values.breakMinutes || 0),
        note: values.note.trim() || null,
      }),
    });
    warnings = res.warnings;
  } catch (e) {
    // send the values back so the form doesn't wipe what you typed
    if (e instanceof ApiError) return { error: e.message, values };
    throw e;
  }

  // over 48 hours is only a warning, the shift is already saved
  if (warnings.length > 0) return { warnings };
  redirect("/dashboard");
}
