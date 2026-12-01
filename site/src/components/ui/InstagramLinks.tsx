"use client";

import { Instagram } from "lucide-react";
import { trackEvent } from "@/lib/tracking";
import { links } from "@/content/links";

// Bloco de perfis do Instagram na página /links.
//
// É o único ponto do projeto que usa cor fora da paleta do escritório: a
// gradiente da própria rede. Fica no fim da página e restrito a estes botões,
// então funciona como sinal de reconhecimento sem disputar com a marca.

export function InstagramLinks() {
  // Perfil sem handle ainda não foi confirmado e não entra na página.
  const perfis = links.instagram.perfis.filter((p) => p.handle);
  if (perfis.length === 0) return null;

  return (
    <section className="mt-10">
      <h2 className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
        <span className="h-px flex-1 bg-line" aria-hidden />
        {links.instagram.titulo}
        <span className="h-px flex-1 bg-line" aria-hidden />
      </h2>

      <div className="mt-5 flex flex-col gap-3">
        {perfis.map((perfil) => (
          <a
            key={perfil.id}
            href={`https://instagram.com/${perfil.handle}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent("link_click", {
                cta_position: "links_instagram",
                page_type: "links",
                button_label: perfil.id,
              })
            }
            className="group flex items-center gap-4 rounded-2xl bg-gradient-to-r from-[#F58529] via-[#DD2A7B] to-[#8134AF] p-[2px] transition-transform duration-200 active:scale-[0.99]"
          >
            <span className="flex w-full items-center gap-4 rounded-[14px] bg-white px-5 py-3.5 transition-colors duration-200 group-hover:bg-transparent">
              <Instagram
                className="h-5 w-5 shrink-0 text-[#DD2A7B] transition-colors duration-200 group-hover:text-white"
                aria-hidden
              />
              <span className="min-w-0 flex-1">
                <span className="block font-semibold leading-snug text-navy transition-colors duration-200 group-hover:text-white">
                  {perfil.nome}
                </span>
                <span className="mt-0.5 block text-[13px] leading-snug text-muted transition-colors duration-200 group-hover:text-white/85">
                  @{perfil.handle}
                </span>
              </span>
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
