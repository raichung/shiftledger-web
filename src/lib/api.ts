import "server-only";
import { redirect } from "next/navigation";
import { getToken } from "./session";

// an error the api sent back on purpose, like "This shift overlaps another shift"
export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

// calls the api with the token you give it, or no token for signup and login
export async function apiAs<T>(token: string | null, path: string, init: RequestInit = {}): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`${process.env.API_URL}${path}`, {
      ...init,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      cache: "no-store",
    });
  } catch {
    throw new ApiError("The server is waking up (it sleeps on free hosting). Give it a minute or two, then try again.", 0);
  }

  if (!res.ok) {
    // spring puts the error message in "detail"
    const body = await res.json().catch(() => null);
    throw new ApiError(body?.detail ?? `Something went wrong (${res.status})`, res.status);
  }
  return res.json();
}

// calls the api as whoever is logged in
// no token or an expired one sends you back to login
export async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
  const token = await getToken();
  if (!token) redirect("/login");

  try {
    return await apiAs<T>(token, path, init);
  } catch (e) {
    if (e instanceof ApiError && e.status === 401) redirect("/login");
    throw e;
  }
}
