import "server-only";
import { redirect } from "next/navigation";
import { getToken } from "./session";

export type User = { id: number; email: string; displayName: string };

// asks the API who owns the token. no token or an expired one, sends you back to login
export async function getCurrentUser(): Promise<User> {
  const token = await getToken();
  if (!token) redirect("/login");

  const res = await fetch(`${process.env.API_URL}/api/v1/auth/me`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
  if (res.status === 401) redirect("/login");
  if (!res.ok) throw new Error(`API error ${res.status}`);
  return res.json();
}
