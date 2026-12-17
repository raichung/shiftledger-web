import Link from "next/link";
import { Suspense } from "react";
import { AppHeader } from "@/components/app-header";
import { Plus, Sparkle } from "@/components/icons";
import { ui } from "@/components/ui";
import { getCurrentUser, getFortnightHours, getJobs, getShifts } from "@/lib/data";
import { formatDay, formatMoney, formatTime, paidHours } from "@/lib/format";
import { VisaHours } from "./visa-hours";

export default function DashboardPage() {
  return (
    <>
      <AppHeader />
      <main className={`${ui.page} max-w-4xl`}>
        <Suspense fallback={<p className={ui.muted}>Loading your shifts...</p>}>
          <Dashboard />
        </Suspense>
      </main>
    </>
  );
}

// reads the login cookie so it has to sit inside suspense
async function Dashboard() {
  // ask for everything at once instead of one after another
  const [user, jobs, shifts, fortnights] = await Promise.all([
    getCurrentUser(),
    getJobs(),
    getShifts(),
    getFortnightHours(),
  ]);

  // fine for a total on screen, the api does the real money maths with BigDecimal
  const totalPay = shifts.reduce((sum, s) => sum + s.pay, 0);
  const totalHours = Math.round(shifts.reduce((sum, s) => sum + paidHours(s), 0) * 100) / 100;

  const stats = [
    { label: "Total pay", value: formatMoney(totalPay) },
    { label: "Paid hours", value: `${totalHours} h` },
    { label: "Shifts logged", value: String(shifts.length) },
  ];

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Hi {user.displayName}</h1>
          <p className="mt-1 text-zinc-400">Here&apos;s your pay and visa hours at a glance.</p>
        </div>
        {jobs.length > 0 && (
          <Link href="/shifts/new" className={ui.button}>
            <Sparkle className="h-4 w-4" />
            Log a shift
          </Link>
        )}
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {stats.map((s) => (
          <div key={s.label} className={ui.card}>
            <p className="text-sm text-zinc-500">{s.label}</p>
            <p className="mt-1 text-2xl font-semibold tabular-nums">{s.value}</p>
          </div>
        ))}
      </div>

      <VisaHours fortnights={fortnights} />

      <section className="mt-10">
        <h2 className="text-lg font-semibold">Your shifts</h2>
        {shifts.length === 0 ? (
          <div className={`mt-3 ${ui.card}`}>
            <p className="text-zinc-400">No shifts yet.</p>
            {jobs.length > 0 && (
              <Link href="/shifts/new" className={`mt-4 ${ui.button}`}>
                <Sparkle className="h-4 w-4" />
                Log your first shift
              </Link>
            )}
          </div>
        ) : (
          <div className="mt-3 overflow-x-auto rounded-xl border border-zinc-800">
            <table className="w-full text-left text-sm">
              <thead className="bg-zinc-900/80 text-xs text-zinc-500 uppercase">
                <tr>
                  <th className="px-4 py-3 font-medium">Day</th>
                  <th className="px-4 py-3 font-medium">Job</th>
                  <th className="px-4 py-3 font-medium">Time</th>
                  <th className="px-4 py-3 text-right font-medium">Hours</th>
                  <th className="px-4 py-3 text-right font-medium">Pay</th>
                </tr>
              </thead>
              <tbody className="tabular-nums">
                {shifts.map((s) => (
                  <tr key={s.id} className="border-t border-zinc-800 hover:bg-zinc-900/50">
                    <td className="px-4 py-3 text-zinc-300">{formatDay(s.startTime)}</td>
                    <td className="px-4 py-3">{s.employerName}</td>
                    <td className="px-4 py-3 text-zinc-400">
                      {formatTime(s.startTime)} to {formatTime(s.endTime)}
                    </td>
                    <td className="px-4 py-3 text-right">{paidHours(s)}</td>
                    <td className="px-4 py-3 text-right">{formatMoney(s.pay)}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="tabular-nums">
                <tr className="border-t border-zinc-700 bg-zinc-900/80 font-semibold">
                  <td className="px-4 py-3" colSpan={3}>
                    Total
                  </td>
                  <td className="px-4 py-3 text-right">{totalHours}</td>
                  <td className="px-4 py-3 text-right text-violet-300">{formatMoney(totalPay)}</td>
                </tr>
              </tfoot>
            </table>
          </div>
        )}
      </section>

      <section className="mt-10">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Your jobs</h2>
          <Link href="/jobs/new" className={ui.buttonGhost}>
            <Plus className="h-4 w-4" />
            Add job
          </Link>
        </div>
        {jobs.length === 0 ? (
          <p className={`mt-3 ${ui.card} text-zinc-400`}>No jobs yet. Add one to start logging shifts.</p>
        ) : (
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            {jobs.map((job) => (
              <div key={job.id} className={ui.card}>
                <p className="font-medium">{job.employerName}</p>
                <dl className="mt-3 grid grid-cols-2 gap-y-1 text-sm tabular-nums">
                  <dt className="text-zinc-500">Weekday</dt>
                  <dd className="text-right">{formatMoney(job.weekdayRate)}</dd>
                  <dt className="text-zinc-500">Saturday</dt>
                  <dd className="text-right">{formatMoney(job.saturdayRate)}</dd>
                  <dt className="text-zinc-500">Sunday</dt>
                  <dd className="text-right">{formatMoney(job.sundayRate)}</dd>
                  <dt className="text-zinc-500">Public holiday</dt>
                  <dd className="text-right">{formatMoney(job.publicHolidayRate)}</dd>
                </dl>
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
