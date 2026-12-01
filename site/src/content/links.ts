// Página /links — o "link na bio" do escritório.
//
// Substitui um Linktree: mesma função, mas no domínio do próprio escritório,
// com a identidade da marca e medida pelo GA4 que já está instalado.
//
// Para publicar um link novo, acrescentar um item. Item com `url` vazia não
// é renderizado — é assim que os perfis do Instagram ficam ocultos até os
// @ serem confirmados.

export type TipoLink = "principal" | "whatsapp" | "social" | "secundario";

export interface ItemLink {
  /** Texto do botão. */
  label: string;
  /** Linha de apoio, opcional. */
  detalhe?: string;
  url: string;
  tipo: TipoLink;
  /** Nome do ícone resolvido no layout. */
  icone: string;
  /** Identifica o clique no GA4. */
  id: string;
}

export const links = {
  titulo: "Flávia Machado Advogados Associados",
  subtitulo: "Advocacia em Juiz de Fora, Minas Gerais",
  descricao:
    "Direito da Saúde, Família, Sucessões, Direito da Mulher, Direitos LGBTQIAPN+ e Mediação. Atendimento presencial e online.",

  itens: [
    {
      label: "Site do escritório",
      detalhe: "Áreas de atuação, equipe e conteúdo",
      url: "https://www.advogadojuizdefora.com.br",
      tipo: "principal",
      icone: "Globe",
      id: "site",
    },
    {
      label: "WhatsApp — Dra. Flávia Machado",
      detalhe: "(32) 99988-5341",
      url: "https://wa.me/5532999885341",
      tipo: "whatsapp",
      icone: "MessageCircle",
      id: "whatsapp_flavia",
    },
    {
      label: "WhatsApp — Dra. Marina Brinati",
      detalhe: "(32) 98457-5885",
      url: "https://wa.me/5532984575885",
      tipo: "whatsapp",
      icone: "MessageCircle",
      id: "whatsapp_marina",
    },
    // ─────────────────────────────────────────────────────────────────
    // Instagram. Preencher a url com o endereço completo do perfil.
    // Enquanto estiver vazia, o botão não aparece na página.
    // ─────────────────────────────────────────────────────────────────
    {
      label: "Instagram do escritório",
      url: "",
      tipo: "social",
      icone: "Instagram",
      id: "instagram_escritorio",
    },
    {
      label: "Instagram — Dra. Flávia",
      url: "",
      tipo: "social",
      icone: "Instagram",
      id: "instagram_flavia",
    },
    {
      label: "Instagram — Dra. Marina",
      url: "",
      tipo: "social",
      icone: "Instagram",
      id: "instagram_marina",
    },
    {
      label: "Avaliar no Google",
      detalhe: "Já foi atendido pelo escritório? Sua avaliação ajuda muito",
      url: "https://search.google.com/local/writereview?placeid=ChIJRWVg3l-bmAARhzw8nbNB9WY",
      tipo: "secundario",
      icone: "Star",
      id: "avaliar_google",
    },
    {
      label: "Como chegar",
      detalhe: "Av. Barão do Rio Branco, 2555 — sala 1305, Centro",
      url: "https://www.google.com/maps/search/?api=1&query=Fl%C3%A1via+Machado+Advogados+Associados+Av.+Bar%C3%A3o+do+Rio+Branco+2555+Juiz+de+Fora",
      tipo: "secundario",
      icone: "MapPin",
      id: "como_chegar",
    },
  ] satisfies ItemLink[],
} as const;
