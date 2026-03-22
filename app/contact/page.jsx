import { ContactForm } from "@/components/contact-form";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { brand, buildWhatsAppLink } from "@/lib/site-data";

export const metadata = {
  title: "Contact | Musklaay",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Reach Musklaay for bookings, kit orders, collaborations, or workshop questions."
        description="Clear contact pathways for the two main audiences: event hosts and DIY customers."
        primaryHref={buildWhatsAppLink("Hi Muskaan, I would love to know more about Musklaay.")}
        primaryLabel="WhatsApp"
        secondaryHref={brand.instagramUrl}
        secondaryLabel="Instagram"
        accent="blush"
      />

      <section className="section-shell pt-2">
        <div className="site-container grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <Reveal>
            <ContactForm />
          </Reveal>
          <Reveal delay={100} className="space-y-6">
            <div className="card-surface p-6">
              <span className="editorial-tag">Contact details</span>
              <div className="mt-5 space-y-4 text-base leading-7 text-slate-600">
                <p>
                  <strong className="text-slate-900">Based in:</strong> {brand.city}
                </p>
                <p>
                  <strong className="text-slate-900">Instagram:</strong> {brand.instagramHandle}
                </p>
                <p>
                  <strong className="text-slate-900">Email:</strong> {brand.email}
                </p>
                <p>{brand.serviceArea}</p>
              </div>
            </div>
            <div className="card-surface p-6">
              <span className="editorial-tag bg-[rgba(132,181,225,0.24)]">Best for</span>
              <div className="mt-5 grid gap-3 text-sm text-slate-600">
                <div className="rounded-[1.4rem] bg-white px-4 py-4">Event bookings and custom experiences</div>
                <div className="rounded-[1.4rem] bg-white px-4 py-4">DIY kit questions and gifting orders</div>
                <div className="rounded-[1.4rem] bg-white px-4 py-4">Workshops, city requests, and partnerships</div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
