// codigos.js - v23 - PLANOS por cada um dos 6 grupos oficiais
let codigos=JSON.parse(localStorage.getItem('codigosBio')||'[]');
const PLANOS=[
 // 1. Ensino Primário - MED
 {id:"PRIM-M", nome:"Primário - Mensal", ciclo:"Ensino Primário - MED", area:"Ensino Primário - 1ª a 6ª", dias:30, preco:1000},
 {id:"PRIM-T", nome:"Primário - Trimestral", ciclo:"Ensino Primário - MED", area:"Ensino Primário - 1ª a 6ª", dias:90, preco:2500},
 // 2. I Ciclo - MED
 {id:"ICICLO-M", nome:"I Ciclo - Mensal", ciclo:"I Ciclo - MED", area:"Ensino Geral - I Ciclo", dias:30, preco:1500},
 {id:"ICICLO-T", nome:"I Ciclo - Trimestral", ciclo:"I Ciclo - MED", area:"Ensino Geral - I Ciclo", dias:90, preco:4000},
 // 3. II Ciclo - Ensino Geral
 {id:"IICICLO-CFB-M", nome:"II Ciclo Geral CFB - Mensal", ciclo:"II Ciclo - Ensino Geral", area:"Ciências Físicas e Biológicas", dias:30, preco:2000},
 {id:"IICICLO-CEJ-M", nome:"II Ciclo Geral CEJ - Mensal", ciclo:"II Ciclo - Ensino Geral", area:"Ciências Económicas e Jurídicas", dias:30, preco:2000},
 {id:"IICICLO-CH-M", nome:"II Ciclo Geral CH - Mensal", ciclo:"II Ciclo - Ensino Geral", area:"Ciências Humanas", dias:30, preco:2000},
 {id:"IICICLO-AV-M", nome:"II Ciclo Geral Artes Visuais - Mensal", ciclo:"II Ciclo - Ensino Geral", area:"Artes Visuais", dias:30, preco:2000},
 // 4. II Ciclo - Técnico Profissional
 {id:"TEC-IMAG-M", nome:"Técnico IMAG - Mensal", ciclo:"II Ciclo - Técnico Profissional", area:"IMAG - Administração e Gestão", dias:30, preco:2000},
 {id:"TEC-INF-M", nome:"Técnico Informática - Mensal", ciclo:"II Ciclo - Técnico Profissional", area:"Informática", dias:30, preco:2000},
 {id:"TEC-MAG-M", nome:"Magistério - Mensal", ciclo:"II Ciclo - Técnico Profissional", area:"Magistério - Formação de Professores", dias:30, preco:2000},
 {id:"TEC-IND-M", nome:"Técnico Industrial - Mensal", ciclo:"II Ciclo - Técnico Profissional", area:"Industrial - Electricidade / Mecânica", dias:30, preco:2000},
 // 5. Ensino Superior - MESCTI
 {id:"SUP-SAUDE-M", nome:"Superior Saúde - Mensal", ciclo:"Ensino Superior - MESCTI", area:"Ciências da Saúde", dias:30, preco:3000},
 {id:"SUP-DIR-M", nome:"Superior Direito - Mensal", ciclo:"Ensino Superior - MESCTI", area:"Ciências Sociais e Humanas", dias:30, preco:3000},
 {id:"SUP-ENG-M", nome:"Superior Engenharias - Mensal", ciclo:"Ensino Superior - MESCTI", area:"Engenharias", dias:30, preco:3000},
 {id:"SUP-GEST-M", nome:"Superior Gestão / Economia - Mensal", ciclo:"Ensino Superior - MESCTI", area:"Ciências Económicas e Empresariais", dias:30, preco:3000},
 // 6. Preparatório MINSA - OS MAIS VENDIDOS
 {id:"MINSA-ENF-M", nome:"MINSA Enfermagem - Mensal", ciclo:"Preparatório MINSA", area:"Carreira Enfermagem", dias:30, preco:2500},
 {id:"MINSA-ENF-T", nome:"MINSA Enfermagem - Trimestral", ciclo:"Preparatório MINSA", area:"Carreira Enfermagem", dias:90, preco:6000},
 {id:"MINSA-MED-M", nome:"MINSA Carreira Médica - Mensal", ciclo:"Preparatório MINSA", area:"Carreira Médica", dias:30, preco:3500},
 {id:"MINSA-ANA-M", nome:"MINSA Análises Clínicas - Mensal", ciclo:"Preparatório MINSA", area:"Diagnóstico e Terapêutica - Análises Clínicas", dias:30, preco:2500},
 {id:"MINSA-ANA-T", nome:"MINSA Análises Clínicas - Trimestral", ciclo:"Preparatório MINSA", area:"Diagnóstico e Terapêutica - Análises Clínicas", dias:90, preco:6000},
 {id:"MINSA-APOIO-M", nome:"MINSA Apoio Hospitalar - Mensal", ciclo:"Preparatório MINSA", area:"Apoio Hospitalar", dias:30, preco:1500},
 {id:"MINSA-GERAL-M", nome:"MINSA Regime Geral - Mensal", ciclo:"Preparatório MINSA", area:"Regime Geral / Trabalhador Social", dias:30, preco:2000},
];
