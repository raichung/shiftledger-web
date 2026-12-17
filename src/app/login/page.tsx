import Link from "next/link";
import { AuthShell } from "@/components/auth-shell";
import { ui } from "@/components/ui";
import { DemoButton } from "../demo/demo-button";
import { LoginForm } from "./login-form";

export default function LoginPage() {
  return (
    <AuthShell title="Log in" subtitle="Welcome back to ShiftLedger.">
      <LoginForm />
      <p className="mt-6 text-sm text-zinc-400">
        No account yet?{" "}
        <Link href="/signup" className={ui.link}>
          Sign up
        </Link>
      </p>

      <div className="mt-6 border-t border-zinc-800 pt-6">
        <DemoButton quiet />
      </div>
    </AuthShell>
  );
}
