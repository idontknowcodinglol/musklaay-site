import { KitCard } from "@/components/kit-card";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { brand, diyKits } from "@/lib/site-data";

export const metadata = {
  title: "DIY Kits | Musklaay",
};

export default function DiyKitsPage() {
  return (
    <>
      <PageHero
        eyebrow="DIY kits"
        title="Giftable art boxes with premium packaging and easy WhatsApp ordering."
        description="This page showcases products beautifully without forcing a full ecommerce checkout before the brand is ready."
        primaryHref="/contact"
        primaryLabel="Ask a question"
        secondaryHref={brand.instagramUrl}
        secondaryLabel="Enquire on Instagram"
        accent="sun"
      />

      <section className="section-shell">
        <div className="site-container">
          <SectionHeading
            eyebrow="Product showcase"
            title="Designed for easy swaps when real products and photography are ready."
            description="Each card supports image placeholders, pricing, quick ordering, and product detail pages."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {diyKits.map((kit, index) => (
              <Reveal key={kit.slug} delay={index * 80}>
                <KitCard kit={kit} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
