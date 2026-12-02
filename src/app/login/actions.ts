"use server";

import { redirect } from "next/navigation";
import { ApiError } from "@/lib/api";
import { logIn } from "@/lib/auth";
import { clearToken } from "@/lib/session";

export type LoginState = { error: string; email: string } | undefined;

export async function login(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  if (!email || !password) return { error: "Enter your email and password.", email };

  try {
    await logIn(email, password);
  } catch (e) {
    if (e instanceof ApiError) {
      return { error: e.status === 401 ? "Wrong email or password." : e.message, email };
    }
    throw e;
  }

  // redirect works by throwing so it has to sit outside the try/catch
  redirect("/dashboard");
}

export async function logout() {
  await clearToken();
  redirect("/login");
}
