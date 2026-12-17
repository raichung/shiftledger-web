"use client";

import { useActionState } from "react";
import { Spinner } from "@/components/icons";
import { ui } from "@/components/ui";
import { startDemo } from "./actions";

// primary on the home page, quieter on the login page
export function DemoButton({ quiet = false }: { quiet?: boolean }) {
  const [state, formAction, pending] = useActionState(startDemo, undefined);

  return (
    <form action={formAction}>
      <button disabled={pending} className={`w-full ${quiet ? ui.buttonGhost : ui.button}`}>
        {pending && <Spinner className="h-4 w-4" />}
        {pending ? "Setting up your demo..." : "Try the demo"}
      </button>
      <p className="mt-2 text-xs text-zinc-500">
        Makes a throwaway account with two jobs and a fortnight of shifts. Can take a minute if the API is asleep.
      </p>
      {state?.error && <p className={`mt-2 ${ui.error}`}>{state.error}</p>}
    </form>
  );
}
