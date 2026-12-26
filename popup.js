(() => {
  "use strict";
  let settings;
  let saving = Promise.resolve();
  const ids = ["enabled", "style", "motion", "cursor", "accent", "glow", "mediaFit", "mediaSource", "sectionBorders", "borderHover", "borderColor", ...Object.keys(S24.controls)];
  function render() {
    for (const id of ids) {
      const input = document.getElementById(id);
      if (input.type === "checkbox") input.checked = settings[id];
      else input.value = settings[id];
    }
    document.getElementById("hud").hidden = settings.style !== "hud";
    for (const [key, spec] of Object.entries(S24.controls)) document.getElementById(key + "Value").value = settings[key] + spec.unit;
  }
  function save() {
    const snapshot = { ...settings };
    saving = saving.catch(() => {}).then(() => chrome.storage.local.set({ spotifySystem24: snapshot }));
    saving.then(() => { document.getElementById("status").textContent = "Saved · applied to Spotify tabs"; }, () => { document.getElementById("status").textContent = "Could not save. Reopen the popup to retry."; });
  }
  chrome.storage.local.get("spotifySystem24").then(value => {
    settings = S24.normalize(value.spotifySystem24);
    render();
    for (const id of ids) document.getElementById(id).addEventListener("input", event => {
      if (id === "style") settings = S24.withStyle(settings, event.target.value);
      else settings[id] = event.target.type === "checkbox" ? event.target.checked : event.target.value;
      settings = S24.normalize(settings);
      render(); save();
    });
    document.getElementById("reset").addEventListener("click", () => { settings = { ...S24.defaults }; render(); save(); });
  }).catch(() => { document.getElementById("status").textContent = "Could not read preferences. Reopen the popup to retry."; });
})();
