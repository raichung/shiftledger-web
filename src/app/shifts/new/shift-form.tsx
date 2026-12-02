"use client";

import Link from "next/link";
import { useActionState } from "react";
import { createShift } from "./actions";

type JobOption = { id: number; name: string };

export function ShiftForm({ jobs }: { jobs: JobOption[] }) {
  const [state, formAction, pending] = useActionState(createShift, undefined);
  const v = state?.values;

  return (
    <form action={formAction} className="mt-8 flex flex-col gap-4">
      <label className="flex flex-col gap-1">
        <span className="text-sm text-gray-600">Job</span>
        <select name="jobId" required defaultValue={v?.jobId} className="rounded border px-3 py-2">
          {jobs.map((job) => (
            <option key={job.id} value={job.id}>
              {job.name}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-1">
        <span className="text-sm text-gray-600">Date</span>
        <input name="date" type="date" required defaultValue={v?.date} className="rounded border px-3 py-2" />
      </label>

      <div className="grid grid-cols-2 gap-4">
        <label className="flex flex-col gap-1">
          <span className="text-sm text-gray-600">Start</span>
          <input name="start" type="time" required defaultValue={v?.start} className="rounded border px-3 py-2" />
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-sm text-gray-600">Finish</span>
          <input name="end" type="time" required defaultValue={v?.end} className="rounded border px-3 py-2" />
        </label>
      </div>
      <p className="-mt-2 text-xs text-gray-500">Finished after midnight? Just put the finish time, it counts as the next day.</p>

      <label className="flex flex-col gap-1">
        <span className="text-sm text-gray-600">Unpaid break (minutes)</span>
        <input
          name="breakMinutes"
          type="number"
          min="0"
          defaultValue={v?.breakMinutes ?? "0"}
          className="rounded border px-3 py-2"
        />
      </label>

      <label className="flex flex-col gap-1">
        <span className="text-sm text-gray-600">Note (optional)</span>
        <input name="note" maxLength={255} defaultValue={v?.note} className="rounded border px-3 py-2" />
      </label>

      {state?.error && <p className="text-sm text-red-600">{state.error}</p>}

      {state?.warnings && (
        <div className="rounded border border-amber-300 bg-amber-50 p-3 text-sm">
          <p className="font-medium">Shift saved, but heads up:</p>
          <ul className="mt-1 list-disc pl-5">
            {state.warnings.map((w) => (
              <li key={w}>{w}</li>
            ))}
          </ul>
          <Link href="/dashboard" className="mt-2 inline-block underline">
            Back to dashboard
          </Link>
        </div>
      )}

      <button disabled={pending} className="rounded bg-black px-4 py-2 text-white disabled:opacity-50 dark:bg-white dark:text-black">
        {pending ? "Saving..." : "Save shift"}
      </button>
    </form>
  );
}
