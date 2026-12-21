"use client";

import { useEffect, useState } from "react";

type Status =
  | { state: "up"; app: string; status: string }
  | { state: "waking" }
  | { state: "down"; detail: string }
  | { state: "blocked" };

// every 15 seconds is plenty, asking more often can get the API rate limited
const CHECK_EVERY_MS = 15_000;
const GIVE_UP_AFTER_MS = 10 * 60_000;
// a cold start usually takes 1 to 3 minutes, used for the rough progress bar
const USUAL_WAKE_MS = 3 * 60_000;

// Live backend status for the home page.
// Keeps asking /api/status until the API is up, and says what is going on while it waits.
export function ApiStatus() {
  const [result, setResult] = useState<Status | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const [round, setRound] = useState(0); // bumping this starts the checks again

  useEffect(() => {
    let stopped = false;
    const start = Date.now();
    const timer = setInterval(() => setElapsed(Date.now() - start), 1000);

    async function checkUntilUp() {
      while (!stopped) {
        const status: Status = await fetch("/api/status", { cache: "no-store" })
          .then((res) => res.json())
          .catch(() => ({ state: "waking" }));
        if (stopped) return;

        setResult(status);
        // stop on success, on a firewall block, or after waiting too long
        if (status.state === "up" || status.state === "blocked" || Date.now() - start > GIVE_UP_AFTER_MS) {
          clearInterval(timer);
          setElapsed(Date.now() - start);
          return;
        }
        await new Promise((r) => setTimeout(r, CHECK_EVERY_MS));
      }
    }

    checkUntilUp();
    return () => {
      stopped = true;
      clearInterval(timer);
    };
  }, [round]);

  function tryAgain() {
    setResult(null);
    setElapsed(0);
    setRound((r) => r + 1);
  }

  // first check still running
  if (!result) {
    return (
      <p className="flex items-center gap-2 text-zinc-400">
        <Dot colour="bg-zinc-500" ping />
        Checking the API...
      </p>
    );
  }

  if (result.state === "up") {
    return (
      <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-emerald-400">
        <Dot colour="bg-emerald-400" ping />
        Connected to {result.app} ({result.status})
        {elapsed > 10_000 && <span className="text-zinc-500">· woke up in {clock(elapsed)}</span>}
      </p>
    );
  }

  if (result.state === "blocked") {
    return (
      <div className="space-y-3">
        <p className="flex items-center gap-2 text-red-400">
          <Dot colour="bg-red-400" />
          The API&apos;s host is limiting requests right now. Please try again in a few minutes.
        </p>
        <button type="button" onClick={tryAgain} className="text-sm text-violet-400 hover:text-violet-300">
          Try again &rarr;
        </button>
      </div>
    );
  }

  if (elapsed > GIVE_UP_AFTER_MS) {
    return (
      <div className="space-y-3">
        <p className="flex items-center gap-2 text-red-400">
          <Dot colour="bg-red-400" />
          Still no answer after 10 minutes. Something might be wrong with the server.
        </p>
        <button type="button" onClick={tryAgain} className="text-sm text-violet-400 hover:text-violet-300">
          Try again &rarr;
        </button>
      </div>
    );
  }

  if (result.state === "down") {
    return (
      <p className="flex items-center gap-2 text-red-400">
        <Dot colour="bg-red-400" ping />
        The API is awake but having trouble ({result.detail}). Checking again... {clock(elapsed)}
      </p>
    );
  }

  // waking up
  const progress = Math.min(95, Math.round((elapsed / USUAL_WAKE_MS) * 100));
  return (
    <div className="space-y-3">
      <p className="flex items-center gap-2 text-amber-400">
        <Dot colour="bg-amber-400" ping />
        {wakingMessage(elapsed)}
        <span className="ml-auto font-mono text-xs text-zinc-500">{clock(elapsed)}</span>
      </p>
      <div className="h-1.5 overflow-hidden rounded-full bg-zinc-800">
        <div className="h-full rounded-full bg-amber-400 transition-all duration-1000" style={{ width: `${progress}%` }} />
      </div>
      <p className="text-xs text-zinc-500">
        The API runs on free hosting, which sleeps when nobody uses it. It usually takes 1 to 3 minutes to wake up.
        This page will update by itself.
      </p>
    </div>
  );
}

// what to say while waiting, based on how long it has been
function wakingMessage(ms: number) {
  if (ms < 20_000) return "The server was asleep. Sending it a wake-up call...";
  if (ms < 60_000) return "Render is starting the server...";
  if (ms < 150_000) return "Starting Spring Boot and connecting to the database...";
  return "Nearly there, free hosting is a bit slow to start...";
}

// 83000 -> "1:23"
function clock(ms: number) {
  const s = Math.floor(ms / 1000);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

// little status light, it pulses while things are live
function Dot({ colour, ping = false }: { colour: string; ping?: boolean }) {
  return (
    <span className="relative flex h-2.5 w-2.5 shrink-0">
      {ping && <span className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-60 ${colour}`} />}
      <span className={`relative inline-flex h-2.5 w-2.5 rounded-full ${colour}`} />
    </span>
  );
}
