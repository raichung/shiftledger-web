import { Suspense } from "react";
import { getCurrentUser } from "@/lib/auth";
import { logout } from "../login/actions";

export default function DashboardPage() {
  return (
    <main className="mx-auto w-full max-w-2xl px-6 py-16">
      <h1 className="text-3xl font-bold">Dashboard</h1>
      <Suspense fallback={<p className="mt-4 text-gray-500">Loading your account...</p>}>
        <Welcome />
      </Suspense>
    </main>
  );
}

// reads the login cookie, so it has to sit inside Suspense
async function Welcome() {
  const user = await getCurrentUser();
  return (
    <div className="mt-4">
      <p>
        Hi {user.displayName}, you are logged in as {user.email}.
      </p>
      <form action={logout} className="mt-6">
        <button className="rounded border px-4 py-2">Log out</button>
      </form>
    </div>
  );
}
