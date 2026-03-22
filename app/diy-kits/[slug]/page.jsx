import Link from "next/link";
import { notFound } from "next/navigation";

import { PlaceholderVisual } from "@/components/placeholder-visual";
import { Reveal } from "@/components/reveal";
import { buildWhatsAppLink, brand, getKitBySlug } from "@/lib/site-data";

export function generateStaticParams() {
  return [
    { slug: "frosting-art-kit" },
    { slug: "paint-your-vase-kit" },
    { slug: "magnet-memory-kit" },
    { slug: "mini-party-art-kit" },
  ];
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const kit = getKitBySlug(resolvedParams.slug);

  return {
    title: kit ? `${kit.title} | Musklaay` : "DIY Kit | Musklaay",
  };
}

export default async function KitDetailPage({ params }) {
  const resolvedParams = await params;
  const kit = getKitBySlug(resolvedParams.slug);

  if (!kit) {
    notFound();
  }

  return (
    <>
      <section className="section-shell pt-32 sm:pt-40">
        <div className="site-container grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <Reveal>
            <span className="editorial-tag">DIY Kit</span>
            <h1 className="mt-6 font-display text-5xl leading-[0.9] tracking-[-0.05em] text-slate-900 sm:text-7xl">
              {kit.title}
            </h1>
            <p className="mt-5 text-lg leading-8 text-slate-600">{kit.summary}</p>
            <p className="mt-5 font-display text-4xl tracking-[-0.04em] text-slate-900">{kit.price}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={buildWhatsAppLink(`Hi ${brand.founder}, I would like to order the ${kit.title}.`)}
                target="_blank"
                rel="noreferrer"
                className="button-primary"
              >
                Order on WhatsApp
              </a>
              <a href={brand.instagramUrl} target="_blank" rel="noreferrer" className="button-secondary">
                Enquire on Instagram
              </a>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <PlaceholderVisual
              title={kit.title}
              subtitle="Swap this placeholder for a clean product photo or packaging shot."
              accent={kit.accent}
              size="hero"
            />
          </Reveal>
        </div>
      </section>

      <section className="section-shell pt-2">
        <div className="site-container grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <Reveal className="card-surface p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">Inside the box</p>
            <ul className="mt-5 space-y-3 text-base leading-7 text-slate-600">
              {kit.includes.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-[var(--musklaay-blue)]" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="card-surface p-6" delay={100}>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">Product notes</p>
            <div className="mt-5 space-y-4 text-base leading-7 text-slate-600">
              <p>DIY kits ship PAN India and are structured for easy content swaps when real product copy is ready.</p>
              <p>Use this template for more detail, styling images, shipping notes, gifting instructions, or care tips.</p>
            </div>
            <Link href="/diy-kits" className="button-secondary mt-6">
              Back to all kits
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
