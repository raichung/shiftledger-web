"use client";

import Link from "next/link";
import { useActionState } from "react";
import { ui } from "@/components/ui";
import { createShift, type ShiftValues } from "./actions";

type JobOption = { id: number; name: string };

// draft is what the ai filled in, if the user typed their shift
export function ShiftForm({ jobs, draft }: { jobs: JobOption[]; draft?: ShiftValues }) {
  const [state, formAction, pending] = useActionState(createShift, undefined);
  const v = state?.values ?? draft;

  return (
    <form action={formAction} className="mt-4 flex flex-col gap-4">
      <label className="flex flex-col gap-1">
        <span className={ui.label}>Job</span>
        <select name="jobId" required defaultValue={v?.jobId} className={ui.input}>
          {/* the ai couldn't tell which job, so make the user pick */}
          {v?.jobId === "" && <option value="">Pick a job</option>}
          {jobs.map((job) => (
            <option key={job.id} value={job.id}>
              {job.name}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-1">
        <span className={ui.label}>Date</span>
        <input name="date" type="date" required defaultValue={v?.date} className={ui.input} />
      </label>

      <div className="grid grid-cols-2 gap-4">
        <label className="flex flex-col gap-1">
          <span className={ui.label}>Start</span>
          <input name="start" type="time" required defaultValue={v?.start} className={ui.input} />
        </label>
        <label className="flex flex-col gap-1">
          <span className={ui.label}>Finish</span>
          <input name="end" type="time" required defaultValue={v?.end} className={ui.input} />
        </label>
      </div>
      <p className="-mt-2 text-xs text-zinc-500">Finished after midnight? Just put the finish time, it counts as the next day.</p>

      <label className="flex flex-col gap-1">
        <span className={ui.label}>Unpaid break (minutes)</span>
        <input
          name="breakMinutes"
          type="number"
          min="0"
          defaultValue={v?.breakMinutes ?? "0"}
          className={ui.input}
        />
      </label>

      <label className="flex flex-col gap-1">
        <span className={ui.label}>Note (optional)</span>
        <input name="note" maxLength={255} defaultValue={v?.note} className={ui.input} />
      </label>

      {state?.error && <p className={ui.error}>{state.error}</p>}

      {state?.warnings && (
        <div className="rounded-lg border border-amber-800 bg-amber-950/40 p-3 text-sm text-amber-200">
          <p className="font-medium">Shift saved, but heads up:</p>
          <ul className="mt-1 list-disc pl-5">
            {state.warnings.map((w) => (
              <li key={w}>{w}</li>
            ))}
          </ul>
          <Link href="/dashboard" className={`mt-2 inline-block ${ui.link}`}>
            Back to dashboard
          </Link>
        </div>
      )}

      <button disabled={pending} className={ui.button}>
        {pending ? "Saving..." : "Save shift"}
      </button>
    </form>
  );
}
