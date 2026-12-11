import { ArrowDown, ArrowUpRight } from "lucide-react";

import { hero, profile } from "@/content/portfolio";

import { PhotoSlot, RichTitle, buttonOutline, buttonPrimary } from "./shared";

const particles = [
  { left: "6%", top: "22%", delay: "0s" },
  { left: "18%", top: "78%", delay: "1.4s" },
  { left: "44%", top: "14%", delay: "2.6s" },
  { left: "58%", top: "86%", delay: "0.8s" },
  { left: "72%", top: "18%", delay: "3.2s" },
  { left: "90%", top: "62%", delay: "1.9s" },
  { left: "96%", top: "28%", delay: "4.1s" },
];

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative isolate flex min-h-svh items-center overflow-hidden px-5 pt-40 pb-24 sm:px-8 lg:pt-32 lg:pb-16"
    >
      {/* Fundo: grade, luz vermelha, nome gigante e partículas */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid" />
        <div className="absolute top-[10%] right-[-10%] size-[46rem] max-w-[120vw] rounded-full red-glow opacity-45" />
        <div className="absolute bottom-[-20%] left-[-15%] size-[30rem] rounded-full red-glow opacity-20" />
        <p className="absolute inset-x-0 top-20 text-center font-display text-[17.5vw] leading-none font-bold tracking-tighter whitespace-nowrap select-none giant-word lg:top-16">
          {profile.giantName}
        </p>
        {particles.map((particle) => (
          <span
            key={`${particle.left}-${particle.top}`}
            className="absolute size-1 rounded-full bg-primary-glow particle"
            style={{ left: particle.left, top: particle.top, animationDelay: particle.delay }}
          />
        ))}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-background to-transparent" />
      </div>

      <div className="mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
        <div className="min-w-0">
          <p
            className="inline-flex max-w-full items-center gap-3 rounded-full border border-border bg-surface/70 px-4 py-2 font-mono text-[10px] tracking-[0.22em] text-muted-foreground backdrop-blur-sm enter-up sm:text-[11px]"
          >
            <span className="size-1.5 shrink-0 rounded-full bg-primary-glow" aria-hidden="true" />
            {hero.eyebrow}
          </p>

          <h1
            className="mt-7 font-display text-[2.6rem] leading-[0.95] font-bold tracking-tight text-balance uppercase enter-up sm:text-6xl xl:text-7xl"
            style={{ animationDelay: "120ms" }}
          >
            <RichTitle text={hero.title} />
          </h1>

          <p
            className="mt-7 max-w-xl text-base leading-relaxed text-muted-foreground enter-up sm:text-lg"
            style={{ animationDelay: "240ms" }}
          >
            {hero.subtitle}
          </p>

          <div className="mt-9 flex flex-col gap-3 enter-up sm:flex-row" style={{ animationDelay: "360ms" }}>
            <a href="#projetos" className={buttonPrimary}>
              {hero.primaryCta}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
            <a href="#sobre" className={buttonOutline}>
              {hero.secondaryCta}
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-sm enter-up lg:max-w-md" style={{ animationDelay: "300ms" }}>
          {/* Molduras geométricas */}
          <div
            aria-hidden="true"
            className="absolute -inset-4 rounded-[2.5rem] border border-primary/25 sm:-inset-5"
          />
          <div
            aria-hidden="true"
            className="absolute -top-8 -right-8 size-24 rounded-tr-[2.5rem] border-t-2 border-r-2 border-primary-glow"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-8 -left-8 size-24 rounded-bl-[2.5rem] border-b-2 border-l-2 border-primary-glow"
          />

          <PhotoSlot src={profile.heroPhoto} alt={profile.name} priority className="aspect-[4/5]" />

          {/* Indicador */}
          <p className="absolute -top-4 right-3 inline-flex items-center gap-2.5 rounded-full border border-border bg-background/85 px-4 py-2 font-mono text-[10px] tracking-[0.2em] text-foreground backdrop-blur-md float-soft sm:-right-8">
            <span className="size-2 rounded-full bg-primary-glow pulse-dot" aria-hidden="true" />
            {hero.badge}
          </p>

          {/* Bloco de código */}
          <div
            aria-hidden="true"
            className="absolute -bottom-10 -left-3 w-64 overflow-hidden rounded-2xl border border-border bg-background/90 shadow-(--shadow-soft) backdrop-blur-md sm:-left-12 sm:w-72"
          >
            <div className="flex items-center gap-1.5 border-b border-border px-4 py-2.5">
              <span className="size-2.5 rounded-full bg-primary" />
              <span className="size-2.5 rounded-full bg-foreground/25" />
              <span className="size-2.5 rounded-full bg-foreground/25" />
              <span className="ml-2 font-mono text-[10px] text-muted-foreground">dev.js</span>
            </div>
            <pre className="relative overflow-hidden px-4 py-3.5 font-mono text-[11px] leading-relaxed text-muted-foreground sm:text-xs">
              <span className="pointer-events-none absolute inset-x-0 top-0 h-6 bg-linear-to-b from-primary/20 to-transparent scan-line" />
              <code>
                <span className="text-primary-glow">const</span> <span className="text-foreground">dev</span> = {"{"}
                {"\n"}  nome: <span className="text-foreground">"{profile.name}"</span>,{"\n"}  foco: [{"\n"}
                {hero.focus.map((item) => (
                  <span key={item}>
                    {"    "}
                    <span className="text-foreground">"{item}"</span>,{"\n"}
                  </span>
                ))}
                {"  "}],{"\n"}  aprendendo: <span className="text-primary-glow">true</span>,{"\n"}
                {"}"};
              </code>
            </pre>
          </div>
        </div>
      </div>

      <a
        href="#projetos"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 font-mono text-[10px] tracking-[0.3em] text-muted-foreground transition-colors hover:text-foreground xl:inline-flex"
      >
        ROLAR
        <ArrowDown className="size-3.5" aria-hidden="true" />
      </a>
    </section>
  );
}
