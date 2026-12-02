import "server-only";
import { redirect } from "next/navigation";
import { getToken } from "./session";

// an error the api sent back on purpose, like "This shift overlaps another shift"
export class ApiError extends Error {}

// calls the api with your login token
// no token or an expired one sends you back to login
export async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
  const token = await getToken();
  if (!token) redirect("/login");

  const res = await fetch(`${process.env.API_URL}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    cache: "no-store",
  });

  if (res.status === 401) redirect("/login");
  if (!res.ok) {
    // spring puts the error message in "detail"
    const body = await res.json().catch(() => null);
    throw new ApiError(body?.detail ?? `Something went wrong (${res.status})`);
  }
  return res.json();
}
