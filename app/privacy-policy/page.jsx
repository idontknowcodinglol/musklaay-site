import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";

export const metadata = {
  title: "Privacy Policy | Musklaay",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Privacy Policy"
        title="A simple placeholder privacy page, ready for final legal copy."
        description="This structure is intentionally clean so it can be replaced with final counsel-approved text later."
        accent="mint"
      />

      <section className="section-shell pt-2">
        <div className="site-container">
          <Reveal className="card-surface max-w-4xl p-6 sm:p-8">
            <div className="space-y-8 text-base leading-7 text-slate-600">
              <section>
                <h2 className="font-display text-3xl leading-none tracking-[-0.04em] text-slate-900">Information collected</h2>
                <p className="mt-3">
                  Musklaay may collect contact details, event information, delivery details, and messages shared through the website, WhatsApp, Instagram, or email.
                </p>
              </section>
              <section>
                <h2 className="font-display text-3xl leading-none tracking-[-0.04em] text-slate-900">How it is used</h2>
                <p className="mt-3">
                  Information is used to respond to inquiries, prepare quotes, coordinate workshops or deliveries, and improve the customer experience.
                </p>
              </section>
              <section>
                <h2 className="font-display text-3xl leading-none tracking-[-0.04em] text-slate-900">Updates</h2>
                <p className="mt-3">
                  Replace this placeholder with final legal language before launch and add any platform-specific details related to analytics, forms, or payment flows.
                </p>
              </section>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
