# QR codes do escritório

Para folder, cartão, placa e qualquer peça impressa. **Todos sem fundo** —
transparência de verdade no canal alpha, nos dois formatos.

## Qual arquivo usar

| | |
|---|---|
| **Formato** | **`.svg`** sempre que der. É vetor: amplia sem serrilhar, do cartão ao banner. O `.png` (2460 px) é só para programa que não aceita vetor. |
| **Cor** | `navy` (#192A52, o da identidade) sobre fundo claro. `preto` só se a gráfica for barata ou o papel for acinzentado — contraste máximo. `branco` para colar sobre a faixa navy. |
| **Destino** | `links` leva para a página de links (site, WhatsApp das duas, Instagram, avaliação, como chegar). `site` leva para a home. |

Para um folder, `qr-links-navy.svg` costuma render mais: um código só entrega
todos os canais, e quem lê escolhe o que quer.

## Regras de impressão

- **Não encoste nada no código.** A moldura vazia em volta já vem nos arquivos
  (4 módulos). É ela que faz o leitor achar o código — se o designer cortar
  rente ou encostar texto, para de ler.
- **Mínimo 2 cm × 2 cm** no impresso. Abaixo disso a câmera de celular comum
  começa a errar.
- **Não distorça nem incline.** Só escala proporcional.
- **Não recolora e não arredonde os módulos.** Foram testados assim.
- O código tem correção de erro **nível Q (25%)**: aguenta dobra do papel,
  sujeira e um pouco de desgaste sem parar de funcionar.

> O `branco` é um código invertido (claro sobre escuro). Celular moderno lê sem
> problema, leitor antigo pode recusar. Se a peça permitir, prefira o navy
> sobre fundo claro.

## Antes de mandar para a gráfica

Imprima **uma prova em papel** e leia com um iPhone e um Android. Arquivo
errado só aparece depois de mil folders prontos.

## Destinos

| Arquivo | Abre |
|---|---|
| `qr-links-*` | https://www.advogadojuizdefora.com.br/links |
| `qr-site-*` | https://www.advogadojuizdefora.com.br |

Sem encurtador e sem redirecionamento: o QR aponta direto para o endereço
final. Encurtador é serviço de terceiro que pode sair do ar e levar o material
impresso junto.

**Mudou o endereço de alguma página? O QR impresso não muda.** Se um dia a
`/links` sair do ar, a rota precisa continuar existindo ou responder com
redirecionamento — folder impresso não se atualiza.

## Como foram gerados

`identidade/qr-codes/gerar.py` (segno + Pillow). Rodar de novo só é preciso se
mudar endereço ou cor. Cada arquivo foi decodificado de volta para conferir:
tamanho cheio, reduzido a 150 px e desfocado, e os SVG renderizados em
navegador antes de decodificar.
