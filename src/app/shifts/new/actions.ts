"use server";

import { redirect } from "next/navigation";
import { api, ApiError } from "@/lib/api";
import { addDays, adelaideDateTime } from "@/lib/time";
import type { ShiftDraft } from "@/lib/types";

export type ShiftValues = { jobId: string; date: string; start: string; end: string; breakMinutes: string; note: string };
export type ShiftState = { error?: string; warnings?: string[]; values?: ShiftValues } | undefined;
export type ReadState = { text?: string; draft?: ShiftValues; problems?: string[]; error?: string; version?: number } | undefined;

export async function createShift(_prev: ShiftState, formData: FormData): Promise<ShiftState> {
  const get = (name: string) => String(formData.get(name) ?? "");
  const values: ShiftValues = {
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

// sends the typed sentence to the ai and turns the draft into form values.
// nothing is saved here, the user still checks the form and presses save
export async function readShift(_prev: ReadState, formData: FormData): Promise<ReadState> {
  const text = String(formData.get("text") ?? "").trim();
  if (!text) return { error: "Type your shift first" };

  let draft: ShiftDraft;
  try {
    draft = await api<ShiftDraft>("/api/v1/shifts/parse", {
      method: "POST",
      body: JSON.stringify({ text }),
    });
  } catch (e) {
    if (e instanceof ApiError) return { text, error: e.message };
    throw e;
  }

  // the api sends adelaide times like 2026-12-12T17:00:00+10:30, so the date and time can be cut straight out
  return {
    text,
    problems: draft.problems,
    version: Date.now(),
    draft: {
      jobId: draft.jobId === null ? "" : String(draft.jobId),
      date: draft.startTime?.slice(0, 10) ?? "",
      start: draft.startTime?.slice(11, 16) ?? "",
      end: draft.endTime?.slice(11, 16) ?? "",
      breakMinutes: String(draft.breakMinutes),
      note: draft.note ?? "",
    },
  };
}
