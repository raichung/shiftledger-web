"use server";

import { redirect } from "next/navigation";
import { ApiError } from "@/lib/api";
import { logIn, signUp } from "@/lib/auth";

export type SignupState = { error: string; name: string; email: string } | undefined;

export async function signup(_prev: SignupState, formData: FormData): Promise<SignupState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!name || !email) return { error: "Fill in your name and email.", name, email };
  if (password.length < 8) return { error: "Password needs at least 8 characters.", name, email };

  try {
    await signUp(name, email, password);
    // log straight in so they land on the dashboard
    await logIn(email, password);
  } catch (e) {
    if (e instanceof ApiError) {
      const error = e.status === 409 ? "That email already has an account. Try logging in." : e.message;
      return { error, name, email };
    }
    throw e;
  }

  redirect("/dashboard");
}
