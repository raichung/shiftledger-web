// shared tailwind classes so every page looks the same

export const ui = {
  page: "mx-auto w-full px-6 py-10",
  card: "rounded-xl border border-zinc-800 bg-zinc-900/60 p-5",
  label: "text-sm text-zinc-400",
  input:
    "rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-zinc-100 outline-none placeholder:text-zinc-600 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/30",
  button:
    "inline-flex items-center justify-center gap-2 rounded-lg bg-violet-600 px-4 py-2 text-sm font-medium text-white hover:bg-violet-500 disabled:opacity-50",
  buttonGhost:
    "inline-flex items-center justify-center gap-2 rounded-lg border border-zinc-700 px-4 py-2 text-sm font-medium text-zinc-200 hover:border-zinc-500 hover:bg-zinc-900 disabled:opacity-50",
  link: "text-violet-400 hover:text-violet-300",
  error: "rounded-lg border border-red-900 bg-red-950/40 px-3 py-2 text-sm text-red-300",
  muted: "text-sm text-zinc-500",
};
