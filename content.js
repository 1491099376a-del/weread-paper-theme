(function () {
  const {
    PRESET_LIST,
    TEXTURES,
    DEFAULT_SETTINGS,
    resolveTheme,
    resolveTextureName,
    resolveFontCss,
    resolveWidthValue,
    resolveLineHeightValue,
    normalizeTexture,
    normalizeBrightness,
  } = globalThis.WeReadPaperPresets;

  const root = document.documentElement;
  let currentSettings = { ...DEFAULT_SETTINGS };
  let lastPath = location.pathname;
  let toastTimer = null;
  let fabContainer = null;
  let fabOpen = false;

  function isReaderPage() {
    return location.pathname.startsWith("/web/reader/");
  }

  function savePatch(patch) {
    currentSettings = { ...currentSettings, ...patch };
    applyTheme(currentSettings);
    if (chrome?.storage?.sync) {
      chrome.storage.sync.set(patch);
    }
  }

  function applyTheme(settings) {
    currentSettings = { ...DEFAULT_SETTINGS, ...settings };
    currentSettings.texture = normalizeTexture(currentSettings.texture);
    currentSettings.brightness = normalizeBrightness(currentSettings.brightness);

    const onReader = isReaderPage();
    const shouldActivate =
      Boolean(currentSettings.enabled) &&
      (!currentSettings.readerOnly || onReader);

    if (!shouldActivate) {
      root.setAttribute("data-wr-paper-active", "false");
      root.setAttribute("data-wr-paper-dark", "false");
      root.setAttribute("data-wr-paper-texture", "none");
      root.setAttribute("data-wr-paper-blend", "false");
      root.setAttribute("data-wr-paper-font", "false");
      root.setAttribute("data-wr-paper-width", "false");
      root.setAttribute("data-wr-paper-lh", "false");
      root.style.setProperty("--wrp-dim-opacity", "0");
    } else {
      const theme = resolveTheme(currentSettings);
      const dimOpacity = ((100 - currentSettings.brightness) / 100).toFixed(3);
      const fontCss = resolveFontCss(currentSettings.fontFamily);
      const widthVal = resolveWidthValue(currentSettings.pageWidth);
      const lhVal = resolveLineHeightValue(currentSettings.lineHeight);

      root.style.setProperty("--wrp-outer", theme.outer);
      root.style.setProperty("--wrp-paper", theme.paper);
      root.style.setProperty("--wrp-surface", theme.surface);
      root.style.setProperty("--wrp-code-bg", theme.codeBg || theme.surface);
      root.style.setProperty("--wrp-text", theme.text);
      root.style.setProperty("--wrp-muted", theme.muted);
      root.style.setProperty("--wrp-border", theme.border);
      root.style.setProperty("--wrp-accent", theme.accent);
      root.style.setProperty("--wrp-cloud-a", theme.cloudA);
      root.style.setProperty("--wrp-cloud-b", theme.cloudB);
      root.style.setProperty("--wrp-moon-glow", theme.moonGlow);
      root.style.setProperty("--wrp-moon-edge", theme.moonEdge);
      root.style.setProperty("--wrp-hl-line", theme.hlLine || "rgba(184, 120, 32, 0.72)");
      root.style.setProperty("--wrp-dim-opacity", dimOpacity);

      if (fontCss) root.style.setProperty("--wrp-font", fontCss);
      if (widthVal) root.style.setProperty("--wrp-width", widthVal);
      if (lhVal) root.style.setProperty("--wrp-lh", lhVal);

      root.setAttribute("data-wr-paper-active", "true");
      root.setAttribute("data-wr-paper-dark", theme.isDark ? "true" : "false");
      root.setAttribute("data-wr-paper-texture", currentSettings.texture);
      root.setAttribute("data-wr-paper-blend", currentSettings.blendImages ? "true" : "false");
      root.setAttribute("data-wr-paper-font", fontCss ? "true" : "false");
      root.setAttribute("data-wr-paper-width", widthVal ? "true" : "false");
      root.setAttribute("data-wr-paper-lh", lhVal ? "true" : "false");
    }

    syncInPageFab();
  }

  function showToast(text) {
    if (!document.body) return;
    let el = document.getElementById("wr-paper-toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "wr-paper-toast";
      document.body.appendChild(el);
    }
    el.textContent = text;
    el.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.remove("is-visible");
    }, 1250);
  }

  /* 全屏/沉浸阅读时的页内悬浮快捷切换按钮 */
  function ensureInPageFab() {
    if (!document.body) return null;
    if (fabContainer && document.body.contains(fabContainer)) return fabContainer;

    fabContainer = document.createElement("div");
    fabContainer.id = "wrp-fab-root";
    fabContainer.innerHTML = `
      <div id="wrp-fab-panel" role="dialog" aria-label="纸色快捷切换">
        <div class="wrp-fp-head">
          <span class="wrp-fp-title">阅读纸韵</span>
          <button type="button" class="wrp-fp-toggle" data-action="toggle"></button>
        </div>
        <div class="wrp-fp-colors"></div>
        <div class="wrp-fp-textures"></div>
        <div class="wrp-fp-bright">
          <span>亮度</span>
          <input type="range" min="65" max="100" step="1" class="wrp-fp-range" />
          <span class="wrp-fp-bval">100%</span>
        </div>
      </div>
      <button type="button" id="wrp-fab-btn" title="切换护眼纸色（Alt+Y 开关，Alt+[ / ] 换色）">纸</button>
    `;

    const colorsWrap = fabContainer.querySelector(".wrp-fp-colors");
    for (const p of PRESET_LIST) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "wrp-fp-swatch";
      btn.dataset.preset = p.id;
      btn.title = p.name;
      btn.style.background = `linear-gradient(135deg, ${p.paper} 55%, ${p.outer} 100%)`;
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        savePatch({ preset: p.id, autoSchedule: false, enabled: true });
      });
      colorsWrap.appendChild(btn);
    }

    const texWrap = fabContainer.querySelector(".wrp-fp-textures");
    for (const t of TEXTURES) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "wrp-fp-tex";
      btn.dataset.texture = t.id;
      btn.textContent = t.name;
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        savePatch({ texture: t.id, enabled: true });
      });
      texWrap.appendChild(btn);
    }

    const toggleBtn = fabContainer.querySelector(".wrp-fp-toggle");
    toggleBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const nextEnabled = !currentSettings.enabled;
      savePatch({ enabled: nextEnabled });
      showToast(nextEnabled ? `已开启：${resolveTheme(currentSettings).name}` : "已恢复默认背景");
    });

    const range = fabContainer.querySelector(".wrp-fp-range");
    range.addEventListener("input", (e) => {
      e.stopPropagation();
      savePatch({ brightness: normalizeBrightness(range.value), enabled: true });
    });

    const fabBtn = fabContainer.querySelector("#wrp-fab-btn");
    fabBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      fabOpen = !fabOpen;
      fabContainer.classList.toggle("is-open", fabOpen);
    });

    document.addEventListener("click", (e) => {
      if (fabOpen && fabContainer && !fabContainer.contains(e.target)) {
        fabOpen = false;
        fabContainer.classList.remove("is-open");
      }
    });

    document.body.appendChild(fabContainer);
    return fabContainer;
  }

  function syncInPageFab() {
    const showFab = isReaderPage() && Boolean(currentSettings.inPageButton);
    if (!showFab) {
      if (fabContainer) {
        fabOpen = false;
        fabContainer.classList.remove("is-open");
        fabContainer.style.display = "none";
      }
      return;
    }

    const el = ensureInPageFab();
    if (!el) return;
    el.style.display = "block";

    const theme = resolveTheme(currentSettings);
    const fabBtn = el.querySelector("#wrp-fab-btn");
    if (fabBtn) {
      fabBtn.style.background = currentSettings.enabled ? theme.paper : "#fff";
      fabBtn.style.color = currentSettings.enabled ? theme.text : "#444";
      fabBtn.style.borderColor = currentSettings.enabled ? theme.accent : "rgba(0,0,0,0.18)";
    }

    const toggleBtn = el.querySelector(".wrp-fp-toggle");
    if (toggleBtn) {
      toggleBtn.textContent = currentSettings.enabled ? "关闭" : "开启";
    }

    for (const s of el.querySelectorAll(".wrp-fp-swatch")) {
      s.classList.toggle("is-active", s.dataset.preset === theme.id);
    }
    for (const t of el.querySelectorAll(".wrp-fp-tex")) {
      t.classList.toggle("is-active", t.dataset.texture === currentSettings.texture);
    }

    const range = el.querySelector(".wrp-fp-range");
    const bval = el.querySelector(".wrp-fp-bval");
    if (range) range.value = String(currentSettings.brightness);
    if (bval) bval.textContent = `${currentSettings.brightness}%`;
  }

  function loadSettings() {
    if (!chrome?.storage?.sync) {
      applyTheme(DEFAULT_SETTINGS);
      return;
    }
    chrome.storage.sync.get(DEFAULT_SETTINGS, (stored) => {
      applyTheme(stored || DEFAULT_SETTINGS);
    });
  }

  function cyclePreset(direction) {
    const ids = PRESET_LIST.map((p) => p.id);
    const currentId = resolveTheme(currentSettings).id;
    const idx = Math.max(0, ids.indexOf(currentId));
    const nextId = ids[(idx + direction + ids.length) % ids.length];
    savePatch({ preset: nextId, autoSchedule: false, enabled: true });
    const nextTheme = resolveTheme(currentSettings);
    showToast(`${nextTheme.name} · ${resolveTextureName(currentSettings.texture)}`);
  }

  if (chrome?.storage?.onChanged) {
    chrome.storage.onChanged.addListener((changes, areaName) => {
      if (areaName !== "sync") return;
      const next = { ...currentSettings };
      for (const [key, { newValue }] of Object.entries(changes)) {
        next[key] = newValue;
      }
      applyTheme(next);
    });
  }

  // Watch SPA route changes reliably from isolated world.
  let rafPending = false;
  function checkRoute() {
    if (rafPending) return;
    rafPending = true;
    requestAnimationFrame(() => {
      rafPending = false;
      if (location.pathname !== lastPath) {
        lastPath = location.pathname;
        applyTheme(currentSettings);
      } else if (isReaderPage() && currentSettings.inPageButton && !fabContainer && document.body) {
        syncInPageFab();
      }
    });
  }

  const routeObserver = new MutationObserver(checkRoute);
  routeObserver.observe(root, { childList: true, subtree: true });
  window.addEventListener("popstate", checkRoute);
  window.addEventListener("hashchange", checkRoute);
  document.addEventListener("DOMContentLoaded", syncInPageFab);

  // Periodic check for auto day/night schedule (every 60s + tab visible).
  setInterval(() => {
    if (currentSettings.autoSchedule && currentSettings.enabled) {
      applyTheme(currentSettings);
    }
  }, 60000);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && currentSettings.autoSchedule && currentSettings.enabled) {
      applyTheme(currentSettings);
    }
  });

  // Shortcuts: Alt + Y (toggle), Alt + [ / ] (cycle presets)
  window.addEventListener("keydown", (event) => {
    if (!event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const tag = event.target && event.target.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || event.target?.isContentEditable) return;

    if (event.code === "KeyY") {
      event.preventDefault();
      const nextEnabled = !currentSettings.enabled;
      savePatch({ enabled: nextEnabled });
      showToast(
        nextEnabled
          ? `已开启：${resolveTheme(currentSettings).name} · ${resolveTextureName(currentSettings.texture)}`
          : "已恢复默认背景"
      );
    } else if (event.code === "BracketLeft") {
      event.preventDefault();
      cyclePreset(-1);
    } else if (event.code === "BracketRight") {
      event.preventDefault();
      cyclePreset(1);
    }
  });

  loadSettings();
})();
