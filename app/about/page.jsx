import Link from "next/link";

import { PageHero } from "@/components/page-hero";
import { PlaceholderVisual } from "@/components/placeholder-visual";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { aboutTimeline, brand } from "@/lib/site-data";

export const metadata = {
  title: "About | Musklaay",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Musklaay"
        title="A founder-led art brand built around thoughtful, tactile moments."
        description="The story is personal, visual, and intentionally concise. Musklaay is built for guests who want something warm, elevated, and memorable."
        primaryHref="/inquiry"
        primaryLabel="Inquire now"
        secondaryHref="/services"
        secondaryLabel="View services"
        accent="blush"
      />

      <section className="section-shell">
        <div className="site-container grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <Reveal>
            <PlaceholderVisual
              title={`${brand.founder}'s world`}
              subtitle="Swap in portraits, studio details, or event photography."
              accent="sun"
              size="hero"
            />
          </Reveal>
          <Reveal delay={100}>
            <span className="editorial-tag">Founder story</span>
            <h2 className="mt-5 font-display text-5xl leading-[0.94] tracking-[-0.05em] text-slate-900">
              Musklaay was created to make creativity feel beautifully hosted.
            </h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              Muskaan wanted art experiences that did not feel generic or overly instructional. The result is a brand that balances warmth with polish, play with intention, and visual richness with ease.
            </p>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Each setup is designed with care for mood, materials, guest flow, and memory-making. The same approach carries into the DIY kits, which bring that experience into a beautifully packed format for homes, gifting, and small gatherings.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section-shell">
        <div className="site-container">
          <SectionHeading
            eyebrow="A short timeline"
            title="How the brand evolved."
            description="A modular storytelling structure that can be rewritten later without reworking the page design."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {aboutTimeline.map((item, index) => (
              <Reveal key={item.year} delay={index * 80} className="card-surface p-6">
                <p className="font-display text-5xl leading-none tracking-[-0.05em] text-slate-900">{item.year}</p>
                <h3 className="mt-4 font-display text-3xl leading-[0.98] tracking-[-0.04em] text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-4 text-base leading-7 text-slate-600">{item.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell pt-2">
        <div className="site-container">
          <Reveal className="card-surface p-6 sm:p-8 lg:p-10">
            <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-center">
              <div>
                <SectionHeading
                  eyebrow="The vibe"
                  title="Personal, premium, artistic, and easy to trust."
                  description="The philosophy behind Musklaay is simple: create moments that are visually rich, emotionally light, and simple to say yes to."
                />
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {[
                    "Thoughtful material choices",
                    "Premium styling and setup",
                    "Warm facilitation for guests",
                    "Flexible formats for events and gifting",
                  ].map((item) => (
                    <div key={item} className="rounded-[1.5rem] bg-white px-5 py-5 text-slate-700">
                      {item}
                    </div>
                  ))}
                </div>
                <Link href="/inquiry" className="button-primary mt-8">
                  Book with Musklaay
                </Link>
              </div>
              <PlaceholderVisual
                title="Future moodboard"
                subtitle="A gallery wall, archival textures, or founder notes could live here."
                accent="sky"
                size="hero"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
