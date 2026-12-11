import { useState } from "react";
import { ChevronRight } from "lucide-react";

import { caseStudySection, projects } from "@/content/portfolio";
import { cn } from "@/lib/utils";

import { ProjectVisual } from "./ProjectVisual";
import { Reveal, Section, SectionHeading } from "./shared";

export function CaseStudies() {
  const [activeId, setActiveId] = useState(projects[0]?.id ?? "");
  const project = projects.find((item) => item.id === activeId) ?? projects[0];
  if (!project) return null;

  return (
    <Section id="estudos" className="bg-surface/40">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          index="02"
          label="ESTUDOS DE CASO"
          title={caseStudySection.title}
          subtitle={caseStudySection.subtitle}
        />
        <Reveal className="lg:shrink-0">
          <div
            role="group"
            aria-label="Escolher projeto"
            className="inline-flex max-w-full flex-wrap gap-1 rounded-3xl border border-border bg-background p-1.5"
          >
            {projects.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={item.id === project.id}
                onClick={() => setActiveId(item.id)}
                className={cn(
                  "min-h-11 rounded-full px-5 text-sm font-medium transition-colors duration-300 outline-hidden focus-visible:ring-2 focus-visible:ring-ring",
                  item.id === project.id
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {item.name}
              </button>
            ))}
          </div>
        </Reveal>
      </div>

      <div className="mt-14 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <ol className="grid gap-5 sm:grid-cols-2">
          {caseStudySection.steps.map((step, index) => (
            <li key={step.key}>
              <Reveal delay={index * 80} className="h-full">
                <div className="group relative h-full overflow-hidden rounded-3xl border border-border bg-surface p-6 glow-card sm:p-7">
                  <span
                    aria-hidden="true"
                    className="absolute -top-3 right-4 font-display text-8xl leading-none font-bold text-foreground/5 transition-colors duration-500 group-hover:text-primary/25"
                  >
                    {step.number}
                  </span>
                  <p className="relative font-mono text-xs tracking-[0.22em] text-primary-glow">
                    {step.number} — {step.label}
                  </p>
                  <h3 className="relative mt-4 font-display text-xl font-bold tracking-tight">
                    {step.question}
                  </h3>
                  <p className="relative mt-3 text-sm leading-relaxed text-muted-foreground">
                    {project.caseStudy[step.key]}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal delay={120}>
          <div className="group flex h-full flex-col gap-6 rounded-3xl border border-border bg-surface p-6 sm:p-7">
            <ProjectVisual project={project} className="aspect-[16/10] w-full" />
            <div>
              <p className="font-mono text-[11px] tracking-[0.22em] text-muted-foreground uppercase">
                Diagrama do fluxo — {project.name}
              </p>
              <ol className="mt-4 flex flex-wrap items-center gap-2">
                {project.flow.map((stage, index) => (
                  <li key={stage} className="flex items-center gap-2">
                    <span className="rounded-xl border border-border bg-background px-3 py-2 text-xs sm:text-sm">
                      {stage}
                    </span>
                    {index < project.flow.length - 1 ? (
                      <ChevronRight className="size-4 shrink-0 text-primary-glow" aria-hidden="true" />
                    ) : null}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
