"use client";

import { useActionState } from "react";
import { ui } from "@/components/ui";
import { signup } from "./actions";

export function SignupForm() {
  const [state, formAction, pending] = useActionState(signup, undefined);

  return (
    <form action={formAction} className="mt-6 flex flex-col gap-4">
      <label className="flex flex-col gap-1">
        <span className={ui.label}>Your name</span>
        <input
          name="name"
          required
          maxLength={100}
          autoComplete="given-name"
          defaultValue={state?.name}
          className={ui.input}
        />
      </label>
      <label className="flex flex-col gap-1">
        <span className={ui.label}>Email</span>
        <input
          name="email"
          type="email"
          required
          maxLength={255}
          autoComplete="email"
          defaultValue={state?.email}
          className={ui.input}
        />
      </label>
      <label className="flex flex-col gap-1">
        <span className={ui.label}>Password (8 characters or more)</span>
        <input
          name="password"
          type="password"
          required
          minLength={8}
          maxLength={72}
          autoComplete="new-password"
          className={ui.input}
        />
      </label>

      {state?.error && <p className={ui.error}>{state.error}</p>}

      <button disabled={pending} className={ui.button}>
        {pending ? "Creating your account..." : "Sign up"}
      </button>
    </form>
  );
}
