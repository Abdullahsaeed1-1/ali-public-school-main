import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { principals } from "@/data/principals";

/**
 * "A word from our Principal" — one line from a campus Principal's message.
 *
 * Renders nothing until a `pullQuote` is set in `src/data/principals.ts`.
 * (It used to quote the previous Principal, removed at the school's request.)
 */
export function LeadershipWord() {
  const principal = principals.find((p) => p.pullQuote);
  if (!principal) return null;

  return (
    <section className="relative overflow-hidden bg-sand px-6 py-24">
      <Reveal className="relative z-10 mx-auto max-w-3xl text-center md:pl-10">
        <p className="font-sans text-xs font-semibold uppercase tracking-wider text-maroon">
          A Word From Our Principal
        </p>
        <p className="mt-6 font-display text-2xl italic leading-snug text-navy-ink md:text-3xl">
          &ldquo;{principal.pullQuote}&rdquo;
        </p>
        <p className="mt-4 text-sm font-medium text-navy-ink/70">
          {principal.name}, Principal, {principal.campus}
        </p>
        <Link
          href={`/principals-message/#${principal.id}`}
          className="mt-8 inline-block text-sm font-semibold text-maroon hover:underline"
        >
          Read the full message →
        </Link>
      </Reveal>
    </section>
  );
}
