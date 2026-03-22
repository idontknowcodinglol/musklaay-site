import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { WorkshopCard } from "@/components/workshop-card";
import { workshops } from "@/lib/site-data";

export const metadata = {
  title: "Workshops | Musklaay",
};

export default function WorkshopsPage() {
  return (
    <>
      <PageHero
        eyebrow="Upcoming workshops"
        title="Ticketed sessions, preview drops, and small-group art gatherings."
        description="Built to support upcoming events now and scale into fuller workshop programming later."
        primaryHref="/contact"
        primaryLabel="Join the waitlist"
        secondaryHref="/inquiry"
        secondaryLabel="Host a private session"
        accent="mint"
      />

      <section className="section-shell">
        <div className="site-container">
          <SectionHeading
            eyebrow="Dates"
            title="Upcoming sessions."
            description="If there are no active dates later, this layout already has an empty state ready."
          />
          {workshops.length ? (
            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {workshops.map((workshop, index) => (
                <Reveal key={workshop.slug} delay={index * 80}>
                  <WorkshopCard workshop={workshop} />
                </Reveal>
              ))}
            </div>
          ) : (
            <Reveal className="card-surface mt-10 p-8 text-center">
              <h2 className="font-display text-4xl leading-none tracking-[-0.04em] text-slate-900">
                No upcoming events right now.
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-slate-600">
                Join the waitlist or message Musklaay for private workshops, branded sessions, or group bookings.
              </p>
            </Reveal>
          )}
        </div>
      </section>
    </>
  );
}
