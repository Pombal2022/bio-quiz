/**
 * Validação de dados de cadastro e de documentos.
 *
 * As validações produzem listas de problemas com nível:
 *   - 'erro'  bloqueia a gravação/emissão;
 *   - 'aviso' não bloqueia mas é mostrado ao utilizador.
 */

export const REGIMES_IVA = [
  { id: 'geral', rotulo: 'Regime Geral do IVA', descricao: 'Liquida IVA nas facturas e deduz o imposto suportado.' },
  { id: 'simplificado', rotulo: 'Regime Simplificado do IVA', descricao: 'Imposto apurado sobre o valor efectivamente recebido.' },
  { id: 'exclusao', rotulo: 'Regime de Exclusão do IVA', descricao: 'Não liquida IVA; as facturas devem conter a menção ao regime.' },
];

export const TIPOS_DOCUMENTO = [
  {
    id: 'factura',
    rotulo: 'Factura',
    codigoPredefinido: 'FT',
    tituloPdf: 'FACTURA',
    totalPdf: 'TOTAL A PAGAR',
  },
  {
    id: 'orcamento',
    rotulo: 'Orçamento',
    codigoPredefinido: 'OR',
    tituloPdf: 'ORÇAMENTO',
    totalPdf: 'TOTAL DO ORÇAMENTO',
  },
  {
    id: 'nota-credito',
    rotulo: 'Nota de crédito',
    codigoPredefinido: 'NC',
    tituloPdf: 'NOTA DE CRÉDITO',
    totalPdf: 'TOTAL DO CRÉDITO',
  },
  {
    id: 'recibo',
    rotulo: 'Recibo',
    codigoPredefinido: 'RC',
    tituloPdf: 'RECIBO',
    totalPdf: 'TOTAL RECEBIDO',
  },
];

/** Tipos que se ligam a uma factura (correcções e pagamentos). */
export const TIPOS_LIGADOS = ['nota-credito', 'recibo'];

export function ehTipoLigado(tipo) {
  return TIPOS_LIGADOS.includes(tipo);
}

/** Taxas de retenção na fonte mais usadas em Angola (pontos base). */
export const RETENCOES_FONTE = [
  { taxaBp: 0, rotulo: 'Sem retenção' },
  { taxaBp: 650, rotulo: '6,5% — serviços (predial, consultoria, etc.)' },
  { taxaBp: 1000, rotulo: '10% — outros rendimentos' },
  { taxaBp: 1500, rotulo: '15% — rendas e casos especiais' },
];

export const FORMAS_PAGAMENTO = [
  'Transferência bancária',
  'Numerário',
  'Multicaixa',
  'Cheque',
  'Depósito',
  'Compensação',
];

export function metaTipo(tipo) {
  return TIPOS_DOCUMENTO.find((t) => t.id === tipo) || TIPOS_DOCUMENTO[0];
}

export function validarNif(nif, { obrigatorio = true, rotulo = 'NIF' } = {}) {
  const problemas = [];
  const valor = String(nif || '').replace(/[\s.-]/g, '');
  if (!valor) {
    if (obrigatorio) problemas.push({ nivel: 'erro', campo: 'nif', mensagem: `${rotulo} é obrigatório.` });
    return problemas;
  }
  if (!/^\d{9,10}$/.test(valor)) {
    problemas.push({
      nivel: 'aviso',
      campo: 'nif',
      mensagem: `${rotulo} com ${valor.length} dígitos: confirme o número no cartão de contribuinte (o NIF angolano tem habitualmente 10 dígitos).`,
    });
  }
  return problemas;
}

export function validarEmail(email) {
  if (!email) return [];
  const ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(email));
  return ok ? [] : [{ nivel: 'aviso', campo: 'email', mensagem: 'O e-mail parece inválido.' }];
}

export function validarEmpresa(empresa = {}) {
  const problemas = [];
  if (!String(empresa.nome || '').trim()) {
    problemas.push({ nivel: 'erro', campo: 'nome', mensagem: 'O nome da empresa é obrigatório.' });
  }
  problemas.push(...validarNif(empresa.nif, { rotulo: 'NIF da empresa' }));
  if (!String(empresa.endereco || '').trim()) {
    problemas.push({ nivel: 'erro', campo: 'endereco', mensagem: 'Indique o endereço da sede (obrigatório nas facturas).' });
  }
  if (!String(empresa.municipio || '').trim()) {
    problemas.push({ nivel: 'aviso', campo: 'municipio', mensagem: 'Indique o município/província para completar o endereço fiscal.' });
  }
  if (!REGIMES_IVA.some((r) => r.id === empresa.regimeIva)) {
    problemas.push({ nivel: 'erro', campo: 'regimeIva', mensagem: 'Escolha o regime de IVA da empresa.' });
  }
  problemas.push(...validarEmail(empresa.email));
  return problemas;
}

