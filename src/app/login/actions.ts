"use server";

import { redirect } from "next/navigation";
import { clearToken, saveToken } from "@/lib/session";

export type LoginState = { error: string; email: string } | undefined;

export async function login(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  if (!email || !password) return { error: "Enter your email and password.", email };

  let res: Response;
  try {
    res = await fetch(`${process.env.API_URL}/api/v1/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
  } catch {
    return { error: "Can't reach the API right now. It might be waking up, try again in a minute.", email };
  }

  if (res.status === 401) return { error: "Wrong email or password.", email };
  if (!res.ok) return { error: `Something went wrong (${res.status}). Try again.`, email };

  const { accessToken, expiresIn } = await res.json();
  await saveToken(accessToken, expiresIn);

  // redirect works by throwing, so it has to sit outside the try/catch above
  redirect("/dashboard");
}

export async function logout() {
  await clearToken();
  redirect("/login");
}
