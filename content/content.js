/* ReadEase content script: restyles the page and draws the reading ruler. */
(() => {
  "use strict";

  const STYLE_ID = "readease-style";
  const host = location.hostname;
  let settings = { ...READEASE_DEFAULTS };
  let styleEl = null;
  let ruler = null;
  let rulerY = Math.round(window.innerHeight / 2);
  let frame = 0;

  // Elements we never restyle: code, icon fonts, SVG, canvas, math.
  const SAFE =
    ':not(pre):not(pre *):not(code):not(kbd):not(samp):not(svg):not(svg *):not(canvas):not(math):not(math *)' +
    ':not(i):not([class*="icon" i]):not([class*="fa-" i]):not([class*="glyph" i])' +
    ":not(.material-icons):not(.material-symbols-outlined)";
  // Form controls keep their own colors so they stay recognisable.
  const NOT_CONTROL = ":not(input):not(textarea):not(select):not(button)";
  const ROOT = 'html[data-readease="on"]';
  const ALL = `${ROOT} body *${SAFE}`;

  function isActive(s) {
    return s.enabled && !s.disabledSites.includes(host);
  }

  function fontFaces(fontKey) {
    const url = (file) => chrome.runtime.getURL("fonts/" + file);
    const face = (name, file, weight) =>
      `@font-face{font-family:"${name}";src:url("${url(file)}") format("woff2");font-weight:${weight};font-style:normal;font-display:swap}`;
    const map = {
      lexend: ["ReadEase Lexend", "lexend"],
      atkinson: ["ReadEase Atkinson", "atkinson"],
      opendyslexic: ["ReadEase OpenDyslexic", "opendyslexic"],
    };
    const entry = map[fontKey];
    if (!entry) return "";
    return face(entry[0], `${entry[1]}-400.woff2`, 400) + face(entry[0], `${entry[1]}-700.woff2`, 700);
  }

  function buildCSS(s) {
    const font = READEASE_FONTS[s.font] || READEASE_FONTS.default;
    const theme = READEASE_THEMES[s.theme] || READEASE_THEMES.none;
    const headingLH = Math.max(1.2, +(s.lineHeight - 0.4).toFixed(2));

    let css = font.family ? fontFaces(s.font) : "";
    css += `:root{--re-ls:${s.letterSpacing}em;--re-ws:${s.wordSpacing}em;--re-lh:${s.lineHeight};--re-lh-h:${headingLH}}`;

    const rules = [
      "letter-spacing:var(--re-ls) !important",
      "word-spacing:var(--re-ws) !important",
      "line-height:var(--re-lh) !important",
    ];
    if (font.family) rules.push(`font-family:${font.family},sans-serif !important`);
    css += `${ROOT} body,${ALL}{${rules.join(";")}}`;
    css += `${ROOT} body :is(h1,h2,h3,h4,h5,h6)${SAFE}{line-height:var(--re-lh-h) !important}`;

    if (s.maxWidth > 0) {
      css += `${ROOT} body :is(p,li,dd,blockquote)${SAFE}{max-width:${s.maxWidth}ch !important}`;
    }

    if (theme.bg) {
      css += `${ROOT},${ROOT} body{background-color:${theme.bg} !important;color:${theme.fg} !important}`;
      css += `${ALL}${NOT_CONTROL}{background-color:${theme.bg} !important;color:${theme.fg} !important}`;
      css += `${ROOT} body a${SAFE},${ROOT} body a *${SAFE}{color:${theme.link} !important}`;
    }
    return css;
  }

  /* ---------- Reading ruler ---------- */

  function makeMask(edge) {
    const el = document.createElement("div");
    el.setAttribute("aria-hidden", "true");
    el.style.cssText =
      "position:fixed;left:0;right:0;pointer-events:none;z-index:2147483647;" +
      "background:rgba(0,0,0,.5);" +
      `border-${edge}:2px solid #FFD84D;box-sizing:border-box;`;
    return el;
  }

  function placeRuler() {
    frame = 0;
    if (!ruler) return;
    const half = settings.rulerHeight / 2;
    const topH = Math.max(0, rulerY - half);
    const bottomTop = Math.min(window.innerHeight, rulerY + half);
    ruler.top.style.top = "0";
    ruler.top.style.height = topH + "px";
    ruler.bottom.style.top = bottomTop + "px";
    ruler.bottom.style.bottom = "0";
  }

  function schedulePlace() {
    if (!frame) frame = requestAnimationFrame(placeRuler);
  }

  function onPointer(e) {
    const point = e.touches ? e.touches[0] : e;
    if (!point) return;
    rulerY = point.clientY;
    schedulePlace();
  }

  function showRuler() {
    if (!ruler) {
      ruler = { top: makeMask("bottom"), bottom: makeMask("top") };
      document.documentElement.append(ruler.top, ruler.bottom);
      window.addEventListener("mousemove", onPointer, { passive: true });
      window.addEventListener("touchmove", onPointer, { passive: true });
      window.addEventListener("resize", schedulePlace, { passive: true });
    }
    placeRuler();
  }

  function hideRuler() {
    if (!ruler) return;
    ruler.top.remove();
    ruler.bottom.remove();
    ruler = null;
    window.removeEventListener("mousemove", onPointer);
    window.removeEventListener("touchmove", onPointer);
    window.removeEventListener("resize", schedulePlace);
  }

  /* ---------- Apply settings ---------- */

  function apply() {
    const active = isActive(settings);
    if (!styleEl) {
      styleEl = document.createElement("style");
      styleEl.id = STYLE_ID;
      document.documentElement.appendChild(styleEl);
    }
    document.documentElement.setAttribute("data-readease", active ? "on" : "off");
    styleEl.textContent = active ? buildCSS(settings) : "";
    if (active && settings.ruler) showRuler();
    else hideRuler();
  }

  async function load() {
    try {
      settings = await chrome.storage.sync.get(READEASE_DEFAULTS);
    } catch (err) {
      console.warn("ReadEase: could not read settings, using defaults.", err);
    }
    apply();
  }

  chrome.storage.onChanged.addListener((_changes, area) => {
    if (area === "sync") load();
  });

  // Alt+Shift+R turns the reading ruler on or off.
  window.addEventListener("keydown", (e) => {
    if (e.altKey && e.shiftKey && e.code === "KeyR") {
      chrome.storage.sync.set({ ruler: !settings.ruler });
    }
  });

  load();
})();
