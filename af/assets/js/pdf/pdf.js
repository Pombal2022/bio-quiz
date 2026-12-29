/**
 * Escritor de PDF mínimo e sem dependências externas.
 *
 * Suporta o que o A&F precisa: páginas A4, texto com as fontes padrão
 * Helvetica / Helvetica-Bold / Helvetica-Oblique, alinhamento, quebra de
 * linha, cores, rectângulos e linhas. Usa a codificação WinAnsi (cp1252), que
 * cobre integralmente o português.
 *
 * Coordenadas: origem no canto superior esquerdo da página, em pontos (1/72").
 */
import { FONT_METRICS } from './metrics.js';

export const A4 = { largura: 595.28, altura: 841.89 };

const FONTES = {
  regular: { nome: 'Helvetica', recurso: 'F1', metricas: 'regular' },
  bold: { nome: 'Helvetica-Bold', recurso: 'F2', metricas: 'bold' },
  italic: { nome: 'Helvetica-Oblique', recurso: 'F3', metricas: 'regular' },
};

/** Caracteres de cp1252 que não coincidem com o seu code point Unicode. */
const WINANSI_EXTRA = {
  '€': 0x80,
  '‚': 0x82,
  'ƒ': 0x83,
  '„': 0x84,
  '…': 0x85,
  '†': 0x86,
  '‡': 0x87,
  'ˆ': 0x88,
  '‰': 0x89,
  'Š': 0x8a,
  '‹': 0x8b,
  'Œ': 0x8c,
  'Ž': 0x8e,
  '‘': 0x91,
  '’': 0x92,
  '“': 0x93,
  '”': 0x94,
  '•': 0x95,
  '–': 0x96,
  '—': 0x97,
  '˜': 0x98,
  '™': 0x99,
  'š': 0x9a,
  '›': 0x9b,
  'œ': 0x9c,
  'ž': 0x9e,
  'Ÿ': 0x9f,
  '\u00a0': 32,
  '\u2011': 45,
};

export function codificarWinAnsi(texto) {
  const codigos = [];
  for (const caracter of String(texto ?? '')) {
    const cp = caracter.codePointAt(0);
    if (cp === 0x09 || cp === 0x0a || cp === 0x0d) {
      codigos.push(32);
      continue;
    }
    if (cp < 0x20) continue;
    if (cp < 0x7f) {
      codigos.push(cp);
      continue;
    }
    if (cp >= 0xa0 && cp <= 0xff) {
      codigos.push(cp);
      continue;
    }
    codigos.push(WINANSI_EXTRA[caracter] ?? 63); // 63 = "?"
  }
  return codigos;
}

export function medirTexto(texto, tamanho = 10, fonte = 'regular') {
  const chaveMetricas = (FONTES[fonte] || FONTES.regular).metricas;
  const larguras = FONT_METRICS[chaveMetricas].widths;
  let total = 0;
  for (const codigo of codificarWinAnsi(texto)) {
    const indice = codigo - 32;
    total += (larguras[indice] ?? 556) / 1000;
  }
  return total * tamanho;
}

/** Divide texto em linhas que cabem em `largura` pontos. */
export function quebrarTexto(texto, largura, tamanho = 10, fonte = 'regular') {
  const linhas = [];
  const paragrafos = String(texto ?? '').split(/\r?\n/);
  for (const paragrafo of paragrafos) {
    const palavras = paragrafo.split(/\s+/).filter((p) => p.length > 0);
    if (palavras.length === 0) {
      linhas.push('');
      continue;
    }
    let atual = '';
    for (const palavra of palavras) {
      const tentativa = atual ? `${atual} ${palavra}` : palavra;
      if (medirTexto(tentativa, tamanho, fonte) <= largura || !atual) {
        atual = tentativa;
      } else {
        linhas.push(atual);
        atual = palavra;
      }
    }
    if (atual) linhas.push(atual);
  }
  return linhas;
}

function corParaPdf(cor) {
  if (!cor) return '0 0 0';
  if (Array.isArray(cor)) return cor.map((v) => Number(v).toFixed(3)).join(' ');
  const hex = String(cor).replace('#', '');
  if (hex.length === 6) {
    const r = parseInt(hex.slice(0, 2), 16) / 255;
    const g = parseInt(hex.slice(2, 4), 16) / 255;
    const b = parseInt(hex.slice(4, 6), 16) / 255;
    return `${r.toFixed(3)} ${g.toFixed(3)} ${b.toFixed(3)}`;
  }
  return '0 0 0';
}

function escaparHexadecimal(codigos) {
  return codigos.map((c) => c.toString(16).padStart(2, '0')).join('');
}

export class PDF {
  constructor(meta = {}) {
    this.meta = meta;
    this.paginas = [];
    this.paginaAtual = null;
  }

  novaPagina({ largura = A4.largura, altura = A4.altura } = {}) {
    const pagina = { largura, altura, ops: [] };
    this.paginas.push(pagina);
    this.paginaAtual = pagina;
    return pagina;
  }

