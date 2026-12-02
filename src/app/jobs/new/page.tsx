import Link from "next/link";
import { JobForm } from "./job-form";

export default function NewJobPage() {
  return (
    <main className="mx-auto w-full max-w-md px-6 py-16">
      <Link href="/dashboard" className="text-sm underline">
        Back
      </Link>
      <h1 className="mt-4 text-2xl font-bold">Add a job</h1>
      <p className="mt-2 text-gray-600">Use the hourly rates from your payslip or award.</p>
      <JobForm />
    </main>
  );
}
