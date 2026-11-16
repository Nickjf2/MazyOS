# Landing: Brasileiros no exterior

Página em `/brasileiros-no-exterior`. Atende brasileiros residentes fora que
precisam resolver questões da legislação brasileira.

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
- `apresentacao` — parágrafos de abertura
- `areas` — as quatro categorias. O campo `href` é **opcional**: só preencher
  quando existir página no site tratando do assunto. Link para página
  inexistente é pior que link nenhum.
- `limites` — o que dá e o que não dá a distância
- `etapas` — as três etapas do atendimento
- `faqs` — perguntas e respostas (geram o `FAQPage` no JSON-LD)
- `assuntos` — opções do campo "Assunto" do formulário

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

## Formulário e dados

Campos: nome, país, e-mail, WhatsApp com código do país, assunto e descrição.
Nome, país, e-mail e WhatsApp são obrigatórios.

Envia para `POST /api/lead`, a mesma rota das outras landings, com
`origem: "lp/brasileiros-no-exterior"`. A rota encaminha para a planilha do
Google via `LEADS_WEBHOOK_URL`, definida nas variáveis de ambiente da Vercel e
nunca no código.

Proteções já aplicadas na rota: campo-armadilha, checagem de origem e limite
de 5 envios por IP a cada 10 minutos.

> **Pendência.** A rota passou a enviar `pais` e `email`. Se o Apps Script da
> planilha grava em colunas fixas, esses dois campos chegam e são descartados
> em silêncio — junto com `cidade` e `area`, que já estavam nessa situação.
> Conferir o `doPost` do script.

## Medição

Eventos disparados, todos pela camada em `src/lib/tracking.ts`:

| Evento | Quando |
|---|---|
| `form_start` | primeiro foco em qualquer campo, uma vez por carregamento |
| `generate_lead` | **só após envio bem-sucedido** |
| `whatsapp_click` | clique em qualquer botão de WhatsApp |
| `email_click` | clique no e-mail |

Cada um envia também a conversão correspondente ao Google Ads, uma vez por
carregamento de página. **Não importar essas conversões do GA4 na conta** —
as ações são nativas via gtag, e importar conta cada lead duas vezes.

> **Pendência.** Os rótulos de conversão na conta se chamam "— Sucessões".
> Uma campanha para Estados Unidos e Portugal vai cair nesses mesmos
> contadores. Criar ações novas ou renomear tirando o sufixo.

## Publicação

Push na `main` dispara o deploy na Vercel. Leva cerca de um minuto.

## O que ainda precisa ser validado

- **Revisão da Dra. Flávia** no conteúdo jurídico, em especial o bloco de
  limites e as nove perguntas.
- **Imóveis e patrimônio** e **Procurações e representação** aparecem como
  áreas, confirmadas pelo escritório, mas não têm página própria no site.
  Quando tiverem, preencher o `href` correspondente.
- **Portugal é União Europeia.** O consentimento já começa negado e o
  formulário informa que os dados são processados no Brasil, mas a política de
  privacidade é escrita apenas para a LGPD.
- **Campanha no Google Ads** não foi criada. As palavras-chave do briefing são
  hipóteses e precisam passar pelo Planejador.
