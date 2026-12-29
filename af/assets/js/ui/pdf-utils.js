import { gerarPdfFatura, nomeFicheiroPdf } from '../pdf/fatura-pdf.js';
import { descarregarFicheiro, abrirPdfEmNovaJanela } from './dom.js';

export function pdfDaFatura(repo, fatura) {
  return gerarPdfFatura({
    documento: fatura,
    empresa: repo.empresa,
    software: repo.configuracao.software,
  });
}

export function descarregarPdfFatura(repo, fatura) {
  const bytes = pdfDaFatura(repo, fatura);
  descarregarFicheiro(new Blob([bytes], { type: 'application/pdf' }), nomeFicheiroPdf(fatura));
}

export function abrirPdfFatura(repo, fatura) {
  return abrirPdfEmNovaJanela(pdfDaFatura(repo, fatura));
}

/**
 * Partilha o PDF pelo sistema (telemóvel) ou, quando não é possível, copia um
 * resumo com o número e o valor. Nunca envia nada para servidores.
 */
export async function partilharFatura(repo, fatura, { texto = '' } = {}) {
  const bytes = pdfDaFatura(repo, fatura);
  const ficheiro = new File([bytes], nomeFicheiroPdf(fatura), { type: 'application/pdf' });
  const resumo = texto || `${fatura.numero || 'Rascunho'} — ${repo.empresa.nome}`;

  if (navigator.canShare?.({ files: [ficheiro] })) {
    await navigator.share({ files: [ficheiro], title: fatura.numero || 'Documento', text: resumo });
    return { modo: 'sistema' };
  }
  if (navigator.share) {
    await navigator.share({ title: fatura.numero || 'Documento', text: resumo });
    return { modo: 'sistema-sem-ficheiro' };
  }
  return { modo: 'manual', ficheiro };
}
