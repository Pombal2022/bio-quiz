/* melhorias.js - carregar DEPOIS do script principal do index.html. Não altera design nem Firebase. */
(function () {
  if (window.__melhoriasOk) return;
  /* Espera até 5 s pelo CURRICULO (evita o alerta quando o melhorias.js corre antes do curriculo.js) */
  function iniciar(n) {
    if (typeof CURRICULO === "undefined") {
      if (n < 20) {
        setTimeout(function () {
          iniciar(n + 1);
        }, 250);
        return;
      }
      alert(
        "Não foi possível carregar o curriculo.js. Confirma que está na mesma pasta do index.html e actualiza a página (limpa a cache)."
      );
      return;
    }
    if (window.__melhoriasOk) return;
    window.__melhoriasOk = true;
    corpo();
  }
  function corpo() {
    /* 1. Corrigir estrutura: Técnico Profissional e II Ciclo Geral estavam um nível abaixo do esperado */
    const M = CURRICULO.MED,
      II = M["II Ciclo do Ensino Secundário"];
    if (II && II["Ensino Técnico Médio Profissional"]) {
      M["Ensino Técnico Médio Profissional"] =
        II["Ensino Técnico Médio Profissional"];
      M["II Ciclo do Ensino Secundário"] = II["II Ciclo - Ensino Geral"];
    }

    /* 2. Novos cursos técnicos (MED) */
    const B = {
      "10ª Classe": [
        "Língua Portuguesa",
        "Matemática",
        "Inglês",
        "Educação Física",
        "Informática",
        "Empreendedorismo",
      ],
      "11ª Classe": [
        "Língua Portuguesa",
        "Matemática",
        "Inglês",
        "Educação Física",
        "Filosofia",
        "Empreendedorismo",
      ],
      "12ª Classe": [
        "Língua Portuguesa",
        "Inglês",
        "Educação Física",
        "Filosofia",
        "Empreendedorismo",
      ],
      "13ª Classe": [
        "Estágio Profissional",
        "Ética Profissional",
        "Empreendedorismo",
      ],
    };
    const T = M["Ensino Técnico Médio Profissional"];
    const tec = (n, a, b, c, d) => {
      const o = {},
        k = Object.keys(B);
      [a, b, c, d].forEach((x, i) => (o[k[i]] = B[k[i]].concat(x)));
      T[n] = o;
    };
    tec(
      "Técnico de Agropecuária",
      ["Botânica", "Química", "Biologia", "Desenho Técnico"],
      ["Agricultura Geral", "Solos", "Zootecnia", "Topografia"],
      [
        "Fruticultura",
        "Horticultura",
        "Sanidade Animal",
        "Mecanização Agrícola",
      ],
      ["Projecto Agropecuário", "Gestão de Explorações"]
    );
    tec(
      "Técnico de Construção Civil",
      ["Física", "Desenho Técnico", "Materiais de Construção", "Topografia"],
      [
        "Resistência dos Materiais",
        "Construção I",
        "Estabilidade",
        "Desenho de Construção Civil",
      ],
      ["Construção II", "Betão Armado", "Instalações Prediais", "Orçamentos"],
      ["Projecto de Construção", "Fiscalização de Obras"]
    );
    tec(
      "Técnico de Hotelaria e Turismo",
      [
        "Geografia",
        "Francês",
        "Técnicas de Restauração",
        "Introdução ao Turismo",
      ],
      ["Gestão Hoteleira", "Cozinha", "Alojamento", "Geografia Turística"],
      [
        "Serviço de Mesa e Bar",
        "Marketing Turístico",
        "Agências de Viagens",
        "Animação Turística",
      ],
      ["Projecto Turístico", "Gestão de Alojamentos"]
    );
    tec(
      "Técnico de Formação de Professores",
      ["Psicologia", "Pedagogia", "História", "Geografia"],
      [
        "Didáctica Geral",
        "Psicologia da Educação",
        "Metodologia de Língua Portuguesa",
        "Metodologia de Matemática",
      ],
      [
        "Metodologia das Ciências",
        "Organização Escolar",
        "Avaliação da Aprendizagem",
        "Prática Pedagógica I",
      ],
      ["Prática Pedagógica II", "Educação Inclusiva"]
    );
    tec(
      "Técnico de Electrónica e Telecomunicações",
      ["Física", "Electrotecnia", "Desenho Técnico", "Electrónica Básica"],
      [
        "Electrónica Analógica",
        "Electrónica Digital",
        "Medidas Eléctricas",
        "Telecomunicações I",
      ],
      ["Microprocessadores", "Telecomunicações II", "Redes", "Antenas"],
      ["Projecto Electrónico", "Manutenção de Equipamentos"]
    );
    tec(
      "Técnico de Geologia e Minas",
      ["Física", "Química", "Geologia Geral", "Desenho Técnico"],
      ["Mineralogia", "Petrografia", "Topografia", "Geologia Estrutural"],
      [
        "Prospecção Geológica",
        "Lavra de Minas",
        "Hidrogeologia",
        "Cartografia",
      ],
      ["Projecto Geológico", "Segurança Mineira"]
    );
    tec(
      "Técnico de Secretariado e Administração",
      ["Economia", "Direito", "Dactilografia", "Francês"],
      [
        "Técnicas de Secretariado",
        "Contabilidade",
        "Comunicação Empresarial",
        "Arquivo",
      ],
      [
        "Gestão Administrativa",
        "Direito Laboral",
        "Relações Públicas",
        "Informática de Gestão",
      ],
      ["Projecto Administrativo", "Gestão de Escritório"]
    );

    /* 3. Novos cursos do Ensino Superior (MESCTI) */
    const F = ["Estágio Profissional", "Trabalho de Fim de Curso"];
    const sup = (area, n, a, b, c, d) => {
      (CURRICULO.MESCTI[area] = CURRICULO.MESCTI[area] || {})[n] = {
        "1º Ano": a,
        "2º Ano": b,
        "3º Ano": c,
        "4º Ano": d.concat(F),
      };
    };
    const EX = "Ciências Exatas e Engenharias",
      AG = "Ciências Agrárias e Naturais";
    sup(
      EX,
      "Matemática",
      [
        "Cálculo I",
        "Álgebra Linear",
        "Geometria Analítica",
        "Lógica",
        "Inglês",
      ],
      [
        "Cálculo II",
        "Análise Matemática I",
        "Álgebra",
        "Probabilidades",
        "Física Geral",
      ],
      [
        "Análise Matemática II",
        "Equações Diferenciais",
        "Estatística",
        "Análise Numérica",
        "Topologia",
      ],
      ["Didáctica da Matemática", "Investigação Operacional"]
    );
    sup(
      EX,
      "Física",
      ["Cálculo I", "Mecânica", "Álgebra Linear", "Química Geral", "Inglês"],
      [
        "Electromagnetismo",
        "Termodinâmica",
        "Cálculo II",
        "Óptica",
        "Física Moderna",
      ],
      [
        "Mecânica Quântica",
        "Física Estatística",
        "Física Nuclear",
        "Métodos Matemáticos",
      ],
      ["Física do Estado Sólido", "Astrofísica"]
    );
    sup(
      EX,
      "Química",
      ["Química Geral", "Química Inorgânica", "Cálculo I", "Física", "Inglês"],
      [
        "Química Orgânica I",
        "Química Analítica",
        "Físico-Química I",
        "Bioquímica",
      ],
      [
        "Química Orgânica II",
        "Análise Instrumental",
        "Físico-Química II",
        "Química Ambiental",
      ],
      ["Química Industrial", "Controlo de Qualidade"]
    );
    sup(
      EX,
      "Engenharia Química",
      ["Cálculo I", "Química Geral", "Física I", "Desenho Técnico", "Inglês"],
      [
        "Química Orgânica",
        "Termodinâmica",
        "Balanços de Massa e Energia",
        "Química Analítica",
      ],
      [
        "Operações Unitárias",
        "Reactores Químicos",
        "Fenómenos de Transporte",
        "Processos Industriais",
      ],
      ["Controlo de Processos", "Projecto de Fábricas"]
    );
    sup(
      EX,
      "Engenharia de Minas",
      ["Cálculo I", "Geologia Geral", "Física I", "Desenho Técnico", "Inglês"],
      [
        "Mineralogia",
        "Topografia",
        "Mecânica dos Solos",
        "Resistência dos Materiais",
      ],
      ["Lavra de Minas", "Tratamento de Minérios", "Geotecnia", "Ventilação"],
      ["Segurança Mineira", "Projecto Mineiro"]
    );
    sup(
      EX,
      "Engenharia de Petróleos",
      ["Cálculo I", "Geologia Geral", "Química Geral", "Física I", "Inglês"],
      [
        "Termodinâmica",
        "Mecânica dos Fluidos",
        "Geologia do Petróleo",
        "Petrofísica",
      ],
      [
        "Perfuração",
        "Engenharia de Reservatórios",
        "Produção de Petróleo",
        "Refinação",
      ],
      ["Economia do Petróleo", "Projecto de Poços"]
    );
    sup(
      EX,
      "Engenharia de Telecomunicações",
      [
        "Cálculo I",
        "Física I",
        "Programação I",
        "Circuitos Eléctricos",
        "Inglês",
      ],
      [
        "Electrónica",
        "Sinais e Sistemas",
        "Electromagnetismo",
        "Redes de Computadores",
      ],
      [
        "Comunicações Digitais",
        "Antenas e Propagação",
        "Sistemas Móveis",
        "Fibra Óptica",
      ],
      ["Redes de Nova Geração", "Projecto de Telecomunicações"]
    );
    sup(
      EX,
      "Engenharia do Ambiente",
      ["Cálculo I", "Química Geral", "Biologia", "Física", "Inglês"],
      ["Ecologia", "Hidrologia", "Química Ambiental", "Microbiologia"],
      [
        "Tratamento de Águas",
        "Gestão de Resíduos",
        "Avaliação de Impacte Ambiental",
        "Poluição do Ar",
      ],
      ["Legislação Ambiental", "Gestão Ambiental"]
    );
    sup(
      EX,
      "Arquitectura",
      [
        "Desenho Arquitectónico",
        "Geometria Descritiva",
        "História da Arquitectura",
        "Matemática",
        "Inglês",
      ],
      [
        "Projecto de Arquitectura I",
        "Materiais de Construção",
        "Topografia",
        "Estruturas",
      ],
      [
        "Projecto de Arquitectura II",
        "Urbanismo",
        "Conforto Ambiental",
        "Instalações",
      ],
      ["Projecto de Arquitectura III", "Planeamento Urbano"]
    );
    sup(
      EX,
      "Estatística",
      [
        "Cálculo I",
        "Álgebra Linear",
        "Estatística Descritiva",
        "Informática",
        "Inglês",
      ],
      ["Probabilidades", "Inferência Estatística", "Cálculo II", "Amostragem"],
      [
        "Modelos Lineares",
        "Séries Temporais",
        "Estatística Computacional",
        "Análise Multivariada",
      ],
      ["Demografia", "Bioestatística"]
    );
    sup(
      EX,
      "Ciências da Computação",
      [
        "Cálculo I",
        "Programação I",
        "Lógica",
        "Arquitectura de Computadores",
        "Inglês",
      ],
      [
        "Estruturas de Dados",
        "Algoritmos",
        "Base de Dados",
        "Sistemas Operativos",
      ],
      [
        "Compiladores",
        "Inteligência Artificial",
        "Redes",
        "Engenharia de Software",
      ],
      ["Computação Gráfica", "Segurança Informática"]
    );
    sup(
      AG,
      "Agronomia",
      ["Botânica", "Química Geral", "Matemática", "Física", "Inglês"],
      ["Fitotecnia", "Solos", "Genética", "Entomologia"],
      ["Fitopatologia", "Hidráulica Agrícola", "Zootecnia", "Economia Agrária"],
      ["Extensão Rural", "Agroindústria"]
    );
    sup(
      AG,
      "Medicina Veterinária",
      [
        "Anatomia Animal",
        "Bioquímica",
        "Biologia Celular",
        "Histologia",
        "Inglês",
      ],
      ["Fisiologia Animal", "Genética", "Microbiologia", "Parasitologia"],
      [
        "Patologia Veterinária",
        "Farmacologia Veterinária",
        "Clínica Médica",
        "Cirurgia Veterinária",
      ],
      ["Saúde Pública Veterinária", "Reprodução Animal"]
    );
    sup(
      AG,
      "Biologia",
      ["Biologia Celular", "Química Geral", "Matemática", "Física", "Inglês"],
      ["Botânica", "Zoologia", "Genética", "Bioquímica"],
      ["Ecologia", "Microbiologia", "Fisiologia Vegetal", "Evolução"],
      ["Didáctica da Biologia", "Biotecnologia"]
    );
    sup(
      AG,
      "Geologia",
      ["Geologia Geral", "Mineralogia", "Cálculo I", "Química Geral", "Inglês"],
      ["Petrologia", "Paleontologia", "Geologia Estrutural", "Topografia"],
      ["Geologia de Angola", "Hidrogeologia", "Geofísica", "Geoquímica"],
      ["Geologia Económica", "Cartografia Geológica"]
    );

    /* 4. Modo Preparatório: exames gerados a partir do próprio currículo (acompanha qualquer alteração ao curriculo.js) */
    const NAO = [
      "Educação Física",
      "Educação Musical",
      "Educação Manual e Plástica",
      "Educação Visual e Plástica",
      "Educação Moral e Cívica",
      "Empreendedorismo",
      "Informática",
      "Estágio Profissional",
      "Trabalho de Fim de Curso",
      "Projeto Final",
      "Ética Profissional",
    ];
    const P = [];
    const addEx = (nome, niv, cur, cla) => {
      try {
        const l = CURRICULO.MED[niv][cur][cla].filter((x) => !NAO.includes(x));
        if (l.length) P.push({ nome, min: "MED", niv, cur, cla, dis: l });
      } catch (e) {}
    };
    Object.keys(M["Ensino Primário"]).forEach((c) =>
      addEx("Exame Nacional - 6ª Classe", "Ensino Primário", c, "6ª Classe")
    );
    Object.keys(M["I Ciclo do Ensino Secundário"]).forEach((c) =>
      addEx(
        "Exame Nacional - 9ª Classe",
        "I Ciclo do Ensino Secundário",
        c,
        "9ª Classe"
      )
    );
    Object.keys(M["II Ciclo do Ensino Secundário"]).forEach((c) =>
      addEx(
        "Exame 12ª / Acesso ao Superior - " + c.replace("Ensino Geral - ", ""),
        "II Ciclo do Ensino Secundário",
        c,
        "12ª Classe"
      )
    );
    Object.keys(M["Ensino Técnico Médio Profissional"]).forEach((c) =>
      addEx(
        "Exame Final - " + c,
        "Ensino Técnico Médio Profissional",
        c,
        "12ª Classe"
      )
    );
    P.push({ nome: "Concurso Público MINSA (Saúde)", dis: ["BIOMED / MINSA"] });
    window.PREPARATORIO = P;

    /* 5. Cartão do Modo Preparatório (usa as classes visuais que já existem) */
    const ref = [...document.querySelectorAll("#telaPraticar .card")].pop();
    const c = document.createElement("div");
    c.className = "card";
    c.innerHTML =
      '<h3>🎯 Modo Preparatório</h3><label>Exame</label><select id="selExame"></select><label>Disciplina</label><select id="selPrepDisc"></select><button class="purple" onclick="comecarPrep()">🎯 COMEÇAR PREPARATÓRIO - 25 PERGUNTAS</button>';
    ref.after(c);
    const sx = document.getElementById("selExame"),
      sd = document.getElementById("selPrepDisc");
    P.forEach((e, i) => {
      const o = document.createElement("option");
      o.value = i;
      o.textContent = e.nome;
      sx.appendChild(o);
    });
    function prepDisc() {
      const e = P[sx.value];
      sd.innerHTML =
        '<option value="*">📝 Simulado - todas as disciplinas</option>';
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
      disciplinaAtual = d === "*" ? e.nome : d;
      if (d === "*") f.disciplinas = e.dis;
      else f.disciplina = d;
      await carregarDoFirebase(f);
    };

    /* 6. Correcções de erros */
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
    // 6c. Carregar perguntas: mensagens visíveis, perguntas aleatórias (não sempre as 25 primeiras), suporta várias disciplinas
    carregarDoFirebase = async function (f) {
      const st = document.getElementById("status"),
        ds = f.disciplinas || [f.disciplina];
      const say = (m) => {
        st.innerText = m;
        if (document.getElementById("telaPraticar").classList.contains("hide"))
          irPara("praticar");
      };
      const iniciar = (l) => {
        perguntas = l.sort(() => Math.random() - 0.5).slice(0, 25);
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
      };
      st.innerText = "A carregar...";
      if (navigator.onLine) {
        try {
          let q = db.collection("perguntas");
          ["ministerio", "nivel", "curso", "classe"].forEach((k) => {
            if (f[k]) q = q.where(k, "==", f[k]);
          });
          q = q.where("disciplina", "in", ds.slice(0, 10));
          const s = await q.limit(150).get();
          const l = [];
          s.forEach((d) => l.push({ id: d.id, ...d.data() }));
          if (l.length) {
            setCachePerguntas(l);
            st.innerText = "";
            iniciar(l);
            return;
          }
        } catch (e) {}
      }
      const ca = getCachePerguntas().filter(
        (p) =>
          ds.includes(p.disciplina) &&
          (!f.classe || !p.classe || p.classe === f.classe)
      );
      if (!ca.length) {
        say(
          navigator.onLine
            ? "⚠️ Ainda não há perguntas para " +
                ds.join(", ") +
                ". Adiciona no ADM (3 toques no topo)."
            : "📴 Offline e sem perguntas guardadas. Liga a net 1 vez."
        );
        return;
      }
      st.innerText = "📴 A jogar offline.";
      iniciar(ca);
    };
    // 6d. Segurança XSS: nomes de utilizadores eram inseridos como HTML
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
        d.innerHTML = "📴 Offline. Ranking precisa de net.";
        return;
      }
      try {
        const s = await db
          .collection("usuarios")
          .orderBy("estrelas", "desc")
          .limit(10)
          .get();
        if (s.empty) {
          d.innerHTML = "Ainda não há jogadores. Sê o primeiro!";
          return;
        }
        let h = "",
          p = 1;
        s.forEach((x) => {
          const u = x.data();
          h += `<p>${p++}. ${esc(u.nome || "Visitante")} - ${ Number(u.estrelas) || 0 } ⭐ - XP ${Number(u.xp) || 0}</p>`;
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
        d.innerHTML = "📴 Offline. Precisa de net.";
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
          h += `<div class="itemPerg"><b>${esc(u.nome || "Visitante")}</b> - ${ Number(u.estrelas) || 0 } ⭐ - XP ${ Number(u.xp) || 0 } <button class="small red" data-id="${esc( x.id )}" onclick="removerUtilizador(this.dataset.id)">Remover / Bloquear</button></div>`;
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
    // 6e. Resgatar código: agora é atómico (antes dava XP antes de gravar o uso e permitia abusar)
    resgatarCodigo = async function () {
      const inp = document.getElementById("inputCodigoResgate"),
        cod = inp.value.trim().toUpperCase(),
        msg = document.getElementById("msgCodigo");
      if (!cod) {
        msg.innerText = "Escreve o código primeiro.";
        return;
      }
      if (!navigator.onLine) {
        msg.innerText = "📴 Precisas de net para resgatar.";
        return;
      }
      msg.innerText = "A verificar...";
      const ref = db.collection("codigos").doc(cod),
        uso = ref.collection("usados").doc(userId);
      try {
        const c = await db.runTransaction(async (t) => {
          const d = await t.get(ref);
          if (!d.exists) throw new Error("❌ Código não existe.");
          const c = d.data();
          if (!c.ativo) throw new Error("❌ Código desativado.");
          if ((c.usos || 0) >= c.maxUsos)
            throw new Error("❌ Código já usado demasiadas vezes.");
          if ((await t.get(uso)).exists)
            throw new Error("⚠️ Já usaste este código.");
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
        msg.innerText = `🎉 Ganhaste +${c.xp} XP e +${c.estrelasBonus} ⭐!`;
        inp.value = "";
      } catch (e) {
        msg.innerText = e.message;
      }
    };
    // 6f. Funções do ADM sem tratamento de erro (falhavam em silêncio)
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

    /* 7. Actualizar os seletores com o currículo corrigido */
    atualizarNivel();
  }
  iniciar(0);
})();