export function validarCliente(cliente = {}) {
  const problemas = [];
  if (!String(cliente.nome || '').trim()) {
    problemas.push({ nivel: 'erro', campo: 'nome', mensagem: 'O nome do cliente é obrigatório.' });
  }
  problemas.push(...validarNif(cliente.nif, { obrigatorio: false, rotulo: 'NIF do cliente' }));
  if (!String(cliente.nif || '').trim()) {
    problemas.push({
      nivel: 'aviso',
      campo: 'nif',
      mensagem: 'Sem NIF, a factura não identifica fiscalmente o adquirente. Confirme se é aceitável para esta operação.',
    });
  }
  problemas.push(...validarEmail(cliente.email));
  return problemas;
}

export function validarProduto(produto = {}) {
  const problemas = [];
  if (!String(produto.descricao || '').trim()) {
    problemas.push({ nivel: 'erro', campo: 'descricao', mensagem: 'A descrição é obrigatória.' });
  }
  if (!Number.isInteger(produto.precoUnitario) || produto.precoUnitario < 0) {
    problemas.push({ nivel: 'erro', campo: 'precoUnitario', mensagem: 'Indique um preço válido (igual ou superior a zero).' });
  }
  return problemas;
}

export function validarDocumento(documento = {}) {
  const problemas = [];
  if (!String(documento.cliente?.nome || '').trim()) {
    problemas.push({ nivel: 'erro', campo: 'cliente', mensagem: 'Escolha ou crie o cliente da factura.' });
  }
  if (!documento.dataEmissao) {
    problemas.push({ nivel: 'erro', campo: 'dataEmissao', mensagem: 'Indique a data de emissão.' });
  }
  if (documento.dataVencimento && documento.dataEmissao && documento.dataVencimento < documento.dataEmissao) {
    problemas.push({ nivel: 'aviso', campo: 'dataVencimento', mensagem: 'O vencimento é anterior à data de emissão.' });
  }
  const linhas = documento.linhas || [];
  if (linhas.length === 0) {
    problemas.push({ nivel: 'erro', campo: 'linhas', mensagem: 'O documento precisa de pelo menos uma linha.' });
  }
  linhas.forEach((linha, indice) => {
    if (!String(linha.descricao || '').trim()) {
      problemas.push({ nivel: 'erro', campo: `linha-${indice}`, mensagem: `Linha ${indice + 1}: descrição em falta.` });
    }
    if (!Number.isInteger(linha.quantidade) || linha.quantidade <= 0) {
      problemas.push({ nivel: 'erro', campo: `linha-${indice}`, mensagem: `Linha ${indice + 1}: quantidade deve ser maior que zero.` });
    }
    if (!Number.isInteger(linha.precoUnitario) || linha.precoUnitario < 0) {
      problemas.push({ nivel: 'erro', campo: `linha-${indice}`, mensagem: `Linha ${indice + 1}: preço unitário inválido.` });
    }
  });
  if (!documento.localPrestacao && documento.tipo === 'factura') {
    problemas.push({ nivel: 'aviso', campo: 'localPrestacao', mensagem: 'A factura deve indicar o local onde os bens/serviços foram colocados à disposição.' });
  }
  if (documento.tipo === 'nota-credito') {
    if (!documento.documentoRelacionado?.numero) {
      problemas.push({ nivel: 'erro', campo: 'documentoRelacionado', mensagem: 'A nota de crédito tem de indicar a factura que corrige.' });
    }
    if (String(documento.motivo || '').trim().length < 8) {
      problemas.push({ nivel: 'erro', campo: 'motivo', mensagem: 'Indique o motivo da nota de crédito (mínimo 8 caracteres).' });
    }
  }
  if (documento.tipo === 'orcamento' && !documento.dataVencimento) {
    problemas.push({ nivel: 'aviso', campo: 'dataVencimento', mensagem: 'Sem validade, o orçamento não dá prazo ao cliente (use a data de validade).' });
  }
  if (documento.tipo === 'recibo') {
    if (!documento.documentoRelacionado?.numero) {
      problemas.push({ nivel: 'erro', campo: 'documentoRelacionado', mensagem: 'O recibo tem de indicar a factura que liquida.' });
    }
    if (!documento.formaPagamento) {
      problemas.push({ nivel: 'erro', campo: 'formaPagamento', mensagem: 'Indique a forma de pagamento recebida.' });
    }
  }
  return problemas;
}

export function primeiroErro(problemas = []) {
  return problemas.find((p) => p.nivel === 'erro') || null;
}
