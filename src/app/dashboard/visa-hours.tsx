import { ui } from "@/components/ui";
import { formatDate } from "@/lib/format";
import type { FortnightHours } from "@/lib/types";

// the api sends last week's fortnight first, then this week's
const labels = ["Last week + this week", "This week + next week"];

export function VisaHours({ fortnights }: { fortnights: FortnightHours[] }) {
  return (
    <section className="mt-10">
      <h2 className="text-lg font-semibold">Visa hours</h2>
      <p className={`mt-1 ${ui.muted}`}>48 hours per fortnight during study periods. No limit in official uni breaks.</p>
      <div className="mt-3 grid gap-4 sm:grid-cols-2">
        {fortnights.map((f, i) => (
          <FortnightCard key={f.start} label={labels[i]} fortnight={f} />
        ))}
      </div>
    </section>
  );
}

function FortnightCard({ label, fortnight: f }: { label: string; fortnight: FortnightHours }) {
  // violet while there's room, amber from 40 hours, red once it's over
  const colour = f.overLimit ? "bg-red-500" : f.hoursWorked >= 40 ? "bg-amber-400" : "bg-violet-500";
  const width = Math.min(100, (f.hoursWorked / f.limitHours) * 100);
  const over = Math.round((f.hoursWorked - f.limitHours) * 100) / 100;

  return (
    <div className={`${ui.card} ${f.overLimit ? "border-red-900" : ""}`}>
      <div className="flex items-baseline justify-between">
        <p className="text-sm text-zinc-300">{label}</p>
        <p className="text-xs text-zinc-500">
          {formatDate(f.start)} to {formatDate(f.end)}
        </p>
      </div>
      <p className="mt-3 text-2xl font-semibold tabular-nums">
        {f.hoursWorked}
        <span className="text-base font-normal text-zinc-500"> / {f.limitHours} h</span>
      </p>
      <div className="mt-3 h-2 rounded-full bg-zinc-800">
        <div className={`h-2 rounded-full ${colour}`} style={{ width: `${width}%` }} />
      </div>
      <p className={`mt-2 text-sm ${f.overLimit ? "text-red-400" : "text-zinc-400"}`}>
        {f.overLimit ? `${over} hours over the limit` : `${f.hoursLeft} hours left`}
      </p>
    </div>
  );
}
