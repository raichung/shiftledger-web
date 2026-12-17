"use client";

import { useActionState } from "react";
import { ui } from "@/components/ui";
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
    <form action={formAction} className="flex flex-col gap-4">
      <label className="flex flex-col gap-1">
        <span className={ui.label}>Employer</span>
        <input name="employerName" required maxLength={150} placeholder="Campus IT Help Desk" className={ui.input} />
      </label>

      <div className="grid grid-cols-2 gap-4">
        {rates.map((r) => (
          <label key={r.name} className="flex flex-col gap-1">
            <span className={ui.label}>{r.label} ($/hr)</span>
            <input
              name={r.name}
              type="number"
              step="0.01"
              min="0.01"
              required
              className={ui.input}
            />
          </label>
        ))}
      </div>

      {state?.error && <p className={ui.error}>{state.error}</p>}

      <button disabled={pending} className={ui.button}>
        {pending ? "Saving..." : "Save job"}
      </button>
    </form>
  );
}
