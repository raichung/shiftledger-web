import Link from "next/link";
import { Suspense } from "react";

type Ping = { status: string; app: string };

// runs on the server, so there are no CORS issues and the API url stays private
async function getApiStatus(): Promise<Ping | null> {
  try {
    const res = await fetch(`${process.env.API_URL}/api/v1/ping`, { cache: "no-store" });
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}

// Only this small piece waits for the API. The rest of the page shows right away.
async function ApiStatus() {
  const ping = await getApiStatus();
  if (!ping) {
    return (
      <p className="text-amber-600">
        Could not reach the API. It might be waking up, try again in a minute.
      </p>
    );
  }
  return <p className="text-green-600">Connected to {ping.app} ({ping.status})</p>;
}

export default function Home() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-16">
      <h1 className="text-3xl font-bold">ShiftLedger</h1>
      <p className="mt-2 text-gray-600">Track your shifts, pay and visa hours in one place.</p>

      <div className="mt-8 rounded-lg border p-4">
        <p className="text-sm text-gray-500">Backend status</p>
        <Suspense fallback={<p className="text-gray-500">Checking the API...</p>}>
          <ApiStatus />
        </Suspense>
      </div>

      <Link href="/login" className="mt-8 inline-block rounded bg-black px-4 py-2 text-white">
        Log in
      </Link>
    </main>
  );
}
