/**
 * Composição do PDF de uma factura do A&F.
 *
 * O documento impresso é sempre identificado como emitido por software em
 * modo de preparação (não validado pela AGT) enquanto a empresa não tiver um
 * processo de validação concluído. Ver CONFORMIDADE-AGT.md.
 */
import { A4, PDF, medirTexto, quebrarTexto } from './pdf.js';
import { formatarKz, formatarNumero, formatarPercentagem, formatarQuantidade } from '../core/money.js';
import { calcularLinha } from '../core/taxes.js';
import { metaTipo } from '../core/validation.js';
import { formatarData, formatarDataHora, iniciais } from '../core/format.js';

const LARGURA = A4.largura;
const ALTURA = A4.altura;
const MARGEM = 48;
const CONTEUDO = LARGURA - MARGEM * 2;

const COR = {
  marca: '#0E5C4A',
  marcaEscura: '#0A3F33',
  tinta: '#0F172A',
  suave: '#5B6B7C',
  linha: '#DCE3EA',
  fundo: '#F2F6F8',
  avisoFundo: '#FFF4E0',
  avisoBorda: '#E8C67A',
  avisoTexto: '#7A4E00',
  perigo: '#B3261E',
  perigoFundo: '#FDECEA',
  verde: '#0E5C4A',
  verdeFundo: '#EEF7F3',
};

const COLUNAS = [
  { chave: 'indice', titulo: '#', largura: 24, alinhamento: 'center' },
  { chave: 'descricao', titulo: 'Descrição', largura: 205, alinhamento: 'left' },
  { chave: 'quantidade', titulo: 'Qtd.', largura: 42, alinhamento: 'right' },
  { chave: 'preco', titulo: 'Preço unit.', largura: 68, alinhamento: 'right' },
  { chave: 'desconto', titulo: 'Desc.', largura: 48, alinhamento: 'right' },
  { chave: 'taxa', titulo: 'IVA', largura: 36, alinhamento: 'right' },
  { chave: 'total', titulo: 'Total', largura: 76, alinhamento: 'right' },
];

const ALTURA_MINIMA_LINHA = 16;
const ESPACO_RODAPE = 96;

function posicoesColunas() {
  let x = MARGEM;
  const resultado = [];
  for (const coluna of COLUNAS) {
    resultado.push({ ...coluna, x, xFim: x + coluna.largura });
    x += coluna.largura;
  }
  return resultado;
}

function rotulo(pdf, texto, x, y, extra = {}) {
  pdf.texto(String(texto).toUpperCase(), x, y, {
    tamanho: 7,
    fonte: 'bold',
    cor: COR.suave,
    ...extra,
  });
}

function barraMarca(pdf, pagina) {
  pdf.texto('', 0, 0, { tamanho: 1 }); // garante página activa
  pdf.paginaAtual = pagina;
  pdf.rect(0, 0, LARGURA, 5, { cor: COR.marca });
}

function textoRegime(regimeIva) {
  switch (regimeIva) {
    case 'exclusao':
      return 'IVA — Regime de Exclusão. Não é liquidado imposto na factura (Código do IVA).';
    case 'simplificado':
      return 'Regime Simplificado do IVA: não há liquidação de IVA na factura; imposto apurado sobre o valor recebido.';
    default:
      return '';
  }
}

