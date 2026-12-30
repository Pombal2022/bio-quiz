/* melhorias.js - carregar DEPOIS do script principal do index.html. N\u00e3o altera design nem Firebase. */
(function () {
  if (window.__melhoriasOk) return;
  /* Espera at\u00e9 5 s pelo CURRICULO (evita o alerta quando o melhorias.js corre antes do curriculo.js) */
  function iniciar(n) {
    if (typeof CURRICULO === "undefined") {
      if (n < 20) {
        setTimeout(function () {
          iniciar(n + 1);
        }, 250);
        return;
      }
      alert(
        "N\u00e3o foi poss\u00edvel carregar o curriculo.js. Confirma que est\u00e1 na mesma pasta do index.html e actualiza a p\u00e1gina (limpa a cache)."
      );
      return;
    }
    if (window.__melhoriasOk) return;
    window.__melhoriasOk = true;
    corpo();
  }
  /* Se o banco mudou de versão, as cópias antigas guardadas no telemóvel deixam
     de tapar as novas (era isto que fazia desaparecer as imagens do Pré-Escolar
     depois de o aluno ter jogado uma vez). As perguntas criadas no ADM ficam. */
  function limparCacheAntigo() {
    try {
      if (typeof localStorage === "undefined") return;
      var banco = typeof BANCO_APP !== "undefined" && BANCO_APP ? BANCO_APP : [];
      if (!banco.length) return;
      /* a versão do cache muda quando o banco muda de tamanho */
      var ver =
        (typeof APP_VERSAO !== "undefined" ? String(APP_VERSAO) : "") +
        "|" +
        String(banco.length);
      if (localStorage.getItem("brain_cache_ver") === ver) return;
      var idx = {};
      banco.forEach(function (p) {
        var k = String((p && p.pergunta) || "").toLowerCase();
        if (k) idx[k] = 1;
      });
      var cache = [];
      try {
        cache = JSON.parse(localStorage.getItem("brain_cache_perguntas") || "[]");
      } catch (e) {
        cache = [];
      }
      var novo = cache.filter(function (p) {
        return !idx[String((p && p.pergunta) || "").toLowerCase()];
      });
      if (novo.length !== cache.length) {
        try {
          localStorage.setItem("brain_cache_perguntas", JSON.stringify(novo));
        } catch (e) {}
      }
      localStorage.setItem("brain_cache_ver", ver);
    } catch (e) {}
  }

  function corpo() {
    limparCacheAntigo();
    /* 1. Corrigir estrutura: T\u00e9cnico Profissional e II Ciclo Geral estavam um n\u00edvel abaixo do esperado */
    const M = CURRICULO.MED,
      II = M["II Ciclo do Ensino Secund\u00e1rio"];
    if (II && II["Ensino T\u00e9cnico M\u00e9dio Profissional"]) {
      M["Ensino T\u00e9cnico M\u00e9dio Profissional"] =
        II["Ensino T\u00e9cnico M\u00e9dio Profissional"];
      M["II Ciclo do Ensino Secund\u00e1rio"] = II["II Ciclo - Ensino Geral"];
    }

    /* 2. Novos cursos t\u00e9cnicos (MED) */
    const B = {
      "10\u00aa Classe": [
        "L\u00edngua Portuguesa",
        "Matem\u00e1tica",
        "Ingl\u00eas",
        "Educa\u00e7\u00e3o F\u00edsica",
        "Inform\u00e1tica",
        "Empreendedorismo",
      ],
      "11\u00aa Classe": [
        "L\u00edngua Portuguesa",
        "Matem\u00e1tica",
        "Ingl\u00eas",
        "Educa\u00e7\u00e3o F\u00edsica",
        "Filosofia",
        "Empreendedorismo",
      ],
      "12\u00aa Classe": [
        "L\u00edngua Portuguesa",
        "Ingl\u00eas",
        "Educa\u00e7\u00e3o F\u00edsica",
        "Filosofia",
        "Empreendedorismo",
      ],
      "13\u00aa Classe": [
        "Est\u00e1gio Profissional",
        "\u00c9tica Profissional",
        "Empreendedorismo",
      ],
    };
    const T = M["Ensino T\u00e9cnico M\u00e9dio Profissional"];
    const tec = (n, a, b, c, d) => {
      const o = {},
        k = Object.keys(B);
      [a, b, c, d].forEach((x, i) => (o[k[i]] = B[k[i]].concat(x)));
      T[n] = o;
    };
    tec(
      "T\u00e9cnico de Agropecu\u00e1ria",
      ["Bot\u00e2nica", "Qu\u00edmica", "Biologia", "Desenho T\u00e9cnico"],
      ["Agricultura Geral", "Solos", "Zootecnia", "Topografia"],
      [
        "Fruticultura",
        "Horticultura",
        "Sanidade Animal",
        "Mecaniza\u00e7\u00e3o Agr\u00edcola",
      ],
      ["Projecto Agropecu\u00e1rio", "Gest\u00e3o de Explora\u00e7\u00f5es"]
    );
    tec(
      "T\u00e9cnico de Constru\u00e7\u00e3o Civil",
      [
        "F\u00edsica",
        "Desenho T\u00e9cnico",
        "Materiais de Constru\u00e7\u00e3o",
        "Topografia",
      ],
      [
        "Resist\u00eancia dos Materiais",
        "Constru\u00e7\u00e3o I",
        "Estabilidade",
        "Desenho de Constru\u00e7\u00e3o Civil",
      ],
      [
        "Constru\u00e7\u00e3o II",
        "Bet\u00e3o Armado",
        "Instala\u00e7\u00f5es Prediais",
        "Or\u00e7amentos",
      ],
      ["Projecto de Constru\u00e7\u00e3o", "Fiscaliza\u00e7\u00e3o de Obras"]
    );
    tec(
      "T\u00e9cnico de Hotelaria e Turismo",
      [
        "Geografia",
        "Franc\u00eas",
        "T\u00e9cnicas de Restaura\u00e7\u00e3o",
        "Introdu\u00e7\u00e3o ao Turismo",
      ],
      [
        "Gest\u00e3o Hoteleira",
        "Cozinha",
        "Alojamento",
        "Geografia Tur\u00edstica",
      ],
      [
        "Servi\u00e7o de Mesa e Bar",
        "Marketing Tur\u00edstico",
        "Ag\u00eancias de Viagens",
        "Anima\u00e7\u00e3o Tur\u00edstica",
      ],
      ["Projecto Tur\u00edstico", "Gest\u00e3o de Alojamentos"]
    );
    tec(
      "T\u00e9cnico de Forma\u00e7\u00e3o de Professores",
      ["Psicologia", "Pedagogia", "Hist\u00f3ria", "Geografia"],
      [
        "Did\u00e1ctica Geral",
        "Psicologia da Educa\u00e7\u00e3o",
        "Metodologia de L\u00edngua Portuguesa",
        "Metodologia de Matem\u00e1tica",
      ],
      [
        "Metodologia das Ci\u00eancias",
        "Organiza\u00e7\u00e3o Escolar",
        "Avalia\u00e7\u00e3o da Aprendizagem",
        "Pr\u00e1tica Pedag\u00f3gica I",
      ],
      ["Pr\u00e1tica Pedag\u00f3gica II", "Educa\u00e7\u00e3o Inclusiva"]
    );
    tec(
      "T\u00e9cnico de Electr\u00f3nica e Telecomunica\u00e7\u00f5es",
      [
        "F\u00edsica",
        "Electrotecnia",
        "Desenho T\u00e9cnico",
        "Electr\u00f3nica B\u00e1sica",
      ],
      [
        "Electr\u00f3nica Anal\u00f3gica",
        "Electr\u00f3nica Digital",
        "Medidas El\u00e9ctricas",
        "Telecomunica\u00e7\u00f5es I",
      ],
      [
        "Microprocessadores",
        "Telecomunica\u00e7\u00f5es II",
        "Redes",
        "Antenas",
      ],
      ["Projecto Electr\u00f3nico", "Manuten\u00e7\u00e3o de Equipamentos"]
    );
    tec(
      "T\u00e9cnico de Geologia e Minas",
      ["F\u00edsica", "Qu\u00edmica", "Geologia Geral", "Desenho T\u00e9cnico"],
      ["Mineralogia", "Petrografia", "Topografia", "Geologia Estrutural"],
      [
        "Prospec\u00e7\u00e3o Geol\u00f3gica",
        "Lavra de Minas",
        "Hidrogeologia",
        "Cartografia",
      ],
      ["Projecto Geol\u00f3gico", "Seguran\u00e7a Mineira"]
    );
    tec(
      "T\u00e9cnico de Secretariado e Administra\u00e7\u00e3o",
      ["Economia", "Direito", "Dactilografia", "Franc\u00eas"],
      [
        "T\u00e9cnicas de Secretariado",
        "Contabilidade",
        "Comunica\u00e7\u00e3o Empresarial",
        "Arquivo",
      ],
      [
        "Gest\u00e3o Administrativa",
        "Direito Laboral",
        "Rela\u00e7\u00f5es P\u00fablicas",
        "Inform\u00e1tica de Gest\u00e3o",
      ],
      ["Projecto Administrativo", "Gest\u00e3o de Escrit\u00f3rio"]
    );

    /* 3. Novos cursos do Ensino Superior (MESCTI) */
    const F = ["Est\u00e1gio Profissional", "Trabalho de Fim de Curso"];
    const sup = (area, n, a, b, c, d) => {
      (CURRICULO.MESCTI[area] = CURRICULO.MESCTI[area] || {})[n] = {
        "1\u00ba Ano": a,
        "2\u00ba Ano": b,
        "3\u00ba Ano": c,
        "4\u00ba Ano": d.concat(F),
      };
    };
    const EX = "Ci\u00eancias Exatas e Engenharias",
      AG = "Ci\u00eancias Agr\u00e1rias e Naturais";
    sup(
      EX,
      "Matem\u00e1tica",
      [
        "C\u00e1lculo I",
        "\u00c1lgebra Linear",
        "Geometria Anal\u00edtica",
        "L\u00f3gica",
        "Ingl\u00eas",
      ],
      [
        "C\u00e1lculo II",
        "An\u00e1lise Matem\u00e1tica I",
        "\u00c1lgebra",
        "Probabilidades",
        "F\u00edsica Geral",
      ],
      [
        "An\u00e1lise Matem\u00e1tica II",
        "Equa\u00e7\u00f5es Diferenciais",
        "Estat\u00edstica",
        "An\u00e1lise Num\u00e9rica",
        "Topologia",
      ],
      [
        "Did\u00e1ctica da Matem\u00e1tica",
        "Investiga\u00e7\u00e3o Operacional",
      ]
    );
    sup(
      EX,
      "F\u00edsica",
      [
        "C\u00e1lculo I",
        "Mec\u00e2nica",
        "\u00c1lgebra Linear",
        "Qu\u00edmica Geral",
        "Ingl\u00eas",
      ],
      [
        "Electromagnetismo",
        "Termodin\u00e2mica",
        "C\u00e1lculo II",
        "\u00d3ptica",
        "F\u00edsica Moderna",
      ],
      [
        "Mec\u00e2nica Qu\u00e2ntica",
        "F\u00edsica Estat\u00edstica",
        "F\u00edsica Nuclear",
        "M\u00e9todos Matem\u00e1ticos",
      ],
      ["F\u00edsica do Estado S\u00f3lido", "Astrof\u00edsica"]
    );
    sup(
      EX,
      "Qu\u00edmica",
      [
        "Qu\u00edmica Geral",
        "Qu\u00edmica Inorg\u00e2nica",
        "C\u00e1lculo I",
        "F\u00edsica",
        "Ingl\u00eas",
      ],
      [
        "Qu\u00edmica Org\u00e2nica I",
        "Qu\u00edmica Anal\u00edtica",
        "F\u00edsico-Qu\u00edmica I",
        "Bioqu\u00edmica",
      ],
      [
        "Qu\u00edmica Org\u00e2nica II",
        "An\u00e1lise Instrumental",
        "F\u00edsico-Qu\u00edmica II",
        "Qu\u00edmica Ambiental",
      ],
      ["Qu\u00edmica Industrial", "Controlo de Qualidade"]
    );
    sup(
      EX,
      "Engenharia Qu\u00edmica",
      [
        "C\u00e1lculo I",
        "Qu\u00edmica Geral",
        "F\u00edsica I",
        "Desenho T\u00e9cnico",
        "Ingl\u00eas",
      ],
      [
        "Qu\u00edmica Org\u00e2nica",
        "Termodin\u00e2mica",
        "Balan\u00e7os de Massa e Energia",
        "Qu\u00edmica Anal\u00edtica",
      ],
      [
        "Opera\u00e7\u00f5es Unit\u00e1rias",
        "Reactores Qu\u00edmicos",
        "Fen\u00f3menos de Transporte",
        "Processos Industriais",
      ],
      ["Controlo de Processos", "Projecto de F\u00e1bricas"]
    );
    sup(
      EX,
      "Engenharia de Minas",
      [
        "C\u00e1lculo I",
        "Geologia Geral",
        "F\u00edsica I",
        "Desenho T\u00e9cnico",
        "Ingl\u00eas",
      ],
      [
        "Mineralogia",
        "Topografia",
        "Mec\u00e2nica dos Solos",
        "Resist\u00eancia dos Materiais",
      ],
      [
        "Lavra de Minas",
        "Tratamento de Min\u00e9rios",
        "Geotecnia",
        "Ventila\u00e7\u00e3o",
      ],
      ["Seguran\u00e7a Mineira", "Projecto Mineiro"]
    );
    sup(
      EX,
      "Engenharia de Petr\u00f3leos",
      [
        "C\u00e1lculo I",
        "Geologia Geral",
        "Qu\u00edmica Geral",
        "F\u00edsica I",
        "Ingl\u00eas",
      ],
      [
        "Termodin\u00e2mica",
        "Mec\u00e2nica dos Fluidos",
        "Geologia do Petr\u00f3leo",
        "Petrof\u00edsica",
      ],
      [
        "Perfura\u00e7\u00e3o",
        "Engenharia de Reservat\u00f3rios",
        "Produ\u00e7\u00e3o de Petr\u00f3leo",
        "Refina\u00e7\u00e3o",
      ],
      ["Economia do Petr\u00f3leo", "Projecto de Po\u00e7os"]
    );
    sup(
      EX,
      "Engenharia de Telecomunica\u00e7\u00f5es",
      [
        "C\u00e1lculo I",
        "F\u00edsica I",
        "Programa\u00e7\u00e3o I",
        "Circuitos El\u00e9ctricos",
        "Ingl\u00eas",
      ],
      [
        "Electr\u00f3nica",
        "Sinais e Sistemas",
        "Electromagnetismo",
        "Redes de Computadores",
      ],
      [
        "Comunica\u00e7\u00f5es Digitais",
        "Antenas e Propaga\u00e7\u00e3o",
        "Sistemas M\u00f3veis",
        "Fibra \u00d3ptica",
      ],
      [
        "Redes de Nova Gera\u00e7\u00e3o",
        "Projecto de Telecomunica\u00e7\u00f5es",
      ]
    );
    sup(
      EX,
      "Engenharia do Ambiente",
      [
        "C\u00e1lculo I",
        "Qu\u00edmica Geral",
        "Biologia",
        "F\u00edsica",
        "Ingl\u00eas",
      ],
      ["Ecologia", "Hidrologia", "Qu\u00edmica Ambiental", "Microbiologia"],
      [
        "Tratamento de \u00c1guas",
        "Gest\u00e3o de Res\u00edduos",
        "Avalia\u00e7\u00e3o de Impacte Ambiental",
        "Polui\u00e7\u00e3o do Ar",
      ],
      ["Legisla\u00e7\u00e3o Ambiental", "Gest\u00e3o Ambiental"]
    );
    sup(
      EX,
      "Arquitectura",
      [
        "Desenho Arquitect\u00f3nico",
        "Geometria Descritiva",
        "Hist\u00f3ria da Arquitectura",
        "Matem\u00e1tica",
        "Ingl\u00eas",
      ],
      [
        "Projecto de Arquitectura I",
        "Materiais de Constru\u00e7\u00e3o",
        "Topografia",
        "Estruturas",
      ],
      [
        "Projecto de Arquitectura II",
        "Urbanismo",
        "Conforto Ambiental",
        "Instala\u00e7\u00f5es",
      ],
      ["Projecto de Arquitectura III", "Planeamento Urbano"]
    );
    sup(
      EX,
      "Estat\u00edstica",
      [
        "C\u00e1lculo I",
        "\u00c1lgebra Linear",
        "Estat\u00edstica Descritiva",
        "Inform\u00e1tica",
        "Ingl\u00eas",
      ],
      [
        "Probabilidades",
        "Infer\u00eancia Estat\u00edstica",
        "C\u00e1lculo II",
        "Amostragem",
      ],
      [
        "Modelos Lineares",
        "S\u00e9ries Temporais",
        "Estat\u00edstica Computacional",
        "An\u00e1lise Multivariada",
      ],
      ["Demografia", "Bioestat\u00edstica"]
    );
    sup(
      EX,
      "Ci\u00eancias da Computa\u00e7\u00e3o",
      [
        "C\u00e1lculo I",
        "Programa\u00e7\u00e3o I",
        "L\u00f3gica",
        "Arquitectura de Computadores",
        "Ingl\u00eas",
      ],
      [
        "Estruturas de Dados",
        "Algoritmos",
        "Base de Dados",
        "Sistemas Operativos",
      ],
      [
        "Compiladores",
        "Intelig\u00eancia Artificial",
        "Redes",
        "Engenharia de Software",
      ],
      ["Computa\u00e7\u00e3o Gr\u00e1fica", "Seguran\u00e7a Inform\u00e1tica"]
    );
    sup(
      AG,
      "Agronomia",
      [
        "Bot\u00e2nica",
        "Qu\u00edmica Geral",
        "Matem\u00e1tica",
        "F\u00edsica",
        "Ingl\u00eas",
      ],
      ["Fitotecnia", "Solos", "Gen\u00e9tica", "Entomologia"],
      [
        "Fitopatologia",
        "Hidr\u00e1ulica Agr\u00edcola",
        "Zootecnia",
        "Economia Agr\u00e1ria",
      ],
      ["Extens\u00e3o Rural", "Agroind\u00fastria"]
    );
    sup(
      AG,
      "Medicina Veterin\u00e1ria",
      [
        "Anatomia Animal",
        "Bioqu\u00edmica",
        "Biologia Celular",
        "Histologia",
        "Ingl\u00eas",
      ],
      ["Fisiologia Animal", "Gen\u00e9tica", "Microbiologia", "Parasitologia"],
      [
        "Patologia Veterin\u00e1ria",
        "Farmacologia Veterin\u00e1ria",
        "Cl\u00ednica M\u00e9dica",
        "Cirurgia Veterin\u00e1ria",
      ],
      [
        "Sa\u00fade P\u00fablica Veterin\u00e1ria",
        "Reprodu\u00e7\u00e3o Animal",
      ]
    );
    sup(
      AG,
      "Biologia",
      [
        "Biologia Celular",
        "Qu\u00edmica Geral",
        "Matem\u00e1tica",
        "F\u00edsica",
        "Ingl\u00eas",
      ],
      ["Bot\u00e2nica", "Zoologia", "Gen\u00e9tica", "Bioqu\u00edmica"],
      ["Ecologia", "Microbiologia", "Fisiologia Vegetal", "Evolu\u00e7\u00e3o"],
      ["Did\u00e1ctica da Biologia", "Biotecnologia"]
    );
    sup(
      AG,
      "Geologia",
      [
        "Geologia Geral",
        "Mineralogia",
        "C\u00e1lculo I",
        "Qu\u00edmica Geral",
        "Ingl\u00eas",
      ],
      ["Petrologia", "Paleontologia", "Geologia Estrutural", "Topografia"],
      [
        "Geologia de Angola",
        "Hidrogeologia",
        "Geof\u00edsica",
        "Geoqu\u00edmica",
      ],
      ["Geologia Econ\u00f3mica", "Cartografia Geol\u00f3gica"]
    );

    /* 3b. Mais seis cursos do Ensino Superior (MESCTI) */
    const SA = "Ci\u00eancias da Sa\u00fade",
      SO = "Ci\u00eancias Sociais e Humanas";
    sup(
      SA,
      "Radiologia e Imagiologia",
      [
        "Anatomia Humana",
        "Fisiologia",
        "F\u00edsica das Radia\u00e7\u00f5es",
        "Biologia Celular",
        "Ingl\u00eas",
      ],
      [
        "T\u00e9cnicas Radiol\u00f3gicas I",
        "Anatomia Radiol\u00f3gica",
        "Patologia Geral",
        "Protec\u00e7\u00e3o Radiol\u00f3gica",
        "Inform\u00e1tica M\u00e9dica",
      ],
      [
        "T\u00e9cnicas Radiol\u00f3gicas II",
        "Tomografia Computorizada",
        "Ecografia",
        "Resson\u00e2ncia Magn\u00e9tica",
        "Radioterapia",
      ],
      [
        "Medicina Nuclear",
        "Gest\u00e3o de Servi\u00e7os de Imagiologia",
        "\u00c9tica e Deontologia Profissional",
      ]
    );
    (CURRICULO.MESCTI[SA] = CURRICULO.MESCTI[SA] || {})[
      "Medicina Dent\u00e1ria"
    ] = {
      "1\u00ba Ano": [
        "Anatomia Dent\u00e1ria",
        "Biologia Celular",
        "Bioqu\u00edmica",
        "Histologia e Embriologia",
        "Ingl\u00eas",
      ],
      "2\u00ba Ano": [
        "Fisiologia Oral",
        "Microbiologia",
        "Anatomia da Cabe\u00e7a e Pesco\u00e7o",
        "Materiais Dent\u00e1rios",
        "Patologia Geral",
      ],
      "3\u00ba Ano": [
        "Dentisteria Operat\u00f3ria",
        "Periodontologia",
        "Radiologia Dent\u00e1ria",
        "Farmacologia",
        "Anestesiologia Dent\u00e1ria",
      ],
      "4\u00ba Ano": [
        "Endodontia",
        "Pr\u00f3tese Dent\u00e1ria",
        "Cirurgia Oral",
        "Odontopediatria",
        "Ortodontia",
      ],
      "5\u00ba Ano": [
        "Cl\u00ednica Integrada",
        "Sa\u00fade Oral Comunit\u00e1ria",
        "Implantologia",
        "Deontologia e \u00c9tica",
        "Est\u00e1gio Profissional",
        "Trabalho de Fim de Curso",
      ],
    };
    sup(
      SA,
      "Optometria",
      [
        "Anatomia do Olho",
        "F\u00edsica \u00d3ptica",
        "Fisiologia Visual",
        "Biologia Celular",
        "Ingl\u00eas",
      ],
      [
        "\u00d3ptica Geom\u00e9trica",
        "Patologia Ocular",
        "Refrac\u00e7\u00e3o",
        "Instrumentos Optom\u00e9tricos",
        "Farmacologia Ocular",
      ],
      [
        "Contactologia",
        "Vis\u00e3o Binocular",
        "Baixa Vis\u00e3o",
        "Optometria Cl\u00ednica I",
        "Sa\u00fade P\u00fablica Ocular",
      ],
      [
        "Optometria Pedi\u00e1trica",
        "Optometria Cl\u00ednica II",
        "Gest\u00e3o de Gabinete de Optometria",
      ]
    );
    sup(
      SO,
      "Economia",
      [
        "Introdu\u00e7\u00e3o \u00e0 Economia",
        "Microeconomia I",
        "Matem\u00e1tica I",
        "Contabilidade Geral",
        "Ingl\u00eas",
      ],
      [
        "Microeconomia II",
        "Macroeconomia I",
        "Estat\u00edstica",
        "Matem\u00e1tica II",
        "Economia de Angola",
      ],
      [
        "Macroeconomia II",
        "Econometria",
        "Economia Internacional",
        "Finan\u00e7as P\u00fablicas",
        "Economia Monet\u00e1ria",
      ],
      [
        "Desenvolvimento Econ\u00f3mico",
        "An\u00e1lise de Projectos",
        "Economia do Petr\u00f3leo",
      ]
    );
    sup(
      SO,
      "Ci\u00eancias da Educa\u00e7\u00e3o",
      [
        "Introdu\u00e7\u00e3o \u00e0s Ci\u00eancias da Educa\u00e7\u00e3o",
        "Psicologia da Educa\u00e7\u00e3o",
        "Sociologia da Educa\u00e7\u00e3o",
        "Filosofia da Educa\u00e7\u00e3o",
        "Ingl\u00eas",
      ],
      [
        "Did\u00e1ctica Geral",
        "Pedagogia",
        "Metodologia de Investiga\u00e7\u00e3o",
        "Estat\u00edstica Aplicada \u00e0 Educa\u00e7\u00e3o",
        "Desenvolvimento Curricular",
      ],
      [
        "Avalia\u00e7\u00e3o Educacional",
        "Administra\u00e7\u00e3o Escolar",
        "Tecnologias Educativas",
        "Orienta\u00e7\u00e3o Educativa",
        "Educa\u00e7\u00e3o Especial",
      ],
      [
        "Supervis\u00e3o Pedag\u00f3gica",
        "Planifica\u00e7\u00e3o Educativa",
        "Legisla\u00e7\u00e3o Educativa",
      ]
    );
    sup(
      SO,
      "Comunica\u00e7\u00e3o Social",
      [
        "Teoria da Comunica\u00e7\u00e3o",
        "Introdu\u00e7\u00e3o ao Jornalismo",
        "L\u00edngua Portuguesa",
        "Sociologia",
        "Ingl\u00eas",
      ],
      [
        "Redac\u00e7\u00e3o Jornal\u00edstica",
        "Fotojornalismo",
        "T\u00e9cnicas de Entrevista",
        "Comunica\u00e7\u00e3o Institucional",
        "\u00c9tica e Deontologia",
      ],
      [
        "Jornalismo Radiof\u00f3nico",
        "Jornalismo Televisivo",
        "Jornalismo Online",
        "Rela\u00e7\u00f5es P\u00fablicas",
        "Publicidade e Marketing",
      ],
      [
        "Produ\u00e7\u00e3o Multim\u00e9dia",
        "Direito da Comunica\u00e7\u00e3o",
        "Assessoria de Imprensa",
      ]
    );

    /* 3c. Curr\u00edculo oficial (PDF): t\u00e9cnicos em falta, Ci\u00eancias Agr\u00e1rias e Naturais e Ci\u00eancias da Educa\u00e7\u00e3o */
    (function () {
      const TEC = CURRICULO.MED["Ensino T\u00e9cnico M\u00e9dio Profissional"];
      const T = {
        /* Análises Clínicas: proposta ITS Luanda 2022 (Scribd 564602604).
           Só as alterações explícitas do texto; as classes ambíguas da OCR
           mantêm-se como em curriculo.js. Os tempos semanais ficam apenas
           documentados aqui, porque a estrutura do aplicativo guarda nomes. */
        "T\u00e9cnico de An\u00e1lises Cl\u00ednicas": {
          "10\u00aa Classe": [
            "L\u00edngua Portuguesa",
            "Matem\u00e1tica",
            "Qu\u00edmica Geral",
            "F\u00edsica",
            "Biologia",
            "Ingl\u00eas",
            "Educa\u00e7\u00e3o F\u00edsica",
            "Educa\u00e7\u00e3o Moral e C\u00edvica",
            "Inform\u00e1tica",
            "Empreendedorismo",
            "Anatomia e Fisiologia Humana",
            "Histologia",
            "T\u00e9cnicas de Laborat\u00f3rio",
            "Hematologia I",
            "Qu\u00edmica Cl\u00ednica",
            "Biosseguran\u00e7a",
            "Introdu\u00e7\u00e3o \u00e0 Profiss\u00e3o, \u00c9tica e Deontologia",
            "Forma\u00e7\u00e3o de Atitudes Integradoras",
          ],
          "11\u00aa Classe": [
            "L\u00edngua Portuguesa",
            "Matem\u00e1tica",
            "Qu\u00edmica Org\u00e2nica",
            "Biologia",
            "Ingl\u00eas",
            "Educa\u00e7\u00e3o F\u00edsica",
            "Filosofia",
            "Inform\u00e1tica",
            "Empreendedorismo",
            "Anatomia e Fisiologia Humana",
            "Hematologia II",
            "Coprologia",
            "Microbiologia Cl\u00ednica I",
            "Imunologia",
            "Bioqu\u00edmica",
            "Bacteriologia",
            "Micologia",
            "Introdu\u00e7\u00e3o \u00e0 Profiss\u00e3o, \u00c9tica e Deontologia",
          ],
          "12\u00aa Classe": [
            "L\u00edngua Portuguesa",
            "Ingl\u00eas",
            "Educa\u00e7\u00e3o F\u00edsica",
            "Filosofia",
            "Empreendedorismo",
            "Inform\u00e1tica",
            "Urin\u00e1lise",
            "Parasitologia",
            "Bioqu\u00edmica Cl\u00ednica",
            "Bacteriologia",
            "Micologia",
            "Virologia",
            "Citologia",
            "Hemoterapia",
            "Controlo de Qualidade",
            "Introdu\u00e7\u00e3o \u00e0 Profiss\u00e3o, \u00c9tica e Deontologia",
            "Sa\u00fade P\u00fablica",
            "Microbiologia Cl\u00ednica II",
            "Informa\u00e7\u00e3o, Educa\u00e7\u00e3o e Comunica\u00e7\u00e3o",
          ],
          "13\u00aa Classe": [
            "Est\u00e1gio Curricular",
            "T\u00e9cnicas de Laborat\u00f3rio Avan\u00e7adas",
            "Controlo de Qualidade",
            "Biosseguran\u00e7a",
            "Introdu\u00e7\u00e3o \u00e0 Profiss\u00e3o, \u00c9tica e Deontologia",
            "Empreendedorismo",
            "Gest\u00e3o em An\u00e1lises Cl\u00ednicas",
            "Sa\u00fade P\u00fablica",
            "Trabalho de Fim de Curso",
            "Projecto Tecnol\u00f3gico",
          ],
        },
        "T\u00e9cnico de Agropecu\u00e1ria": {
          "10\u00aa Classe": [
            "L\u00edngua Portuguesa",
            "Matem\u00e1tica",
            "Biologia",
            "Qu\u00edmica",
            "F\u00edsica",
            "Ingl\u00eas",
            "Educa\u00e7\u00e3o F\u00edsica",
            "Educa\u00e7\u00e3o Moral e C\u00edvica",
            "Inform\u00e1tica",
            "Empreendedorismo",
            "Agricultura Geral",
            "Zootecnia Geral",
            "Bot\u00e2nica Agr\u00edcola",
            "Solos e Fertilidade",
            "\u00c9tica Profissional",
          ],
          "11\u00aa Classe": [
            "L\u00edngua Portuguesa",
            "Matem\u00e1tica",
            "Biologia",
            "Ingl\u00eas",
            "Educa\u00e7\u00e3o F\u00edsica",
            "Filosofia",
            "Inform\u00e1tica",
            "Empreendedorismo",
            "Produ\u00e7\u00e3o Vegetal",
            "Produ\u00e7\u00e3o Animal",
            "Sanidade Vegetal",
            "Sanidade Animal",
            "Irriga\u00e7\u00e3o e Drenagem",
            "Mecaniza\u00e7\u00e3o Agr\u00edcola",
            "\u00c9tica Profissional",
          ],
          "12\u00aa Classe": [
            "L\u00edngua Portuguesa",
            "Ingl\u00eas",
            "Educa\u00e7\u00e3o F\u00edsica",
            "Filosofia",
            "Empreendedorismo",
            "Inform\u00e1tica",
            "Culturas Alimentares",
            "Culturas Industriais",
            "Bovinocultura",
            "Avicultura",
            "Suinocultura",
            "Gest\u00e3o de Explora\u00e7\u00f5es Agr\u00edcolas",
            "Agroind\u00fastria",
            "Conserva\u00e7\u00e3o de Produtos Agr\u00edcolas",
            "\u00c9tica Profissional",
          ],
          "13\u00aa Classe": [
            "Est\u00e1gio Profissional",
            "Projeto de Produ\u00e7\u00e3o Agropecu\u00e1ria",
            "Gest\u00e3o de Explora\u00e7\u00e3o Agr\u00edcola",
            "\u00c9tica Profissional",
            "Empreendedorismo",
            "Trabalho de Fim de Curso",
          ],
        },
        "T\u00e9cnico de Constru\u00e7\u00e3o Civil": {
          "10\u00aa Classe": [
            "L\u00edngua Portuguesa",
            "Matem\u00e1tica",
            "F\u00edsica",
            "Qu\u00edmica",
            "Ingl\u00eas",
            "Educa\u00e7\u00e3o F\u00edsica",
            "Educa\u00e7\u00e3o Moral e C\u00edvica",
            "Inform\u00e1tica",
            "Empreendedorismo",
            "Desenho T\u00e9cnico",
            "Materiais de Constru\u00e7\u00e3o",
            "Geometria Descritiva",
            "\u00c9tica Profissional",
          ],
          "11\u00aa Classe": [
            "L\u00edngua Portuguesa",
            "Matem\u00e1tica",
            "F\u00edsica",
            "Ingl\u00eas",
            "Educa\u00e7\u00e3o F\u00edsica",
            "Filosofia",
            "Inform\u00e1tica",
            "Empreendedorismo",
            "Topografia",
            "Resist\u00eancia dos Materiais",
            "Mec\u00e2nica dos Solos",
            "Constru\u00e7\u00e3o de Edif\u00edcios",
            "Desenho de Constru\u00e7\u00e3o Civil",
            "\u00c9tica Profissional",
          ],
          "12\u00aa Classe": [
            "L\u00edngua Portuguesa",
            "Ingl\u00eas",
            "Educa\u00e7\u00e3o F\u00edsica",
            "Filosofia",
            "Empreendedorismo",
            "Inform\u00e1tica",
            "Bet\u00e3o Armado",
            "Estruturas",
            "Hidr\u00e1ulica e Saneamento",
            "Vias de Comunica\u00e7\u00e3o",
            "Gest\u00e3o de Obras",
            "Or\u00e7amenta\u00e7\u00e3o e Medi\u00e7\u00f5es",
            "Seguran\u00e7a em Obra",
            "\u00c9tica Profissional",
          ],
          "13\u00aa Classe": [
            "Est\u00e1gio Profissional",
            "Projeto de Constru\u00e7\u00e3o Civil",
            "Gest\u00e3o de Obras",
            "\u00c9tica Profissional",
            "Empreendedorismo",
            "Trabalho de Fim de Curso",
          ],
        },
        "T\u00e9cnico de Hotelaria e Turismo": {
          "10\u00aa Classe": [
            "L\u00edngua Portuguesa",
            "Matem\u00e1tica",
            "Ingl\u00eas",
            "Franc\u00eas",
            "Educa\u00e7\u00e3o F\u00edsica",
            "Educa\u00e7\u00e3o Moral e C\u00edvica",
            "Inform\u00e1tica",
            "Empreendedorismo",
            "Geografia",
            "Hist\u00f3ria",
            "Introdu\u00e7\u00e3o ao Turismo",
            "Introdu\u00e7\u00e3o \u00e0 Hotelaria",
            "\u00c9tica Profissional",
          ],
          "11\u00aa Classe": [
            "L\u00edngua Portuguesa",
            "Ingl\u00eas",
            "Franc\u00eas",
            "Educa\u00e7\u00e3o F\u00edsica",
            "Filosofia",
            "Inform\u00e1tica",
            "Empreendedorismo",
            "Economia",
            "T\u00e9cnicas de Rece\u00e7\u00e3o e Alojamento",
            "Servi\u00e7o de Restaurante e Bar",
            "Cozinha e Pastelaria",
            "Marketing Tur\u00edstico",
            "\u00c9tica Profissional",
          ],
          "12\u00aa Classe": [
            "L\u00edngua Portuguesa",
            "Ingl\u00eas",
            "Franc\u00eas",
            "Educa\u00e7\u00e3o F\u00edsica",
            "Filosofia",
            "Empreendedorismo",
            "Inform\u00e1tica",
            "Gest\u00e3o Hoteleira",
            "Ag\u00eancias de Viagens e Turismo",
            "Organiza\u00e7\u00e3o de Eventos",
            "Higiene e Seguran\u00e7a Alimentar",
            "Legisla\u00e7\u00e3o Tur\u00edstica",
            "Rela\u00e7\u00f5es P\u00fablicas",
            "\u00c9tica Profissional",
          ],
          "13\u00aa Classe": [
            "Est\u00e1gio Profissional",
            "Pr\u00e1tica Hoteleira",
            "Gest\u00e3o de Eventos",
            "\u00c9tica Profissional",
            "Empreendedorismo",
            "Trabalho de Fim de Curso",
          ],
        },
        "T\u00e9cnico de Forma\u00e7\u00e3o de Professores": {
          "10\u00aa Classe": [
            "L\u00edngua Portuguesa",
            "Matem\u00e1tica",
            "Ingl\u00eas",
            "Educa\u00e7\u00e3o F\u00edsica",
            "Educa\u00e7\u00e3o Moral e C\u00edvica",
            "Inform\u00e1tica",
            "Empreendedorismo",
            "Psicologia Geral",
            "Pedagogia Geral",
            "Filosofia da Educa\u00e7\u00e3o",
            "Sociologia da Educa\u00e7\u00e3o",
            "Express\u00e3o Musical",
            "Express\u00e3o Pl\u00e1stica",
            "\u00c9tica Profissional",
          ],
          "11\u00aa Classe": [
            "L\u00edngua Portuguesa",
            "Matem\u00e1tica",
            "Ingl\u00eas",
            "Educa\u00e7\u00e3o F\u00edsica",
            "Filosofia",
            "Inform\u00e1tica",
            "Empreendedorismo",
            "Did\u00e1tica Geral",
            "Psicologia do Desenvolvimento",
            "Metodologias de Ensino",
            "Hist\u00f3ria da Educa\u00e7\u00e3o",
            "Pr\u00e1tica Pedag\u00f3gica I",
            "\u00c9tica Profissional",
          ],
          "12\u00aa Classe": [
            "L\u00edngua Portuguesa",
            "Ingl\u00eas",
            "Educa\u00e7\u00e3o F\u00edsica",
            "Filosofia",
            "Empreendedorismo",
            "Inform\u00e1tica",
            "Did\u00e1tica Espec\u00edfica - L\u00edngua Portuguesa",
            "Did\u00e1tica Espec\u00edfica - Matem\u00e1tica",
            "Did\u00e1tica Espec\u00edfica - Estudo do Meio",
            "Gest\u00e3o Escolar",
            "Educa\u00e7\u00e3o Especial e Inclusiva",
            "Pr\u00e1tica Pedag\u00f3gica II",
            "\u00c9tica Profissional",
          ],
          "13\u00aa Classe": [
            "Est\u00e1gio Pedag\u00f3gico",
            "Pr\u00e1tica Pedag\u00f3gica Supervisionada",
            "Semin\u00e1rio Pedag\u00f3gico",
            "\u00c9tica Profissional",
            "Empreendedorismo",
            "Trabalho de Fim de Curso",
          ],
        },
        "T\u00e9cnico de Electr\u00f3nica e Telecomunica\u00e7\u00f5es": {
          "10\u00aa Classe": [
            "L\u00edngua Portuguesa",
            "Matem\u00e1tica",
            "F\u00edsica",
            "Qu\u00edmica",
            "Ingl\u00eas",
            "Educa\u00e7\u00e3o F\u00edsica",
            "Educa\u00e7\u00e3o Moral e C\u00edvica",
            "Inform\u00e1tica",
            "Empreendedorismo",
            "Electrotecnia",
            "Desenho T\u00e9cnico",
            "Eletr\u00f3nica B\u00e1sica",
            "\u00c9tica Profissional",
          ],
          "11\u00aa Classe": [
            "L\u00edngua Portuguesa",
            "Matem\u00e1tica",
            "F\u00edsica",
            "Ingl\u00eas",
            "Educa\u00e7\u00e3o F\u00edsica",
            "Filosofia",
            "Inform\u00e1tica",
            "Empreendedorismo",
            "Eletr\u00f3nica Anal\u00f3gica",
            "Eletr\u00f3nica Digital",
            "Sistemas Digitais",
            "Circuitos El\u00e9tricos",
            "Pr\u00e1ticas Oficinais",
            "\u00c9tica Profissional",
          ],
          "12\u00aa Classe": [
            "L\u00edngua Portuguesa",
            "Ingl\u00eas",
            "Educa\u00e7\u00e3o F\u00edsica",
            "Filosofia",
            "Empreendedorismo",
            "Inform\u00e1tica",
            "Microcontroladores",
            "Automa\u00e7\u00e3o e Instrumenta\u00e7\u00e3o",
            "Telecomunica\u00e7\u00f5es",
            "Redes de Telecomunica\u00e7\u00f5es",
            "Antenas e Propaga\u00e7\u00e3o",
            "Manuten\u00e7\u00e3o de Equipamentos",
            "\u00c9tica Profissional",
          ],
          "13\u00aa Classe": [
            "Est\u00e1gio Profissional",
            "Projeto Tecnol\u00f3gico",
            "Telecomunica\u00e7\u00f5es Avan\u00e7adas",
            "\u00c9tica Profissional",
            "Empreendedorismo",
            "Trabalho de Fim de Curso",
          ],
        },
        "T\u00e9cnico de Geologia e Minas": {
          "10\u00aa Classe": [
            "L\u00edngua Portuguesa",
            "Matem\u00e1tica",
            "F\u00edsica",
            "Qu\u00edmica",
            "Biologia",
            "Geografia",
            "Ingl\u00eas",
            "Educa\u00e7\u00e3o F\u00edsica",
            "Educa\u00e7\u00e3o Moral e C\u00edvica",
            "Inform\u00e1tica",
            "Empreendedorismo",
            "Geologia Geral",
            "Desenho T\u00e9cnico",
            "\u00c9tica Profissional",
          ],
          "11\u00aa Classe": [
            "L\u00edngua Portuguesa",
            "Matem\u00e1tica",
            "F\u00edsica",
            "Ingl\u00eas",
            "Educa\u00e7\u00e3o F\u00edsica",
            "Filosofia",
            "Inform\u00e1tica",
            "Empreendedorismo",
            "Mineralogia",
            "Petrologia",
            "Topografia Mineira",
            "Prospec\u00e7\u00e3o Mineira",
            "Geologia de Angola",
            "\u00c9tica Profissional",
          ],
          "12\u00aa Classe": [
            "L\u00edngua Portuguesa",
            "Ingl\u00eas",
            "Educa\u00e7\u00e3o F\u00edsica",
            "Filosofia",
            "Empreendedorismo",
            "Inform\u00e1tica",
            "Explora\u00e7\u00e3o Mineira",
            "Tratamento de Min\u00e9rios",
            "Hidrogeologia",
            "Geologia Ambiental",
            "Seguran\u00e7a Mineira",
            "Legisla\u00e7\u00e3o Mineira",
            "\u00c9tica Profissional",
          ],
          "13\u00aa Classe": [
            "Est\u00e1gio Profissional",
            "Projeto Mineiro",
            "Explora\u00e7\u00e3o Mineira Avan\u00e7ada",
            "\u00c9tica Profissional",
            "Empreendedorismo",
            "Trabalho de Fim de Curso",
          ],
        },
        "T\u00e9cnico de Secretariado e Administra\u00e7\u00e3o": {
          "10\u00aa Classe": [
            "L\u00edngua Portuguesa",
            "Matem\u00e1tica",
            "Ingl\u00eas",
            "Franc\u00eas",
            "Educa\u00e7\u00e3o F\u00edsica",
            "Educa\u00e7\u00e3o Moral e C\u00edvica",
            "Inform\u00e1tica",
            "Empreendedorismo",
            "Economia",
            "Direito",
            "Introdu\u00e7\u00e3o \u00e0 Administra\u00e7\u00e3o",
            "Comunica\u00e7\u00e3o Empresarial",
            "\u00c9tica Profissional",
          ],
          "11\u00aa Classe": [
            "L\u00edngua Portuguesa",
            "Matem\u00e1tica",
            "Ingl\u00eas",
            "Franc\u00eas",
            "Educa\u00e7\u00e3o F\u00edsica",
            "Filosofia",
            "Inform\u00e1tica",
            "Empreendedorismo",
            "T\u00e9cnicas de Secretariado",
            "Gest\u00e3o Documental e Arquivo",
            "Contabilidade Geral",
            "Atendimento ao P\u00fablico",
            "\u00c9tica Profissional",
          ],
          "12\u00aa Classe": [
            "L\u00edngua Portuguesa",
            "Ingl\u00eas",
            "Franc\u00eas",
            "Educa\u00e7\u00e3o F\u00edsica",
            "Filosofia",
            "Empreendedorismo",
            "Inform\u00e1tica",
            "Gest\u00e3o Administrativa",
            "Organiza\u00e7\u00e3o de Eventos",
            "Protocolo e Rela\u00e7\u00f5es P\u00fablicas",
            "Dactilografia e Processamento de Texto",
            "Legisla\u00e7\u00e3o Laboral",
            "\u00c9tica Profissional",
          ],
          "13\u00aa Classe": [
            "Est\u00e1gio Profissional",
            "Pr\u00e1tica de Secretariado",
            "Gest\u00e3o de Gabinete",
            "\u00c9tica Profissional",
            "Empreendedorismo",
            "Trabalho de Fim de Curso",
          ],
        },
      };
      Object.keys(T).forEach((k) => {
        TEC[k] = T[k];
      });
      const AGR = "Ci\u00eancias Agr\u00e1rias e Naturais",
        EDU = "Ci\u00eancias da Educa\u00e7\u00e3o";
      const AGC = {
        "Engenharia Agron\u00f3mica": {
          "1\u00ba Ano": [
            "Matem\u00e1tica",
            "F\u00edsica",
            "Qu\u00edmica",
            "Biologia",
            "Bot\u00e2nica",
            "Ingl\u00eas",
            "Inform\u00e1tica",
            "Introdu\u00e7\u00e3o \u00e0 Agronomia",
            "Solos",
          ],
          "2\u00ba Ano": [
            "Fisiologia Vegetal",
            "Climatologia",
            "Pedologia",
            "Gen\u00e9tica",
            "Estat\u00edstica",
            "Irriga\u00e7\u00e3o e Drenagem",
            "Entomologia Agr\u00edcola",
            "Fitopatologia",
          ],
          "3\u00ba Ano": [
            "Produ\u00e7\u00e3o Vegetal",
            "Produ\u00e7\u00e3o Animal",
            "Mecaniza\u00e7\u00e3o Agr\u00edcola",
            "Economia Agr\u00e1ria",
            "Gest\u00e3o Agr\u00edcola",
            "Agroind\u00fastria",
            "Conserva\u00e7\u00e3o do Solo e \u00c1gua",
          ],
          "4\u00ba Ano": [
            "Est\u00e1gio Profissional",
            "Projeto Agron\u00f3mico",
            "Empreendedorismo Agr\u00edcola",
            "Trabalho de Fim de Curso",
            "Defesa do Trabalho de Fim de Curso",
          ],
        },
        "Engenharia Florestal": {
          "1\u00ba Ano": [
            "Matem\u00e1tica",
            "Biologia",
            "Bot\u00e2nica",
            "Qu\u00edmica",
            "F\u00edsica",
            "Ingl\u00eas",
            "Inform\u00e1tica",
            "Ecologia",
          ],
          "2\u00ba Ano": [
            "Dendrologia",
            "Solos Florestais",
            "Climatologia",
            "Silvicultura",
            "Zoologia Florestal",
            "Topografia",
          ],
          "3\u00ba Ano": [
            "Maneio Florestal",
            "Invent\u00e1rio Florestal",
            "Conserva\u00e7\u00e3o da Natureza",
            "Tecnologia da Madeira",
            "Legisla\u00e7\u00e3o Florestal",
            "Gest\u00e3o de \u00c1reas Protegidas",
          ],
          "4\u00ba Ano": [
            "Est\u00e1gio Profissional",
            "Projeto Florestal",
            "Trabalho de Fim de Curso",
            "Defesa do Trabalho de Fim de Curso",
          ],
        },
        "Medicina Veterin\u00e1ria": {
          "1\u00ba Ano": [
            "Anatomia Animal",
            "Fisiologia Animal",
            "Bioqu\u00edmica",
            "Histologia",
            "Biologia",
            "Qu\u00edmica",
            "Ingl\u00eas",
            "Inform\u00e1tica",
          ],
          "2\u00ba Ano": [
            "Microbiologia",
            "Parasitologia",
            "Patologia Animal",
            "Gen\u00e9tica Animal",
            "Nutri\u00e7\u00e3o Animal",
            "Farmacologia Veterin\u00e1ria",
          ],
          "3\u00ba Ano": [
            "Cl\u00ednica M\u00e9dica Veterin\u00e1ria",
            "Cirurgia Veterin\u00e1ria",
            "Reprodu\u00e7\u00e3o Animal",
            "Zootecnia",
            "Epidemiologia Veterin\u00e1ria",
            "Sa\u00fade P\u00fablica Veterin\u00e1ria",
          ],
          "4\u00ba Ano": [
            "Cl\u00ednica de Pequenos Animais",
            "Cl\u00ednica de Grandes Animais",
            "Inspe\u00e7\u00e3o Sanit\u00e1ria",
            "Tecnologia de Produtos de Origem Animal",
            "Gest\u00e3o de Explora\u00e7\u00f5es Pecu\u00e1rias",
          ],
          "5\u00ba Ano": [
            "Est\u00e1gio Profissional",
            "Internato Veterin\u00e1rio",
            "Trabalho de Fim de Curso",
            "Defesa do Trabalho de Fim de Curso",
          ],
        },
        "Engenharia Ambiental": {
          "1\u00ba Ano": [
            "Matem\u00e1tica",
            "F\u00edsica",
            "Qu\u00edmica",
            "Biologia",
            "Geologia",
            "Ingl\u00eas",
            "Inform\u00e1tica",
            "Ecologia",
          ],
          "2\u00ba Ano": [
            "Qu\u00edmica Ambiental",
            "Microbiologia Ambiental",
            "Hidrologia",
            "Qualidade da \u00c1gua",
            "Gest\u00e3o de Res\u00edduos",
            "Legisla\u00e7\u00e3o Ambiental",
          ],
          "3\u00ba Ano": [
            "Avalia\u00e7\u00e3o de Impacto Ambiental",
            "Tratamento de \u00c1guas Residuais",
            "Controlo da Polui\u00e7\u00e3o",
            "Educa\u00e7\u00e3o Ambiental",
            "Gest\u00e3o Ambiental",
            "Energias Renov\u00e1veis",
          ],
          "4\u00ba Ano": [
            "Est\u00e1gio Profissional",
            "Projeto Ambiental",
            "Trabalho de Fim de Curso",
            "Defesa do Trabalho de Fim de Curso",
          ],
        },
        "Biologia Marinha": {
          "1\u00ba Ano": [
            "Biologia",
            "Qu\u00edmica",
            "F\u00edsica",
            "Matem\u00e1tica",
            "Oceanografia Geral",
            "Ingl\u00eas",
            "Inform\u00e1tica",
          ],
          "2\u00ba Ano": [
            "Ecologia Marinha",
            "Ictiologia",
            "Bot\u00e2nica Marinha",
            "Zoologia Marinha",
            "Qu\u00edmica da \u00c1gua do Mar",
            "Estat\u00edstica",
          ],
          "3\u00ba Ano": [
            "Aquicultura",
            "Gest\u00e3o de Recursos Marinhos",
            "Tecnologia do Pescado",
            "Polui\u00e7\u00e3o Marinha",
            "Legisla\u00e7\u00e3o Marinha",
          ],
          "4\u00ba Ano": [
            "Est\u00e1gio Profissional",
            "Projeto de Biologia Marinha",
            "Trabalho de Fim de Curso",
            "Defesa do Trabalho de Fim de Curso",
          ],
        },
        "Aquicultura / Engenharia de Pescas": {
          "1\u00ba Ano": [
            "Biologia",
            "Qu\u00edmica",
            "F\u00edsica",
            "Matem\u00e1tica",
            "Introdu\u00e7\u00e3o \u00e0 Aquicultura",
            "Ingl\u00eas",
            "Inform\u00e1tica",
          ],
          "2\u00ba Ano": [
            "Ictiologia",
            "Nutri\u00e7\u00e3o de Peixes",
            "Reprodu\u00e7\u00e3o de Peixes",
            "Qualidade da \u00c1gua",
            "Microbiologia Aqu\u00e1tica",
          ],
          "3\u00ba Ano": [
            "Sistemas de Produ\u00e7\u00e3o Aqu\u00edcola",
            "Gest\u00e3o de Pescas",
            "Tecnologia de Processamento de Pescado",
            "Economia Pesqueira",
            "Legisla\u00e7\u00e3o Pesqueira",
          ],
          "4\u00ba Ano": [
            "Est\u00e1gio Profissional",
            "Projeto Aqu\u00edcola",
            "Trabalho de Fim de Curso",
            "Defesa do Trabalho de Fim de Curso",
          ],
        },
        "Tecnologia Alimentar": {
          "1\u00ba Ano": [
            "Matem\u00e1tica",
            "Qu\u00edmica",
            "Biologia",
            "F\u00edsica",
            "Bioqu\u00edmica",
            "Ingl\u00eas",
            "Inform\u00e1tica",
          ],
          "2\u00ba Ano": [
            "Microbiologia dos Alimentos",
            "Qu\u00edmica dos Alimentos",
            "Bromatologia",
            "Higiene Alimentar",
            "Tecnologia de Frutas e Hort\u00edcolas",
          ],
          "3\u00ba Ano": [
            "Tecnologia de Carnes",
            "Tecnologia de Latic\u00ednios",
            "Tecnologia de Cereais",
            "Controlo de Qualidade Alimentar",
            "Legisla\u00e7\u00e3o Alimentar",
          ],
          "4\u00ba Ano": [
            "Est\u00e1gio Profissional",
            "Projeto Alimentar",
            "Trabalho de Fim de Curso",
            "Defesa do Trabalho de Fim de Curso",
          ],
        },
      };
      CURRICULO.MESCTI[AGR] = CURRICULO.MESCTI[AGR] || {};
      Object.keys(AGC).forEach((k) => {
        CURRICULO.MESCTI[AGR][k] = AGC[k];
      });
      CURRICULO.MESCTI[EDU] = {
        "Ensino Prim\u00e1rio": {
          "1\u00ba Ano": [
            "L\u00edngua Portuguesa",
            "Matem\u00e1tica",
            "Psicologia Geral",
            "Pedagogia Geral",
            "Filosofia da Educa\u00e7\u00e3o",
            "Sociologia da Educa\u00e7\u00e3o",
            "Hist\u00f3ria da Educa\u00e7\u00e3o",
            "Ingl\u00eas",
            "Inform\u00e1tica",
            "Express\u00e3o Musical",
            "Express\u00e3o Pl\u00e1stica",
          ],
          "2\u00ba Ano": [
            "Did\u00e1tica Geral",
            "Psicologia do Desenvolvimento",
            "Metodologias de Ensino Prim\u00e1rio",
            "L\u00edngua Portuguesa - Did\u00e1tica",
            "Matem\u00e1tica - Did\u00e1tica",
            "Estudo do Meio - Did\u00e1tica",
            "Educa\u00e7\u00e3o Moral e C\u00edvica - Did\u00e1tica",
            "Pr\u00e1tica Pedag\u00f3gica I",
            "Estat\u00edstica Aplicada \u00e0 Educa\u00e7\u00e3o",
          ],
          "3\u00ba Ano": [
            "Did\u00e1tica Espec\u00edfica - L\u00edngua Portuguesa",
            "Did\u00e1tica Espec\u00edfica - Matem\u00e1tica",
            "Did\u00e1tica Espec\u00edfica - Estudo do Meio",
            "Did\u00e1tica Espec\u00edfica - Ci\u00eancias da Natureza",
            "Gest\u00e3o Escolar e Administra\u00e7\u00e3o Educativa",
            "Educa\u00e7\u00e3o Especial e Inclusiva",
            "Avalia\u00e7\u00e3o das Aprendizagens",
            "Pr\u00e1tica Pedag\u00f3gica II",
          ],
          "4\u00ba Ano": [
            "Est\u00e1gio Pedag\u00f3gico Supervisionado",
            "Semin\u00e1rio Pedag\u00f3gico",
            "Investiga\u00e7\u00e3o Educacional",
            "Trabalho de Fim de Curso",
            "Defesa do Trabalho de Fim de Curso",
          ],
        },
        "Magist\u00e9rio Prim\u00e1rio": {
          "1\u00ba Ano": [
            "L\u00edngua Portuguesa",
            "Matem\u00e1tica",
            "Psicologia da Educa\u00e7\u00e3o",
            "Pedagogia",
            "Filosofia da Educa\u00e7\u00e3o",
            "Sociologia da Educa\u00e7\u00e3o",
            "Ingl\u00eas",
            "Inform\u00e1tica",
            "Express\u00e3o Musical e Dram\u00e1tica",
            "Express\u00e3o Pl\u00e1stica e Motora",
          ],
          "2\u00ba Ano": [
            "Did\u00e1tica Geral",
            "Psicologia da Aprendizagem",
            "Metodologia do Ensino Prim\u00e1rio",
            "L\u00edngua Portuguesa no Ensino Prim\u00e1rio",
            "Matem\u00e1tica no Ensino Prim\u00e1rio",
            "Estudo do Meio no Ensino Prim\u00e1rio",
            "Pr\u00e1tica Pedag\u00f3gica I",
          ],
          "3\u00ba Ano": [
            "Did\u00e1tica da L\u00edngua Portuguesa",
            "Did\u00e1tica da Matem\u00e1tica",
            "Did\u00e1tica do Estudo do Meio",
            "Did\u00e1tica da Educa\u00e7\u00e3o Moral e C\u00edvica",
            "Educa\u00e7\u00e3o Inclusiva",
            "Gest\u00e3o da Sala de Aula",
            "Pr\u00e1tica Pedag\u00f3gica II",
          ],
          "4\u00ba Ano": [
            "Est\u00e1gio Pedag\u00f3gico",
            "Investiga\u00e7\u00e3o em Educa\u00e7\u00e3o",
            "Trabalho de Fim de Curso",
            "Defesa do Trabalho de Fim de Curso",
          ],
        },
        "Ensino da Biologia": {
          "1\u00ba Ano": [
            "Biologia Geral",
            "Qu\u00edmica Geral",
            "F\u00edsica Geral",
            "Matem\u00e1tica",
            "L\u00edngua Portuguesa",
            "Ingl\u00eas",
            "Inform\u00e1tica",
            "Psicologia Geral",
            "Pedagogia Geral",
            "Filosofia da Educa\u00e7\u00e3o",
          ],
          "2\u00ba Ano": [
            "Bot\u00e2nica",
            "Zoologia",
            "Gen\u00e9tica",
            "Microbiologia",
            "Anatomia e Fisiologia Humana",
            "Did\u00e1tica Geral",
            "Psicologia do Desenvolvimento",
            "M\u00e9todos de Investiga\u00e7\u00e3o",
          ],
          "3\u00ba Ano": [
            "Ecologia",
            "Biologia Celular e Molecular",
            "Did\u00e1tica da Biologia",
            "Pr\u00e1tica Pedag\u00f3gica I",
            "Avalia\u00e7\u00e3o das Aprendizagens",
            "Educa\u00e7\u00e3o Ambiental",
            "Bioqu\u00edmica",
          ],
          "4\u00ba Ano": [
            "Est\u00e1gio Pedag\u00f3gico",
            "Pr\u00e1tica Pedag\u00f3gica II",
            "Investiga\u00e7\u00e3o Educacional",
            "Trabalho de Fim de Curso",
            "Defesa do Trabalho de Fim de Curso",
          ],
        },
        "Ensino da Matem\u00e1tica": {
          "1\u00ba Ano": [
            "Matem\u00e1tica I - \u00c1lgebra",
            "Matem\u00e1tica II - An\u00e1lise",
            "Geometria",
            "F\u00edsica Geral",
            "L\u00edngua Portuguesa",
            "Ingl\u00eas",
            "Inform\u00e1tica",
            "Psicologia Geral",
            "Pedagogia Geral",
            "Filosofia da Educa\u00e7\u00e3o",
          ],
          "2\u00ba Ano": [
            "\u00c1lgebra Linear",
            "An\u00e1lise Matem\u00e1tica",
            "Estat\u00edstica",
            "Probabilidades",
            "Did\u00e1tica Geral",
            "Psicologia do Desenvolvimento",
            "L\u00f3gica Matem\u00e1tica",
            "Geometria Anal\u00edtica",
          ],
          "3\u00ba Ano": [
            "Did\u00e1tica da Matem\u00e1tica",
            "Hist\u00f3ria da Matem\u00e1tica",
            "Matem\u00e1tica Aplicada",
            "Pr\u00e1tica Pedag\u00f3gica I",
            "Avalia\u00e7\u00e3o das Aprendizagens",
            "Tecnologias no Ensino da Matem\u00e1tica",
          ],
          "4\u00ba Ano": [
            "Est\u00e1gio Pedag\u00f3gico",
            "Pr\u00e1tica Pedag\u00f3gica II",
            "Investiga\u00e7\u00e3o Educacional",
            "Trabalho de Fim de Curso",
            "Defesa do Trabalho de Fim de Curso",
          ],
        },
        "Ensino da F\u00edsica": {
          "1\u00ba Ano": [
            "F\u00edsica Geral I - Mec\u00e2nica",
            "Matem\u00e1tica I",
            "Qu\u00edmica Geral",
            "L\u00edngua Portuguesa",
            "Ingl\u00eas",
            "Inform\u00e1tica",
            "Psicologia Geral",
            "Pedagogia Geral",
            "Filosofia da Educa\u00e7\u00e3o",
          ],
          "2\u00ba Ano": [
            "F\u00edsica II - Termodin\u00e2mica e Ondas",
            "F\u00edsica III - Eletricidade e Magnetismo",
            "\u00c1lgebra Linear",
            "An\u00e1lise Matem\u00e1tica",
            "Did\u00e1tica Geral",
            "Psicologia do Desenvolvimento",
            "Laborat\u00f3rio de F\u00edsica",
          ],
          "3\u00ba Ano": [
            "F\u00edsica Moderna",
            "\u00d3ptica",
            "Did\u00e1tica da F\u00edsica",
            "Pr\u00e1tica Pedag\u00f3gica I",
            "Avalia\u00e7\u00e3o das Aprendizagens",
            "F\u00edsica Experimental",
          ],
          "4\u00ba Ano": [
            "Est\u00e1gio Pedag\u00f3gico",
            "Pr\u00e1tica Pedag\u00f3gica II",
            "Investiga\u00e7\u00e3o Educacional",
            "Trabalho de Fim de Curso",
            "Defesa do Trabalho de Fim de Curso",
          ],
        },
        "Ensino da Qu\u00edmica": {
          "1\u00ba Ano": [
            "Qu\u00edmica Geral",
            "F\u00edsica Geral",
            "Matem\u00e1tica",
            "Biologia Geral",
            "L\u00edngua Portuguesa",
            "Ingl\u00eas",
            "Inform\u00e1tica",
            "Psicologia Geral",
            "Pedagogia Geral",
          ],
          "2\u00ba Ano": [
            "Qu\u00edmica Org\u00e2nica",
            "Qu\u00edmica Inorg\u00e2nica",
            "Qu\u00edmica Anal\u00edtica",
            "F\u00edsico-Qu\u00edmica",
            "Did\u00e1tica Geral",
            "Psicologia do Desenvolvimento",
            "Laborat\u00f3rio de Qu\u00edmica",
          ],
          "3\u00ba Ano": [
            "Bioqu\u00edmica",
            "Qu\u00edmica Ambiental",
            "Did\u00e1tica da Qu\u00edmica",
            "Pr\u00e1tica Pedag\u00f3gica I",
            "Avalia\u00e7\u00e3o das Aprendizagens",
            "Qu\u00edmica Industrial",
          ],
          "4\u00ba Ano": [
            "Est\u00e1gio Pedag\u00f3gico",
            "Pr\u00e1tica Pedag\u00f3gica II",
            "Investiga\u00e7\u00e3o Educacional",
            "Trabalho de Fim de Curso",
            "Defesa do Trabalho de Fim de Curso",
          ],
        },
        "Ensino da Geografia": {
          "1\u00ba Ano": [
            "Geografia F\u00edsica",
            "Geografia Humana",
            "Hist\u00f3ria Geral",
            "L\u00edngua Portuguesa",
            "Ingl\u00eas",
            "Inform\u00e1tica",
            "Psicologia Geral",
            "Pedagogia Geral",
            "Filosofia da Educa\u00e7\u00e3o",
            "Sociologia",
          ],
          "2\u00ba Ano": [
            "Cartografia",
            "Geologia",
            "Climatologia",
            "Geografia de Angola",
            "Did\u00e1tica Geral",
            "Psicologia do Desenvolvimento",
            "Estat\u00edstica",
          ],
          "3\u00ba Ano": [
            "Geografia Econ\u00f3mica",
            "Geografia Urbana e Rural",
            "Did\u00e1tica da Geografia",
            "Pr\u00e1tica Pedag\u00f3gica I",
            "Avalia\u00e7\u00e3o das Aprendizagens",
            "Educa\u00e7\u00e3o Ambiental",
          ],
          "4\u00ba Ano": [
            "Est\u00e1gio Pedag\u00f3gico",
            "Pr\u00e1tica Pedag\u00f3gica II",
            "Investiga\u00e7\u00e3o Educacional",
            "Trabalho de Fim de Curso",
            "Defesa do Trabalho de Fim de Curso",
          ],
        },
        "Ensino da Hist\u00f3ria": {
          "1\u00ba Ano": [
            "Hist\u00f3ria Geral",
            "Hist\u00f3ria de \u00c1frica",
            "Hist\u00f3ria de Angola",
            "L\u00edngua Portuguesa",
            "Ingl\u00eas",
            "Inform\u00e1tica",
            "Psicologia Geral",
            "Pedagogia Geral",
            "Filosofia da Educa\u00e7\u00e3o",
            "Sociologia",
          ],
          "2\u00ba Ano": [
            "Hist\u00f3ria Antiga e Medieval",
            "Hist\u00f3ria Moderna e Contempor\u00e2nea",
            "Hist\u00f3ria de Angola II",
            "Antropologia",
            "Did\u00e1tica Geral",
            "Psicologia do Desenvolvimento",
          ],
          "3\u00ba Ano": [
            "Did\u00e1tica da Hist\u00f3ria",
            "Historiografia",
            "Pr\u00e1tica Pedag\u00f3gica I",
            "Avalia\u00e7\u00e3o das Aprendizagens",
            "Patrim\u00f3nio Cultural",
          ],
          "4\u00ba Ano": [
            "Est\u00e1gio Pedag\u00f3gico",
            "Pr\u00e1tica Pedag\u00f3gica II",
            "Investiga\u00e7\u00e3o Educacional",
            "Trabalho de Fim de Curso",
            "Defesa do Trabalho de Fim de Curso",
          ],
        },
        "Ensino da L\u00edngua Portuguesa": {
          "1\u00ba Ano": [
            "L\u00edngua Portuguesa I - Gram\u00e1tica",
            "Literatura Portuguesa",
            "Literatura Angolana",
            "Lingu\u00edstica Geral",
            "Ingl\u00eas",
            "Inform\u00e1tica",
            "Psicologia Geral",
            "Pedagogia Geral",
            "Filosofia da Educa\u00e7\u00e3o",
          ],
          "2\u00ba Ano": [
            "L\u00edngua Portuguesa II - Sintaxe e Sem\u00e2ntica",
            "Literatura Africana",
            "Literatura Brasileira",
            "Did\u00e1tica Geral",
            "Psicologia do Desenvolvimento",
            "Metodologia de Investiga\u00e7\u00e3o",
          ],
          "3\u00ba Ano": [
            "Did\u00e1tica da L\u00edngua Portuguesa",
            "Pr\u00e1tica Pedag\u00f3gica I",
            "Avalia\u00e7\u00e3o das Aprendizagens",
            "Escrita Criativa e Express\u00e3o Oral",
            "Sociolingu\u00edstica",
          ],
          "4\u00ba Ano": [
            "Est\u00e1gio Pedag\u00f3gico",
            "Pr\u00e1tica Pedag\u00f3gica II",
            "Investiga\u00e7\u00e3o Educacional",
            "Trabalho de Fim de Curso",
            "Defesa do Trabalho de Fim de Curso",
          ],
        },
        "Ensino do Ingl\u00eas": {
          "1\u00ba Ano": [
            "Ingl\u00eas I - Gram\u00e1tica e Conversa\u00e7\u00e3o",
            "L\u00edngua Portuguesa",
            "Lingu\u00edstica Geral",
            "Literatura Inglesa",
            "Psicologia Geral",
            "Pedagogia Geral",
            "Filosofia da Educa\u00e7\u00e3o",
            "Inform\u00e1tica",
          ],
          "2\u00ba Ano": [
            "Ingl\u00eas II - Gram\u00e1tica Avan\u00e7ada",
            "Fon\u00e9tica e Fonologia",
            "Did\u00e1tica Geral",
            "Psicologia do Desenvolvimento",
            "Literatura Americana",
          ],
          "3\u00ba Ano": [
            "Did\u00e1tica do Ingl\u00eas",
            "Tradu\u00e7\u00e3o",
            "Pr\u00e1tica Pedag\u00f3gica I",
            "Avalia\u00e7\u00e3o das Aprendizagens",
            "Cultura Anglo-Sax\u00f3nica",
          ],
          "4\u00ba Ano": [
            "Est\u00e1gio Pedag\u00f3gico",
            "Pr\u00e1tica Pedag\u00f3gica II",
            "Investiga\u00e7\u00e3o Educacional",
            "Trabalho de Fim de Curso",
            "Defesa do Trabalho de Fim de Curso",
          ],
        },
        "Ensino da Educa\u00e7\u00e3o F\u00edsica": {
          "1\u00ba Ano": [
            "Anatomia",
            "Fisiologia",
            "Psicologia Geral",
            "Pedagogia Geral",
            "Filosofia da Educa\u00e7\u00e3o",
            "L\u00edngua Portuguesa",
            "Ingl\u00eas",
            "Inform\u00e1tica",
            "Teoria da Educa\u00e7\u00e3o F\u00edsica",
          ],
          "2\u00ba Ano": [
            "Biomec\u00e2nica",
            "Did\u00e1tica Geral",
            "Psicologia do Desenvolvimento",
            "Atletismo",
            "Gin\u00e1stica",
            "Jogos Desportivos Coletivos - Futebol, Basquetebol, Andebol, Voleibol",
          ],
          "3\u00ba Ano": [
            "Did\u00e1tica da Educa\u00e7\u00e3o F\u00edsica",
            "Fisiologia do Exerc\u00edcio",
            "Nutri\u00e7\u00e3o Desportiva",
            "Pr\u00e1tica Pedag\u00f3gica I",
            "Avalia\u00e7\u00e3o das Aprendizagens",
            "Gest\u00e3o Desportiva",
          ],
          "4\u00ba Ano": [
            "Est\u00e1gio Pedag\u00f3gico",
            "Pr\u00e1tica Pedag\u00f3gica II",
            "Investiga\u00e7\u00e3o Educacional",
            "Trabalho de Fim de Curso",
            "Defesa do Trabalho de Fim de Curso",
          ],
        },
      };
    })();

    /* 4. Modo Preparat\u00f3rio: exames gerados a partir do pr\u00f3prio curr\u00edculo (acompanha qualquer altera\u00e7\u00e3o ao curriculo.js) */
    const NAO = [
      "Educa\u00e7\u00e3o F\u00edsica",
      "Educa\u00e7\u00e3o Musical",
      "Educa\u00e7\u00e3o Manual e Pl\u00e1stica",
      "Educa\u00e7\u00e3o Visual e Pl\u00e1stica",
      "Educa\u00e7\u00e3o Moral e C\u00edvica",
      "Empreendedorismo",
      "Inform\u00e1tica",
      "Est\u00e1gio Profissional",
      "Trabalho de Fim de Curso",
      "Projeto Final",
      "\u00c9tica Profissional",
    ];
    const P = [];
    const addEx = (nome, niv, cur, cla) => {
      try {
        const l = CURRICULO.MED[niv][cur][cla].filter((x) => !NAO.includes(x));
        if (l.length) P.push({ nome, min: "MED", niv, cur, cla, dis: l });
      } catch (e) {}
    };
    Object.keys(M["Ensino Prim\u00e1rio"]).forEach((c) =>
      addEx(
        "Exame Nacional - 6\u00aa Classe",
        "Ensino Prim\u00e1rio",
        c,
        "6\u00aa Classe"
      )
    );
    Object.keys(M["I Ciclo do Ensino Secund\u00e1rio"]).forEach((c) =>
      addEx(
        "Exame Nacional - 9\u00aa Classe",
        "I Ciclo do Ensino Secund\u00e1rio",
        c,
        "9\u00aa Classe"
      )
    );
    Object.keys(M["II Ciclo do Ensino Secund\u00e1rio"]).forEach((c) =>
      addEx(
        "Exame 12\u00aa / Acesso ao Superior - " +
          c.replace("Ensino Geral - ", ""),
        "II Ciclo do Ensino Secund\u00e1rio",
        c,
        "12\u00aa Classe"
      )
    );
    Object.keys(M["Ensino T\u00e9cnico M\u00e9dio Profissional"]).forEach((c) =>
      addEx(
        "Exame Final - " + c,
        "Ensino T\u00e9cnico M\u00e9dio Profissional",
        c,
        "12\u00aa Classe"
      )
    );
    /* Preparat\u00f3rio do Ensino Superior (MESCTI): um por curso, com todas as disciplinas dos anos do curso */
    Object.keys(CURRICULO.MESCTI).forEach((niv) =>
      Object.keys(CURRICULO.MESCTI[niv]).forEach((cur) => {
        const todas = [];
        Object.values(CURRICULO.MESCTI[niv][cur]).forEach((ano) =>
          ano.forEach((d) => {
            if (
              !NAO.includes(d) &&
              !todas.includes(d) &&
              !/^(Defesa|Est\u00e1gio|Trabalho de Fim|Projeto|Internato|Semin\u00e1rio)/.test(
                d
              )
            )
              todas.push(d);
          })
        );
        if (todas.length)
          P.push({
            nome: "Preparat\u00f3rio Superior - " + cur,
            min: "MESCTI",
            niv: niv,
            cur: cur,
            cla: "",
            dis: todas,
          });
      })
    );
    P.push({
      nome: "Concurso P\u00fablico MINSA (Sa\u00fade)",
      dis: ["BIOMED / MINSA"],
    });
    window.PREPARATORIO = P;

    /* 5. Cart\u00e3o do Modo Preparat\u00f3rio (usa as classes visuais que j\u00e1 existem) */
    const ref = [...document.querySelectorAll("#telaPraticar .card")].pop();
    const c = document.createElement("div");
    c.className = "card";
    c.innerHTML =
      '<h3>\ud83c\udfaf Modo Preparat\u00f3rio</h3><label>Exame</label><select id="selExame"></select><label>Disciplina</label><select id="selPrepDisc"></select><label>N\u00edvel de dificuldade</label><select id="selPrepNivel"><option value="">Todos os n\u00edveis</option><option>F\u00e1cil</option><option>M\u00e9dio</option><option>Dif\u00edcil</option><option>Muito Dif\u00edcil</option></select><button class="purple" onclick="comecarPrep()">\ud83c\udfaf COME\u00c7AR PREPARAT\u00d3RIO - 25 PERGUNTAS</button>';
    ref.after(c);
    const sx = document.getElementById("selExame"),
      sd = document.getElementById("selPrepDisc");
    const grupos = {};
    P.forEach((e, i) => {
      const g =
        e.min === "MESCTI"
          ? "MESCTI - Ensino Superior"
          : e.min === "MED"
          ? "MED - Ensino Geral e T\u00e9cnico"
          : "MINSA - Concurso P\u00fablico";
      if (!grupos[g]) {
        grupos[g] = document.createElement("optgroup");
        grupos[g].label = g;
        sx.appendChild(grupos[g]);
      }
      const o = document.createElement("option");
      o.value = i;
      o.textContent = e.nome;
      grupos[g].appendChild(o);
    });
    function prepDisc() {
      const e = P[sx.value];
      sd.innerHTML =
        '<option value="*">\ud83d\udcdd Simulado - todas as disciplinas</option>';
      e.dis.forEach((d) => {
        const o = document.createElement("option");
        o.value = d;
        o.textContent = d;
        sd.appendChild(o);
      });
    }
    sx.onchange = prepDisc;
    prepDisc();
    window.comecarPrep = async function () {
      const e = P[sx.value],
        d = sd.value,
        f = { ministerio: e.min, nivel: e.niv, curso: e.cur, classe: e.cla };
      const selN = document.getElementById("selPrepNivel");
      if (selN && selN.value) f.dificuldade = selN.value;
      disciplinaAtual = d === "*" ? e.nome : d;
      if (d === "*") {
        let l = e.dis.slice();
        if (l.length > 10) {
          const r = Math.floor(Date.now() / 86400000) % l.length;
          l = l.slice(r).concat(l.slice(0, r));
        }
        f.disciplinas = l.slice(0, 10);
      } else f.disciplina = d;
      await carregarDoFirebase(f);
    };

    /* 6. Correc\u00e7\u00f5es de erros */
    // 6a. Separadores do ADM (chamavam 'add' em vez de 'Add' e davam erro)
    const _tab = mostrarTabADM;
    mostrarTabADM = (t) => _tab(t.charAt(0).toUpperCase() + t.slice(1));
    // 6b. Sair do quiz ao usar o menu de baixo
    const _ir = irPara;
    irPara = (t) => {
      ["telaQuiz", "telaFim"].forEach((i) =>
        document.getElementById(i).classList.add("hide")
      );
      _ir(t);
    };
    // 6c. Carregar perguntas: mensagens vis\u00edveis, perguntas aleat\u00f3rias (n\u00e3o sempre as 25 primeiras), suporta v\u00e1rias disciplinas
    /* Nível de dificuldade (Fácil, Médio, Difícil, Muito Difícil) para TODAS as classes.
       Sem nível escolhido = todas as perguntas, como antes. Perguntas sem campo
       dificuldade contam como Médio. "Super Difícil" (valor antigo) = Muito Difícil. */
    const normNivel = (x) => {
      if (x === "Super Dif\u00edcil") return "Muito Dif\u00edcil";
      return x || "M\u00e9dio";
    };
    carregarDoFirebase = async function (f) {
      const st = document.getElementById("status"),
        ds = f.disciplinas || [f.disciplina];
      const nivelF = f.dificuldade ? normNivel(f.dificuldade) : "";
      const doNivel = (p) => !nivelF || normNivel(p.dificuldade) === nivelF;
      const say = (m) => {
        st.innerText = m;
        if (document.getElementById("telaPraticar").classList.contains("hide"))
          irPara("praticar");
      };
      const iniciar = (l) => {
        perguntas = l
          .slice()
          .sort(() => Math.random() - 0.5)
          .slice(0, 25);
        indice = 0;
        acertos = 0;
        [
          "telaHome",
          "telaPraticar",
          "telaDesafios",
          "telaRanking",
          "telaPerfil",
        ].forEach((i) => document.getElementById(i).classList.add("hide"));
        document.getElementById("telaQuiz").classList.remove("hide");
        mostrarPergunta();
        /* Aviso honesto: nível com menos de 25 perguntas nesta disciplina */
        if (nivelF && perguntas.length < 25)
          st.innerText =
            "S\u00f3 h\u00e1 " + perguntas.length + " perguntas de n\u00edvel " + nivelF + " nesta disciplina.";
        else if (!/offline/.test(st.innerText || "")) st.innerText = "";
      };
      /* As perguntas ficam guardadas no telem\u00f3vel do aluno. S\u00f3 se vai ao Firebase na 1.\u00aa vez, 1x por semana, ou quando o ADM avisa que h\u00e1 perguntas novas. */
      const SEMANA = 7 * 86400000,
        key = [f.ministerio, f.nivel, f.curso, f.classe, ds.join("+")]
          .map((x) => x || "")
          .join("|");
      const sync = () => {
        try {
          return JSON.parse(localStorage.getItem("brain_sync_v1") || "{}");
        } catch (e) {
          return {};
        }
      };
      const marcar = (n) => {
        const s = sync();
        s[key] = { t: Date.now(), n: n };
        try {
          localStorage.setItem("brain_sync_v1", JSON.stringify(s));
        } catch (e) {}
      };
      const doCaminho = (p) =>
        ds.includes(p.disciplina) &&
        ["ministerio", "nivel", "curso", "classe"].every(
          (k) => !f[k] || !p[k] || p[k] === f[k]
        );
      const buscar = async () => {
        let q = db.collection("perguntas");
        ["ministerio", "nivel", "curso", "classe"].forEach((k) => {
          if (f[k]) q = q.where(k, "==", f[k]);
        });
        q = q.where("disciplina", "in", ds.slice(0, 10));
        const s = await q.limit(100).get();
        const l = [];
        s.forEach((d) => l.push({ id: d.id, ...d.data() }));
        return l;
      };
      /* Banco do app: entra já, para funcionar mesmo sem net/Firestore. */
      let local = getCachePerguntas().filter(doCaminho).filter(doNivel);
      try {
        if (typeof perguntasDoBancoApp === "function") {
          const banco = perguntasDoBancoApp({
            ministerio: f.ministerio,
            nivel: f.nivel,
            curso: f.curso,
            classe: f.classe,
            disciplina: ds[0],
            dificuldade: nivelF || undefined,
          });
          if (banco.length) {
            const vistos = {};
            local.forEach((p) => {
              vistos[String(p.pergunta).toLowerCase()] = 1;
            });
            /* o banco vem ordenado: 1.º a disciplina escolhida, depois revisão */
            for (const p of banco) {
              if (local.length >= 25) break;
              const k = String(p.pergunta).toLowerCase();
              if (vistos[k]) continue;
              vistos[k] = 1;
              local.push(p);
            }
          }
        }
      } catch (e) {}
      /* O banco é a versão de referência: se a cópia guardada (cache/ Firebase)
         não tiver imagem, vai buscá-la ao banco. Sem isto, as imagens do
         Pré-Escolar desapareciam quando havia uma cópia antiga da pergunta. */
      try {
        if (typeof BANCO_APP !== "undefined" && BANCO_APP && BANCO_APP.length) {
          const idxBanco = {};
          BANCO_APP.forEach((b) => {
            const k = String((b && b.pergunta) || "").toLowerCase();
            if (k && !idxBanco[k]) idxBanco[k] = b;
          });
          local.forEach((q) => {
            const b = idxBanco[String((q && q.pergunta) || "").toLowerCase()];
            if (!b) return;
            if (!q.imagem && b.imagem) q.imagem = b.imagem;
            if (!q.opcoesImagens && b.opcoesImagens) q.opcoesImagens = b.opcoesImagens;
            if (!q.explicacao && b.explicacao) q.explicacao = b.explicacao;
            if (!q.dificuldade && b.dificuldade) q.dificuldade = b.dificuldade;
          });
        }
      } catch (e2) {}
      const e = sync()[key],
        fresco = !!(e && e.t > Date.now() - SEMANA);
      const vazio = () =>
        say(
          "\u26a0\ufe0f Ainda n\u00e3o h\u00e1 perguntas " +
            (nivelF ? "de n\u00edvel " + nivelF + " " : "") +
            "para " +
            ds.join(", ") +
            ". " +
            (nivelF ? "Experimenta outro n\u00edvel ou \u201cTodos os n\u00edveis\u201d. " : "") +
            "Adiciona no ADM (3 toques no topo)."
        );
      if (fresco && e.n === 0 && !local.length) {
        vazio();
        return;
      }
      const preciso = fresco ? Math.min(25, e.n || 0) : 25;
      if (local.length && local.length >= preciso) {
        iniciar(local);
        if (!fresco && navigator.onLine)
          buscar()
            .then((l) => {
              setCachePerguntas(l);
              marcar(l.length);
            })
            .catch(() => {});
        return;
      }
      st.innerText = "A carregar...";
      if (navigator.onLine) {
        try {
          const l = await buscar();
          marcar(l.length);
          const lf = l.filter(doNivel);
          if (lf.length) {
            setCachePerguntas(l);
            st.innerText = "";
            iniciar(lf);
            return;
          }
        } catch (err) {}
      }
      if (!local.length) {
        if (navigator.onLine) vazio();
        else
          say(
            "\ud83d\udcf4 Offline e sem perguntas guardadas. Liga a net 1 vez."
          );
        return;
      }
      st.innerText = "\ud83d\udcf4 A jogar offline.";
      iniciar(local);
    };
    // 6d. Seguran\u00e7a XSS: nomes de utilizadores eram inseridos como HTML
    const esc = (s) =>
      String(s == null ? "" : s).replace(
        /[&<>"']/g,
        (x) =>
          ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;",
          }[x])
      );
    carregarRanking = async function () {
      const d = document.getElementById("listaRanking");
      d.innerHTML = "A carregar...";
      if (!navigator.onLine) {
        d.innerHTML = "\ud83d\udcf4 Offline. Ranking precisa de net.";
        return;
      }
      try {
        const s = await db
          .collection("usuarios")
          .orderBy("estrelas", "desc")
          .limit(10)
          .get();
        if (s.empty) {
          d.innerHTML = "Ainda n\u00e3o h\u00e1 jogadores. S\u00ea o primeiro!";
          return;
        }
        let h = "",
          p = 1;
        s.forEach((x) => {
          const u = x.data();
          h += `<p>${p++}. ${esc(u.nome || "Visitante")} - ${ Number(u.estrelas) || 0 } \u2b50 - XP ${Number(u.xp) || 0}</p>`;
        });
        d.innerHTML = h;
      } catch (e) {
        d.textContent = "Erro: " + e.message;
      }
    };
    listarUtilizadores = async function () {
      const d = document.getElementById("listaUsers");
      d.innerHTML = "A carregar...";
      if (!navigator.onLine) {
        d.innerHTML = "\ud83d\udcf4 Offline. Precisa de net.";
        return;
      }
      try {
        const s = await db
          .collection("usuarios")
          .orderBy("estrelas", "desc")
          .limit(30)
          .get();
        if (s.empty) {
          d.innerHTML = "Nenhum utilizador.";
          return;
        }
        let h = "";
        s.forEach((x) => {
          const u = x.data();
          h += `<div class="itemPerg"><b>${esc(u.nome || "Visitante")}</b> - ${ Number(u.estrelas) || 0 } \u2b50 - XP ${ Number(u.xp) || 0 } <button class="small red" data-id="${esc( x.id )}" onclick="removerUtilizador(this.dataset.id)">Remover / Bloquear</button></div>`;
        });
        d.innerHTML = h;
      } catch (e) {
        d.textContent = "Erro: " + e.message;
      }
    };
    const _sn = salvarNome;
    salvarNome = function () {
      const i = document.getElementById("inputNome");
      i.value = i.value
        .replace(/[<>&"']/g, "")
        .trim()
        .slice(0, 30);
      return _sn();
    };
    // 6e. Resgatar c\u00f3digo: agora \u00e9 at\u00f3mico (antes dava XP antes de gravar o uso e permitia abusar)
    resgatarCodigo = async function () {
      const inp = document.getElementById("inputCodigoResgate"),
        cod = inp.value.trim().toUpperCase(),
        msg = document.getElementById("msgCodigo");
      if (!cod) {
        msg.innerText = "Escreve o c\u00f3digo primeiro.";
        return;
      }
      if (!navigator.onLine) {
        msg.innerText = "\ud83d\udcf4 Precisas de net para resgatar.";
        return;
      }
      msg.innerText = "A verificar...";
      const ref = db.collection("codigos").doc(cod),
        uso = ref.collection("usados").doc(userId);
      try {
        const c = await db.runTransaction(async (t) => {
          const d = await t.get(ref);
          if (!d.exists) throw new Error("\u274c C\u00f3digo n\u00e3o existe.");
          const c = d.data();
          if (!c.ativo) throw new Error("\u274c C\u00f3digo desativado.");
          if ((c.usos || 0) >= c.maxUsos)
            throw new Error(
              "\u274c C\u00f3digo j\u00e1 usado demasiadas vezes."
            );
          if ((await t.get(uso)).exists)
            throw new Error("\u26a0\ufe0f J\u00e1 usaste este c\u00f3digo.");
          t.update(ref, { usos: (c.usos || 0) + 1 });
          t.set(uso, {
            nome: document.getElementById("nomeUser").innerText,
            data: new Date().toISOString(),
          });
          return c;
        });
        XP += c.xp;
        estrelas += c.estrelasBonus;
        atualizarHeader();
        await guardarProgresso();
        await enviarProgresso();
        msg.innerText = `\ud83c\udf89 Ganhaste +${c.xp} XP e +${c.estrelasBonus} \u2b50!`;
        inp.value = "";
      } catch (e) {
        msg.innerText = e.message;
      }
    };
    // 6f. Fun\u00e7\u00f5es do ADM sem tratamento de erro (falhavam em sil\u00eancio)
    [
      "salvarPergunta",
      "salvarSenhaADM",
      "salvarChaveMestre",
      "listarPerguntas",
      "editarPergunta",
      "apagarPergunta",
      "removerUtilizador",
      "desativarCodigo",
    ].forEach((n) => {
      const o = window[n];
      if (typeof o !== "function") return;
      window[n] = async function (...a) {
        try {
          return await o.apply(this, a);
        } catch (e) {
          alert("Erro: " + e.message);
        }
      };
    });

    /* 6d. Sons: acerto, erro e aplausos ao concluir (gerados no telemovel, sem ficheiros, funcionam offline) */
    try {
      let ac = null;
      const ctx = () => {
        try {
          if (!ac) {
            const A = window.AudioContext || window.webkitAudioContext;
            if (A) ac = new A();
          }
          if (ac && ac.state === "suspended") ac.resume();
        } catch (e) {}
        return ac;
      };
      ["touchstart", "click"].forEach((ev) =>
        document.addEventListener(ev, ctx, { passive: true })
      );
      const nota = (f, ini, dur, tipo, vol) => {
        const a = ctx();
        if (!a) return;
        const t = a.currentTime + ini,
          o = a.createOscillator(),
          g = a.createGain();
        o.type = tipo;
        o.frequency.setValueAtTime(f, t);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(vol, t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        o.connect(g);
        g.connect(a.destination);
        o.start(t);
        o.stop(t + dur + 0.05);
      };
      const somCerto = () => {
        nota(659, 0, 0.18, "sine", 0.35);
        nota(880, 0.12, 0.3, "sine", 0.35);
      };
      const somErrado = () => {
        const a = ctx();
        if (!a) return;
        const t = a.currentTime,
          o = a.createOscillator(),
          g = a.createGain();
        o.type = "sawtooth";
        o.frequency.setValueAtTime(220, t);
        o.frequency.exponentialRampToValueAtTime(110, t + 0.35);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.18, t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.4);
        o.connect(g);
        g.connect(a.destination);
        o.start(t);
        o.stop(t + 0.45);
      };
      const somAplausos = () => {
        const a = ctx();
        if (!a) return;
        nota(523, 0, 0.16, "triangle", 0.25);
        nota(659, 0.12, 0.16, "triangle", 0.25);
        nota(784, 0.24, 0.16, "triangle", 0.25);
        nota(1047, 0.36, 0.5, "triangle", 0.25);
        const dur = 2.8,
          n = Math.floor(a.sampleRate * 0.5),
          buf = a.createBuffer(1, n, a.sampleRate),
          d = buf.getChannelData(0),
          t0 = a.currentTime + 0.3;
        for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
        for (let i = 0; i < 110; i++) {
          const x = ((Math.random() + Math.random()) / 2) * dur,
            tt = t0 + x,
            env = Math.sin((Math.PI * x) / dur),
            pico = 0.35 * (0.4 + 0.6 * env) * (0.5 + Math.random() * 0.5),
            s = a.createBufferSource(),
            fl = a.createBiquadFilter(),
            g = a.createGain();
          s.buffer = buf;
          fl.type = "bandpass";
          fl.frequency.value = 1000 + Math.random() * 2500;
          fl.Q.value = 0.7;
          g.gain.setValueAtTime(0.0001, tt);
          g.gain.linearRampToValueAtTime(pico, tt + 0.004);
          g.gain.exponentialRampToValueAtTime(
            0.0001,
            tt + 0.07 + Math.random() * 0.05
          );
          s.connect(fl);
          fl.connect(g);
          g.connect(a.destination);
          s.start(tt, Math.random() * 0.3, 0.15);
        }
      };
      const _resp = responder;
      responder = function (escolha) {
        try {
          const p = perguntas[indice];
          if (p) {
            ctx();
            (escolha === p.correta ? somCerto : somErrado)();
          }
        } catch (e) {}
        return _resp.apply(this, arguments);
      };
      const _ter = terminar;
      terminar = function () {
        const r = _ter.apply(this, arguments);
        try {
          somAplausos();
        } catch (e) {}
        return r;
      };
    } catch (e) {}

    /* 7. Actualizar os seletores com o curr\u00edculo corrigido */
    atualizarNivel();
  }
  iniciar(0);
})();
