import Link from "next/link";
import { Clock } from "./icons";

// small clock mark plus the name
export function Logo({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className="inline-flex items-center gap-2 font-semibold tracking-tight text-zinc-100">
      <span className="grid h-7 w-7 place-items-center rounded-lg bg-violet-600 text-white">
        <Clock className="h-4 w-4" />
      </span>
      ShiftLedger
    </Link>
  );
}
