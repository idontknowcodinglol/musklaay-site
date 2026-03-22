"use client";

import Link from "next/link";
import { useState } from "react";

import { buildWhatsAppLink, brand } from "@/lib/site-data";

export function ChatWidget() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-40">
      {open ? (
        <div className="mb-3 w-[min(22rem,calc(100vw-2rem))] rounded-[2rem] border border-white/70 bg-white/95 p-5 shadow-[0_24px_80px_rgba(15,23,42,0.16)] backdrop-blur">
          <p className="font-display text-3xl leading-none tracking-[-0.04em] text-slate-900">Need a shortcut?</p>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            This lightweight helper can route visitors toward the main actions while the full chatbot is added later.
          </p>
          <div className="mt-4 flex flex-col gap-3">
            <Link href="/inquiry" className="button-primary w-full">
              Book an experience
            </Link>
            <Link href="/diy-kits" className="button-secondary w-full">
              Explore DIY kits
            </Link>
            <a
              href={buildWhatsAppLink(`Hi ${brand.founder}, I would love to know more about Musklaay.`)}
              target="_blank"
              rel="noreferrer"
              className="button-secondary w-full"
            >
              Contact on WhatsApp
            </a>
          </div>
        </div>
      ) : null}
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="flex items-center gap-3 rounded-full border border-white/70 bg-slate-900 px-5 py-3 text-sm font-medium text-white shadow-[0_18px_50px_rgba(15,23,42,0.18)] transition hover:-translate-y-0.5"
        aria-expanded={open}
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--musklaay-yellow)] text-slate-900">
          ?
        </span>
        Plan your visit
      </button>
    </div>
  );
}
