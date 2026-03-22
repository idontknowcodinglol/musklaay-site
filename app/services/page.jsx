import { ExperienceCard } from "@/components/experience-card";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { featuredExperiences, serviceCategories } from "@/lib/site-data";

export const metadata = {
  title: "Services | Musklaay",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Creative experiences for corporate events, brand moments, birthdays, and weddings."
        description="The setup is editorial and premium, but the guest experience stays warm, simple, and easy to join."
        primaryHref="/inquiry"
        primaryLabel="Get a Quote"
        secondaryHref="/contact"
        secondaryLabel="Contact Musklaay"
        accent="sky"
      />

      <section className="section-shell">
        <div className="site-container">
          <SectionHeading
            eyebrow="Categories"
            title="Built around different kinds of hosting."
            description="Each audience needs a slightly different rhythm, energy, and level of customization."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {serviceCategories.map((category, index) => (
              <Reveal key={category.title} delay={index * 80} className="card-surface p-6 sm:p-8">
                <span className="editorial-tag">{category.title}</span>
                <p className="mt-5 text-lg leading-8 text-slate-600">{category.intro}</p>
                <div className="mt-6 rounded-[1.5rem] bg-white px-5 py-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">Why it works</p>
                  <p className="mt-2 text-base leading-7 text-slate-600">{category.whyItWorks}</p>
                </div>
                <div className="mt-6 flex flex-wrap gap-2">
                  {category.sampleExperiences.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600"
                    >
                      {item}
                    </span>
                  ))}
                </div>
                <a href="/inquiry" className="button-primary mt-6">
                  Get a Quote
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell pt-2">
        <div className="site-container">
          <SectionHeading
            eyebrow="Featured formats"
            title="Signature experiences to highlight on the services overview."
            description="These cards link into reusable detail pages so real content and galleries can be expanded later."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {featuredExperiences.map((experience, index) => (
              <Reveal key={experience.slug} delay={index * 80}>
                <ExperienceCard experience={experience} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