function desenharCabecalho(pdf, documento, empresa) {
  const pagina = pdf.paginaAtual;
  barraMarca(pdf, pagina);

  // Monograma
  pdf.rect(MARGEM, 34, 34, 34, { cor: COR.marca, raio: 7 });
  pdf.texto(iniciais(empresa.nome || 'A&F'), MARGEM + 17, 43, {
    tamanho: 12,
    fonte: 'bold',
    cor: '#FFFFFF',
    alinhamento: 'center',
  });

  const xEmpresa = MARGEM + 46;
  const larguraEmpresa = 250;
  let y = 35;
  y = pdf.texto(empresa.nome || 'Empresa', xEmpresa, y, {
    tamanho: 12.5,
    fonte: 'bold',
    cor: COR.tinta,
    largura: larguraEmpresa,
    alturaLinha: 14,
  });

  const linhasEmpresa = [
    empresa.nif ? `NIF ${empresa.nif}` : '',
    [empresa.endereco, empresa.municipio].filter(Boolean).join(' · '),
    [empresa.telefone, empresa.email].filter(Boolean).join(' · '),
  ].filter(Boolean);
  for (const linha of linhasEmpresa) {
    y = pdf.texto(linha, xEmpresa, y + 1, {
      tamanho: 8,
      cor: COR.suave,
      largura: larguraEmpresa,
      alturaLinha: 10.5,
    });
  }

  // Bloco do título
  pdf.texto(metaTipo(documento.tipo).tituloPdf, LARGURA - MARGEM, 32, {
    tamanho: 19,
    fonte: 'bold',
    cor: COR.tinta,
    alinhamento: 'right',
  });
  pdf.texto(documento.numero || 'RASCUNHO', LARGURA - MARGEM, 55, {
    tamanho: 10.5,
    fonte: 'bold',
    cor: COR.marca,
    alinhamento: 'right',
  });

  const meta = [
    `Emissão: ${formatarData(documento.dataEmissao)}`,
    documento.dataVencimento
      ? `${documento.tipo === 'orcamento' ? 'Validade' : 'Vencimento'}: ${formatarData(documento.dataVencimento)}`
      : '',
    `Série: ${documento.serieCodigo || '—'}${documento.ano ? `/${documento.ano}` : ''}`,
  ].filter(Boolean);
  let yMeta = 70;
  for (const linha of meta) {
    pdf.texto(linha, LARGURA - MARGEM, yMeta, { tamanho: 7.8, cor: COR.suave, alinhamento: 'right' });
    yMeta += 10;
  }

  return Math.max(y + 10, yMeta + 4, 100);
}

function desenharAvisoPreparacao(pdf, y) {
  const texto = 'DOCUMENTO DE PREPARAÇÃO — o A&F não está validado pela AGT. '
    + 'Este ficheiro não substitui uma factura válida para efeitos fiscais.';
  const linhas = quebrarTexto(texto, CONTEUDO - 24, 7.6, 'bold');
  const altura = linhas.length * 10 + 14;
  pdf.rect(MARGEM, y, CONTEUDO, altura, { cor: COR.avisoFundo, borda: COR.avisoBorda, larguraBorda: 0.7, raio: 4 });
  pdf.texto(linhas.join('\n'), MARGEM + 12, y + 7, {
    tamanho: 7.6,
    fonte: 'bold',
    cor: COR.avisoTexto,
    alturaLinha: 10,
  });
  return y + altura + 14;
}

