import Link from "next/link";

import { buildWhatsAppLink } from "@/lib/site-data";

function formatDate(value) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(value));
}

export function WorkshopCard({ workshop }) {
  return (
    <article className="card-surface flex h-full flex-col justify-between p-6">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="editorial-tag">{formatDate(workshop.date)}</span>
          <span className="text-xs uppercase tracking-[0.2em] text-slate-400">{workshop.seats}</span>
        </div>
        <h3 className="mt-5 font-display text-3xl leading-[0.98] tracking-[-0.04em] text-slate-900">
          {workshop.title}
        </h3>
        <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base">{workshop.description}</p>
        <div className="mt-5 rounded-[1.5rem] bg-white px-4 py-4 text-sm text-slate-600">
          <p className="font-semibold text-slate-800">
            {workshop.venue}, {workshop.city}
          </p>
          <p className="mt-1">Ticketing can be swapped to a live checkout or booking link later.</p>
        </div>
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <a
          href={buildWhatsAppLink(`Hi Musklaay, I want to reserve a spot for ${workshop.title}.`)}
          target="_blank"
          rel="noreferrer"
          className="button-primary"
        >
          Reserve via WhatsApp
        </a>
        <Link href="/contact" className="button-secondary">
          Inquire
        </Link>
      </div>
    </article>
  );
}