  _pagina() {
    if (!this.paginaAtual) this.novaPagina();
    return this.paginaAtual;
  }

  /** Escreve texto. `y` é o topo da caixa de texto; devolve o y final do bloco. */
  texto(texto, x, y, opcoes = {}) {
    const {
      tamanho = 10,
      fonte = 'regular',
      cor = '#111827',
      alinhamento = 'left',
      largura = null,
      alturaLinha = null,
      rotacao = 0,
    } = opcoes;
    const pagina = this._pagina();
    const definicaoFonte = FONTES[fonte] || FONTES.regular;
    const passo = alturaLinha || tamanho * 1.35;

    let linhas;
    if (largura) {
      linhas = quebrarTexto(texto, largura, tamanho, fonte);
    } else {
      linhas = String(texto ?? '').split(/\r?\n/);
    }

    let yAtual = y;
    for (const linha of linhas) {
      const larguraLinha = medirTexto(linha, tamanho, fonte);
      let xLinha = x;
      if (alinhamento === 'right') xLinha = x - larguraLinha;
      else if (alinhamento === 'center') xLinha = x - larguraLinha / 2;

      const base = pagina.altura - (yAtual + tamanho * 0.8);
      const hex = escaparHexadecimal(codificarWinAnsi(linha));
      let matriz = `1 0 0 1 ${xLinha.toFixed(2)} ${base.toFixed(2)}`;
      if (rotacao) {
        const radianos = (rotacao * Math.PI) / 180;
        const cos = Math.cos(radianos).toFixed(4);
        const sin = Math.sin(radianos).toFixed(4);
        // Rotação em torno do ponto (x, y) com o texto centrado nesse ponto.
        const deslocamento = larguraLinha / 2;
        matriz = `${cos} ${sin} ${-sin} ${cos} ${(x - deslocamento * Math.cos(radianos)).toFixed(2)} ${(pagina.altura - y - deslocamento * Math.sin(radianos)).toFixed(2)}`;
      }
      pagina.ops.push(
        `${corParaPdf(cor)} rg BT /${definicaoFonte.recurso} ${tamanho} Tf ${matriz} Tm <${hex}> Tj ET`,
      );

      yAtual += passo;
    }
    return yAtual;
  }

  rect(x, y, largura, altura, opcoes = {}) {
    const { cor = null, borda = null, larguraBorda = 0.75, raio = 0 } = opcoes;
    const pagina = this._pagina();
    const ops = [];
    if (cor) ops.push(`${corParaPdf(cor)} rg`);
    if (borda) {
      ops.push(`${corParaPdf(borda)} RG`);
      ops.push(`${larguraBorda} w`);
    }
    const desenho = raio > 0
      ? (() => {
          const r = Math.min(raio, largura / 2, altura / 2);
          const k = 0.5523 * r;
          const x2 = x + largura;
          const y1 = pagina.altura - y;
          const y2 = pagina.altura - (y + altura);
          return [
            `${(x + r).toFixed(2)} ${y1.toFixed(2)} m`,
            `${(x2 - r).toFixed(2)} ${y1.toFixed(2)} l`,
            `${(x2 - r + k).toFixed(2)} ${y1.toFixed(2)} ${(x2).toFixed(2)} ${(y1 - r + k).toFixed(2)} ${(x2).toFixed(2)} ${(y1 - r).toFixed(2)} c`,
            `${(x2).toFixed(2)} ${(y2 + r).toFixed(2)} l`,
            `${(x2).toFixed(2)} ${(y2 + r - k).toFixed(2)} ${(x2 - r + k).toFixed(2)} ${y2.toFixed(2)} ${(x2 - r).toFixed(2)} ${y2.toFixed(2)} c`,
            `${(x + r).toFixed(2)} ${y2.toFixed(2)} l`,
            `${(x + r - k).toFixed(2)} ${y2.toFixed(2)} ${x.toFixed(2)} ${(y2 + r - k).toFixed(2)} ${x.toFixed(2)} ${(y2 + r).toFixed(2)} c`,
            `${x.toFixed(2)} ${(y1 - r).toFixed(2)} l`,
            `${x.toFixed(2)} ${(y1 - r + k).toFixed(2)} ${(x + r - k).toFixed(2)} ${y1.toFixed(2)} ${(x + r).toFixed(2)} ${y1.toFixed(2)} c`,
            'h',
          ].join(' ');
        })()
      : `${x.toFixed(2)} ${(pagina.altura - y - altura).toFixed(2)} ${largura.toFixed(2)} ${altura.toFixed(2)} re`;
    ops.push(desenho);
    ops.push(cor && borda ? 'B' : cor ? 'f' : 'S');
    pagina.ops.push(ops.join(' '));
  }

