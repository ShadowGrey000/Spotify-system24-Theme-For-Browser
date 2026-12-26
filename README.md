# Spotify // system24

A terminal-style theme for the Spotify web player: dark square panels with labels, monospace text, and an accent color you choose. It's a browser extension for Chrome, Edge, Brave, and other Chromium browsers, with two styles to pick from. No Spicetify needed.

![HUD style cycling through the cyan, red, green, purple, and amber accents](docs/preview/accents.webp)

**[Install](#install)** · **[Settings](#settings)** · **[Media only](#media-only)** · **[If something looks wrong](#if-something-looks-wrong)** · **[Privacy](#privacy)**

## Preview

| HUD style | Classic style |
| :---: | :---: |
| ![HUD style: album page with corner brackets over a grid background](docs/preview/album-hud.webp) | ![Classic style: artist page with flat dark panels and green accents](docs/preview/artist-classic.webp) |
| ![HUD style: search results with bracketed filter chips](docs/preview/search-hud.webp) | ![Classic style: search results](docs/preview/search-classic.webp) |

| Spotify without the theme | Extension popup |
| :---: | :---: |
| ![The same artist page without the theme](docs/preview/artist-before.webp) | <img src="docs/preview/popup.webp" alt="Extension popup with style, accent, Media only, layout, and border settings" width="260"> |

All previews are from the live web player, signed out.

## Install

### 1. Get the files with one command

Windows, in PowerShell:

```powershell
irm https://raw.githubusercontent.com/ShadowGrey000/Spotify-system24-Theme-For-Browser/main/install.ps1 | iex
```

macOS and Linux, in a terminal:

```sh
curl -fsSL https://raw.githubusercontent.com/ShadowGrey000/Spotify-system24-Theme-For-Browser/main/install.sh | sh
```

It downloads the latest release into a `Spotify-system24` folder in your home folder and checks that the file is intact. It changes nothing else.

**Without a command:** download the ZIP from the [latest release](https://github.com/ShadowGrey000/Spotify-system24-Theme-For-Browser/releases/latest) and extract it to a folder you will keep.

### 2. Add it to your browser

Browsers don't let a command do this part, so you do it once:

1. Open `chrome://extensions` (or `edge://extensions`) and turn on **Developer mode**.
2. Click **Load unpacked** and select the `Spotify-system24` folder.
3. Refresh your Spotify tab.

Keep the folder where it is. The browser loads the extension from it, and moving it makes the browser treat it as a new extension with default settings.

### Update

Run the same command again, click the reload icon on the extension's card, and refresh Spotify. Your settings are kept. If you used the ZIP, replace the files in your folder instead.

### Uninstall

Click **Remove** on the extension's card and delete the `Spotify-system24` folder. The command can delete the folder for you.

Windows:

```powershell
& ([scriptblock]::Create((irm https://raw.githubusercontent.com/ShadowGrey000/Spotify-system24-Theme-For-Browser/main/install.ps1))) -Uninstall
```

macOS and Linux:

```sh
curl -fsSL https://raw.githubusercontent.com/ShadowGrey000/Spotify-system24-Theme-For-Browser/main/install.sh | sh -s -- --uninstall
```

## Settings

Click the extension icon. Changes apply to open Spotify tabs right away.

- **Style:** *Classic* is the flat, neutral system24 look. *HUD* matches [shadowgrey000.vercel.app](https://shadowgrey000.vercel.app/), with see-through panels over a grid, moving light beams, corner brackets, and an accent cursor with a trail.
- **Accent:** green, cyan, red, purple, or amber. HUD starts with cyan unless you've picked another.
- **HUD effects:** turn the moving background or the accent cursor off separately.
- **Media only:** show the video or the cover, and fit the whole video.
- **Layout:** text size and panel spacing.
- **Sections:** width, gap, and inner space, plus border color, thickness, and hover highlight.
- **Reset appearance** puts everything back to the defaults.

For a narrow icon-only library, use Spotify's own collapse button.

## Media only

Click the framed play icon at the right end of the playing bar. The music video or Canvas (Spotify's short looping clip) fills the window. If there is none, the cover is centered over the theme background. Move the mouse to show the playing bar; it fades out again after a moment. Press **Esc** or click the button again to leave.

Two more buttons appear beside it: **Show cover / Show video** switches between the two, and **Fit whole video** shows the video uncropped. Both are also in the extension popup.

The video comes from Spotify's Now Playing sidebar, so keep that open. For a music video, switch the track to video in Spotify first.

## If something looks wrong

- **Spotify looks unstyled or broken after an update.** Spotify changes its page now and then. Check for a newer version here, then [open an issue](https://github.com/ShadowGrey000/Spotify-system24-Theme-For-Browser/issues).
- **It feels slow.** Turn off **Moving background** first, then **Accent cursor and trail**.
- **The font is different.** The theme uses fonts installed on your computer: Cascadia Mono, DM Mono, Consolas, or another monospace font. Cascadia Mono comes with Windows 11.
- **The background doesn't move.** It pauses while the window isn't focused or you're scrolling, and stays off if your system is set to reduce motion.

## Privacy

The extension runs only on `https://open.spotify.com/*`. Its one permission is `storage`, for your settings. It has no background process, makes no network requests beyond loading the current cover from Spotify in a larger size for Media only, and doesn't read your account data. The HUD wallpapers are bundled in [`hud/`](hud/). See [SECURITY.md](SECURITY.md).

## What has been tested

Version 1.3.1 was checked in Chrome on the live, signed-out web player: home, playlist, album, artist, and search pages, every accent, and every HUD setting.

Version 1.4.0 adds Media only. Its buttons, layout, and switching were checked in Chrome on a test page with sample videos, and it was confirmed working on a signed-in account. Version 1.4.1 fixes the HUD cursor there, checked the same way. The rest of the signed-in player has not been checked systematically.

Run the repository checks with `node verify.mjs`.

## Repository layout

The repository root is the extension itself, so you can also clone it and load the folder directly.

- `manifest.json`, `popup.*`, `settings.js`: extension setup and settings popup
- `theme.css`, `theme.js`: the shared layout and Classic style
- `media.css`, `media.js`: the Media only view
- `hud.css`, `hud.js`, [`hud/`](hud/): the HUD style and its wallpapers
- `install.ps1`, `install.sh`, `test-install.sh`: the install command and its test
- [`docs/preview/`](docs/preview/): preview images
- [`CHANGELOG.md`](CHANGELOG.md): version history

To change colors, edit the `--s24-*` values at the top of `theme.css` or `hud.css`, then reload the extension.

## Related themes

- [YouTube Music // system24](https://github.com/ShadowGrey000/YTMusic-system24-Theme-For-Browser)
- [Discord system24 + Top Server Bar](https://github.com/ShadowGrey000/Discord-system24-And-Vertical-Servers-Theme-For-Browser)

## License

Copyright © 2026 ShadowGrey000. All Rights Reserved. Free for personal, non-commercial use. See [LICENSE](LICENSE) for details.

The look is inspired by refact0r's [system24](https://github.com/refact0r/system24); none of its code is included. Not affiliated with Spotify or the original system24 author.
