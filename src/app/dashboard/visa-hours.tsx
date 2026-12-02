import { formatDate } from "@/lib/format";
import type { FortnightHours } from "@/lib/types";

// the api sends last week's fortnight first, then this week's
const labels = ["Last week + this week", "This week + next week"];

export function VisaHours({ fortnights }: { fortnights: FortnightHours[] }) {
  return (
    <section className="mt-10">
      <h2 className="text-xl font-semibold">Visa hours</h2>
      <p className="mt-1 text-sm text-gray-500">
        48 hours per fortnight during study periods. No limit in official uni breaks.
      </p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        {fortnights.map((f, i) => (
          <FortnightCard key={f.start} label={labels[i]} fortnight={f} />
        ))}
      </div>
    </section>
  );
}

function FortnightCard({ label, fortnight: f }: { label: string; fortnight: FortnightHours }) {
  // green while there's room, amber from 40 hours, red once it's over
  const colour = f.overLimit ? "bg-red-500" : f.hoursWorked >= 40 ? "bg-amber-500" : "bg-green-500";
  const width = Math.min(100, (f.hoursWorked / f.limitHours) * 100);
  const over = Math.round((f.hoursWorked - f.limitHours) * 100) / 100;

  return (
    <div className="rounded border p-3">
      <p className="text-sm text-gray-500">{label}</p>
      <p className="text-xs text-gray-400">
        {formatDate(f.start)} to {formatDate(f.end)}
      </p>
      <p className="mt-2 text-lg font-semibold">
        {f.hoursWorked} of {f.limitHours} hours
      </p>
      <div className="mt-2 h-2 rounded bg-gray-200 dark:bg-gray-700">
        <div className={`h-2 rounded ${colour}`} style={{ width: `${width}%` }} />
      </div>
      <p className={`mt-2 text-sm ${f.overLimit ? "text-red-600" : "text-gray-600"}`}>
        {f.overLimit ? `${over} hours over the limit` : `${f.hoursLeft} hours left`}
      </p>
    </div>
  );
}
