# Verification record

## Website verification — 2026-11-29

- Local static server returned HTTP 200.
- Inspected the complete desktop page: hero, six clip cards, about, schedule, community, and footer.
- Avatar and all thumbnails loaded; no broken images.
- Filter results: adventures 2, team 2, scares 1, Palworld 1, all 6.
- Opened the Zelda clip in the real Twitch iframe, pressed Play, and observed the Pause control after playback started.
- Independently opened Phasmophobia and verified the correct original title, channel, and game metadata.
- Desktop iframe measured 958×510; the local hostname was correctly included in its `parent` parameter.
- Escape and the close button close the dialog; focus returns to its originating clip button.
- The player iframe is removed on close, stopping playback.
- No page console errors appeared in the browser check.

## Responsive verification

- 320px viewport: document width and scroll width both 305px, accounting for the browser scrollbar; one clip column.
- 390px viewport: document width and scroll width both 375px; one clip column.
- 768px viewport: document width and scroll width both 753px after repair; two clip columns.
- Desktop: three clip columns.
- Mobile menu opens, exposes navigation, and closes when a section link is selected.
- Narrow phones receive a direct Twitch clip link instead of an undersized embed.
- Decorative wrapping and overflow issues were repaired and rechecked.

## Source checks

- Application JavaScript syntax passed `node --check dist/app.js`.
- No build or dependency installation is required.
- Public export preserves the website's code and assets, except that deployment-specific Open Graph URLs are omitted for portability.
- Public documentation is self-contained and does not require the original machine's paths or private hosting configuration.

## Practical limits

- Twitch availability and visitor settings can affect playback. Every clip includes a direct Twitch fallback.
- Zelda was started in playback during QA; Phasmophobia player metadata was checked. The other four clip IDs and thumbnails were verified on the public channel.
- Clips, social links, and schedule reflect the channel when gathered; they are not automatically synchronized.
- Fonts load from Google Fonts, with system-font fallbacks.
