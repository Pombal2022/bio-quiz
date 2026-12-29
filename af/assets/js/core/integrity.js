/**
 * Integridade dos documentos.
 *
 * Cada documento emitido recebe uma impressão digital SHA-256 calculada sobre
 * os seus dados essenciais e sobre a impressão do documento anterior (cadeia).
 * Se um registo for alterado ou removido, a verificação da cadeia acusa.
 *
 * Importante: esta impressão é um controlo interno de integridade do A&F.
 * Não é — e não substitui — o código/hash definido pela AGT para software
 * validado. Ver CONFORMIDADE-AGT.md.
 */

const encoder = new TextEncoder();

/**
 * Versão do conjunto de campos cobertos pela impressão digital.
 * 1 — documentos emitidos até à v0.3 (sem código de série nem vínculo a factura).
 * 2 — acrescenta o código de série e, nas notas de crédito, o documento
 *     relacionado e o motivo. Documentos com versão 1 continuam a verificar
 *     correctamente porque a versão fica gravada em cada documento.
 * 3 — acrescenta a retenção na fonte (taxa e valor retido).
 */
export const HASH_VERSAO = 3;

/** JSON canónico: chaves ordenadas, sem espaços, para hashes reprodutíveis. */
export function jsonCanonico(valor) {
  if (valor === null || typeof valor !== 'object') {
    if (typeof valor === 'number' && !Number.isFinite(valor)) return 'null';
    return JSON.stringify(valor ?? null);
  }
  if (Array.isArray(valor)) {
    return `[${valor.map((item) => jsonCanonico(item)).join(',')}]`;
  }
  const chaves = Object.keys(valor).sort();
  const partes = [];
  for (const chave of chaves) {
    const item = valor[chave];
    if (item === undefined) continue;
    partes.push(`${JSON.stringify(chave)}:${jsonCanonico(item)}`);
  }
  return `{${partes.join(',')}}`;
}

function cryptoSubtle() {
  const subtil = globalThis.crypto?.subtle;
  if (!subtil) {
    throw new Error('Web Crypto indisponível: a integridade dos documentos requer um contexto seguro (HTTPS ou localhost).');
  }
  return subtil;
}

export async function sha256Hex(texto) {
  const dados = encoder.encode(texto);
  const digest = await cryptoSubtle().digest('SHA-256', dados);
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

/**
 * Dados que entram na impressão digital de um documento. Exclui tudo o que
 * pode mudar legitimamente depois da emissão (estado de anulação, por exemplo)
 * para que a anulação não invalide a integridade do documento original.
 */
export function dadosParaHash(documento, versao = HASH_VERSAO) {
  const base = {
    tipo: documento.tipo,
    numero: documento.numero,
    serie: documento.serie,
    ano: documento.ano,
    sequencia: documento.sequencia,
    dataEmissao: documento.dataEmissao,
    dataVencimento: documento.dataVencimento || null,
    emitente: {
      nome: documento.emitente?.nome || '',
      nif: documento.emitente?.nif || '',
      endereco: documento.emitente?.endereco || '',
    },
    cliente: {
      nome: documento.cliente?.nome || '',
      nif: documento.cliente?.nif || '',
      endereco: documento.cliente?.endereco || '',
    },
    linhas: (documento.linhas || []).map((linha) => ({
      descricao: linha.descricao || '',
      quantidade: linha.quantidade,
      precoUnitario: linha.precoUnitario,
      descontoBp: linha.descontoBp,
      taxaBp: linha.taxaBp,
    })),
    totais: {
      base: documento.totais?.base,
      imposto: documento.totais?.imposto,
      total: documento.totais?.total,
    },
    moeda: documento.moeda,
    hashAnterior: documento.hashAnterior || null,
  };
  if (Number(versao) >= 2) {
    base.serieCodigo = documento.serieCodigo || '';
  }
  if (Number(versao) >= 3) {
    base.retencaoBp = documento.retencaoBp || 0;
    base.retencao = documento.retencao || 0;
  }
  // Documentos ligados à factura (notas de crédito e recibos).
  if (documento.tipo === 'nota-credito' || documento.tipo === 'recibo') {
    base.documentoRelacionado = {
      numero: documento.documentoRelacionado?.numero || '',
      dataEmissao: documento.documentoRelacionado?.dataEmissao || '',
    };
  }
  if (documento.tipo === 'nota-credito') base.motivo = documento.motivo || '';
  if (documento.tipo === 'recibo') {
    base.formaPagamento = documento.formaPagamento || '';
    base.referencia = documento.referencia || '';
  }
  return base;
}

export async function calcularHashDocumento(documento) {
  return sha256Hex(jsonCanonico(dadosParaHash(documento, Number(documento.hashVersao) || 1)));
}

/**
 * Verifica a cadeia de documentos emitidos (ordenados por data de emissão).
 * Devolve { ok, falhas: [{ id, numero, motivo }] }.
 */
export async function verificarCadeia(documentos) {
  const falhas = [];
  let anterior = null;
  for (const doc of documentos) {
    if (doc.hashAnterior !== anterior) {
      falhas.push({ id: doc.id, numero: doc.numero, motivo: 'Encadeamento quebrado (hash anterior não coincide).' });
    }
    const esperado = await calcularHashDocumento(doc);
    if (esperado !== doc.hash) {
      falhas.push({ id: doc.id, numero: doc.numero, motivo: 'Conteúdo alterado desde a emissão (hash não coincide).' });
    }
    anterior = doc.hash;
  }
  return { ok: falhas.length === 0, falhas };
}
