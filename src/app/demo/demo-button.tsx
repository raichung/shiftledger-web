"use client";

import { useActionState } from "react";
import { startDemo } from "./actions";

export function DemoButton() {
  const [state, formAction, pending] = useActionState(startDemo, undefined);

  return (
    <form action={formAction}>
      <button
        disabled={pending}
        className="w-full rounded border px-4 py-2 font-medium disabled:opacity-50"
      >
        {pending ? "Setting up your demo..." : "Try the demo"}
      </button>
      <p className="mt-2 text-xs text-gray-500">
        Makes a throwaway account with two jobs and a fortnight of shifts. Can take a minute if the API is asleep.
      </p>
      {state?.error && <p className="mt-2 text-sm text-red-600">{state.error}</p>}
    </form>
  );
}
