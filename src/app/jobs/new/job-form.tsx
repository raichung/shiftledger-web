"use client";

import { useActionState } from "react";
import { createJob } from "./actions";

const rates = [
  { name: "weekdayRate", label: "Weekday" },
  { name: "saturdayRate", label: "Saturday" },
  { name: "sundayRate", label: "Sunday" },
  { name: "publicHolidayRate", label: "Public holiday" },
];

export function JobForm() {
  const [state, formAction, pending] = useActionState(createJob, undefined);

  return (
    <form action={formAction} className="mt-8 flex flex-col gap-4">
      <label className="flex flex-col gap-1">
        <span className="text-sm text-gray-600">Employer</span>
        <input name="employerName" required maxLength={150} className="rounded border px-3 py-2" />
      </label>

      <div className="grid grid-cols-2 gap-4">
        {rates.map((r) => (
          <label key={r.name} className="flex flex-col gap-1">
            <span className="text-sm text-gray-600">{r.label} ($ per hour)</span>
            <input
              name={r.name}
              type="number"
              step="0.01"
              min="0.01"
              required
              className="rounded border px-3 py-2"
            />
          </label>
        ))}
      </div>

      {state?.error && <p className="text-sm text-red-600">{state.error}</p>}

      <button disabled={pending} className="rounded bg-black px-4 py-2 text-white disabled:opacity-50 dark:bg-white dark:text-black">
        {pending ? "Saving..." : "Save job"}
      </button>
    </form>
  );
}
