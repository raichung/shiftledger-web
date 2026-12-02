import Link from "next/link";
import { Suspense } from "react";
import { getCurrentUser, getFortnightHours, getJobs, getShifts } from "@/lib/data";
import { formatDay, formatMoney, formatTime, paidHours } from "@/lib/format";
import { logout } from "../login/actions";
import { VisaHours } from "./visa-hours";

export default function DashboardPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-16">
      <Suspense fallback={<p className="text-gray-500">Loading your shifts...</p>}>
        <Dashboard />
      </Suspense>
    </main>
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
  const totalHours = shifts.reduce((sum, s) => sum + paidHours(s), 0);

  return (
    <>
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Hi {user.displayName}</h1>
        <form action={logout}>
          <button className="rounded border px-3 py-1 text-sm">Log out</button>
        </form>
      </div>

      <VisaHours fortnights={fortnights} />

      <section className="mt-10">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Your jobs</h2>
          <Link href="/jobs/new" className="text-sm underline">
            Add job
          </Link>
        </div>
        {jobs.length === 0 ? (
          <p className="mt-3 text-gray-600">No jobs yet. Add one to start logging shifts.</p>
        ) : (
          <ul className="mt-3 space-y-2">
            {jobs.map((job) => (
              <li key={job.id} className="rounded border p-3">
                <p className="font-medium">{job.employerName}</p>
                <p className="text-sm text-gray-600">
                  Weekday {formatMoney(job.weekdayRate)} | Sat {formatMoney(job.saturdayRate)} | Sun{" "}
                  {formatMoney(job.sundayRate)} | Public holiday {formatMoney(job.publicHolidayRate)}
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="mt-10">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Your shifts</h2>
          {jobs.length > 0 && (
            <Link href="/shifts/new" className="text-sm underline">
              Log a shift
            </Link>
          )}
        </div>
        {shifts.length === 0 ? (
          <p className="mt-3 text-gray-600">No shifts yet.</p>
        ) : (
          <table className="mt-3 w-full text-left text-sm">
            <thead className="text-gray-500">
              <tr>
                <th className="py-2">Day</th>
                <th>Job</th>
                <th>Time</th>
                <th>Hours</th>
                <th className="text-right">Pay</th>
              </tr>
            </thead>
            <tbody>
              {shifts.map((s) => (
                <tr key={s.id} className="border-t">
                  <td className="py-2">{formatDay(s.startTime)}</td>
                  <td>{s.employerName}</td>
                  <td>
                    {formatTime(s.startTime)} to {formatTime(s.endTime)}
                  </td>
                  <td>{paidHours(s)}</td>
                  <td className="text-right">{formatMoney(s.pay)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t font-semibold">
                <td className="py-2" colSpan={3}>
                  Total
                </td>
                <td>{Math.round(totalHours * 100) / 100}</td>
                <td className="text-right">{formatMoney(totalPay)}</td>
              </tr>
            </tfoot>
          </table>
        )}
      </section>
    </>
  );
}
