/* gerador-perguntas.js — gera perguntas NO MOMENTO em que o aluno escolhe a disciplina.
   Funciona sem internet e sem Firebase: as perguntas são calculadas no próprio telemóvel.
   Só as disciplinas de cálculo/vocabulário podem ser geradas (as factuais —Anatomia,
   História, Enfermagem…— têm de estar escritas no banco).
   API:
     window.gerarPerguntas({nivel, classe, disciplina, quantidade}) -> [pergunta...]
     window.disciplinasGeradas() -> lista de nomes suportados
*/
(function () {
  "use strict";

  function rnd(a, b) {
    return a + Math.floor(Math.random() * (b - a + 1));
  }
  function escolhe(lista) {
    return lista[Math.floor(Math.random() * lista.length)];
  }
  function inteiro(v) {
    return Math.abs(v - Math.round(v)) < 1e-9;
  }
  function fmt(v) {
    if (inteiro(v)) return String(Math.round(v));
    return String(Math.round(v * 100) / 100).replace(".", ",");
  }

  /* 4 opções numéricas com 3 erros plausíveis */
  function opcoesNum(v, passo) {
    passo = passo || Math.max(1, Math.round(Math.abs(v) * 0.15)) || 1;
    var errados = [];
    var tentativas = 0;
    while (errados.length < 3 && tentativas < 60) {
      tentativas++;
      var d = passo * escolhe([1, 1, 2, 2, 3]) * escolhe([-1, 1]);
      var c = v + d;
      if (Math.abs(c - v) < 1e-9) continue;
      if (errados.indexOf(c) >= 0) continue;
      if (c < 0 && v >= 0) continue;
      errados.push(c);
    }
    var opcoes = [v].concat(errados);
    var certa = fmt(v);
    var lista = opcoes.map(fmt);
    /* baralha */
    for (var i = lista.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = lista[i];
      lista[i] = lista[j];
      lista[j] = t;
    }
    return { opcoes: lista, correta: lista.indexOf(certa) };
  }

  function q(classe, disciplina, dificuldade, pergunta, valor, explicacao, passo) {
    var o = opcoesNum(valor, passo);
    return {
      pergunta: pergunta,
      opcoes: o.opcoes,
      correta: o.correta,
      explicacao: explicacao,
      dificuldade: dificuldade,
      classe: classe,
      disciplina: disciplina,
      gerada: true,
    };
  }

  var EXTRA_TEXTO = ["Nenhuma das anteriores", "Todas as anteriores", "Não é possível calcular", "Depende do caso"];

  function qTexto(classe, disciplina, dificuldade, pergunta, certa, erradas, explicacao) {
    var lista = [String(certa)];
    (erradas || []).forEach(function (e) {
      var t = String(e);
      if (lista.indexOf(t) < 0 && lista.length < 4) lista.push(t);
    });
    var i2 = 0;
    while (lista.length < 4 && i2 < EXTRA_TEXTO.length) {
      var t2 = EXTRA_TEXTO[i2++];
      if (lista.indexOf(t2) < 0) lista.push(t2);
    }
    var certaTxt = String(certa);
    for (var i = lista.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = lista[i];
      lista[i] = lista[j];
      lista[j] = t;
    }
    return {
      pergunta: pergunta,
      opcoes: lista,
      correta: lista.indexOf(certaTxt),
      explicacao: explicacao,
      dificuldade: dificuldade,
      classe: classe,
      disciplina: disciplina,
      gerada: true,
    };
  }

  function numeroDaClasse(classe) {
    var m = String(classe || "").match(/(\d+)/);
    if (!m) return 0;
    return parseInt(m[1], 10);
  }

  /* ---------------- MATEMÁTICA ---------------- */
  function mat(classe) {
    var c = numeroDaClasse(classe);
    var d = "Médio";
    var a, b, k;

    if (c <= 2) {
      var r = Math.random();
      if (r < 0.5) {
        a = rnd(1, 9);
        b = rnd(1, 9);
        return q(classe, "Matemática", "Fácil", a + " + " + b + " = ?", a + b,
          a + " mais " + b + " dá " + (a + b) + ".");
      }
      a = rnd(3, 18);
      b = rnd(1, a - 1);
      return q(classe, "Matemática", "Fácil", a + " - " + b + " = ?", a - b,
        a + " menos " + b + " dá " + (a - b) + ".");
    }

    if (c <= 4) {
      var r2 = Math.random();
      if (r2 < 0.4) {
        a = rnd(2, 9);
        b = rnd(2, 9);
        return q(classe, "Matemática", d, a + " x " + b + " = ?", a * b,
          a + " vezes " + b + " dá " + (a * b) + ".");
      }
      if (r2 < 0.7) {
        b = rnd(2, 9);
        k = rnd(2, 9);
        return q(classe, "Matemática", d, k * b + " ÷ " + b + " = ?", k,
          k * b + " dividido por " + b + " dá " + k + ", porque " + k + " x " + b + " = " + k * b + ".");
      }
      a = rnd(2, 9);
      b = rnd(2, 9);
      var f = rnd(2, 5);
      return q(classe, "Matemática", d,
        a + " + " + b + " x " + f + " = ? (atenção à ordem das operações)", a + b * f,
        "Primeiro " + b + " x " + f + " = " + b * f + "; depois " + a + " + " + b * f + " = " + (a + b * f) + ".");
    }

    if (c <= 6) {
      var r3 = Math.random();
      if (r3 < 0.35) {
        k = escolhe([10, 20, 25, 50]);
        a = rnd(2, 40) * 10;
        return q(classe, "Matemática", d, "Quanto é " + k + "% de " + a + "?", (a * k) / 100,
          k + "% de " + a + " = " + a + " x " + k + "/100 = " + fmt((a * k) / 100) + ".", 1);
      }
      if (r3 < 0.65) {
        a = rnd(3, 20);
        b = rnd(2, 15);
        return q(classe, "Matemática", d,
          "Um rectângulo mede " + a + " cm por " + b + " cm. Qual é a área?", a * b,
          "Área = comprimento x largura = " + a + " x " + b + " = " + a * b + " cm².");
      }
      var n1 = rnd(2, 20), n2 = rnd(2, 20);
      k = rnd(2, 20);
      return q(classe, "Matemática", d,
        "Qual é a média de " + n1 + ", " + n2 + " e " + k + "?", (n1 + n2 + k) / 3,
        "Média = (" + n1 + " + " + n2 + " + " + k + ") ÷ 3 = " + fmt((n1 + n2 + k) / 3) + ".");
    }

    if (c <= 9) {
      var r4 = Math.random();
      if (r4 < 0.3) {
        a = rnd(-12, -2);
        b = rnd(2, 12);
        return q(classe, "Matemática", d, "(" + a + ") + " + b + " = ?", a + b,
          "Números com sinais diferentes: " + a + " + " + b + " = " + (a + b) + ".");
      }
      if (r4 < 0.6) {
        a = rnd(2, 9);
        b = rnd(2, 20);
        var x1 = rnd(1, 12);
        return q(classe, "Matemática", d,
          "Resolve: " + a + "x + " + b + " = " + (a * x1 + b) + ". Quanto vale x?", x1,
          a + "x = " + a * x1 + " - " + b + " = " + a * x1 + "; x = " + a * x1 + " ÷ " + a + " = " + x1 + ".");
      }
      if (r4 < 0.8) {
        a = rnd(2, 9);
        b = rnd(1, 6);
        return q(classe, "Matemática", d, a + "^" + b + " = ?", Math.pow(a, b),
          a + " elevado a " + b + " = " + Math.pow(a, b) + ".");
      }
      a = rnd(2, 12);
      return q(classe, "Matemática", d, "√" + a * a + " = ?", a,
        a + " x " + a + " = " + a * a + ", logo a raiz quadrada é " + a + ".");
    }

    /* 10ª-13ª */
    var r5 = Math.random();
    if (r5 < 0.3) {
      /* equação do 2.º grau com raízes inteiras */
      var p = rnd(1, 8);
      var s = rnd(1, 8);
      if (p === s) s = s === 8 ? 7 : s + 1;
      return qTexto(classe, "Matemática", "Difícil",
        "Quais são as raízes de x² - " + (p + s) + "x + " + p * s + " = 0?",
        p + " e " + s,
        ["- " + p + " e - " + s, (p + 1) + " e " + (s - 1), p + " e " + (s + 2)],
        "Soma = " + (p + s) + " e produto = " + p * s + ", logo as raízes são " + p + " e " + s + ".");
    }
    if (r5 < 0.55) {
      a = rnd(2, 6);
      b = rnd(3, 12);
      k = rnd(1, 10);
      return q(classe, "Matemática", "Médio",
        "Numa progressão aritmética com a1 = " + a + " e razão " + b + ", quanto vale a" + k + "?",
        a + (k - 1) * b,
        "a" + k + " = a1 + (n-1)·r = " + a + " + " + (k - 1) + "x" + b + " = " + (a + (k - 1) * b) + ".");
    }
    if (r5 < 0.75) {
      var ang = escolhe([30, 45, 60]);
      var v = ang === 45 ? "√2/2" : ang === 30 ? "1/2" : "√3/2";
      return qTexto(classe, "Matemática", "Médio", "Qual é o valor de sen " + ang + "°?",
        v, ["1", "0", ang === 30 ? "√3/2" : "1/2"],
        "Ângulo notável: sen " + ang + "° = " + v + ".");
    }
    a = escolhe([2, 3, 5, 10]);
    b = rnd(2, 4);
    return q(classe, "Matemática", "Difícil",
      "Quanto é log" + a + " " + Math.pow(a, b) + "?", b,
      a + " elevado a " + b + " é " + Math.pow(a, b) + ", logo o logaritmo é " + b + ".");
  }

  /* ---------------- FÍSICA ---------------- */
  function fis(classe) {
    var r = Math.random();
    if (r < 0.25) {
      var d = rnd(2, 20) * 10;
      var t = rnd(2, 20);
      return q(classe, "Física", "Médio",
        "Um carro percorre " + d + " m em " + t + " s. Qual é a velocidade média (m/s)?",
        Math.round((d / t) * 10) / 10,
        "v = d / t = " + d + " / " + t + " = " + fmt(d / t) + " m/s.", 1);
    }
    if (r < 0.5) {
      var m = rnd(2, 20);
      var a = rnd(1, 9);
      return q(classe, "Física", "Fácil", "Uma massa de " + m + " kg acelera a " + a + " m/s². Qual é a força (N)?",
        m * a, "F = m × a = " + m + " × " + a + " = " + m * a + " N.");
    }
    if (r < 0.75) {
      var R = rnd(2, 40);
      var I = rnd(1, 10);
      return q(classe, "Física", "Fácil",
        "Num circuito com resistência " + R + " Ω e corrente " + I + " A, qual é a tensão (V)?",
        R * I, "U = R × I = " + R + " × " + I + " = " + R * I + " V.");
    }
    var peso = rnd(1, 20);
    return q(classe, "Física", "Médio",
      "Qual é o peso de um corpo de " + peso + " kg (g = 10 m/s²)?", peso * 10,
      "P = m × g = " + peso + " × 10 = " + peso * 10 + " N.");
  }

  /* ---------------- QUÍMICA ---------------- */
  function qui(classe) {
    var r = Math.random();
    if (r < 0.35) {
      var M = escolhe([18, 23, 40, 44, 58, 98]);
      var m = M * rnd(1, 5);
      return q(classe, "Química", "Médio",
        "Quantos moles há em " + m + " g de uma substância com massa molar " + M + " g/mol?",
        m / M, "n = m / M = " + m + " / " + M + " = " + fmt(m / M) + " mol.");
    }
    if (r < 0.65) {
      var n = rnd(1, 10);
      var V = escolhe([0.5, 1, 2, 4]);
      return q(classe, "Química", "Médio",
        "Qual é a concentração de " + n + " mol em " + fmt(V) + " L?",
        Math.round((n / V) * 100) / 100,
        "C = n / V = " + n + " / " + fmt(V) + " = " + fmt(n / V) + " mol/L.", 1);
    }
    if (r < 0.85) {
      var compostos = [
        ["H₂O", 18, "2x1 + 16 = 18 u"],
        ["CO₂", 44, "12 + 2x16 = 44 u"],
        ["NaCl", 58, "23 + 35 = 58 u"],
        ["CH₄", 16, "12 + 4x1 = 16 u"],
        ["O₂", 32, "2x16 = 32 u"],
      ];
      var cp = escolhe(compostos);
      return q(classe, "Química", "Fácil",
        "Qual é a massa molecular de " + cp[0] + "?", cp[1], cp[2] + ".");
    }
    var ph = escolhe([
      ["pH 3", "ácida"], ["pH 7", "neutra"], ["pH 11", "básica"],
    ]);
    var outra = escolhe([["pH 5", "ácida"], ["pH 9", "básica"], ["pH 7", "neutra"]]);
    return qTexto(classe, "Química", "Fácil",
      "Uma solução com " + ph[0] + " é…", ph[1],
      ["ácida", "neutra", "básica"].filter(function (x) { return x !== ph[1]; }),
      "pH abaixo de 7 é ácido, 7 é neutro e acima de 7 é básico.");
  }

  /* ---------------- ESTATÍSTICA ---------------- */
  function est(classe) {
    var dados = [];
    var i;
    for (i = 0; i < 5; i++) dados.push(rnd(1, 20));
    var r = Math.random();
    if (r < 0.45) {
      var soma = dados.reduce(function (a, b) { return a + b; }, 0);
      return q(classe, "Estatística", "Fácil",
        "Qual é a média dos valores " + dados.join(", ") + "?", Math.round((soma / 5) * 100) / 100,
        "Média = " + soma + " ÷ 5 = " + fmt(soma / 5) + ".", 1);
    }
    if (r < 0.75) {
      var ord = dados.slice().sort(function (a, b) { return a - b; });
      return q(classe, "Estatística", "Médio",
        "Qual é a mediana de " + dados.join(", ") + "?", ord[2],
        "Ordenando: " + ord.join(", ") + "; o valor central é " + ord[2] + ".");
    }
    var max = Math.max.apply(null, dados);
    var min = Math.min.apply(null, dados);
    return q(classe, "Estatística", "Fácil",
      "Qual é a amplitude de " + dados.join(", ") + "?", max - min,
      "Amplitude = máximo - mínimo = " + max + " - " + min + " = " + (max - min) + ".");
  }

  /* ---------------- CONTABILIDADE ---------------- */
  function cont(classe) {
    var r = Math.random();
    if (r < 0.4) {
      var C = rnd(10, 200) * 1000;
      var i = escolhe([5, 10, 12, 15]);
      var t = rnd(1, 4);
      return q(classe, "Contabilidade Geral", "Médio",
        "Juros simples de " + C + " kz à taxa de " + i + "% ao ano durante " + t + " ano(s)?",
        (C * i * t) / 100,
        "J = C × i × t = " + C + " × " + (i / 100) + " × " + t + " = " + fmt((C * i * t) / 100) + " kz.", 100);
    }
    if (r < 0.7) {
      var A = rnd(10, 90) * 1000;
      var P = rnd(5, 60) * 1000;
      return q(classe, "Contabilidade Geral", "Fácil",
        "Activo de " + A + " kz e passivo de " + P + " kz. Qual é o capital próprio?",
        A - P, "Capital próprio = Activo - Passivo = " + A + " - " + P + " = " + (A - P) + " kz.", 100);
    }
    var valor = rnd(5, 100) * 1000;
    var taxa = escolhe([5, 10, 14, 20]);
    return q(classe, "Contabilidade Geral", "Médio",
      "Qual é o IVA (" + taxa + "%) de uma compra de " + valor + " kz?",
      Math.round((valor * taxa) / 100),
      "IVA = " + valor + " × " + taxa + "% = " + fmt((valor * taxa) / 100) + " kz.", 100);
  }

  /* ---------------- ELETRICIDADE ---------------- */
  function ele(classe) {
    var r = Math.random();
    if (r < 0.4) {
      var U = escolhe([12, 24, 220, 380]);
      var R = rnd(2, 40);
      return q(classe, "Eletricidade Básica", "Médio",
        "Com " + U + " V e " + R + " Ω, qual é a corrente (A)?",
        Math.round((U / R) * 100) / 100, "I = U / R = " + U + " / " + R + " = " + fmt(U / R) + " A.", 1);
    }
    if (r < 0.75) {
      var u2 = escolhe([12, 220]);
      var i2 = rnd(1, 10);
      return q(classe, "Eletricidade Básica", "Fácil",
        "Qual é a potência de um aparelho com " + u2 + " V e " + i2 + " A?", u2 * i2,
        "P = U × I = " + u2 + " × " + i2 + " = " + u2 * i2 + " W.", 10);
    }
    var w = rnd(1, 20) * 100;
    var h = rnd(1, 8);
    return q(classe, "Eletricidade Básica", "Difícil",
      "Um aparelho de " + w + " W ligado " + h + " hora(s) consome quantos kWh?",
      (w * h) / 1000, "E = P × t = " + w + " W × " + h + " h = " + w * h + " Wh = " + fmt((w * h) / 1000) + " kWh.", 1);
  }

  var FAMILIAS = [
    { nomes: ["Matemática", "Matemática Aplicada"], fn: mat },
    { nomes: ["Física", "Física Médica", "Física das Radiações", "Física Óptica"], fn: fis },
    { nomes: ["Química", "Química Geral", "Química Clínica", "Química Orgânica", "Química Ambiental"], fn: qui },
    { nomes: ["Estatística", "Estatística Aplicada"], fn: est },
    { nomes: ["Contabilidade Geral", "Contabilidade Financeira", "Contabilidade Analítica", "Contabilidade Avançada"], fn: cont },
    { nomes: ["Eletricidade Básica", "Electrotecnia", "Medidas Elétricas", "Instalações Elétricas I", "Instalações Elétricas II"], fn: ele },
  ];

  function familia(disciplina) {
    var d = String(disciplina || "").trim();
    for (var i = 0; i < FAMILIAS.length; i++) {
      if (FAMILIAS[i].nomes.indexOf(d) >= 0) return FAMILIAS[i];
    }
    return null;
  }

  window.disciplinasGeradas = function () {
    var out = [];
    FAMILIAS.forEach(function (f) { out = out.concat(f.nomes); });
    return out;
  };

  /* Gera perguntas novas para a disciplina pedida. */
  window.gerarPerguntas = function (f) {
    f = f || {};
    var fam = familia(f.disciplina);
    if (!fam) return [];
    var quanto = f.quantidade || 25;
    var out = [];
    var vistos = {};
    var tentativas = 0;
    while (out.length < quanto && tentativas < quanto * 12) {
      tentativas++;
      var p = fam.fn(f.classe || "");
      if (!p || !p.opcoes || p.opcoes.length !== 4 || p.correta < 0) continue;
      var k = String(p.pergunta).toLowerCase();
      if (vistos[k]) continue;
      vistos[k] = 1;
      p.ministerio = f.ministerio || "MED";
      p.nivel = f.nivel;
      p.curso = f.curso;
      p.bloco = "gerador";
      p.unidade = f.unidade;
      out.push(p);
    }
    return out;
  };
})();
