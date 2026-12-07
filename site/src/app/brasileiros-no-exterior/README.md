# Landing: Brasileiros no exterior

Página em `/brasileiros-no-exterior`. Atende brasileiros residentes fora que
precisam resolver questões da legislação brasileira.

> **Revisão da Dra. Flávia aplicada em 07/12/2026** (PDF "Considerações site").
> O texto da página é dela. Não reescrever por estilo — correção de conteúdo
> jurídico passa por ela.

## Como ela difere das outras duas landings

| | `/inventario-sucessoes` e `/direito-do-consumidor` | Esta |
|---|---|---|
| Cabeçalho | escondido | **visível** |
| Indexação | `noindex` | **indexável** |
| Sitemap | fora | **dentro** |
| Menu | não aparece | **aparece** |

O motivo: nenhuma página do site cobre este público, então não há
canibalização de busca orgânica — e quem mora fora não pode visitar o
escritório, de modo que poder conferir equipe, OAB e endereço pesa mais que o
risco de sair da página.

## Onde fica cada coisa

| Arquivo | O quê |
|---|---|
| `src/content/exterior.ts` | **todo o texto da página** |
| `src/app/brasileiros-no-exterior/page.tsx` | layout |
| `src/components/forms/LeadFormExterior.tsx` | formulário |
| `src/lib/site.ts` | contatos, endereço, menu |
| `src/content/areas.ts` | campo `chamadaExterior` das áreas que linkam para cá |

### Alterar textos

Tudo em `src/content/exterior.ts`. Não é preciso tocar em JSX.

- `hero` — título, subtítulo, rótulos dos botões
- `apresentacao` — parágrafos de abertura e a frase de fecho em destaque
- `areasHeader` — chapéu, título e subtítulo da seção de áreas
- `areas` — as quatro categorias. O campo `href` é **opcional**: só preencher
  quando existir página no site tratando do assunto. Link para página
  inexistente é pior que link nenhum.
- `chamadaAreas` — bloco de chamada logo abaixo dos cards
- `limites` — o que costuma ser possível a distância, e a ressalva ao final
- `etapas` — as quatro etapas do atendimento
- `sobre` — parágrafos da seção "Sobre o escritório"
- `faqs` — perguntas e respostas (geram o `FAQPage` no JSON-LD)
- `contato` — título e textos da seção final

### Trocar a foto

A página usa `/public/equipe/congresso-tratadas/equipe-duas-congresso.jpg`.
Substituir o arquivo mantendo o nome é suficiente — o cache da Vercel não
segura a versão antiga, já foi testado. Trocando a cena, **atualizar também o
`alt`** em `page.tsx`: alt que descreve outra imagem é pior que alt nenhum
para quem usa leitor de tela.

### Alterar contatos

Tudo em `src/lib/site.ts`: `whatsappNumber`, `email`, `addressFull`, `hours`.
A mudança vale para o site inteiro, não só para esta página.

A mensagem que chega no WhatsApp vem de `src/lib/whatsapp.ts`, chave
`brasileiros-no-exterior` — é o que permite saber de qual página a pessoa veio.

### Adicionar o bloco "Mora fora do Brasil?" em outra área

Em `src/content/areas.ts`, acrescentar o campo `chamadaExterior` na área
desejada. O template renderiza sozinho. Hoje está em inventário, planejamento
sucessório e família.

## Contato: WhatsApp primeiro, formulário recolhido

Decisão do escritório na revisão de 07/12/2026: o WhatsApp é o caminho
principal, por ser mais rápido e mais confortável para quem procura.

O formulário **não foi removido** — ficou atrás do link "Prefiro escrever e ser
respondido depois", no fim da seção de contato. Ele existe por três motivos:
quem está em fuso muito diferente costuma preferir deixar o caso por escrito,
nem todo país usa WhatsApp como canal padrão, e é ele que registra o lead na
planilha e dispara a conversão medida no Ads. Clique no WhatsApp também é
conversão, mas não deixa registro de quem era.

Campos: nome, país, WhatsApp com código do país e um resumo opcional. Nome,
país e WhatsApp são obrigatórios. O e-mail e o seletor de assunto saíram nessa
revisão, para encurtar o formulário.

Envia para `POST /api/lead`, a mesma rota das outras landings, com
`origem: "lp/brasileiros-no-exterior"`. A rota encaminha para a planilha do
Google via `LEADS_WEBHOOK_URL`, definida nas variáveis de ambiente da Vercel e
nunca no código.

Proteções já aplicadas na rota: campo-armadilha, checagem de origem e limite
de 5 envios por IP a cada 10 minutos.

> **Pendência.** A rota envia `pais`. Se o Apps Script da planilha grava em
> colunas fixas, esse campo chega e é descartado em silêncio — junto com
> `cidade` e `area`, que já estavam nessa situação. Conferir o `doPost` do
> script.

## Medição

Eventos disparados, todos pela camada em `src/lib/tracking.ts`:

| Evento | Quando |
|---|---|
| `form_start` | ao abrir o formulário, ou no primeiro foco em campo — uma vez por carregamento |
| `generate_lead` | **só após envio bem-sucedido** |
| `whatsapp_click` | clique em qualquer botão de WhatsApp |
| `email_click` | clique no e-mail |

Cada um envia também a conversão correspondente ao Google Ads, uma vez por
carregamento de página. **Não importar essas conversões do GA4 na conta** —
as ações são nativas via gtag, e importar conta cada lead duas vezes.

Com o formulário recolhido, espere **mais `whatsapp_click` e menos
`generate_lead`** do que no desenho anterior. A queda no volume de formulário
é esperada, não é bug.

> **Pendência.** Os rótulos de conversão na conta se chamam "— Sucessões".
> Uma campanha para Estados Unidos e Portugal vai cair nesses mesmos
> contadores. Criar ações novas ou renomear tirando o sufixo.

## Publicação

Push na `main` dispara o deploy na Vercel. Leva cerca de um minuto.

## O que ainda precisa ser validado

- **Conteúdo que saiu na revisão de 07/12/2026.** Três blocos foram retirados a
  pedido da Dra. Flávia: o destaque sobre o prazo de trinta dias da procuração
  (Resolução CNJ 35/2007, art. 36), a lista de documentos e a coluna "costuma
  exigir providência presencial ou consular". Saiu também a pergunta "O
  escritório orienta sobre a legislação do país onde eu moro?", que era o único
  ponto da página a delimitar que a atuação é só no ordenamento brasileiro.
  Vale confirmar com ela se a retirada dessa última foi intencional.
- **Imóveis e patrimônio** e **Procurações e representação** aparecem como
  áreas, confirmadas pelo escritório, mas não têm página própria no site.
  Quando tiverem, preencher o `href` correspondente.
- **Portugal é União Europeia.** O consentimento já começa negado e o
  formulário informa que os dados são processados no Brasil, mas a política de
  privacidade é escrita apenas para a LGPD.
- **Campanha no Google Ads** não foi criada. As palavras-chave do briefing são
  hipóteses e precisam passar pelo Planejador.
