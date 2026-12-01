"use client";

import {
  Globe,
  MessageCircle,
  Instagram,
  Star,
  MapPin,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { trackEvent } from "@/lib/tracking";
import type { ItemLink } from "@/content/links";

// Botão da página /links.
//
// O clique no WhatsApp usa o evento whatsapp_click, que já está mapeado para a
// conversão do Ads. Os demais usam link_click, que fica fora desse mapa — ir
// ao Instagram ou ao site não é lead.

const icones: Record<string, LucideIcon> = {
  Globe,
  MessageCircle,
  Instagram,
  Star,
  MapPin,
};

const estilos: Record<ItemLink["tipo"], string> = {
  principal:
    "bg-navy text-white ring-navy/20 hover:bg-brand-blue hover:shadow-lg",
  whatsapp:
    "bg-whatsapp text-white ring-whatsapp-dark/20 hover:bg-whatsapp-dark hover:shadow-lg hover:shadow-whatsapp/25",
  social:
    "bg-white text-navy ring-line hover:border-brand-gold hover:text-brand-gold",
  secundario:
    "bg-white text-navy ring-line hover:border-brand-gold hover:text-brand-gold",
};

export function LinkButton({ item }: { item: ItemLink }) {
  const Icone = icones[item.icone] ?? Globe;
  const ehWhats = item.tipo === "whatsapp";

  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() =>
        trackEvent(ehWhats ? "whatsapp_click" : "link_click", {
          cta_position: "links",
          page_type: "links",
          button_label: item.id,
        })
      }
      className={cn(
        "group flex items-center gap-4 rounded-2xl px-5 py-4 text-left ring-1 transition-all duration-200 active:scale-[0.99]",
        estilos[item.tipo],
      )}
    >
      <Icone className="h-5 w-5 shrink-0" aria-hidden />
      <span className="min-w-0 flex-1">
        <span className="block font-semibold leading-snug">{item.label}</span>
        {item.detalhe && (
          <span
            className={cn(
              "mt-0.5 block text-[13px] leading-snug",
              item.tipo === "social" || item.tipo === "secundario"
                ? "text-muted"
                : "text-white/75",
            )}
          >
            {item.detalhe}
          </span>
        )}
      </span>
    </a>
  );
}
