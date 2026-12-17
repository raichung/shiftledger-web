import Link from "next/link";
import { Suspense } from "react";
import { AppHeader } from "@/components/app-header";
import { ui } from "@/components/ui";
import { getJobs } from "@/lib/data";
import { QuickEntry } from "./quick-entry";

export default function NewShiftPage() {
  return (
    <>
      <AppHeader />
      <main className={`${ui.page} max-w-xl`}>
        <h1 className="text-2xl font-semibold">Log a shift</h1>
        <p className="mt-1 text-zinc-400">Type it in plain words or fill in the form.</p>
        <Suspense fallback={<p className={`mt-6 ${ui.muted}`}>Loading your jobs...</p>}>
          <ShiftFormWithJobs />
        </Suspense>
      </main>
    </>
  );
}

// the dropdown needs your jobs, and that needs the login cookie
async function ShiftFormWithJobs() {
  const jobs = await getJobs();

  if (jobs.length === 0) {
    return (
      <div className={`mt-6 ${ui.card}`}>
        <p className="text-zinc-300">Add a job first so we know your pay rates.</p>
        <Link href="/jobs/new" className={`mt-4 ${ui.button}`}>
          Add job
        </Link>
      </div>
    );
  }
  return <QuickEntry jobs={jobs.map((job) => ({ id: job.id, name: job.employerName }))} />;
}
