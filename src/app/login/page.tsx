import Link from "next/link";
import { DemoButton } from "../demo/demo-button";
import { LoginForm } from "./login-form";

export default function LoginPage() {
  return (
    <main className="mx-auto w-full max-w-sm px-6 py-16">
      <h1 className="text-2xl font-bold">Log in</h1>
      <p className="mt-2 text-gray-600">Welcome back to ShiftLedger.</p>
      <LoginForm />
      <p className="mt-6 text-sm text-gray-600">
        No account yet?{" "}
        <Link href="/signup" className="underline">
          Sign up
        </Link>
      </p>

      <div className="mt-8 border-t pt-8">
        <DemoButton />
      </div>
    </main>
  );
}