function desenharPartes(pdf, documento, inicioY) {
  const larguraEsquerda = 290;
  const caixaX = MARGEM + larguraEsquerda + 18;
  const caixaLargura = CONTEUDO - larguraEsquerda - 18;
  const cliente = documento.cliente || {};

  // Bloco cliente
  const notaCredito = documento.tipo === 'nota-credito';
  const recibo = documento.tipo === 'recibo';
  const tituloParte = notaCredito
    ? 'Cliente (a creditar)'
    : recibo
      ? 'Recebido de'
      : documento.tipo === 'orcamento' ? 'Orçamento para' : 'Facturado a';
  rotulo(pdf, tituloParte, MARGEM, inicioY);
  let y = pdf.texto(cliente.nome || '—', MARGEM, inicioY + 12, {
    tamanho: 10.5,
    fonte: 'bold',
    cor: COR.tinta,
    largura: larguraEsquerda - 10,
    alturaLinha: 13,
  });
  const dadosCliente = [
    cliente.nif ? `NIF: ${cliente.nif}` : 'NIF: não indicado',
    cliente.endereco || '',
    [cliente.telefone, cliente.email].filter(Boolean).join(' · '),
  ].filter(Boolean);
  for (const linha of dadosCliente) {
    y = pdf.texto(linha, MARGEM, y, {
      tamanho: 8.2,
      cor: COR.suave,
      largura: larguraEsquerda - 10,
      alturaLinha: 11,
    });
  }

  // Caixa de detalhes (altura calculada, porque os valores podem ocupar várias linhas)
  const orcamento = documento.tipo === 'orcamento';
  const detalhes = notaCredito
    ? [
      ['Factura corrigida', documento.documentoRelacionado?.numero || '—'],
      ['Local de prestação', documento.localPrestacao || '—'],
      ['Série / exercício', `${documento.serieCodigo || '—'} · ${documento.ano || '—'}`],
      ['Estado', documento.estado === 'anulada' ? 'ANULADA' : 'EMITIDA'],
    ]
    : recibo
      ? [
        ['Factura liquidada', documento.documentoRelacionado?.numero || '—'],
        ['Forma de pagamento', documento.formaPagamento || '—'],
        ['Referência', documento.referencia || '—'],
        ['Série / exercício', `${documento.serieCodigo || '—'} · ${documento.ano || '—'}`],
        ['Estado', documento.estado === 'anulada' ? 'ANULADA' : 'EMITIDA'],
      ]
      : orcamento
        ? [
          ['Validade', documento.dataVencimento ? formatarData(documento.dataVencimento) : 'sem prazo'],
          ['Local de prestação', documento.localPrestacao || '—'],
          ['Série / exercício', `${documento.serieCodigo || '—'} · ${documento.ano || '—'}`],
          ['Estado', documento.estado === 'anulada' ? 'ANULADO' : 'EMITIDO'],
        ]
        : [
          ['Forma de pagamento', documento.formaPagamento || 'A combinar'],
          ['Local de prestação', documento.localPrestacao || '—'],
          ['Série / exercício', `${documento.serieCodigo || '—'} · ${documento.ano || '—'}`],
          ['Estado', documento.estado === 'anulada' ? 'ANULADA' : 'EMITIDA'],
        ];
  const larguraRotulo = 74;
  const larguraValor = caixaLargura - 20 - larguraRotulo;
  const blocos = detalhes.map(([chave, valor]) => {
    const linhasValor = quebrarTexto(String(valor), larguraValor, 8, 'bold');
    return { chave, valor: String(valor), linhasValor, altura: Math.max(13, linhasValor.length * 10 + 4) };
  });
  const alturaCaixa = 20 + blocos.reduce((soma, bloco) => soma + bloco.altura, 0) + 6;
  pdf.rect(caixaX, inicioY - 2, caixaLargura, alturaCaixa, {
    cor: COR.fundo,
    borda: COR.linha,
    larguraBorda: 0.7,
    raio: 4,
  });
  rotulo(pdf, 'Detalhes', caixaX + 10, inicioY + 6);
  let yDetalhe = inicioY + 20;
  for (const bloco of blocos) {
    pdf.texto(bloco.chave, caixaX + 10, yDetalhe + 1, { tamanho: 7.4, cor: COR.suave });
    pdf.texto(bloco.linhasValor.join('\n'), caixaX + 10 + larguraRotulo, yDetalhe, {
      tamanho: 8,
      fonte: 'bold',
      cor: documento.estado === 'anulada' && bloco.chave === 'Estado' ? COR.perigo : COR.tinta,
      largura: larguraValor,
      alturaLinha: 10,
    });
    yDetalhe += bloco.altura;
  }

  return Math.max(y, inicioY - 2 + alturaCaixa) + 18;
}