  linha(x1, y1, x2, y2, opcoes = {}) {
    const { cor = '#e5e7eb', largura = 0.75, tracejado = null } = opcoes;
    const pagina = this._pagina();
    const ops = [`${corParaPdf(cor)} RG`, `${largura} w`];
    if (tracejado) ops.push(`[${tracejado.join(' ')}] 0 d`);
    ops.push(`${x1.toFixed(2)} ${(pagina.altura - y1).toFixed(2)} m ${x2.toFixed(2)} ${(pagina.altura - y2).toFixed(2)} l S`);
    if (tracejado) ops.push('[] 0 d');
    pagina.ops.push(ops.join(' '));
  }

  /** Devolve um Uint8Array com o ficheiro PDF completo. */
  construir() {
    if (this.paginas.length === 0) this.novaPagina();

    const objetos = [];
    const adicionar = (conteudo) => {
      objetos.push(conteudo);
      return objetos.length; // número do objecto
    };

    const idCatalogo = adicionar(null); // reserva 1
    const idPaginas = adicionar(null); // reserva 2
    const idsFontes = {};
    for (const [chave, definicao] of Object.entries(FONTES)) {
      idsFontes[chave] = adicionar(
        `<< /Type /Font /Subtype /Type1 /BaseFont /${definicao.nome} /Encoding /WinAnsiEncoding >>`,
      );
    }

    const idsPaginasIndividuais = [];
    for (const pagina of this.paginas) {
      const fluxo = pagina.ops.join('\n');
      const idConteudo = adicionar(`<< /Length ${fluxo.length} >>\nstream\n${fluxo}\nendstream`);
      const recursosFontes = Object.values(idsFontes)
        .map((id, indice) => `/F${indice + 1} ${id} 0 R`)
        .join(' ');
      const idPagina = adicionar(
        `<< /Type /Page /Parent ${idPaginas} 0 R /MediaBox [0 0 ${pagina.largura.toFixed(2)} ${pagina.altura.toFixed(2)}] `
          + `/Resources << /Font << ${recursosFontes} >> >> /Contents ${idConteudo} 0 R >>`,
      );
      idsPaginasIndividuais.push(idPagina);
    }

    const info = this.meta || {};
    // Strings de texto no PDF: UTF-16BE com BOM, em hexadecimal.
    const textoPdf = (valor) => {
      if (!valor) return null;
      const bytes = [0xfe, 0xff];
      for (const caracter of String(valor)) {
        const cp = caracter.codePointAt(0);
        if (cp > 0xffff) {
          const ajustado = cp - 0x10000;
          bytes.push(0xd8 + (ajustado >> 18), (ajustado >> 10) & 0xff, 0xdc + ((ajustado >> 8) & 0x03), ajustado & 0xff);
        } else {
          bytes.push(cp >> 8, cp & 0xff);
        }
      }
      return `<${bytes.map((b) => b.toString(16).padStart(2, '0')).join('')}>`;
    };
    const dataCriacao = (info.data || new Date()).toISOString().replace(/[-:T]/g, '').slice(0, 14) + 'Z';
    const entradasInfo = [
      info.titulo ? `/Title ${textoPdf(info.titulo)}` : '',
      info.autor ? `/Author ${textoPdf(info.autor)}` : '',
      info.assunto ? `/Subject ${textoPdf(info.assunto)}` : '',
      info.palavrasChave ? `/Keywords ${textoPdf(info.palavrasChave)}` : '',
      `/Creator ${textoPdf(info.criador || 'A&F')}`,
      `/Producer ${textoPdf(info.produtor || 'A&F — gerador de PDF interno')}`,
      `/CreationDate (D:${dataCriacao})`,
    ].filter(Boolean);
    const idInfo = adicionar(`<< ${entradasInfo.join(' ')} >>`);

    objetos[0] = `<< /Type /Catalog /Pages ${idPaginas} 0 R >>`;
    objetos[1] = `<< /Type /Pages /Kids [${idsPaginasIndividuais.map((id) => `${id} 0 R`).join(' ')}] /Count ${idsPaginasIndividuais.length} >>`;

    // Serialização com xref.
    let saida = '%PDF-1.4\n%\u00e2\u00e3\u00cf\u00d3\n';
    const deslocamentos = [];
    for (let i = 0; i < objetos.length; i += 1) {
      deslocamentos.push(saida.length);
      saida += `${i + 1} 0 obj\n${objetos[i]}\nendobj\n`;
    }
    const inicioXref = saida.length;
    saida += `xref\n0 ${objetos.length + 1}\n0000000000 65535 f \n`;
    for (const deslocamento of deslocamentos) {
      saida += `${String(deslocamento).padStart(10, '0')} 00000 n \n`;
    }
    saida += `trailer\n<< /Size ${objetos.length + 1} /Root ${idCatalogo} 0 R /Info ${idInfo} 0 R >>\nstartxref\n${inicioXref}\n%%EOF\n`;

    const bytes = new Uint8Array(saida.length);
    for (let i = 0; i < saida.length; i += 1) bytes[i] = saida.charCodeAt(i) & 0xff;
    return bytes;
  }
}

export function bytesParaBlob(bytes) {
  return new Blob([bytes], { type: 'application/pdf' });
}
