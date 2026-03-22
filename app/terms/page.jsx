import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";

export const metadata = {
  title: "Terms & Conditions | Musklaay",
};

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Terms & Conditions"
        title="A lightweight legal page for bookings, workshops, and product orders."
        description="Use this as a polished placeholder until final business terms are ready."
        accent="sun"
      />

      <section className="section-shell pt-2">
        <div className="site-container">
          <Reveal className="card-surface max-w-4xl p-6 sm:p-8">
            <div className="space-y-8 text-base leading-7 text-slate-600">
              <section>
                <h2 className="font-display text-3xl leading-none tracking-[-0.04em] text-slate-900">Bookings</h2>
                <p className="mt-3">
                  Event experiences are quoted based on scale, customization, and location. Dates are confirmed only after final approval and any required advance payment.
                </p>
              </section>
              <section>
                <h2 className="font-display text-3xl leading-none tracking-[-0.04em] text-slate-900">DIY kits</h2>
                <p className="mt-3">
                  Product pricing may change over time, and kit availability depends on stock, materials, and packaging readiness.
                </p>
              </section>
              <section>
                <h2 className="font-display text-3xl leading-none tracking-[-0.04em] text-slate-900">Delivery and cancellations</h2>
                <p className="mt-3">
                  Replace this placeholder section with the final policies for rescheduling, cancellations, shipping timelines, and refund conditions.
                </p>
              </section>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
