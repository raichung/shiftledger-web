import { LoginForm } from "./login-form";

export default function LoginPage() {
  return (
    <main className="mx-auto w-full max-w-sm px-6 py-16">
      <h1 className="text-2xl font-bold">Log in</h1>
      <p className="mt-2 text-gray-600">Welcome back to ShiftLedger.</p>
      <LoginForm />
    </main>
  );
}
