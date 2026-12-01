// Configuração central do site — fonte única de verdade institucional.
// Ver MASTER §2, §9, §20.

export const site = {
  name: "Flávia Machado Advogados Associados",
  shortName: "Flávia Machado Advocacia",
  url: "https://www.advogadojuizdefora.com.br",
  domain: "advogadojuizdefora.com.br",
  positioning: "Orientação jurídica clara para decisões urgentes e delicadas.",
  subPositioning:
    "Atendimento em Juiz de Fora e online nas áreas de Direito da Saúde, Família, Sucessões, Direito da Mulher e Direitos LGBTQIAPN+.",
  city: "Juiz de Fora",
  region: "MG",
  // Logos em /public. Enquanto o arquivo não existir, o header mostra o wordmark.
  logo: "/logo-horizontal.png", // logo horizontal (navy) — usada no header branco
  logoMono: "/logo-fm.png", // monograma FM
  // Imagem exibida quando um link do site é compartilhado (WhatsApp, redes, e-mail).
  // Gerada por marketing/conteudo/_engine/render-og.js — 1200x630.
  ogImage: "/og-default.jpg",
  // Número usado nos botões de WhatsApp do site (Dra. Flávia)
  whatsappNumber: "5532999885341",
  whatsappDisplay: "(32) 99988-5341",
  email: "flaviaadv@flaviamachado.com.br",
  // Contato direto das advogadas (exibido onde aparecem formas de contato)
  flavia: {
    name: "Dra. Flávia Machado",
    whatsappNumber: "5532999885341",
    whatsappDisplay: "(32) 99988-5341",
    email: "flaviaadv@flaviamachado.com.br",
  },
  marina: {
    name: "Dra. Marina Brinati",
    whatsappNumber: "5532984575885",
    whatsappDisplay: "(32) 98457-5885",
    email: "marinabrinati@hotmail.com",
  },
  // Confirmado pelo escritório em 01/12/2026. O valor anterior
  // ("flaviamachadoadvocacia") tinha as palavras invertidas e estava errado —
  // nunca chegou a ser usado em link nenhum.
  instagram: "https://instagram.com/advocaciaflaviamachado",
  address: {
    street: "Av. Barão do Rio Branco, 2555 - sala 1305",
    district: "Centro",
    city: "Juiz de Fora",
    state: "MG",
    postalCode: "36010-011",
    country: "BR",
  },
  // Endereço completo em uma linha (para exibição) e links do Google Maps.
  addressFull:
    "Av. Barão do Rio Branco, 2555 - sala 1305 - Centro, Juiz de Fora - MG, 36010-011",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Fl%C3%A1via+Machado+Advogados+Associados+Av.+Bar%C3%A3o+do+Rio+Branco+2555+Juiz+de+Fora",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=Fl%C3%A1via+Machado+Advogados+Associados,+Av.+Bar%C3%A3o+do+Rio+Branco,+2555,+Centro,+Juiz+de+Fora,+MG&output=embed&hl=pt-BR&z=16",
  hours: "Segunda a sexta, das 9h às 18h",
  // Medição. Estes IDs são públicos (aparecem no código da página).
  analytics: {
    ga4: "G-13MLE1G8LQ",
    // AW-XXXXXXXXX — ID de conversão da conta do Google Ads.
    googleAds: "AW-18144539824",
    // Rótulos de cada ação de conversão criada na conta, no formato "AbC-D_efGhIj".
    // Enquanto vazios, o site segue medindo no GA4 e nada é enviado ao Ads.
    //
    // Como pegar: Google Ads > Metas > Conversões > abrir a ação > "Configurar
    // a tag" > "Instalar a tag manualmente". O send_to vem como
    // "AW-123456789/AbC-D_efGhIj" — aqui vai só a parte depois da barra.
    adsLabels: {
      /** Lead – Formulário (principal) */
      formulario: "g15MCLmexvEcELDp_stD",
      /** Lead – WhatsApp (principal) */
      whatsapp: "natVCI_5vfEcELDp_stD",
      /** Lead – Telefone (principal) */
      telefone: "3ExWCOnWvvEcELDp_stD",
      /** Micro – Início de formulário (secundária) */
      inicioFormulario: "QKWcCLaPv_EcELDp_stD",
    },
  },
  trustBar:
    "Atendimento em Juiz de Fora e online • contato sigiloso • orientação jurídica clara",
  compliance:
    "As informações deste site possuem caráter exclusivamente informativo e não substituem a análise individual do caso por profissional habilitado.",
} as const;

// Para exibir as fotos: coloque os arquivos em /public/equipe/ e preencha "photo".
//   - Dra. Flávia (loira):  /public/equipe/flavia-2.jpg
//   - Dra. Marina (morena): /public/equipe/marina-vermelho-2.jpg
// Enquanto "photo" estiver vazio, o card mostra um avatar elegante de fallback.
export const team = [
  {
    name: "Dra. Flávia Vieira Machado",
    oab: "OAB/MG 57.701",
    experience: "Mais de 30 anos de atuação",
    bio: "Advogada com ampla experiência em demandas sensíveis, Direito da Saúde, Família, Sucessões, Direito da Mulher e causas de repercussão pública.",
    photo: "/equipe/flavia-2.jpg", // Dra. Flávia (loira)
  },
  {
    name: "Dra. Marina de Assis Siqueira Brinati",
    oab: "OAB/MG 167.831",
    experience: "Mais de 10 anos de experiência",
    bio: "Advogada com atuação em Direito da Saúde e ações judiciais relacionadas a tratamentos, cirurgias, medicamentos e terapias negadas.",
    photo: "/equipe/marina-vermelho-2.jpg", // Dra. Marina (morena)
  },
] as const;

// Menu principal.
//
// Antes eram nove itens, cinco deles áreas soltas — e justamente cinco das
// doze, escolhidas sem critério. O índice /areas-de-atuacao, que lista as doze,
// não aparecia em lugar nenhum.
//
// Consolidar as áreas num item só abriu espaço para a página de brasileiros no
// exterior e, de quebra, passou a expor as sete áreas que o menu escondia.
// "Início" saiu porque a logo já leva para a home.
export const mainNav = [
  { label: "Áreas de atuação", href: "/areas-de-atuacao" },
  { label: "Mediação", href: "/mediacao" },
  { label: "Brasileiros no exterior", href: "/brasileiros-no-exterior" },
  { label: "Blog", href: "/blog" },
  { label: "Contato", href: "/contato" },
] as const;