function desenharReferencia(pdf, documento, inicioY) {
  const notaCredito = documento.tipo === 'nota-credito';
  const recibo = documento.tipo === 'recibo';
  if (!notaCredito && !recibo) return inicioY;

  const relacionado = documento.documentoRelacionado || {};
  const dataOrigem = formatarData(relacionado.dataEmissao);
  let referencia;
  if (notaCredito) {
    referencia = relacionado.numero
      ? `Corrige a factura ${relacionado.numero} de ${dataOrigem}`
      : 'Nota de crédito sem factura associada';
  } else {
    referencia = relacionado.numero
      ? `Recebido contra a factura ${relacionado.numero} de ${dataOrigem}`
      : 'Recibo sem factura associada';
  }
  const detalhe = notaCredito
    ? `Motivo: ${documento.motivo || '—'}`
    : `${documento.formaPagamento || '—'}${documento.referencia ? ` · ${documento.referencia}` : ''}`;
  const linhas = quebrarTexto(`${referencia}. ${detalhe}`, CONTEUDO - 24, 8.2, 'bold');
  const altura = linhas.length * 11 + 22;

  pdf.rect(MARGEM, inicioY, CONTEUDO, altura, {
    cor: notaCredito ? COR.perigoFundo : COR.verdeFundo,
    borda: notaCredito ? '#F0C9C5' : '#cfe4dc',
    larguraBorda: 0.7,
    raio: 4,
  });
  rotulo(pdf, notaCredito ? 'Documento de correcção' : 'Comprovativo de pagamento', MARGEM + 12, inicioY + 6, {
    cor: notaCredito ? COR.perigo : COR.verde,
  });
  pdf.texto(linhas.join('\n'), MARGEM + 12, inicioY + 16, {
    tamanho: 8.2,
    fonte: 'bold',
    cor: notaCredito ? '#7d211b' : '#0f4a3c',
    alturaLinha: 11,
  });
  return inicioY + altura + 14;
}

function desenharCabecalhoTabela(pdf, y, continuacao = '') {
  if (continuacao) {
    pdf.texto(
      `${continuacao} — continuação`,
      MARGEM,
      y,
      { tamanho: 8, fonte: 'bold', cor: COR.suave },
    );
    y += 14;
  }
  pdf.rect(MARGEM, y, CONTEUDO, 19, { cor: '#EDF2F5' });
  const colunas = posicoesColunas();
  for (const coluna of colunas) {
    const x = coluna.alinhamento === 'right' ? coluna.xFim - 4 : coluna.alinhamento === 'center' ? coluna.x + coluna.largura / 2 : coluna.x + 4;
    pdf.texto(coluna.titulo, x, y + 5.5, {
      tamanho: 7.4,
      fonte: 'bold',
      cor: COR.tinta,
      alinhamento: coluna.alinhamento,
    });
  }
  return y + 19;
}

function desenharLinhaTabela(pdf, linha, indice, y) {
  const colunas = posicoesColunas();
  const colunaDescricao = colunas.find((c) => c.chave === 'descricao');
  const linhasDescricao = quebrarTexto(linha.descricao || '—', colunaDescricao.largura - 8, 8.4);
  const altura = Math.max(ALTURA_MINIMA_LINHA, linhasDescricao.length * 10.5 + 7);

  const calculo = calcularLinha(linha);
  const valores = {
    indice: String(indice + 1),
    quantidade: formatarQuantidade(linha.quantidade),
    preco: formatarNumero(linha.precoUnitario),
    desconto: linha.descontoBp ? formatarPercentagem(linha.descontoBp) : '—',
    taxa: formatarPercentagem(linha.taxaBp),
    total: formatarNumero(calculo.total),
  };

  for (const coluna of colunas) {
    if (coluna.chave === 'descricao' || coluna.chave === 'indice') continue;
    const x = coluna.xFim - 4;
    pdf.texto(valores[coluna.chave] ?? '', x, y + 5, {
      tamanho: 8.4,
      cor: COR.tinta,
      alinhamento: 'right',
    });
  }
  pdf.texto(valores.indice, colunas[0].x + colunas[0].largura / 2, y + 5, {
    tamanho: 8.4,
    cor: COR.suave,
    alinhamento: 'center',
  });
  pdf.texto(linhasDescricao.join('\n'), colunaDescricao.x + 4, y + 5, {
    tamanho: 8.4,
    cor: COR.tinta,
    alturaLinha: 10.5,
  });

  pdf.linha(MARGEM, y + altura, LARGURA - MARGEM, y + altura, { cor: COR.linha, largura: 0.6 });
  return y + altura;
}

