/* ReadEase popup: reads and writes settings, shows a live preview. */
(async () => {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const PREVIEW_FONT_PX = 16;
  const PREVIEW_PADDING_PX = 14;

  let s = { ...READEASE_DEFAULTS };
  try {
    s = await chrome.storage.sync.get(READEASE_DEFAULTS);
  } catch (err) {
    console.warn("ReadEase: could not read settings.", err);
  }

  // Which site are we on? Only http(s) pages can be switched off per site.
  let host = null;
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    const url = new URL(tab.url);
    if (url.protocol === "http:" || url.protocol === "https:") host = url.hostname;
  } catch (_) {
    /* No access to the tab URL: hide the per-site switch. */
  }

  /* ---------- Build font and color choices ---------- */

  const fontsEl = $("fonts");
  for (const [key, f] of Object.entries(READEASE_FONTS)) {
    const label = document.createElement("label");
    const input = document.createElement("input");
    input.type = "radio";
    input.name = "font";
    input.value = key;
    const text = document.createElement("span");
    text.textContent = f.label;
    text.style.fontFamily = f.family ? `${f.family}, sans-serif` : "Arial, sans-serif";
    label.append(input, text);
    fontsEl.append(label);
    input.addEventListener("change", () => set("font", key));
  }

  const themesEl = $("themes");
  for (const [key, t] of Object.entries(READEASE_THEMES)) {
    const label = document.createElement("label");
    const input = document.createElement("input");
    input.type = "radio";
    input.name = "theme";
    input.value = key;
    const swatch = document.createElement("span");
    swatch.className = "swatch";
    swatch.textContent = "Aa";
    swatch.style.background = t.bg || "#FFFFFF";
    swatch.style.color = t.fg || "#1B2B3A";
    const name = document.createElement("span");
    name.className = "name";
    name.textContent = t.label;
    label.append(input, swatch, name);
    themesEl.append(label);
    input.addEventListener("change", () => set("theme", key));
  }

  /* ---------- Saving ---------- */

  // chrome.storage.sync allows about 120 writes a minute, so wait for sliders to settle.
  let saveTimer = 0;
  function save() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => chrome.storage.sync.set(s), 200);
  }

  function set(key, value) {
    s[key] = value;
    render();
    save();
  }

  /* ---------- Rendering ---------- */

  function render() {
    $("enabled").checked = s.enabled;
    for (const input of fontsEl.querySelectorAll("input")) input.checked = input.value === s.font;
    for (const input of themesEl.querySelectorAll("input")) input.checked = input.value === s.theme;

    $("letterSpacing").value = s.letterSpacing;
    $("letterSpacingOut").textContent = `${Math.round(s.letterSpacing * 100)}%`;
    $("wordSpacing").value = s.wordSpacing;
    $("wordSpacingOut").textContent = `${Math.round(s.wordSpacing * 100)}%`;
    $("lineHeight").value = s.lineHeight;
    $("lineHeightOut").textContent = Number(s.lineHeight).toFixed(1);
    $("maxWidth").value = s.maxWidth || 100;
    $("maxWidthOut").textContent = s.maxWidth ? `${s.maxWidth} chars` : "No limit";
    $("ruler").checked = s.ruler;
    $("rulerHeight").value = s.rulerHeight;
    $("rulerHeightOut").textContent = `${s.rulerHeight}px`;

    if (host) {
      $("siteRow").hidden = false;
      $("siteLabel").textContent = `Use on ${host}`;
      $("site").checked = !s.disabledSites.includes(host);
    }

    renderPreview();
  }

  function renderPreview() {
    const font = READEASE_FONTS[s.font] || READEASE_FONTS.default;
    const theme = READEASE_THEMES[s.theme] || READEASE_THEMES.none;
    const preview = $("preview");
    const sample = $("sample");

    sample.style.fontFamily = font.family ? `${font.family}, sans-serif` : "Arial, sans-serif";
    sample.style.letterSpacing = `${s.letterSpacing}em`;
    sample.style.wordSpacing = `${s.wordSpacing}em`;
    sample.style.lineHeight = s.lineHeight;
    preview.style.background = theme.bg || "#FFFFFF";
    preview.style.color = theme.fg || "#1B2B3A";

    // Highlight the second line, the way the reading ruler would.
    const linePx = s.lineHeight * PREVIEW_FONT_PX;
    const band = $("band");
    band.style.top = `${PREVIEW_PADDING_PX + linePx}px`;
    band.style.height = `${linePx}px`;
  }

  /* ---------- Wire up controls ---------- */

  $("enabled").addEventListener("change", (e) => set("enabled", e.target.checked));
  $("letterSpacing").addEventListener("input", (e) => set("letterSpacing", +e.target.value));
  $("wordSpacing").addEventListener("input", (e) => set("wordSpacing", +e.target.value));
  $("lineHeight").addEventListener("input", (e) => set("lineHeight", +e.target.value));
  $("maxWidth").addEventListener("input", (e) => {
    const v = +e.target.value;
    set("maxWidth", v >= 100 ? 0 : v);
  });
  $("ruler").addEventListener("change", (e) => set("ruler", e.target.checked));
  $("rulerHeight").addEventListener("input", (e) => set("rulerHeight", +e.target.value));

  $("site").addEventListener("change", (e) => {
    const others = s.disabledSites.filter((h) => h !== host);
    set("disabledSites", e.target.checked ? others : [...others, host]);
  });

  $("reset").addEventListener("click", () => {
    const keep = s.disabledSites;
    s = { ...READEASE_DEFAULTS, disabledSites: keep };
    render();
    save();
  });

  render();
})();
