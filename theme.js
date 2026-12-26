(() => {
  "use strict";
  const root = document.documentElement;
  let settings = { ...S24.defaults };
  let revision = 0;
  let scheduled = false;
  function mark(node, name) {
    if (node && !node.hasAttribute(name)) node.setAttribute(name, "");
  }
  function decorate() {
    scheduled = false;
    const main = document.getElementById("main-view");
    if (main?.parentElement) {
      mark(main.parentElement, "data-s24-layout");
      const isHome = Boolean(main.querySelector('[data-testid="home-page"]'));
      if (main.hasAttribute("data-s24-home") !== isHome) main.toggleAttribute("data-s24-home", isHome);
      mark(main.querySelector('[data-testid="herocard-click-handler"]')?.parentElement?.parentElement, "data-s24-top-result");
      for (const panel of main.parentElement.children) {
        const area = getComputedStyle(panel).gridArea;
        if (area === "right-sidebar") {
          if (panel.getAttribute("data-s24-frame") !== "Sidebar") panel.setAttribute("data-s24-frame", "Sidebar");
        }
      }
    }
    const playing = document.querySelector('[data-testid="now-playing-bar"]');
    if (playing && !playing.hasAttribute("data-s24-frame")) playing.setAttribute("data-s24-frame", "Playing");
    mark(playing?.parentElement, "data-s24-playing-box");
    // Spotify uses different header wrappers for personalized and public shelves.
    // Locate the real heading branch instead of relying on one header test ID.
    for (const shelf of document.querySelectorAll('[data-testid="component-shelf"]')) {
      // Preview-feed sections have a different layout and must not receive
      // carousel header positioning or full-width scrollbar wrappers.
      const scrollers = Array.from(shelf.querySelectorAll('[data-testid="carousel-scroller"]')).filter(scroller =>
        scroller.querySelectorAll('[data-encore-id="card"], [data-testid="card"], .Card').length >= 2
      );
      if (!scrollers.length) continue;
      const title = shelf.querySelector('h2, h3');
      if (!title || scrollers.some(scroller => scroller.contains(title))) continue;
      if (!shelf.hasAttribute('data-s24-music-shelf')) shelf.setAttribute('data-s24-music-shelf', '');
      let header = title;
      while (header.parentElement && header.parentElement !== shelf) {
        const parent = header.parentElement;
        if (parent.querySelector('[data-testid="card-image"], [data-testid="carousel-scroller"], [data-encore-id="card"]')) break;
        header = parent;
      }
      if (header === title) continue;
      if (!header.hasAttribute('data-s24-shelf-header')) header.setAttribute('data-s24-shelf-header', '');
      if (!title.hasAttribute('data-s24-legend')) title.setAttribute('data-s24-legend', '');
      let top = header;
      while (top.parentElement !== shelf) top = top.parentElement;
      mark(top, "data-s24-shelf-top");
      mark(shelf.parentElement, "data-s24-shelf-list");
      for (const link of header.querySelectorAll('a')) {
        if (!title.contains(link) && !link.hasAttribute('data-s24-shelf-action')) link.setAttribute('data-s24-shelf-action', '');
      }
      for (const scroller of scrollers) {
        if (!scroller.hasAttribute('data-s24-music-scroller')) scroller.setAttribute('data-s24-music-scroller', '');
        if (scroller.parentElement !== shelf) mark(scroller.parentElement, 'data-s24-scroller-box');
        for (let wrapper = scroller; wrapper && wrapper !== shelf; wrapper = wrapper.parentElement) {
          if (!wrapper.hasAttribute('data-s24-carousel-box')) wrapper.setAttribute('data-s24-carousel-box', '');
        }
      }
    }
    const home = document.querySelector('[data-testid="home-page"]');
    if (home) {
      const grids = new Set();
      for (const media of home.querySelectorAll('video, canvas')) {
        let item = media.parentElement;
        for (let depth = 0; item?.parentElement && item !== home && depth < 10; depth++, item = item.parentElement) {
          const grid = item.parentElement;
          if (grid === home || grid.closest('[data-s24-music-shelf]')) break;
          const items = Array.from(grid.children).filter(child => child.querySelector('video, canvas'));
          const layout = getComputedStyle(grid).display;
          if ((layout === 'grid' || layout === 'flex') && items.length >= 2 && items.length >= grid.children.length / 2) { grids.add(grid); break; }
        }
      }
      for (const grid of grids) {
        if (!grid.hasAttribute('data-s24-preview-grid')) grid.setAttribute('data-s24-preview-grid', '');
        for (const item of grid.children) {
          if (item.querySelector('video, canvas, a[href*="/playlist/"], a[href*="/album/"], a[href*="/episode/"], a[href*="/track/"]') && !item.hasAttribute('data-s24-preview-card')) item.setAttribute('data-s24-preview-card', '');
        }
      }
    }
    // Mark the native card containing a pause control, without changing controls.
    const activeCards = new Set();
    for (const button of document.querySelectorAll('button[aria-label^="Pause" i], button[aria-label^="إيقاف مؤقت"]')) {
      if (button.closest('[data-testid="now-playing-bar"]')) continue;
      let card = button.closest('[data-encore-id="card"], [data-testid="shortcut"], [data-testid="tracklist-row"], [role="listitem"]');
      if (!card) {
        let candidate = button.parentElement;
        for (let depth = 0; candidate && depth < 6; depth++, candidate = candidate.parentElement) {
          if (candidate.querySelector('img') && candidate.querySelectorAll('button[aria-label^="Pause" i], button[aria-label^="Play" i]').length === 1) { card = candidate; break; }
        }
      }
      if (card) activeCards.add(card);
    }
    for (const card of document.querySelectorAll('[data-s24-playing]')) {
      if (!activeCards.has(card)) card.removeAttribute('data-s24-playing');
    }
    for (const card of activeCards) if (!card.hasAttribute('data-s24-playing')) card.setAttribute('data-s24-playing', '');
  }
  function schedule() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(decorate);
  }
  function apply() {
    root.toggleAttribute("data-s24", settings.enabled);
    root.setAttribute("data-s24-style", settings.style);
    root.setAttribute("data-s24-accent", settings.accent);
    root.toggleAttribute("data-s24-motion", settings.motion);
    root.toggleAttribute("data-s24-cursor", settings.cursor);
    root.toggleAttribute("data-s24-glow", settings.glow);
    root.toggleAttribute("data-s24-media-fit", settings.mediaFit);
    root.setAttribute("data-s24-media-source", settings.mediaSource);
    root.setAttribute("data-s24-section-borders", String(settings.sectionBorders));
    root.setAttribute("data-s24-border-hover", String(settings.borderHover));
    root.style.setProperty("--s24-section-border-color", settings.borderColor);
    for (const [key, spec] of Object.entries(S24.controls)) root.style.setProperty(spec.css, settings[key] + spec.unit);
    schedule();
  }
  apply();
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== "local" || !changes.spotifySystem24) return;
    revision++;
    settings = S24.normalize(changes.spotifySystem24.newValue);
    apply();
  });
  const initialRevision = revision;
  chrome.storage.local.get("spotifySystem24").then(value => {
    if (revision !== initialRevision) return;
    settings = S24.normalize(value.spotifySystem24);
    apply();
  }).catch(() => {});
  function observe() {
    new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["aria-label"] });
    schedule();
  }
  if (document.body) observe();
  else document.addEventListener("DOMContentLoaded", observe, { once: true });
})();
