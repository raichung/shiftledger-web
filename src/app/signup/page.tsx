import Link from "next/link";
import { AuthShell } from "@/components/auth-shell";
import { ui } from "@/components/ui";
import { SignupForm } from "./signup-form";

export default function SignupPage() {
  return (
    <AuthShell title="Create an account" subtitle="Track your shifts, pay and visa hours.">
      <SignupForm />
      <p className="mt-6 text-sm text-zinc-400">
        Already have an account?{" "}
        <Link href="/login" className={ui.link}>
          Log in
        </Link>
      </p>
    </AuthShell>
  );
}
