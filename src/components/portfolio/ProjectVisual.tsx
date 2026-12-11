import { Scissors } from "lucide-react";

import type { Project } from "@/content/portfolio";
import { cn } from "@/lib/utils";

function BrowserFrame({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex size-full flex-col overflow-hidden rounded-xl border border-foreground/10 bg-background shadow-(--shadow-soft)">
      <div className="flex shrink-0 items-center gap-1.5 border-b border-foreground/10 px-3 py-2">
        <span className="size-2 rounded-full bg-primary" />
        <span className="size-2 rounded-full bg-foreground/20" />
        <span className="size-2 rounded-full bg-foreground/20" />
        <span className="ml-2 truncate rounded-full bg-surface-raised px-3 py-0.5 font-mono text-[9px] text-muted-foreground">
          {label}
        </span>
      </div>
      <div className="min-h-0 flex-1">{children}</div>
    </div>
  );
}

const bar = "h-1.5 rounded-full bg-foreground/15";

function FrequenciaMockup() {
  return (
    <BrowserFrame label="sistema de frequência · registros">
      <div className="flex h-full">
        <div className="flex w-[18%] shrink-0 flex-col gap-2.5 border-r border-foreground/10 bg-surface p-3">
          <div className="mb-2 size-5 rounded-md bg-primary" />
          <div className={cn(bar, "w-full bg-primary-glow/70")} />
          <div className={cn(bar, "w-4/5")} />
          <div className={cn(bar, "w-3/5")} />
          <div className={cn(bar, "w-4/5")} />
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-3 p-4">
          <div className="flex items-center justify-between">
            <div className="h-2.5 w-1/3 rounded-full bg-foreground/40" />
            <div className="h-5 w-16 rounded-full bg-primary" />
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[0, 1, 2].map((item) => (
              <div key={item} className="rounded-lg border border-foreground/10 bg-surface p-2.5">
                <div className={cn(bar, "w-1/2")} />
                <div
                  className={cn(
                    "mt-2 h-3 w-2/3 rounded-full",
                    item === 0 ? "bg-primary-glow" : "bg-foreground/35",
                  )}
                />
              </div>
            ))}
          </div>
          <div className="flex-1 overflow-hidden rounded-lg border border-foreground/10 bg-surface">
            {[0, 1, 2, 3, 4].map((row) => (
              <div
                key={row}
                className="flex items-center gap-3 border-b border-foreground/10 px-3 py-2 last:border-b-0"
              >
                <span className="size-3 shrink-0 rounded-full bg-foreground/20" />
                <span className={cn(bar, row % 2 ? "w-1/4" : "w-1/3")} />
                <span className={cn(bar, "ml-auto w-1/6")} />
                <span
                  className={cn(
                    "h-3 w-10 shrink-0 rounded-full",
                    row === 2 ? "bg-foreground/20" : "bg-primary/80",
                  )}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </BrowserFrame>
  );
}

function BarbeariaMockup() {
  return (
    <BrowserFrame label="barbearia · início">
      <div className="relative flex h-full flex-col overflow-hidden p-4">
        <div className="absolute -top-10 -right-10 size-40 rounded-full red-glow opacity-70" />
        <div className="relative flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <Scissors className="size-3.5 text-primary-glow" />
            <div className="h-2 w-12 rounded-full bg-foreground/40" />
          </div>
          <div className="flex items-center gap-2">
            <div className={cn(bar, "w-6")} />
            <div className={cn(bar, "w-6")} />
            <div className="h-4 w-12 rounded-full bg-primary" />
          </div>
        </div>
        <div className="relative mt-5">
          <p className="font-display text-2xl leading-none font-bold tracking-tight text-foreground uppercase sm:text-3xl">
            Estilo<span className="text-primary-glow">.</span>
          </p>
          <div className={cn(bar, "mt-3 w-2/5")} />
          <div className={cn(bar, "mt-1.5 w-1/3")} />
          <div className="mt-3 h-5 w-20 rounded-full bg-linear-to-r from-primary to-primary-glow" />
        </div>
        <div className="relative mt-auto grid grid-cols-3 gap-2 pt-4">
          {[0, 1, 2].map((item) => (
            <div key={item} className="rounded-lg border border-foreground/10 bg-surface p-2.5">
              <div className="size-4 rounded-md bg-primary/70" />
              <div className={cn(bar, "mt-2 w-3/4")} />
              <div className={cn(bar, "mt-1.5 w-1/2")} />
            </div>
          ))}
        </div>
      </div>
    </BrowserFrame>
  );
}

/** Imagem de apresentação do projeto: a imagem real, se houver, ou uma prévia ilustrativa. */
export function ProjectVisual({ project, className }: { project: Project; className?: string }) {
  return (
    <div
      className={cn(
        "relative isolate overflow-hidden rounded-2xl border border-foreground/10 bg-surface-raised",
        className,
      )}
    >
      {project.image ? (
        <img
          src={project.image}
          alt={`Tela do projeto ${project.name}`}
          width={1280}
          height={800}
          loading="lazy"
          className="absolute inset-0 size-full object-cover"
        />
      ) : (
        <div
          role="img"
          aria-label={`Prévia ilustrativa do projeto ${project.name}`}
          className="absolute inset-0"
        >
          <div aria-hidden="true" className="absolute inset-0 bg-grid opacity-70" />
          <div aria-hidden="true" className="absolute -bottom-1/3 left-1/4 size-2/3 rounded-full red-glow opacity-50" />
          <div
            aria-hidden="true"
            className="absolute inset-x-[7%] top-[9%] bottom-[-6%] transition-transform duration-700 ease-out group-hover:-translate-y-2 group-hover:scale-[1.02]"
          >
            {project.mockup === "frequencia" ? <FrequenciaMockup /> : <BarbeariaMockup />}
          </div>
          <span className="absolute right-3 bottom-3 rounded-full border border-foreground/15 bg-background/80 px-2.5 py-1 font-mono text-[9px] tracking-[0.18em] text-muted-foreground uppercase backdrop-blur-sm">
            Prévia ilustrativa
          </span>
        </div>
      )}
    </div>
  );
}
