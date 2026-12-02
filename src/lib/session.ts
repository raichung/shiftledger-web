import "server-only";
import { cookies } from "next/headers";

// the jwt from the api lives in an httpOnly cookie
// the browser sends it back on every request but javascript in the page can't read it
const COOKIE = "sl_token";

export async function getToken() {
  return (await cookies()).get(COOKIE)?.value;
}

// only call these from a server action, cookies can't change while a page is rendering
export async function saveToken(token: string, maxAgeSeconds: number) {
  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: maxAgeSeconds,
  });
}

export async function clearToken() {
  (await cookies()).delete(COOKIE);
}
