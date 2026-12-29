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
