import Link from "next/link";
import { Suspense } from "react";
import { getJobs } from "@/lib/data";
import { ShiftForm } from "./shift-form";

export default function NewShiftPage() {
  return (
    <main className="mx-auto w-full max-w-md px-6 py-16">
      <Link href="/dashboard" className="text-sm underline">
        Back
      </Link>
      <h1 className="mt-4 text-2xl font-bold">Log a shift</h1>
      <Suspense fallback={<p className="mt-6 text-gray-500">Loading your jobs...</p>}>
        <ShiftFormWithJobs />
      </Suspense>
    </main>
  );
}

// the dropdown needs your jobs, and that needs the login cookie
async function ShiftFormWithJobs() {
  const jobs = await getJobs();

  if (jobs.length === 0) {
    return (
      <p className="mt-6">
        Add a job first.{" "}
        <Link href="/jobs/new" className="underline">
          Add job
        </Link>
      </p>
    );
  }
  return <ShiftForm jobs={jobs.map((job) => ({ id: job.id, name: job.employerName }))} />;
}
