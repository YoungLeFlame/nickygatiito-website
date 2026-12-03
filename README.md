# NickyGatiito · Mi pequeño rincón gamer

A personal website for [NickyGatiito](https://www.twitch.tv/nickygatiito), built in **silver and violet**. Spanish copy, real Twitch clips, and a welcoming introduction to Nicky and her community.

![NickyGatiito](dist/assets/nicky.png)

## Features

- Responsive layout for desktop, tablet, and phone screens.
- Six curated Twitch clips with category filters.
- On-demand Twitch player in an accessible dialog; no autoplay.
- Direct Twitch links on narrow phones and as a playback fallback.
- About section, published stream schedule, and verified community links.
- Keyboard navigation, focus restoration, and reduced-motion support.
- Plain HTML, CSS, and JavaScript; no build or dependency installation.

## Run locally

With Node.js installed:

```sh
git clone https://github.com/YoungLeFlame/nickygatiito-website.git
cd nickygatiito-website
node serve.mjs
```

Open **http://127.0.0.1:4173**. Stop the server with Ctrl+C.

## Project structure

```text
dist/
  index.html       Content, clips, schedule, and links
  styles.css       Silver/violet theme and responsive layouts
  app.js           Filters, menu, and player dialog
  assets/          Avatar, thumbnails, and favicon
docs/
  PROJECT-LOG.md   Design decisions and implementation history
  VALIDATION.md    Verification results and practical limits
ASSET-SOURCES.json Public asset provenance
serve.mjs          Local preview server
```

## Update content

Edit `dist/index.html` for the bio, schedule, social links, and clip cards. Theme variables are at the top of `dist/styles.css`.

To add a clip:

1. Duplicate an `article.clip-card` element.
2. Set the card's `data-category` and the button's `data-clip` to the real Twitch clip slug.
3. Update `data-title`, the accessible label, thumbnail, game, title, and duration.
4. Update the Todos count and add a category filter only if needed.
5. Preview the page and check filtering and playback.

The clips and schedule are curated snapshots; they do not automatically sync with Twitch. Schedule times retain the channel's EST label. Confirm current streaming plans on Twitch.

## Hosting

Serve the contents of `dist/` from any static host with HTTPS. There is no build command and no server runtime required for the published website. `serve.mjs` is only for local development.

The Twitch embed automatically uses the current hostname for its required `parent` parameter. If the website itself is placed inside another iframe, add that ancestor's domain to the Twitch parent parameters as required by [Twitch's embed documentation](https://dev.twitch.tv/docs/embed/video-and-clips/).

Twitch requires a player of at least 400×300 pixels. Narrow phones receive a direct Twitch link. Closing the dialog removes the iframe and stops playback. Every clip also has a fallback link if Twitch is unavailable or a clip is removed.

Host-specific identity and credentials are not included in this public source repository. Set absolute Open Graph URL/image metadata for your own domain if you deploy a separate copy.

## Verification and project history

See [the verification record](docs/VALIDATION.md) and [the project log](docs/PROJECT-LOG.md). To check JavaScript syntax:

```sh
node --check dist/app.js
node --check serve.mjs
```

## Content and assets

The public channel supplied the bio, social links, schedule, avatar, and clip references. `ASSET-SOURCES.json` records the avatar and thumbnail URLs. Videos remain hosted on Twitch. Google Fonts supplies DM Sans and Space Grotesk, with system-font fallbacks.

The avatar, gameplay, clip thumbnails, and third-party marks remain the property of their respective owners. Publishing this repository does not grant rights to those assets. No open-source license has been selected for this repository.
