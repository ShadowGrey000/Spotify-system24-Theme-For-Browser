(() => {
  "use strict";
  const controls = {
    sectionWidth: { min: 60, max: 100, value: 100, unit: "%", css: "--s24-section-width" },
    sectionGap: { min: 16, max: 80, value: 24, unit: "px", css: "--s24-section-gap" },
    sectionPadding: { min: 8, max: 40, value: 12, unit: "px", css: "--s24-section-padding" },
    borderWidth: { min: 1, max: 4, value: 1, unit: "px", css: "--s24-section-border-width" },
    fontSize: { min: 11, max: 16, value: 13, unit: "px", css: "--s24-font-size" },
    spacing: { min: 8, max: 24, value: 16, unit: "px", css: "--s24-spacing" }
  };
  // Each style brings its own accent and border color until the user picks another.
  const styles = {
    classic: { accent: "green", borderColor: "#505050" },
    hud: { accent: "cyan", borderColor: "#323232" }
  };
  const accents = ["green", "cyan", "red", "purple", "amber"];
  const defaults = { enabled: true, style: "classic", motion: true, cursor: true, glow: false, mediaFit: false, mediaSource: "video", sectionBorders: true, borderHover: true, ...styles.classic,
    ...Object.fromEntries(Object.entries(controls).map(([key, spec]) => [key, spec.value])) };
  function normalize(values = {}) {
    const result = { enabled: values.enabled !== false, style: Object.hasOwn(styles, values.style) ? values.style : "classic", motion: values.motion !== false, cursor: values.cursor !== false, accent: accents.includes(values.accent) ? values.accent : "green", glow: values.glow === true, mediaFit: values.mediaFit === true, mediaSource: values.mediaSource === "cover" ? "cover" : "video", sectionBorders: values.sectionBorders !== false, borderHover: values.borderHover !== false, borderColor: /^#[0-9a-f]{6}$/i.test(values.borderColor || "") ? values.borderColor : "#505050" };
    for (const [key, spec] of Object.entries(controls)) {
      const value = Number(values[key] ?? spec.value);
      result[key] = Number.isFinite(value) ? Math.max(spec.min, Math.min(spec.max, Math.round(value))) : spec.value;
    }
    return result;
  }
  function withStyle(settings, style) {
    const result = { ...settings, style };
    for (const [key, value] of Object.entries(styles[style])) if (settings[key] === styles[settings.style][key]) result[key] = value;
    return result;
  }
  globalThis.S24 = { controls, defaults, normalize, withStyle };
})();
