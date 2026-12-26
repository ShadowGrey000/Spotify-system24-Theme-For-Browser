# Security

Only the latest release is maintained.

## What the extension can do

- **Site:** it runs only on `https://open.spotify.com/*`.
- **Permission:** `storage` only, to save your settings on this device. It has no host permissions and no background process.
- **Network:** Media only shows the current cover in a larger size from Spotify's own image server. Otherwise it makes no requests. It loads no remote scripts, styles, or fonts.
- **Page access:** it adds styling attributes and a Media only button to Spotify's page and, in the HUD style, two decorative layers. It doesn't read account data.
- **Exposed files:** the wallpapers in `hud/` can be loaded by `open.spotify.com`, which the HUD background needs. A page there could use them to tell that the extension is installed.

## Reporting a problem

Please don't open a public issue for a security problem. Use **Security → Advisories → Report a vulnerability** on this repository, and include the steps to reproduce it and your browser and extension versions.
