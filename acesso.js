/* acesso.js - Porta de acesso: nome + c贸digo recebido por WhatsApp. N茫o altera o design nem o Firebase do index.html. Usa a vari谩vel "db" que o index.html j谩 cria. */
(function () {
  if (window.__acessoIni) return;
  window.__acessoIni = true;

  var WA = "244950379385"; /* WhatsApp de vendas (Angola +244) */
  var PIN_GERADOR =
    "ALTERA-ESTE-PIN"; /* PIN para abrir o gerador de c贸digos (link#gerar). MUDA ISTO! */
  var LS = "bio_acesso_v1",
    DEVK = "bio_dev_v1",
    DIA = 86400000;

  var IN =
    "width:100%;box-sizing:border-box;padding:15px;margin:0 0 12px;border:2px solid #cbd5e1;border-radius:14px;font-size:17px;font-family:inherit;";
  var BT =
    "width:100%;box-sizing:border-box;padding:15px;margin:0 0 10px;border:0;border-radius:14px;font-size:17px;font-weight:700;color:#fff;font-family:inherit;cursor:pointer;";

  function $(t, s, h) {
    var e = document.createElement(t);
    if (s) e.style.cssText = s;
    if (h !== undefined) e.innerHTML = h;
    return e;
  }
  function id(i) {
    return document.getElementById(i);
  }

  function dev() {
    var d = null;
    try {
      d = localStorage.getItem(DEVK);
      if (!d) {
        d =
          "D" +
          Date.now().toString(36) +
          Math.random().toString(36).slice(2, 8);
        localStorage.setItem(DEVK, d);
      }
    } catch (e) {
      d = d || "D-sem-storage";
    }
    return d;
  }
  function lerLocal() {
    try {
      return JSON.parse(localStorage.getItem(LS) || "null");
    } catch (e) {
      return null;
    }
  }
  function gravarLocal(a) {
    try {
      localStorage.setItem(LS, JSON.stringify(a));
    } catch (e) {}
  }
  function limpar() {
    try {
      localStorage.removeItem(LS);
    } catch (e) {}
  }

  function valido(a) {
    if (!a || a.dev !== dev()) return false;
    var agora = Date.now();
    if (a.visto && agora < a.visto - DIA)
      return false; /* rel贸gio do telem贸vel atrasado: pede liga莽茫o 脿 net */
    if (a.expira <= agora) return false;
    a.visto = Math.max(a.visto || 0, agora);
    gravarLocal(a);
    return true;
  }

  function comDb(f, n) {
    if (typeof db !== "undefined" && db && db.collection) {
      f();
      return;
    }
    if (n > 40) return;
    setTimeout(function () {
      comDb(f, n + 1);
    }, 250);
  }

  function definirNome(nome) {
    try {
      var i = id("inputNome");
      if (i && typeof salvarNome === "function") {
        i.value = nome;
        var r = salvarNome();
        if (r && r.catch) r.catch(function () {});
      }
    } catch (e) {}
  }

  /* ---------- Porta de entrada ---------- */
  function portao(aviso) {
    var antigo = id("portaoAcesso");
    if (antigo) antigo.remove();
    var ov = $(
      "div",
      "position:fixed;top:0;left:0;right:0;bottom:0;z-index:99999;overflow:auto;background:linear-gradient(160deg,#0b1220,#1e3a8a);display:flex;align-items:center;justify-content:center;padding:20px;font-family:inherit;"
    );
    ov.id = "portaoAcesso";
    var box = $(
      "div",
      "background:#fff;border-radius:24px;padding:28px 22px;width:100%;max-width:420px;box-shadow:0 20px 50px rgba(0,0,0,.35);"
    );
    box.innerHTML =
      '<h2 style="margin:0 0 6px;color:#0f172a;font-size:24px">馃攼 BIOMED MASTER PRO</h2>' +
      '<p style="margin:0 0 18px;color:#475569;font-size:15px">Escreve o teu nome e o c贸digo de acesso que recebeste no WhatsApp.</p>' +
      '<input id="pgNome" placeholder="O teu nome" autocomplete="name" style="' +
      IN +
      '">' +
      '<input id="pgCod" placeholder="C贸digo (ex: BIO-ANDRE-30D-K7P2)" autocapitalize="characters" autocomplete="off" style="' +
      IN +
      'text-transform:uppercase;">' +
      '<button id="pgEntrar" style="' +
      BT +
      'background:#22c55e;">Entrar</button>' +
      '<button id="pgWa" style="' +
      BT +
      'background:#0f172a;">馃挰 Pedir c贸digo no WhatsApp</button>' +
      '<p id="pgMsg" style="margin:6px 0 0;min-height:20px;color:#b91c1c;font-size:14px;font-weight:600"></p>';
    ov.appendChild(box);
    document.body.appendChild(ov);
    document.body.style.overflow = "hidden";
    var msg = function (t, ok) {
      var m = id("pgMsg");
      m.textContent = t;
      m.style.color = ok ? "#15803d" : "#b91c1c";
    };
    if (aviso) msg(aviso);
    var a = lerLocal();
    if (a && a.nome) id("pgNome").value = a.nome;
    id("pgWa").onclick = function () {
      var n = id("pgNome").value.trim();
      var t =
        "Ol谩! Quero o c贸digo de acesso ao BIOMED MASTER PRO." +
        (n ? " O meu nome 茅 " + n + "." : "");
      window.open(
        "https://wa.me/" + WA + "?text=" + encodeURIComponent(t),
        "_blank"
      );
    };
    var entrar = function () {
      var nome = id("pgNome")
        .value.replace(/[<>&"']/g, "")
        .trim()
        .slice(0, 30);
      var cod = id("pgCod").value.toUpperCase().replace(/\s+/g, "");
      if (nome.length < 2) {
        msg("Escreve o teu nome.");
        return;
      }
      if (!cod) {
        msg("Escreve o c贸digo de acesso.");
        return;
      }
      if (!navigator.onLine) {
        msg(
          "馃摯 Precisas de net para activar o c贸digo (s贸 da primeira vez)."
        );
        return;
      }
      if (typeof db === "undefined" || !db || !db.collection) {
        msg("A ligar ao servidor... tenta outra vez dentro de segundos.");
        return;
      }
      var btn = id("pgEntrar");
      btn.disabled = true;
      msg("A verificar...", true);
      var d = dev(),
        ref = db.collection("acessos").doc(cod);
      db.runTransaction(function (t) {
        return t.get(ref).then(function (s) {
          if (!s.exists) throw new Error("鉂� C贸digo inv谩lido.");
          var c = s.data(),
            agora = Date.now();
          if (c.ativo === false)
            throw new Error(
              "鉂� C贸digo desactivado. Fala connosco no WhatsApp."
            );
          if (c.dispositivo && c.dispositivo !== d)
            throw new Error(
              "鈿狅笍 Este c贸digo j谩 est谩 a ser usado noutro telem贸vel."
            );
          var exp = c.expiraEm;
          if (!c.dispositivo) {
            exp = agora + (Number(c.dias) || 30) * DIA;
            t.update(ref, {
              dispositivo: d,
              ativadoEm: agora,
              expiraEm: exp,
              nomeUsado: nome,
            });
          }
          if (!exp || exp <= agora)
            throw new Error("鈴� C贸digo expirado. Pede um novo no WhatsApp.");
          return exp;
        });
      })
        .then(function (exp) {
          var a = {
            cod: cod,
            nome: nome,
            dev: d,
            expira: exp,
            visto: Date.now(),
          };
          gravarLocal(a);
          definirNome(nome);
          window.__acessoOk = true;
          ov.remove();
          document.body.style.overflow = "";
          avisoExpira(a);
        })
        .catch(function (e) {
          btn.disabled = false;
          msg(
            e && e.message ? e.message : "Erro de liga莽茫o. Tenta outra vez."
          );
        });
    };
    id("pgEntrar").onclick = entrar;
    id("pgCod").onkeydown = function (e) {
      if (e.key === "Enter") entrar();
    };
  }

  /* ---------- Aviso de expira莽茫o (ajuda a renovar) ---------- */
  function avisoExpira(a) {
    var dias = Math.ceil((a.expira - Date.now()) / DIA);
    if (dias > 3) return;
    var b = $(
      "div",
      "position:fixed;left:12px;right:12px;bottom:84px;z-index:9999;background:#f59e0b;color:#111827;border-radius:14px;padding:12px 14px;font-weight:700;text-align:center;box-shadow:0 6px 20px rgba(0,0,0,.25);"
    );
    b.textContent =
      "鈴� O teu acesso termina em " +
      dias +
      " dia(s). Toca para renovar no WhatsApp.";
    b.onclick = function () {
      window.open(
        "https://wa.me/" +
          WA +
          "?text=" +
          encodeURIComponent(
            "Ol谩! Quero renovar o meu acesso ao BIOMED MASTER PRO. Nome: " +
              (a.nome || "")
          ),
        "_blank"
      );
      b.remove();
    };
    document.body.appendChild(b);
    setTimeout(function () {
      if (b.parentNode) b.remove();
    }, 12000);
  }

  /* ---------- Revalida em segundo plano (c贸digo desactivado / outro telem贸vel) ---------- */
  function revalidar(a) {
    if (!navigator.onLine) return;
    comDb(function () {
      db.collection("acessos")
        .doc(a.cod)
        .get()
        .then(function (s) {
          var c = s.exists && s.data();
          if (
            !c ||
            c.ativo === false ||
            (c.dispositivo && c.dispositivo !== a.dev)
          ) {
            limpar();
            window.__acessoOk = false;
            portao("O teu acesso terminou. Pede um novo c贸digo no WhatsApp.");
          } else if (c.expiraEm) {
            a.expira = c.expiraEm;
            gravarLocal(a);
          }
        })
        .catch(function () {});
    }, 0);
  }

  /* ---------- Gerador de c贸digos (s贸 para ti): abre o teu link com #gerar no fim ---------- */
  function gerador() {
    var ov = $(
      "div",
      "position:fixed;top:0;left:0;right:0;bottom:0;z-index:99999;overflow:auto;background:#0f172a;display:flex;align-items:center;justify-content:center;padding:20px;font-family:inherit;"
    );
    var box = $(
      "div",
      "background:#fff;border-radius:24px;padding:26px 22px;width:100%;max-width:420px;"
    );
    box.innerHTML =
      '<h2 style="margin:0 0 14px;color:#0f172a">馃洜锔� Gerar c贸digo de acesso</h2>' +
      '<input id="gPin" type="password" placeholder="PIN do gerador" style="' +
      IN +
      '">' +
      '<input id="gNome" placeholder="Nome do cliente" style="' +
      IN +
      '">' +
      '<input id="gDias" type="number" value="30" min="1" placeholder="Dias de acesso" style="' +
      IN +
      '">' +
      '<button id="gGerar" style="' +
      BT +
      'background:#22c55e;">Gerar c贸digo</button>' +
      '<div id="gRes" style="margin-top:8px;color:#0f172a;font-size:15px"></div>' +
      '<button id="gFechar" style="' +
      BT +
      'background:#64748b;margin-top:10px;">Fechar</button>';
    ov.appendChild(box);
    document.body.appendChild(ov);
    id("gFechar").onclick = function () {
      ov.remove();
      location.hash = "";
      if (!window.__acessoOk && !valido(lerLocal())) portao();
    };
    id("gGerar").onclick = function () {
      var res = id("gRes");
      if (id("gPin").value !== PIN_GERADOR) {
        res.textContent = "鉂� PIN errado.";
        return;
      }
      var nome = id("gNome")
          .value.replace(/[<>&"']/g, "")
          .trim()
          .slice(0, 30),
        dias = parseInt(id("gDias").value, 10) || 30;
      if (nome.length < 2) {
        res.textContent = "Escreve o nome do cliente.";
        return;
      }
      if (!navigator.onLine || typeof db === "undefined") {
        res.textContent = "馃摯 Precisas de net.";
        return;
      }
      var AL = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789",
        r = "";
      var buf = new Uint8Array(4);
      if (window.crypto && crypto.getRandomValues) crypto.getRandomValues(buf);
      else for (var i = 0; i < 4; i++) buf[i] = Math.floor(Math.random() * 256);
      for (var j = 0; j < 4; j++) r += AL.charAt(buf[j] % AL.length);
      var p =
        nome
          .split(/\s+/)[0]
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
          .toUpperCase()
          .replace(/[^A-Z]/g, "")
          .slice(0, 8) || "ALUNO";
      var cod = "BIO-" + p + "-" + dias + "D-" + r;
      res.textContent = "A criar...";
      var ref = db.collection("acessos").doc(cod);
      ref
        .get()
        .then(function (s) {
          if (s.exists)
            throw new Error("C贸digo repetido, carrega outra vez em Gerar.");
          return ref.set({
            nome: nome,
            dias: dias,
            ativo: true,
            criadoEm: Date.now(),
            dispositivo: null,
          });
        })
        .then(function () {
          var link = location.origin + location.pathname;
          var txt =
            "Ol谩 " +
            nome +
            "! 馃憢\nO teu c贸digo de acesso ao BIOMED MASTER PRO 茅:\n\n" +
            cod +
            "\n\nAbre " +
            link +
            " , escreve o teu nome e este c贸digo. V谩lido por " +
            dias +
            " dias, num s贸 telem贸vel.";
          res.innerHTML =
            '<p style="font-size:22px;font-weight:800;margin:6px 0;word-break:break-all"></p>';
          res.firstChild.textContent = cod;
          var w = $("button", "", "馃挰 Enviar por WhatsApp");
          w.style.cssText = BT + "background:#16a34a;";
          w.onclick = function () {
            window.open(
              "https://wa.me/?text=" + encodeURIComponent(txt),
              "_blank"
            );
          };
          var c = $("button", "", "馃搵 Copiar mensagem");
          c.style.cssText = BT + "background:#2563eb;";
          c.onclick = function () {
            try {
              navigator.clipboard.writeText(txt);
              c.textContent = "鉁� Copiado";
            } catch (e) {
              c.textContent = "Copia manualmente: " + cod;
            }
          };
          res.appendChild(w);
          res.appendChild(c);
        })
        .catch(function (e) {
          res.textContent = "Erro: " + e.message;
        });
    };
  }

  function iniciar() {
    if (location.hash === "#gerar") {
      gerador();
      return;
    }
    var a = lerLocal();
    if (valido(a)) {
      window.__acessoOk = true;
      avisoExpira(a);
      revalidar(a);
      return;
    }
    portao(
      a && a.expira && a.expira <= Date.now()
        ? "鈴� O teu acesso expirou. Pede um novo c贸digo no WhatsApp."
        : ""
    );
  }
  if (document.body) iniciar();
  else document.addEventListener("DOMContentLoaded", iniciar);
})();
