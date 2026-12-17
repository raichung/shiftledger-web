import Link from "next/link";
import { Suspense } from "react";
import { Code, Dollar, Shield, Sparkle, Clock } from "@/components/icons";
import { Logo } from "@/components/logo";
import { ui } from "@/components/ui";
import { DemoButton } from "./demo/demo-button";

type Ping = { status: string; app: string };

// runs on the server, so there are no CORS issues and the API url stays private
async function getApiStatus(): Promise<Ping | null> {
  try {
    const res = await fetch(`${process.env.API_URL}/api/v1/ping`, { cache: "no-store" });
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}

// Only this small piece waits for the API. The rest of the page shows right away.
async function ApiStatus() {
  const ping = await getApiStatus();
  if (!ping) {
    return (
      <p className="flex items-center gap-2 text-amber-400">
        <Dot colour="bg-amber-400" />
        Could not reach the API. It might be waking up, try again in a minute.
      </p>
    );
  }
  return (
    <p className="flex items-center gap-2 text-emerald-400">
      <Dot colour="bg-emerald-400" ping />
      Connected to {ping.app} ({ping.status})
    </p>
  );
}

const features = [
  {
    icon: Dollar,
    title: "Pay worked out for you",
    text: "Weekday, Saturday, Sunday and public holiday rates, even for shifts that run past midnight.",
  },
  {
    icon: Clock,
    title: "Visa hours tracked",
    text: "Shows hours used and left in each fortnight, and warns before you go over 48.",
  },
  {
    icon: Sparkle,
    title: "AI quick log",
    text: "Type \"worked 9 to 5 today\" and Claude fills in the form. You check it, then save.",
  },
  {
    icon: Shield,
    title: "Secure by default",
    text: "JWT login, BCrypt passwords, and every user only ever sees their own data.",
  },
];

const stack = [
  "Java 21",
  "Spring Boot 4",
  "Spring Security (JWT)",
  "PostgreSQL",
  "Flyway",
  "Spring AI + Claude",
  "JUnit 5 + Testcontainers",
  "GitHub Actions",
  "Next.js",
  "Render + Neon + Vercel",
];

const codeLinks = [
  { label: "API code", href: "https://github.com/raichung/shiftledger" },
  { label: "Frontend code", href: "https://github.com/raichung/shiftledger-web" },
  { label: "Live API docs", href: "https://shiftledger-65u6.onrender.com/swagger-ui/index.html" },
];

export default function Home() {
  return (
    <main className="relative overflow-hidden">
      {/* soft violet glow behind the hero */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-violet-700/25 blur-3xl" />

      <div className="relative mx-auto max-w-4xl px-6">
        <header className="flex items-center justify-between py-5">
          <Logo />
          <nav className="flex items-center gap-2 text-sm">
            <Link href="/login" className="rounded-lg px-3 py-1.5 text-zinc-300 hover:bg-zinc-900">
              Log in
            </Link>
            <Link href="/signup" className={ui.buttonGhost}>
              Sign up
            </Link>
          </nav>
        </header>

        <section className="pt-14 pb-10">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs text-violet-300">
            <Sparkle className="h-3 w-3" />
            Now with AI quick log
          </span>
          <h1 className="mt-5 max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">
            Shifts, pay and visa hours. <span className="text-violet-400">Sorted.</span>
          </h1>
          <p className="mt-4 max-w-xl text-lg text-zinc-400">
            ShiftLedger works out casual pay across penalty rates and keeps students on a visa under the 48 hour
            fortnight limit.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-start">
            <div className="sm:w-64">
              <DemoButton />
            </div>
            <Link href="/signup" className={ui.buttonGhost}>
              Create an account
            </Link>
          </div>

          <div className={`mt-10 ${ui.card}`}>
            <p className="text-xs font-medium tracking-wide text-zinc-500 uppercase">Backend status</p>
            <div className="mt-2 text-sm">
              <Suspense
                fallback={
                  <p className="flex items-center gap-2 text-zinc-400">
                    <Dot colour="bg-zinc-500" ping />
                    Checking the API...
                  </p>
                }
              >
                <ApiStatus />
              </Suspense>
            </div>
          </div>
        </section>

        <section className="grid gap-4 pb-12 sm:grid-cols-2">
          {features.map((f) => (
            <div key={f.title} className={ui.card}>
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-violet-500/15 text-violet-300">
                <f.icon className="h-5 w-5" />
              </span>
              <h2 className="mt-3 font-medium">{f.title}</h2>
              <p className="mt-1 text-sm text-zinc-400">{f.text}</p>
            </div>
          ))}
        </section>

        <section className={`mb-12 ${ui.card}`}>
          <div className="flex items-center gap-2">
            <Code className="h-5 w-5 text-violet-400" />
            <h2 className="font-medium">How it&apos;s built</h2>
          </div>
          <p className="mt-1 text-sm text-zinc-400">
            A Spring Boot REST API with a Next.js frontend, tested in CI and deployed on every merge.
          </p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {stack.map((s) => (
              <li key={s} className="rounded-full border border-zinc-800 bg-zinc-950 px-3 py-1 font-mono text-xs text-zinc-300">
                {s}
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-wrap gap-4 text-sm">
            {codeLinks.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className={ui.link}>
                {l.label} &rarr;
              </a>
            ))}
          </div>
        </section>

        <footer className="border-t border-zinc-800 py-6 text-sm text-zinc-500">
          Built by Raichung Pun Magar in Adelaide.
        </footer>
      </div>
    </main>
  );
}

// little status light, it pulses while things are live
function Dot({ colour, ping = false }: { colour: string; ping?: boolean }) {
  return (
    <span className="relative flex h-2.5 w-2.5">
      {ping && <span className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-60 ${colour}`} />}
      <span className={`relative inline-flex h-2.5 w-2.5 rounded-full ${colour}`} />
    </span>
  );
}
