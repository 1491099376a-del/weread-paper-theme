(function (global) {
  const PRESETS = {
    beige: {
      id: "beige",
      name: "米黄",
      desc: "手机端经典书黄 (#F5EFD9)",
      isDark: false,
      outer: "#E9E0C4",
      paper: "#F5EFD9",
      surface: "#EFE7CD",
      codeBg: "#EBE1C4",
      text: "#352C20",
      muted: "#6B5E4A",
      border: "rgba(92, 74, 48, 0.14)",
      accent: "#B5863E",
      cloudA: "rgba(255, 250, 232, 0.65)",
      cloudB: "rgba(214, 193, 145, 0.30)",
      moonGlow: "rgba(255, 252, 238, 0.62)",
      moonEdge: "rgba(182, 158, 110, 0.22)",
      hlLine: "rgba(184, 120, 32, 0.72)",
    },
    white: {
      id: "white",
      name: "柔白",
      desc: "手机端柔和纸白 (#F8F8FA)",
      isDark: false,
      outer: "#ECEEF2",
      paper: "#F8F8FA",
      surface: "#F2F3F7",
      codeBg: "#EDEEF3",
      text: "#2A2D34",
      muted: "#646B76",
      border: "rgba(50, 58, 72, 0.12)",
      accent: "#4B7AC4",
      cloudA: "rgba(255, 255, 255, 0.72)",
      cloudB: "rgba(205, 214, 228, 0.26)",
      moonGlow: "rgba(255, 255, 255, 0.62)",
      moonEdge: "rgba(160, 170, 186, 0.18)",
      hlLine: "rgba(75, 122, 196, 0.68)",
    },
    kraft: {
      id: "kraft",
      name: "羊皮",
      desc: "复古深黄护眼 (#E8DAB8)",
      isDark: false,
      outer: "#D6C6A0",
      paper: "#E8DAB8",
      surface: "#E0CFA9",
      codeBg: "#DAC89E",
      text: "#34281B",
      muted: "#63523B",
      border: "rgba(82, 62, 34, 0.16)",
      accent: "#9E6D2C",
      cloudA: "rgba(248, 236, 204, 0.48)",
      cloudB: "rgba(176, 148, 96, 0.30)",
      moonGlow: "rgba(252, 242, 212, 0.50)",
      moonEdge: "rgba(138, 108, 60, 0.24)",
      hlLine: "rgba(162, 98, 24, 0.75)",
    },
    green: {
      id: "green",
      name: "青绿",
      desc: "手机端豆沙护眼绿 (#C0EDC6)",
      isDark: false,
      outer: "#ADDDB4",
      paper: "#C0EDC6",
      surface: "#B6E5BC",
      codeBg: "#ACDDB2",
      text: "#1F3323",
      muted: "#446249",
      border: "rgba(34, 72, 42, 0.15)",
      accent: "#3F874A",
      cloudA: "rgba(228, 250, 230, 0.58)",
      cloudB: "rgba(128, 190, 138, 0.28)",
      moonGlow: "rgba(235, 252, 238, 0.52)",
      moonEdge: "rgba(96, 152, 104, 0.20)",
      hlLine: "rgba(48, 122, 62, 0.72)",
    },
    sky: {
      id: "sky",
      name: "海天",
      desc: "清爽浅灰蓝 (#E6EDF4)",
      isDark: false,
      outer: "#D4DFEA",
      paper: "#E6EDF4",
      surface: "#DCE5EE",
      codeBg: "#D4DEE8",
      text: "#232E3B",
      muted: "#536477",
      border: "rgba(44, 66, 92, 0.14)",
      accent: "#4A7EB5",
      cloudA: "rgba(246, 250, 255, 0.62)",
      cloudB: "rgba(164, 188, 214, 0.28)",
      moonGlow: "rgba(248, 252, 255, 0.58)",
      moonEdge: "rgba(120, 148, 180, 0.20)",
      hlLine: "rgba(62, 112, 168, 0.70)",
    },
    warmgray: {
      id: "warmgray",
      name: "暖灰",
      desc: "低对比柔和阅读 (#E6E2D9)",
      isDark: false,
      outer: "#D8D3C9",
      paper: "#E6E2D9",
      surface: "#DFDBD1",
      codeBg: "#D7D2C7",
      text: "#312E2A",
      muted: "#645F58",
      border: "rgba(60, 56, 50, 0.14)",
      accent: "#7B7265",
      cloudA: "rgba(248, 245, 238, 0.52)",
      cloudB: "rgba(182, 175, 162, 0.26)",
      moonGlow: "rgba(250, 248, 242, 0.50)",
      moonEdge: "rgba(130, 124, 114, 0.22)",
      hlLine: "rgba(142, 108, 62, 0.68)",
    },
    nightwarm: {
      id: "nightwarm",
      name: "夜暖",
      desc: "柔和深夜暖灰 (#24211D)",
      isDark: true,
      outer: "#1B1916",
      paper: "#24211D",
      surface: "#2C2823",
      codeBg: "#312C26",
      text: "#D9D0BF",
      muted: "#9E9482",
      border: "rgba(235, 222, 196, 0.12)",
      accent: "#C89B54",
      cloudA: "rgba(214, 196, 160, 0.09)",
      cloudB: "rgba(0, 0, 0, 0.28)",
      moonGlow: "rgba(244, 224, 182, 0.12)",
      moonEdge: "rgba(0, 0, 0, 0.34)",
      hlLine: "rgba(218, 168, 86, 0.72)",
    },
  };

  const TEXTURES = [
    { id: "none", name: "纯色", desc: "干净无纹理" },
    { id: "paper", name: "纸纹", desc: "细腻纤维磨砂" },
    { id: "woven", name: "素纸", desc: "淡雅宣纸织纹" },
    { id: "cloud", name: "云", desc: "水墨云雾层次" },
    { id: "moon", name: "月", desc: "月光晕染暗角" },
  ];

  const FONTS = [
    { id: "default", name: "默认", css: "" },
    { id: "serif", name: "宋体", css: '"Songti SC", "STSong", "Noto Serif SC", "SimSun", Georgia, serif' },
    { id: "sans", name: "黑体", css: '"PingFang SC", "Microsoft YaHei", "Noto Sans SC", -apple-system, sans-serif' },
    { id: "kai", name: "楷体", css: '"Kaiti SC", "STKaiti", "KaiTi", "FangSong", serif' },
  ];

  const WIDTHS = [
    { id: "default", name: "默认", value: "" },
    { id: "narrow", name: "窄", value: "760px" },
    { id: "medium", name: "适中", value: "960px" },
    { id: "wide", name: "宽", value: "1180px" },
  ];

  const LINE_HEIGHTS = [
    { id: "default", name: "默认", value: "" },
    { id: "relaxed", name: "宽松", value: "1.95" },
    { id: "airy", name: "超宽", value: "2.18" },
  ];

  const SCENES = [
    {
      id: "day",
      name: "日读",
      desc: "米黄 · 纸纹 · 100%",
      patch: { preset: "beige", texture: "paper", brightness: 100, enabled: true },
    },
    {
      id: "focus",
      name: "专注",
      desc: "柔白 · 纯色 · 宽栏",
      patch: { preset: "white", texture: "none", brightness: 98, pageWidth: "wide", enabled: true },
    },
    {
      id: "bedtime",
      name: "睡前",
      desc: "夜暖 · 月 · 88%",
      patch: { preset: "nightwarm", texture: "moon", brightness: 88, enabled: true },
    },
  ];

  const DEFAULT_SETTINGS = {
    enabled: true,
    preset: "beige",
    texture: "paper",
    brightness: 100,
    customColor: "#F5EFD9",
    fontFamily: "default",
    pageWidth: "default",
    lineHeight: "default",
    blendImages: false,
    readerOnly: true,
    inPageButton: true,
    autoSchedule: false,
    dayPreset: "beige",
    nightPreset: "nightwarm",
  };

  function clamp(n, min, max) {
    return Math.max(min, Math.min(max, n));
  }

  function hexToRgb(hex) {
    const clean = String(hex || "").replace("#", "").trim();
    if (!/^[0-9a-fA-F]{6}$/.test(clean)) {
      return { r: 245, g: 239, b: 217 };
    }
    return {
      r: parseInt(clean.slice(0, 2), 16),
      g: parseInt(clean.slice(2, 4), 16),
      b: parseInt(clean.slice(4, 6), 16),
    };
  }

  function rgbToHex(r, g, b) {
    const toHex = (v) => clamp(Math.round(v), 0, 255).toString(16).padStart(2, "0");
    return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
  }

  function shiftColor(hex, delta) {
    const { r, g, b } = hexToRgb(hex);
    return rgbToHex(r + delta, g + delta, b + delta);
  }

  function rgbaFromHex(hex, alpha, delta = 0) {
    const { r, g, b } = hexToRgb(hex);
    return `rgba(${clamp(r + delta, 0, 255)}, ${clamp(g + delta, 0, 255)}, ${clamp(b + delta, 0, 255)}, ${alpha})`;
  }

  function getLuminance(hex) {
    const { r, g, b } = hexToRgb(hex);
    return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  }

  function buildCustomTheme(hex) {
    const paper = /^#[0-9a-fA-F]{6}$/.test(String(hex || "")) ? hex : DEFAULT_SETTINGS.customColor;
    const isLight = getLuminance(paper) >= 0.48;
    if (isLight) {
      return {
        id: "custom",
        name: "自定义",
        desc: paper.toUpperCase(),
        isDark: false,
        outer: shiftColor(paper, -14),
        paper,
        surface: shiftColor(paper, -6),
        codeBg: shiftColor(paper, -10),
        text: "#352C21",
        muted: "#675B4B",
        border: "rgba(70, 56, 38, 0.14)",
        accent: "#9E7840",
        cloudA: rgbaFromHex(paper, 0.55, 18),
        cloudB: rgbaFromHex(paper, 0.25, -36),
        moonGlow: rgbaFromHex(paper, 0.5, 22),
        moonEdge: rgbaFromHex(paper, 0.18, -55),
        hlLine: "rgba(168, 114, 34, 0.72)",
      };
    }
    return {
      id: "custom",
      name: "自定义",
      desc: paper.toUpperCase(),
      isDark: true,
      outer: shiftColor(paper, -10),
      paper,
      surface: shiftColor(paper, 10),
      codeBg: shiftColor(paper, 16),
      text: "#DED6C5",
      muted: "#A69E8E",
      border: "rgba(255, 244, 224, 0.14)",
      accent: "#C8A05E",
      cloudA: rgbaFromHex(paper, 0.16, 48),
      cloudB: "rgba(0, 0, 0, 0.28)",
      moonGlow: rgbaFromHex(paper, 0.18, 52),
      moonEdge: "rgba(0, 0, 0, 0.34)",
      hlLine: "rgba(218, 168, 86, 0.72)",
    };
  }

  function normalizeTexture(value) {
    if (value === true) return "paper";
    if (value === false) return "none";
    if (TEXTURES.some((t) => t.id === value)) return value;
    return DEFAULT_SETTINGS.texture;
  }

  function normalizeBrightness(value) {
    const n = Number(value);
    if (!Number.isFinite(n)) return 100;
    return clamp(Math.round(n), 65, 100);
  }

  function isNightHour(hour = new Date().getHours()) {
    return hour >= 20 || hour < 7;
  }

  function getEffectivePresetId(settings, hour) {
    if (settings.autoSchedule) {
      return isNightHour(hour) ? (settings.nightPreset || "nightwarm") : (settings.dayPreset || "beige");
    }
    return settings.preset;
  }

  function resolveTheme(settings, hour) {
    const presetId = getEffectivePresetId(settings, hour);
    if (presetId === "custom") {
      return buildCustomTheme(settings.customColor);
    }
    if (presetId === "parchment") return PRESETS.beige;
    if (presetId === "ivory") return PRESETS.white;
    if (presetId === "sage") return PRESETS.green;
    return PRESETS[presetId] || PRESETS.beige;
  }

  function resolveTextureName(textureId) {
    const found = TEXTURES.find((t) => t.id === normalizeTexture(textureId));
    return found ? found.name : "纯色";
  }

  function resolveFontCss(fontId) {
    const found = FONTS.find((f) => f.id === fontId);
    return found ? found.css : "";
  }

  function resolveWidthValue(widthId) {
    const found = WIDTHS.find((w) => w.id === widthId);
    return found ? found.value : "";
  }

  function resolveLineHeightValue(lhId) {
    const found = LINE_HEIGHTS.find((l) => l.id === lhId);
    return found ? found.value : "";
  }

  global.WeReadPaperPresets = {
    PRESETS,
    PRESET_LIST: Object.values(PRESETS),
    TEXTURES,
    FONTS,
    WIDTHS,
    LINE_HEIGHTS,
    SCENES,
    DEFAULT_SETTINGS,
    resolveTheme,
    resolveTextureName,
    resolveFontCss,
    resolveWidthValue,
    resolveLineHeightValue,
    buildCustomTheme,
    normalizeTexture,
    normalizeBrightness,
    getEffectivePresetId,
    isNightHour,
  };
})(globalThis);
