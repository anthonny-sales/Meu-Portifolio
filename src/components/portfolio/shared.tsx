import { useEffect, useRef, useState, type ReactNode } from "react";
import { User } from "lucide-react";

import { cn } from "@/lib/utils";

/** Palavras entre *asteriscos* ficam em vermelho. */
export function RichTitle({ text }: { text: string }) {
  return (
    <>
      {text.split("*").map((part, index) =>
        index % 2 === 1 ? (
          <span key={index} className="text-primary-glow">
            {part}
          </span>
        ) : (
          <span key={index}>{part}</span>
        ),
      )}
    </>
  );
}

/** Revela o conteúdo com um leve movimento quando entra na tela. */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn("reveal", visible && "is-visible", className)}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export function Section({
  id,
  children,
  className,
}: {
  id: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn("relative scroll-mt-20 px-5 py-20 sm:px-8 lg:py-28", className)}>
      <div className="mx-auto w-full max-w-7xl">{children}</div>
    </section>
  );
}

export function SectionHeading({
  index,
  label,
  title,
  subtitle,
  className,
}: {
  index: string;
  label: string;
  title: string;
  subtitle?: string;
  className?: string;
}) {
  return (
    <Reveal className={cn("max-w-4xl", className)}>
      <p className="flex items-center gap-3 font-mono text-xs tracking-[0.3em] text-muted-foreground">
        <span className="text-primary-glow">{index}</span>
        <span className="h-px w-10 bg-primary" aria-hidden="true" />
        {label}
      </p>
      <h2 className="mt-5 font-display text-4xl leading-[0.98] font-bold tracking-tight text-balance uppercase sm:text-5xl lg:text-6xl">
        <RichTitle text={title} />
      </h2>
      {subtitle ? (
        <p className="mt-5 max-w-2xl text-base text-muted-foreground sm:text-lg">{subtitle}</p>
      ) : null}
    </Reveal>
  );
}

export const buttonBase =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold tracking-wide uppercase outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";
export const buttonPrimary = cn(buttonBase, "btn-red");
export const buttonOutline = cn(
  buttonBase,
  "border border-foreground/25 text-foreground transition-colors duration-300 hover:border-primary-glow hover:bg-primary/10",
);
export const buttonDisabled = cn(
  buttonBase,
  "cursor-not-allowed border border-dashed border-foreground/20 text-muted-foreground",
);

/**
 * Espaço de fotografia. Com `src` preenchido mostra a foto em preto e branco
 * com luz vermelha; vazio, mostra um espaço reservado.
 */
export function PhotoSlot({
  src,
  alt,
  priority = false,
  className,
}: {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative isolate overflow-hidden rounded-[2rem] border border-foreground/10 bg-surface",
        className,
      )}
    >
      {src ? (
        <img
          src={src}
          alt={alt}
          width={800}
          height={1000}
          {...(priority ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
          className="absolute inset-0 size-full object-cover contrast-110 grayscale"
        />
      ) : (
        <div
          role="img"
          aria-label={`Espaço reservado para a foto de ${alt}`}
          className="absolute inset-0 flex flex-col items-start justify-start"
        >
          <User
            aria-hidden="true"
            strokeWidth={0.6}
            className="absolute bottom-[-6%] left-[8%] size-[84%] text-foreground/15"
          />
          <span className="relative mt-5 ml-5 rounded-full border border-dashed border-foreground/25 bg-background/70 px-4 py-1.5 font-mono text-[11px] tracking-[0.2em] text-muted-foreground uppercase backdrop-blur-sm">
            Espaço para foto
          </span>
        </div>
      )}
      {/* Iluminação vermelha por cima da foto */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-linear-to-tr from-primary/45 via-transparent to-transparent mix-blend-screen"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-background/90 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-1/4 -bottom-1/4 size-3/4 rounded-full red-glow opacity-60"
      />
    </div>
  );
}
