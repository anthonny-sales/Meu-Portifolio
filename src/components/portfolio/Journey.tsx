import { journeySection } from "@/content/portfolio";

import { Reveal, Section, SectionHeading } from "./shared";

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0">
      <dt className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground uppercase">{label}</dt>
      <dd
        className={
          value
            ? "mt-1 text-sm font-medium"
            : "mt-1 inline-block rounded-md border border-dashed border-foreground/20 px-2 py-0.5 text-xs text-muted-foreground"
        }
      >
        {value || "A preencher"}
      </dd>
    </div>
  );
}

export function Journey() {
  return (
    <Section id="trajetoria">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            index="05"
            label="TRAJETÓRIA E FORMAÇÃO"
            title={journeySection.title}
            subtitle={journeySection.subtitle}
          />
        </div>

        <ol className="relative space-y-5">
          <span
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[19px] w-px bg-linear-to-b from-primary via-border to-transparent"
          />
          {journeySection.items.map((item, index) => (
            <li key={item.title} className="relative pl-14">
              <span
                aria-hidden="true"
                className="absolute top-6 left-0 flex size-10 items-center justify-center rounded-full border border-primary/50 bg-background font-mono text-xs text-primary-glow"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <Reveal delay={index * 60}>
                <div className="rounded-3xl border border-border bg-surface p-6 glow-card">
                  <h3 className="font-display text-xl font-bold tracking-tight sm:text-2xl">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                  <dl className="mt-5 grid grid-cols-1 gap-4 border-t border-border pt-5 sm:grid-cols-3">
                    <Field label="Instituição" value={item.institution} />
                    <Field label="Período" value={item.period} />
                    <Field label="Situação" value={item.status} />
                  </dl>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
