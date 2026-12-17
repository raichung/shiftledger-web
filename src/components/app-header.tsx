import Link from "next/link";
import { logout } from "@/app/login/actions";
import { Logo } from "./logo";

const links = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/shifts/new", label: "Log shift" },
  { href: "/jobs/new", label: "Add job" },
];

// top bar for pages you see once logged in
export function AppHeader() {
  return (
    <header className="border-b border-zinc-800/80 bg-zinc-950/80">
      <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-6 py-3">
        <Logo href="/dashboard" />
        <nav className="flex items-center gap-1 text-sm">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="rounded-lg px-3 py-1.5 text-zinc-400 hover:bg-zinc-900 hover:text-zinc-100">
              {l.label}
            </Link>
          ))}
          <form action={logout}>
            <button className="rounded-lg px-3 py-1.5 text-zinc-500 hover:bg-zinc-900 hover:text-zinc-100">Log out</button>
          </form>
        </nav>
      </div>
    </header>
  );
}
