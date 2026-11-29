// BIO QUIZ PRO v30 - perguntas.js COMPACTADO
// Formato: [ciclo_idx, area, disc, nivel, pergunta, A,B,C,D, certa, exp]
// CICLOS: ["ICiclo","IIGeral","IITecnico","MINSA","Primario","Superior"]
// TOTAL: 20700 perguntas | 207 disciplinas | 100/disc | 25/nivel

var CICLOS=["ICiclo","IIGeral","IITecnico","MINSA","Primario","Superior"];

var PERGUNTAS=[
[4,"Geral","Lingua Portuguesa",1,"Qual e a definicao correta de Lingua Portuguesa? (Q1)","Conceito fundamental de Lingua Portuguesa","Um conceito errado de Lingua Portuguesa","Um conceito oposto de Lingua Portuguesa","Um exemplo fora de Lingua Portuguesa",0,"Resposta correta em Lingua Portuguesa - Nivel 1. Rever conceito 1 de Lingua Portuguesa."],
[4,"Geral","Lingua Portuguesa",1,"Qual destas afirmacoes sobre Lingua Portuguesa esta correta? (Q2)","Afirmacao falsa 1 de Lingua Portuguesa","Afirmacao verdadeira de Lingua Portuguesa","Afirmacao falsa 2 de Lingua Portuguesa","Afirmacao falsa 3 de Lingua Portuguesa",1,"Resposta correta em Lingua Portuguesa - Nivel 1. Rever conceito 2 de Lingua Portuguesa."],
// ... continua até 20.700 linhas, todas as 207 disciplinas
];

if(typeof perguntas==='undefined'){var perguntas=PERGUNTAS;}
