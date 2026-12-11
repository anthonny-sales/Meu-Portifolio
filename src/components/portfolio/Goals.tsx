import { ArrowUpRight, BookOpen, Rocket, Sparkles, TrendingUp, type LucideIcon } from "lucide-react";

import { goalsSection } from "@/content/portfolio";

import { Reveal, Section, SectionHeading, buttonPrimary } from "./shared";

const icons: Record<string, LucideIcon> = { learn: BookOpen, build: Rocket, grow: TrendingUp };

export function Goals() {
  return (
    <Section id="objetivos" className="bg-surface/40">
      <SectionHeading index="06" label="OBJETIVOS PROFISSIONAIS" title={goalsSection.title} subtitle={goalsSection.text} />

      <ul className="mt-14 grid gap-5 md:grid-cols-3">
        {goalsSection.cards.map((card, index) => {
          const Icon = icons[card.icon] ?? Sparkles;
          return (
            <li key={card.title}>
              <Reveal delay={index * 90} className="h-full">
                <div className="group relative h-full overflow-hidden rounded-3xl border border-border bg-surface p-7 glow-card">
                  <span
                    aria-hidden="true"
                    className="absolute top-5 right-6 font-mono text-xs text-muted-foreground"
                  >
                    0{index + 1}
                  </span>
                  <span className="flex size-14 items-center justify-center rounded-2xl bg-primary/12 text-primary-glow transition-colors duration-500 group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-8 font-display text-2xl font-bold tracking-tight">{card.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">{card.text}</p>
                </div>
              </Reveal>
            </li>
          );
        })}
      </ul>

      <Reveal delay={120} className="mt-5">
        <div className="relative isolate grid items-center gap-6 overflow-hidden rounded-3xl border border-primary/35 bg-background p-7 sm:p-9 md:grid-cols-[minmax(0,1fr)_auto]">
          <div aria-hidden="true" className="absolute -top-24 -right-10 -z-10 size-72 rounded-full red-glow opacity-50" />
          <div className="min-w-0">
            <h3 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
              {goalsSection.opportunity.title}
            </h3>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              {goalsSection.opportunity.text}
            </p>
          </div>
          <a href="#contato" className={buttonPrimary}>
            {goalsSection.opportunity.cta}
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </div>
      </Reveal>
    </Section>
  );
}
