/* CURRICULO alinhado com os curriculos oficiais de Angola (actualizado 2026-12-26).
 Fontes: Lei 17/16 alterada pela Lei 32/20 (6 subsistemas: Pre-Escolar, Ensino Geral,
 Ensino Secundario Tecnico-Profissional, Formacao de Professores, Educacao de Adultos e
 Ensino Superior); Decreto Presidencial 162/23 (Primario 1-6; I Ciclo 7-9; II Ciclo 10-12
 em 4 areas: CFB, CEJ, Humanas, Artes Visuais); Decreto Presidencial 167/23 (Formacao
 Profissional Basica 7-9 e Formacao Media-Tecnica 10-13); Decreto Presidencial 70/25
 (Educacao de Adultos); Decreto Presidencial 273/20 (Ensino Secundario Pedagogico);
 planos INIDE/MED (Primario: 1-4 com 6 disciplinas, 5-6 com 9); Decreto Executivo 337/22
 (MESCTI: 7 areas do saber). No Ensino Superior os planos de estudo sao das IES
 (Decreto 310/20); as listas de disciplinas dos cursos sao nucleos tipicos das
 licenciaturas, a refinar por instituicao. */
const CURRICULO = {
  "MED": {
    "Educação Pré-Escolar": {
      "Educação Pré-Escolar": {
        "Creche": [
          "Expressão Motora",
          "Manual e Plástica",
          "Meio Físico e Social",
          "Expressão Musical"
        ],
        "Jardim-de-Infância": [
          "Expressão Motora",
          "Manual e Plástica",
          "Meio Físico e Social",
          "Comunicação Linguística e Literatura Infantil",
          "Expressão Musical",
          "Representação Matemática"
        ],
        "Classe de Iniciação": [
          "Expressão Motora",
          "Manual e Plástica",
          "Meio Físico e Social",
          "Comunicação Linguística e Literatura Infantil",
          "Expressão Musical",
          "Representação Matemática"
        ]
      }
    },
    "Ensino Primário": {
      "Ensino Primário": {
        "1ª Classe": [
          "Língua Portuguesa",
          "Matemática",
          "Estudo do Meio",
          "Educação Manual e Plástica",
          "Educação Musical",
          "Educação Física"
        ],
        "2ª Classe": [
          "Língua Portuguesa",
          "Matemática",
          "Estudo do Meio",
          "Educação Manual e Plástica",
          "Educação Musical",
          "Educação Física"
        ],
        "3ª Classe": [
          "Língua Portuguesa",
          "Matemática",
          "Estudo do Meio",
          "Educação Manual e Plástica",
          "Educação Musical",
          "Educação Física"
        ],
        "4ª Classe": [
          "Língua Portuguesa",
          "Matemática",
          "Estudo do Meio",
          "Educação Manual e Plástica",
          "Educação Musical",
          "Educação Física"
        ],
        "5ª Classe": [
          "Língua Portuguesa",
          "Matemática",
          "Ciências da Natureza",
          "História",
          "Geografia",
          "Educação Moral e Cívica",
          "Educação Manual e Plástica",
          "Educação Musical",
          "Educação Física"
        ],
        "6ª Classe": [
          "Língua Portuguesa",
          "Matemática",
          "Ciências da Natureza",
          "História",
          "Geografia",
          "Educação Moral e Cívica",
          "Educação Manual e Plástica",
          "Educação Musical",
          "Educação Física"
        ]
      }
    },
    "I Ciclo do Ensino Secundário Geral": {
      "Ensino Geral": {
        "7ª Classe": [
          "Língua Portuguesa",
          "Matemática",
          "História",
          "Geografia",
          "Biologia",
          "Química",
          "Física",
          "Inglês",
          "Educação Física",
          "Educação Moral e Cívica",
          "Educação Musical",
          "Educação Visual e Plástica",
          "Educação Laboral",
          "Informática"
        ],
        "8ª Classe": [
          "Língua Portuguesa",
          "Matemática",
          "História",
          "Geografia",
          "Biologia",
          "Química",
          "Física",
          "Inglês",
          "Educação Física",
          "Educação Moral e Cívica",
          "Educação Musical",
          "Educação Visual e Plástica",
          "Educação Laboral",
          "Informática"
        ],
        "9ª Classe": [
          "Língua Portuguesa",
          "Matemática",
          "História",
          "Geografia",
          "Biologia",
          "Química",
          "Física",
          "Inglês",
          "Educação Física",
          "Educação Moral e Cívica",
          "Educação Musical",
          "Educação Visual e Plástica",
          "Educação Laboral",
          "Informática"
        ]
      }
    },
    "II Ciclo do Ensino Secundário Geral": {
      "Ciências Físicas e Biológicas": {
        "10ª Classe": [
          "Língua Portuguesa",
          "Língua Estrangeira",
          "Matemática",
          "Informática",
          "Educação Física",
          "Física",
          "Química",
          "Biologia"
        ],
        "11ª Classe": [
          "Língua Portuguesa",
          "Língua Estrangeira",
          "Matemática",
          "Educação Física",
          "Filosofia",
          "Física",
          "Química",
          "Biologia",
          "Geologia",
          "Geometria Descritiva",
          "Psicologia",
          "Sociologia"
        ],
        "12ª Classe": [
          "Língua Portuguesa",
          "Língua Estrangeira",
          "Matemática",
          "Educação Física",
          "Filosofia",
          "Física",
          "Química",
          "Biologia",
          "Geologia",
          "Geometria Descritiva",
          "Psicologia",
          "Sociologia"
        ]
      },
      "Ciências Económicas e Jurídicas": {
        "10ª Classe": [
          "Língua Portuguesa",
          "Língua Estrangeira",
          "Matemática",
          "Informática",
          "Educação Física",
          "Introdução à Economia",
          "Introdução ao Direito",
          "História",
          "Geografia"
        ],
        "11ª Classe": [
          "Língua Portuguesa",
          "Língua Estrangeira",
          "Matemática",
          "Educação Física",
          "Filosofia",
          "Introdução à Economia",
          "Introdução ao Direito",
          "História",
          "Geografia",
          "Sociologia",
          "Psicologia",
          "Antropologia"
        ],
        "12ª Classe": [
          "Língua Portuguesa",
          "Língua Estrangeira",
          "Educação Física",
          "Filosofia",
          "Introdução à Economia",
          "Introdução ao Direito",
          "História",
          "Geografia",
          "Sociologia",
          "Psicologia",
          "Antropologia"
        ]
      },
      "Ciências Humanas": {
        "10ª Classe": [
          "Língua Portuguesa",
          "Língua Estrangeira",
          "Matemática",
          "Informática",
          "Educação Física",
          "História",
          "Geografia",
          "Literatura"
        ],
        "11ª Classe": [
          "Língua Portuguesa",
          "Língua Estrangeira",
          "Matemática",
          "Educação Física",
          "Filosofia",
          "História",
          "Geografia",
          "Literatura",
          "Psicologia",
          "Sociologia",
          "Desenvolvimento Económico e Social"
        ],
        "12ª Classe": [
          "Língua Portuguesa",
          "Língua Estrangeira",
          "Matemática",
          "Educação Física",
          "Filosofia",
          "História",
          "Geografia",
          "Literatura",
          "Psicologia",
          "Sociologia",
          "Desenvolvimento Económico e Social"
        ]
      },
      "Artes Visuais": {
        "10ª Classe": [
          "Língua Portuguesa",
          "Língua Estrangeira",
          "Matemática",
          "Informática",
          "Educação Física",
          "Desenho",
          "Teoria e Prática do Design",
          "Geometria Descritiva",
          "História das Artes",
          "Técnicas de Expressão Artística"
        ],
        "11ª Classe": [
          "Língua Portuguesa",
          "Língua Estrangeira",
          "Matemática",
          "Educação Física",
          "Filosofia",
          "Desenho",
          "Teoria e Prática do Design",
          "Geometria Descritiva",
          "História das Artes",
          "Técnicas de Expressão Artística",
          "Psicologia",
          "Sociologia"
        ],
        "12ª Classe": [
          "Língua Portuguesa",
          "Língua Estrangeira",
          "Matemática",
          "Educação Física",
          "Filosofia",
          "Desenho",
          "Teoria e Prática do Design",
          "Geometria Descritiva",
          "História das Artes",
          "Técnicas de Expressão Artística",
          "Psicologia",
          "Sociologia"
        ]
      }
    },
    "Formação Profissional Básica": {
      "Formação Profissional Básica": {
        "7ª Classe": [
          "Língua Portuguesa",
          "Matemática",
          "Ciências da Natureza",
          "Educação Física",
          "Educação Moral e Cívica",
          "Informática",
          "Desenho Técnico"
        ],
        "8ª Classe": [
          "Língua Portuguesa",
          "Matemática",
          "Física",
          "Química",
          "Biologia",
          "Educação Física",
          "Informática",
          "Desenho Técnico"
        ],
        "9ª Classe": [
          "Língua Portuguesa",
          "Matemática",
          "Física",
          "Química",
          "Biologia",
          "Educação Física",
          "Empreendedorismo",
          "Desenho Técnico"
        ]
      }
    },
    "Formação Média-Técnica": {
      "Técnico de Análises Clínicas": {
        "10ª Classe": [
          "Língua Portuguesa",
          "Matemática",
          "Química",
          "Física",
          "Biologia",
          "Inglês",
          "Educação Física",
          "Educação Moral e Cívica",
          "Informática",
          "Empreendedorismo",
          "Anatomia",
          "Fisiologia",
          "Histologia",
          "Técnicas de Laboratório",
          "Fundamentos de Análises Clínicas",
          "Hematologia I",
          "Química Clínica",
          "Biossegurança",
          "Ética e Deontologia"
        ],
        "11ª Classe": [
          "Língua Portuguesa",
          "Matemática",
          "Química",
          "Biologia",
          "Inglês",
          "Educação Física",
          "Filosofia",
          "Informática",
          "Empreendedorismo",
          "Anatomia",
          "Fisiologia",
          "Hematologia II",
          "Parasitologia",
          "Microbiologia",
          "Imunologia",
          "Bioquímica",
          "Bacteriologia",
          "Micologia",
          "Ética e Deontologia"
        ],
        "12ª Classe": [
          "Língua Portuguesa",
          "Inglês",
          "Educação Física",
          "Filosofia",
          "Empreendedorismo",
          "Informática",
          "Urinálise",
          "Coprologia",
          "Bioquímica Clínica",
          "Bacteriologia",
          "Micologia",
          "Virologia",
          "Citologia",
          "Hemoterapia",
          "Gestão de Laboratório",
          "Controlo de Qualidade",
          "Ética e Deontologia",
          "Saúde Pública"
        ],
        "13ª Classe": [
          "Estágio Profissional",
          "Técnicas de Laboratório Avançadas",
          "Controlo de Qualidade",
          "Biossegurança",
          "Ética e Deontologia Profissional",
          "Empreendedorismo",
          "Gestão de Laboratório",
          "Saúde Pública",
          "Trabalho de Fim de Curso"
        ]
      },
      "Técnico de Enfermagem": {
        "10ª Classe": [
          "Língua Portuguesa",
          "Matemática",
          "Química",
          "Física",
          "Biologia",
          "Inglês",
          "Educação Física",
          "Educação Moral e Cívica",
          "Informática",
          "Empreendedorismo",
          "Anatomia",
          "Fisiologia",
          "Histologia",
          "Fundamentos de Enfermagem",
          "Microbiologia",
          "Ética e Deontologia",
          "Saúde Pública"
        ],
        "11ª Classe": [
          "Língua Portuguesa",
          "Matemática",
          "Biologia",
          "Inglês",
          "Educação Física",
          "Filosofia",
          "Informática",
          "Empreendedorismo",
          "Enfermagem Médico-Cirúrgica I",
          "Saúde Materno-Infantil",
          "Farmacologia",
          "Nutrição e Dietética",
          "Patologia",
          "Psicologia",
          "Anatomia",
          "Fisiologia",
          "Ética e Deontologia"
        ],
        "12ª Classe": [
          "Língua Portuguesa",
          "Inglês",
          "Educação Física",
          "Filosofia",
          "Empreendedorismo",
          "Informática",
          "Enfermagem Médico-Cirúrgica II",
          "Saúde Comunitária",
          "Pediatria",
          "Obstetrícia",
          "Ginecologia",
          "Saúde Mental",
          "Ética e Deontologia",
          "Gestão em Enfermagem",
          "Enfermagem de Urgência",
          "Farmacologia",
          "Epidemiologia"
        ],
        "13ª Classe": [
          "Estágio Profissional",
          "Enfermagem de Urgência e Emergência",
          "Enfermagem Comunitária",
          "Enfermagem Médico-Cirúrgica",
          "Ética e Deontologia Profissional",
          "Empreendedorismo",
          "Gestão em Enfermagem",
          "Trabalho de Fim de Curso"
        ]
      },
      "Técnico de Farmácia": {
        "10ª Classe": [
          "Língua Portuguesa",
          "Matemática",
          "Química",
          "Física",
          "Biologia",
          "Inglês",
          "Educação Física",
          "Educação Moral e Cívica",
          "Informática",
          "Empreendedorismo",
          "Anatomia",
          "Fisiologia",
          "Botânica Farmacêutica",
          "Química Orgânica",
          "Ética e Deontologia"
        ],
        "11ª Classe": [
          "Língua Portuguesa",
          "Matemática",
          "Química",
          "Biologia",
          "Inglês",
          "Educação Física",
          "Filosofia",
          "Informática",
          "Empreendedorismo",
          "Farmacologia I",
          "Farmacognosia",
          "Química Farmacêutica",
          "Microbiologia",
          "Bioquímica",
          "Anatomia",
          "Ética e Deontologia"
        ],
        "12ª Classe": [
          "Língua Portuguesa",
          "Inglês",
          "Educação Física",
          "Filosofia",
          "Empreendedorismo",
          "Informática",
          "Farmacologia II",
          "Tecnologia Farmacêutica",
          "Gestão de Farmácia",
          "Toxicologia",
          "Farmácia Clínica",
          "Controlo de Qualidade",
          "Legislação Farmacêutica",
          "Farmacoterapia",
          "Ética e Deontologia"
        ],
        "13ª Classe": [
          "Estágio Profissional",
          "Dispensação de Medicamentos",
          "Atenção Farmacêutica",
          "Gestão de Farmácia",
          "Ética e Deontologia Profissional",
          "Empreendedorismo",
          "Trabalho de Fim de Curso"
        ]
      },
      "Técnico de Fisioterapia": {
        "10ª Classe": [
          "Língua Portuguesa",
          "Matemática",
          "Química",
          "Física",
          "Biologia",
          "Inglês",
          "Educação Física",
          "Educação Moral e Cívica",
          "Informática",
          "Empreendedorismo",
          "Anatomia",
          "Fisiologia",
          "Biomecânica",
          "Histologia",
          "Ética e Deontologia"
        ],
        "11ª Classe": [
          "Língua Portuguesa",
          "Matemática",
          "Biologia",
          "Inglês",
          "Educação Física",
          "Filosofia",
          "Informática",
          "Empreendedorismo",
          "Cinesioterapia",
          "Massoterapia",
          "Electroterapia",
          "Patologia",
          "Termoterapia",
          "Hidroterapia",
          "Anatomia",
          "Fisiologia",
          "Ética e Deontologia"
        ],
        "12ª Classe": [
          "Língua Portuguesa",
          "Inglês",
          "Educação Física",
          "Filosofia",
          "Empreendedorismo",
          "Informática",
          "Fisioterapia Respiratória",
          "Fisioterapia Neurológica",
          "Fisioterapia Ortopédica",
          "Fisioterapia Pediátrica",
          "Reabilitação",
          "Fisioterapia Geriátrica",
          "Avaliação Funcional",
          "Fisioterapia Desportiva",
          "Ética e Deontologia"
        ],
        "13ª Classe": [
          "Estágio Profissional",
          "Fisioterapia Desportiva",
          "Reabilitação Comunitária",
          "Ética e Deontologia Profissional",
          "Empreendedorismo",
          "Trabalho de Fim de Curso"
        ]
      },
      "Técnico de Radiologia / Imagiologia": {
        "10ª Classe": [
          "Língua Portuguesa",
          "Matemática",
          "Química",
          "Física",
          "Biologia",
          "Inglês",
          "Educação Física",
          "Educação Moral e Cívica",
          "Informática",
          "Empreendedorismo",
          "Anatomia",
          "Fisiologia",
          "Física das Radiações",
          "Ética e Deontologia",
          "Biossegurança"
        ],
        "11ª Classe": [
          "Língua Portuguesa",
          "Matemática",
          "Biologia",
          "Inglês",
          "Educação Física",
          "Filosofia",
          "Informática",
          "Empreendedorismo",
          "Radiologia Convencional",
          "Proteção Radiológica",
          "Anatomia Radiológica",
          "Patologia",
          "Física Médica",
          "Anatomia",
          "Ética e Deontologia"
        ],
        "12ª Classe": [
          "Língua Portuguesa",
          "Inglês",
          "Educação Física",
          "Filosofia",
          "Empreendedorismo",
          "Informática",
          "Tomografia Computorizada",
          "Ressonância Magnética",
          "Ecografia",
          "Mamografia",
          "Radiologia Intervencionista",
          "Medicina Nuclear",
          "Controlo de Qualidade",
          "Radiologia Pediátrica",
          "Ética e Deontologia"
        ],
        "13ª Classe": [
          "Estágio Profissional",
          "Radiologia de Urgência",
          "Tomografia Computorizada Avançada",
          "Ética e Deontologia Profissional",
          "Empreendedorismo",
          "Trabalho de Fim de Curso"
        ]
      },
      "Técnico de Estomatologia / Saúde Oral": {
        "10ª Classe": [
          "Língua Portuguesa",
          "Matemática",
          "Química",
          "Física",
          "Biologia",
          "Inglês",
          "Educação Física",
          "Educação Moral e Cívica",
          "Informática",
          "Empreendedorismo",
          "Anatomia",
          "Fisiologia",
          "Biologia Oral",
          "Higiene Oral",
          "Histologia",
          "Ética e Deontologia"
        ],
        "11ª Classe": [
          "Língua Portuguesa",
          "Matemática",
          "Biologia",
          "Inglês",
          "Educação Física",
          "Filosofia",
          "Informática",
          "Empreendedorismo",
          "Patologia Oral",
          "Dentisteria",
          "Periodontologia",
          "Farmacologia",
          "Radiologia Oral",
          "Anatomia Oral",
          "Ética e Deontologia"
        ],
        "12ª Classe": [
          "Língua Portuguesa",
          "Inglês",
          "Educação Física",
          "Filosofia",
          "Empreendedorismo",
          "Informática",
          "Cirurgia Oral",
          "Ortodontia",
          "Prótese Dentária",
          "Odontopediatria",
          "Endodontia",
          "Saúde Oral Comunitária",
          "Biossegurança",
          "Anestesiologia Oral",
          "Ética e Deontologia"
        ],
        "13ª Classe": [
          "Estágio Profissional",
          "Clínica Estomatológica",
          "Saúde Oral Comunitária",
          "Ética e Deontologia Profissional",
          "Empreendedorismo",
          "Trabalho de Fim de Curso"
        ]
      },
      "Técnico de Nutrição e Dietética": {
        "10ª Classe": [
          "Língua Portuguesa",
          "Matemática",
          "Química",
          "Física",
          "Biologia",
          "Inglês",
          "Educação Física",
          "Educação Moral e Cívica",
          "Informática",
          "Empreendedorismo",
          "Anatomia",
          "Fisiologia",
          "Química dos Alimentos",
          "Nutrição Básica",
          "Histologia",
          "Ética e Deontologia"
        ],
        "11ª Classe": [
          "Língua Portuguesa",
          "Matemática",
          "Biologia",
          "Inglês",
          "Educação Física",
          "Filosofia",
          "Informática",
          "Empreendedorismo",
          "Dietética I",
          "Bromatologia",
          "Microbiologia dos Alimentos",
          "Fisiologia",
          "Bioquímica",
          "Anatomia",
          "Ética e Deontologia"
        ],
        "12ª Classe": [
          "Língua Portuguesa",
          "Inglês",
          "Educação Física",
          "Filosofia",
          "Empreendedorismo",
          "Informática",
          "Dietética II",
          "Nutrição Clínica",
          "Nutrição Comunitária",
          "Higiene Alimentar",
          "Nutrição Materno-Infantil",
          "Avaliação Nutricional",
          "Tecnologia dos Alimentos",
          "Nutrição Desportiva",
          "Ética e Deontologia"
        ],
        "13ª Classe": [
          "Estágio Profissional",
          "Educação Alimentar",
          "Nutrição Clínica Avançada",
          "Ética e Deontologia Profissional",
          "Empreendedorismo",
          "Trabalho de Fim de Curso"
        ]
      },
      "Técnico de Saúde Ambiental": {
        "10ª Classe": [
          "Língua Portuguesa",
          "Matemática",
          "Química",
          "Física",
          "Biologia",
          "Inglês",
          "Educação Física",
          "Educação Moral e Cívica",
          "Informática",
          "Empreendedorismo",
          "Ecologia",
          "Saúde Pública",
          "Geografia",
          "Ética e Deontologia"
        ],
        "11ª Classe": [
          "Língua Portuguesa",
          "Matemática",
          "Biologia",
          "Inglês",
          "Educação Física",
          "Filosofia",
          "Informática",
          "Empreendedorismo",
          "Higiene Ambiental",
          "Saneamento Básico",
          "Epidemiologia",
          "Microbiologia",
          "Química Ambiental",
          "Ecologia",
          "Ética e Deontologia"
        ],
        "12ª Classe": [
          "Língua Portuguesa",
          "Inglês",
          "Educação Física",
          "Filosofia",
          "Empreendedorismo",
          "Informática",
          "Gestão de Resíduos",
          "Qualidade da Água",
          "Inspeção Sanitária",
          "Saúde Ocupacional",
          "Controlo de Vetores",
          "Legislação Ambiental",
          "Educação Ambiental",
          "Ética e Deontologia"
        ],
        "13ª Classe": [
          "Estágio Profissional",
          "Vigilância Sanitária",
          "Gestão Ambiental",
          "Ética e Deontologia Profissional",
          "Empreendedorismo",
          "Trabalho de Fim de Curso"
        ]
      },
      "Técnico de Optometria": {
        "10ª Classe": [
          "Língua Portuguesa",
          "Matemática",
          "Química",
          "Física",
          "Biologia",
          "Inglês",
          "Educação Física",
          "Educação Moral e Cívica",
          "Informática",
          "Empreendedorismo",
          "Anatomia",
          "Fisiologia",
          "Física Óptica",
          "Histologia",
          "Ética e Deontologia"
        ],
        "11ª Classe": [
          "Língua Portuguesa",
          "Matemática",
          "Biologia",
          "Inglês",
          "Educação Física",
          "Filosofia",
          "Informática",
          "Empreendedorismo",
          "Óptica Fisiológica",
          "Optometria I",
          "Patologia Ocular",
          "Farmacologia Ocular",
          "Anatomia Ocular",
          "Física Óptica",
          "Ética e Deontologia"
        ],
        "12ª Classe": [
          "Língua Portuguesa",
          "Inglês",
          "Educação Física",
          "Filosofia",
          "Empreendedorismo",
          "Informática",
          "Optometria II",
          "Contactologia",
          "Óptica Oftálmica",
          "Visão Binocular",
          "Optometria Pediátrica",
          "Baixa Visão",
          "Gestão de Óptica",
          "Óptica Instrumental",
          "Ética e Deontologia"
        ],
        "13ª Classe": [
          "Estágio Profissional",
          "Prática Optométrica",
          "Contactologia Avançada",
          "Ética e Deontologia Profissional",
          "Empreendedorismo",
          "Trabalho de Fim de Curso"
        ]
      },
      "Técnico de Informática": {
        "10ª Classe": [
          "Língua Portuguesa",
          "Matemática",
          "Física",
          "Inglês",
          "Educação Física",
          "Educação Moral e Cívica",
          "Informática",
          "Empreendedorismo",
          "Lógica de Programação",
          "Arquitetura de Computadores",
          "Sistemas Operativos",
          "Eletrónica",
          "Ética Profissional"
        ],
        "11ª Classe": [
          "Língua Portuguesa",
          "Matemática",
          "Inglês",
          "Educação Física",
          "Filosofia",
          "Informática",
          "Empreendedorismo",
          "Programação I",
          "Redes de Computadores",
          "Base de Dados",
          "Sistemas Operativos",
          "Manutenção de Computadores",
          "Desenho Web",
          "Ética Profissional"
        ],
        "12ª Classe": [
          "Língua Portuguesa",
          "Inglês",
          "Educação Física",
          "Filosofia",
          "Empreendedorismo",
          "Informática",
          "Programação II",
          "Desenvolvimento Web",
          "Manutenção de Computadores",
          "Segurança Informática",
          "Programação Mobile",
          "Gestão de Projetos",
          "Inteligência Artificial",
          "Ética Profissional"
        ],
        "13ª Classe": [
          "Estágio Profissional",
          "Projeto Final",
          "Desenvolvimento de Software",
          "Ética Profissional",
          "Empreendedorismo",
          "Trabalho de Fim de Curso"
        ]
      },
      "Técnico de Electricidade": {
        "10ª Classe": [
          "Língua Portuguesa",
          "Matemática",
          "Física",
          "Química",
          "Inglês",
          "Educação Física",
          "Educação Moral e Cívica",
          "Informática",
          "Empreendedorismo",
          "Electrotecnia",
          "Desenho Técnico",
          "Eletrónica Básica",
          "Ética Profissional"
        ],
        "11ª Classe": [
          "Língua Portuguesa",
          "Matemática",
          "Física",
          "Inglês",
          "Educação Física",
          "Filosofia",
          "Informática",
          "Empreendedorismo",
          "Instalações Elétricas I",
          "Máquinas Elétricas",
          "Eletrónica",
          "Segurança Elétrica",
          "Desenho Técnico",
          "Ética Profissional"
        ],
        "12ª Classe": [
          "Língua Portuguesa",
          "Inglês",
          "Educação Física",
          "Filosofia",
          "Empreendedorismo",
          "Informática",
          "Instalações Elétricas II",
          "Automação",
          "Energias Renováveis",
          "Manutenção Elétrica",
          "Eletrónica Industrial",
          "Medidas Elétricas",
          "Domótica",
          "Ética Profissional"
        ],
        "13ª Classe": [
          "Estágio Profissional",
          "Projeto Elétrico",
          "Automação Industrial",
          "Ética Profissional",
          "Empreendedorismo",
          "Trabalho de Fim de Curso"
        ]
      },
      "Técnico de Mecânica": {
        "10ª Classe": [
          "Língua Portuguesa",
          "Matemática",
          "Física",
          "Química",
          "Inglês",
          "Educação Física",
          "Educação Moral e Cívica",
          "Informática",
          "Empreendedorismo",
          "Desenho Técnico",
          "Tecnologia Mecânica",
          "Eletricidade Básica",
          "Ética Profissional"
        ],
        "11ª Classe": [
          "Língua Portuguesa",
          "Matemática",
          "Física",
          "Inglês",
          "Educação Física",
          "Filosofia",
          "Informática",
          "Empreendedorismo",
          "Mecânica Geral",
          "Máquinas Térmicas",
          "Eletricidade Auto",
          "Materiais",
          "Desenho Técnico",
          "Ética Profissional"
        ],
        "12ª Classe": [
          "Língua Portuguesa",
          "Inglês",
          "Educação Física",
          "Filosofia",
          "Empreendedorismo",
          "Informática",
          "Manutenção Mecânica",
          "Hidráulica e Pneumática",
          "Motores",
          "Segurança no Trabalho",
          "Diagnóstico Auto",
          "Soldadura",
          "Mecânica de Precisão",
          "Ética Profissional"
        ],
        "13ª Classe": [
          "Estágio Profissional",
          "Projeto Mecânico",
          "Manutenção Industrial",
          "Ética Profissional",
          "Empreendedorismo",
          "Trabalho de Fim de Curso"
        ]
      },
      "Técnico de Contabilidade e Gestão": {
        "10ª Classe": [
          "Língua Portuguesa",
          "Matemática",
          "Economia",
          "Inglês",
          "Educação Física",
          "Educação Moral e Cívica",
          "Informática",
          "Empreendedorismo",
          "Contabilidade Geral",
          "Direito",
          "História",
          "Geografia",
          "Ética Profissional"
        ],
        "11ª Classe": [
          "Língua Portuguesa",
          "Matemática",
          "Economia",
          "Inglês",
          "Educação Física",
          "Filosofia",
          "Informática",
          "Empreendedorismo",
          "Contabilidade Financeira",
          "Fiscalidade",
          "Gestão de Empresas",
          "Direito Comercial",
          "Estatística",
          "Ética Profissional"
        ],
        "12ª Classe": [
          "Língua Portuguesa",
          "Inglês",
          "Educação Física",
          "Filosofia",
          "Empreendedorismo",
          "Informática",
          "Contabilidade Analítica",
          "Auditoria",
          "Gestão Financeira",
          "Informática de Gestão",
          "Marketing",
          "Gestão de Recursos Humanos",
          "Gestão de Stocks",
          "Ética Profissional"
        ],
        "13ª Classe": [
          "Estágio Profissional",
          "Projeto Empresarial",
          "Contabilidade Avançada",
          "Ética Profissional",
          "Empreendedorismo",
          "Trabalho de Fim de Curso"
        ]
      },
      "Técnico de Anatomia Patológica": {
        "10ª Classe": [
          "Língua Portuguesa",
          "Matemática",
          "Inglês",
          "Educação Física",
          "Informática",
          "Empreendedorismo",
          "Anatomia",
          "Histologia",
          "Técnicas de Laboratório"
        ],
        "11ª Classe": [
          "Língua Portuguesa",
          "Inglês",
          "Educação Física",
          "Filosofia",
          "Empreendedorismo",
          "Técnicas de Histopatologia",
          "Citopatologia",
          "Anatomia Patológica",
          "Biossegurança"
        ],
        "12ª Classe": [
          "Língua Portuguesa",
          "Inglês",
          "Educação Física",
          "Filosofia",
          "Empreendedorismo",
          "Técnicas de Necropsia",
          "Imunohistoquímica",
          "Gestão de Laboratório"
        ],
        "13ª Classe": [
          "Estágio Profissional",
          "Ética Profissional",
          "Empreendedorismo"
        ]
      },
      "Técnico de Cardiopneumologia": {
        "10ª Classe": [
          "Língua Portuguesa",
          "Matemática",
          "Inglês",
          "Educação Física",
          "Informática",
          "Empreendedorismo",
          "Anatomia",
          "Fisiologia",
          "Biologia"
        ],
        "11ª Classe": [
          "Língua Portuguesa",
          "Inglês",
          "Educação Física",
          "Filosofia",
          "Empreendedorismo",
          "Cardiologia",
          "Pneumologia",
          "Electrocardiografia"
        ],
        "12ª Classe": [
          "Língua Portuguesa",
          "Inglês",
          "Educação Física",
          "Filosofia",
          "Empreendedorismo",
          "Espirometria",
          "Técnicas Cardiopneumológicas",
          "Urgência e Emergência"
        ],
        "13ª Classe": [
          "Estágio Profissional",
          "Ética Profissional",
          "Empreendedorismo"
        ]
      },
      "Técnico de Ortótica": {
        "10ª Classe": [
          "Língua Portuguesa",
          "Matemática",
          "Inglês",
          "Educação Física",
          "Informática",
          "Empreendedorismo",
          "Anatomia",
          "Biomecânica",
          "Desenho Técnico"
        ],
        "11ª Classe": [
          "Língua Portuguesa",
          "Inglês",
          "Educação Física",
          "Filosofia",
          "Empreendedorismo",
          "Biomecânica Aplicada",
          "Materiais para Órteses",
          "Avaliação Funcional"
        ],
        "12ª Classe": [
          "Língua Portuguesa",
          "Inglês",
          "Educação Física",
          "Filosofia",
          "Empreendedorismo",
          "Construção de Órteses",
          "Reabilitação"
        ],
        "13ª Classe": [
          "Estágio Profissional",
          "Ética Profissional",
          "Empreendedorismo"
        ]
      },
      "Técnico de Ortoprotesia": {
        "10ª Classe": [
          "Língua Portuguesa",
          "Matemática",
          "Inglês",
          "Educação Física",
          "Informática",
          "Empreendedorismo",
          "Anatomia",
          "Biomecânica",
          "Desenho Técnico"
        ],
        "11ª Classe": [
          "Língua Portuguesa",
          "Inglês",
          "Educação Física",
          "Filosofia",
          "Empreendedorismo",
          "Biomecânica Aplicada",
          "Materiais para Próteses",
          "Avaliação Funcional"
        ],
        "12ª Classe": [
          "Língua Portuguesa",
          "Inglês",
          "Educação Física",
          "Filosofia",
          "Empreendedorismo",
          "Construção de Próteses",
          "Reabilitação"
        ],
        "13ª Classe": [
          "Estágio Profissional",
          "Ética Profissional",
          "Empreendedorismo"
        ]
      }
    },
    "Ensino Secundário Pedagógico": {
      "Educação de Infância": {
        "10ª Classe": [
          "Angola - O Nosso País",
          "Filosofia",
          "Informática",
          "Língua Inglesa",
          "O Mundo em que Vivemos",
          "Humanismo e Solidariedade",
          "Língua Portuguesa",
          "Matemática",
          "Ciências Integradas",
          "Expressões"
        ],
        "11ª Classe": [
          "Língua Portuguesa",
          "Matemática",
          "Ciências Integradas",
          "Expressões",
          "Pedagogia",
          "Didáctica Geral",
          "Psicologia do Desenvolvimento e das Aprendizagens",
          "Sociologia da Educação"
        ],
        "12ª Classe": [
          "Administração e Gestão Escolar",
          "Educação Especial e Inclusiva",
          "Noções de Investigação Científica",
          "Metodologia de Avaliação Educacional",
          "Metodologia da Educação Pré-Escolar",
          "Prática Pedagógica"
        ],
        "13ª Classe": [
          "Estágio Curricular Supervisionado",
          "Prática de Pedagogia e Metodologia de Ensino",
          "Estudos Complementares de Pedagogia e Metodologia de Ensino",
          "Micro-Projecto"
        ]
      },
      "Ensino Primário": {
        "10ª Classe": [
          "Angola - O Nosso País",
          "Filosofia",
          "Informática",
          "Língua Inglesa",
          "O Mundo em que Vivemos",
          "Humanismo e Solidariedade",
          "Língua Portuguesa",
          "Matemática",
          "Ciências Integradas",
          "Expressões"
        ],
        "11ª Classe": [
          "Língua Portuguesa",
          "Matemática",
          "Ciências Integradas",
          "Expressões",
          "Pedagogia",
          "Didáctica Geral",
          "Psicologia do Desenvolvimento e das Aprendizagens",
          "Sociologia da Educação"
        ],
        "12ª Classe": [
          "Administração e Gestão Escolar",
          "Educação Especial e Inclusiva",
          "Noções de Investigação Científica",
          "Metodologia de Avaliação Educacional",
          "Metodologia de Ensino de Língua Portuguesa",
          "Metodologia de Ensino de Matemática",
          "Metodologia de Ensino de Ciências Integradas",
          "Metodologia de Ensino de Expressões",
          "Prática Pedagógica"
        ],
        "13ª Classe": [
          "Estágio Curricular Supervisionado",
          "Prática de Pedagogia e Metodologia de Ensino",
          "Estudos Complementares de Pedagogia e Metodologia de Ensino",
          "Micro-Projecto"
        ]
      }
    },
    "Educação de Adultos": {
      "Ensino Primário de Adultos": {
        "Alfabetização": [
          "Língua Portuguesa",
          "Matemática",
          "Estudo do Meio",
          "Educação Moral e Cívica"
        ],
        "Pós-alfabetização": [
          "Língua Portuguesa",
          "Matemática",
          "Ciências da Natureza",
          "História",
          "Geografia",
          "Educação Moral e Cívica",
          "Educação Manual e Plástica",
          "Educação Musical",
          "Educação Física"
        ]
      },
      "I Ciclo Geral de Adultos": {
        "7ª Classe": [
          "Língua Portuguesa",
          "Matemática",
          "História",
          "Geografia",
          "Biologia",
          "Química",
          "Física",
          "Inglês",
          "Educação Física",
          "Educação Moral e Cívica",
          "Educação Musical",
          "Educação Visual e Plástica",
          "Educação Laboral",
          "Informática"
        ],
        "8ª Classe": [
          "Língua Portuguesa",
          "Matemática",
          "História",
          "Geografia",
          "Biologia",
          "Química",
          "Física",
          "Inglês",
          "Educação Física",
          "Educação Moral e Cívica",
          "Educação Musical",
          "Educação Visual e Plástica",
          "Educação Laboral",
          "Informática"
        ],
        "9ª Classe": [
          "Língua Portuguesa",
          "Matemática",
          "História",
          "Geografia",
          "Biologia",
          "Química",
          "Física",
          "Inglês",
          "Educação Física",
          "Educação Moral e Cívica",
          "Educação Musical",
          "Educação Visual e Plástica",
          "Educação Laboral",
          "Informática"
        ]
      },
      "II Ciclo Geral de Adultos": {
        "10ª Classe": [
          "Língua Portuguesa",
          "Língua Estrangeira",
          "Matemática",
          "Informática",
          "Educação Física",
          "História",
          "Geografia"
        ],
        "11ª Classe": [
          "Língua Portuguesa",
          "Língua Estrangeira",
          "Matemática",
          "Educação Física",
          "Filosofia",
          "História",
          "Geografia"
        ],
        "12ª Classe": [
          "Língua Portuguesa",
          "Língua Estrangeira",
          "Matemática",
          "Educação Física",
          "Filosofia",
          "História",
          "Geografia"
        ]
      }
    }
  },
  "MESCTI": {
    "Ciências Naturais": {
      "Matemática": {
        "1º Ano": [
          "Cálculo I",
          "Álgebra Linear",
          "Geometria Analítica",
          "Lógica e Teoria dos Conjuntos",
          "Física Geral I",
          "Programação I"
        ],
        "2º Ano": [
          "Cálculo II",
          "Análise Matemática I",
          "Álgebra",
          "Probabilidades e Estatística",
          "Física Geral II"
        ],
        "3º Ano": [
          "Análise Matemática II",
          "Equações Diferenciais",
          "Estatística",
          "Análise Numérica",
          "Topologia"
        ],
        "4º Ano": [
          "Variáveis Complexas",
          "Teoria dos Números",
          "Geometria Diferencial",
          "Estágio Profissional",
          "Trabalho de Fim de Curso"
        ]
      },
      "Física": {
        "1º Ano": [
          "Mecânica",
          "Cálculo I",
          "Álgebra Linear",
          "Laboratório de Física I"
        ],
        "2º Ano": [
          "Electricidade e Magnetismo",
          "Termodinâmica",
          "Cálculo II",
          "Laboratório de Física II"
        ],
        "3º Ano": [
          "Oscilações e Ondas",
          "Mecânica Quântica I",
          "Física Estatística",
          "Laboratório de Física III"
        ],
        "4º Ano": [
          "Física Nuclear",
          "Física do Estado Sólido",
          "Estágio Profissional",
          "Trabalho de Fim de Curso"
        ]
      },
      "Química": {
        "1º Ano": [
          "Química Geral e Inorgânica I",
          "Cálculo I",
          "Física Geral",
          "Laboratório de Química I"
        ],
        "2º Ano": [
          "Química Orgânica I",
          "Físico-Química I",
          "Química Analítica",
          "Laboratório de Química II"
        ],
        "3º Ano": [
          "Química Orgânica II",
          "Físico-Química II",
          "Bioquímica",
          "Laboratório de Química III"
        ],
        "4º Ano": [
          "Química Industrial",
          "Análise Instrumental",
          "Estágio Profissional",
          "Trabalho de Fim de Curso"
        ]
      },
      "Biologia": {
        "1º Ano": [
          "Biologia Celular",
          "Botânica",
          "Zoologia",
          "Química Geral",
          "Matemática"
        ],
        "2º Ano": [
          "Genética",
          "Fisiologia Animal",
          "Fisiologia Vegetal",
          "Ecologia",
          "Bioquímica"
        ],
        "3º Ano": [
          "Microbiologia",
          "Fisiologia Humana",
          "Evolução",
          "Biologia Molecular"
        ],
        "4º Ano": [
          "Biologia do Desenvolvimento",
          "Biotecnologia",
          "Estágio Profissional",
          "Trabalho de Fim de Curso"
        ]
      },
      "Estatística": {
        "1º Ano": [
          "Cálculo I",
          "Álgebra Linear",
          "Probabilidades",
          "Introdução à Estatística",
          "Programação I"
        ],
        "2º Ano": [
          "Inferência Estatística",
          "Estatística Matemática",
          "Métodos Computacionais"
        ],
        "3º Ano": [
          "Estatística Aplicada",
          "Séries Temporais",
          "Amostragem"
        ],
        "4º Ano": [
          "Modelos Estatísticos",
          "Estágio Profissional",
          "Trabalho de Fim de Curso"
        ]
      }
    },
    "Ciências da Educação": {
      "Ensino Primário": {
        "1º Ano": [
          "Língua Portuguesa",
          "Matemática",
          "Psicologia Geral",
          "Pedagogia Geral",
          "Filosofia da Educação",
          "História da Educação",
          "Informática"
        ],
        "2º Ano": [
          "Didáctica Geral",
          "Psicologia do Desenvolvimento",
          "Metodologia do Ensino Primário",
          "Didáctica da Língua Portuguesa",
          "Didáctica da Matemática"
        ],
        "3º Ano": [
          "Didáctica das Ciências Integradas",
          "Gestão Escolar",
          "Educação Especial e Inclusiva",
          "Avaliação das Aprendizagens",
          "Prática Pedagógica I"
        ],
        "4º Ano": [
          "Prática Pedagógica II",
          "Estágio Pedagógico Supervisionado",
          "Investigação Educacional",
          "Trabalho de Fim de Curso"
        ]
      },
      "Educação de Infância": {
        "1º Ano": [
          "Psicologia do Desenvolvimento",
          "Pedagogia Geral",
          "Desenvolvimento da Linguagem",
          "Expressão Musical",
          "Expressão Motora"
        ],
        "2º Ano": [
          "Didáctica da Educação Pré-Escolar",
          "Literatura Infantil",
          "Matemática na Infância",
          "Ciências na Infância"
        ],
        "3º Ano": [
          "Gestão de Sala de Aula",
          "Educação Especial e Inclusiva",
          "Avaliação na Infância",
          "Prática Pedagógica I"
        ],
        "4º Ano": [
          "Estágio em Jardim-de-Infância",
          "Seminário Pedagógico",
          "Trabalho de Fim de Curso"
        ]
      }
    },
    "Engenharias e Tecnologias": {
      "Engenharia Informática": {
        "1º Ano": [
          "Matemática I",
          "Programação I",
          "Arquitetura de Computadores",
          "Física",
          "Inglês",
          "Lógica",
          "Ética",
          "Álgebra Linear"
        ],
        "2º Ano": [
          "Base de Dados",
          "Redes de Computadores",
          "Programação II",
          "Sistemas Operativos",
          "Estrutura de Dados",
          "Matemática II",
          "Engenharia de Software"
        ],
        "3º Ano": [
          "Engenharia de Software",
          "Inteligência Artificial",
          "Segurança Informática",
          "Desenvolvimento Web",
          "Gestão de Projetos",
          "Programação Mobile",
          "Computação em Nuvem"
        ],
        "4º Ano": [
          "Projeto Final",
          "Estágio Profissional",
          "Empreendedorismo",
          "Trabalho de Fim de Curso",
          "Defesa do Trabalho de Fim de Curso"
        ]
      },
      "Engenharia Civil": {
        "1º Ano": [
          "Matemática I",
          "Física I",
          "Química",
          "Desenho Técnico",
          "Geologia",
          "Inglês",
          "Informática",
          "Álgebra Linear"
        ],
        "2º Ano": [
          "Resistência dos Materiais",
          "Topografia",
          "Hidráulica",
          "Materiais de Construção",
          "Mecânica dos Solos",
          "Estruturas"
        ],
        "3º Ano": [
          "Estruturas",
          "Geotecnia",
          "Hidrologia",
          "Gestão de Obras",
          "Betão Armado",
          "Vias de Comunicação"
        ],
        "4º Ano": [
          "Projeto Final",
          "Estágio Profissional",
          "Gestão de Obras",
          "Trabalho de Fim de Curso",
          "Defesa do Trabalho de Fim de Curso"
        ]
      },
      "Engenharia Electrotécnica": {
        "1º Ano": [
          "Matemática I",
          "Física I",
          "Electrotecnia",
          "Desenho Técnico",
          "Inglês",
          "Informática",
          "Química"
        ],
        "2º Ano": [
          "Máquinas Elétricas",
          "Eletrónica",
          "Instalações Elétricas",
          "Automação",
          "Circuitos Elétricos",
          "Sinais e Sistemas"
        ],
        "3º Ano": [
          "Energias Renováveis",
          "Sistemas de Potência",
          "Controlo",
          "Telecomunicações",
          "Eletrónica de Potência",
          "Redes Elétricas"
        ],
        "4º Ano": [
          "Projeto Final",
          "Estágio Profissional",
          "Gestão de Energia",
          "Trabalho de Fim de Curso",
          "Defesa do Trabalho de Fim de Curso"
        ]
      },
      "Engenharia Mecânica": {
        "1º Ano": [
          "Matemática I",
          "Física I",
          "Desenho Técnico",
          "Química",
          "Inglês",
          "Informática",
          "Materiais"
        ],
        "2º Ano": [
          "Mecânica Geral",
          "Termodinâmica",
          "Resistência dos Materiais",
          "Máquinas Térmicas",
          "Desenho Mecânico"
        ],
        "3º Ano": [
          "Manutenção Mecânica",
          "Hidráulica e Pneumática",
          "Automação",
          "Mecânica dos Fluidos",
          "Projeto Mecânico"
        ],
        "4º Ano": [
          "Projeto Final",
          "Estágio Profissional",
          "Trabalho de Fim de Curso",
          "Defesa do Trabalho de Fim de Curso"
        ]
      }
    },
    "Ciências Médicas e da Saúde": {
      "Medicina": {
        "1º Ano": [
          "Anatomia I",
          "Bioquímica I",
          "Histologia",
          "Fisiologia",
          "Biologia Celular",
          "Embriologia",
          "Genética",
          "Inglês",
          "Informática",
          "Ética Médica",
          "Saúde Pública",
          "Psicologia Médica",
          "Educação Física"
        ],
        "2º Ano": [
          "Anatomia II",
          "Farmacologia I",
          "Patologia",
          "Microbiologia",
          "Parasitologia",
          "Imunologia",
          "Semiologia",
          "Psicologia Médica",
          "Bioquímica II",
          "Fisiopatologia",
          "Epidemiologia",
          "Ética Médica"
        ],
        "3º Ano": [
          "Semiologia",
          "Clínica Médica",
          "Pediatria",
          "Cirurgia Geral",
          "Ginecologia e Obstetrícia",
          "Farmacologia II",
          "Medicina Interna",
          "Saúde Comunitária",
          "Ortopedia",
          "Dermatologia",
          "Oftalmologia",
          "Otorrinolaringologia"
        ],
        "4º Ano": [
          "Clínica Cirúrgica",
          "Ginecologia e Obstetrícia",
          "Pediatria Avançada",
          "Ortopedia",
          "Oftalmologia",
          "Otorrinolaringologia",
          "Estágio Hospitalar",
          "Saúde Pública",
          "Medicina Legal",
          "Anestesiologia",
          "Radiologia",
          "Urologia"
        ],
        "5º Ano": [
          "Estágio Hospitalar",
          "Internato Médico",
          "Clínica Médica Avançada",
          "Cirurgia Avançada",
          "Medicina de Urgência",
          "Oncologia",
          "Cardiologia",
          "Neurologia",
          "Psiquiatria",
          "Trabalho de Fim de Curso"
        ],
        "6º Ano": [
          "Internato Rotativo",
          "Medicina Interna",
          "Cirurgia",
          "Pediatria",
          "Ginecologia e Obstetrícia",
          "Medicina Familiar",
          "Defesa do Trabalho de Fim de Curso"
        ]
      },
      "Enfermagem": {
        "1º Ano": [
          "Anatomia",
          "Fisiologia",
          "Fundamentos de Enfermagem",
          "Bioquímica",
          "Microbiologia",
          "Inglês",
          "Informática",
          "Ética e Deontologia",
          "Saúde Pública",
          "Psicologia",
          "Histologia"
        ],
        "2º Ano": [
          "Enfermagem Médico-Cirúrgica",
          "Farmacologia",
          "Patologia",
          "Nutrição",
          "Psicologia",
          "Saúde Materno-Infantil",
          "Anatomia",
          "Epidemiologia"
        ],
        "3º Ano": [
          "Saúde Materno-Infantil",
          "Saúde Comunitária",
          "Pediatria",
          "Saúde Mental",
          "Enfermagem de Urgência",
          "Gestão em Enfermagem",
          "Obstetrícia",
          "Geriatria"
        ],
        "4º Ano": [
          "Estágio Profissional",
          "Enfermagem Comunitária",
          "Investigação em Enfermagem",
          "Gestão em Saúde",
          "Trabalho de Fim de Curso",
          "Defesa do Trabalho de Fim de Curso"
        ]
      },
      "Análises Clínicas": {
        "1º Ano": [
          "Anatomia",
          "Bioquímica",
          "Fundamentos de Análises Clínicas",
          "Hematologia I",
          "Biologia Celular",
          "Química",
          "Inglês",
          "Informática",
          "Ética Profissional",
          "Fisiologia",
          "Histologia"
        ],
        "2º Ano": [
          "Microbiologia",
          "Parasitologia",
          "Imunologia",
          "Bioquímica Clínica",
          "Hematologia II",
          "Patologia",
          "Bacteriologia",
          "Virologia"
        ],
        "3º Ano": [
          "Bioquímica Clínica",
          "Hematologia II",
          "Bacteriologia",
          "Virologia",
          "Citologia",
          "Hemoterapia",
          "Saúde Pública",
          "Controlo de Qualidade",
          "Urinálise",
          "Coprologia"
        ],
        "4º Ano": [
          "Estágio Profissional",
          "Controlo de Qualidade",
          "Gestão de Laboratório",
          "Biossegurança",
          "Trabalho de Fim de Curso",
          "Defesa do Trabalho de Fim de Curso"
        ]
      },
      "Saúde Pública": {
        "1º Ano": [
          "Saúde Pública",
          "Anatomia",
          "Bioquímica",
          "Biologia Celular",
          "Informática"
        ],
        "2º Ano": [
          "Epidemiologia",
          "Microbiologia",
          "Parasitologia",
          "Estatística em Saúde",
          "Biostatística"
        ],
        "3º Ano": [
          "Saúde Ambiental",
          "Saneamento Básico",
          "Promoção da Saúde",
          "Gestão em Saúde",
          "Imunologia"
        ],
        "4º Ano": [
          "Vigilância Sanitária",
          "Políticas de Saúde",
          "Estágio Profissional",
          "Trabalho de Fim de Curso"
        ]
      },
      "Ciências Farmacêuticas": {
        "1º Ano": [
          "Anatomia",
          "Química Geral",
          "Biologia",
          "Bioquímica",
          "Botânica Farmacêutica",
          "Inglês",
          "Informática",
          "Fisiologia",
          "Ética Farmacêutica"
        ],
        "2º Ano": [
          "Farmacologia I",
          "Química Farmacêutica",
          "Farmacognosia",
          "Microbiologia",
          "Fisiologia",
          "Bioquímica",
          "Patologia"
        ],
        "3º Ano": [
          "Farmacologia II",
          "Tecnologia Farmacêutica",
          "Farmácia Clínica",
          "Toxicologia",
          "Saúde Pública",
          "Farmacoterapia",
          "Gestão Farmacêutica"
        ],
        "4º Ano": [
          "Estágio Profissional",
          "Gestão Farmacêutica",
          "Atenção Farmacêutica",
          "Trabalho de Fim de Curso",
          "Defesa do Trabalho de Fim de Curso"
        ]
      },
      "Nutrição": {
        "1º Ano": [
          "Anatomia",
          "Bioquímica",
          "Química dos Alimentos",
          "Nutrição Básica",
          "Biologia",
          "Inglês",
          "Informática",
          "Fisiologia"
        ],
        "2º Ano": [
          "Dietética I",
          "Bromatologia",
          "Microbiologia dos Alimentos",
          "Fisiologia",
          "Bioquímica",
          "Nutrição Clínica"
        ],
        "3º Ano": [
          "Dietética II",
          "Nutrição Clínica",
          "Nutrição Comunitária",
          "Higiene Alimentar",
          "Avaliação Nutricional",
          "Tecnologia dos Alimentos"
        ],
        "4º Ano": [
          "Estágio Profissional",
          "Educação Alimentar",
          "Trabalho de Fim de Curso",
          "Defesa do Trabalho de Fim de Curso"
        ]
      },
      "Fisioterapia": {
        "1º Ano": [
          "Anatomia",
          "Fisiologia",
          "Biomecânica",
          "Biologia",
          "Inglês",
          "Informática",
          "Ética Profissional",
          "Histologia",
          "Psicologia"
        ],
        "2º Ano": [
          "Cinesioterapia",
          "Massoterapia",
          "Electroterapia",
          "Patologia",
          "Avaliação Funcional",
          "Termoterapia",
          "Hidroterapia"
        ],
        "3º Ano": [
          "Fisioterapia Respiratória",
          "Fisioterapia Neurológica",
          "Fisioterapia Ortopédica",
          "Fisioterapia Pediátrica",
          "Fisioterapia Geriátrica",
          "Reabilitação"
        ],
        "4º Ano": [
          "Estágio Profissional",
          "Reabilitação",
          "Fisioterapia Desportiva",
          "Investigação",
          "Trabalho de Fim de Curso",
          "Defesa do Trabalho de Fim de Curso"
        ]
      },
      "Medicina Dentária": {
        "1º Ano": [
          "Anatomia Dentária",
          "Biologia Celular",
          "Bioquímica",
          "Histologia e Embriologia",
          "Inglês"
        ],
        "2º Ano": [
          "Fisiologia Oral",
          "Microbiologia",
          "Anatomia da Cabeça e Pescoço",
          "Materiais Dentários",
          "Patologia Geral"
        ],
        "3º Ano": [
          "Dentisteria Operatória",
          "Periodontologia",
          "Radiologia Oral",
          "Farmacologia",
          "Anestesiologia"
        ],
        "4º Ano": [
          "Endodontia",
          "Prótese Dentária",
          "Cirurgia Oral",
          "Ortodontia",
          "Estágio Profissional",
          "Trabalho de Fim de Curso"
        ]
      },
      "Cardiopneumologia": {
        "1º Ano": [
          "Anatomia",
          "Fisiologia",
          "Bioquímica",
          "Biologia Celular",
          "Informática"
        ],
        "2º Ano": [
          "Cardiologia",
          "Pneumologia",
          "Fisiopatologia",
          "Farmacologia",
          "Imagiologia"
        ],
        "3º Ano": [
          "Electrocardiografia",
          "Espirometria e Função Respiratória",
          "Técnicas Cardiopneumológicas",
          "Urgência e Emergência"
        ],
        "4º Ano": [
          "Ecocardiografia",
          "Prova de Esforço",
          "Estágio Profissional",
          "Trabalho de Fim de Curso"
        ]
      },
      "Tecnologias de Saúde": {
        "1º Ano": [
          "Anatomia",
          "Fisiologia",
          "Bioquímica",
          "Biologia Celular",
          "Informática"
        ],
        "2º Ano": [
          "Microbiologia",
          "Hematologia",
          "Imagiologia Médica",
          "Laboratório Clínico"
        ],
        "3º Ano": [
          "Gestão de Serviços de Saúde",
          "Biossegurança",
          "Controlo de Qualidade",
          "Saúde Pública"
        ],
        "4º Ano": [
          "Estágio Profissional",
          "Gestão de Laboratório",
          "Trabalho de Fim de Curso"
        ]
      }
    },
    "Ciências Agrárias": {
      "Medicina Veterinária": {
        "1º Ano": [
          "Anatomia Veterinária",
          "Bioquímica",
          "Biologia Celular",
          "Química Geral",
          "Matemática"
        ],
        "2º Ano": [
          "Fisiologia Veterinária",
          "Microbiologia Veterinária",
          "Parasitologia Veterinária",
          "Genética Animal"
        ],
        "3º Ano": [
          "Patologia Veterinária",
          "Farmacologia Veterinária",
          "Nutrição Animal",
          "Clínica Médica Veterinária"
        ],
        "4º Ano": [
          "Clínica Cirúrgica Veterinária",
          "Medicina Preventiva",
          "Inspecção Sanitária",
          "Estágio Profissional",
          "Trabalho de Fim de Curso"
        ]
      },
      "Engenharia Agronómica": {
        "1º Ano": [
          "Botânica",
          "Química",
          "Biologia",
          "Matemática",
          "Solos"
        ],
        "2º Ano": [
          "Física do Solo",
          "Fisiologia Vegetal",
          "Entomologia",
          "Climatologia"
        ],
        "3º Ano": [
          "Culturas Alimentares",
          "Nutrição Vegetal",
          "Fitopatologia",
          "Irrigação"
        ],
        "4º Ano": [
          "Mecanização Agrícola",
          "Economia Agrária",
          "Estágio Profissional",
          "Trabalho de Fim de Curso"
        ]
      },
      "Engenharia Florestal": {
        "1º Ano": [
          "Botânica Florestal",
          "Química",
          "Biologia",
          "Matemática",
          "Geografia Física"
        ],
        "2º Ano": [
          "Silvicultura",
          "Solos Florestais",
          "Dendrometria",
          "Zoologia"
        ],
        "3º Ano": [
          "Gestão Florestal",
          "Ecologia Florestal",
          "Indústria da Madeira"
        ],
        "4º Ano": [
          "Exploração Florestal",
          "Conservação da Natureza",
          "Estágio Profissional",
          "Trabalho de Fim de Curso"
        ]
      }
    },
    "Ciências Sociais": {
      "Direito": {
        "1º Ano": [
          "Introdução ao Direito",
          "História do Direito",
          "Filosofia do Direito",
          "Língua Portuguesa",
          "Inglês",
          "Sociologia",
          "Ciência Política"
        ],
        "2º Ano": [
          "Direito Civil",
          "Direito Penal",
          "Direito Constitucional",
          "Direito Administrativo",
          "Direito Processual",
          "Economia"
        ],
        "3º Ano": [
          "Direito Comercial",
          "Direito do Trabalho",
          "Direito Processual",
          "Direito Fiscal",
          "Direito Internacional",
          "Direito da Família"
        ],
        "4º Ano": [
          "Estágio Profissional",
          "Prática Jurídica",
          "Direito Ambiental",
          "Trabalho de Fim de Curso",
          "Defesa do Trabalho de Fim de Curso"
        ]
      },
      "Gestão de Empresas": {
        "1º Ano": [
          "Matemática",
          "Economia",
          "Contabilidade Geral",
          "Inglês",
          "Informática",
          "Gestão",
          "Direito Comercial",
          "Psicologia Organizacional"
        ],
        "2º Ano": [
          "Contabilidade Financeira",
          "Marketing",
          "Gestão de Recursos Humanos",
          "Direito Comercial",
          "Estatística",
          "Finanças"
        ],
        "3º Ano": [
          "Gestão Financeira",
          "Auditoria",
          "Empreendedorismo",
          "Gestão Estratégica",
          "Gestão de Projetos",
          "Comportamento Organizacional"
        ],
        "4º Ano": [
          "Estágio Profissional",
          "Projeto Empresarial",
          "Gestão Internacional",
          "Trabalho de Fim de Curso",
          "Defesa do Trabalho de Fim de Curso"
        ]
      },
      "Contabilidade e Finanças": {
        "1º Ano": [
          "Matemática",
          "Economia",
          "Contabilidade Geral",
          "Inglês",
          "Informática",
          "Direito",
          "Gestão"
        ],
        "2º Ano": [
          "Contabilidade Financeira",
          "Fiscalidade",
          "Auditoria",
          "Estatística",
          "Finanças"
        ],
        "3º Ano": [
          "Contabilidade Analítica",
          "Gestão Financeira",
          "Auditoria Avançada",
          "Fiscalidade Avançada",
          "Gestão de Riscos"
        ],
        "4º Ano": [
          "Estágio Profissional",
          "Projeto Final",
          "Trabalho de Fim de Curso",
          "Defesa do Trabalho de Fim de Curso"
        ]
      },
      "Psicologia": {
        "1º Ano": [
          "Introdução à Psicologia",
          "Biologia",
          "Sociologia",
          "Filosofia",
          "Inglês",
          "Estatística",
          "Antropologia"
        ],
        "2º Ano": [
          "Psicologia do Desenvolvimento",
          "Psicologia Social",
          "Psicopatologia",
          "Métodos de Investigação",
          "Psicologia Cognitiva",
          "Neuropsicologia"
        ],
        "3º Ano": [
          "Psicologia Clínica",
          "Psicologia Educacional",
          "Psicologia Organizacional",
          "Avaliação Psicológica",
          "Psicoterapia",
          "Psicologia da Saúde"
        ],
        "4º Ano": [
          "Estágio Profissional",
          "Investigação",
          "Trabalho de Fim de Curso",
          "Defesa do Trabalho de Fim de Curso"
        ]
      },
      "Economia": {
        "1º Ano": [
          "Matemática",
          "Economia",
          "Contabilidade Geral",
          "Inglês",
          "Informática",
          "Gestão",
          "Direito Comercial",
          "Psicologia Organizacional"
        ],
        "2º Ano": [
          "Contabilidade Financeira",
          "Marketing",
          "Gestão de Recursos Humanos",
          "Direito Comercial",
          "Estatística",
          "Finanças"
        ],
        "3º Ano": [
          "Gestão Financeira",
          "Auditoria",
          "Empreendedorismo",
          "Gestão Estratégica",
          "Gestão de Projetos",
          "Comportamento Organizacional"
        ],
        "4º Ano": [
          "Estágio Profissional",
          "Projeto Empresarial",
          "Gestão Internacional",
          "Trabalho de Fim de Curso",
          "Defesa do Trabalho de Fim de Curso"
        ]
      }
    },
    "Humanidades e Artes": {
      "História": {
        "1º Ano": [
          "História de Angola",
          "História de África",
          "Introdução à História",
          "Geografia Humana",
          "Filosofia"
        ],
        "2º Ano": [
          "História Moderna",
          "História Contemporânea",
          "Arqueologia",
          "Antropologia",
          "Língua Portuguesa"
        ],
        "3º Ano": [
          "História de Angola Contemporânea",
          "Ciências Auxiliares da História",
          "Didáctica da História"
        ],
        "4º Ano": [
          "Estágio Pedagógico",
          "Investigação Histórica",
          "Trabalho de Fim de Curso"
        ]
      },
      "Línguas e Literaturas": {
        "1º Ano": [
          "Língua Portuguesa",
          "Literatura Angolana",
          "Linguística Geral",
          "Inglês",
          "História de Angola"
        ],
        "2º Ano": [
          "Literatura Portuguesa",
          "Fonética e Fonologia",
          "Morfossintaxe",
          "Francês"
        ],
        "3º Ano": [
          "Literatura Africana",
          "Semântica",
          "Análise do Discurso",
          "Didáctica de Línguas"
        ],
        "4º Ano": [
          "Estágio Pedagógico",
          "Investigação em Literatura",
          "Trabalho de Fim de Curso"
        ]
      },
      "Artes Visuais": {
        "1º Ano": [
          "Desenho",
          "História das Artes",
          "Pintura",
          "Escultura",
          "Geometria Descritiva"
        ],
        "2º Ano": [
          "Teoria e Prática do Design",
          "Gravura",
          "Fotografia",
          "História da Arte Angolana"
        ],
        "3º Ano": [
          "Técnicas de Expressão Artística",
          "Arte Contemporânea",
          "Curadoria"
        ],
        "4º Ano": [
          "Projecto Artístico Individual",
          "Estágio Profissional",
          "Trabalho de Fim de Curso"
        ]
      }
    }
  }
};;

window.CURRICULO = CURRICULO;

/* Carrega as melhorias (correc\u00e7\u00f5es + Modo Preparat\u00f3rio + cursos extra) sem mexer no index.html */
(function () {
  function c() {
    if (window.__melhLoaded) return;
    window.__melhLoaded = true;
    var s = document.createElement("script");
    s.src = "melhorias.js?v=9";
    document.body.appendChild(s);
  }
  if (document.readyState === "complete") c();
  else window.addEventListener("load", c);
})();
