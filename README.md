# Clermes

An unofficial, Claude-inspired theme for the Hermes 1.0 desktop app and Webapp,
in light and dark.

> Clermes is a community project. It is not affiliated with, endorsed by or
> sponsored by Anthropic or Nous Research. "Claude" is a trademark of Anthropic,
> PBC, and is used here only to describe the look the theme takes after.

| Light | Dark |
| --- | --- |
| ![New chat, light](docs/home-light.png) | ![New chat, dark](docs/home-dark.png) |
| ![A chat, light](docs/chat-light.png) | ![A chat, dark](docs/chat-dark.png) |

## What it changes

- Neutral grey surfaces with no tint: a `#191919` stage, `#1f1f1f` sidebar and
  `#303030` composer in dark; a white stage and `#fafafa` sidebar in light.
- A clay accent (`#d97757`) used sparingly: the send button, links and badges.
  Selection, counts and focus stay neutral.
- Softer shapes: a 14px composer with a faint drop and hairline, 8px rows and
  buttons, 12px cards, roomy menus.
- Thin outline icons (Lucide) in place of the pixel icon set.
- A serif for big headings and replies, the system sans for everything else.
  No fonts are bundled; it uses ones already on your computer.
- Calm motion: quick hover fills, soft menu and message reveals, a breathing dot
  and a text shimmer while Hermes is working.

It registers the theme and never selects itself.

## Install

```bash
hermes plugins install michaelandrewgamble/clermes
```

Or copy this folder to `~/.hermes/plugins/clermes`.

Then turn it on once under Hermes Market, Installed, and pick **Clermes** in
Settings, Appearance, Theme.

Needs Hermes 1.0.7 or later.

## After a Hermes update

The icon swap follows Hermes's own icon list. If new icons show up in the pixel
style after an update, regenerate them from the copy of Lucide that Hermes ships:

```bash
node tools/build-icons.mjs
```

## Licence

MIT. The Lucide icons are ISC; see `THIRD_PARTY_NOTICES.md`.
