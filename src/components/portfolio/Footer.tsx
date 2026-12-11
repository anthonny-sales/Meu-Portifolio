import { navigation, profile } from "@/content/portfolio";

import { channels } from "./Contact";

export function Footer() {
  const socials = channels.filter((channel) => channel.href);

  return (
    <footer className="border-t border-border px-5 py-12 sm:px-8">
      <div className="mx-auto grid w-full max-w-7xl gap-10 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
        <div>
          <p className="font-display text-2xl font-bold tracking-[0.14em] uppercase">{profile.name}</p>
          <p className="mt-2 text-sm text-muted-foreground">{profile.tagline}</p>
        </div>

        <nav aria-label="Navegação do rodapé">
          <ul className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground">
            {navigation.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="transition-colors hover:text-primary-glow">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="mx-auto mt-10 flex w-full max-w-7xl flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono text-xs text-muted-foreground">
          © {new Date().getFullYear()} {profile.name}. Todos os direitos reservados.
        </p>
        {socials.length > 0 ? (
          <ul className="flex gap-2" aria-label="Redes sociais">
            {socials.map((channel) => (
              <li key={channel.label}>
                <a
                  href={channel.href}
                  {...(channel.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  aria-label={channel.label}
                  className="flex size-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary-glow hover:text-primary-glow"
                >
                  <channel.icon className="size-4" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="font-mono text-xs text-muted-foreground">Redes sociais em breve</p>
        )}
      </div>
    </footer>
  );
}
