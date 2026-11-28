// ===== CODIGOS.JS - v20 =====
let codigos=JSON.parse(localStorage.getItem('codigosBio')||'[]');
const PLANOS=[
 {id:"MINSA-ENF-M", nome:"MINSA Enfermagem - Mensal", ciclo:"II Ciclo - MINSA", area:"Enfermagem", dias:30, preco:2000},
 {id:"MINSA-ENF-T", nome:"MINSA Enfermagem - Trimestral", ciclo:"II Ciclo - MINSA", area:"Enfermagem", dias:90, preco:5000},
 {id:"MINSA-ANA-M", nome:"MINSA Análises Clínicas - Mensal", ciclo:"II Ciclo - MINSA", area:"Análises Clínicas", dias:30, preco:2000},
 {id:"MED-GERAL-M", nome:"MED Geral - Mensal", ciclo:"I Ciclo - MED", area:"Ensino Geral - I Ciclo", dias:30, preco:1500},
 {id:"SUP-MED-M", nome:"Superior Medicina - Mensal", ciclo:"Superior - MESCTI", area:"Medicina", dias:30, preco:3000},
];
