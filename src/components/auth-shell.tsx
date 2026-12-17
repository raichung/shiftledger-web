import { Logo } from "./logo";
import { ui } from "./ui";

// centred card used by log in and sign up
export function AuthShell({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <main className="relative flex flex-1 items-center justify-center overflow-hidden px-6 py-12">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[36rem] -translate-x-1/2 rounded-full bg-violet-700/20 blur-3xl" />
      <div className="relative w-full max-w-sm">
        <Logo />
        <div className={`mt-6 ${ui.card}`}>
          <h1 className="text-xl font-semibold">{title}</h1>
          <p className="mt-1 text-sm text-zinc-400">{subtitle}</p>
          {children}
        </div>
      </div>
    </main>
  );
}
