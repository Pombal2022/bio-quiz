#!/usr/bin/env python3
"""Gera os ícones PNG da PWA a partir do mesmo desenho do ícone SVG.

Uso: python3 tools/gerar-icones.py
Requer Pillow (pip install pillow). O resultado fica em assets/img/.
"""
import os

from PIL import Image, ImageDraw, ImageFont

VERDE = (14, 92, 74)
VERDE_ESCURO = (10, 63, 51)
OURO = (212, 160, 23)
BRANCO = (255, 255, 255)
FONTE = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
DESTINO = os.path.join(os.path.dirname(__file__), "..", "assets", "img")


def desenhar(tamanho: int, margem_segura: float = 0.0) -> Image.Image:
    escala = 4  # desenhar em alta resolução e reduzir (anti-aliasing)
    lado = tamanho * escala
    imagem = Image.new("RGBA", (lado, lado), (0, 0, 0, 0))
    desenho = ImageDraw.Draw(imagem)
    raio = int(lado * 0.22)
    desenho.rounded_rectangle((0, 0, lado - 1, lado - 1), radius=raio, fill=VERDE)
    interno = int(lado * 0.09)
    desenho.rounded_rectangle(
        (interno, interno, lado - interno, lado - interno),
        radius=int(raio * 0.68),
        outline=VERDE_ESCURO,
        width=max(2, int(lado * 0.012)),
    )

    area = 1.0 - margem_segura * 2
    tamanho_fonte = int(lado * 0.40 * area)
    fonte = ImageFont.truetype(FONTE, tamanho_fonte)

    def largura(texto: str) -> float:
        return desenho.textbbox((0, 0), texto, font=fonte)[2]

    partes = [("A", BRANCO), ("&", OURO), ("F", BRANCO)]
    total = sum(largura(texto) for texto, _ in partes)
    x = (lado - total) / 2
    caixa_alturas = [desenho.textbbox((0, 0), texto, font=fonte) for texto, _ in partes]
    topo = min(c[1] for c in caixa_alturas)
    base = max(c[3] for c in caixa_alturas)
    y = (lado - (base - topo)) / 2 - topo

    for texto, cor in partes:
        desenho.text((x, y), texto, font=fonte, fill=cor)
        x += largura(texto)

    return imagem.resize((tamanho, tamanho), Image.LANCZOS)


def main() -> None:
    os.makedirs(DESTINO, exist_ok=True)
    alvos = [
        ("icone-192.png", 192, 0.0),
        ("icone-512.png", 512, 0.0),
        ("icone-maskable-512.png", 512, 0.12),
        ("icone-32.png", 32, 0.0),
    ]
    for nome, tamanho, margem in alvos:
        imagem = desenhar(tamanho, margem)
        caminho = os.path.join(DESTINO, nome)
        imagem.save(caminho, optimize=True)
        print(f"{caminho} ({os.path.getsize(caminho)} bytes)")


if __name__ == "__main__":
    main()
