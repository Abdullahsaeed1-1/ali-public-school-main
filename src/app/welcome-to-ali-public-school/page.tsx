import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { introduction } from "@/data/about";
import { principals } from "@/data/principals";
import { site } from "@/data/site";
import { buildMetadata } from "@/lib/metadata";

const PATH = "/welcome-to-ali-public-school/";

export const metadata: Metadata = buildMetadata({
  title: "Welcome to Ali Public School",
  description:
    "Welcome to Ali Public School in Badaber, Peshawar. Our motto is “Quality in Everything”: nurturing the whole child, academically and in character.",
  path: PATH,
});

/**
 * The legacy welcome page — a Google sitelink under the homepage and a top-5
 * result for "Ali Public School Peshawar". Its text, verified against the live
 * page on 16 October 2026, was the school's motto paragraph followed by the
 * previous Principal's message. The motto paragraph is kept as published
 * (British spelling of "fulfilment" aside). The message and portrait were
 * removed at the school's request (December 2026); the page now continues
 * with the school's own introduction and links to the campus Principals.
 */
export default function WelcomePage() {
  return (
    <>
      <section className="bg-sand px-6 pb-4 pt-40">
        <div className="mx-auto max-w-3xl">
          <Breadcrumbs
            trail={[
              { name: "Home", path: "/" },
              { name: "Welcome to Ali Public School", path: PATH },
            ]}
          />
          <h1 className="mt-6 font-display text-4xl font-semibold leading-tight text-navy-ink md:text-5xl">
            Welcome to Ali Public School
          </h1>
        </div>
      </section>

      <article className="bg-sand px-6 pb-20 pt-6">
        <div className="mx-auto max-w-3xl">
          <p className="font-display text-xl leading-relaxed text-navy-ink md:text-2xl">
            At Ali Public School our motto is &lsquo;{site.tagline}&rsquo;. We
            live by our motto in delivering quality education at the doorstep of
            the community we serve.
          </p>
          <p className="mt-6 text-base leading-relaxed text-navy-ink/85">
            Our aim is to provide the right environment for nurturing the
            intellectual and character building aspects of our students. We
            &lsquo;mine for gold&rsquo; in each child, encouraging them to
            succeed on the pathway that&rsquo;s right for them. At Ali Public
            School we focus on developing the whole person. Creative, social,
            emotional and confidence developments are as important as academic
            achievement. Our guiding values are care, compassion, challenge,
            fulfilment and commitment. Our small class sizes ensure that every
            child is known and cared for. Many of our prospective parents say,
            &ldquo;I want a school where my child will be happy&rdquo;, and Ali
            Public School becomes their choice.
          </p>

          {/* The rest of the school's own INTRODUCTION (reference 2.4). It
              replaces the previous Principal's message, removed at the
              school's request, so the page keeps its substance. */}
          <p className="mt-6 text-base leading-relaxed text-navy-ink/85">
            {introduction[0]}
          </p>
          <p className="mt-6 text-base leading-relaxed text-navy-ink/85">
            {introduction[2]} {introduction[3]}
          </p>

          <h2 className="mt-14 font-display text-2xl font-semibold text-navy-ink">
            Messages from our Principals
          </h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {principals.map((principal) => (
              <li key={principal.id}>
                <Link
                  href={`/principals-message/#${principal.id}`}
                  className="group block h-full rounded-2xl border border-navy-ink/10 bg-paper p-6 transition-colors duration-150 hover:border-maroon/40"
                >
                  <span className="block font-display text-lg font-semibold text-navy-ink group-hover:text-maroon">
                    {principal.name}
                  </span>
                  <span className="mt-1 block font-sans text-xs font-semibold uppercase tracking-wider text-maroon">
                    Principal, {principal.campus}
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-14 flex flex-wrap gap-x-8 gap-y-3 font-sans text-xs font-semibold uppercase tracking-wider">
            <Link href="/about-us/overview/" className="text-maroon hover:underline">
              What makes us different →
            </Link>
            <Link href="/academics/admission-policy/" className="text-maroon hover:underline">
              Admission policy →
            </Link>
            <Link href="/contact-us/" className="text-maroon hover:underline">
              Visit us →
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
