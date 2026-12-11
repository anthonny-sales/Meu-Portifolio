import { about, profile } from "@/content/portfolio";

import { PhotoSlot, Reveal, Section, SectionHeading } from "./shared";

export function About() {
  return (
    <Section id="sobre">
      <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <Reveal className="relative mx-auto w-full max-w-sm lg:mx-0 lg:max-w-none">
          <div aria-hidden="true" className="absolute -top-6 -left-6 size-40 bg-grid opacity-80" />
          <div
            aria-hidden="true"
            className="absolute -top-4 -right-4 size-20 rounded-tr-[2rem] border-t-2 border-r-2 border-primary-glow"
          />
          <PhotoSlot src={profile.aboutPhoto} alt={profile.name} className="aspect-[4/5]" />

          <div className="relative -mt-16 ml-auto w-[88%] rounded-3xl border border-border bg-background/90 p-6 shadow-(--shadow-soft) backdrop-blur-md sm:-mr-6">
            <p className="font-mono text-[11px] tracking-[0.22em] text-primary-glow uppercase">
              Apresentação
            </p>
            <dl className="mt-4 space-y-3">
              {about.card.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-[4.5rem_minmax(0,1fr)] gap-3 border-b border-border pb-3 text-sm last:border-b-0 last:pb-0"
                >
                  <dt className="text-muted-foreground">{row.label}</dt>
                  <dd className="font-medium">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>

        <div className="min-w-0">
          <SectionHeading index="03" label="SOBRE MIM" title={about.title} />
          <Reveal delay={100} className="mt-8 space-y-5">
            {about.paragraphs.map((paragraph, index) => (
              <p
                key={paragraph}
                className={
                  index === 0
                    ? "text-xl leading-relaxed font-medium text-foreground sm:text-2xl"
                    : "text-base leading-relaxed text-muted-foreground sm:text-lg"
                }
              >
                {paragraph}
              </p>
            ))}
          </Reveal>

          <Reveal delay={160} className="mt-12">
            <p className="font-mono text-[11px] tracking-[0.22em] text-muted-foreground uppercase">
              Minha evolução
            </p>
            <ol className="relative mt-6 grid gap-6 sm:grid-cols-4 sm:gap-4">
              <span
                aria-hidden="true"
                className="absolute top-0 bottom-0 left-[5px] w-px bg-linear-to-b from-primary to-border sm:top-[5px] sm:right-0 sm:bottom-auto sm:left-0 sm:h-px sm:w-auto sm:bg-linear-to-r"
              />
              {about.evolution.map((step) => (
                <li key={step.title} className="relative pl-7 sm:pt-7 sm:pl-0">
                  <span
                    aria-hidden="true"
                    className="absolute top-1 left-0 size-[11px] rounded-full border-2 border-primary-glow bg-background sm:top-0"
                  />
                  <p className="font-display text-base font-bold tracking-tight">{step.title}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
