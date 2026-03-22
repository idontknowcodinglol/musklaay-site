"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { brand, navigation } from "@/lib/site-data";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto mt-4 w-[min(calc(100%-1.25rem),80rem)] rounded-full border border-white/70 bg-[rgba(255,255,255,0.72)] px-4 py-3 shadow-[0_18px_50px_rgba(15,23,42,0.08)] backdrop-blur lg:px-6">
        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3">
            <span className="rounded-full bg-[var(--musklaay-yellow)] px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-slate-900">
              Art experiences
            </span>
            <span className="font-display text-2xl leading-none tracking-[-0.05em] text-slate-900 sm:text-3xl">
              {brand.name}
            </span>
          </Link>

          <nav className="hidden items-center gap-6 lg:flex">
            {navigation.map((item) => {
              const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm font-medium transition hover:text-slate-900 ${
                    active ? "text-slate-900" : "text-slate-500"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:block">
            <Link href="/inquiry" className="button-primary">
              Book Now
            </Link>
          </div>

          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-900 lg:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-label="Toggle navigation"
          >
            <span className="flex w-5 flex-col gap-1.5">
              <span className="h-0.5 rounded-full bg-current" />
              <span className="h-0.5 rounded-full bg-current" />
              <span className="h-0.5 rounded-full bg-current" />
            </span>
          </button>
        </div>

        {open ? (
          <div className="mt-4 rounded-[2rem] border border-white/70 bg-white/90 p-5 lg:hidden">
            <nav className="flex flex-col gap-2">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-2xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-[var(--musklaay-beige)] hover:text-slate-900"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <Link href="/inquiry" className="button-primary mt-4 w-full">
              Get a Quote
            </Link>
          </div>
        ) : null}
      </div>
    </header>
  );
}
