export type ContactData = {
  email: string;
  whatsapp: string;
  github: string;
  linkedin: string;
  instagram: string;
};

/** Link de conversa no WhatsApp a partir de um número em qualquer formato. Vazio se não houver número. */
export function whatsappLink(number: string): string {
  const digits = number.replace(/\D/g, "");
  return digits ? `https://wa.me/${digits}` : "";
}

export function emailLink(email: string): string {
  const value = email.trim();
  return value ? `mailto:${value}` : "";
}

/** Só aceita endereços completos (http/https), para nunca gerar link quebrado. */
export function profileLink(url: string): string {
  const value = url.trim();
  return /^https?:\/\//i.test(value) ? value : "";
}

/** Destino do botão "Entrar em contato": WhatsApp primeiro, depois e-mail. */
export function primaryContactLink(contact: ContactData): string {
  return whatsappLink(contact.whatsapp) || emailLink(contact.email);
}
