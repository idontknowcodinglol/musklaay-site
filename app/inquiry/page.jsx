import { InquiryForm } from "@/components/inquiry-form";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { brand, buildWhatsAppLink } from "@/lib/site-data";

export const metadata = {
  title: "Inquiry | Musklaay",
};

export default async function InquiryPage({ searchParams }) {
  const resolvedSearchParams = await searchParams;

  return (
    <>
      <PageHero
        eyebrow="Inquiry"
        title="Share the shape of your event and Musklaay can guide the right experience."
        description="The service field supports direct prefill from individual experience pages, and the form can later be connected to email, CRM, or WhatsApp automation."
        primaryHref={buildWhatsAppLink("Hi Muskaan, I would love to discuss a Musklaay booking.")}
        primaryLabel="Quick WhatsApp inquiry"
        secondaryHref="/services"
        secondaryLabel="Browse services"
        accent="sky"
      />

      <section className="section-shell pt-2">
        <div className="site-container grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <Reveal>
            <InquiryForm initialService={resolvedSearchParams?.service ?? ""} />
          </Reveal>
          <Reveal delay={100} className="space-y-6">
            <div className="card-surface p-6">
              <span className="editorial-tag">What happens next</span>
              <ul className="mt-5 space-y-3 text-base leading-7 text-slate-600">
                <li>Tell Musklaay about your event type, guest count, location, and preferred service.</li>
                <li>Use WhatsApp for quick response or connect the form to your preferred backend later.</li>
                <li>Pricing for experiences stays custom, while the page keeps the process clear and low-friction.</li>
              </ul>
            </div>
            <div className="card-surface p-6">
              <span className="editorial-tag bg-[rgba(132,181,225,0.24)]">Alternate contact</span>
              <div className="mt-5 space-y-4 text-base text-slate-600">
                <a
                  href={brand.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="block rounded-[1.4rem] bg-white px-4 py-4 text-slate-700"
                >
                  Instagram DM
                </a>
                <a href={`mailto:${brand.email}`} className="block rounded-[1.4rem] bg-white px-4 py-4 text-slate-700">
                  {brand.email}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
