import Link from "next/link";

import { PlaceholderVisual } from "@/components/placeholder-visual";
import { buildWhatsAppLink } from "@/lib/site-data";

export function KitCard({ kit }) {
  return (
    <article className="card-surface flex h-full flex-col overflow-hidden">
      <div className="p-4 sm:p-5">
        <PlaceholderVisual title={kit.title} subtitle={kit.summary} accent={kit.accent} />
      </div>
      <div className="flex flex-1 flex-col px-6 pb-6 pt-1">
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs uppercase tracking-[0.2em] text-slate-400">DIY Kit</span>
          <span className="font-display text-2xl tracking-[-0.04em] text-slate-900">{kit.price}</span>
        </div>
        <h3 className="mt-3 font-display text-3xl leading-[0.98] tracking-[-0.04em] text-slate-900">
          {kit.title}
        </h3>
        <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base">{kit.summary}</p>
        <ul className="mt-5 space-y-2 text-sm text-slate-600">
          {kit.includes.slice(0, 3).map((item) => (
            <li key={item} className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[var(--musklaay-blue)]" />
              {item}
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href={`/diy-kits/${kit.slug}`} className="button-secondary">
            View Kit
          </Link>
          <a
            href={buildWhatsAppLink(`Hi Musklaay, I would love to order the ${kit.title}.`)}
            target="_blank"
            rel="noreferrer"
            className="button-primary"
          >
            Order on WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
}