function desenharTotais(pdf, documento, y) {
  const largura = 232;
  const x = LARGURA - MARGEM - largura;
  const totais = documento.totais || {};
  const linhas = [];
  linhas.push(['Subtotal', formatarNumero(totais.bruto ?? totais.base ?? 0)]);
  if (totais.desconto) linhas.push(['Desconto', `- ${formatarNumero(totais.desconto)}`]);
  for (const grupo of totais.porTaxa || []) {
    const base = formatarNumero(grupo.base);
    const titulo = grupo.taxaBp === 0
      ? `Isento / não sujeito (base ${base})`
      : `IVA ${formatarPercentagem(grupo.taxaBp)} (base ${base})`;
    linhas.push([titulo, formatarNumero(grupo.imposto)]);
  }

  if (documento.retencao > 0) {
    linhas.push([`Retenção na fonte (${formatarPercentagem(documento.retencaoBp || 0)})`, `- ${formatarNumero(documento.retencao)}`]);
  }

  let yAtual = y;
  for (const [titulo, valor] of linhas) {
    pdf.texto(titulo, x + 6, yAtual, { tamanho: 8.4, cor: COR.suave, largura: largura - 90 });
    pdf.texto(valor, x + largura - 6, yAtual, { tamanho: 8.6, cor: COR.tinta, alinhamento: 'right' });
    yAtual += 14;
  }

  yAtual += 4;
  pdf.linha(x, yAtual, x + largura, yAtual, { cor: COR.linha, largura: 0.8 });
  yAtual += 8;
  pdf.rect(x, yAtual, largura, 26, { cor: COR.marca, raio: 4 });
  pdf.texto(metaTipo(documento.tipo).totalPdf, x + 10, yAtual + 9, { tamanho: 8.2, fonte: 'bold', cor: '#FFFFFF' });
  pdf.texto(formatarKz(totais.total ?? 0), x + largura - 10, yAtual + 8, {
    tamanho: 10.5,
    fonte: 'bold',
    cor: '#FFFFFF',
    alinhamento: 'right',
  });

  if (documento.retencao > 0) {
    yAtual += 26 + 12;
    pdf.texto('Valor a receber (total menos retenção)', x + 6, yAtual, { tamanho: 8.4, cor: COR.suave });
    pdf.texto(formatarKz(totais.total - documento.retencao), x + largura - 6, yAtual, {
      tamanho: 9.4,
      fonte: 'bold',
      cor: COR.marca,
      alinhamento: 'right',
    });
    return yAtual + 14;
  }
  return yAtual + 26 + 12;
}

function desenharRodape(pdf, documento, empresa, software) {
  const total = pdf.paginas.length;
  pdf.paginas.forEach((pagina, indice) => {
    pdf.paginaAtual = pagina;
    const yBase = ALTURA - 78;
    pdf.linha(MARGEM, yBase, LARGURA - MARGEM, yBase, { cor: COR.linha, largura: 0.6 });

    const larguraTexto = CONTEUDO - 110;
    let y = yBase + 8;
    const regime = textoRegime(empresa.regimeIva);
    if (regime) {
      y = pdf.texto(regime, MARGEM, y, { tamanho: 7, cor: COR.suave, largura: larguraTexto, alturaLinha: 9 });
    }
    y = pdf.texto(
      `Emitido com ${software.nome} ${software.versao} — software em modo de preparação, NÃO validado pela AGT.`,
      MARGEM,
      y,
      { tamanho: 7, fonte: 'bold', cor: COR.avisoTexto, largura: larguraTexto, alturaLinha: 9 },
    );
    y = pdf.texto(
      `Impressão digital de integridade (interna A&F): ${documento.hash || 'documento não emitido'}`,
      MARGEM,
      y,
      { tamanho: 6.6, cor: COR.suave, largura: larguraTexto, alturaLinha: 8.6 },
    );
    if (documento.estado === 'anulada' && documento.cancelamento) {
      y = pdf.texto(
        `ANULADA em ${formatarDataHora(documento.cancelamento.data)} — motivo: ${documento.cancelamento.motivo}`,
        MARGEM,
        y,
        { tamanho: 6.8, fonte: 'bold', cor: COR.perigo, largura: larguraTexto, alturaLinha: 8.6 },
      );
    }
    pdf.texto(`Página ${indice + 1} de ${total}`, LARGURA - MARGEM, yBase + 8, {
      tamanho: 7,
      cor: COR.suave,
      alinhamento: 'right',
    });
    pdf.texto('Processado por computador.', LARGURA - MARGEM, yBase + 20, {
      tamanho: 6.6,
      cor: COR.suave,
      alinhamento: 'right',
    });
  });
}

