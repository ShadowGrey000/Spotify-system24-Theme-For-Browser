# Changelog

1.3.1 is the first version published on GitHub. Earlier versions are listed for reference.

## 1.4.1

- Fixed the HUD cursor and its trail not showing in Media only.

## 1.4.0

- Added a **Media only** button to the playing bar. The music video or Canvas fills the window, or the cover is centered when there is neither, and the playing bar appears when you move the mouse. Buttons switch between video and cover, and fit the whole video.

## 1.3.1

- Fixed lag in both styles. The stylesheets no longer use `:has()`, which made the browser restyle the whole Spotify page on hover.
- The HUD background now draws at 30 frames a second instead of the display's refresh rate, and holds still while you scroll.

## 1.3.0

- Added the **HUD** style, matching [shadowgrey000.vercel.app](https://shadowgrey000.vercel.app/), with switches for the moving background and the accent cursor.
- Added purple and amber accents.
- Fixed a horizontal scrollbar that could get stuck under Main while shelves were loading.

## 1.2.x

- **1.2.3:** Removed stray markers from buttons and tooltip arrows.
- **1.2.2:** Removed the minimum section height setting. Sections fit their content.
- **1.2.1:** Added section width, gap, and inner space settings.
- **1.2.0:** Added section border settings: visibility, thickness, color, and hover highlight.

## 1.1.x

- **1.1.9:** Home sections use the full width of Main.
- **1.1.6 – 1.1.8:** Kept banners and the sticky top bar inside the Main frame, and cleaned up its corners.
- **1.1.3 – 1.1.5:** Restored album, playlist, and artist artwork behind page headers, and drew panel frames above page content.
- **1.1.0 – 1.1.2:** Gave Home preview feeds their own grid layout, separate from music shelves.

## 1.0.x

- **1.0.7 – 1.0.9:** Replaced text outlines with an accent glow, removed stray lines under cards, and kept carousels inside their frames.
- **1.0.3 – 1.0.6:** Framed each music shelf with its heading on the border, and squared all corners.
- **1.0.1 – 1.0.2:** Fixed progress bars and play buttons, highlighted the playing card, and removed the home banner.
