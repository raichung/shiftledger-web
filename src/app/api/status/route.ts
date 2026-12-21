import { connection } from "next/server";

// The home page asks this route every few seconds.
// It runs on the server, so the API url stays private and there are no CORS issues.
//
// It answers with one of three states:
//   up      the API answered the ping
//   waking  Render is starting the API back up (it sleeps after 15 minutes on the free plan)
//   down    the API is awake but sent back an error
//   blocked Render's firewall (Cloudflare) is limiting requests, so stop asking for a while
export async function GET() {
  // always check live, never serve a cached answer
  await connection();

  try {
    const res = await fetch(`${process.env.API_URL}/api/v1/ping`, {
      cache: "no-store",
      // a sleeping API can hold the request open, so stop waiting after 8 seconds
      signal: AbortSignal.timeout(8000),
    });

    if (res.ok) {
      const ping: { app: string; status: string } = await res.json();
      return Response.json({ state: "up", app: ping.app, status: ping.status });
    }

    // Cloudflare in front of Render has flagged too many requests and sent a bot check
    if (res.headers.get("cf-mitigated") === "challenge") {
      return Response.json({ state: "blocked" });
    }

    // Render sends 429, 502 or 503 while the service is starting
    if (res.status === 429 || res.status === 502 || res.status === 503) {
      return Response.json({ state: "waking" });
    }

    return Response.json({ state: "down", detail: `the API returned ${res.status}` });
  } catch {
    // timed out or could not connect, which is what a sleeping API looks like
    return Response.json({ state: "waking" });
  }
}
