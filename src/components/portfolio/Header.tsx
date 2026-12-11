import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

import { navigation, profile } from "@/content/portfolio";
import { cn } from "@/lib/utils";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 border-b backdrop-blur-xl transition-colors duration-500",
        scrolled || open ? "border-border bg-background/80" : "border-transparent bg-background/40",
      )}
    >
      <div className="mx-auto flex h-18 w-full max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <a
          href="#inicio"
          onClick={() => setOpen(false)}
          className="group flex flex-col leading-none outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
          aria-label={`${profile.name} — início`}
        >
          <span className="font-display text-base font-bold tracking-[0.18em] uppercase">
            {profile.name}
          </span>
          <span className="mt-1 font-mono text-[11px] tracking-[0.3em] text-primary-glow transition-colors group-hover:text-foreground">
            {profile.tag}
          </span>
        </a>

        <nav aria-label="Navegação principal" className="hidden items-center gap-1 lg:flex">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative rounded-full px-3.5 py-2 text-sm text-muted-foreground transition-colors duration-300 outline-hidden after:absolute after:inset-x-3.5 after:bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-primary-glow after:transition-transform after:duration-300 hover:text-foreground hover:after:scale-x-100 focus-visible:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contato"
            className="ml-3 inline-flex min-h-10 items-center rounded-full px-5 text-sm font-semibold btn-red outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Vamos conversar
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          className="inline-flex size-11 items-center justify-center rounded-full border border-border text-foreground transition-colors outline-hidden hover:border-primary-glow focus-visible:ring-2 focus-visible:ring-ring lg:hidden"
        >
          {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
        </button>
      </div>

      <div
        id="menu-mobile"
        hidden={!open}
        className="border-t border-border bg-background/95 px-5 pt-3 pb-6 sm:px-8 lg:hidden"
      >
        <nav aria-label="Navegação no celular" className="flex flex-col">
          {navigation.map((item, index) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="flex items-center justify-between border-b border-border py-4 font-display text-xl font-semibold tracking-tight uppercase transition-colors hover:text-primary-glow"
            >
              {item.label}
              <span className="font-mono text-xs text-muted-foreground">0{index + 1}</span>
            </a>
          ))}
          <a
            href="#contato"
            onClick={() => setOpen(false)}
            className="mt-5 inline-flex min-h-12 items-center justify-center rounded-full px-6 text-sm font-semibold tracking-wide uppercase btn-red"
          >
            Vamos conversar
          </a>
        </nav>
      </div>
    </header>
  );
}
