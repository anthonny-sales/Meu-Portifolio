import { useState } from "react";
import { ArrowUpRight, Check, Plus } from "lucide-react";

import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { projects, projectsSection, type Project } from "@/content/portfolio";
import { profileLink } from "@/lib/contact-links";
import { cn } from "@/lib/utils";

import { ProjectVisual } from "./ProjectVisual";
import { Reveal, Section, SectionHeading, buttonOutline, buttonPrimary } from "./shared";

const tile =
  "group relative overflow-hidden rounded-3xl border border-border bg-surface glow-card";

function StatusBadge({ status }: { status: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 font-mono text-[10px] tracking-[0.16em] text-foreground uppercase">
      <span className="size-1.5 rounded-full bg-primary-glow" aria-hidden="true" />
      {status}
    </span>
  );
}

function TechList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Tecnologias">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-full border border-border bg-background/60 px-3 py-1 text-xs text-muted-foreground"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

function ProjectCard({
  project,
  onOpen,
  className,
}: {
  project: Project;
  onOpen: () => void;
  className?: string;
}) {
  return (
    <article className={cn(tile, "flex flex-col p-5 sm:p-6", className)}>
      <ProjectVisual project={project} className="aspect-[16/10] w-full lg:aspect-auto lg:min-h-64 lg:flex-1" />
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <span className="font-mono text-xs tracking-[0.2em] text-primary-glow">
          PROJETO {project.number}
        </span>
        <span className="text-xs text-muted-foreground">{project.category}</span>
        <span className="sm:ml-auto">
          <StatusBadge status={project.status} />
        </span>
      </div>
      <h3 className="mt-3 font-display text-2xl font-bold tracking-tight sm:text-3xl">
        {project.name}
      </h3>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
        {project.description}
      </p>
      <div className="mt-5 grid grid-cols-1 items-end gap-5 sm:grid-cols-[minmax(0,1fr)_auto]">
        <TechList items={project.technologies} />
        <button
          type="button"
          onClick={onOpen}
          aria-label={`Ver projeto ${project.name}`}
          className={cn(buttonPrimary, "min-h-11 px-5 py-2.5")}
        >
          Ver projeto
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}

function ProjectDialog({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const demo = project ? profileLink(project.links.demo) : "";
  const repo = project ? profileLink(project.links.repo) : "";

  return (
    <Dialog open={project !== null} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[92svh] max-w-3xl gap-0 overflow-y-auto rounded-3xl border-border bg-surface p-0 sm:rounded-3xl">
        {project ? (
          <>
            <div className="p-4 pb-0 sm:p-6 sm:pb-0">
              <ProjectVisual project={project} className="aspect-[16/9] w-full" />
            </div>
            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-xs tracking-[0.2em] text-primary-glow">
                  PROJETO {project.number}
                </span>
                <span className="text-xs text-muted-foreground">{project.category}</span>
                <StatusBadge status={project.status} />
              </div>
              <DialogTitle className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                {project.name}
              </DialogTitle>
              <DialogDescription className="mt-4 text-base leading-relaxed text-muted-foreground">
                {project.description}
              </DialogDescription>

              <div className="mt-8 grid gap-8 sm:grid-cols-2">
                <div>
                  <h4 className="font-mono text-[11px] tracking-[0.22em] text-muted-foreground uppercase">
                    {project.featuresLabel}
                  </h4>
                  <ul className="mt-4 space-y-3">
                    {project.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-sm">
                        <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary-glow">
                          <Check className="size-3" aria-hidden="true" />
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-mono text-[11px] tracking-[0.22em] text-muted-foreground uppercase">
                    Tecnologias utilizadas ou estudadas
                  </h4>
                  <div className="mt-4">
                    <TechList items={project.technologies} />
                  </div>
                  <p className="mt-6 rounded-2xl border border-dashed border-border p-4 text-sm leading-relaxed text-muted-foreground">
                    Projeto em andamento: as funcionalidades listadas fazem parte do planejamento e
                    do estudo, e podem não estar todas concluídas.
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-border pt-6">
                {demo ? (
                  <a href={demo} target="_blank" rel="noopener noreferrer" className={buttonPrimary}>
                    Ver demonstração
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                ) : null}
                {repo ? (
                  <a href={repo} target="_blank" rel="noopener noreferrer" className={buttonOutline}>
                    Ver código
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                ) : null}
                {!demo && !repo ? (
                  <p className="text-sm text-muted-foreground">
                    Demonstração e código serão publicados em breve.
                  </p>
                ) : null}
                <a href="#estudos" onClick={onClose} className={cn(buttonOutline, "sm:ml-auto")}>
                  Ver o processo
                </a>
              </div>
            </div>
          </>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}

const processSteps = ["Ideia", "Estrutura", "Código", "Ajustes"];

export function Projects() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const active = projects.find((project) => project.id === activeId) ?? null;
  const technologies = [...new Set(projects.flatMap((project) => project.technologies))];
  const [first, second, ...rest] = projects;

  return (
    <Section id="projetos">
      <SectionHeading index="01" label="PROJETOS" title={projectsSection.title} subtitle={projectsSection.subtitle} />

      <div className="mt-14 grid gap-5 lg:grid-cols-6 lg:grid-rows-[repeat(4,minmax(13rem,auto))]">
        {first ? (
          <Reveal className="lg:col-span-4 lg:row-span-2">
            <ProjectCard project={first} onOpen={() => setActiveId(first.id)} className="h-full" />
          </Reveal>
        ) : null}

        <Reveal delay={100} className="lg:col-span-2">
          <div className={cn(tile, "flex h-full flex-col justify-between p-6")}>
            <p className="font-mono text-[11px] tracking-[0.22em] text-muted-foreground uppercase">
              Tecnologias presentes
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {technologies.map((item) => (
                <li
                  key={item}
                  className="rounded-xl border border-border bg-background px-3.5 py-2 font-display text-sm font-semibold transition-colors duration-300 hover:border-primary-glow hover:text-primary-glow"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={180} className="lg:col-span-2">
          <div className={cn(tile, "flex h-full flex-col justify-between p-6")}>
            <div
              aria-hidden="true"
              className="absolute -right-16 -bottom-16 size-56 rounded-full red-glow opacity-50"
            />
            <p className="relative font-mono text-[11px] tracking-[0.22em] text-muted-foreground uppercase">
              Em andamento
            </p>
            <p className="relative mt-6 flex items-end gap-4">
              <span className="font-display text-7xl leading-none font-bold text-gradient-red">
                {String(projects.length).padStart(2, "0")}
              </span>
              <span className="pb-1.5 text-sm leading-snug text-muted-foreground">
                projetos pessoais
                <br />e acadêmicos
              </span>
            </p>
          </div>
        </Reveal>

        <Reveal delay={100} className="lg:col-span-2">
          <div className={cn(tile, "flex h-full flex-col justify-between p-6")}>
            <p className="font-mono text-[11px] tracking-[0.22em] text-muted-foreground uppercase">
              Como cada projeto nasce
            </p>
            <ol className="mt-6 grid grid-cols-2 gap-2">
              {processSteps.map((step, index) => (
                <li
                  key={step}
                  className="flex items-center gap-2.5 rounded-xl border border-border bg-background px-3 py-2.5 text-sm"
                >
                  <span className="font-mono text-[10px] text-primary-glow">0{index + 1}</span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
        </Reveal>

        {second ? (
          <Reveal className="lg:col-span-4 lg:row-span-2">
            <ProjectCard project={second} onOpen={() => setActiveId(second.id)} className="h-full" />
          </Reveal>
        ) : null}

        <Reveal delay={180} className="lg:col-span-2">
          <div className="flex h-full min-h-44 flex-col items-start justify-between rounded-3xl border border-dashed border-foreground/20 p-6 transition-colors duration-500 hover:border-primary-glow">
            <span className="flex size-11 items-center justify-center rounded-full border border-foreground/20 text-primary-glow">
              <Plus className="size-5" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-xl font-bold tracking-tight">Próximo projeto</p>
              <p className="mt-1.5 text-sm text-muted-foreground">
                Espaço reservado para as próximas ideias.
              </p>
            </div>
          </div>
        </Reveal>

        {rest.map((project) => (
          <Reveal key={project.id} className="lg:col-span-3">
            <ProjectCard project={project} onOpen={() => setActiveId(project.id)} className="h-full" />
          </Reveal>
        ))}
      </div>

      <ProjectDialog project={active} onClose={() => setActiveId(null)} />
    </Section>
  );
}
