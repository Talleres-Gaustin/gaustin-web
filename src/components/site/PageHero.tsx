import type { ReactNode } from "react";

export function PageHero({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <section className="bg-ink text-ink-foreground">
      <div className="container-site py-16 md:py-24">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-3 max-w-4xl text-5xl md:text-7xl">{title}</h1>
        {children ? (
          <p className="mt-6 max-w-2xl text-lg text-ink-muted md:text-xl">{children}</p>
        ) : null}
      </div>
      <div className="hazard-stripe" aria-hidden />
    </section>
  );
}
