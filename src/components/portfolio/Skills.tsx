import {
  Braces,
  CodeXml,
  Database,
  DatabaseZap,
  FileSpreadsheet,
  FolderTree,
  Monitor,
  Palette,
  ServerCog,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

import { skillsSection } from "@/content/portfolio";
import { cn } from "@/lib/utils";

import { Reveal, Section, SectionHeading } from "./shared";

const icons: Record<string, LucideIcon> = {
  html: CodeXml,
  css: Palette,
  js: Braces,
  php: ServerCog,
  sql: Database,
  mysql: DatabaseZap,
  computer: Monitor,
  office: FileSpreadsheet,
  folders: FolderTree,
};

export function Skills() {
  return (
    <Section id="habilidades" className="bg-surface/40">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid opacity-60" />
      <div className="relative">
        <SectionHeading
          index="04"
          label="HABILIDADES"
          title={skillsSection.title}
          subtitle={skillsSection.subtitle}
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          {skillsSection.categories.map((category, categoryIndex) => (
            <Reveal key={category.name} delay={categoryIndex * 80}>
              <div className="h-full rounded-3xl border border-border bg-background/70 p-5 backdrop-blur-sm sm:p-7">
                <h3 className="flex items-center gap-3 font-mono text-xs tracking-[0.22em] text-muted-foreground">
                  <span className="text-primary-glow">0{categoryIndex + 1}</span>
                  {category.name}
                </h3>
                <ul
                  className={cn(
                    "mt-5 grid gap-3",
                    category.skills.length > 1 ? "sm:grid-cols-2 xl:grid-cols-3" : "",
                  )}
                >
                  {category.skills.map((skill) => {
                    const Icon = icons[skill.icon] ?? Sparkles;
                    return (
                      <li
                        key={skill.name}
                        className="group relative overflow-hidden rounded-2xl border border-border bg-surface p-4 glow-card"
                      >
                        <span className="flex size-11 items-center justify-center rounded-xl border border-border bg-background text-foreground transition-all duration-500 group-hover:rotate-[-6deg] group-hover:border-primary-glow group-hover:bg-primary group-hover:text-primary-foreground">
                          <Icon className="size-5" aria-hidden="true" />
                        </span>
                        <p className="mt-4 font-display text-lg leading-tight font-bold tracking-tight">
                          {skill.name}
                        </p>
                        <p className="mt-1.5 text-sm leading-snug text-muted-foreground">{skill.text}</p>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
