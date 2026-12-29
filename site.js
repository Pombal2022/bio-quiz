/* Bio Quiz Pro — links externos, conteúdo configurável e GA4 opcional.
   Sem ID de analytics ou sem consentement explícito, nenhum script de analytics e carregado. */
(function () {
  "use strict";

  function config() {
    return window.BIO_QUIZ_SITE_CONFIG || {};
  }

  function hardenExternalLinks(root) {
    var scope = root || document;
    var links = scope.querySelectorAll("a[href]");
    for (var i = 0; i < links.length; i++) {
      var link = links[i];
      var href = link.getAttribute("href") || "";
      if (!/^https?:\/\//i.test(href)) continue;
      var url;
      try { url = new URL(href, window.location.href); } catch (e) { continue; }
      if (url.origin === window.location.origin) continue;
      link.target = "_blank";
      var rel = (link.getAttribute("rel") || "").split(/\s+/).filter(Boolean);
      ["noopener", "noreferrer"].forEach(function (value) {
        if (rel.indexOf(value) < 0) rel.push(value);
      });
      link.setAttribute("rel", rel.join(" "));
    }
  }

  function analyticsId() {
    var configured = config().googleAnalyticsId;
    if (configured) return String(configured).trim();
    var meta = document.querySelector('meta[name="google-analytics-id"]');
    return meta ? (meta.getAttribute("content") || "").trim() : "";
  }

  function loadAnalytics(id) {
    if (window.__bioQuizAnalyticsStarted || !/^G-[A-Z0-9]+$/i.test(id)) return;
    window.__bioQuizAnalyticsStarted = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", id, { anonymize_ip: true });
    var script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(id);
    document.head.appendChild(script);
  }

  function consentStored() {
    try { return window.localStorage.getItem("bio_quiz_analytics_consent"); }
    catch (e) { return null; }
  }

  function storeConsent(value) {
    try { window.localStorage.setItem("bio_quiz_analytics_consent", value); } catch (e) {}
  }

  function showAnalyticsConsent(id) {
    if (document.getElementById("analyticsConsent")) return;
    var banner = document.createElement("aside");
    banner.id = "analyticsConsent";
    banner.className = "analyticsConsent";
    banner.setAttribute("aria-label", "Consentimento para Google Analytics");
    var text = document.createElement("span");
    text.textContent = "Queres ajudar a melhorar o Bio Quiz? Aceitas o Google Analytics?";
    var accept = document.createElement("button");
    accept.type = "button";
    accept.textContent = "Aceitar";
    accept.onclick = function () {
      storeConsent("accepted");
      banner.remove();
      loadAnalytics(id);
    };
    var reject = document.createElement("button");
    reject.type = "button";
    reject.textContent = "Não, obrigado";
    reject.onclick = function () {
      storeConsent("rejected");
      banner.remove();
    };
    var privacy = document.createElement("a");
    privacy.href = "privacidade.html#analytics";
    privacy.textContent = "Saiba mais";
    banner.appendChild(text);
    banner.appendChild(privacy);
    banner.appendChild(accept);
    banner.appendChild(reject);
    document.body.appendChild(banner);
  }

  function initAnalytics() {
    var id = analyticsId();
    var validId = /^G-[A-Z0-9]+$/i.test(id);
    if (validId) {
      var pending = document.querySelectorAll("[data-analytics-pending]");
      for (var i = 0; i < pending.length; i++) pending[i].hidden = true;
    }
    if (!validId) return;
    var consent = consentStored();
    if (consent === "accepted") loadAnalytics(id);
    else if (!consent) showAnalyticsConsent(id);
  }

  function safeExternalUrl(value) {
    if (!value) return "";
    try {
      var base = /^https?:\/\//i.test(String(value))
        ? (config().siteUrl || window.location.href)
        : window.location.href;
      var url = new URL(String(value), base);
      return /^https?:$/.test(url.protocol) ? url.href : "";
    } catch (e) { return ""; }
  }

  function makeCard(item, className) {
    var card = document.createElement("article");
    card.className = className;
    ["nome", "resultado", "texto", "data"].forEach(function (key) {
      if (!item[key]) return;
      var p = document.createElement("p");
      p.className = key === "nome" ? "proofName" : key;
      p.textContent = String(item[key]);
      card.appendChild(p);
    });
    return card;
  }

  function initConfiguredContent() {
    var cfg = config();
    var business = cfg.business || {};

    /* O link de direcções só existe quando o dono forneceu um mapa real. */
    var mapLink = document.querySelector("[data-bio-quiz-map-link]");
    var mapUrl = safeExternalUrl(business.mapUrl);
    if (mapLink && mapUrl) {
      mapLink.href = mapUrl;
      mapLink.removeAttribute("aria-disabled");
      mapLink.removeAttribute("data-pending");
      mapLink.target = "_blank";
      mapLink.rel = "noopener noreferrer";
      mapLink.textContent = "Abrir direcções no Google Maps";
    }

    /* A fotografia real substitui o logótipo somente quando existe um ficheiro configurado. */
    var photo = document.querySelector("[data-bio-quiz-real-photo]");
    var photoUrl = safeExternalUrl(business.photo);
    if (photo && photoUrl) {
      photo.src = photoUrl;
      photo.alt = "Fotografia real do atendimento Bio Quiz Pro";
      photo.hidden = false;
      var placeholder = document.querySelector("[data-bio-quiz-photo-placeholder]");
      if (placeholder) placeholder.hidden = true;
    }

    [["reviews", "[data-bio-quiz-reviews]"], ["customerCases", "[data-bio-quiz-cases]"]].forEach(function (pair) {
      var list = document.querySelector(pair[1]);
      var items = Array.isArray(cfg[pair[0]]) ? cfg[pair[0]] : [];
      if (!list || !items.length) return;
      list.textContent = "";
      items.forEach(function (item) {
        if (item && typeof item === "object") list.appendChild(makeCard(item, "proofCard"));
      });
      var pendingSelector = pair[0] === "customerCases"
        ? "[data-customer-cases-pending]"
        : "[data-reviews-pending]";
      var pending = document.querySelector(pendingSelector);
      if (pending) pending.hidden = true;
    });
  }

  function initLocalSchema() {
    var business = config().business || {};
    if (!business.address && !business.mapUrl) return;
    var configuredMap = safeExternalUrl(business.mapUrl);
    var scripts = document.querySelectorAll('script[type="application/ld+json"]');
    for (var i = 0; i < scripts.length; i++) {
      var data;
      try { data = JSON.parse(scripts[i].textContent); } catch (e) { continue; }
      var changed = false;
      function visit(node) {
        if (!node || typeof node !== "object") return;
        if (node["@type"] === "LocalBusiness") {
          if (business.address) {
            node.address = typeof business.address === "object" ? business.address : {
              "@type": "PostalAddress",
              streetAddress: String(business.address),
              addressCountry: "AO"
            };
            node.description = "Serviço digital de estudo em Angola. Atendimento pelo WhatsApp.";
            changed = true;
          }
          if (configuredMap) {
            node.hasMap = configuredMap;
            changed = true;
          }
        }
        Object.keys(node).forEach(function (key) { visit(node[key]); });
      }
      visit(data);
      if (changed) scripts[i].textContent = JSON.stringify(data).replace(/</g, "\\u003c");
    }
  }

  function initThankYou() {
    var message = document.querySelector("[data-thank-you-message]");
    if (!message) return;
    try {
      var origin = new URL(window.location.href).searchParams.get("origem");
      if (origin === "whatsapp") {
        message.textContent = "Obrigado por enviares a mensagem pelo WhatsApp. Continua a conversa por lá para confirmares a tua classe, o teste ou o pagamento.";
      }
    } catch (e) {}
  }

  function init() {
    hardenExternalLinks(document);
    initConfiguredContent();
    initLocalSchema();
    initThankYou();
    initAnalytics();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
