import type { Metadata } from "next";
import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { alt, media } from "@/data/media";
import { principals } from "@/data/principals";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Principals' Messages",
  description:
    "Messages from the Principals of Ali Public School & College, Badaber, Peshawar: the Junior & Girls Campus and the Boys Campus.",
  path: "/principals-message/",
});

/**
 * A message from each campus Principal, one after the other, set as letters:
 * one column, generous measure, nothing competing with the words.
 *
 * Everything comes from `src/data/principals.ts` and only what is filled in
 * is shown — a photograph, bio or message appears as soon as the school
 * supplies it and Ali Uncle approves it. The URL stays /principals-message/:
 * the old /2015/11/07/principal/ link redirects here.
 */
export default function PrincipalsMessagePage() {
  return (
    <>
      <section className="relative isolate flex min-h-[45vh] items-end overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <Image
            src={media.schoolFront}
            alt={alt.campus}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-navy-ink/75" />
        </div>
        <div className="mx-auto w-full max-w-3xl px-6 pb-14 pt-40">
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.24em] text-torch">
            Leadership
          </p>
          <h1 className="mt-4 font-display text-4xl font-semibold text-paper md:text-5xl">
            Principals&apos; Messages
          </h1>
        </div>
      </section>

      {principals.map((principal, i) => (
        <article
          key={principal.id}
          id={principal.id}
          className={`scroll-mt-28 px-6 py-20 ${i % 2 ? "bg-paper" : "bg-sand"}`}
        >
          <div className="mx-auto max-w-2xl">
            <Reveal>
              <p className="font-sans text-xs font-semibold uppercase tracking-wider text-maroon">
                Principal, {principal.campus}
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-navy-ink">
                {principal.name}
              </h2>

              {principal.photo && (
                <Image
                  src={principal.photo}
                  alt={`${principal.name}, Principal, ${principal.campus}, Ali Public School`}
                  width={800}
                  height={1000}
                  sizes="(min-width: 768px) 20rem, 100vw"
                  className="mt-8 h-auto w-full max-w-xs rounded-2xl border border-navy-ink/10"
                />
              )}

              {principal.message && principal.message.length > 0 && (
                <>
                  {/* The opening paragraph set larger, as the thesis of the letter. */}
                  <p className="mt-8 font-display text-xl leading-relaxed text-navy-ink md:text-2xl">
                    {principal.message[0]}
                  </p>
                  <div className="mt-6 space-y-5 text-base leading-relaxed text-navy-ink/85">
                    {principal.message.slice(1).map((paragraph, j) => (
                      <p key={j}>{paragraph}</p>
                    ))}
                  </div>
                  <p className="mt-8 font-display text-lg font-semibold text-navy-ink">
                    {principal.name}
                    <span className="mt-1 block font-sans text-xs font-semibold uppercase tracking-wider text-maroon">
                      Principal, {principal.campus}
                    </span>
                  </p>
                </>
              )}

              {principal.bio && principal.bio.length > 0 && (
                <footer className="mt-12 border-t border-navy-ink/15 pt-6">
                  <p className="font-sans text-xs font-semibold uppercase tracking-wider text-maroon">
                    About {principal.name}
                  </p>
                  <div className="mt-3 space-y-3 text-sm leading-relaxed text-navy-ink/75">
                    {principal.bio.map((paragraph, j) => (
                      <p key={j}>{paragraph}</p>
                    ))}
                  </div>

                  {(principal.qualifications?.length || principal.experience) && (
                    <dl className="mt-8 grid gap-6 text-sm sm:grid-cols-2">
                      {principal.qualifications && principal.qualifications.length > 0 && (
                        <div>
                          <dt className="font-sans text-xs font-semibold uppercase tracking-wider text-maroon">
                            Qualifications
                          </dt>
                          <dd className="mt-2">
                            <ul className="space-y-1 text-navy-ink/80">
                              {principal.qualifications.map((q) => (
                                <li key={q}>{q}</li>
                              ))}
                            </ul>
                          </dd>
                        </div>
                      )}
                      {principal.experience && (
                        <div>
                          <dt className="font-sans text-xs font-semibold uppercase tracking-wider text-maroon">
                            Experience
                          </dt>
                          <dd className="mt-2 text-navy-ink/80">{principal.experience}</dd>
                        </div>
                      )}
                    </dl>
                  )}
                </footer>
              )}
            </Reveal>
          </div>
        </article>
      ))}
    </>
  );
}
