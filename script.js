/* The engine. You normally don't need to edit this file — edit config.js instead. */
(function () {
  "use strict";

  var C = window.SITE_CONFIG || {};
  var T = typeof C.activeTheme === "string" ? (C.themes || {})[C.activeTheme] : C.activeTheme;
  if (!T) { T = Object.values(C.themes || {})[0] || {}; }

  var bgCfg = T.background || {};
  var dotsCfg = T.dots || {};
  var logoCfg = T.logo || {};
  var txt = T.text || {};
  var btn = T.button || {};

  var root = document.documentElement;
  function setVar(k, v) { if (v !== undefined && v !== null && v !== "") root.style.setProperty(k, v); }

  /* ---------- Fonts (Google Fonts) ---------- */
  function loadFont(name) {
    if (!name) return;
    var fam = encodeURIComponent(name).replace(/%20/g, "+");
    function add(href, onerr) {
      var l = document.createElement("link");
      l.rel = "stylesheet"; l.href = href;
      if (onerr) l.onerror = onerr;
      document.head.appendChild(l);
    }
    add("https://fonts.googleapis.com/css2?family=" + fam + ":wght@400;600;700;800&display=swap", function () {
      // some fonts only have one weight → retry plain
      add("https://fonts.googleapis.com/css2?family=" + fam + "&display=swap");
    });
  }
  loadFont(txt.nameFont);
  if (txt.bodyFont !== txt.nameFont) loadFont(txt.bodyFont);

  setVar("--name-font", txt.nameFont ? '"' + txt.nameFont + '", sans-serif' : "");
  setVar("--body-font", txt.bodyFont ? '"' + txt.bodyFont + '", sans-serif' : "");
  setVar("--name-weight", txt.nameWeight);
  setVar("--name-color", txt.nameColor);
  setVar("--tagline-color", txt.taglineColor);
  setVar("--name-shadow", txt.nameShadow);
  setVar("--footer-color", txt.footerColor);

  /* ---------- Buttons vars ---------- */
  setVar("--btn-bg", btn.background);
  setVar("--btn-text", btn.textColor);
  setVar("--btn-sub", btn.subtitleColor);
  setVar("--btn-border", btn.borderColor);
  setVar("--btn-shadow", btn.shadowColor);
  setVar("--btn-radius", btn.radius);
  setVar("--btn-hover-bg", btn.hoverBackground);
  setVar("--btn-hover-text", btn.hoverTextColor);
  setVar("--btn-hover-glow", btn.hoverGlow);

  /* ---------- Logo vars ---------- */
  setVar("--logo-size", (logoCfg.size || 140) + "px");
  setVar("--logo-border", logoCfg.borderColor);
  setVar("--logo-glow", logoCfg.glow);

  /* ---------- Background ---------- */
  var bg = document.getElementById("bg");
  var overlay = document.getElementById("overlay");

  if (bgCfg.type === "image" && bgCfg.image) {
    bg.style.backgroundImage = 'url("' + bgCfg.image + '")';
    if (bgCfg.blur) { bg.style.filter = "blur(" + bgCfg.blur + "px)"; bg.classList.add("blur"); }
    if (bgCfg.overlay) {
      overlay.style.background = bgCfg.overlay;
      overlay.style.opacity = bgCfg.overlayOpacity != null ? bgCfg.overlayOpacity : 0.4;
    }
  } else {
    var colors = (bgCfg.colors && bgCfg.colors.length ? bgCfg.colors : ["#222", "#444"]).join(", ");
    bg.style.backgroundImage = "linear-gradient(" + (bgCfg.angle != null ? bgCfg.angle : 135) + "deg, " + colors + ")";
    if (bgCfg.animated) {
      bg.classList.add("animated");
      setVar("--bg-speed", (bgCfg.speed || 18) + "s");
    }
  }

  /* ---------- Floating dots ---------- */
  if (dotsCfg.show && dotsCfg.count > 0) {
    var dots = document.getElementById("dots");
    setVar("--dot-color", dotsCfg.color);
    for (var i = 0; i < dotsCfg.count; i++) {
      var d = document.createElement("span");
      var s = 2 + Math.random() * 3;
      d.className = "dot";
      d.style.width = d.style.height = s + "px";
      d.style.left = Math.random() * 100 + "%";
      d.style.top = Math.random() * 100 + "%";
      d.style.setProperty("--dur", 4 + Math.random() * 5 + "s");
      d.style.setProperty("--delay", Math.random() * 6 + "s");
      dots.appendChild(d);
    }
  }

  /* ---------- Text content ---------- */
  document.title = C.pageTitle || C.name || "Links";

  var logo = document.getElementById("logo");
  if (C.logo) {
    logo.src = C.logo;
    var fav = document.createElement("link");
    fav.rel = "icon"; fav.href = C.logo;
    document.head.appendChild(fav);
  } else {
    logo.style.display = "none";
  }

  document.getElementById("name").textContent = C.name || "";
  document.getElementById("tagline").textContent = C.tagline || "";
  document.getElementById("footer").textContent =
    (C.footer || "").replace("{year}", new Date().getFullYear());

  /* ---------- Icons (built in) ---------- */
  var PHONE = "M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z";
  var TIKTOK = "M16.6 5.8c-.7-.8-1.1-1.8-1.1-2.8h-3v12.4c0 1.4-1.1 2.5-2.5 2.5s-2.5-1.1-2.5-2.5 1.1-2.5 2.5-2.5c.3 0 .5 0 .8.1V9.9c-.3 0-.5-.1-.8-.1-3 0-5.5 2.5-5.5 5.5s2.5 5.5 5.5 5.5 5.5-2.5 5.5-5.5V9.2c1.1.8 2.4 1.3 3.8 1.3V7.5c-1.1 0-2.2-.7-2.7-1.7z";

  function svg(inner) { return '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' + inner + "</svg>"; }

  var ICONS = {
    instagram: svg(
      '<defs><linearGradient id="igg" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#FEDA75"/><stop offset=".3" stop-color="#FA7E1E"/><stop offset=".55" stop-color="#D62976"/><stop offset=".8" stop-color="#962FBF"/><stop offset="1" stop-color="#4F5BD5"/></linearGradient></defs>' +
      '<rect width="24" height="24" rx="6" fill="url(#igg)"/>' +
      '<rect x="5.5" y="5.5" width="13" height="13" rx="4" fill="none" stroke="#fff" stroke-width="1.8"/>' +
      '<circle cx="12" cy="12" r="3.1" fill="none" stroke="#fff" stroke-width="1.8"/>' +
      '<circle cx="16.3" cy="7.7" r="1" fill="#fff"/>'
    ),
    facebook: svg(
      '<rect width="24" height="24" rx="6" fill="#1877F2"/>' +
      '<path fill="#fff" d="M13.5 21v-8h2.7l.4-3.2h-3.1V7.8c0-.9.3-1.5 1.6-1.5h1.6V3.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.4H7.6V13h2.7v8h3.2z"/>'
    ),
    tiktok: svg(
      '<rect width="24" height="24" rx="6" fill="#000"/>' +
      '<path transform="translate(3.4 3.4) scale(.72)" fill="#FE2C55" d="' + TIKTOK + '"/>' +
      '<path transform="translate(2.6 2.6) scale(.72)" fill="#25F4EE" d="' + TIKTOK + '"/>' +
      '<path transform="translate(3 3) scale(.72)" fill="#fff" d="' + TIKTOK + '"/>'
    ),
    whatsapp: svg(
      '<rect width="24" height="24" rx="6" fill="#25D366"/>' +
      '<path d="M12 4.8a7.2 7.2 0 0 0-6.2 10.9L4.8 19.2l3.6-.95A7.2 7.2 0 1 0 12 4.8z" fill="none" stroke="#fff" stroke-width="1.7" stroke-linejoin="round"/>' +
      '<path transform="translate(8.1 8.1) scale(.34)" fill="#fff" d="' + PHONE + '"/>'
    ),
    phone: svg(
      '<rect width="24" height="24" rx="6" fill="#34C759"/>' +
      '<path transform="translate(5.2 5.2) scale(.62)" fill="#fff" d="' + PHONE + '"/>'
    ),
    map: svg(
      '<rect width="24" height="24" rx="6" fill="#f4f4f4"/>' +
      '<path transform="translate(2.4 2.2) scale(.8)" fill="#EA4335" d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>'
    ),
    review: svg(
      '<rect width="24" height="24" rx="6" fill="#3b4a7a"/>' +
      '<path transform="translate(3.6 3.4) scale(.7)" fill="#FFC107" d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>'
    ),
    email: svg(
      '<rect width="24" height="24" rx="6" fill="#EA4335"/>' +
      '<path transform="translate(3.2 3.2) scale(.73)" fill="#fff" d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>'
    ),
    youtube: svg(
      '<rect width="24" height="24" rx="6" fill="#FF0000"/>' +
      '<path fill="#fff" d="M9.8 8.4v7.2l6.2-3.6z"/>'
    ),
    telegram: svg(
      '<rect width="24" height="24" rx="6" fill="#229ED9"/>' +
      '<path transform="translate(3 3) scale(.75)" fill="#fff" d="M4 11.6l15-6c.7-.3 1.3.2 1.1 1.1l-2.5 12c-.2.8-.7 1-1.4.6l-3.8-2.8-1.8 1.8c-.2.2-.4.4-.8.4l.3-3.9 7-6.3c.3-.3-.1-.4-.5-.2l-8.7 5.5-3.7-1.2c-.8-.3-.8-.8.2-1.1z"/>'
    ),
    website: svg(
      '<rect width="24" height="24" rx="6" fill="#4b5563"/>' +
      '<g fill="none" stroke="#fff" stroke-width="1.5"><circle cx="12" cy="12" r="6.5"/><ellipse cx="12" cy="12" rx="2.8" ry="6.5"/><path d="M5.5 12h13"/></g>'
    ),
    x: svg(
      '<rect width="24" height="24" rx="6" fill="#000"/>' +
      '<path d="M7 6.5l10 11M17 6.5l-10 11" stroke="#fff" stroke-width="2" stroke-linecap="round"/>'
    )
  };

  function iconNode(key) {
    if (!key) return null;
    var span = document.createElement("span");
    span.className = "ico";
    if (ICONS[key]) {
      span.innerHTML = ICONS[key];
    } else if (/[./]/.test(key)) {            // image file or link
      var img = document.createElement("img");
      img.src = key; img.alt = "";
      span.appendChild(img);
    } else {                                   // emoji / text
      span.textContent = key;
    }
    return span;
  }

  /* ---------- Buttons ---------- */
  var nav = document.getElementById("links");
  nav.setAttribute("data-hover", btn.hoverEffect || "lift");

  (C.links || []).forEach(function (l, i) {
    var a = document.createElement("a");
    a.className = "btn";
    a.href = l.url || "#";
    if (/^https?:/i.test(a.href)) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
    a.style.animationDelay = 0.25 + i * 0.07 + "s";

    // per-button color overrides
    if (l.background)      a.style.setProperty("--btn-bg", l.background);
    if (l.textColor)       a.style.setProperty("--btn-text", l.textColor);
    if (l.hoverBackground) a.style.setProperty("--btn-hover-bg", l.hoverBackground);
    if (l.hoverTextColor)  a.style.setProperty("--btn-hover-text", l.hoverTextColor);

    var ic = iconNode(l.icon);
    if (ic) a.appendChild(ic);

    var t = document.createElement("span");
    t.className = "txt";
    var lbl = document.createElement("span");
    lbl.className = "lbl";
    lbl.textContent = l.label || "";
    t.appendChild(lbl);
    if (l.subtitle) {
      var s = document.createElement("span");
      s.className = "sub";
      s.textContent = l.subtitle;
      t.appendChild(s);
    }
    a.appendChild(t);
    nav.appendChild(a);
  });
})();