function desenharMarcaAnulada(pdf) {
  for (const pagina of pdf.paginas) {
    pdf.paginaAtual = pagina;
    pdf.texto('ANULADA', LARGURA / 2, ALTURA * 0.42, {
      tamanho: 64,
      fonte: 'bold',
      cor: '#F7E3E0',
      alinhamento: 'center',
      rotacao: -28,
    });
  }
}

/**
 * Gera o PDF de uma factura.
 * @param {{documento: object, empresa: object, software: {nome:string, versao:string}}} entrada
 * @returns {Uint8Array}
 */
export function gerarPdfFatura({ documento, empresa, software }) {
  const tipo = metaTipo(documento.tipo);
  const pdf = new PDF({
    titulo: `${documento.numero || 'Rascunho'} — ${empresa.nome || 'A&F'}`,
    autor: empresa.nome || 'A&F',
    assunto: `${tipo.rotulo} (software em modo de preparação, não validado pela AGT)`,
    criador: `A&F ${software.versao}`,
    produtor: 'A&F — gerador de PDF interno',
  });

  pdf.novaPagina();
  let y = desenharCabecalho(pdf, documento, empresa);
  y = desenharAvisoPreparacao(pdf, y);
  y = desenharPartes(pdf, documento, y);
  y = desenharReferencia(pdf, documento, y);
  y = desenharCabecalhoTabela(pdf, y);

  const linhas = documento.linhas || [];
  for (let i = 0; i < linhas.length; i += 1) {
    const colunaDescricao = posicoesColunas().find((c) => c.chave === 'descricao');
    const alturaEstimada = Math.max(
      ALTURA_MINIMA_LINHA,
      quebrarTexto(linhas[i].descricao || '—', colunaDescricao.largura - 8, 8.4).length * 10.5 + 7,
    );
    if (y + alturaEstimada > ALTURA - ESPACO_RODAPE - 150) {
      pdf.novaPagina();
      barraMarca(pdf, pdf.paginaAtual);
      y = desenharCabecalhoTabela(pdf, 40, `${metaTipo(documento.tipo).tituloPdf} ${documento.numero || ''}`);
    }
    y = desenharLinhaTabela(pdf, linhas[i], i, y);
  }

  if (y + 190 > ALTURA - ESPACO_RODAPE) {
    pdf.novaPagina();
    barraMarca(pdf, pdf.paginaAtual);
    y = 40;
  } else {
    y += 14;
  }

  const yDepoisTotais = desenharTotais(pdf, documento, y);

  if (documento.observacoes) {
    const larguraNotas = CONTEUDO - 250;
    let yNotas = y;
    rotulo(pdf, 'Observações', MARGEM, yNotas);
    yNotas = pdf.texto(documento.observacoes, MARGEM, yNotas + 12, {
      tamanho: 8,
      cor: COR.suave,
      largura: larguraNotas,
      alturaLinha: 11,
    });
    if (yNotas > yDepoisTotais) {
      // sem acção: o bloco de notas pode terminar abaixo dos totais
    }
  }

  if (documento.estado === 'anulada') {
    desenharMarcaAnulada(pdf);
  }

  desenharRodape(pdf, documento, empresa, software);
  return pdf.construir();
}

/** Nome de ficheiro seguro: "FT-2026-0001-Cliente.pdf" */
export function nomeFicheiroPdf(documento) {
  const numero = String(documento.numero || 'rascunho').replace(/[^\w-]+/g, '-');
  const cliente = String(documento.cliente?.nome || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\w]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40);
  return `${numero}${cliente ? `-${cliente}` : ''}.pdf`;
}

export function larguraTexto(texto, tamanho, fonte = 'regular') {
  return medirTexto(texto, tamanho, fonte);
}
