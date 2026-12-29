/** Identidade e versão do A&F. Único sítio onde a versão é declarada. */
export const APP = {
  nome: 'A&F',
  nomeCompleto: 'A&F — Facturação',
  versao: '1.2.0',
  descricao: 'Facturação para empresários e empreendedores em Angola',
  esquemaDados: 4,
  /** Modo de operação do MVP. Só pode mudar depois de validação real pela AGT. */
  modo: 'preparacao',
  modoRotulo: 'Preparação (não validado pela AGT)',
  validacaoAgt: null,
};

export const URL_AGT = 'https://agt.minfin.gov.ao/';
export const URL_PORTAL_CONTRIBUINTE = 'https://portaldocontribuinte.minfin.gov.ao/';
