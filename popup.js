(function () {
  const {
    PRESET_LIST,
    TEXTURES,
    FONTS,
    WIDTHS,
    LINE_HEIGHTS,
    SCENES,
    DEFAULT_SETTINGS,
    resolveTheme,
    resolveTextureName,
    resolveFontCss,
    normalizeTexture,
    normalizeBrightness,
    isNightHour,
  } = globalThis.WeReadPaperPresets;

  const card = document.querySelector(".card");
  const enabledToggle = document.getElementById("enabledToggle");
  const previewCard = document.getElementById("previewCard");
  const previewTexture = document.getElementById("previewTexture");
  const previewDim = document.getElementById("previewDim");
  const previewBadge = document.getElementById("previewBadge");
  const previewSentence = document.getElementById("previewSentence");
  const sceneBar = document.getElementById("sceneBar");
  const scheduleHint = document.getElementById("scheduleHint");
  const presetGrid = document.getElementById("presetGrid");
  const textureGrid = document.getElementById("textureGrid");
  const customRow = document.getElementById("customRow");
  const customColor = document.getElementById("customColor");
  const customHex = document.getElementById("customHex");
  const brightnessRange = document.getElementById("brightnessRange");
  const brightnessVal = document.getElementById("brightnessVal");
  const fontGroup = document.getElementById("fontGroup");
  const widthGroup = document.getElementById("widthGroup");
  const lhGroup = document.getElementById("lhGroup");
  const scheduleToggle = document.getElementById("scheduleToggle");
  const fabToggle = document.getElementById("fabToggle");
  const blendToggle = document.getElementById("blendToggle");
  const readerOnlyToggle = document.getElementById("readerOnlyToggle");
  const resetBtn = document.getElementById("resetBtn");

  let state = { ...DEFAULT_SETTINGS };

  function renderScenes() {
    sceneBar.innerHTML = "";
    for (const s of SCENES) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "scene-btn";
      btn.innerHTML = `<strong>${s.name}</strong><small>${s.desc}</small>`;
      btn.addEventListener("click", () => {
        save({ ...s.patch, autoSchedule: false });
      });
      sceneBar.appendChild(btn);
    }
  }

  function renderPresets() {
    presetGrid.innerHTML = "";
    for (const preset of PRESET_LIST) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "preset-btn";
      btn.dataset.preset = preset.id;
      btn.title = preset.desc;

      const swatch = document.createElement("span");
      swatch.className = "swatch";
      swatch.style.background = `linear-gradient(135deg, ${preset.paper} 55%, ${preset.outer} 100%)`;

      const label = document.createElement("span");
      label.textContent = preset.name;

      btn.appendChild(swatch);
      btn.appendChild(label);
      btn.addEventListener("click", () => {
        save({ preset: preset.id, autoSchedule: false, enabled: true });
      });
      presetGrid.appendChild(btn);
    }
  }

  function renderTextures() {
    textureGrid.innerHTML = "";
    for (const tex of TEXTURES) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "texture-btn";
      btn.dataset.texture = tex.id;
      btn.title = tex.desc;

      const chip = document.createElement("span");
      chip.className = "tex-chip";
      chip.dataset.tex = tex.id;

      const label = document.createElement("span");
      label.textContent = tex.name;

      btn.appendChild(chip);
      btn.appendChild(label);
      btn.addEventListener("click", () => {
        save({ texture: tex.id, enabled: true });
      });
      textureGrid.appendChild(btn);
    }
  }

  function renderSegGroup(container, items, key) {
    container.innerHTML = "";
    for (const item of items) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "seg-btn";
      btn.dataset.value = item.id;
      btn.textContent = item.name;
      btn.addEventListener("click", () => {
        save({ [key]: item.id, enabled: true });
      });
      container.appendChild(btn);
    }
  }

  function syncSegGroup(container, value) {
    for (const btn of container.querySelectorAll(".seg-btn")) {
      btn.classList.toggle("is-active", btn.dataset.value === value);
    }
  }

  function syncUI() {
    state.texture = normalizeTexture(state.texture);
    state.brightness = normalizeBrightness(state.brightness);
    const theme = resolveTheme(state);

    enabledToggle.checked = Boolean(state.enabled);
    card.classList.toggle("is-disabled", !state.enabled);

    previewCard.style.backgroundColor = theme.paper;
    previewCard.style.color = theme.text;
    previewCard.style.borderColor = theme.border;
    previewCard.style.setProperty("--pv-cloud-a", theme.cloudA);
    previewCard.style.setProperty("--pv-cloud-b", theme.cloudB);
    previewCard.style.setProperty("--pv-moon-glow", theme.moonGlow);
    previewCard.style.setProperty("--pv-moon-edge", theme.moonEdge);
    previewTexture.setAttribute("data-texture", state.texture);
    previewDim.style.opacity = ((100 - state.brightness) / 100).toFixed(3);
    previewBadge.textContent = `${theme.name} · ${resolveTextureName(state.texture)} · ${state.brightness}%`;

    const fontCss = resolveFontCss(state.fontFamily);
    previewSentence.style.fontFamily = fontCss || '"Songti SC", "STSong", "Noto Serif SC", Georgia, serif';

    scheduleHint.textContent = state.autoSchedule
      ? (isNightHour() ? "定时生效中：夜间" : "定时生效中：白天")
      : "";

    for (const btn of presetGrid.querySelectorAll(".preset-btn")) {
      btn.classList.toggle("is-active", btn.dataset.preset === theme.id);
    }

    for (const btn of textureGrid.querySelectorAll(".texture-btn")) {
      btn.classList.toggle("is-active", btn.dataset.texture === state.texture);
      const chip = btn.querySelector(".tex-chip");
      if (chip) chip.style.backgroundColor = theme.paper;
    }

    customRow.classList.toggle("is-active", !state.autoSchedule && state.preset === "custom");
    customColor.value = state.customColor || DEFAULT_SETTINGS.customColor;
    customHex.textContent = customColor.value.toUpperCase();

    brightnessRange.value = String(state.brightness);
    brightnessVal.textContent = `${state.brightness}%`;

    syncSegGroup(fontGroup, state.fontFamily || "default");
    syncSegGroup(widthGroup, state.pageWidth || "default");
    syncSegGroup(lhGroup, state.lineHeight || "default");

    scheduleToggle.checked = Boolean(state.autoSchedule);
    fabToggle.checked = Boolean(state.inPageButton);
    blendToggle.checked = Boolean(state.blendImages);
    readerOnlyToggle.checked = Boolean(state.readerOnly);
  }

  function save(patch) {
    state = { ...state, ...patch };
    syncUI();
    chrome.storage.sync.set(patch);
  }

  enabledToggle.addEventListener("change", () => save({ enabled: enabledToggle.checked }));
  customColor.addEventListener("input", () => {
    const color = customColor.value.toUpperCase();
    customHex.textContent = color;
    save({ preset: "custom", customColor: color, autoSchedule: false, enabled: true });
  });
  brightnessRange.addEventListener("input", () => {
    const val = normalizeBrightness(brightnessRange.value);
    brightnessVal.textContent = `${val}%`;
    save({ brightness: val, enabled: true });
  });
  scheduleToggle.addEventListener("change", () => save({ autoSchedule: scheduleToggle.checked, enabled: true }));
  fabToggle.addEventListener("change", () => save({ inPageButton: fabToggle.checked }));
  blendToggle.addEventListener("change", () => save({ blendImages: blendToggle.checked }));
  readerOnlyToggle.addEventListener("change", () => save({ readerOnly: readerOnlyToggle.checked }));
  resetBtn.addEventListener("click", () => save({ ...DEFAULT_SETTINGS }));

  renderScenes();
  renderPresets();
  renderTextures();
  renderSegGroup(fontGroup, FONTS, "fontFamily");
  renderSegGroup(widthGroup, WIDTHS, "pageWidth");
  renderSegGroup(lhGroup, LINE_HEIGHTS, "lineHeight");

  chrome.storage.sync.get(DEFAULT_SETTINGS, (stored) => {
    state = { ...DEFAULT_SETTINGS, ...stored };
    syncUI();
  });
})();
