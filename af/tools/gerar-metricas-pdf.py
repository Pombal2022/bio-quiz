#!/usr/bin/env python3
"""Gera as métricas tipográficas usadas pelo escritor de PDF do A&F.

Lê os ficheiros AFM das fontes padrão Helvetica/Helvetica-Bold (Adobe Core 14,
distribuídos com o pacote npm `pdfkit`) e produz um módulo JavaScript pequeno
com as larguras em milésimos de em para a codificação WinAnsi (cp1252), que é a
codificação usada pelo gerador de PDF (cobre todo o português).

Uso:
    npm pack pdfkit@0.15.0 && tar xzf pdfkit-0.15.0.tgz
    pip install fonttools
    python3 tools/gerar-metricas-pdf.py ./package/js/data assets/js/pdf/metrics.js

Este script só é necessário para regenerar métricas; o resultado está versionado
em assets/js/pdf/metrics.js.
"""
import json
import os
import sys

from fontTools.agl import UV2AGL


def parse_afm(path):
    meta = {}
    widths = {}
    with open(path, "r", encoding="latin-1") as fh:
        for line in fh:
            line = line.strip()
            if line.startswith("FontBBox"):
                meta["bbox"] = [int(v) for v in line.split()[1:5]]
            elif line.startswith("Ascender"):
                meta["ascender"] = int(line.split()[1])
            elif line.startswith("Descender"):
                meta["descender"] = int(line.split()[1])
            elif line.startswith("CapHeight"):
                meta["capHeight"] = int(line.split()[1])
            elif line.startswith("C "):
                parts = {}
                for chunk in line.split(";"):
                    bits = chunk.split()
                    if len(bits) == 2:
                        parts[bits[0]] = bits[1]
                    elif len(bits) == 3 and bits[0] == "B":
                        parts["B"] = bits[1:]
                if "WX" in parts and "N" in parts:
                    widths[parts["N"]] = float(parts["WX"])
    return meta, widths


def winansi_widths(widths, fallback):
    table = []
    missing = []
    for code in range(32, 256):
        try:
            char = bytes([code]).decode("cp1252")
        except UnicodeDecodeError:
            table.append(fallback)
            continue
        name = UV2AGL.get(ord(char))
        # Sobrescritos (¹²³) não existem em Helvetica: usar a largura do dígito.
        if name in ("onesuperior", "twosuperior", "threesuperior"):
            name = {"onesuperior": "one", "twosuperior": "two", "threesuperior": "three"}[name]
        if name is None or name not in widths:
            missing.append((code, char, name))
            table.append(fallback)
        else:
            table.append(int(round(widths[name])))
    return table, missing


def main():
    src = sys.argv[1] if len(sys.argv) > 1 else "./package/js/data"
    out = sys.argv[2] if len(sys.argv) > 2 else "assets/js/pdf/metrics.js"

    fonts = {}
    for key, afm in (("regular", "Helvetica.afm"), ("bold", "Helvetica-Bold.afm")):
        meta, widths = parse_afm(os.path.join(src, afm))
        table, missing = winansi_widths(widths, int(round(widths["space"])))
        if missing:
            print(f"aviso: {afm}: {len(missing)} caracteres sem largura: {missing[:8]}")
        fonts[key] = {
            "bbox": meta["bbox"],
            "ascender": meta["ascender"],
            "descender": meta["descender"],
            "capHeight": meta["capHeight"],
            "widths": table,
        }

    body = json.dumps(fonts, ensure_ascii=False, separators=(",", ":"))
    js = (
        "// GERADO AUTOMATICAMENTE por tools/gerar-metricas-pdf.py — não editar à mão.\n"
        "// Larguras (milésimos de em) das fontes padrão Helvetica / Helvetica-Bold\n"
        "// para os códigos 32..255 da codificação WinAnsi (cp1252).\n"
        f"export const FONT_METRICS = {body};\n"
    )
    os.makedirs(os.path.dirname(out), exist_ok=True)
    with open(out, "w", encoding="utf-8") as fh:
        fh.write(js)
    print(f"escrito {out} ({len(js)} bytes)")


if __name__ == "__main__":
    main()
