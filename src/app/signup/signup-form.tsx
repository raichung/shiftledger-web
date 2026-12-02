"use client";

import { useActionState } from "react";
import { signup } from "./actions";

export function SignupForm() {
  const [state, formAction, pending] = useActionState(signup, undefined);

  return (
    <form action={formAction} className="mt-8 flex flex-col gap-4">
      <label className="flex flex-col gap-1">
        <span className="text-sm text-gray-600">Your name</span>
        <input
          name="name"
          required
          maxLength={100}
          autoComplete="given-name"
          defaultValue={state?.name}
          className="rounded border px-3 py-2"
        />
      </label>
      <label className="flex flex-col gap-1">
        <span className="text-sm text-gray-600">Email</span>
        <input
          name="email"
          type="email"
          required
          maxLength={255}
          autoComplete="email"
          defaultValue={state?.email}
          className="rounded border px-3 py-2"
        />
      </label>
      <label className="flex flex-col gap-1">
        <span className="text-sm text-gray-600">Password (8 characters or more)</span>
        <input
          name="password"
          type="password"
          required
          minLength={8}
          maxLength={72}
          autoComplete="new-password"
          className="rounded border px-3 py-2"
        />
      </label>

      {state?.error && <p className="text-sm text-red-600">{state.error}</p>}

      <button
        disabled={pending}
        className="rounded bg-black px-4 py-2 text-white disabled:opacity-50 dark:bg-white dark:text-black"
      >
        {pending ? "Creating your account..." : "Sign up"}
      </button>
    </form>
  );
}
