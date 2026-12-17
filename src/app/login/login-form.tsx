"use client";

import { useActionState } from "react";
import { ui } from "@/components/ui";
import { login } from "./actions";

export function LoginForm() {
  // state has the error from the server, pending is true while it's working
  const [state, formAction, pending] = useActionState(login, undefined);

  return (
    <form action={formAction} className="mt-6 flex flex-col gap-4">
      <label className="flex flex-col gap-1">
        <span className={ui.label}>Email</span>
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          defaultValue={state?.email}
          className={ui.input}
        />
      </label>
      <label className="flex flex-col gap-1">
        <span className={ui.label}>Password</span>
        <input
          name="password"
          type="password"
          required
          autoComplete="current-password"
          className={ui.input}
        />
      </label>

      {state?.error && <p className={ui.error}>{state.error}</p>}

      <button disabled={pending} className={ui.button}>
        {pending ? "Logging in..." : "Log in"}
      </button>
    </form>
  );
}
