import Link from "next/link";

import { brand, legalLinks, navigation, buildWhatsAppLink } from "@/lib/site-data";

export function Footer() {
  return (
    <footer className="mt-10 border-t border-white/70 bg-[#f6f3ea]">
      <div className="site-container grid gap-10 py-16 lg:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <div>
          <span className="editorial-tag">Musklaay</span>
          <h2 className="mt-5 font-display text-5xl leading-none tracking-[-0.05em] text-slate-900">
            Art-led experiences with warmth, color, and polish.
          </h2>
          <p className="mt-4 max-w-xl text-base leading-7 text-slate-600">{brand.serviceArea}</p>
        </div>

        <div>
          <h3 className="font-semibold uppercase tracking-[0.2em] text-slate-500">Quick Links</h3>
          <div className="mt-5 flex flex-col gap-3">
            {navigation.map((item) => (
              <Link key={item.href} href={item.href} className="text-base text-slate-700 transition hover:text-slate-900">
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-semibold uppercase tracking-[0.2em] text-slate-500">Connect</h3>
          <div className="mt-5 flex flex-col gap-4">
            <a
              href={brand.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-[1.5rem] bg-white px-4 py-4 text-slate-700 shadow-[0_18px_40px_rgba(15,23,42,0.04)] transition hover:-translate-y-0.5"
            >
              Instagram
              <span className="mt-1 block text-sm text-slate-500">{brand.instagramHandle}</span>
            </a>
            <a
              href={buildWhatsAppLink("Hi Muskaan, I would love to know more about Musklaay.")}
              target="_blank"
              rel="noreferrer"
              className="rounded-[1.5rem] bg-white px-4 py-4 text-slate-700 shadow-[0_18px_40px_rgba(15,23,42,0.04)] transition hover:-translate-y-0.5"
            >
              WhatsApp
              <span className="mt-1 block text-sm text-slate-500">Replace with live number</span>
            </a>
            <a href={`mailto:${brand.email}`} className="text-base text-slate-700 transition hover:text-slate-900">
              {brand.email}
            </a>
          </div>
        </div>
      </div>

      <div className="site-container flex flex-col gap-3 border-t border-slate-200 py-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 {brand.name}. Crafted for artful events and DIY moments.</p>
        <div className="flex flex-wrap gap-4">
          {legalLinks.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-slate-700">
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
