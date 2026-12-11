import {
  ArrowUpRight,
  Copy,
  Download,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
  type LucideIcon,
} from "lucide-react";
import { toast } from "sonner";

import { contact, contactSection, profile } from "@/content/portfolio";
import { emailLink, primaryContactLink, profileLink, whatsappLink } from "@/lib/contact-links";

import { Reveal, RichTitle, Section, buttonDisabled, buttonOutline, buttonPrimary } from "./shared";

type Channel = { label: string; value: string; href: string; icon: LucideIcon; external: boolean };

export const channels: Channel[] = [
  { label: "E-mail", value: contact.email, href: emailLink(contact.email), icon: Mail, external: false },
  { label: "WhatsApp", value: contact.whatsapp, href: whatsappLink(contact.whatsapp), icon: MessageCircle, external: true },
  { label: "GitHub", value: contact.github, href: profileLink(contact.github), icon: Github, external: true },
  { label: "LinkedIn", value: contact.linkedin, href: profileLink(contact.linkedin), icon: Linkedin, external: true },
  { label: "Instagram", value: contact.instagram, href: profileLink(contact.instagram), icon: Instagram, external: true },
];

const shortValue = (value: string) => value.replace(/^https?:\/\/(www\.)?/i, "").replace(/\/$/, "");

export function Contact() {
  const primary = primaryContactLink(contact);
  const resume = profile.resumeUrl.trim();

  const pending = () => toast("Os dados de contato serão adicionados em breve.");

  const copyEmail = async () => {
    if (!contact.email.trim()) {
      pending();
      return;
    }
    try {
      await navigator.clipboard.writeText(contact.email.trim());
      toast.success("E-mail copiado!");
    } catch {
      toast.error("Não foi possível copiar. Selecione o e-mail e copie manualmente.");
    }
  };

  return (
    <Section id="contato" className="pb-16 lg:pb-20">
      <Reveal>
        <div className="relative isolate overflow-hidden rounded-[2.5rem] border border-primary/30 bg-surface px-6 py-14 sm:px-12 sm:py-20 lg:px-16">
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grid" />
          <div aria-hidden="true" className="absolute -top-40 left-1/2 -z-10 size-[40rem] max-w-[140%] -translate-x-1/2 rounded-full red-glow opacity-45" />

          <p className="flex items-center gap-3 font-mono text-xs tracking-[0.3em] text-muted-foreground">
            <span className="text-primary-glow">07</span>
            <span className="h-px w-10 bg-primary" aria-hidden="true" />
            CONTATO
          </p>
          <h2 className="mt-6 max-w-5xl font-display text-5xl leading-[0.92] font-bold tracking-tighter text-balance uppercase sm:text-7xl lg:text-8xl">
            <RichTitle text={contactSection.title} />
          </h2>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">{contactSection.text}</p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {primary ? (
              <a href={primary} target="_blank" rel="noopener noreferrer" className={buttonPrimary}>
                {contactSection.primaryCta}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            ) : (
              <button type="button" onClick={pending} className={buttonPrimary}>
                {contactSection.primaryCta}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </button>
            )}
            <button type="button" onClick={copyEmail} className={buttonOutline}>
              <Copy className="size-4" aria-hidden="true" />
              {contactSection.copyCta}
            </button>
            {resume ? (
              <a href={resume} download target="_blank" rel="noopener noreferrer" className={buttonOutline}>
                <Download className="size-4" aria-hidden="true" />
                {contactSection.resumeCta}
              </a>
            ) : (
              <button type="button" disabled className={buttonDisabled}>
                <Download className="size-4" aria-hidden="true" />
                {contactSection.resumeCta} · em breve
              </button>
            )}
          </div>

          <ul className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {channels.map((channel) => {
              const body = (
                <>
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-border bg-surface text-primary-glow">
                    <channel.icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[10px] tracking-[0.2em] text-muted-foreground uppercase">
                      {channel.label}
                    </span>
                    <span className="mt-0.5 block truncate text-sm font-medium">
                      {channel.href ? shortValue(channel.value) : "Em breve"}
                    </span>
                  </span>
                </>
              );
              return (
                <li key={channel.label}>
                  {channel.href ? (
                    <a
                      href={channel.href}
                      {...(channel.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="flex items-center gap-3 rounded-2xl border border-border bg-background/80 p-4 glow-card outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {body}
                    </a>
                  ) : (
                    <div className="flex items-center gap-3 rounded-2xl border border-dashed border-foreground/15 bg-background/60 p-4 text-muted-foreground">
                      {body}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </Reveal>
    </Section>
  );
}
