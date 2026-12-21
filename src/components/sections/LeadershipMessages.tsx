import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { principals, principalsWithMessages } from "@/data/principals";
import { site } from "@/data/site";

/**
 * Who leads the school: the CEO and the two campus Principals.
 *
 * Mr. Ali Afridi is named as CEO by the school's own news archive (Parents'
 * Day 2016); the Principals come from `src/data/principals.ts`. The previous
 * Principal has been removed at the school's request.
 *
 * The legacy site also carried three "teachers" — Martha Jackson, Tom Brown and
 * Lucy Allen — sharing one identical bio. They are WordPress template dummies.
 * There is no staff section here and there will not be one until the school
 * supplies real names and photographs.
 */
export function LeadershipMessages() {
  const { ceo } = site.leadership;
  const people = [
    ceo,
    ...principals.map((p) => ({ name: p.name, role: `Principal, ${p.campus}` })),
  ];

  return (
    <section className="bg-sand px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <SectionHeading eyebrow="Leadership" title="Who leads the school" />

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {people.map((person) => (
            <Reveal key={person.role}>
              <div className="h-full rounded-2xl border-t-2 border-torch bg-paper p-6">
                <p className="font-display text-lg font-semibold text-navy-ink">
                  {person.name}
                </p>
                <p className="mt-1 font-sans text-xs font-semibold uppercase tracking-wider text-maroon">
                  {person.role}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* An opening paragraph from each Principal whose message has arrived,
            then the full letters on their own page. */}
        {principalsWithMessages.length > 0 && (
          <div className="mx-auto mt-16 grid max-w-5xl gap-12 md:grid-cols-2">
            {principalsWithMessages.map((principal, i) => (
              <Reveal key={principal.id} delay={120 + i * 80}>
                <p className="font-sans text-xs font-semibold uppercase tracking-wider text-maroon">
                  Principal&apos;s Message · {principal.campus}
                </p>
                <p className="mt-1 font-display text-lg font-semibold text-navy-ink">
                  {principal.name}
                </p>
                <p className="mt-5 text-sm leading-relaxed text-navy-ink/80">
                  {principal.message![0]}
                </p>
                <Link
                  href={`/principals-message/#${principal.id}`}
                  className="mt-6 inline-block text-sm font-semibold text-maroon hover:underline"
                >
                  Read the full message →
                </Link>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
