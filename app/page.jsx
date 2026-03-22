import Link from "next/link";

import { ExperienceCard } from "@/components/experience-card";
import { KitCard } from "@/components/kit-card";
import { PlaceholderVisual } from "@/components/placeholder-visual";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { WorkshopCard } from "@/components/workshop-card";
import {
  aboutTimeline,
  brand,
  buildWhatsAppLink,
  diyKits,
  featuredExperiences,
  stats,
  testimonials,
  workshops,
} from "@/lib/site-data";

export default function HomePage() {
  return (
    <>
      <section className="section-shell pt-32 sm:pt-40">
        <div className="site-container grid gap-10 lg:grid-cols-[1fr_0.95fr] lg:items-center">
          <Reveal>
            <span className="editorial-tag">Musklaay by {brand.founder}</span>
            <h1 className="mt-6 max-w-3xl font-display text-5xl leading-[0.9] tracking-[-0.05em] text-slate-900 sm:text-7xl">
              Curated art experiences that feel warm, elevated, and unforgettable.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
              Premium workshops for events and beautifully packed DIY kits for slow, tactile moments at home.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <Link href="/services" className="hero-choice">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">Path one</p>
                <h2 className="mt-4 font-display text-3xl leading-none tracking-[-0.04em] text-slate-900">
                  Explore Experiences
                </h2>
                <p className="mt-3 max-w-sm text-sm leading-6 text-slate-600">
                  For events, celebrations, brand activations, and hosted workshops that need more than standard entertainment.
                </p>
              </Link>
              <Link href="/diy-kits" className="hero-choice">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">Path two</p>
                <h2 className="mt-4 font-display text-3xl leading-none tracking-[-0.04em] text-slate-900">
                  Explore DIY Kits
                </h2>
                <p className="mt-3 max-w-sm text-sm leading-6 text-slate-600">
                  For gifting, self-led creativity, and thoughtful art boxes that are easy to order and easy to love.
                </p>
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/inquiry" className="button-primary">
                Get a Quote
              </Link>
              <a
                href={buildWhatsAppLink("Hi Muskaan, I would love to know more about Musklaay experiences.")}
                target="_blank"
                rel="noreferrer"
                className="button-secondary"
              >
                WhatsApp Muskaan
              </a>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <PlaceholderVisual
              title="Layered collages, soft color, thoughtful hosting"
              subtitle="Use this hero frame later for a real shoot, event collage, or textured motion still."
              accent="sky"
              size="hero"
            />
          </Reveal>
        </div>
      </section>

      <section className="section-shell pt-2">
        <div className="site-container">
          <Reveal className="card-surface grid gap-8 p-6 sm:p-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <span className="editorial-tag">What Musklaay is</span>
              <h2 className="mt-5 font-display text-4xl leading-[0.96] tracking-[-0.04em] text-slate-900 sm:text-5xl">
                A premium art-experience brand for people who want beauty and ease in the same place.
              </h2>
            </div>
            <p className="text-base leading-8 text-slate-600 sm:text-lg">
              Musklaay creates event-ready creative experiences and beautifully packed DIY kits. The tone is personal, the styling is considered, and the experience is designed to feel special from the first glance to the final takeaway.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section-shell">
        <div className="site-container">
          <SectionHeading
            eyebrow="Featured experiences"
            title="The formats guests linger around."
            description="These signature concepts are designed to be visually rich, easy to join, and polished enough for premium events."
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

      <section className="section-shell">
        <div className="site-container">
          <SectionHeading
            eyebrow="Choose your path"
            title="Two clear ways to experience Musklaay."
            description="Whether you are planning an event or looking for a DIY giftable moment, the site keeps both journeys simple."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <Reveal className="card-surface p-6 sm:p-8">
              <span className="editorial-tag">For events / experiences</span>
              <h3 className="mt-5 font-display text-4xl leading-none tracking-[-0.04em] text-slate-900">
                Host something guests will actually remember.
              </h3>
              <p className="mt-4 max-w-lg text-base leading-7 text-slate-600">
                Workshops, art stations, and keepsake moments for corporate events, birthdays, weddings, and brand activations.
              </p>
              <Link href="/services" className="button-primary mt-6">
                Explore Experiences
              </Link>
            </Reveal>
            <Reveal className="card-surface p-6 sm:p-8" delay={120}>
              <span className="editorial-tag bg-[rgba(132,181,225,0.22)]">For DIY kits</span>
              <h3 className="mt-5 font-display text-4xl leading-none tracking-[-0.04em] text-slate-900">
                Bring the creative ritual home.
              </h3>
              <p className="mt-4 max-w-lg text-base leading-7 text-slate-600">
                Giftable, PAN-India friendly kits with premium packaging, guided prompts, and easy order flow through WhatsApp or Instagram.
              </p>
              <Link href="/diy-kits" className="button-primary mt-6">
                Explore DIY Kits
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-shell">
        <div className="site-container grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <Reveal>
            <PlaceholderVisual
              title={`${brand.founder}, founder of Musklaay`}
              subtitle="Replace with a portrait, event still, or founder story image."
              accent="blush"
              size="hero"
            />
          </Reveal>
          <Reveal delay={120}>
            <span className="editorial-tag">Founder note</span>
            <h2 className="mt-5 font-display text-5xl leading-[0.94] tracking-[-0.04em] text-slate-900">
              Created to make artful hosting feel more personal.
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">
              Muskaan built Musklaay around the idea that creativity can be both gentle and premium. Each experience is designed to feel visually rich, easy to join, and warm enough to bring people together naturally.
            </p>
            <div className="mt-6 space-y-4">
              {aboutTimeline.slice(0, 2).map((item) => (
                <div key={item.year} className="rounded-[1.5rem] bg-white/70 px-5 py-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">{item.year}</p>
                  <p className="mt-2 font-medium text-slate-900">{item.title}</p>
                </div>
              ))}
            </div>
            <Link href="/about" className="button-secondary mt-7">
              Meet Muskaan
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section-shell">
        <div className="site-container">
          <Reveal className="card-surface p-6 sm:p-8">
            <SectionHeading
              eyebrow="Credibility"
              title="A calm visual brand with real event momentum behind it."
              description="Social proof and trust markers can scale here later with logos, press, or client badges."
            />
            <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((item, index) => (
                <div key={item.label} className="rounded-[1.7rem] bg-white px-5 py-6">
                  <p className="font-display text-5xl leading-none tracking-[-0.05em] text-slate-900">
                    {item.value}
                  </p>
                  <p className="mt-3 text-sm uppercase tracking-[0.18em] text-slate-500">{item.label}</p>
                  <div
                    className="mt-5 h-1.5 rounded-full"
                    style={{
                      background:
                        index % 2 === 0
                          ? "linear-gradient(90deg, #357ACE 0%, #84B5E1 100%)"
                          : "linear-gradient(90deg, #F4B31D 0%, #F7D57A 100%)",
                    }}
                  />
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-shell">
        <div className="site-container">
          <SectionHeading
            eyebrow="Kind words"
            title="Reviews that can later be swapped with real Instagram or WhatsApp feedback."
            description="For now the structure is in place: short, stylish, and easy to update."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <Reveal key={testimonial.name} delay={index * 70} className="card-surface p-6">
                <p className="font-serif text-3xl italic leading-tight text-slate-500">“</p>
                <p className="mt-3 text-base leading-7 text-slate-600">{testimonial.quote}</p>
                <div className="mt-6 border-t border-slate-100 pt-4">
                  <p className="font-semibold text-slate-900">{testimonial.name}</p>
                  <p className="text-sm text-slate-500">{testimonial.role}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell">
        <div className="site-container">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Upcoming workshops"
              title="Ticketed sessions and small-group creative gatherings."
              description="Use these cards for live dates, waitlists, or upcoming community sessions."
            />
            <Link href="/workshops" className="button-secondary">
              See all workshops
            </Link>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {workshops.map((workshop, index) => (
              <Reveal key={workshop.slug} delay={index * 80}>
                <WorkshopCard workshop={workshop} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell">
        <div className="site-container">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="DIY kits"
              title="Beautifully packed kits from roughly ₹800 to ₹1200."
              description="Structured to showcase prices, product details, and direct order actions without full ecommerce complexity."
            />
            <Link href="/diy-kits" className="button-secondary">
              Browse kits
            </Link>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {diyKits.map((kit, index) => (
              <Reveal key={kit.slug} delay={index * 80}>
                <KitCard kit={kit} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell pt-2">
        <div className="site-container">
          <Reveal className="card-surface overflow-hidden p-6 sm:p-10">
            <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-center">
              <div>
                <span className="editorial-tag">Let’s make it beautiful</span>
                <h2 className="mt-5 max-w-2xl font-display text-5xl leading-[0.94] tracking-[-0.05em] text-slate-900 sm:text-6xl">
                  Book an event experience, explore a kit, or simply start a conversation.
                </h2>
                <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">
                  The flow is intentionally simple: inquire for experiences, browse kits, or message directly if you want help choosing the right format.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Link href="/inquiry" className="button-primary">
                    Book an Experience
                  </Link>
                  <Link href="/diy-kits" className="button-secondary">
                    Explore Kits
                  </Link>
                  <Link href="/contact" className="button-secondary">
                    Contact Musklaay
                  </Link>
                </div>
              </div>
              <PlaceholderVisual
                title="Future gallery / event recap collage"
                subtitle="This block can become a scrollable media wall later."
                accent="mint"
                size="hero"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
