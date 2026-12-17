import { AppHeader } from "@/components/app-header";
import { ui } from "@/components/ui";
import { JobForm } from "./job-form";

export default function NewJobPage() {
  return (
    <>
      <AppHeader />
      <main className={`${ui.page} max-w-md`}>
        <h1 className="text-2xl font-semibold">Add a job</h1>
        <p className="mt-1 text-zinc-400">Use the hourly rates from your payslip or award.</p>
        <div className={`mt-6 ${ui.card}`}>
          <JobForm />
        </div>
      </main>
    </>
  );
}
