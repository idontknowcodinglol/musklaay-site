import Link from "next/link";

import { PlaceholderVisual } from "@/components/placeholder-visual";
import { SectionHeading } from "@/components/section-heading";

function ActionLink({ href, label, variant }) {
  const className = variant === "primary" ? "button-primary" : "button-secondary";
  const isExternal = href.startsWith("http") || href.startsWith("mailto:");

  if (isExternal) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={className}>
        {label}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {label}
    </Link>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
  primaryHref,
  primaryLabel,
  secondaryHref,
  secondaryLabel,
  accent = "sun",
}) {
  return (
    <section className="section-shell pt-28 sm:pt-36">
      <div className="site-container grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div>
          <SectionHeading eyebrow={eyebrow} title={title} description={description} />
          <div className="mt-8 flex flex-wrap gap-4">
            {primaryHref && primaryLabel ? (
              <ActionLink href={primaryHref} label={primaryLabel} variant="primary" />
            ) : null}
            {secondaryHref && secondaryLabel ? (
              <ActionLink href={secondaryHref} label={secondaryLabel} variant="secondary" />
            ) : null}
          </div>
        </div>
        <PlaceholderVisual
          title={title}
          subtitle="Swap this frame with a hero photo, video still, or campaign collage."
          accent={accent}
          size="hero"
        />
      </div>
    </section>
  );
}
