"""Gera os QR codes do escritorio para material impresso.

    pip install segno pillow
    python3 identidade/qr-codes/gerar.py

Rodar de novo so e preciso se mudar endereco ou cor. Os arquivos sao
reescritos no mesmo lugar.
"""
import os
import numpy as np
import segno
from PIL import Image

DEST = os.path.dirname(os.path.abspath(__file__))
NAVY = "#192A52"   # navy da identidade (site/tailwind.config.ts)
ESCALA = 60        # 33 modulos + 8 de zona de silencio -> 2460 px
BORDA = 4          # zona de silencio padrao. Sem ela o leitor nao acha o codigo.
CORRECAO = "q"     # 25% de redundancia: aguenta dobra, sujeira e desgaste

ALVOS = [("links", "https://www.advogadojuizdefora.com.br/links"),
         ("site",  "https://www.advogadojuizdefora.com.br")]
CORES = [("navy", NAVY), ("preto", "#000000"), ("branco", "#FFFFFF")]


def rgb(h):
    h = h.lstrip("#")
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))


for nome, url in ALVOS:
    qr = segno.make(url, error=CORRECAO)
    matriz = np.array([list(r) for r in qr.matrix_iter(scale=1, border=BORDA)], dtype=bool)
    print(f"{nome}: versao {qr.version}, {qr.symbol_size(scale=1, border=0)[0]} modulos -> {url}")

    for sufixo, cor in CORES:
        base = os.path.join(DEST, f"qr-{nome}-{sufixo}")
        qr.save(base + ".svg", scale=10, border=BORDA, dark=cor, light=None)

        # PNG montado na mao de proposito. O writer do segno grava paleta com
        # transparencia por indice; com dark preto ele entrega fundo branco
        # solido, e o pedido era sem fundo. Aqui o modulo claro fica com
        # alpha 0 de verdade, em RGBA, que todo programa de diagramacao le.
        px = np.kron(matriz, np.ones((ESCALA, ESCALA), dtype=bool))
        out = np.zeros(px.shape + (4,), dtype=np.uint8)
        out[px, :3] = rgb(cor)
        out[px, 3] = 255
        Image.fromarray(out).save(base + ".png")

print("ok:", DEST)
