import Link from "next/link";
import { notFound } from "next/navigation";

import { PlaceholderVisual } from "@/components/placeholder-visual";
import { Reveal } from "@/components/reveal";
import { getExperienceBySlug } from "@/lib/site-data";

export function generateStaticParams() {
  return [
    { slug: "frosting-art-workshop" },
    { slug: "pot-and-vase-painting" },
    { slug: "photo-magnet-booth" },
    { slug: "custom-diy-activity-stations" },
  ];
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const experience = getExperienceBySlug(resolvedParams.slug);

  return {
    title: experience ? `${experience.title} | Musklaay` : "Service | Musklaay",
  };
}

export default async function ServiceDetailPage({ params }) {
  const resolvedParams = await params;
  const experience = getExperienceBySlug(resolvedParams.slug);

  if (!experience) {
    notFound();
  }

  return (
    <>
      <section className="section-shell pt-32 sm:pt-40">
        <div className="site-container grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <Reveal>
            <span className="editorial-tag">{experience.label}</span>
            <h1 className="mt-6 font-display text-5xl leading-[0.9] tracking-[-0.05em] text-slate-900 sm:text-7xl">
              {experience.title}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">{experience.overview}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href={`/inquiry?service=${experience.slug}`} className="button-primary">
                Get a Quote
              </Link>
              <Link href="/services" className="button-secondary">
                Back to Services
              </Link>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <PlaceholderVisual
              title={experience.title}
              subtitle="Use this hero area for a service-specific photo or short gallery reel later."
              accent={experience.accent}
              size="hero"
            />
          </Reveal>
        </div>
      </section>

      <section className="section-shell">
        <div className="site-container grid gap-6 lg:grid-cols-3">
          {["Editorial gallery frame", "Table styling close-up", "Guest moment / finished output"].map((item, index) => (
            <Reveal key={item} delay={index * 80}>
              <PlaceholderVisual title={item} subtitle="Placeholder image block" accent={experience.accent} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-shell pt-2">
        <div className="site-container grid gap-6 lg:grid-cols-3">
          <Reveal className="card-surface p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">Ideal occasions</p>
            <ul className="mt-5 space-y-3 text-base leading-7 text-slate-600">
              {experience.idealOccasions.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-[var(--musklaay-blue)]" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="card-surface p-6" delay={100}>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">What it includes</p>
            <ul className="mt-5 space-y-3 text-base leading-7 text-slate-600">
              {experience.includes.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-[var(--musklaay-yellow)]" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="card-surface p-6" delay={180}>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">Customization</p>
            <ul className="mt-5 space-y-3 text-base leading-7 text-slate-600">
              {experience.customization.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-[var(--musklaay-light-blue)]" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section-shell">
        <div className="site-container">
          <Reveal className="card-surface p-6 sm:p-8 lg:p-10">
            <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <span className="editorial-tag">Ready to book</span>
                <h2 className="mt-5 font-display text-5xl leading-[0.94] tracking-[-0.05em] text-slate-900">
                  Tell Musklaay about your event and this service is pre-selected in the inquiry flow.
                </h2>
                <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
                  This detail template is reusable for every individual experience. Swap in photos, FAQs, or a fuller inclusions grid later without changing the structure.
                </p>
              </div>
              <Link href={`/inquiry?service=${experience.slug}`} className="button-primary">
                Get a Quote
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
