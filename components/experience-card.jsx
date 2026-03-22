import Link from "next/link";

import { PlaceholderVisual } from "@/components/placeholder-visual";

export function ExperienceCard({ experience }) {
  return (
    <article className="card-surface group flex h-full flex-col overflow-hidden">
      <div className="p-4 sm:p-5">
        <PlaceholderVisual
          title={experience.title}
          subtitle={experience.shortDescription}
          accent={experience.accent}
        />
      </div>
      <div className="flex flex-1 flex-col px-6 pb-6 pt-1">
        <div className="flex items-center justify-between gap-3">
          <span className="editorial-tag bg-white/80 text-slate-700">{experience.label}</span>
          <span className="text-xs uppercase tracking-[0.2em] text-slate-400">Experiences</span>
        </div>
        <h3 className="mt-4 font-display text-3xl leading-[0.98] tracking-[-0.04em] text-slate-900">
          {experience.title}
        </h3>
        <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base">{experience.shortDescription}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {experience.idealOccasions.slice(0, 2).map((item) => (
            <span
              key={item}
              className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600"
            >
              {item}
            </span>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href={`/inquiry?service=${experience.slug}`} className="button-primary">
            Get a Quote
          </Link>
          <Link href={`/services/${experience.slug}`} className="button-secondary">
            Learn More
          </Link>
        </div>
      </div>
    </article>
  );
}
