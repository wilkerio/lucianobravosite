import type { ComponentProps } from 'react';
import { WHATSAPP } from '../data/site';

export const waLink = (msg: string = WHATSAPP.mensagem) =>
  `https://wa.me/${WHATSAPP.numero}?text=${encodeURIComponent(msg)}`;

/** Link que abre a conversa no WhatsApp já com a mensagem preenchida. */
export function WhatsAppLink({ msg, children, ...props }: ComponentProps<'a'> & { msg?: string }) {
  return (
    <a {...props} href={waLink(msg)} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}
