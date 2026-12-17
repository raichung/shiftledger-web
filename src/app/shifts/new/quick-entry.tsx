"use client";

import { useActionState, useRef, useState } from "react";
import { Check, Cross, Sparkle, Spinner, Warning } from "@/components/icons";
import { ui } from "@/components/ui";
import { formatClock, formatPlainDay } from "@/lib/format";
import { readShift, type ShiftValues } from "./actions";
import { ShiftForm } from "./shift-form";

type JobOption = { id: number; name: string };

const MAX = 300;

// type the shift in plain words, the ai fills the normal form, the user checks it and saves
export function QuickEntry({ jobs }: { jobs: JobOption[] }) {
  const [read, readAction, reading] = useActionState(readShift, undefined);
  const [text, setText] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  // two examples using the user's own job so they actually work
  const job = jobs[0].name;
  const examples = [`${job} 9am to 5pm today, 30 min lunch`, `worked at ${job} saturday 10am to 4pm`];

  return (
    <>
      <section className="mt-6 rounded-xl border border-violet-500/30 bg-gradient-to-b from-violet-500/10 to-zinc-900/60 p-5">
        <div className="flex items-center gap-2">
          <Sparkle className="h-5 w-5 text-violet-400" />
          <h2 className="font-semibold">Quick log with AI</h2>
          <span className="rounded-full bg-violet-500/20 px-2 py-0.5 text-xs font-medium text-violet-300">Beta</span>
        </div>
        <p className="mt-1 text-sm text-zinc-400">Type it like a text message. AI fills in the form, you check it and save.</p>

        <form ref={formRef} action={readAction} className="mt-4">
          <div className="relative">
            <textarea
              name="text"
              required
              maxLength={MAX}
              rows={2}
              value={text}
              onChange={(e) => setText(e.target.value)}
              // enter sends, shift + enter makes a new line
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  if (text.trim() && !reading) formRef.current?.requestSubmit();
                }
              }}
              placeholder={examples[0]}
              className={`w-full resize-none pb-6 ${ui.input}`}
            />
            <span className="absolute right-3 bottom-2 text-xs text-zinc-600">
              {text.length}/{MAX}
            </span>
          </div>

          <div className="mt-2 flex flex-wrap items-center gap-2">
            <span className="text-xs text-zinc-500">Try:</span>
            {examples.map((ex) => (
              <button
                key={ex}
                type="button"
                onClick={() => setText(ex)}
                className="rounded-full border border-zinc-700 bg-zinc-950 px-3 py-1 text-xs text-zinc-300 hover:border-violet-500 hover:text-violet-200"
              >
                {ex}
              </button>
            ))}
          </div>

          <button disabled={reading || !text.trim()} className={`mt-4 ${ui.button}`}>
            {reading ? <Spinner className="h-4 w-4" /> : <Sparkle className="h-4 w-4" />}
            {reading ? "Reading your shift..." : "Fill the form for me"}
          </button>
        </form>

        {reading ? <Thinking /> : read && <Result read={read} jobs={jobs} />}

        <p className="mt-4 text-xs text-zinc-500">Nothing is saved until you press Save shift.</p>
      </section>

      <section className={`mt-6 ${ui.card}`}>
        <div className="flex items-center justify-between">
          <h2 className="font-semibold">Shift details</h2>
          {read?.draft && (
            <span className="inline-flex items-center gap-1 rounded-full bg-violet-500/15 px-2 py-0.5 text-xs font-medium text-violet-300">
              <Sparkle className="h-3 w-3" />
              Filled by AI, please check
            </span>
          )}
        </div>
        {!read?.draft && <p className={`mt-1 ${ui.muted}`}>Or fill it in yourself.</p>}

        {/* a new key makes the form start fresh with the ai's values */}
        <ShiftForm key={read?.version ?? 0} jobs={jobs} draft={read?.draft} />
      </section>
    </>
  );
}

// shown while the ai is working
function Thinking() {
  return (
    <div className="mt-4 rounded-lg border border-violet-500/20 bg-zinc-950 p-4">
      <p className="text-sm text-violet-300">Working out the job, date and times...</p>
      <div className="mt-3 space-y-2">
        <div className="h-3 w-3/4 animate-pulse rounded bg-violet-500/15" />
        <div className="h-3 w-1/2 animate-pulse rounded bg-violet-500/15" />
      </div>
    </div>
  );
}

type ReadResult = NonNullable<Awaited<ReturnType<typeof readShift>>>;

// what the ai understood, in plain words
function Result({ read, jobs }: { read: ReadResult; jobs: JobOption[] }) {
  if (read.error) {
    return (
      <div className="mt-4 flex gap-3 rounded-lg border border-red-900 bg-red-950/40 p-4 text-sm">
        <Cross className="mt-0.5 h-5 w-5 shrink-0 text-red-400" />
        <div>
          <p className="font-medium text-red-300">{read.error}</p>
          <p className="mt-1 text-zinc-400">No problem, the form below still works.</p>
        </div>
      </div>
    );
  }
  if (!read.draft) return null;

  const d = read.draft;
  const problems = read.problems ?? [];
  const allGood = problems.length === 0;
  const job = jobs.find((j) => String(j.id) === d.jobId)?.name;
  const hours = paidHours(d);

  const rows: [string, string | undefined][] = [
    ["Job", job],
    ["Date", d.date ? formatPlainDay(d.date) : undefined],
    ["Time", d.start && d.end ? `${formatClock(d.start)} to ${formatClock(d.end)}` : undefined],
    ["Break", `${d.breakMinutes || 0} min`],
    ["Paid hours", hours === null ? undefined : `${hours} h`],
  ];
  if (d.note) rows.push(["Note", d.note]);

  return (
    <div
      className={`mt-4 rounded-lg border bg-zinc-950 p-4 text-sm ${
        allGood ? "border-emerald-800" : "border-amber-700"
      }`}
    >
      <div className="flex items-center gap-2">
        {allGood ? <Check className="h-5 w-5 text-emerald-400" /> : <Warning className="h-5 w-5 text-amber-400" />}
        <p className="font-medium">{allGood ? "Got it! Here's what I understood" : "Almost there, a few things to check"}</p>
      </div>

      <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1">
        {rows.map(([label, value]) => (
          <div key={label} className="contents">
            <dt className="text-zinc-500">{label}</dt>
            <dd className={value ? "font-medium text-zinc-100" : "text-amber-400"}>{value ?? "Not sure"}</dd>
          </div>
        ))}
      </dl>

      {!allGood && (
        <ul className="mt-3 list-disc space-y-0.5 pl-5 text-amber-300">
          {problems.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      )}

      <p className="mt-3 text-zinc-400">
        {allGood ? "Check the form below, then press Save shift." : "Fix these in the form below, then press Save shift."}
      </p>
    </div>
  );
}

// paid hours from the draft, night shifts roll past midnight
function paidHours(d: ShiftValues) {
  if (!d.start || !d.end) return null;
  const toMin = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5));
  let minutes = toMin(d.end) - toMin(d.start);
  if (minutes <= 0) minutes += 24 * 60;
  minutes -= Number(d.breakMinutes || 0);
  return Math.round((minutes / 60) * 100) / 100;
}
