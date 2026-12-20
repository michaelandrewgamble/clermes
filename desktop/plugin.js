/**
 * Clermes: an unofficial, Claude-inspired theme for the Hermes 1.0 desktop app and
 * Webapp. Not affiliated with, endorsed by or sponsored by Anthropic. "Claude" is a
 * trademark of Anthropic, PBC, used here only to describe the look.
 *
 * What it takes after
 *   - Neutral grey surfaces, no tint: #191919 stage and #1f1f1f sidebar in
 *     dark, white stage and #fafafa sidebar in light.
 *   - Ink as one colour at an opacity (93% white, 90% black), so secondary text
 *     and hairlines are the same ink, fainter.
 *   - A clay accent (#d97757) used sparingly: the send button, links and badges.
 *     Focus rings and selection stay neutral.
 *   - Softer shapes: 14px composer with a faint drop and a 1px inner hairline,
 *     8px rows and buttons, 12px cards, roomy menus.
 *   - A serif for big headings and replies, using fonts already on your system
 *     (Charter, Iowan Old Style, Georgia). No fonts are bundled.
 *
 * It never selects itself. Pick it under Settings > Appearance > Theme.
 */

import { THEMES_AREA } from '@hermes/plugin-sdk'

const ID = 'clermes'
const THEME_NAME = 'clermes'

// -- Claude's palette, as measured ---------------------------------------------
const clay = {
  base: '#d97757', // Claude's clay
  deep: '#c6613f', // clay deepened so white text on it clears 4.5:1
  ink: '#b9542f' // clay as text on white (4.6:1)
}

// The app paints primary text at full foreground; Claude's ink is white at 93%
// on #191919 and black at 90% on white. These solid inks land on the same paint.
const dark = {
  stage: '#191919',
  canvas: '#1f1f1f',
  sidebar: '#1f1f1f',
  raised: '#262626',
  float: '#303030',
  bubble: '#252525', // white at 5% over the stage, as Claude paints it
  hair: '#2e2e2e',
  line: '#3a3a3a',
  ink: '#ededed',
  muted: '#9a9a9a'
}

const light = {
  stage: '#ffffff',
  canvas: '#fafafa',
  sidebar: '#fafafa',
  raised: '#f6f6f6',
  float: '#ffffff',
  bubble: '#f2f2f2',
  hair: '#ebebeb',
  line: '#dedede',
  ink: '#1a1a1a',
  muted: '#666666'
}

const darkColors = {
  background: dark.stage,
  foreground: dark.ink,
  card: dark.raised,
  cardForeground: dark.ink,
  muted: dark.raised,
  mutedForeground: dark.muted,
  popover: dark.float,
  popoverForeground: dark.ink,
  primary: clay.base,
  primaryForeground: '#ffffff',
  secondary: dark.raised,
  secondaryForeground: dark.ink,
  accent: '#2a2a2a',
  accentForeground: dark.ink,
  border: dark.hair,
  input: dark.line,
  ring: '#6e6e6e',
  midground: clay.base,
  midgroundForeground: '#ffffff',
  composerRing: '#4a4a4a',
  destructive: '#f17778',
  destructiveForeground: '#191919',
  sidebarBackground: dark.sidebar,
  sidebarBorder: dark.hair,
  userBubble: dark.bubble,
  userBubbleBorder: dark.bubble
}

const lightColors = {
  background: light.stage,
  foreground: light.ink,
  card: light.raised,
  cardForeground: light.ink,
  muted: light.raised,
  mutedForeground: light.muted,
  popover: light.float,
  popoverForeground: light.ink,
  primary: clay.deep,
  primaryForeground: '#ffffff',
  secondary: '#f0f0f0',
  secondaryForeground: light.ink,
  accent: '#f0f0f0',
  accentForeground: light.ink,
  border: light.hair,
  input: light.line,
  ring: '#a8a8a8',
  midground: clay.deep,
  midgroundForeground: '#ffffff',
  composerRing: '#cfcfcf',
  destructive: '#c83839',
  destructiveForeground: '#ffffff',
  sidebarBackground: light.sidebar,
  sidebarBorder: light.hair,
  userBubble: light.bubble,
  userBubbleBorder: light.bubble
}

// Muted, neutral terminal colours that sit on Claude's greys.
const darkTerminal = {
  foreground: dark.ink,
  cursor: clay.base,
  selectionBackground: '#ffffff26',
  black: '#2b2b2b',
  red: '#f17778',
  green: '#7cc08a',
  yellow: '#e5b96a',
  blue: '#84b9f3',
  magenta: '#c59be8',
  cyan: '#76c3c4',
  white: '#d6d6d6',
  brightBlack: '#7a7a7a',
  brightRed: '#ff9a9a',
  brightGreen: '#9bd6a6',
  brightYellow: '#f0cd8c',
  brightBlue: '#a6cdf6',
  brightMagenta: '#d8b8f0',
  brightCyan: '#98d6d7',
  brightWhite: '#ffffff'
}

const lightTerminal = {
  foreground: light.ink,
  cursor: clay.deep,
  selectionBackground: '#0000001f',
  black: '#1a1a1a',
  red: '#b3302f',
  green: '#2f7a3d',
  yellow: '#8a6212',
  blue: '#1757ac',
  magenta: '#7a3fa8',
  cyan: '#1f6f72',
  white: '#6b6b6b',
  brightBlack: '#8a8a8a',
  brightRed: '#c83839',
  brightGreen: '#3d8f4c',
  brightYellow: '#a07a22',
  brightBlue: '#257de0',
  brightMagenta: '#9256c4',
  brightCyan: '#2a8a8e',
  brightWhite: '#9a9a9a'
}

const SANS =
  '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", system-ui, "Helvetica Neue", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", emoji'
// Charter first: its x-height to cap-height ratio (about 0.71) is closest to Claude's serif
// (0.70); Iowan's (0.65) read small and loose beside it.
const SERIF = '"Charter", "Iowan Old Style", "Source Serif 4", Georgia, "Times New Roman", ui-serif, serif'
const MONO = '"SF Mono", ui-monospace, Menlo, "JetBrains Mono", Consolas, monospace'

// Doubled attributes lift these rules above Portal's own custom-skin tokens
// (:root[data-shell][data-custom-skin], and .dark on top of that).
const SCOPE = ':root[data-hermes-theme="clermes"][data-hermes-theme][data-shell][data-custom-skin]'
const DARK = `${SCOPE}.dark`
const LIGHT = `${SCOPE}:not(.dark)`

/* ICONS:BEGIN (generated by preview/build-icons.mjs) */
const ICON_MASKS = `
[data-pixel-icon='a-arrow-up']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27m14%2011%204-4%204%204%27%2F%3E%3Cpath%20d%3D%27M18%2016V7%27%2F%3E%3Cpath%20d%3D%27m2%2016%204.039-9.69a.5.5%200%200%201%20.923%200L11%2016%27%2F%3E%3Cpath%20d%3D%27M3.304%2013h6.392%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='algorithm']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Crect%20width%3D%278%27%20height%3D%278%27%20x%3D%273%27%20y%3D%273%27%20rx%3D%272%27%2F%3E%3Cpath%20d%3D%27M7%2011v4a2%202%200%200%200%202%202h4%27%2F%3E%3Crect%20width%3D%278%27%20height%3D%278%27%20x%3D%2713%27%20y%3D%2713%27%20rx%3D%272%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='app-windows']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Crect%20x%3D%272%27%20y%3D%274%27%20width%3D%2720%27%20height%3D%2716%27%20rx%3D%272%27%2F%3E%3Cpath%20d%3D%27M10%204v4%27%2F%3E%3Cpath%20d%3D%27M2%208h20%27%2F%3E%3Cpath%20d%3D%27M6%204v4%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='archive']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Crect%20width%3D%2720%27%20height%3D%275%27%20x%3D%272%27%20y%3D%273%27%20rx%3D%271%27%2F%3E%3Cpath%20d%3D%27M4%208v11a2%202%200%200%200%202%202h12a2%202%200%200%200%202-2V8%27%2F%3E%3Cpath%20d%3D%27M10%2012h4%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='arrow-bar-down']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M12%2017V3%27%2F%3E%3Cpath%20d%3D%27m6%2011%206%206%206-6%27%2F%3E%3Cpath%20d%3D%27M19%2021H5%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='arrow-bar-left']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M3%2019V5%27%2F%3E%3Cpath%20d%3D%27m13%206-6%206%206%206%27%2F%3E%3Cpath%20d%3D%27M7%2012h14%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='arrow-bar-right']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M17%2012H3%27%2F%3E%3Cpath%20d%3D%27m11%2018%206-6-6-6%27%2F%3E%3Cpath%20d%3D%27M21%205v14%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='arrow-bar-up']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M5%203h14%27%2F%3E%3Cpath%20d%3D%27m18%2013-6-6-6%206%27%2F%3E%3Cpath%20d%3D%27M12%207v14%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='arrow-down']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M12%205v14%27%2F%3E%3Cpath%20d%3D%27m19%2012-7%207-7-7%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='arrow-left']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27m12%2019-7-7%207-7%27%2F%3E%3Cpath%20d%3D%27M19%2012H5%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='arrow-right']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M5%2012h14%27%2F%3E%3Cpath%20d%3D%27m12%205%207%207-7%207%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='arrow-right-box']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Crect%20width%3D%2718%27%20height%3D%2718%27%20x%3D%273%27%20y%3D%273%27%20rx%3D%272%27%2F%3E%3Cpath%20d%3D%27M8%2012h8%27%2F%3E%3Cpath%20d%3D%27m12%2016%204-4-4-4%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='arrow-up']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27m5%2012%207-7%207%207%27%2F%3E%3Cpath%20d%3D%27M12%2019V5%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='arrow-up-box']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Crect%20width%3D%2718%27%20height%3D%2718%27%20x%3D%273%27%20y%3D%273%27%20rx%3D%272%27%2F%3E%3Cpath%20d%3D%27m16%2012-4-4-4%204%27%2F%3E%3Cpath%20d%3D%27M12%2016V8%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='arrows-horizontal']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27m18%208%204%204-4%204%27%2F%3E%3Cpath%20d%3D%27M2%2012h20%27%2F%3E%3Cpath%20d%3D%27m6%208-4%204%204%204%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='article']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M15%2018h-5%27%2F%3E%3Cpath%20d%3D%27M18%2014h-8%27%2F%3E%3Cpath%20d%3D%27M4%2022h16a2%202%200%200%200%202-2V4a2%202%200%200%200-2-2H8a2%202%200%200%200-2%202v16a2%202%200%200%201-4%200v-9a2%202%200%200%201%202-2h2%27%2F%3E%3Crect%20width%3D%278%27%20height%3D%274%27%20x%3D%2710%27%20y%3D%276%27%20rx%3D%271%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='at-sign']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Ccircle%20cx%3D%2712%27%20cy%3D%2712%27%20r%3D%274%27%2F%3E%3Cpath%20d%3D%27M16%208v5a3%203%200%200%200%206%200v-1a10%2010%200%201%200-4%208%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='attachment']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27m16%206-8.414%208.586a2%202%200%200%200%202.829%202.829l8.414-8.586a4%204%200%201%200-5.657-5.657l-8.379%208.551a6%206%200%201%200%208.485%208.485l8.379-8.551%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='audio-waveform']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M4%2011.45v1.1M8%209v6M12%204v16M16%209v6M20%2011.45v1.1%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='bell']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M10.268%2021a2%202%200%200%200%203.464%200%27%2F%3E%3Cpath%20d%3D%27M3.262%2015.326A1%201%200%200%200%204%2017h16a1%201%200%200%200%20.74-1.673C19.41%2013.956%2018%2012.499%2018%208A6%206%200%200%200%206%208c0%204.499-1.411%205.956-2.738%207.326%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='bell-off']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M10.268%2021a2%202%200%200%200%203.464%200%27%2F%3E%3Cpath%20d%3D%27M17%2017H4a1%201%200%200%201-.74-1.673C4.59%2013.956%206%2012.499%206%208a6%206%200%200%201%20.258-1.742%27%2F%3E%3Cpath%20d%3D%27m2%202%2020%2020%27%2F%3E%3Cpath%20d%3D%27M8.668%203.01A6%206%200%200%201%2018%208c0%202.687.77%204.653%201.707%206.05%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='bell-ring']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M10.268%2021a2%202%200%200%200%203.464%200%27%2F%3E%3Cpath%20d%3D%27M22%208c0-2.3-.8-4.3-2-6%27%2F%3E%3Cpath%20d%3D%27M3.262%2015.326A1%201%200%200%200%204%2017h16a1%201%200%200%200%20.74-1.673C19.41%2013.956%2018%2012.499%2018%208A6%206%200%200%200%206%208c0%204.499-1.411%205.956-2.738%207.326%27%2F%3E%3Cpath%20d%3D%27M4%202C2.8%203.7%202%205.7%202%208%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='blocks']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M10%2022V7a1%201%200%200%200-1-1H4a2%202%200%200%200-2%202v12a2%202%200%200%200%202%202h12a2%202%200%200%200%202-2v-5a1%201%200%200%200-1-1H2%27%2F%3E%3Crect%20x%3D%2714%27%20y%3D%272%27%20width%3D%278%27%20height%3D%278%27%20rx%3D%271%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='book-open']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M12%207v14%27%2F%3E%3Cpath%20d%3D%27M3%2018a1%201%200%200%201-1-1V4a1%201%200%200%201%201-1h5a4%204%200%200%201%204%204%204%204%200%200%201%204-4h5a1%201%200%200%201%201%201v13a1%201%200%200%201-1%201h-6a3%203%200%200%200-3%203%203%203%200%200%200-3-3z%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='bookmark']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M17%203a2%202%200%200%201%202%202v15a1%201%200%200%201-1.496.868l-4.512-2.578a2%202%200%200%200-1.984%200l-4.512%202.578A1%201%200%200%201%205%2020V5a2%202%200%200%201%202-2z%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='bookmark-filled']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27black%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M17%203a2%202%200%200%201%202%202v15a1%201%200%200%201-1.496.868l-4.512-2.578a2%202%200%200%200-1.984%200l-4.512%202.578A1%201%200%200%201%205%2020V5a2%202%200%200%201%202-2z%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='box']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M21%208a2%202%200%200%200-1-1.73l-7-4a2%202%200%200%200-2%200l-7%204A2%202%200%200%200%203%208v8a2%202%200%200%200%201%201.73l7%204a2%202%200%200%200%202%200l7-4A2%202%200%200%200%2021%2016Z%27%2F%3E%3Cpath%20d%3D%27m3.3%207%208.7%205%208.7-5%27%2F%3E%3Cpath%20d%3D%27M12%2022V12%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='braces']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M8%203H7a2%202%200%200%200-2%202v5a2%202%200%200%201-2%202%202%202%200%200%201%202%202v5c0%201.1.9%202%202%202h1%27%2F%3E%3Cpath%20d%3D%27M16%2021h1a2%202%200%200%200%202-2v-5c0-1.1.9-2%202-2a2%202%200%200%201-2-2V5a2%202%200%200%200-2-2h-1%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='bug']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M12%2020v-9%27%2F%3E%3Cpath%20d%3D%27M14%207a4%204%200%200%201%204%204v3a6%206%200%200%201-12%200v-3a4%204%200%200%201%204-4z%27%2F%3E%3Cpath%20d%3D%27M14.12%203.88%2016%202%27%2F%3E%3Cpath%20d%3D%27M21%2021a4%204%200%200%200-3.81-4%27%2F%3E%3Cpath%20d%3D%27M21%205a4%204%200%200%201-3.55%203.97%27%2F%3E%3Cpath%20d%3D%27M22%2013h-4%27%2F%3E%3Cpath%20d%3D%27M3%2021a4%204%200%200%201%203.81-4%27%2F%3E%3Cpath%20d%3D%27M3%205a4%204%200%200%200%203.55%203.97%27%2F%3E%3Cpath%20d%3D%27M6%2013H2%27%2F%3E%3Cpath%20d%3D%27m8%202%201.88%201.88%27%2F%3E%3Cpath%20d%3D%27M9%207.13V6a3%203%200%201%201%206%200v1.13%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='bulletlist']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M3%205h.01%27%2F%3E%3Cpath%20d%3D%27M3%2012h.01%27%2F%3E%3Cpath%20d%3D%27M3%2019h.01%27%2F%3E%3Cpath%20d%3D%27M8%205h13%27%2F%3E%3Cpath%20d%3D%27M8%2012h13%27%2F%3E%3Cpath%20d%3D%27M8%2019h13%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='calendar']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M8%202v4%27%2F%3E%3Cpath%20d%3D%27M16%202v4%27%2F%3E%3Crect%20width%3D%2718%27%20height%3D%2718%27%20x%3D%273%27%20y%3D%274%27%20rx%3D%272%27%2F%3E%3Cpath%20d%3D%27M3%2010h18%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='camera']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M13.997%204a2%202%200%200%201%201.76%201.05l.486.9A2%202%200%200%200%2018.003%207H20a2%202%200%200%201%202%202v9a2%202%200%200%201-2%202H4a2%202%200%200%201-2-2V9a2%202%200%200%201%202-2h1.997a2%202%200%200%200%201.759-1.048l.489-.904A2%202%200%200%201%2010.004%204z%27%2F%3E%3Ccircle%20cx%3D%2712%27%20cy%3D%2713%27%20r%3D%273%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='cancel']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Ccircle%20cx%3D%2712%27%20cy%3D%2712%27%20r%3D%2710%27%2F%3E%3Cpath%20d%3D%27M4.929%204.929%2019.07%2019.071%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='chart-line']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M3%203v16a2%202%200%200%200%202%202h16%27%2F%3E%3Cpath%20d%3D%27m19%209-5%205-4-4-3%203%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='check']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M20%206%209%2017l-5-5%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='check-double']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M18%206%207%2017l-5-5%27%2F%3E%3Cpath%20d%3D%27m22%2010-7.5%207.5L13%2016%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='checkbox-on']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Crect%20width%3D%2718%27%20height%3D%2718%27%20x%3D%273%27%20y%3D%273%27%20rx%3D%272%27%2F%3E%3Cpath%20d%3D%27m9%2012%202%202%204-4%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='chevron-down']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27m6%209%206%206%206-6%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='chevron-left']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27m15%2018-6-6%206-6%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='chevron-right']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27m9%2018%206-6-6-6%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='chevron-up']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27m18%2015-6-6-6%206%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='circle']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Ccircle%20cx%3D%2712%27%20cy%3D%2712%27%20r%3D%2710%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='circle-info']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Ccircle%20cx%3D%2712%27%20cy%3D%2712%27%20r%3D%2710%27%2F%3E%3Cpath%20d%3D%27M12%2016v-4%27%2F%3E%3Cpath%20d%3D%27M12%208h.01%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='circle-question']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Ccircle%20cx%3D%2712%27%20cy%3D%2712%27%20r%3D%2710%27%2F%3E%3Cpath%20d%3D%27M9.09%209a3%203%200%200%201%205.83%201c0%202-3%203-3%203%27%2F%3E%3Cpath%20d%3D%27M12%2017h.01%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='circle-square']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M17%2019a1%201%200%200%201-1-1v-2a2%202%200%200%201%202-2h2a2%202%200%200%201%202%202v2a1%201%200%200%201-1%201z%27%2F%3E%3Cpath%20d%3D%27M17%2021v-2%27%2F%3E%3Cpath%20d%3D%27M19%2014V6.5a1%201%200%200%200-7%200v11a1%201%200%200%201-7%200V10%27%2F%3E%3Cpath%20d%3D%27M21%2021v-2%27%2F%3E%3Cpath%20d%3D%27M3%205V3%27%2F%3E%3Cpath%20d%3D%27M4%2010a2%202%200%200%201-2-2V6a1%201%200%200%201%201-1h4a1%201%200%200%201%201%201v2a2%202%200%200%201-2%202z%27%2F%3E%3Cpath%20d%3D%27M7%205V3%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='clipboard']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Crect%20width%3D%278%27%20height%3D%274%27%20x%3D%278%27%20y%3D%272%27%20rx%3D%271%27%20ry%3D%271%27%2F%3E%3Cpath%20d%3D%27M16%204h2a2%202%200%200%201%202%202v14a2%202%200%200%201-2%202H6a2%202%200%200%201-2-2V6a2%202%200%200%201%202-2h2%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='clock']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Ccircle%20cx%3D%2712%27%20cy%3D%2712%27%20r%3D%2710%27%2F%3E%3Cpath%20d%3D%27M12%206v6l4%202%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='close']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M18%206%206%2018%27%2F%3E%3Cpath%20d%3D%27m6%206%2012%2012%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='cloud']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M17.5%2019H9a7%207%200%201%201%206.71-9h1.79a4.5%204.5%200%201%201%200%209Z%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='cloud-server']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Crect%20width%3D%2720%27%20height%3D%278%27%20x%3D%272%27%20y%3D%272%27%20rx%3D%272%27%20ry%3D%272%27%2F%3E%3Crect%20width%3D%2720%27%20height%3D%278%27%20x%3D%272%27%20y%3D%2714%27%20rx%3D%272%27%20ry%3D%272%27%2F%3E%3Cline%20x1%3D%276%27%20x2%3D%276.01%27%20y1%3D%276%27%20y2%3D%276%27%2F%3E%3Cline%20x1%3D%276%27%20x2%3D%276.01%27%20y1%3D%2718%27%20y2%3D%2718%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='code']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27m16%2018%206-6-6-6%27%2F%3E%3Cpath%20d%3D%27m8%206-6%206%206%206%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='coins']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M13.744%2017.736a6%206%200%201%201-7.48-7.48%27%2F%3E%3Cpath%20d%3D%27M15%206h1v4%27%2F%3E%3Cpath%20d%3D%27m6.134%2014.768.866-.5%202%203.464%27%2F%3E%3Ccircle%20cx%3D%2716%27%20cy%3D%278%27%20r%3D%276%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='collapse']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27m7%2020%205-5%205%205%27%2F%3E%3Cpath%20d%3D%27m7%204%205%205%205-5%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='colors-swatch']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M11%2017a4%204%200%200%201-8%200V5a2%202%200%200%201%202-2h4a2%202%200%200%201%202%202Z%27%2F%3E%3Cpath%20d%3D%27M16.7%2013H19a2%202%200%200%201%202%202v4a2%202%200%200%201-2%202H7%27%2F%3E%3Cpath%20d%3D%27M%207%2017h.01%27%2F%3E%3Cpath%20d%3D%27m11%208%202.3-2.3a2.4%202.4%200%200%201%203.404.004L18.6%207.6a2.4%202.4%200%200%201%20.026%203.434L9.9%2019.8%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='comment']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M22%2017a2%202%200%200%201-2%202H6.828a2%202%200%200%200-1.414.586l-2.202%202.202A.71.71%200%200%201%202%2021.286V5a2%202%200%200%201%202-2h16a2%202%200%200%201%202%202z%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='comment-text']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M22%2017a2%202%200%200%201-2%202H6.828a2%202%200%200%200-1.414.586l-2.202%202.202A.71.71%200%200%201%202%2021.286V5a2%202%200%200%201%202-2h16a2%202%200%200%201%202%202z%27%2F%3E%3Cpath%20d%3D%27M7%2011h10%27%2F%3E%3Cpath%20d%3D%27M7%2015h6%27%2F%3E%3Cpath%20d%3D%27M7%207h8%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='compass']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Ccircle%20cx%3D%2712%27%20cy%3D%2712%27%20r%3D%2710%27%2F%3E%3Cpath%20d%3D%27m16.24%207.76-1.804%205.411a2%202%200%200%201-1.265%201.265L7.76%2016.24l1.804-5.411a2%202%200%200%201%201.265-1.265z%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='computer']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Crect%20width%3D%2714%27%20height%3D%278%27%20x%3D%275%27%20y%3D%272%27%20rx%3D%272%27%2F%3E%3Crect%20width%3D%2720%27%20height%3D%278%27%20x%3D%272%27%20y%3D%2714%27%20rx%3D%272%27%2F%3E%3Cpath%20d%3D%27M6%2018h2%27%2F%3E%3Cpath%20d%3D%27M12%2018h6%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='copy']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Crect%20width%3D%2714%27%20height%3D%2714%27%20x%3D%278%27%20y%3D%278%27%20rx%3D%272%27%20ry%3D%272%27%2F%3E%3Cpath%20d%3D%27M4%2016c-1.1%200-2-.9-2-2V4c0-1.1.9-2%202-2h10c1.1%200%202%20.9%202%202%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='copy-x']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cline%20x1%3D%2712%27%20x2%3D%2718%27%20y1%3D%2712%27%20y2%3D%2718%27%2F%3E%3Cline%20x1%3D%2712%27%20x2%3D%2718%27%20y1%3D%2718%27%20y2%3D%2712%27%2F%3E%3Crect%20width%3D%2714%27%20height%3D%2714%27%20x%3D%278%27%20y%3D%278%27%20rx%3D%272%27%20ry%3D%272%27%2F%3E%3Cpath%20d%3D%27M4%2016c-1.1%200-2-.9-2-2V4c0-1.1.9-2%202-2h10c1.1%200%202%20.9%202%202%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='corner-down-left']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M20%204v7a4%204%200%200%201-4%204H4%27%2F%3E%3Cpath%20d%3D%27m9%2010-5%205%205%205%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='corner-down-right']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27m15%2010%205%205-5%205%27%2F%3E%3Cpath%20d%3D%27M4%204v7a4%204%200%200%200%204%204h12%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='corner-up-left']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M20%2020v-7a4%204%200%200%200-4-4H4%27%2F%3E%3Cpath%20d%3D%27M9%2014%204%209l5-5%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='cpu']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M12%2020v2%27%2F%3E%3Cpath%20d%3D%27M12%202v2%27%2F%3E%3Cpath%20d%3D%27M17%2020v2%27%2F%3E%3Cpath%20d%3D%27M17%202v2%27%2F%3E%3Cpath%20d%3D%27M2%2012h2%27%2F%3E%3Cpath%20d%3D%27M2%2017h2%27%2F%3E%3Cpath%20d%3D%27M2%207h2%27%2F%3E%3Cpath%20d%3D%27M20%2012h2%27%2F%3E%3Cpath%20d%3D%27M20%2017h2%27%2F%3E%3Cpath%20d%3D%27M20%207h2%27%2F%3E%3Cpath%20d%3D%27M7%2020v2%27%2F%3E%3Cpath%20d%3D%27M7%202v2%27%2F%3E%3Crect%20x%3D%274%27%20y%3D%274%27%20width%3D%2716%27%20height%3D%2716%27%20rx%3D%272%27%2F%3E%3Crect%20x%3D%278%27%20y%3D%278%27%20width%3D%278%27%20height%3D%278%27%20rx%3D%271%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='credit-card']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Crect%20width%3D%2720%27%20height%3D%2714%27%20x%3D%272%27%20y%3D%275%27%20rx%3D%272%27%2F%3E%3Cline%20x1%3D%272%27%20x2%3D%2722%27%20y1%3D%2710%27%20y2%3D%2710%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='database']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cellipse%20cx%3D%2712%27%20cy%3D%275%27%20rx%3D%279%27%20ry%3D%273%27%2F%3E%3Cpath%20d%3D%27M3%205V19A9%203%200%200%200%2021%2019V5%27%2F%3E%3Cpath%20d%3D%27M3%2012A9%203%200%200%200%2021%2012%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='date-time']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M16%2014v2.2l1.6%201%27%2F%3E%3Cpath%20d%3D%27M16%202v4%27%2F%3E%3Cpath%20d%3D%27M21%207.5V6a2%202%200%200%200-2-2H5a2%202%200%200%200-2%202v14a2%202%200%200%200%202%202h3.5%27%2F%3E%3Cpath%20d%3D%27M3%2010h5%27%2F%3E%3Cpath%20d%3D%27M8%202v4%27%2F%3E%3Ccircle%20cx%3D%2716%27%20cy%3D%2716%27%20r%3D%276%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='debug']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M10%2019.655A6%206%200%200%201%206%2014v-3a4%204%200%200%201%204-4h4a4%204%200%200%201%204%203.97%27%2F%3E%3Cpath%20d%3D%27M14%2015.003a1%201%200%200%201%201.517-.859l4.997%202.997a1%201%200%200%201%200%201.718l-4.997%202.997a1%201%200%200%201-1.517-.86z%27%2F%3E%3Cpath%20d%3D%27M14.12%203.88%2016%202%27%2F%3E%3Cpath%20d%3D%27M21%205a4%204%200%200%201-3.55%203.97%27%2F%3E%3Cpath%20d%3D%27M3%2021a4%204%200%200%201%203.81-4%27%2F%3E%3Cpath%20d%3D%27M3%205a4%204%200%200%200%203.55%203.97%27%2F%3E%3Cpath%20d%3D%27M6%2013H2%27%2F%3E%3Cpath%20d%3D%27m8%202%201.88%201.88%27%2F%3E%3Cpath%20d%3D%27M9%207.13V6a3%203%200%201%201%206%200v1.13%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='delete']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M10%205a2%202%200%200%200-1.344.519l-6.328%205.74a1%201%200%200%200%200%201.481l6.328%205.741A2%202%200%200%200%2010%2019h10a2%202%200%200%200%202-2V7a2%202%200%200%200-2-2z%27%2F%3E%3Cpath%20d%3D%27m12%209%206%206%27%2F%3E%3Cpath%20d%3D%27m18%209-6%206%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='dock']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M2%208h20%27%2F%3E%3Crect%20width%3D%2720%27%20height%3D%2716%27%20x%3D%272%27%20y%3D%274%27%20rx%3D%272%27%2F%3E%3Cpath%20d%3D%27M6%2016h12%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='dog']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M11.25%2016.25h1.5L12%2017z%27%2F%3E%3Cpath%20d%3D%27M16%2014v.5%27%2F%3E%3Cpath%20d%3D%27M4.42%2011.247A13.152%2013.152%200%200%200%204%2014.556C4%2018.728%207.582%2021%2012%2021s8-2.272%208-6.444a11.702%2011.702%200%200%200-.493-3.309%27%2F%3E%3Cpath%20d%3D%27M8%2014v.5%27%2F%3E%3Cpath%20d%3D%27M8.5%208.5c-.384%201.05-1.083%202.028-2.344%202.5-1.931.722-3.576-.297-3.656-1-.113-.994%201.177-6.53%204-7%201.923-.321%203.651.845%203.651%202.235A7.497%207.497%200%200%201%2014%205.277c0-1.39%201.844-2.598%203.767-2.277%202.823.47%204.113%206.006%204%207-.08.703-1.725%201.722-3.656%201-1.261-.472-1.855-1.45-2.239-2.5%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='download']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M12%2015V3%27%2F%3E%3Cpath%20d%3D%27M21%2015v4a2%202%200%200%201-2%202H5a2%202%200%200%201-2-2v-4%27%2F%3E%3Cpath%20d%3D%27m7%2010%205%205%205-5%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='external-link']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M15%203h6v6%27%2F%3E%3Cpath%20d%3D%27M10%2014%2021%203%27%2F%3E%3Cpath%20d%3D%27M18%2013v6a2%202%200%200%201-2%202H5a2%202%200%200%201-2-2V8a2%202%200%200%201%202-2h6%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='eye']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M2.062%2012.348a1%201%200%200%201%200-.696%2010.75%2010.75%200%200%201%2019.876%200%201%201%200%200%201%200%20.696%2010.75%2010.75%200%200%201-19.876%200%27%2F%3E%3Ccircle%20cx%3D%2712%27%20cy%3D%2712%27%20r%3D%273%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='eye-off']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M10.733%205.076a10.744%2010.744%200%200%201%2011.205%206.575%201%201%200%200%201%200%20.696%2010.747%2010.747%200%200%201-1.444%202.49%27%2F%3E%3Cpath%20d%3D%27M14.084%2014.158a3%203%200%200%201-4.242-4.242%27%2F%3E%3Cpath%20d%3D%27M17.479%2017.499a10.75%2010.75%200%200%201-15.417-5.151%201%201%200%200%201%200-.696%2010.75%2010.75%200%200%201%204.446-5.143%27%2F%3E%3Cpath%20d%3D%27m2%202%2020%2020%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='file']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M6%2022a2%202%200%200%201-2-2V4a2%202%200%200%201%202-2h8a2.4%202.4%200%200%201%201.704.706l3.588%203.588A2.4%202.4%200%200%201%2020%208v12a2%202%200%200%201-2%202z%27%2F%3E%3Cpath%20d%3D%27M14%202v5a1%201%200%200%200%201%201h5%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='file-text']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M6%2022a2%202%200%200%201-2-2V4a2%202%200%200%201%202-2h8a2.4%202.4%200%200%201%201.704.706l3.588%203.588A2.4%202.4%200%200%201%2020%208v12a2%202%200%200%201-2%202z%27%2F%3E%3Cpath%20d%3D%27M14%202v5a1%201%200%200%200%201%201h5%27%2F%3E%3Cpath%20d%3D%27M10%209H8%27%2F%3E%3Cpath%20d%3D%27M16%2013H8%27%2F%3E%3Cpath%20d%3D%27M16%2017H8%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='filter']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M10%2020a1%201%200%200%200%20.553.895l2%201A1%201%200%200%200%2014%2021v-7a2%202%200%200%201%20.517-1.341L21.74%204.67A1%201%200%200%200%2021%203H3a1%201%200%200%200-.742%201.67l7.225%207.989A2%202%200%200%201%2010%2014z%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='fire']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M12%203q1%204%204%206.5t3%205.5a1%201%200%200%201-14%200%205%205%200%200%201%201-3%201%201%200%200%200%205%200c0-2-1.5-3-1.5-5q0-2%202.5-4%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='flag']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M4%2022V4a1%201%200%200%201%20.4-.8A6%206%200%200%201%208%202c3%200%205%202%207.333%202q2%200%203.067-.8A1%201%200%200%201%2020%204v10a1%201%200%200%201-.4.8A6%206%200%200%201%2016%2016c-3%200-5-2-8-2a6%206%200%200%200-4%201.528%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='folder']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M20%2020a2%202%200%200%200%202-2V8a2%202%200%200%200-2-2h-7.9a2%202%200%200%201-1.69-.9L9.6%203.9A2%202%200%200%200%207.93%203H4a2%202%200%200%200-2%202v13a2%202%200%200%200%202%202Z%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='folder-plus']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M12%2010v6%27%2F%3E%3Cpath%20d%3D%27M9%2013h6%27%2F%3E%3Cpath%20d%3D%27M20%2020a2%202%200%200%200%202-2V8a2%202%200%200%200-2-2h-7.9a2%202%200%200%201-1.69-.9L9.6%203.9A2%202%200%200%200%207.93%203H4a2%202%200%200%200-2%202v13a2%202%200%200%200%202%202Z%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='forward']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27m15%2017%205-5-5-5%27%2F%3E%3Cpath%20d%3D%27M4%2018v-2a4%204%200%200%201%204-4h12%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='gear']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M9.671%204.136a2.34%202.34%200%200%201%204.659%200%202.34%202.34%200%200%200%203.319%201.915%202.34%202.34%200%200%201%202.33%204.033%202.34%202.34%200%200%200%200%203.831%202.34%202.34%200%200%201-2.33%204.033%202.34%202.34%200%200%200-3.319%201.915%202.34%202.34%200%200%201-4.659%200%202.34%202.34%200%200%200-3.32-1.915%202.34%202.34%200%200%201-2.33-4.033%202.34%202.34%200%200%200%200-3.831A2.34%202.34%200%200%201%206.35%206.051a2.34%202.34%200%200%200%203.319-1.915%27%2F%3E%3Ccircle%20cx%3D%2712%27%20cy%3D%2712%27%20r%3D%273%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='gift']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M12%207v14%27%2F%3E%3Cpath%20d%3D%27M20%2011v8a2%202%200%200%201-2%202H6a2%202%200%200%201-2-2v-8%27%2F%3E%3Cpath%20d%3D%27M7.5%207a1%201%200%200%201%200-5A4.8%208%200%200%201%2012%207a4.8%208%200%200%201%204.5-5%201%201%200%200%201%200%205%27%2F%3E%3Crect%20x%3D%273%27%20y%3D%277%27%20width%3D%2718%27%20height%3D%274%27%20rx%3D%271%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='git-branch']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M15%206a9%209%200%200%200-9%209V3%27%2F%3E%3Ccircle%20cx%3D%2718%27%20cy%3D%276%27%20r%3D%273%27%2F%3E%3Ccircle%20cx%3D%276%27%20cy%3D%2718%27%20r%3D%273%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='git-commit']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Ccircle%20cx%3D%2712%27%20cy%3D%2712%27%20r%3D%273%27%2F%3E%3Cline%20x1%3D%273%27%20x2%3D%279%27%20y1%3D%2712%27%20y2%3D%2712%27%2F%3E%3Cline%20x1%3D%2715%27%20x2%3D%2721%27%20y1%3D%2712%27%20y2%3D%2712%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='git-merge']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Ccircle%20cx%3D%2718%27%20cy%3D%2718%27%20r%3D%273%27%2F%3E%3Ccircle%20cx%3D%276%27%20cy%3D%276%27%20r%3D%273%27%2F%3E%3Cpath%20d%3D%27M6%2021V9a9%209%200%200%200%209%209%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='git-pull-request']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Ccircle%20cx%3D%2718%27%20cy%3D%2718%27%20r%3D%273%27%2F%3E%3Ccircle%20cx%3D%276%27%20cy%3D%276%27%20r%3D%273%27%2F%3E%3Cpath%20d%3D%27M13%206h3a2%202%200%200%201%202%202v7%27%2F%3E%3Cline%20x1%3D%276%27%20x2%3D%276%27%20y1%3D%279%27%20y2%3D%2721%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='github']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M15%2022v-4a4.8%204.8%200%200%200-1-3.5c3%200%206-2%206-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35%200-3.5%200%200-1%200-3%201.5-2.64-.5-5.36-.5-8%200C6%202%205%202%205%202c-.3%201.15-.3%202.35%200%203.5A5.403%205.403%200%200%200%204%209c0%203.5%203%205.5%206%205.5-.39.49-.68%201.05-.85%201.65-.17.6-.22%201.23-.15%201.85v4%27%2F%3E%3Cpath%20d%3D%27M9%2018c-4.51%202-5-2-7-2%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='globe']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Ccircle%20cx%3D%2712%27%20cy%3D%2712%27%20r%3D%2710%27%2F%3E%3Cpath%20d%3D%27M12%202a14.5%2014.5%200%200%200%200%2020%2014.5%2014.5%200%200%200%200-20%27%2F%3E%3Cpath%20d%3D%27M2%2012h20%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='grid-2x2-2']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Crect%20width%3D%277%27%20height%3D%277%27%20x%3D%273%27%20y%3D%273%27%20rx%3D%271%27%2F%3E%3Crect%20width%3D%277%27%20height%3D%277%27%20x%3D%2714%27%20y%3D%273%27%20rx%3D%271%27%2F%3E%3Crect%20width%3D%277%27%20height%3D%277%27%20x%3D%2714%27%20y%3D%2714%27%20rx%3D%271%27%2F%3E%3Crect%20width%3D%277%27%20height%3D%277%27%20x%3D%273%27%20y%3D%2714%27%20rx%3D%271%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='grid-3x3']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Crect%20width%3D%2718%27%20height%3D%2718%27%20x%3D%273%27%20y%3D%273%27%20rx%3D%272%27%2F%3E%3Cpath%20d%3D%27M3%209h18%27%2F%3E%3Cpath%20d%3D%27M3%2015h18%27%2F%3E%3Cpath%20d%3D%27M9%203v18%27%2F%3E%3Cpath%20d%3D%27M15%203v18%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='hash']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cline%20x1%3D%274%27%20x2%3D%2720%27%20y1%3D%279%27%20y2%3D%279%27%2F%3E%3Cline%20x1%3D%274%27%20x2%3D%2720%27%20y1%3D%2715%27%20y2%3D%2715%27%2F%3E%3Cline%20x1%3D%2710%27%20x2%3D%278%27%20y1%3D%273%27%20y2%3D%2721%27%2F%3E%3Cline%20x1%3D%2716%27%20x2%3D%2714%27%20y1%3D%273%27%20y2%3D%2721%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='headphone']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M3%2014h3a2%202%200%200%201%202%202v3a2%202%200%200%201-2%202H5a2%202%200%200%201-2-2v-7a9%209%200%200%201%2018%200v7a2%202%200%200%201-2%202h-1a2%202%200%200%201-2-2v-3a2%202%200%200%201%202-2h3%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='heart']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M2%209.5a5.5%205.5%200%200%201%209.591-3.676.56.56%200%200%200%20.818%200A5.49%205.49%200%200%201%2022%209.5c0%202.29-1.5%204-3%205.5l-5.492%205.313a2%202%200%200%201-3%20.019L5%2015c-1.5-1.5-3-3.2-3-5.5%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='home']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M15%2021v-8a1%201%200%200%200-1-1h-4a1%201%200%200%200-1%201v8%27%2F%3E%3Cpath%20d%3D%27M3%2010a2%202%200%200%201%20.709-1.528l7-6a2%202%200%200%201%202.582%200l7%206A2%202%200%200%201%2021%2010v9a2%202%200%200%201-2%202H5a2%202%200%200%201-2-2z%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='icon-category']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M8.3%2010a.7.7%200%200%201-.626-1.079L11.4%203a.7.7%200%200%201%201.198-.043L16.3%208.9a.7.7%200%200%201-.572%201.1Z%27%2F%3E%3Crect%20x%3D%273%27%20y%3D%2714%27%20width%3D%277%27%20height%3D%277%27%20rx%3D%271%27%2F%3E%3Ccircle%20cx%3D%2717.5%27%20cy%3D%2717.5%27%20r%3D%273.5%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='image']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Crect%20width%3D%2718%27%20height%3D%2718%27%20x%3D%273%27%20y%3D%273%27%20rx%3D%272%27%20ry%3D%272%27%2F%3E%3Ccircle%20cx%3D%279%27%20cy%3D%279%27%20r%3D%272%27%2F%3E%3Cpath%20d%3D%27m21%2015-3.086-3.086a2%202%200%200%200-2.828%200L6%2021%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='inbox']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpolyline%20points%3D%2722%2012%2016%2012%2014%2015%2010%2015%208%2012%202%2012%27%2F%3E%3Cpath%20d%3D%27M5.45%205.11%202%2012v6a2%202%200%200%200%202%202h16a2%202%200%200%200%202-2v-6l-3.45-6.89A2%202%200%200%200%2016.76%204H7.24a2%202%200%200%200-1.79%201.11z%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='invert']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Ccircle%20cx%3D%2712%27%20cy%3D%2712%27%20r%3D%2710%27%2F%3E%3Cpath%20d%3D%27M12%2018a6%206%200%200%200%200-12v12z%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='joystick']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M21%2017a2%202%200%200%200-2-2H5a2%202%200%200%200-2%202v2a2%202%200%200%200%202%202h14a2%202%200%200%200%202-2v-2Z%27%2F%3E%3Cpath%20d%3D%27M6%2015v-2%27%2F%3E%3Cpath%20d%3D%27M12%2015V9%27%2F%3E%3Ccircle%20cx%3D%2712%27%20cy%3D%276%27%20r%3D%273%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='key']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27m15.5%207.5%202.3%202.3a1%201%200%200%200%201.4%200l2.1-2.1a1%201%200%200%200%200-1.4L19%204%27%2F%3E%3Cpath%20d%3D%27m21%202-9.6%209.6%27%2F%3E%3Ccircle%20cx%3D%277.5%27%20cy%3D%2715.5%27%20r%3D%275.5%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='keyboard']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M10%208h.01%27%2F%3E%3Cpath%20d%3D%27M12%2012h.01%27%2F%3E%3Cpath%20d%3D%27M14%208h.01%27%2F%3E%3Cpath%20d%3D%27M16%2012h.01%27%2F%3E%3Cpath%20d%3D%27M18%208h.01%27%2F%3E%3Cpath%20d%3D%27M6%208h.01%27%2F%3E%3Cpath%20d%3D%27M7%2016h10%27%2F%3E%3Cpath%20d%3D%27M8%2012h.01%27%2F%3E%3Crect%20width%3D%2720%27%20height%3D%2716%27%20x%3D%272%27%20y%3D%274%27%20rx%3D%272%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='layout']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Crect%20width%3D%277%27%20height%3D%279%27%20x%3D%273%27%20y%3D%273%27%20rx%3D%271%27%2F%3E%3Crect%20width%3D%277%27%20height%3D%275%27%20x%3D%2714%27%20y%3D%273%27%20rx%3D%271%27%2F%3E%3Crect%20width%3D%277%27%20height%3D%279%27%20x%3D%2714%27%20y%3D%2712%27%20rx%3D%271%27%2F%3E%3Crect%20width%3D%277%27%20height%3D%275%27%20x%3D%273%27%20y%3D%2716%27%20rx%3D%271%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='letter-a-circle']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27m2%2016%204.039-9.69a.5.5%200%200%201%20.923%200L11%2016%27%2F%3E%3Cpath%20d%3D%27M22%209v7%27%2F%3E%3Cpath%20d%3D%27M3.304%2013h6.392%27%2F%3E%3Ccircle%20cx%3D%2718.5%27%20cy%3D%2712.5%27%20r%3D%273.5%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='library']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27m16%206%204%2014%27%2F%3E%3Cpath%20d%3D%27M12%206v14%27%2F%3E%3Cpath%20d%3D%27M8%208v12%27%2F%3E%3Cpath%20d%3D%27M4%204v16%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='lightbulb']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M15%2014c.2-1%20.7-1.7%201.5-2.5%201-.9%201.5-2.2%201.5-3.5A6%206%200%200%200%206%208c0%201%20.2%202.2%201.5%203.5.7.7%201.3%201.5%201.5%202.5%27%2F%3E%3Cpath%20d%3D%27M9%2018h6%27%2F%3E%3Cpath%20d%3D%27M10%2022h4%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='link']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M10%2013a5%205%200%200%200%207.54.54l3-3a5%205%200%200%200-7.07-7.07l-1.72%201.71%27%2F%3E%3Cpath%20d%3D%27M14%2011a5%205%200%200%200-7.54-.54l-3%203a5%205%200%200%200%207.07%207.07l1.71-1.71%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='list-box']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Crect%20width%3D%2718%27%20height%3D%2718%27%20x%3D%273%27%20y%3D%273%27%20rx%3D%272%27%2F%3E%3Cpath%20d%3D%27M7%208h10%27%2F%3E%3Cpath%20d%3D%27M7%2012h10%27%2F%3E%3Cpath%20d%3D%27M7%2016h10%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='loader']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M21%2012a9%209%200%201%201-6.219-8.56%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='lock']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Crect%20width%3D%2718%27%20height%3D%2711%27%20x%3D%273%27%20y%3D%2711%27%20rx%3D%272%27%20ry%3D%272%27%2F%3E%3Cpath%20d%3D%27M7%2011V7a5%205%200%200%201%2010%200v4%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='login']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27m10%2017%205-5-5-5%27%2F%3E%3Cpath%20d%3D%27M15%2012H3%27%2F%3E%3Cpath%20d%3D%27M15%203h4a2%202%200%200%201%202%202v14a2%202%200%200%201-2%202h-4%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='mail']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27m22%207-8.991%205.727a2%202%200%200%201-2.009%200L2%207%27%2F%3E%3Crect%20x%3D%272%27%20y%3D%274%27%20width%3D%2720%27%20height%3D%2716%27%20rx%3D%272%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='mail-open']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M21.2%208.4c.5.38.8.97.8%201.6v10a2%202%200%200%201-2%202H4a2%202%200%200%201-2-2V10a2%202%200%200%201%20.8-1.6l8-6a2%202%200%200%201%202.4%200l8%206Z%27%2F%3E%3Cpath%20d%3D%27m22%2010-8.97%205.7a1.94%201.94%200%200%201-2.06%200L2%2010%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='map-pin']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M20%2010c0%204.993-5.539%2010.193-7.399%2011.799a1%201%200%200%201-1.202%200C9.539%2020.193%204%2014.993%204%2010a8%208%200%200%201%2016%200%27%2F%3E%3Ccircle%20cx%3D%2712%27%20cy%3D%2710%27%20r%3D%273%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='menu']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M4%205h16%27%2F%3E%3Cpath%20d%3D%27M4%2012h16%27%2F%3E%3Cpath%20d%3D%27M4%2019h16%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='message']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M2.992%2016.342a2%202%200%200%201%20.094%201.167l-1.065%203.29a1%201%200%200%200%201.236%201.168l3.413-.998a2%202%200%200%201%201.099.092%2010%2010%200%201%200-4.777-4.719%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='message-plus']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M22%2017a2%202%200%200%201-2%202H6.828a2%202%200%200%200-1.414.586l-2.202%202.202A.71.71%200%200%201%202%2021.286V5a2%202%200%200%201%202-2h16a2%202%200%200%201%202%202z%27%2F%3E%3Cpath%20d%3D%27M12%208v6%27%2F%3E%3Cpath%20d%3D%27M9%2011h6%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='message-text']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M22%2017a2%202%200%200%201-2%202H6.828a2%202%200%200%200-1.414.586l-2.202%202.202A.71.71%200%200%201%202%2021.286V5a2%202%200%200%201%202-2h16a2%202%200%200%201%202%202z%27%2F%3E%3Cpath%20d%3D%27M7%2011h10%27%2F%3E%3Cpath%20d%3D%27M7%2015h6%27%2F%3E%3Cpath%20d%3D%27M7%207h8%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='mic']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Crect%20x%3D%277.75%27%20y%3D%273%27%20width%3D%278.5%27%20height%3D%2711.5%27%20rx%3D%274.25%27%2F%3E%3Cpath%20d%3D%27M20%2010.5a8%208%200%200%201-16%200M12%2018.5v2.9%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='mic-off']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M12%2019v3%27%2F%3E%3Cpath%20d%3D%27M15%209.34V5a3%203%200%200%200-5.68-1.33%27%2F%3E%3Cpath%20d%3D%27M16.95%2016.95A7%207%200%200%201%205%2012v-2%27%2F%3E%3Cpath%20d%3D%27M18.89%2013.23A7%207%200%200%200%2019%2012v-2%27%2F%3E%3Cpath%20d%3D%27m2%202%2020%2020%27%2F%3E%3Cpath%20d%3D%27M9%209v3a3%203%200%200%200%205.12%202.12%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='minus']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M5%2012h14%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='minus-box']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Crect%20width%3D%2718%27%20height%3D%2718%27%20x%3D%273%27%20y%3D%273%27%20rx%3D%272%27%2F%3E%3Cpath%20d%3D%27M8%2012h8%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='modem']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Crect%20width%3D%2720%27%20height%3D%278%27%20x%3D%272%27%20y%3D%2714%27%20rx%3D%272%27%2F%3E%3Cpath%20d%3D%27M6.01%2018H6%27%2F%3E%3Cpath%20d%3D%27M10.01%2018H10%27%2F%3E%3Cpath%20d%3D%27M15%2010v4%27%2F%3E%3Cpath%20d%3D%27M17.84%207.17a4%204%200%200%200-5.66%200%27%2F%3E%3Cpath%20d%3D%27M20.66%204.34a8%208%200%200%200-11.31%200%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='monitor']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Crect%20width%3D%2720%27%20height%3D%2714%27%20x%3D%272%27%20y%3D%273%27%20rx%3D%272%27%2F%3E%3Cline%20x1%3D%278%27%20x2%3D%2716%27%20y1%3D%2721%27%20y2%3D%2721%27%2F%3E%3Cline%20x1%3D%2712%27%20x2%3D%2712%27%20y1%3D%2717%27%20y2%3D%2721%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='moon']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M20.985%2012.486a9%209%200%201%201-9.473-9.472c.405-.022.617.46.402.803a6%206%200%200%200%208.268%208.268c.344-.215.825-.004.803.401%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='more-horizontal']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Ccircle%20cx%3D%2712%27%20cy%3D%2712%27%20r%3D%271%27%2F%3E%3Ccircle%20cx%3D%2719%27%20cy%3D%2712%27%20r%3D%271%27%2F%3E%3Ccircle%20cx%3D%275%27%20cy%3D%2712%27%20r%3D%271%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='more-vertical']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Ccircle%20cx%3D%2712%27%20cy%3D%2712%27%20r%3D%271%27%2F%3E%3Ccircle%20cx%3D%2712%27%20cy%3D%275%27%20r%3D%271%27%2F%3E%3Ccircle%20cx%3D%2712%27%20cy%3D%2719%27%20r%3D%271%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='move']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M12%202v20%27%2F%3E%3Cpath%20d%3D%27m15%2019-3%203-3-3%27%2F%3E%3Cpath%20d%3D%27m19%209%203%203-3%203%27%2F%3E%3Cpath%20d%3D%27M2%2012h20%27%2F%3E%3Cpath%20d%3D%27m5%209-3%203%203%203%27%2F%3E%3Cpath%20d%3D%27m9%205%203-3%203%203%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='note']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M21%209a2.4%202.4%200%200%200-.706-1.706l-3.588-3.588A2.4%202.4%200%200%200%2015%203H5a2%202%200%200%200-2%202v14a2%202%200%200%200%202%202h14a2%202%200%200%200%202-2z%27%2F%3E%3Cpath%20d%3D%27M15%203v5a1%201%200%200%200%201%201h5%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='notebook']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M2%206h4%27%2F%3E%3Cpath%20d%3D%27M2%2010h4%27%2F%3E%3Cpath%20d%3D%27M2%2014h4%27%2F%3E%3Cpath%20d%3D%27M2%2018h4%27%2F%3E%3Crect%20width%3D%2716%27%20height%3D%2720%27%20x%3D%274%27%20y%3D%272%27%20rx%3D%272%27%2F%3E%3Cpath%20d%3D%27M16%202v20%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='package']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M11%2021.73a2%202%200%200%200%202%200l7-4A2%202%200%200%200%2021%2016V8a2%202%200%200%200-1-1.73l-7-4a2%202%200%200%200-2%200l-7%204A2%202%200%200%200%203%208v8a2%202%200%200%200%201%201.73z%27%2F%3E%3Cpath%20d%3D%27M12%2022V12%27%2F%3E%3Cpolyline%20points%3D%273.29%207%2012%2012%2020.71%207%27%2F%3E%3Cpath%20d%3D%27m7.5%204.27%209%205.15%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='pause']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Crect%20x%3D%2714%27%20y%3D%273%27%20width%3D%275%27%20height%3D%2718%27%20rx%3D%271%27%2F%3E%3Crect%20x%3D%275%27%20y%3D%273%27%20width%3D%275%27%20height%3D%2718%27%20rx%3D%271%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='pen-square']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M12%203H5a2%202%200%200%200-2%202v14a2%202%200%200%200%202%202h14a2%202%200%200%200%202-2v-7%27%2F%3E%3Cpath%20d%3D%27M18.375%202.625a1%201%200%200%201%203%203l-9.013%209.014a2%202%200%200%201-.853.505l-2.873.84a.5.5%200%200%201-.62-.62l.84-2.873a2%202%200%200%201%20.506-.852z%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='pencil']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M21.174%206.812a1%201%200%200%200-3.986-3.987L3.842%2016.174a2%202%200%200%200-.5.83l-1.321%204.352a.5.5%200%200%200%20.623.622l4.353-1.32a2%202%200%200%200%20.83-.497z%27%2F%3E%3Cpath%20d%3D%27m15%205%204%204%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='play']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M5%205a2%202%200%200%201%203.008-1.728l11.997%206.998a2%202%200%200%201%20.003%203.458l-12%207A2%202%200%200%201%205%2019z%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='plug']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M12%2022v-5%27%2F%3E%3Cpath%20d%3D%27M15%208V2%27%2F%3E%3Cpath%20d%3D%27M17%208a1%201%200%200%201%201%201v4a4%204%200%200%201-4%204h-4a4%204%200%200%201-4-4V9a1%201%200%200%201%201-1z%27%2F%3E%3Cpath%20d%3D%27M9%208V2%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='plus']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M5%2012h14%27%2F%3E%3Cpath%20d%3D%27M12%205v14%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='plus-box']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Crect%20width%3D%2718%27%20height%3D%2718%27%20x%3D%273%27%20y%3D%273%27%20rx%3D%272%27%2F%3E%3Cpath%20d%3D%27M8%2012h8%27%2F%3E%3Cpath%20d%3D%27M12%208v8%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='power']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M12%202v10%27%2F%3E%3Cpath%20d%3D%27M18.4%206.6a9%209%200%201%201-12.77.04%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='proportions']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Crect%20width%3D%2720%27%20height%3D%2716%27%20x%3D%272%27%20y%3D%274%27%20rx%3D%272%27%2F%3E%3Cpath%20d%3D%27M12%209v11%27%2F%3E%3Cpath%20d%3D%27M2%209h13a2%202%200%200%201%202%202v9%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='qr-code']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Crect%20width%3D%275%27%20height%3D%275%27%20x%3D%273%27%20y%3D%273%27%20rx%3D%271%27%2F%3E%3Crect%20width%3D%275%27%20height%3D%275%27%20x%3D%2716%27%20y%3D%273%27%20rx%3D%271%27%2F%3E%3Crect%20width%3D%275%27%20height%3D%275%27%20x%3D%273%27%20y%3D%2716%27%20rx%3D%271%27%2F%3E%3Cpath%20d%3D%27M21%2016h-3a2%202%200%200%200-2%202v3%27%2F%3E%3Cpath%20d%3D%27M21%2021v.01%27%2F%3E%3Cpath%20d%3D%27M12%207v3a2%202%200%200%201-2%202H7%27%2F%3E%3Cpath%20d%3D%27M3%2012h.01%27%2F%3E%3Cpath%20d%3D%27M12%203h.01%27%2F%3E%3Cpath%20d%3D%27M12%2016v.01%27%2F%3E%3Cpath%20d%3D%27M16%2012h1%27%2F%3E%3Cpath%20d%3D%27M21%2012v.01%27%2F%3E%3Cpath%20d%3D%27M12%2021v-1%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='radio']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M16.247%207.761a6%206%200%200%201%200%208.478%27%2F%3E%3Cpath%20d%3D%27M19.075%204.933a10%2010%200%200%201%200%2014.134%27%2F%3E%3Cpath%20d%3D%27M4.925%2019.067a10%2010%200%200%201%200-14.134%27%2F%3E%3Cpath%20d%3D%27M7.753%2016.239a6%206%200%200%201%200-8.478%27%2F%3E%3Ccircle%20cx%3D%2712%27%20cy%3D%2712%27%20r%3D%272%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='redo']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M21%207v6h-6%27%2F%3E%3Cpath%20d%3D%27M3%2017a9%209%200%200%201%209-9%209%209%200%200%201%206%202.3l3%202.7%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='refresh']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M3%2012a9%209%200%200%201%209-9%209.75%209.75%200%200%201%206.74%202.74L21%208%27%2F%3E%3Cpath%20d%3D%27M21%203v5h-5%27%2F%3E%3Cpath%20d%3D%27M21%2012a9%209%200%200%201-9%209%209.75%209.75%200%200%201-6.74-2.74L3%2016%27%2F%3E%3Cpath%20d%3D%27M8%2016H3v5%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='robot']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M12%208V4H8%27%2F%3E%3Crect%20width%3D%2716%27%20height%3D%2712%27%20x%3D%274%27%20y%3D%278%27%20rx%3D%272%27%2F%3E%3Cpath%20d%3D%27M2%2014h2%27%2F%3E%3Cpath%20d%3D%27M20%2014h2%27%2F%3E%3Cpath%20d%3D%27M15%2013v2%27%2F%3E%3Cpath%20d%3D%27M9%2013v2%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='save']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M15.2%203a2%202%200%200%201%201.4.6l3.8%203.8a2%202%200%200%201%20.6%201.4V19a2%202%200%200%201-2%202H5a2%202%200%200%201-2-2V5a2%202%200%200%201%202-2z%27%2F%3E%3Cpath%20d%3D%27M17%2021v-7a1%201%200%200%200-1-1H8a1%201%200%200%200-1%201v7%27%2F%3E%3Cpath%20d%3D%27M7%203v4a1%201%200%200%200%201%201h7%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='scale']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M12%203v18%27%2F%3E%3Cpath%20d%3D%27m19%208%203%208a5%205%200%200%201-6%200zV7%27%2F%3E%3Cpath%20d%3D%27M3%207h1a17%2017%200%200%200%208-2%2017%2017%200%200%200%208%202h1%27%2F%3E%3Cpath%20d%3D%27m5%208%203%208a5%205%200%200%201-6%200zV7%27%2F%3E%3Cpath%20d%3D%27M7%2021h10%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='script']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M15%2012h-5%27%2F%3E%3Cpath%20d%3D%27M15%208h-5%27%2F%3E%3Cpath%20d%3D%27M19%2017V5a2%202%200%200%200-2-2H4%27%2F%3E%3Cpath%20d%3D%27M8%2021h12a2%202%200%200%200%202-2v-1a1%201%200%200%200-1-1H11a1%201%200%200%200-1%201v1a2%202%200%201%201-4%200V5a2%202%200%201%200-4%200v2a1%201%200%200%200%201%201h3%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='search']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27m21%2021-4.34-4.34%27%2F%3E%3Ccircle%20cx%3D%2711%27%20cy%3D%2711%27%20r%3D%278%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='section']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M16%205a4%203%200%200%200-8%200c0%204%208%203%208%207a4%203%200%200%201-8%200%27%2F%3E%3Cpath%20d%3D%27M8%2019a4%203%200%200%200%208%200c0-4-8-3-8-7a4%203%200%200%201%208%200%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='section-copy']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Crect%20width%3D%2714%27%20height%3D%2714%27%20x%3D%278%27%20y%3D%278%27%20rx%3D%272%27%20ry%3D%272%27%2F%3E%3Cpath%20d%3D%27M4%2016c-1.1%200-2-.9-2-2V4c0-1.1.9-2%202-2h10c1.1%200%202%20.9%202%202%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='send']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M14.536%2021.686a.5.5%200%200%200%20.937-.024l6.5-19a.496.496%200%200%200-.635-.635l-19%206.5a.5.5%200%200%200-.024.937l7.93%203.18a2%202%200%200%201%201.112%201.11z%27%2F%3E%3Cpath%20d%3D%27m21.854%202.147-10.94%2010.939%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='server']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Crect%20width%3D%2720%27%20height%3D%278%27%20x%3D%272%27%20y%3D%272%27%20rx%3D%272%27%20ry%3D%272%27%2F%3E%3Crect%20width%3D%2720%27%20height%3D%278%27%20x%3D%272%27%20y%3D%2714%27%20rx%3D%272%27%20ry%3D%272%27%2F%3E%3Cline%20x1%3D%276%27%20x2%3D%276.01%27%20y1%3D%276%27%20y2%3D%276%27%2F%3E%3Cline%20x1%3D%276%27%20x2%3D%276.01%27%20y1%3D%2718%27%20y2%3D%2718%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='settings-2']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M14%2017H5%27%2F%3E%3Cpath%20d%3D%27M19%207h-9%27%2F%3E%3Ccircle%20cx%3D%2717%27%20cy%3D%2717%27%20r%3D%273%27%2F%3E%3Ccircle%20cx%3D%277%27%20cy%3D%277%27%20r%3D%273%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='settings-cog']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M9.671%204.136a2.34%202.34%200%200%201%204.659%200%202.34%202.34%200%200%200%203.319%201.915%202.34%202.34%200%200%201%202.33%204.033%202.34%202.34%200%200%200%200%203.831%202.34%202.34%200%200%201-2.33%204.033%202.34%202.34%200%200%200-3.319%201.915%202.34%202.34%200%200%201-4.659%200%202.34%202.34%200%200%200-3.32-1.915%202.34%202.34%200%200%201-2.33-4.033%202.34%202.34%200%200%200%200-3.831A2.34%202.34%200%200%201%206.35%206.051a2.34%202.34%200%200%200%203.319-1.915%27%2F%3E%3Ccircle%20cx%3D%2712%27%20cy%3D%2712%27%20r%3D%273%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='share']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M12%202v13%27%2F%3E%3Cpath%20d%3D%27m16%206-4-4-4%204%27%2F%3E%3Cpath%20d%3D%27M4%2012v8a2%202%200%200%200%202%202h12a2%202%200%200%200%202-2v-8%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='shield']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M20%2013c0%205-3.5%207.5-7.66%208.95a1%201%200%200%201-.67-.01C7.5%2020.5%204%2018%204%2013V6a1%201%200%200%201%201-1c2%200%204.5-1.2%206.24-2.72a1.17%201.17%200%200%201%201.52%200C14.51%203.81%2017%205%2019%205a1%201%200%200%201%201%201z%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='sidebar-right']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Crect%20width%3D%2718%27%20height%3D%2718%27%20x%3D%273%27%20y%3D%273%27%20rx%3D%272%27%2F%3E%3Cpath%20d%3D%27M15%203v18%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='sliders-horizontal']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M10%205H3%27%2F%3E%3Cpath%20d%3D%27M12%2019H3%27%2F%3E%3Cpath%20d%3D%27M14%203v4%27%2F%3E%3Cpath%20d%3D%27M16%2017v4%27%2F%3E%3Cpath%20d%3D%27M21%2012h-9%27%2F%3E%3Cpath%20d%3D%27M21%2019h-5%27%2F%3E%3Cpath%20d%3D%27M21%205h-7%27%2F%3E%3Cpath%20d%3D%27M8%2010v4%27%2F%3E%3Cpath%20d%3D%27M8%2012H3%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='smartphone']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Crect%20width%3D%2714%27%20height%3D%2720%27%20x%3D%275%27%20y%3D%272%27%20rx%3D%272%27%20ry%3D%272%27%2F%3E%3Cpath%20d%3D%27M12%2018h.01%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='smile']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Ccircle%20cx%3D%2712%27%20cy%3D%2712%27%20r%3D%2710%27%2F%3E%3Cpath%20d%3D%27M8%2014s1.5%202%204%202%204-2%204-2%27%2F%3E%3Cline%20x1%3D%279%27%20x2%3D%279.01%27%20y1%3D%279%27%20y2%3D%279%27%2F%3E%3Cline%20x1%3D%2715%27%20x2%3D%2715.01%27%20y1%3D%279%27%20y2%3D%279%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='sort-horizontal']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M8%203%204%207l4%204%27%2F%3E%3Cpath%20d%3D%27M4%207h16%27%2F%3E%3Cpath%20d%3D%27m16%2021%204-4-4-4%27%2F%3E%3Cpath%20d%3D%27M20%2017H4%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='sparkle']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M11.017%202.814a1%201%200%200%201%201.966%200l1.051%205.558a2%202%200%200%200%201.594%201.594l5.558%201.051a1%201%200%200%201%200%201.966l-5.558%201.051a2%202%200%200%200-1.594%201.594l-1.051%205.558a1%201%200%200%201-1.966%200l-1.051-5.558a2%202%200%200%200-1.594-1.594l-5.558-1.051a1%201%200%200%201%200-1.966l5.558-1.051a2%202%200%200%200%201.594-1.594z%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='square']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Crect%20width%3D%2718%27%20height%3D%2718%27%20x%3D%273%27%20y%3D%273%27%20rx%3D%272%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='square-alert']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Ccircle%20cx%3D%2712%27%20cy%3D%2712%27%20r%3D%2710%27%2F%3E%3Cline%20x1%3D%2712%27%20x2%3D%2712%27%20y1%3D%278%27%20y2%3D%2712%27%2F%3E%3Cline%20x1%3D%2712%27%20x2%3D%2712.01%27%20y1%3D%2716%27%20y2%3D%2716%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='square-cursor']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M12.034%2012.681a.498.498%200%200%201%20.647-.647l9%203.5a.5.5%200%200%201-.033.943l-3.444%201.068a1%201%200%200%200-.66.66l-1.067%203.443a.5.5%200%200%201-.943.033z%27%2F%3E%3Cpath%20d%3D%27M21%2011V5a2%202%200%200%200-2-2H5a2%202%200%200%200-2%202v14a2%202%200%200%200%202%202h6%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='star']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M11.525%202.295a.53.53%200%200%201%20.95%200l2.31%204.679a2.123%202.123%200%200%200%201.595%201.16l5.166.756a.53.53%200%200%201%20.294.904l-3.736%203.638a2.123%202.123%200%200%200-.611%201.878l.882%205.14a.53.53%200%200%201-.771.56l-4.618-2.428a2.122%202.122%200%200%200-1.973%200L6.396%2021.01a.53.53%200%200%201-.77-.56l.881-5.139a2.122%202.122%200%200%200-.611-1.879L2.16%209.795a.53.53%200%200%201%20.294-.906l5.165-.755a2.122%202.122%200%200%200%201.597-1.16z%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='star-filled']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27black%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M11.525%202.295a.53.53%200%200%201%20.95%200l2.31%204.679a2.123%202.123%200%200%200%201.595%201.16l5.166.756a.53.53%200%200%201%20.294.904l-3.736%203.638a2.123%202.123%200%200%200-.611%201.878l.882%205.14a.53.53%200%200%201-.771.56l-4.618-2.428a2.122%202.122%200%200%200-1.973%200L6.396%2021.01a.53.53%200%200%201-.77-.56l.881-5.139a2.122%202.122%200%200%200-.611-1.879L2.16%209.795a.53.53%200%200%201%20.294-.906l5.165-.755a2.122%202.122%200%200%200%201.597-1.16z%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='stop']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Crect%20width%3D%2718%27%20height%3D%2718%27%20x%3D%273%27%20y%3D%273%27%20rx%3D%272%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='stop-solid']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27black%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Crect%20width%3D%2718%27%20height%3D%2718%27%20x%3D%273%27%20y%3D%273%27%20rx%3D%272%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='sun']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Ccircle%20cx%3D%2712%27%20cy%3D%2712%27%20r%3D%274%27%2F%3E%3Cpath%20d%3D%27M12%202v2%27%2F%3E%3Cpath%20d%3D%27M12%2020v2%27%2F%3E%3Cpath%20d%3D%27m4.93%204.93%201.41%201.41%27%2F%3E%3Cpath%20d%3D%27m17.66%2017.66%201.41%201.41%27%2F%3E%3Cpath%20d%3D%27M2%2012h2%27%2F%3E%3Cpath%20d%3D%27M20%2012h2%27%2F%3E%3Cpath%20d%3D%27m6.34%2017.66-1.41%201.41%27%2F%3E%3Cpath%20d%3D%27m19.07%204.93-1.41%201.41%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='target']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Ccircle%20cx%3D%2712%27%20cy%3D%2712%27%20r%3D%2710%27%2F%3E%3Ccircle%20cx%3D%2712%27%20cy%3D%2712%27%20r%3D%276%27%2F%3E%3Ccircle%20cx%3D%2712%27%20cy%3D%2712%27%20r%3D%272%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='terminal']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M12%2019h8%27%2F%3E%3Cpath%20d%3D%27m4%2017%206-6-6-6%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='test-tube']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M14.5%202v17.5c0%201.4-1.1%202.5-2.5%202.5c-1.4%200-2.5-1.1-2.5-2.5V2%27%2F%3E%3Cpath%20d%3D%27M8.5%202h7%27%2F%3E%3Cpath%20d%3D%27M14.5%2016h-5%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='text-colums']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Crect%20width%3D%2718%27%20height%3D%2718%27%20x%3D%273%27%20y%3D%273%27%20rx%3D%272%27%2F%3E%3Cpath%20d%3D%27M12%203v18%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='tools']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M14.7%206.3a1%201%200%200%200%200%201.4l1.6%201.6a1%201%200%200%200%201.4%200l3.106-3.105c.32-.322.863-.22.983.218a6%206%200%200%201-8.259%207.057l-7.91%207.91a1%201%200%200%201-2.999-3l7.91-7.91a6%206%200%200%201%207.057-8.259c.438.12.54.662.219.984z%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='trash']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M19%206v14a2%202%200%200%201-2%202H7a2%202%200%200%201-2-2V6%27%2F%3E%3Cpath%20d%3D%27M3%206h18%27%2F%3E%3Cpath%20d%3D%27M8%206V4a2%202%200%200%201%202-2h4a2%202%200%200%201%202%202v2%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='tv']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27m17%202-5%205-5-5%27%2F%3E%3Crect%20width%3D%2720%27%20height%3D%2715%27%20x%3D%272%27%20y%3D%277%27%20rx%3D%272%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='undo']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M3%207v6h6%27%2F%3E%3Cpath%20d%3D%27M21%2017a9%209%200%200%200-9-9%209%209%200%200%200-6%202.3L3%2013%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='unlink']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27m18.84%2012.25%201.72-1.71h-.02a5.004%205.004%200%200%200-.12-7.07%205.006%205.006%200%200%200-6.95%200l-1.72%201.71%27%2F%3E%3Cpath%20d%3D%27m5.17%2011.75-1.71%201.71a5.004%205.004%200%200%200%20.12%207.07%205.006%205.006%200%200%200%206.95%200l1.71-1.71%27%2F%3E%3Cline%20x1%3D%278%27%20x2%3D%278%27%20y1%3D%272%27%20y2%3D%275%27%2F%3E%3Cline%20x1%3D%272%27%20x2%3D%275%27%20y1%3D%278%27%20y2%3D%278%27%2F%3E%3Cline%20x1%3D%2716%27%20x2%3D%2716%27%20y1%3D%2719%27%20y2%3D%2722%27%2F%3E%3Cline%20x1%3D%2719%27%20x2%3D%2722%27%20y1%3D%2716%27%20y2%3D%2716%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='unlock']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Crect%20width%3D%2718%27%20height%3D%2711%27%20x%3D%273%27%20y%3D%2711%27%20rx%3D%272%27%20ry%3D%272%27%2F%3E%3Cpath%20d%3D%27M7%2011V7a5%205%200%200%201%209.9-1%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='upload']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M12%203v12%27%2F%3E%3Cpath%20d%3D%27m17%208-5-5-5%205%27%2F%3E%3Cpath%20d%3D%27M21%2015v4a2%202%200%200%201-2%202H5a2%202%200%200%201-2-2v-4%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='user']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M19%2021v-2a4%204%200%200%200-4-4H9a4%204%200%200%200-4%204v2%27%2F%3E%3Ccircle%20cx%3D%2712%27%20cy%3D%277%27%20r%3D%274%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='user-minus']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M16%2021v-2a4%204%200%200%200-4-4H6a4%204%200%200%200-4%204v2%27%2F%3E%3Ccircle%20cx%3D%279%27%20cy%3D%277%27%20r%3D%274%27%2F%3E%3Cline%20x1%3D%2722%27%20x2%3D%2716%27%20y1%3D%2711%27%20y2%3D%2711%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='user-plus']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M16%2021v-2a4%204%200%200%200-4-4H6a4%204%200%200%200-4%204v2%27%2F%3E%3Ccircle%20cx%3D%279%27%20cy%3D%277%27%20r%3D%274%27%2F%3E%3Cline%20x1%3D%2719%27%20x2%3D%2719%27%20y1%3D%278%27%20y2%3D%2714%27%2F%3E%3Cline%20x1%3D%2722%27%20x2%3D%2716%27%20y1%3D%2711%27%20y2%3D%2711%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='users']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M16%2021v-2a4%204%200%200%200-4-4H6a4%204%200%200%200-4%204v2%27%2F%3E%3Cpath%20d%3D%27M16%203.128a4%204%200%200%201%200%207.744%27%2F%3E%3Cpath%20d%3D%27M22%2021v-2a4%204%200%200%200-3-3.87%27%2F%3E%3Ccircle%20cx%3D%279%27%20cy%3D%277%27%20r%3D%274%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='volume-2']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M11%204.702a.705.705%200%200%200-1.203-.498L6.413%207.587A1.4%201.4%200%200%201%205.416%208H3a1%201%200%200%200-1%201v6a1%201%200%200%200%201%201h2.416a1.4%201.4%200%200%201%20.997.413l3.383%203.384A.705.705%200%200%200%2011%2019.298z%27%2F%3E%3Cpath%20d%3D%27M16%209a5%205%200%200%201%200%206%27%2F%3E%3Cpath%20d%3D%27M19.364%2018.364a9%209%200%200%200%200-12.728%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='volume-x']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M11%204.702a.705.705%200%200%200-1.203-.498L6.413%207.587A1.4%201.4%200%200%201%205.416%208H3a1%201%200%200%200-1%201v6a1%201%200%200%200%201%201h2.416a1.4%201.4%200%200%201%20.997.413l3.383%203.384A.705.705%200%200%200%2011%2019.298z%27%2F%3E%3Cline%20x1%3D%2722%27%20x2%3D%2716%27%20y1%3D%279%27%20y2%3D%2715%27%2F%3E%3Cline%20x1%3D%2716%27%20x2%3D%2722%27%20y1%3D%279%27%20y2%3D%2715%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='warning-diamond']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27m21.73%2018-8-14a2%202%200%200%200-3.48%200l-8%2014A2%202%200%200%200%204%2021h16a2%202%200%200%200%201.73-3%27%2F%3E%3Cpath%20d%3D%27M12%209v4%27%2F%3E%3Cpath%20d%3D%27M12%2017h.01%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='window-frame']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Crect%20x%3D%272%27%20y%3D%274%27%20width%3D%2720%27%20height%3D%2716%27%20rx%3D%272%27%2F%3E%3Cpath%20d%3D%27M10%204v4%27%2F%3E%3Cpath%20d%3D%27M2%208h20%27%2F%3E%3Cpath%20d%3D%27M6%204v4%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='zap']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M4%2014a1%201%200%200%201-.78-1.63l9.9-10.2a.5.5%200%200%201%20.86.46l-1.92%206.02A1%201%200%200%200%2013%2010h7a1%201%200%200%201%20.78%201.63l-9.9%2010.2a.5.5%200%200%201-.86-.46l1.92-6.02A1%201%200%200%200%2011%2014z%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='zap-filled']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27black%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M4%2014a1%201%200%200%201-.78-1.63l9.9-10.2a.5.5%200%200%201%20.86.46l-1.92%206.02A1%201%200%200%200%2013%2010h7a1%201%200%200%201%20.78%201.63l-9.9%2010.2a.5.5%200%200%201-.86-.46l1.92-6.02A1%201%200%200%200%2011%2014z%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='zoom-in']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Ccircle%20cx%3D%2711%27%20cy%3D%2711%27%20r%3D%278%27%2F%3E%3Cline%20x1%3D%2721%27%20x2%3D%2716.65%27%20y1%3D%2721%27%20y2%3D%2716.65%27%2F%3E%3Cline%20x1%3D%2711%27%20x2%3D%2711%27%20y1%3D%278%27%20y2%3D%2714%27%2F%3E%3Cline%20x1%3D%278%27%20x2%3D%2714%27%20y1%3D%2711%27%20y2%3D%2711%27%2F%3E%3C%2Fsvg%3E")}
[data-pixel-icon='zoom-out']{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Ccircle%20cx%3D%2711%27%20cy%3D%2711%27%20r%3D%278%27%2F%3E%3Cline%20x1%3D%2721%27%20x2%3D%2716.65%27%20y1%3D%2721%27%20y2%3D%2716.65%27%2F%3E%3Cline%20x1%3D%278%27%20x2%3D%2714%27%20y1%3D%2711%27%20y2%3D%2711%27%2F%3E%3C%2Fsvg%3E")}
.portal-rail-robot{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M12%208V4H8%27%2F%3E%3Crect%20width%3D%2716%27%20height%3D%2712%27%20x%3D%274%27%20y%3D%278%27%20rx%3D%272%27%2F%3E%3Cpath%20d%3D%27M2%2014h2%27%2F%3E%3Cpath%20d%3D%27M20%2014h2%27%2F%3E%3Cpath%20d%3D%27M15%2013v2%27%2F%3E%3Cpath%20d%3D%27M9%2013v2%27%2F%3E%3C%2Fsvg%3E")}
[data-slot='command-item'][data-value$='nav-capabilities'] svg{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M12%2022v-5%27%2F%3E%3Cpath%20d%3D%27M15%208V2%27%2F%3E%3Cpath%20d%3D%27M17%208a1%201%200%200%201%201%201v4a4%204%200%200%201-4%204h-4a4%204%200%200%201-4-4V9a1%201%200%200%201%201-1z%27%2F%3E%3Cpath%20d%3D%27M9%208V2%27%2F%3E%3C%2Fsvg%3E")}
[data-slot='command-item'][data-value$='nav-connections'] svg{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M17%2019a1%201%200%200%201-1-1v-2a2%202%200%200%201%202-2h2a2%202%200%200%201%202%202v2a1%201%200%200%201-1%201z%27%2F%3E%3Cpath%20d%3D%27M17%2021v-2%27%2F%3E%3Cpath%20d%3D%27M19%2014V6.5a1%201%200%200%200-7%200v11a1%201%200%200%201-7%200V10%27%2F%3E%3Cpath%20d%3D%27M21%2021v-2%27%2F%3E%3Cpath%20d%3D%27M3%205V3%27%2F%3E%3Cpath%20d%3D%27M4%2010a2%202%200%200%201-2-2V6a1%201%200%200%201%201-1h4a1%201%200%200%201%201%201v2a2%202%200%200%201-2%202z%27%2F%3E%3Cpath%20d%3D%27M7%205V3%27%2F%3E%3C%2Fsvg%3E")}
[data-slot='command-item'][data-value$='nav-artifacts'] svg{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M6%2022a2%202%200%200%201-2-2V4a2%202%200%200%201%202-2h8a2.4%202.4%200%200%201%201.704.706l3.588%203.588A2.4%202.4%200%200%201%2020%208v12a2%202%200%200%201-2%202z%27%2F%3E%3Cpath%20d%3D%27M14%202v5a1%201%200%200%200%201%201h5%27%2F%3E%3C%2Fsvg%3E")}
[data-slot='command-item'][data-value$='nav-settings'] svg{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M9.671%204.136a2.34%202.34%200%200%201%204.659%200%202.34%202.34%200%200%200%203.319%201.915%202.34%202.34%200%200%201%202.33%204.033%202.34%202.34%200%200%200%200%203.831%202.34%202.34%200%200%201-2.33%204.033%202.34%202.34%200%200%200-3.319%201.915%202.34%202.34%200%200%201-4.659%200%202.34%202.34%200%200%200-3.32-1.915%202.34%202.34%200%200%201-2.33-4.033%202.34%202.34%200%200%200%200-3.831A2.34%202.34%200%200%201%206.35%206.051a2.34%202.34%200%200%200%203.319-1.915%27%2F%3E%3Ccircle%20cx%3D%2712%27%20cy%3D%2712%27%20r%3D%273%27%2F%3E%3C%2Fsvg%3E")}
[data-slot='command-item'][data-value$='nav-messaging'] svg{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M2.992%2016.342a2%202%200%200%201%20.094%201.167l-1.065%203.29a1%201%200%200%200%201.236%201.168l3.413-.998a2%202%200%200%201%201.099.092%2010%2010%200%201%200-4.777-4.719%27%2F%3E%3C%2Fsvg%3E")}
[data-slot='command-item'][data-value$='nav-profiles'] svg{--cl-icon:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27black%27%20stroke-width%3D%271.65%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Cpath%20d%3D%27M12%208V4H8%27%2F%3E%3Crect%20width%3D%2716%27%20height%3D%2712%27%20x%3D%274%27%20y%3D%278%27%20rx%3D%272%27%2F%3E%3Cpath%20d%3D%27M2%2014h2%27%2F%3E%3Cpath%20d%3D%27M20%2014h2%27%2F%3E%3Cpath%20d%3D%27M15%2013v2%27%2F%3E%3Cpath%20d%3D%27M9%2013v2%27%2F%3E%3C%2Fsvg%3E")}
`
/* ICONS:END */

const customCSS = `
/* Clermes: only while this theme is painted. */

/* Paint the seeds as authored: Claude's greys are neutral, so the app's own
   blend toward its chrome grey would only muddy them. */
${SCOPE} {
  --theme-mix-chrome: 100% !important;
  --theme-mix-sidebar: 100% !important;
  --theme-mix-card: 100% !important;
  --theme-mix-elevated: 100% !important;
  --theme-mix-bubble: 100% !important;

  /* Type: the system sans everywhere, a serif for display headings
     (Claude sets its greeting in a serif). */
  --portal-font-body: var(--dt-font-chosen, ${SANS});
  --portal-font-display: ${SERIF};
  --portal-weight-display: 400;
  --portal-tracking-display: -0.01em;
  --portal-tracking-title: -0.015em;
  --font-weight-normal: 400;
  --font-weight-medium: 500;

  /* Shapes: Claude rounds everything a little more and lifts very little. */
  --portal-radius-chip: 6px;
  --portal-radius-control: 8px;
  --portal-radius-card: 12px;
  --portal-radius-tile: 14px;
  --portal-radius-sheet-card: 12px;
  --portal-radius-surface: 10px;
  --portal-radius-floating: 12px;
  --portal-radius-panel: 14px;
  --portal-radius-composer: 14px;
  --portal-radius-composer-control: 8px;
  --portal-radius-frame: 14px;
  --portal-radius-settings-link: 10px;
  --portal-radius-settings-nav-row: 8px;
  --portal-focus-ring-width: 1.5px;
  /* Claude's focus ring is the ink itself, not a brand colour. */
  --portal-focus-ring-color: color-mix(in srgb, var(--ui-base) 55%, transparent);

  /* Cards are a plain ink wash, never accent-tinted. */
  --ui-bg-card: color-mix(in srgb, var(--ui-base) 4%, transparent);

  /* Portal's brand blue becomes clay, so every brand fill (send button,
     brand links) follows. Counts and selection stay neutral, like Claude. */
  --portal-raw-accent: ${clay.base};
  --portal-raw-accent-ink-light: ${clay.ink};
  --portal-raw-accent-ink-dark: #e8a48c;
  --portal-sidebar-count-fill: color-mix(in srgb, var(--ui-base) 10%, transparent);
  --portal-sidebar-row-selected: color-mix(in srgb, var(--ui-base) 8%, transparent);
  --portal-sidebar-row-selected-rule: transparent;
  --portal-sidebar-agent-rule-open: transparent;
  --portal-sidebar-agent-rule: transparent;
  --portal-sidebar-agent-rule-bot: transparent;
  --portal-composer-cta-fill: transparent;
  --portal-composer-cta-ink: var(--ui-base);
}

/* Composer: one rounded card, no spectrum edge (Claude has none). */
${SCOPE} [data-redesigned-composer] [data-slot='composer-surface'] {
  border-radius: var(--portal-radius-composer) !important;
  border-width: 0 !important;
  box-shadow: var(--portal-shadow-composer) !important;
}
${SCOPE} .portal-composer-edge {
  display: none !important;
}
/* Hiding the edge frees its 2px: pad the card evenly so the controls sit on
   its centre line (the app pads 7px over, 9px under, 2 of which were the edge). */
${SCOPE} [data-slot='composer-surface']:has(> .portal-composer-edge) {
  padding-top: 8px;
  padding-bottom: 8px;
}
${SCOPE} {
  --portal-type-composer-line: 1.3125rem;
}
${SCOPE} [data-portal-composer] :is(.portal-composer-send, .portal-composer-talk, .portal-composer-stop) {
  border-radius: var(--portal-radius-composer-control) !important;
}

/* Agent cards: no CRT texture and a neutral rule instead of the brand one. */
${SCOPE} {
  --portal-sidebar-agent-texture-opacity: 0;
  --portal-sidebar-agent-fill: linear-gradient(transparent, transparent);
  --portal-sidebar-agent-fill-open: linear-gradient(
    color-mix(in srgb, var(--ui-base) 6%, transparent),
    color-mix(in srgb, var(--ui-base) 6%, transparent)
  );
  --portal-sidebar-agent-fill-bot: var(--portal-sidebar-agent-fill-open);
  --portal-sidebar-agent-shadow: none;
}
${SCOPE} .discovery-welcome-title {
  font-size: clamp(28px, 3.2vw, 36px);
  line-height: 1.15;
}
${SCOPE} .portal-agent-outline rect {
  stroke: var(--portal-stroke-hairline);
}

/* Sidebar: Claude's 32px rows in regular weight, full ink, 8px fills; hover
   and selection are the same ink at 7.5% and 15% (5% and 10% in light). */
${SCOPE} {
  --portal-sidebar-chat-row: 2rem;
  --portal-sidebar-row-weight: 400;
  --portal-sidebar-chat-radius: 8px;
  --portal-sidebar-row-radius: 8px;
  --portal-sidebar-chat-ink: var(--ui-text-primary);
  --portal-sidebar-label-font: var(--portal-font-body);
  --portal-sidebar-label-size: 12px;
  --portal-sidebar-meta-font: var(--portal-font-body);
  --portal-sidebar-caption-tracking: 0;
}
${DARK} {
  --portal-surface-brand-selected: rgba(255, 255, 255, 0.15);
  --portal-sidebar-hover: rgba(255, 255, 255, 0.075);
  --portal-sidebar-press: rgba(255, 255, 255, 0.1);
  --portal-sidebar-row-selected: rgba(255, 255, 255, 0.15);
}
${LIGHT} {
  --portal-surface-brand-selected: rgba(0, 0, 0, 0.1);
  --portal-sidebar-hover: rgba(0, 0, 0, 0.05);
  --portal-sidebar-press: rgba(0, 0, 0, 0.07);
  --portal-sidebar-row-selected: rgba(0, 0, 0, 0.1);
}

/* Chat: replies in the serif at 15/21 like Claude's, your messages in a
   borderless 12px bubble padded 12 by 16, inline code as a faint 4px chip. */
${SCOPE} [data-slot='aui_assistant-message-content'] .aui-md {
  font-family: ${SERIF};
  /* Charter at 16px draws Claude's 15px cap height (10.8px) and x-height (7.6px). */
  font-size: calc(16px * var(--chat-text-scale-relative, 1));
  line-height: 1.3125;
}
${SCOPE} [data-slot='aui_assistant-message-content'] .aui-md :where(p, li) {
  font-size: inherit;
  line-height: inherit;
}
${SCOPE} [data-slot='aui_assistant-message-content'] .aui-md :where(h1, h2, h3, h4) {
  font-family: ${SANS};
  font-weight: 600;
}
${SCOPE} [data-slot='aui_assistant-message-content'] .aui-md :not(pre) > code {
  font-size: 0.9em;
  border-radius: 4px;
  padding: 0.1em 4px;
  border: 0;
}
${SCOPE} .composer-human-message {
  border-width: 0 !important;
  border-radius: 12px !important;
  padding: 12px 16px !important;
  background-color: var(--theme-bubble-seed) !important;
  /* Charter at 16px draws Claude's 15px cap height (10.8px) and x-height (7.6px). */
  font-size: calc(16px * var(--chat-text-scale-relative, 1));
  line-height: 1.3125;
}
${SCOPE} .composer-human-message :where(p, div, span) {
  font-size: inherit;
  line-height: inherit;
}
${SCOPE} .portal-sidebar :is(button, a) {
  font-weight: var(--portal-sidebar-row-weight);
}

/* Counts: a grey pill with secondary ink, like Claude's badges. */
${SCOPE} .portal-section-count {
  color: var(--ui-text-secondary);
  font-weight: 500;
}

/* Metadata (ages, status bar chips, captions) in the sans, not a mono:
   Claude keeps monospace for code only. */
${SCOPE} {
  --portal-font-signal: var(--dt-font-chosen, ${SANS});
}

/* Menus, selects and popovers: Claude's raised fill, 14px corners, 6px inset
   and 8px rows, a hairline rim and a soft two-step drop. */
${SCOPE} :is(
    [data-slot='dropdown-menu-content'],
    [data-slot='dropdown-menu-sub-content'],
    [data-slot='context-menu-content'],
    [data-slot='context-menu-sub-content'],
    [data-slot='select-content']
  ) {
  border-radius: 14px !important;
  padding: 6px !important;
}
${SCOPE} :is([data-slot='popover-content'], .hermes-floating-surface) {
  border-radius: 14px;
}
${SCOPE} :is(
    [data-slot='dropdown-menu-item'],
    [data-slot='dropdown-menu-checkbox-item'],
    [data-slot='dropdown-menu-radio-item'],
    [data-slot='dropdown-menu-sub-trigger'],
    [data-slot='context-menu-item'],
    [data-slot='context-menu-checkbox-item'],
    [data-slot='context-menu-sub-trigger'],
    [data-slot='select-item'],
    [data-slot='command-item']
  ) {
  border-radius: 8px;
  font-size: 14px;
}
${DARK} :is(
    [data-slot='dropdown-menu-content'],
    [data-slot='dropdown-menu-sub-content'],
    [data-slot='context-menu-content'],
    [data-slot='context-menu-sub-content'],
    [data-slot='select-content'],
    [data-slot='popover-content']:not([data-variant='accent'])
  ) {
  border-color: rgba(255, 255, 255, 0.06) !important;
}

/* Segmented controls: Claude's grey track with the chosen option raised on
   the floating fill, no brand rule. */
${SCOPE} [data-page-surface] [data-slot='segmented-control'] {
  border-radius: 10px;
  background-color: color-mix(in srgb, var(--ui-base) 5%, transparent);
  box-shadow: none;
}
${SCOPE} [data-page-surface] [data-slot='segmented-control'] > button {
  border-radius: 8px;
}
${SCOPE} [data-page-surface] [data-slot='segmented-control'] > button[aria-pressed='true'] {
  background-color: var(--theme-elevated-seed) !important;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.12), inset 0 0 0 0.5px color-mix(in srgb, var(--ui-base) 12%, transparent) !important;
}

/* Fields and control rims: Claude's hairlines, lighter than Portal's. */
${SCOPE} {
  --portal-stroke-control: color-mix(in srgb, var(--ui-base) 12%, transparent);
  --portal-stroke-field: color-mix(in srgb, var(--ui-base) 15%, transparent);
}

/* Switches: Claude's own, a blue track when on (its accent fill #257de0,
   the one place Claude uses blue besides unread dots), a grey track when off,
   and always a white thumb with a small drop. */
${SCOPE} [data-slot='switch'][data-state='checked']:not(:disabled) {
  background: #257de0;
}
${SCOPE} [data-slot='switch'][data-state='unchecked'] {
  background: color-mix(in srgb, var(--ui-base) 18%, transparent);
}
${SCOPE} [data-slot='switch-thumb'] {
  background: #ffffff !important;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);
}

/* Selected rows are a plain fill, no outline. */
${SCOPE} [data-slot='sidebar'] :is([aria-current='page'], [data-active], [aria-selected='true']) {
  box-shadow: none;
}

${DARK} {
  --portal-skin-window: ${dark.canvas};
  --portal-composer-fill: ${dark.float};
  --portal-shadow-composer: 0 4px 20px rgba(0, 0, 0, 0.18), inset 0 0 0 1px rgba(255, 255, 255, 0.08);
  --portal-shadow-floating: 0 8px 24px rgba(0, 0, 0, 0.32), 0 2px 6px rgba(0, 0, 0, 0.2);
  --portal-surface-floating: ${dark.float};
  --portal-surface-elevated: ${dark.float};
  --portal-surface-floating-hover: rgba(255, 255, 255, 0.075);
  --portal-shadow-workspace: none;
  --portal-shadow-workspace-highlight: none;
  --ui-selection-background: rgba(255, 255, 255, 0.16);
  --ui-inline-code-background: rgba(255, 255, 255, 0.075);
  --ui-inline-code-foreground: var(--ui-base);
  --ui-success: #7cc08a !important;
}

${LIGHT} {
  --portal-skin-window: ${light.canvas};
  --portal-composer-fill: ${light.float};
  --portal-shadow-composer: 0 4px 20px rgba(0, 0, 0, 0.035), 0 0 0 1px rgba(0, 0, 0, 0.1);
  --portal-shadow-floating: 0 1px 2px rgba(0, 0, 0, 0.04), 0 8px 24px rgba(0, 0, 0, 0.08), 0 0 0 1px rgba(0, 0, 0, 0.06);
  --portal-surface-floating: ${light.float};
  --portal-surface-elevated: ${light.float};
  --portal-surface-floating-hover: rgba(0, 0, 0, 0.05);
  --portal-shadow-workspace: none;
  --portal-shadow-workspace-highlight: none;
  --ui-selection-background: rgba(0, 0, 0, 0.1);
  --ui-inline-code-background: rgba(0, 0, 0, 0.05);
  --ui-inline-code-foreground: var(--ui-base);
  --ui-success: #2f7a3d !important;
}

/* No Hermes header: the logo and "Hermes Agent" row at the top of the rail go. Search stays on Command-K. */
${SCOPE} [data-slot='global-nav-header'] {
  display: none !important;
}

/* Icons: Claude draws thin outline icons (20-unit grid, 1.25px round strokes).
   Portal swaps every icon for a Pixelarticons glyph; each glyph is hidden here and a
   matching Lucide outline (ISC licence, see ICON_MASKS) is painted in its place. */
${ICON_MASKS}
${SCOPE} svg[data-icon-set='pixel'][data-pixel-icon] {
  background-color: currentColor;
  -webkit-mask: var(--cl-icon) center / contain no-repeat;
  mask: var(--cl-icon) center / contain no-repeat;
}
${SCOPE} svg[data-icon-set='pixel'][data-pixel-icon] > * {
  visibility: hidden;
}
/* Icons Portal keeps from Tabler or Lucide get Claude's lighter stroke too. */
${SCOPE} svg:is(.tabler-icon, .lucide) {
  stroke-width: 1.5;
}

/* Motion: Claude's timings. Hover fills snap on with no fade (Claude's rows and buttons
   carry no background transition, only a 60ms box-shadow one); quick reveals 120ms,
   panels 200ms, sheets 300ms, all on Claude's soft ease-out. */
${SCOPE} {
  --portal-motion-fast: 120ms;
  --portal-motion-tab: 150ms;
  --portal-motion-base: 200ms;
  --portal-motion-slow: 300ms;
  --portal-ease: cubic-bezier(0.165, 0.84, 0.44, 1);
  --portal-ease-reveal: cubic-bezier(0.32, 0.72, 0, 1);
}
${SCOPE} :is(button, a, [role='menuitem'], [role='option'], [role='tab'], .portal-nav-row, .portal-session-row):not([role='switch']) {
  transition-property: box-shadow !important;
  transition-duration: 60ms !important;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) !important;
}

/* Menus, popovers, selects, tooltips and dialogs (the search palette included) appear
   and leave at once, as Claude's do (timed on claude.ai: full opacity and no transform
   from the first painted frame). */
${SCOPE} :is([data-slot='dialog-content'], [data-slot='dialog-overlay'], [data-slot='alert-dialog-content'], [data-slot='alert-dialog-overlay'], [role='dialog']:has([data-slot='command']), [data-slot='dropdown-menu-content'], [data-slot='dropdown-menu-sub-content'], [data-slot='context-menu-content'], [data-slot='context-menu-sub-content'], [data-slot='popover-content'], [data-slot='select-content'], [data-slot='tooltip-content'], .tooltip-bubble) {
  animation: none !important;
  transition: none !important;
}

/* New messages rise in, as Claude's do (10px, 350ms). */
@keyframes clermes-message-up {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: none; }
}
${SCOPE} :is(.composer-human-message, [data-slot='aui_assistant-message-root']) {
  animation: clermes-message-up 350ms cubic-bezier(0.165, 0.84, 0.44, 1) both;
}

/* Tooltips: Claude's near-black chip in both modes, white 13px text. */
${SCOPE} [data-slot='tooltip-content'] {
  background: #0b0b0b !important;
  color: #ffffff !important;
  border: 0 !important;
  border-radius: 6px !important;
  padding: 3px 8px !important;
  font-size: 13px !important;
  line-height: 18px !important;
  box-shadow: 0 1px 2px rgba(11, 11, 11, 0.06), 0 2px 8px rgba(11, 11, 11, 0.08) !important;
}
${SCOPE} [data-slot='tooltip-arrow'] {
  display: none !important;
}
${SCOPE} .tooltip-bubble {
  background: #0b0b0b !important;
  color: #ffffff !important;
  border-radius: 6px !important;
}

/* Toasts sit on the menu surface, Claude's 14px corners. */
${SCOPE} .hermes-toast-surface {
  border-radius: 14px;
}

/* Scrollbars: thin and faint, as in Claude. */
${SCOPE} * {
  scrollbar-width: thin;
  scrollbar-color: color-mix(in srgb, var(--ui-base) 30%, transparent) transparent;
}

/* Little blue dots: Claude marks unread and updated things with a 6px #257de0 dot. */
${SCOPE} {
  --portal-sidebar-dot: 6px;
}
${SCOPE} .portal-indicator-dot--unread,
${SCOPE} .portal-nav-row-dot {
  width: 6px;
  height: 6px;
  background: #257de0 !important;
}

/* Working indicator: a clay dot that breathes, with a shimmer sweeping across the
   status text ("Thinking", "Running tools"). Deliberately not an asterisk or spark,
   so nothing here resembles Anthropic's logo. */
@keyframes clermes-breathe {
  0%, 100% { transform: scale(0.55); opacity: 0.55; }
  50% { transform: scale(1); opacity: 1; }
}
${SCOPE} svg.portal-indicator-glyph:has(.portal-indicator-spin, .portal-indicator-orbit) {
  color: ${clay.base};
  background-color: currentColor;
  -webkit-mask: url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20viewBox%3D%270%200%2024%2024%27%3E%3Ccircle%20cx%3D%2712%27%20cy%3D%2712%27%20r%3D%277%27%20fill%3D%27black%27%2F%3E%3C%2Fsvg%3E") center / contain no-repeat;
  mask: url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20viewBox%3D%270%200%2024%2024%27%3E%3Ccircle%20cx%3D%2712%27%20cy%3D%2712%27%20r%3D%277%27%20fill%3D%27black%27%2F%3E%3C%2Fsvg%3E") center / contain no-repeat;
  animation: clermes-breathe 1.6s cubic-bezier(0.45, 0, 0.55, 1) infinite;
}
${SCOPE} svg.portal-indicator-glyph:has(.portal-indicator-spin, .portal-indicator-orbit) > * {
  visibility: hidden;
}
@keyframes clermes-shimmer {
  0%, 15% { background-position: 100% 0; animation-timing-function: cubic-bezier(0.714, 0.121, 0.211, 0.888); }
  85%, 100% { background-position: 0% 0; }
}
${SCOPE} .aui-wait-label {
  --cl-shimmer-ink: var(--ui-text-secondary, color-mix(in srgb, var(--ui-base) 57%, transparent));
  --cl-shimmer-peak: var(--ui-base);
  background-image: linear-gradient(120deg, var(--cl-shimmer-ink) 37.5%, var(--cl-shimmer-peak) 50%, var(--cl-shimmer-ink) 62.5%);
  background-size: 400% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: aui-wait-label-enter var(--portal-motion-base) var(--portal-ease) both, clermes-shimmer 3s linear infinite;
}
@media (prefers-reduced-motion: reduce) {
  ${SCOPE} .aui-wait-label,
  ${SCOPE} svg.portal-indicator-glyph,
  ${SCOPE} :is(.composer-human-message, [data-slot='aui_assistant-message-root']) {
    animation: none !important;
  }
}

/* Layout chrome: Claude has no floating workspace card. The rail and the Chats column
   read as one sidebar on the sidebar grey, and the stage meets it flush, with no inset,
   frame stroke, rounded corner or drop shadow. */
${SCOPE} {
  --portal-workspace-inset-top: 0px;
  --portal-workspace-inset-end: 0px;
  --portal-shadow-workspace: none;
  --portal-shadow-workspace-highlight: none;
}
${SCOPE} [data-slot='layout-tree'] {
  border: 0 !important;
  border-radius: 0 !important;
}
${SCOPE} [data-slot='layout-cover']::before,
${SCOPE} [data-slot='layout-cover']::after {
  box-shadow: none !important;
}
${SCOPE} [data-overlay-surface][data-page-surface] [data-glass-raised] {
  border-width: 0 0 0 1px !important;
  border-radius: 0 !important;
  box-shadow: none !important;
}
${SCOPE} [data-overlay-surface][data-page-surface] [data-glass-raised]::after {
  box-shadow: none !important;
}

/* Dialogs and sheets: Claude's floating panel. 20px corners, a 4% hairline, one deep
   soft shadow, and a 50% black scrim behind. */
${SCOPE} [data-slot='dialog-content'] {
  border-radius: 20px !important;
  border: 0.8px solid color-mix(in srgb, var(--ui-base) 4%, transparent) !important;
  background-color: var(--theme-elevated-seed) !important;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25) !important;
}
${SCOPE} [data-slot='dialog-overlay'],
${SCOPE} [data-slot='sheet-overlay'],
${SCOPE} [data-slot='alert-dialog-overlay'] {
  background: rgba(0, 0, 0, 0.5) !important;
  backdrop-filter: none !important;
}

/* Containers: Claude's cards are near-flat, a whisper of fill held by a 0.5px hairline,
   with no drop shadow. Callout banners are neutral, not brand-tinted. */
${SCOPE} {
  --ui-bg-card: color-mix(in srgb, var(--ui-base) 2.5%, transparent);
  --portal-surface-card: color-mix(in srgb, var(--ui-base) 2.5%, transparent);
  --portal-surface-brand-card: color-mix(in srgb, var(--ui-base) 4%, transparent);
  --cl-card-rule: inset 0 0 0 0.5px color-mix(in srgb, var(--ui-base) 14%, transparent);
}
${SCOPE} :is(.portal-card, .global-settings-disclosure, .settings-agent-link, [data-catalog-card],
  .library-card, .conn-card, .agent-sheet-card, .msg-sheet-card, .portal-overview-card, .aui-error-card,
  .discovery-developer-preview, .settings-home-banner, [data-slot='bot-screen-state-card'],
  [data-slot='aui_thread-content'] [data-slot='card-stack-surface']) {
  box-shadow: var(--cl-card-rule) !important;
}

/* New chat: Claude's plain row (icon and label, no filled button), with the same
   hover as every other sidebar row. Shortcut chips fade back until hover. */
${SCOPE} .portal-new-session {
  --portal-sidebar-action: transparent;
  border-radius: 8px;
  min-height: 2rem;
}
${SCOPE} .portal-sidebar .portal-new-session > button {
  font-weight: 400;
}
${SCOPE} .portal-new-session [data-slot='kbd-group'] {
  opacity: 0;
  transition: opacity 150ms cubic-bezier(0.4, 0, 0.2, 1);
}
${SCOPE} .portal-new-session:hover [data-slot='kbd-group'] {
  opacity: 0.55;
}

/* Composer: the voice button sits plain until hovered, as in Claude. */
${SCOPE} [data-portal-composer] .portal-composer-talk:hover:not(:disabled) {
  background: color-mix(in srgb, var(--ui-base) 7.5%, transparent);
}

/* Status bar: Claude keeps its footer quiet, small secondary text with no chips. */
${SCOPE} {
  --portal-status-chip-fill: transparent;
}
${SCOPE} [data-slot='portal-status-bar-chip'] > * {
  color: color-mix(in srgb, var(--ui-base) 57%, transparent);
  font-size: 12px;
}
${SCOPE} [data-slot='portal-status-bar-chip']:hover > * {
  background: color-mix(in srgb, var(--ui-base) 5%, transparent);
}

/* Command palette (Command-K): Claude's search panel. 20px corners on the floating
   fill, a deep soft shadow and the 50% scrim, drawn as a spread shadow because the
   palette has no overlay element of its own. */
${SCOPE} [role='dialog']:has([data-slot='command']) {
  border-radius: 20px !important;
  border: 0.8px solid color-mix(in srgb, var(--ui-base) 4%, transparent) !important;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 0 100vmax rgba(0, 0, 0, 0.5) !important;
  overflow: hidden;
}
${SCOPE} [data-slot='command-item'] {
  border-radius: 8px;
}

/* Section labels in menus and the palette: Claude writes them in sentence case,
   small and quiet, never in spaced capitals. */
${SCOPE} :is([data-slot='dropdown-menu-label'], [data-slot='select-label'], [data-slot='command-group'] [cmdk-group-heading]) {
  text-transform: none !important;
  letter-spacing: 0 !important;
  font-size: 12px !important;
  font-weight: 500 !important;
  color: color-mix(in srgb, var(--ui-base) 57%, transparent) !important;
}

/* Claude never sets labels in spaced capitals: table heads, tags, eyebrows and group
   titles go to sentence case at a quiet 12px. Key caps stay as they are. */
${SCOPE} :is(.credential-keys-group > h4, .conn-badge-off, .portal-chat-status-pill, .new-session-picker-label,
  .portal-machine-status, .portal-machine-tag, .agent-management-machine, .agent-management-role,
  .agent-management-default, .agent-settings-nav-group h2, .discovery-welcome-eyebrow, .discovery-artwork-tag,
  .library-table th, .library-tag, .library-preview-meta dt, .status-label, .page-sidebar-summary,
  .page-sidebar-caption, .routines-agent-tag, .routines-runs-table th) {
  text-transform: none !important;
  letter-spacing: 0 !important;
}
${SCOPE} :is(.library-table th, .routines-runs-table th, .agent-settings-nav-group h2, .page-sidebar-caption) {
  font-size: 12px !important;
  font-weight: 500 !important;
  color: color-mix(in srgb, var(--ui-base) 57%, transparent) !important;
}

/* Buttons and links: Claude keeps clay for its mark and the send button. Primary
   buttons are ink (near-black on light, near-white on dark) and text links are ink
   with an underline, so brand tokens resolve to ink here. Send is set apart below. */
${DARK} {
  --portal-surface-brand: #ededed;
  --portal-text-on-brand: #191919;
  --portal-surface-brand-hover: #ffffff;
  --portal-text-brand: #ededed;
}
${LIGHT} {
  --portal-surface-brand: #1a1a1a;
  --portal-text-on-brand: #ffffff;
  --portal-surface-brand-hover: #333333;
  --portal-text-brand: #1a1a1a;
}

/* Chat titles in the sidebar are never italic in Claude, even untitled ones. */
${SCOPE} .portal-sidebar :is(em, i, [class*='italic'], .portal-session-row) {
  font-style: normal !important;
}

/* Hermes' rail robot is a mask of its own: swap in the outline twin. */
${SCOPE} .portal-rail-robot {
  mask: var(--cl-icon) center / contain no-repeat !important;
  -webkit-mask: var(--cl-icon) center / contain no-repeat !important;
  width: 20px !important;
  height: 20px !important;
}

/* The composer body clips to the card's 14px corner, which cut the send button's
   corner; Claude's card keeps 8px of air around it instead. */
${SCOPE} [data-portal-composer] :has(> .portal-composer-body) {
  border-radius: 0 !important;
  overflow: visible !important;
}

/* Rail rows, measured against Claude's sidebar: 32px rows with 8px corners, a 20px icon
   box at 8px (the outline fills about 16px of it), the 14px label at 36px, icon and label
   both in full ink at regular weight, selected or not. */
${SCOPE} {
  --portal-nav-ink: var(--ui-base);
  --portal-nav-ink-active: var(--ui-base);
}
${SCOPE} [data-slot='global-nav'] .portal-nav-row {
  gap: 8px !important;
  padding-inline: 8px !important;
  border-radius: 8px !important;
  font-weight: 400 !important;
}
${SCOPE} [data-slot='global-nav'] .portal-nav-row-icon {
  width: 20px !important;
  height: 20px !important;
  font-size: 20px !important;
  flex: 0 0 20px;
  display: grid;
  place-items: center;
}
${SCOPE} [data-slot='global-nav'] .portal-nav-row-icon > :is(svg, .portal-rail-robot) {
  width: 18px !important;
  height: 18px !important;
  color: inherit !important;
  opacity: 1 !important;
}
${SCOPE} .portal-new-session-icon {
  width: 18px !important;
  height: 18px !important;
}

/* No "Chats" heading: the selected Chats row already says where you are. Its
   filter and search buttons stay, on a slimmer row. */
${SCOPE} .portal-sidebar-brand {
  visibility: hidden;
}

/* Composer controls, measured against Claude's: 28px buttons with 8px corners, 20px
   icon boxes for every glyph (plus, mic, voice, send), 8px around them, 28px pills. */
${SCOPE} [data-portal-composer] {
  --composer-control-size: 28px;
}
${SCOPE} [data-portal-composer] :is(.portal-composer-attach, .portal-composer-mic, .portal-composer-talk, .portal-composer-send, .portal-composer-stop) svg {
  width: 20px !important;
  height: 20px !important;
}
${SCOPE} [data-portal-composer] .portal-composer-attach .codicon-add {
  scale: 1 !important;
}
${SCOPE} [data-portal-composer] [data-slot='composer-surface'] {
  --composer-input-min-height: 28px;
}
${SCOPE} [data-portal-composer] :is(.portal-composer-field, .portal-composer-strip) {
  min-height: 28px !important;
}
${SCOPE} [data-portal-composer] .portal-composer-pill-caret {
  width: 10px !important;
  height: 10px !important;
}
${SCOPE} [data-portal-composer] .portal-composer-voice-toggle svg {
  width: 12px !important;
  height: 12px !important;
}
${SCOPE} [data-portal-composer] :is(.portal-composer-attach, .portal-composer-mic, .portal-composer-talk, .portal-composer-send, .portal-composer-stop) {
  width: 28px !important;
  height: 28px !important;
  min-width: 28px !important;
}
${SCOPE} [data-portal-composer] .portal-composer-voice-toggle {
  height: 28px !important;
}
${SCOPE} [data-portal-composer] [data-slot='composer-surface'] button:not(.portal-composer-attach, .portal-composer-mic, .portal-composer-talk, .portal-composer-send, .portal-composer-stop, .portal-composer-voice-toggle) {
  height: 28px !important;
  border-radius: 8px !important;
}

/* Hover fills, read from Claude's own tokens: rows 7.5% white in dark and 5% black in
   light; icon buttons 7.5% white and 10% black. */
${DARK} {
  --portal-nav-fill-hover: rgba(255, 255, 255, 0.075);
  --cl-ghost-hover: rgba(255, 255, 255, 0.075);
}
${LIGHT} {
  --portal-nav-fill-hover: rgba(0, 0, 0, 0.05);
  --cl-ghost-hover: rgba(0, 0, 0, 0.1);
}
${SCOPE} [data-portal-composer] :is(.portal-composer-attach, .portal-composer-mic, .portal-composer-talk):hover:not(:disabled) {
  background-color: var(--cl-ghost-hover) !important;
}

/* ---- Strict review, round 1 ---- */

/* Rail: rows 8px in from the edge, as Claude's. */
${SCOPE} [data-slot='global-nav'].portal-rail {
  padding-inline: 8px !important;
}

/* One selected fill everywhere, read from Claude's open-chat row: 15% white, 10% black. */
${DARK} {
  --portal-nav-fill-selected: rgba(255, 255, 255, 0.15);
  --portal-sidebar-row-selected: rgba(255, 255, 255, 0.15);
  --portal-sidebar-hover: rgba(255, 255, 255, 0.075);
}
${LIGHT} {
  --portal-nav-fill-selected: rgba(0, 0, 0, 0.1);
  --portal-sidebar-row-selected: rgba(0, 0, 0, 0.1);
  --portal-sidebar-hover: rgba(0, 0, 0, 0.05);
}
${SCOPE} {
  --portal-sidebar-chat-row: 32px;
  --portal-sidebar-chat-fill-gap: 0px;
  --portal-sidebar-row-weight: 400;
  --portal-sidebar-row-selected-shadow: none;
}
${SCOPE} :is(.portal-session-row, .portal-session-row::before, .portal-session-row::after) {
  transition: none !important;
}
${SCOPE} .portal-session-row::before,
${SCOPE} .portal-session-row::after {
  inset: 0 !important;
  box-shadow: none !important;
}
${SCOPE} .portal-session-row {
  min-height: 32px;
}

/* Claude never bolds a sidebar row, selected or not. */
${SCOPE} .portal-sidebar :is(.portal-session-title, .portal-agent-name, .portal-project-name, .portal-machine-name, .portal-new-session-label) {
  font-weight: 400 !important;
}
${SCOPE} .portal-sidebar .portal-project-row {
  color: var(--ui-base) !important;
}

/* Flat chats panel: no nested boxes, badges or keycaps. */
${SCOPE} .portal-sidebar [data-slot='gateway-group'],
${SCOPE} .portal-sidebar [data-slot='agent-heading'] {
  background: transparent !important;
  border-color: transparent !important;
  box-shadow: none !important;
}
${SCOPE} .portal-sidebar [data-slot='agent-heading'] * {
  border-color: transparent !important;
}
${SCOPE} .portal-sidebar .portal-section-count {
  background: transparent !important;
  padding-inline: 0 !important;
  color: var(--portal-sidebar-meta) !important;
  font-weight: 400 !important;
}
${SCOPE} .portal-new-session [data-slot='kbd-group'],
${SCOPE} .portal-new-session [data-slot='kbd'] {
  display: none !important;
}
${SCOPE} .portal-sidebar .portal-status-value {
  color: var(--portal-sidebar-meta) !important;
}
${SCOPE} [data-slot='portal-sidebar-head-actions'] button,
${SCOPE} :is([data-slot='portal-chats-toggle'], [data-slot='portal-side-panel-toggle']),
${SCOPE} [data-slot='pane-tab'] ~ * button,
${SCOPE} header button[data-variant='ghost'] {
  background-color: transparent !important;
  color: var(--ui-base);
}
${SCOPE} [data-slot='portal-sidebar-head-actions'] button:hover,
${SCOPE} :is([data-slot='portal-chats-toggle'], [data-slot='portal-side-panel-toggle']):hover {
  background-color: var(--cl-ghost-hover) !important;
}
${SCOPE} .portal-sidebar button svg {
  color: var(--ui-base);
}

/* With the title gone, the head row only carries filter and search: centre them on
   the rail's first row (y 36) and drop the dead space under them. */
${SCOPE} .portal-sidebar-head {
  padding-top: 20px !important;
  padding-bottom: 0 !important;
  min-height: 0 !important;
  height: auto !important;
}

/* The open tab is a light ghost fill, not a chip; the empty icon slot is gone. */
${DARK} [data-slot='pane-tab'] {
  --cl-tab-fill: rgba(255, 255, 255, 0.06);
}
${LIGHT} [data-slot='pane-tab'] {
  --cl-tab-fill: rgba(0, 0, 0, 0.045);
}
${SCOPE} [data-slot='pane-tab'][data-active='true'],
${SCOPE} [data-slot='pane-tab'][aria-selected='true'] {
  background-color: var(--cl-tab-fill) !important;
}

/* Composer card: the fill layer now runs the full card and carries Claude's hairline;
   the soft drop is Claude's (0 4px 20px at 7.5%), in both modes. */
${SCOPE} [data-slot='composer-surface'] > .-z-10 {
  inset: 0 !important;
  height: auto !important;
  box-shadow: inset 0 0 0 1px var(--cl-composer-rule);
}
${DARK} { --cl-composer-rule: rgba(255, 255, 255, 0.08); }
${LIGHT} { --cl-composer-rule: rgba(0, 0, 0, 0.12); }
${SCOPE} [data-portal-composer] [data-slot='composer-surface'] {
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.075) !important;
  padding-top: 8px !important;
  padding-bottom: 8px !important;
}

/* Composer text: Claude's regular weight; placeholder at Claude's ~46% ink. */
${SCOPE} [data-slot='composer-rich-input'] {
  font-weight: 400 !important;
}
${DARK} [data-slot='composer-rich-input'] [data-placeholder]::before,
${DARK} [data-slot='composer-rich-input']:empty::before {
  color: rgba(255, 255, 255, 0.46) !important;
}
${LIGHT} [data-slot='composer-rich-input'] [data-placeholder]::before,
${LIGHT} [data-slot='composer-rich-input']:empty::before {
  color: rgba(0, 0, 0, 0.5) !important;
}

/* Model and effort pills: regular weight; model in full ink, effort in Claude's
   secondary ink; their chevrons at ~55%. */
${SCOPE} [data-portal-composer] [data-slot='portal-composer-model-slot'] button,
${SCOPE} [data-portal-composer] [data-slot='portal-composer-model-slot'] button * {
  font-weight: 400 !important;
}
${SCOPE} [data-portal-composer] .portal-composer-model-name {
  color: var(--ui-base) !important;
}
${SCOPE} [data-portal-composer] [data-testid='reasoning-pill'] {
  color: color-mix(in srgb, var(--ui-base) 57%, transparent) !important;
}
${SCOPE} [data-portal-composer] .portal-composer-pill-caret {
  opacity: 0.55 !important;
}

/* Composer icons in full ink, as Claude's "+", mic and voice. */
${SCOPE} [data-portal-composer] :is(.portal-composer-attach, .portal-composer-mic, .portal-composer-talk) {
  color: var(--ui-base) !important;
}
/* The voice-options caret split the mic into a two-tone pill; Claude has no caret
   there. Voice options stay in Settings. */
${SCOPE} [data-portal-composer] .portal-composer-voice-toggle {
  display: none !important;
}

/* Send arrow: Claude's narrower head (11 x 13 at 20px). */
${SCOPE} [data-portal-composer] .portal-composer-send svg[data-pixel-icon] {
  --cl-icon: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M12 19.29V4.71M6.04 10.67 12 4.71l5.96 5.96'/%3E%3C/svg%3E");
}

/* Menus: Claude's 28px rows at regular weight, blue thin checks, quiet 12px section
   labels, separators aligned with the text, the 4% rim, and air between menu and
   trigger. The effort menu's "Effort · model" header repeated the label under it. */
${SCOPE} :is([data-slot='dropdown-menu-item'], [data-slot='dropdown-menu-radio-item'], [data-slot='dropdown-menu-checkbox-item'], [data-slot='dropdown-menu-sub-trigger'], [data-slot='select-item']) {
  min-height: 28px !important;
  padding-top: 4px !important;
  padding-bottom: 5px !important;
  font-weight: 400 !important;
}
${SCOPE} [data-slot='dropdown-menu-radio-item'] [data-slot='dropdown-menu-radio-item-indicator'] svg,
${SCOPE} :is([data-slot='dropdown-menu-radio-item'], [data-slot='dropdown-menu-checkbox-item'], [data-slot='select-item']) [data-state='checked'] svg,
${SCOPE} :is([data-slot='dropdown-menu-radio-item'], [data-slot='dropdown-menu-checkbox-item'], [data-slot='select-item']) span svg[data-pixel-icon='check'] {
  color: #257de0 !important;
  width: 16px !important;
  height: 16px !important;
}
${SCOPE} [data-slot='reasoning-menu-context'],
${SCOPE} [data-slot='reasoning-menu-context'] + [data-slot='dropdown-menu-separator'] {
  display: none !important;
}
${SCOPE} :is([data-slot='dropdown-menu-label'], [data-slot='select-label'], [cmdk-group-heading]) {
  font-size: 12px !important;
}
${SCOPE} [data-slot='dropdown-menu-separator'] {
  margin-inline: 10px !important;
}
${DARK} [data-slot='dropdown-menu-content'] {
  border-color: rgba(255, 255, 255, 0.04) !important;
}
${SCOPE} [data-side='top'] > [data-slot='dropdown-menu-content'],
${SCOPE} [data-slot='dropdown-menu-content'][data-side='top'] {
  translate: 0 -6px;
}
${SCOPE} [data-side='bottom'] > [data-slot='dropdown-menu-content'],
${SCOPE} [data-slot='dropdown-menu-content'][data-side='bottom'] {
  translate: 0 4px;
}

/* Menu surface and hover, read from Claude's menu: solid fill, a 1px rim (white 4% inset
   in dark, black 8% outside in light), a two-step drop, and a firm item hover
   (white 15% on the dark menu, black 8% on the light one). */
${DARK} :is([data-slot='dropdown-menu-content'], [data-slot='dropdown-menu-sub-content'], [data-slot='context-menu-content'], [data-slot='context-menu-sub-content'], [data-slot='select-content']) {
  background: #303030 !important;
  border-color: transparent !important;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.04), 0 8px 24px rgba(0, 0, 0, 0.32), 0 2px 6px rgba(0, 0, 0, 0.2) !important;
  --cl-menu-hover: rgba(255, 255, 255, 0.15);
}
${LIGHT} :is([data-slot='dropdown-menu-content'], [data-slot='dropdown-menu-sub-content'], [data-slot='context-menu-content'], [data-slot='context-menu-sub-content'], [data-slot='select-content']) {
  background: #ffffff !important;
  border-color: transparent !important;
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.08), 0 8px 24px rgba(0, 0, 0, 0.12), 0 2px 6px rgba(0, 0, 0, 0.08) !important;
  --cl-menu-hover: rgba(0, 0, 0, 0.1);
}
${SCOPE} :is([data-slot='dropdown-menu-item'], [data-slot='dropdown-menu-radio-item'], [data-slot='dropdown-menu-checkbox-item'], [data-slot='dropdown-menu-sub-trigger'], [data-slot='context-menu-item'], [data-slot='context-menu-checkbox-item'], [data-slot='context-menu-sub-trigger'], [data-slot='select-item']):is([data-highlighted], :focus-visible, [data-state='open']) {
  background-color: var(--cl-menu-hover) !important;
}
${SCOPE} :is([data-slot='context-menu-item'], [data-slot='context-menu-checkbox-item'], [data-slot='context-menu-sub-trigger']) {
  min-height: 28px !important;
  padding-top: 4px !important;
  padding-bottom: 5px !important;
  font-weight: 400 !important;
}

/* The agent card: no ground, texture or rim; it is a plain row like Claude's. */
${SCOPE} .portal-sidebar [data-slot='agent-heading'] {
  --portal-agent-card-fill: transparent !important;
  --portal-agent-card-rule: transparent !important;
  --portal-agent-card-ground: transparent !important;
  --portal-agent-card-hover: transparent !important;
}
${SCOPE} .portal-sidebar [data-slot='agent-heading'] {
  background: transparent !important;
  outline: 0 !important;
  box-shadow: none !important;
}
${SCOPE} .portal-sidebar [data-slot='agent-heading'] > svg:has(> rect),
${SCOPE} .portal-sidebar [data-slot='agent-heading']::before,
${SCOPE} .portal-sidebar [data-slot='agent-heading']::after {
  display: none !important;
}
${SCOPE} .portal-sidebar [data-slot='agent-heading']:hover {
  background-color: var(--portal-sidebar-hover) !important;
}

/* Claude's interface uses no italics (chat markdown keeps its <em>). */
${SCOPE} span.italic {
  font-style: normal !important;
}

/* Tabs: regular weight, no tracking, label without the empty icon slot's indent. */
${SCOPE} [data-slot='pane-tab'] [data-slot='pane-tab-label'] {
  padding-left: 0 !important;
}
${SCOPE} [data-slot='pane-tab'] [data-slot='pane-tab-label'] > span {
  font-weight: 400 !important;
  letter-spacing: 0 !important;
}

/* Inline code in replies, Claude's chip: 7.5% white / 5% black, 4px corners, 1px 4px. */
${DARK} { --cl-code-chip: rgba(255, 255, 255, 0.075); }
${LIGHT} { --cl-code-chip: rgba(0, 0, 0, 0.05); }
${SCOPE} :is(p, li, td) > code:not(pre code) {
  background: var(--cl-code-chip) !important;
  border: 0 !important;
  border-radius: 4px !important;
  padding: 1px 4px !important;
  font-size: 13.5px !important;
}

/* Command palette, measured against Claude's search: 36px rows at regular weight,
   selected row 15% white / 10% black, a 16px search field, and keycaps as thin
   rectangles (4px corners, 0.8px rule, no fill, 12px). */
${SCOPE} [data-slot='command-item'] {
  min-height: 36px !important;
  font-weight: 400 !important;
}
${SCOPE} [data-slot='command-item'] * {
  font-weight: 400 !important;
}
${DARK} [data-slot='command-item'][data-selected='true'] {
  background-color: rgba(255, 255, 255, 0.15) !important;
}
${LIGHT} [data-slot='command-item'][data-selected='true'] {
  background-color: rgba(0, 0, 0, 0.1) !important;
}
${SCOPE} [data-slot='command-input'] {
  font-size: 16px !important;
}
${SCOPE} kbd[data-slot='kbd'] {
  border-radius: 4px !important;
  border: 0.8px solid color-mix(in srgb, var(--ui-base) 22%, transparent) !important;
  background: transparent !important;
  font-size: 12px !important;
  min-width: 18px;
  padding-inline: 4px !important;
  color: color-mix(in srgb, var(--ui-base) 57%, transparent) !important;
}

/* ---- Strict review, round 2 ---- */

/* Step lines ("Loaded skill: ...") as Claude's: 14px sans in secondary ink, a trailing
   chevron, even space above and below. */
${SCOPE} [data-slot='tool-title'],
${SCOPE} [data-slot='tool-title'] * {
  font-size: 14px !important;
}
${DARK} [data-slot='tool-title'] { color: rgba(255, 255, 255, 0.57) !important; }
${LIGHT} [data-slot='tool-title'] { color: rgba(0, 0, 0, 0.6) !important; }
${SCOPE} [data-slot='tool-title'] * { color: inherit !important; }
${SCOPE} [data-slot='tool-title'] {
  display: inline-flex !important;
  align-items: center;
  max-width: 100%;
}
${SCOPE} [data-slot='tool-title']::after {
  content: '\\203A';
  margin-left: 6.5px;
  font-size: 15px;
  line-height: 1;
}
${SCOPE} :is(div, span):has(> [data-slot='tool-title']) {
  margin-block: 8px;
}

/* Form answers: Claude's card, 12px corners on a 5% fill; the answer in full ink. */
${DARK} { --ui-widget-surface-background: rgba(255, 255, 255, 0.05); }
${LIGHT} { --ui-widget-surface-background: rgba(0, 0, 0, 0.05); }
${SCOPE} [data-slot='aui_assistant-message-content'] .rounded-3xl {
  border-radius: 12px !important;
}
${SCOPE} [data-slot='aui_assistant-message-content'] .rounded-3xl span.italic {
  color: var(--ui-base) !important;
}

/* "This device": a plain 32px row on the list's inset, no band. */
${SCOPE} .portal-sidebar [data-slot='gateway-heading'] {
  background: none !important;
  border-radius: 8px !important;
  min-height: 32px !important;
  height: 32px !important;
  margin-inline: 11px !important;
  padding-inline: 0 !important;
}
${SCOPE} .portal-sidebar [data-slot='gateway-heading']:hover {
  background: var(--portal-sidebar-hover) !important;
}

/* Header: Claude's 45px bar with no rule at rest. */
${SCOPE} [data-slot='context-menu-trigger'].group\\/pane-header,
${SCOPE} [data-slot='context-menu-trigger'].group\\/pane-header > * {
  border-bottom-color: transparent !important;
  box-shadow: none !important;
}
${SCOPE} [data-slot='context-menu-trigger'].group\\/pane-header::after,
${SCOPE} [data-slot='context-menu-trigger'].group\\/pane-header::before {
  display: none !important;
}

/* Title-bar buttons: all ghost, glyphs in full ink. */
${SCOPE} button[data-size='icon-titlebar'] {
  background-color: transparent !important;
  color: var(--ui-base) !important;
}
${SCOPE} button[data-size='icon-titlebar']:hover {
  background-color: var(--cl-ghost-hover) !important;
}

/* Placeholder at Claude's ink: 45% white on the dark card, 54% black on white. */
${DARK} [data-portal-composer] { --portal-composer-prompt-ink: rgba(255, 255, 255, 0.45); }
${LIGHT} [data-portal-composer] { --portal-composer-prompt-ink: rgba(0, 0, 0, 0.54); }

/* Composer buttons on Claude's 36px pitch; the mic's wrapper paints nothing of its own. */
${SCOPE} [data-portal-composer] :is(.portal-composer-actions, .portal-composer-actions > *) {
  gap: 8px !important;
}
${SCOPE} [data-portal-composer] .portal-composer-voice {
  background: transparent !important;
  padding: 0 !important;
  border-radius: 8px !important;
}

/* Pills: Claude sets model and effort ~10px apart with no carets. */
${SCOPE} [data-portal-composer] .portal-composer-model {
  gap: 0 !important;
}
${SCOPE} [data-portal-composer] .portal-composer-model > button {
  padding-inline: 5px !important;
}
${SCOPE} [data-portal-composer] .portal-composer-pill-caret {
  display: none !important;
}
${LIGHT} [data-portal-composer] [data-testid='reasoning-pill'] {
  color: rgba(0, 0, 0, 0.6) !important;
}

/* Menu checks at Claude's size (14 x 12 ink) and 14px from the rim; one rim only. */
${SCOPE} :is([data-slot='dropdown-menu-radio-item'], [data-slot='dropdown-menu-checkbox-item'], [data-slot='select-item']) svg[data-pixel-icon='check'] {
  width: 20px !important;
  height: 20px !important;
}
${SCOPE} :is([data-slot='dropdown-menu-radio-item'], [data-slot='dropdown-menu-checkbox-item'], [data-slot='select-item']) {
  padding-right: 6px !important;
}
${SCOPE} :is([data-slot='dropdown-menu-content'], [data-slot='dropdown-menu-sub-content'], [data-slot='context-menu-content'], [data-slot='select-content']) {
  border-width: 0 !important;
}
${DARK} [data-slot='dropdown-menu-label'] { color: rgba(255, 255, 255, 0.57) !important; }
${LIGHT} [data-slot='dropdown-menu-label'] { color: rgba(0, 0, 0, 0.6) !important; }

/* Sidebar: rows on Claude's 34px pitch; one secondary ink; no counts; Claude's 20px
   avatars; every trailing chevron the same 16px glyph at label ink. */
${SCOPE} .portal-session-item + .portal-session-item {
  margin-top: 2px;
}
${DARK} .portal-sidebar .portal-agent-subtitle { color: rgba(255, 255, 255, 0.57) !important; }
${LIGHT} .portal-sidebar .portal-agent-subtitle { color: rgba(0, 0, 0, 0.6) !important; }
${SCOPE} .portal-sidebar :is(.portal-section-count, .portal-project-count) {
  display: none !important;
}
${SCOPE} .portal-sidebar .portal-agent-avatar {
  width: 20px !important;
  height: 20px !important;
  flex-basis: 20px !important;
}
${SCOPE} .portal-sidebar svg:is([data-pixel-icon='chevron-down'], [data-pixel-icon='chevron-right'], [data-pixel-icon='chevron-up']) {
  width: 16px !important;
  height: 16px !important;
  color: var(--ui-base) !important;
  opacity: 0.57 !important;
}

/* Panel divider: one crisp 1px rule at Claude's 7% white / 8% black. */
${SCOPE} span.absolute.opacity-10[class*='ui-stroke-secondary'] {
  opacity: 1 !important;
  background: var(--cl-divider) !important;
}
${DARK} { --cl-divider: rgba(255, 255, 255, 0.07); }
${LIGHT} { --cl-divider: rgba(0, 0, 0, 0.084); }

/* Status bar icons in their labels' ink. */
${SCOPE} [data-slot='portal-status-bar'] svg {
  color: inherit !important;
  opacity: 1 !important;
}

/* New-chat page: Claude's tall card, the text on top and the controls on a row
   beneath (Hermes's own "grown" layout, used here from the start). */
${SCOPE} [data-slot='composer-dock']:has(.discovery-landing-greeting) [data-portal-composer] .portal-composer-body:not([data-voice-active]) {
  grid-template-areas:
    'q q q'
    'chips chips chips'
    'field field field'
    'add . tools' !important;
  row-gap: 0 !important;
}
${SCOPE} [data-slot='composer-dock']:has(.discovery-landing-greeting) [data-portal-composer] .portal-composer-field {
  min-height: 48px !important;
  align-items: flex-start !important;
  padding-inline: 6px !important;
  margin-bottom: 10px;
}
${SCOPE} [data-slot='composer-dock']:has(.discovery-landing-greeting) [data-portal-composer] .portal-composer-placeholder {
  top: 4px !important;
  margin-top: 0 !important;
}
${SCOPE} [data-slot='composer-dock']:has(.discovery-landing-greeting) [data-portal-composer] [data-slot='composer-surface'] {
  padding: 12px 8px 8px !important;
}

/* ---- Strict review, round 3 ---- */

/* Step lines: Hermes dims the whole tool block to 67%, which took the ink to 38%. */
${SCOPE} [class*='group/tool-block'] {
  opacity: 1 !important;
}
${SCOPE} [data-slot='tool-title']::after {
  font-size: 17px !important;
  transform: translateY(-0.2px);
}

/* Header: no rule at rest; it fades in over the first 8px of scrolling, as Claude's does. */
${SCOPE} {
  timeline-scope: --cl-thread;
}
${SCOPE} [data-slot='aui_thread-viewport'] {
  scroll-timeline: --cl-thread block;
}
@keyframes clermes-rule-in {
  from { opacity: 0; }
  to { opacity: 1; }
}
${SCOPE} .bg-\\(--ui-sidebar-surface-background\\).\\[-webkit-app-region\\:drag\\]::after {
  opacity: 0;
  animation: clermes-rule-in linear both;
  animation-timeline: --cl-thread;
  animation-range: 0px 8px;
}

/* Panel divider: snap the 1px rule to a whole pixel so it stays crisp. */
${SCOPE} span.absolute.opacity-10[class*='ui-stroke-secondary'] {
  translate: -0.5px 0;
}

/* Chats panel: one inset (6px), one icon column (centred 18px in), one label
   column (34px in) for every kind of row. */
${SCOPE} .portal-sidebar .portal-new-session {
  margin-inline: 6px !important;
  width: auto !important;
  padding-left: 1px !important;
}
${SCOPE} .portal-sidebar .portal-new-session svg {
  width: 18px !important;
  height: 18px !important;
  margin-left: -4px;
  margin-right: -3px;
}
${SCOPE} .portal-sidebar [data-slot='agent-heading'] {
  padding-left: 8px !important;
}
${SCOPE} .portal-sidebar .portal-agent-avatar {
  margin-right: -6px;
}
${SCOPE} .portal-sidebar [data-slot='gateway-heading'] {
  margin-inline: 6px !important;
  padding-left: 8px !important;
  padding-right: 8px !important;
}
${SCOPE} .portal-sidebar .portal-project-row {
  padding-left: 9px !important;
  gap: 9px !important;
}
${SCOPE} .portal-sidebar .portal-project-row svg[data-pixel-icon='folder'] {
  width: 16px !important;
  height: 16px !important;
}
${SCOPE} .portal-sidebar .portal-session-row {
  padding-left: 18px !important;
}
/* Tab strip "+": secondary ink, not a 60% fade of it. */
${SCOPE} [class*='group/pane-header'] button[data-slot='tooltip-trigger']:not([data-size='icon-titlebar']) {
  opacity: 1 !important;
}
${DARK} [class*='group/pane-header'] button[data-slot='tooltip-trigger']:not([data-size='icon-titlebar']) { color: rgba(255, 255, 255, 0.57) !important; }
${LIGHT} [class*='group/pane-header'] button[data-slot='tooltip-trigger']:not([data-size='icon-titlebar']) { color: rgba(0, 0, 0, 0.6) !important; }
${SCOPE} .portal-sidebar :is(.portal-new-session, [data-slot='gateway-heading'], .portal-project-row, .portal-session-row) svg:not([data-pixel-icon^='chevron']) {
  color: var(--ui-base) !important;
  opacity: 1 !important;
}

/* Search palette: Claude's 672px sheet, 20px corners, rows inset 11px with the icon
   at 24 and the label at 51, label-ink 16px icons, a 14px search line in placeholder
   ink with no magnifier, keycaps in secondary ink. */
${SCOPE} .hermes-floating-surface:has(> [data-slot='command']) {
  width: 672px !important;
  max-width: calc(100vw - 32px) !important;
  border-radius: 20px !important;
  overflow: hidden;
}
${SCOPE} [data-slot='command'] {
  border-radius: 20px !important;
}
${SCOPE} [data-slot='command-input-wrapper'] > svg {
  display: none !important;
}
${SCOPE} [data-slot='command-input-wrapper'] {
  padding-inline: 24px !important;
  height: 52px !important;
}
${SCOPE} [data-slot='command-input'] {
  font-size: 14px !important;
}
${DARK} [data-slot='command-input']::placeholder { color: rgba(255, 255, 255, 0.45) !important; opacity: 1; }
${LIGHT} [data-slot='command-input']::placeholder { color: rgba(0, 0, 0, 0.54) !important; opacity: 1; }
${SCOPE} [data-slot='command-group'] {
  padding: 4px 7px !important;
}
${SCOPE} [data-slot='command-list'] {
  padding-bottom: 7px !important;
}
${SCOPE} [data-slot='command-item'] {
  padding-left: 13px !important;
  gap: 11px !important;
}
${SCOPE} [data-slot='command-item'] svg {
  width: 16px !important;
  height: 16px !important;
  color: var(--ui-base) !important;
  opacity: 1 !important;
}
${SCOPE} [data-slot='kbd-group'] {
  opacity: 1 !important;
}
${DARK} [data-slot='command'] kbd[data-slot='kbd'] { color: rgba(255, 255, 255, 0.57) !important; }
${LIGHT} [data-slot='command'] kbd[data-slot='kbd'] { color: rgba(0, 0, 0, 0.6) !important; }
${DARK} [data-slot='command-group'] > :first-child { color: rgba(255, 255, 255, 0.57) !important; opacity: 1 !important; }
${LIGHT} [data-slot='command-group'] > :first-child { color: rgba(0, 0, 0, 0.6) !important; opacity: 1 !important; }
${LIGHT} .hermes-floating-surface:has(> [data-slot='command']) {
  border-color: transparent !important;
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.08), 0 8px 24px rgba(0, 0, 0, 0.12), 0 2px 6px rgba(0, 0, 0, 0.08), 0 0 0 100vmax rgba(0, 0, 0, 0.45) !important;
}

/* Menu check: Claude's taller tick (14 x 12 ink). */
${SCOPE} :is([data-slot='dropdown-menu-radio-item'], [data-slot='dropdown-menu-checkbox-item'], [data-slot='select-item']) svg[data-pixel-icon='check'] {
  --cl-icon: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='none' stroke='black' stroke-width='1.25' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M3.5 10.5 7.75 15 16.5 4'/%3E%3C/svg%3E") !important;
}

/* New-chat composer: text starts 3.5px higher, card 103px. */
${SCOPE} [data-slot='composer-dock']:has(.discovery-landing-greeting) [data-portal-composer] [data-slot='composer-surface'] {
  padding-top: 8.5px !important;
}

/* Send arrow narrower (11.2 wide); model-to-effort gap 9px. */
${SCOPE} [data-portal-composer] .portal-composer-model > button {
  padding-inline: 4px !important;
}

/* Light-mode rims and fills at Claude's strength. */
${LIGHT} { --cl-composer-rule: rgba(0, 0, 0, 0.15); --cl-menu-hover: rgba(0, 0, 0, 0.1); }
${LIGHT} [data-slot='aui_assistant-message-content'] .rounded-3xl :is(span, div):not(.italic) { color: rgba(0, 0, 0, 0.6); }

/* Reply serif: Claude's tighter word spaces. */
${SCOPE} [data-slot='aui_assistant-message-content'] .aui-md {
  word-spacing: -0.08em;
}

/* Pages (Settings, Hermes Market, Library): Claude's two inks, regular weight. */
${DARK} {
  --ui-text-secondary: rgba(255, 255, 255, 0.57);
  --ui-text-tertiary: rgba(255, 255, 255, 0.57);
}
${LIGHT} {
  --ui-text-secondary: rgba(0, 0, 0, 0.6);
  --ui-text-tertiary: rgba(0, 0, 0, 0.6);
}
${SCOPE} {
  --portal-weight-regular: 400;
  --portal-weight-medium: 500;
  --portal-weight-semibold: 500;
}
${SCOPE} :is(.global-settings-link-row-title, .settings-home-banner-title, .library-row-open, .library-chat-title) {
  font-weight: 400 !important;
}
${SCOPE} :is([data-page-surface], .settings-home, [data-slot='page-scroll']) :is(span, p, a, button, td, th, label, li):not(pre *, code, kbd, .aui-md *) {
  font-weight: 400 !important;
}
${SCOPE} :is([data-page-surface], .settings-home, [data-slot='page-scroll']) :is(h2, h3, h4) {
  font-weight: 500 !important;
  color: var(--ui-base) !important;
}
${SCOPE} .settings-home-banner-body {
  font-size: 14px !important;
}
${SCOPE} .settings-home-row svg {
  color: var(--ui-base) !important;
  opacity: 1 !important;
}
/* Market cards: titles in the serif at regular weight, like Claude's big titles; the
   "Updates" dot in Claude's blue. */
${SCOPE} .catalog-card-title {
  font-family: ${SERIF} !important;
  font-size: 24px !important;
  font-weight: 400 !important;
  line-height: 1.2 !important;
}
${SCOPE} .catalog-dot {
  background-color: #257de0 !important;
}
/* Page tabs as Claude's pills: no underline, the open one on a soft fill. */
${SCOPE} .portal-page-tabs-list {
  align-items: center !important;
}
${SCOPE} .portal-page-tabs-list > button::before,
${SCOPE} .portal-page-tabs-list > button::after {
  display: none !important;
}
${SCOPE} .portal-page-tabs-list > button {
  height: 32px !important;
  border-bottom-width: 0 !important;
  border-radius: 8px !important;
  padding-inline: 10px !important;
}
${SCOPE} .portal-page-tabs-list > button[aria-selected='true'] {
  background: var(--cl-ghost-hover) !important;
}
${SCOPE} .portal-page-tabs-list > button:not([aria-selected='true']):hover {
  background: var(--portal-sidebar-hover) !important;
}
${SCOPE} [data-slot='page-tabs-indicator'] {
  display: none !important;
}
${SCOPE} [data-slot='page-sticky-row']::after {
  display: none !important;
}
/* Segmented control without its tray rim. */
${SCOPE} [data-slot='segmented-control'] {
  border-color: transparent !important;
}
/* Library: links and paths in secondary ink, tags and "View all" as plain ghosts. */
${SCOPE} .library-url {
  color: var(--ui-text-secondary) !important;
}
${SCOPE} .library-tag {
  background: transparent !important;
  padding-inline: 0 !important;
}
${SCOPE} [data-slot='layout-cover'] button[data-slot='button'][data-variant='secondary'] {
  box-shadow: none !important;
  border-color: transparent !important;
  border-radius: 8px !important;
}

/* ---- Strict review, round 4 ---- */

/* Two inks everywhere: Hermes's own secondary and tertiary text tokens. */
${DARK} { --portal-text-secondary: rgba(255, 255, 255, 0.57); --portal-text-tertiary: rgba(255, 255, 255, 0.57); }
${LIGHT} { --portal-text-secondary: rgba(0, 0, 0, 0.6); --portal-text-tertiary: rgba(0, 0, 0, 0.6); }
${SCOPE} :is(.portal-page-header-description, .portal-page-header-description *, .settings-home-description, .settings-home-banner-body, .portal-section-description, .library-col-name, .library-chat-title, .library-tag, .portal-page-tab-label) {
  color: var(--ui-text-secondary) !important;
}
${SCOPE} .portal-page-tabs-list > button[aria-selected='true'] .portal-page-tab-label {
  color: var(--ui-base) !important;
}

/* Cards and banners flat: hairline and 12px corners, no fill. */
${SCOPE} :is(.global-settings-card, .settings-home-banner) {
  background: transparent !important;
}

/* Selected page tab and segment at Claude's selected strength. */
${DARK} { --cl-selected: rgba(255, 255, 255, 0.15); }
${LIGHT} { --cl-selected: rgba(0, 0, 0, 0.1); }
${SCOPE} .portal-page-tabs-list > button[aria-selected='true'] {
  background: var(--cl-selected) !important;
}
${SCOPE} [data-slot='segmented-control'] > button[aria-pressed='true'],
${SCOPE} [data-slot='segmented-control'] > button[aria-checked='true'],
${SCOPE} [data-slot='segmented-control'] > button[data-state='on'],
${SCOPE} [data-slot='segmented-control'] > button[aria-selected='true'] {
  box-shadow: none !important;
}
${DARK} [data-slot='segmented-control'] > button[aria-pressed='true'],
${DARK} [data-slot='segmented-control'] > button[aria-checked='true'],
${DARK} [data-slot='segmented-control'] > button[data-state='on'],
${DARK} [data-slot='segmented-control'] > button[aria-selected='true'] {
  background: rgba(255, 255, 255, 0.15) !important;
}

/* Library: no rule under the tabs. */
${SCOPE} [data-slot='page-sticky-bar']::after {
  display: none !important;
}

/* Badges and secondary buttons on pages as ghosts. */
${SCOPE} :is([data-page-surface], .settings-home, [data-slot='page-scroll']) [data-slot='badge'],
${SCOPE} :is([data-page-surface], .settings-home, [data-slot='page-scroll']) button[data-slot='button'][data-variant='secondary'] {
  background: transparent !important;
  box-shadow: none !important;
}

/* One divider rule in every view: the panel next to the page carries a 1px edge. */
${SCOPE} span.absolute.opacity-10[class*='ui-stroke-secondary'] {
  background: transparent !important;
}
${SCOPE} [data-slot='sidebar'].portal-sidebar {
  box-shadow: inset -1px 0 0 var(--cl-divider) !important;
}
:root[data-hermes-theme='clermes']:has([data-page-surface]):not(:has([data-slot='settings-home'], [data-slot='settings-content'])) [data-slot='global-nav'] {
  box-shadow: inset -1px 0 0 var(--cl-divider) !important;
}

/* Header icons in Claude's 20px box; the panel toggle as Claude's rounded panel. */
${SCOPE} button[data-size='icon-titlebar'] svg {
  width: 20px !important;
  height: 20px !important;
}
${SCOPE} svg[data-pixel-icon='sidebar-right'] {
  --cl-icon: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='3' y='4.5' width='18' height='15' rx='3.5'/%3E%3Cpath d='M15.5 8.5v7'/%3E%3C/svg%3E") !important;
}
${SCOPE} [class*='group/pane-header'] button[data-slot='tooltip-trigger']:not([data-size='icon-titlebar']) svg {
  width: 16px !important;
  height: 16px !important;
}

/* Search palette: group label on the search text's column, regular weight, Claude's
   spacing; rows inset 9px; 18px icons centred 32px in; labels at 51; room below. */
${SCOPE} [data-slot='command-group'] {
  padding: 4px 9px !important;
}
${SCOPE} [data-slot='command-group'] [cmdk-group-heading] {
  padding: 12px 0 6px 16.5px !important;
  font-weight: 400 !important;
}
${SCOPE} [data-slot='command-item'] {
  padding-left: 13px !important;
  gap: 8.5px !important;
}
${SCOPE} [data-slot='command-item'] > svg {
  width: 18px !important;
  height: 18px !important;
}
${SCOPE} [data-slot='command-list'] {
  padding-bottom: 8px !important;
  max-height: min(28rem, 64vh) !important;
}

${SCOPE} [data-slot='dropdown-menu-content'] [data-slot='dropdown-menu-radio-item'] span > svg[data-pixel-icon='check'][data-pixel-icon] {
  width: 20px !important;
  height: 20px !important;
}

/* Menu rows exactly 28px. */
${SCOPE} :is([data-slot='dropdown-menu-item'], [data-slot='dropdown-menu-radio-item'], [data-slot='dropdown-menu-checkbox-item'], [data-slot='dropdown-menu-sub-trigger']) {
  min-height: 28px !important;
  height: auto !important;
  padding-block: 4px !important;
  line-height: 20px !important;
}

/* Step line: Claude's tighter gap to the text after it. */
${SCOPE} :is(div, span):has(> [data-slot='tool-title']) {
  margin-bottom: 2px !important;
}

/* Chats panel: section header on the icons' edge; chevrons Claude's size; one ink per row. */
${SCOPE} .portal-sidebar .portal-section-label {
  padding-left: 4px;
}
${SCOPE} .portal-sidebar svg:is([data-pixel-icon='chevron-down'], [data-pixel-icon='chevron-right'], [data-pixel-icon='chevron-up']) {
  width: 14px !important;
  height: 14px !important;
}
${SCOPE} .portal-sidebar [data-slot='gateway-heading'] svg[data-pixel-icon='plus'] {
  opacity: 0.57 !important;
}
${SCOPE} .portal-sidebar .portal-project-name {
  opacity: 1 !important;
}

/* New-chat composer text 2px further left; composer mic and voice glyphs at Claude's ink. */
${SCOPE} [data-slot='composer-dock']:has(.discovery-landing-greeting) [data-portal-composer] .portal-composer-field {
  padding-inline: 4px !important;
}
${SCOPE} [data-portal-composer] :is(.portal-composer-mic, .portal-composer-talk) svg {
  width: 19px !important;
  height: 19px !important;
}

/* ---- Strict review, round 5 ---- */

/* Dark text drawn with Claude's thinner grayscale smoothing (light keeps subpixel weight). */
${DARK} body {
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* Market: no empty band above the first section. */
${SCOPE} .catalog-discovery > section:first-child > .catalog-section-heading {
  padding-top: 8px !important;
}

/* Page titles at Claude's largest serif size. */
${SCOPE} :is([data-page-surface], .settings-home) h1 {
  font-size: 32px !important;
  line-height: 1.2 !important;
}

/* Segmented control as Claude's toggle. */
${DARK} [data-slot='segmented-control'] > button[aria-pressed='true'] {
  background: rgba(255, 255, 255, 0.22) !important;
  border-color: transparent !important;
  box-shadow: none !important;
}
${LIGHT} [data-slot='segmented-control'] {
  background: rgba(0, 0, 0, 0.1) !important;
}
${LIGHT} [data-slot='segmented-control'] > button[aria-pressed='true'] {
  background: #ffffff !important;
  border-color: transparent !important;
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.16) !important;
}

/* Outline buttons on pages become Claude's filled chips; icon-only ones are ghosts. */
${SCOPE} :is([data-page-surface], .settings-home, [data-slot='page-scroll']) button[data-slot='button'][data-variant='outline'] {
  border-color: transparent !important;
  box-shadow: none !important;
  border-radius: 8px !important;
}
${DARK} :is([data-page-surface], .settings-home, [data-slot='page-scroll']) button[data-slot='button'][data-variant='outline'] { background: rgba(255, 255, 255, 0.14) !important; }
${LIGHT} :is([data-page-surface], .settings-home, [data-slot='page-scroll']) button[data-slot='button'][data-variant='outline'] { background: rgba(0, 0, 0, 0.05) !important; }
${SCOPE} :is([data-page-surface], .settings-home, [data-slot='page-scroll']) button[data-slot='button'][data-size^='icon'] {
  background: transparent !important;
  border-color: transparent !important;
  box-shadow: none !important;
}
${SCOPE} :is([data-page-surface], .settings-home, [data-slot='page-scroll']) button[data-slot='button'][data-size^='icon']:hover {
  background: var(--cl-ghost-hover) !important;
}
${SCOPE} [data-slot='badge'] {
  padding-inline: 0 !important;
}

/* Secondary glyphs at the exact secondary ink, set as colour rather than a fade. */
${DARK} { --cl-ink-2: rgba(255, 255, 255, 0.57); --cl-hairline: rgba(255, 255, 255, 0.09); }
${LIGHT} { --cl-ink-2: rgba(0, 0, 0, 0.6); --cl-hairline: rgba(0, 0, 0, 0.09); }
${SCOPE} .portal-sidebar svg:is([data-pixel-icon='chevron-down'], [data-pixel-icon='chevron-right'], [data-pixel-icon='chevron-up']),
${SCOPE} .portal-sidebar [data-slot='gateway-heading'] svg[data-pixel-icon='plus'],
${SCOPE} .settings-home-row svg[data-pixel-icon^='chevron'],
${SCOPE} .library-col-name, ${SCOPE} [class*='library-col'] th, ${SCOPE} thead th,
${SCOPE} [data-page-surface] button[aria-label*='opy'] svg {
  color: var(--cl-ink-2) !important;
  opacity: 1 !important;
}
${SCOPE} [data-portal-composer] [data-testid='reasoning-pill'] {
  color: var(--cl-ink-2) !important;
  opacity: 1 !important;
}
${SCOPE} [data-portal-composer] [data-testid='reasoning-pill'] * {
  opacity: 1 !important;
}

/* Chats-panel section headings at Claude's 520 weight. */
${SCOPE} .portal-sidebar .portal-section-label {
  /* Claude's variable font sets 520; the system font snaps anything over 500 to
     semibold, so 500 is the closest face. */
  font-size: 12px !important;
  font-weight: 500 !important;
  color: var(--cl-ink-2) !important;
}

/* Chats-panel icons 2px further from their labels (labels stay on one column). */
${SCOPE} .portal-sidebar .portal-new-session svg { margin-left: -6px !important; margin-right: -1px !important; }
${SCOPE} .portal-sidebar .portal-project-row { padding-left: 7px !important; gap: 11px !important; }
${SCOPE} .portal-sidebar .portal-project-row svg[data-pixel-icon='folder'] { width: 18px !important; height: 18px !important; margin-inline: -1px; }

/* One hairline everywhere: card frames, row rules, search fields; one faint card tint. */
${SCOPE} :is(.global-settings-card, .settings-home-banner) {
  background: color-mix(in srgb, var(--ui-base) 2.5%, transparent) !important;
  border-color: var(--cl-hairline) !important;
}
${SCOPE} :is(.settings-home-row, .settings-home-search, [data-slot='search-field'], article.rounded-lg.border) {
  border-color: var(--cl-hairline) !important;
}

/* Search palette: the list starts 7px lower; keycaps 18px tall; the light sheet keeps
   an inner rim against the scrim; and Claude's footer hint for closing. */
${SCOPE} [data-slot='command-list'] {
  padding-top: 7px !important;
}
${SCOPE} [data-slot='command'] kbd[data-slot='kbd'] {
  min-height: 18px !important;
}

/* ---- Strict review, round 6 ---- */

/* Search palette footer: "Close" and an Esc keycap, as Claude's. */
${SCOPE} [data-slot='command']::after {
  content: 'Close';
  display: block;
  flex: none;
  height: 42px;
  padding: 0 24px;
  border-top: 1px solid var(--cl-hairline);
  font-size: 12px;
  line-height: 41px;
  color: var(--cl-ink-2);
  background-repeat: no-repeat;
  background-position: 64px 12px;
  background-size: 28px 18px;
}
${SCOPE} [data-slot='command'] kbd[data-slot='kbd'] {
  font-size: 11px !important;
}
${SCOPE} [data-slot='command-group'] [cmdk-group-heading] {
  padding-bottom: 7.5px !important;
}

/* Settings banner action as a filled chip; icon-only page buttons as ghosts. */
${SCOPE} .settings-home-banner button[data-variant='outline'],
${SCOPE} [data-page-surface] button:has(> svg:only-child):not([role='tab'], [aria-pressed], [data-variant='outline'], [data-variant='ghost']:not([data-size^='icon'])) {
  border-color: transparent !important;
  box-shadow: none !important;
  border-radius: 8px !important;
}
${DARK} .settings-home-banner button[data-variant='outline'] { background: rgba(255, 255, 255, 0.14) !important; }
${LIGHT} .settings-home-banner button[data-variant='outline'] { background: rgba(0, 0, 0, 0.05) !important; }
${SCOPE} [data-page-surface] button:has(> svg:only-child):not([role='tab'], [aria-pressed], [data-variant='outline'], [data-variant='ghost']:not([data-size^='icon'])) {
  background: transparent !important;
}
${SCOPE} [data-page-surface] button:has(> svg:only-child):not([role='tab'], [aria-pressed], [data-variant='outline'], [data-variant='ghost']:not([data-size^='icon'])):hover {
  background: var(--cl-ghost-hover) !important;
}

/* Step line at the size Claude renders it (15/21), a little closer to what follows. */
${SCOPE} [data-slot='tool-title'],
${SCOPE} [data-slot='tool-title'] * {
  font-size: 15px !important;
  line-height: 21px !important;
}
${SCOPE} :is(div, span):has(> [data-slot='tool-title']) {
  margin-bottom: 0 !important;
}

/* Chats panel geometry as Claude's rows: icon centred 18px in, label 37px in. */
${SCOPE} .portal-sidebar .portal-new-session svg { margin-left: -4px !important; margin-right: 0 !important; }
${SCOPE} .portal-sidebar .portal-project-row { padding-left: 10px !important; gap: 11px !important; }
${SCOPE} .portal-sidebar .portal-session-row { padding-left: 21px !important; }
${SCOPE} .portal-sidebar [data-slot='gateway-heading'] { padding-left: 11px !important; }
${SCOPE} .portal-sidebar .portal-agent-avatar { margin-right: -3px !important; }
${SCOPE} .portal-sidebar .portal-section-title { margin-bottom: 3px; }
${SCOPE} .portal-sidebar .portal-section-title svg,
${SCOPE} .portal-sidebar .portal-section-title ~ * > button > svg {
  color: var(--cl-ink-2) !important;
  opacity: 1 !important;
}
${SCOPE} .portal-sidebar :is(.portal-status-value, .portal-type-seg) {
  color: var(--cl-ink-2) !important;
  opacity: 1 !important;
}

/* Segmented toggle: the light thumb's ring inside it; thumbs flush with the track. */
${LIGHT} [data-slot='segmented-control'] > button[aria-pressed='true'] {
  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.16) !important;
}
${SCOPE} [data-slot='segmented-control'] {
  padding: 2px !important;
}

/* ---- Strict review, round 7 ---- */

/* Light palette: one 8% ring on the edge, no inner rim or transparent border gap. */
${LIGHT} .hermes-floating-surface:has(> [data-slot='command']) {
  border-width: 0 !important;
  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.08), 0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 0 100vmax rgba(0, 0, 0, 0.45) !important;
}
/* Palette: room under the last row; rows inset 10px; labels centred; heading on the icons. */
${SCOPE} [data-slot='command-list'] {
  padding-bottom: 20px !important;
}
${SCOPE} [data-slot='command-group'] {
  padding-inline: 10px !important;
}
${SCOPE} [data-slot='command-item'] {
  padding-top: 3px !important;
  padding-bottom: 5px !important;
}
${SCOPE} [data-slot='command-group'] [cmdk-group-heading] {
  padding-left: 14.2px !important;
}
${SCOPE} [data-slot='kbd-group'] {
  gap: 2px !important;
}
${DARK} [data-slot='command'] kbd[data-slot='kbd'] { border-color: rgba(255, 255, 255, 0.13) !important; }
${LIGHT} [data-slot='command'] kbd[data-slot='kbd'] { border-color: rgba(0, 0, 0, 0.11) !important; }

/* New-chat icon beside the "Agents" heading: secondary ink, Claude's 16px glyph. */
${SCOPE} .portal-sidebar svg[data-pixel-icon='message-plus'] {
  width: 16px !important;
  height: 16px !important;
  color: var(--cl-ink-2) !important;
  opacity: 1 !important;
}
${SCOPE} .portal-sidebar button:has(> svg[data-pixel-icon='message-plus']) {
  color: var(--cl-ink-2) !important;
  opacity: 1 !important;
}

/* Chips on pages at Claude's chip size: 28px, 14px text. */
${SCOPE} :is(.settings-home-banner button[data-variant='outline'], :is([data-page-surface], .settings-home, [data-slot='page-scroll']) button[data-slot='button'][data-variant='outline']) {
  height: 28px !important;
  min-height: 28px !important;
  padding: 0 10px !important;
  font-size: 14px !important;
  line-height: 20px !important;
}

/* Transcript rhythm: cards 7px further from the text above; step lines balanced. */
${SCOPE} [data-slot='aui_assistant-message-content'] .rounded-3xl {
  margin-top: 13px !important;
}
${SCOPE} :is(div, span):has(> [data-slot='tool-title']) {
  margin-top: 10px !important;
  margin-bottom: -3px !important;
}

/* Page pill tabs: 28px; unselected labels in primary ink, like Claude's scope tabs. */
${SCOPE} .portal-page-tabs-list > button {
  height: 28px !important;
}
${SCOPE} .portal-page-tabs-list > button .portal-page-tab-label {
  color: var(--ui-base) !important;
}

/* Composer "+" with Claude's lighter stroke at 20px; header panel glyph wider. */
${SCOPE} [data-portal-composer] .portal-composer-attach svg {
  --cl-icon: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='1.5' stroke-linecap='round'%3E%3Cpath d='M12 5v14M5 12h14'/%3E%3C/svg%3E") !important;
}
${SCOPE} svg[data-pixel-icon='sidebar-right'] {
  --cl-icon: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='1.75' y='4.5' width='20.5' height='15' rx='3.5'/%3E%3Cpath d='M16.5 8.5v7'/%3E%3C/svg%3E") !important;
}

/* Chats-panel labels 36px into the row. */
${SCOPE} .portal-sidebar .portal-new-session svg { margin-right: -1px !important; }
${SCOPE} .portal-sidebar .portal-project-row { gap: 10px !important; }
${SCOPE} .portal-sidebar .portal-session-row { padding-left: 20px !important; }
${SCOPE} .portal-sidebar [data-slot='gateway-heading'] { padding-left: 10px !important; }
${SCOPE} .portal-sidebar .portal-agent-avatar { margin-right: -4px !important; }

/* Menu separators at Claude's strength. */
${DARK} [data-slot$='menu-separator'] { background-color: rgba(255, 255, 255, 0.12) !important; }
${LIGHT} [data-slot$='menu-separator'] { background-color: rgba(0, 0, 0, 0.11) !important; }

/* Page search placeholders at the placeholder ink; page utility icons and links secondary. */
${DARK} :is([data-slot='search-field'] input, .settings-home-search input)::placeholder, ${DARK} .settings-home-search-label { color: rgba(255, 255, 255, 0.45) !important; }
${LIGHT} :is([data-slot='search-field'] input, .settings-home-search input)::placeholder, ${LIGHT} .settings-home-search-label { color: rgba(0, 0, 0, 0.54) !important; }
${SCOPE} [data-page-surface] button:has(> svg:only-child):not([role='tab'], [aria-pressed], [data-variant='outline'], [data-variant='ghost']:not([data-size^='icon'])),
${SCOPE} :is([data-page-surface], [data-slot='page-scroll']) button[data-slot='button'][data-variant='secondary'] {
  color: var(--cl-ink-2) !important;
}

/* Segmented toggle: no border, thumbs 2px from the track. */
${SCOPE} [data-slot='segmented-control'] {
  border-width: 0 !important;
}

/* ---- Strict review, round 8 ---- */

/* Palette tall enough for its list, so the last row clears the footer. */
${SCOPE} .hermes-floating-surface:has(> [data-slot='command']) {
  max-height: calc(100vh - 24px) !important;
}
${SCOPE} [data-slot='command-list'] {
  max-height: min(456px, calc(100vh - 160px)) !important;
  /* A long list fades out over the last 28px, so no row is ever cut hard against the
     footer rule. */
  -webkit-mask-image: linear-gradient(to bottom, #000 calc(100% - 28px), transparent);
  mask-image: linear-gradient(to bottom, #000 calc(100% - 28px), transparent);
}
/* Light palette: the same 1px border box as dark, so content sits on the same columns. */
${LIGHT} .hermes-floating-surface:has(> [data-slot='command']) {
  border: 1px solid rgba(0, 0, 0, 0.08) !important;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 0 100vmax rgba(0, 0, 0, 0.45) !important;
}

/* The transcript starts clear of the header. */
${SCOPE} [data-slot='aui_thread-content'] {
  padding-top: 24px;
}

/* Header panel glyph at Claude's 16 x 14; composer plus arms Claude's length. */
${SCOPE} svg[data-pixel-icon='sidebar-right'] {
  --cl-icon: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='3.15' y='4.35' width='17.7' height='15.3' rx='2.7'/%3E%3Cpath d='M16.55 9.25v5.5'/%3E%3C/svg%3E") !important;
}
${SCOPE} [data-portal-composer] .portal-composer-attach svg {
  --cl-icon: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='1.5' stroke-linecap='round'%3E%3Cpath d='M12 4.6v14.8M4.6 12h14.8'/%3E%3C/svg%3E") !important;
}

/* Chips read as live: label in primary ink (the plus stays secondary); "Got it" pairs. */
${SCOPE} :is([data-page-surface], .settings-home, [data-slot='page-scroll']) button[data-variant='outline'] {
  color: var(--ui-base) !important;
}
${SCOPE} :is([data-page-surface], .settings-home, [data-slot='page-scroll']) button[data-variant='outline'] svg {
  color: var(--cl-ink-2) !important;
}
${SCOPE} .settings-home-banner button[data-variant='ghost'] {
  font-size: 14px !important;
  height: 28px !important;
  color: var(--ui-base) !important;
}

/* Segmented toggle: unselected labels primary; the thumb fills the track's height. */
${SCOPE} [data-slot='segmented-control'] {
  padding: 0 !important;
}
${SCOPE} [data-slot='segmented-control'] > button {
  color: var(--ui-base) !important;
}

/* Rail and list icons a touch smaller (Claude's clock is 16px ink); chevrons narrower;
   heading closer to its first row. */
${SCOPE} [data-slot='global-nav'] .portal-nav-row-icon > :is(svg, .portal-rail-robot),
${SCOPE} .portal-sidebar .portal-new-session svg {
  width: 17px !important;
  height: 17px !important;
}
${SCOPE} .portal-sidebar svg:is([data-pixel-icon='chevron-down'], [data-pixel-icon='chevron-right'], [data-pixel-icon='chevron-up']) {
  width: 12px !important;
  height: 12px !important;
}
${SCOPE} .portal-sidebar .portal-section-title {
  margin-bottom: 1.5px !important;
}
${SCOPE} .portal-sidebar .portal-new-session svg {
  margin-right: 0 !important;
  margin-left: -3.5px !important;
}

/* ---- Strict review, round 9 ---- */

/* Chats-panel chevrons: small, but drawn with Claude's ~1.1px line. */
${SCOPE} .portal-sidebar svg[data-pixel-icon='chevron-down'] { --cl-icon: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5.8 9.2 12 15.4 18.2 9.2'/%3E%3C/svg%3E") !important; }
${SCOPE} .portal-sidebar svg[data-pixel-icon='chevron-up'] { --cl-icon: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5.8 14.8 12 8.6 18.2 14.8'/%3E%3C/svg%3E") !important; }
${SCOPE} .portal-sidebar svg[data-pixel-icon='chevron-right'] { --cl-icon: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M9.2 5.8 15.4 12 9.2 18.2'/%3E%3C/svg%3E") !important; }

/* Chip labels in primary ink whatever their inner span says. */
${SCOPE} :is([data-page-surface], .settings-home, [data-slot='page-scroll']) button[data-variant='outline'] :not(svg, svg *) {
  color: inherit !important;
  opacity: 1 !important;
}

/* Composer plus back to Claude's 12.8px arms. */
${SCOPE} [data-portal-composer] .portal-composer-attach svg {
  --cl-icon: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='1.5' stroke-linecap='round'%3E%3Cpath d='M12 5v14M5 12h14'/%3E%3C/svg%3E") !important;
}

/* Rail icons centred in Claude's 20px slot. */
${SCOPE} [data-slot='global-nav'] .portal-nav-row-icon {
  width: 20px !important;
  display: grid !important;
  place-items: center !important;
}

${SCOPE} .portal-sidebar .portal-section-title {
  margin-bottom: 0.7px !important;
}

/* Tooltips flat, as Claude's. */
${SCOPE} :is([data-slot='tooltip-content'], .tooltip-bubble) {
  box-shadow: none !important;
}

/* ---- Strict review, round 10 ---- */

/* Card rows (Settings and every portal card): hover as Claude's inset 8px pill, not a
   full-bleed slab; snaps. */
${SCOPE} .portal-card .portal-row-bleed-hover::before {
  inset: 3px -8px !important;
  border-radius: 8px !important;
  transition: none !important;
}
${SCOPE} .portal-card .portal-row-bleed-hover:hover:not(:disabled)::before {
  background: var(--portal-sidebar-hover) !important;
}

${SCOPE} .portal-card .portal-row-bleed-hover:hover,
${SCOPE} .portal-card .portal-row-bleed-hover:hover + .portal-row-bleed-hover {
  border-color: transparent !important;
}

/* Library rows: Claude's row fill on hover, never an underline. */
${SCOPE} :is(.library-row-open, .library-chat-cell, .library-chat-title):hover {
  text-decoration: none !important;
}
${SCOPE} tr:has(> td.library-col-name):hover > td {
  background: var(--portal-sidebar-hover) !important;
  transition: none !important;
}
${SCOPE} tr:has(> td.library-col-name):hover > td:first-child { border-radius: 8px 0 0 8px; }
${SCOPE} tr:has(> td.library-col-name):hover > td:last-child { border-radius: 0 8px 8px 0; }
${SCOPE} table thead tr th:is(th, [class]),
${SCOPE} table thead tr th * {
  color: var(--cl-ink-2) !important;
  opacity: 1 !important;
}

/* Title-bar chevron at a Lucide 20px size; rail icons back to 18px boxes (16px ink). */
${SCOPE} button[data-size='icon-titlebar'] svg[data-pixel-icon^='chevron'] {
  width: 18px !important;
  height: 18px !important;
}
${SCOPE} [data-slot='global-nav'] .portal-nav-row-icon > :is(svg, .portal-rail-robot) {
  width: 18px !important;
  height: 18px !important;
}

/* Palette footer keycap and chip glyphs. */
${SCOPE} [data-slot='command'] kbd[data-slot='kbd'] {
  font-weight: 400 !important;
  letter-spacing: 0 !important;
}
${SCOPE} :is([data-page-surface], .settings-home, [data-slot='page-scroll']) button[data-variant='outline'] svg[data-pixel-icon='plus'] {
  width: 12px !important;
  height: 12px !important;
  --cl-icon: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.5' stroke-linecap='round'%3E%3Cpath d='M12 5v14M5 12h14'/%3E%3C/svg%3E") !important;
}

/* ---- Strict review, round 11 ---- */

/* Palette footer keycap as real text: "Esc" at 12px regular in a 0.8px, r4 cap. */
${SCOPE} .hermes-floating-surface:has(> [data-slot='command'])::after {
  content: 'Esc';
  position: absolute;
  left: 64px;
  bottom: 11.4px;
  height: 18px;
  padding: 0 2.9px;
  box-sizing: border-box;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 400;
  line-height: 16px;
  padding-top: 1px;
  color: var(--cl-ink-2);
  pointer-events: none;
}
${DARK} .hermes-floating-surface:has(> [data-slot='command'])::after { border: 0.8px solid rgba(255, 255, 255, 0.13); }
${LIGHT} .hermes-floating-surface:has(> [data-slot='command'])::after { border: 0.8px solid rgba(0, 0, 0, 0.11); }

/* Library rows: the hover pill reaches 8px past the text and hides the rules beside it. */
${SCOPE} tr:has(> td.library-col-name):hover > td:first-child {
  box-shadow: -8px 0 0 0 var(--portal-sidebar-hover);
}
${SCOPE} tr:has(> td.library-col-name):hover > td:last-child {
  box-shadow: 8px 0 0 0 var(--portal-sidebar-hover);
}
${SCOPE} tr:has(> td.library-col-name):hover > td,
${SCOPE} tr:has(> td.library-col-name):hover + tr > td {
  border-color: transparent !important;
}

/* Install plus: 14px glyph on Claude's 1.25px line. */
${SCOPE} :is([data-page-surface], .settings-home, [data-slot='page-scroll']) button[data-variant='outline'] svg[data-pixel-icon='plus'] {
  width: 13px !important;
  height: 13px !important;
  --cl-icon: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.5' stroke-linecap='round'%3E%3Cpath d='M12 5v14M5 12h14'/%3E%3C/svg%3E") !important;
}

/* One-row chat composer: placeholder and text 1px higher, as Claude's. */
${SCOPE} [data-slot='composer-dock']:not(:has(.discovery-landing-greeting)) [data-portal-composer] :is(.portal-composer-placeholder, [data-slot='composer-rich-input']) {
  translate: 1.4px -1px;
}

/* Segment counts in secondary ink, like every other count. */
${SCOPE} [data-slot='segmented-control'] > button > span:last-child:not(:first-child) {
  color: var(--cl-ink-2) !important;
}

/* Send arrow a touch smaller (Claude's 11.2 x 13.2 ink). */
${SCOPE} [data-portal-composer] .portal-composer-send svg[data-pixel-icon][data-pixel-icon] {
  width: 20px !important;
  height: 20px !important;
}

/* ---- Strict review, round 12 ---- */

/* Light composer: Claude's hairline sits outside the card. */
${LIGHT} [data-redesigned-composer] [data-slot='composer-surface'],
${LIGHT} [data-portal-composer] [data-slot='composer-surface'] {
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.12), 0 4px 20px rgba(0, 0, 0, 0.075) !important;
}
${LIGHT} [data-slot='composer-surface'] > .-z-10 {
  box-shadow: none !important;
}

/* Library hover pill inset 4px top and bottom, as on Settings rows. */
${SCOPE} tr:has(> td.library-col-name):hover > td {
  background: linear-gradient(var(--portal-sidebar-hover), var(--portal-sidebar-hover)) 0 4px / 100% calc(100% - 8px) no-repeat !important;
  border-radius: 0 !important;
  box-shadow: none !important;
}
${SCOPE} tr:has(> td.library-col-name) > td:is(:first-child, :last-child) { position: relative; }
${SCOPE} tr:has(> td.library-col-name):hover > td:is(:first-child, :last-child)::before {
  content: '';
  position: absolute;
  top: 4px;
  bottom: 4px;
  width: 8px;
  background: var(--portal-sidebar-hover);
  pointer-events: none;
}
${SCOPE} tr:has(> td.library-col-name):hover > td:first-child::before { left: -8px; border-radius: 8px 0 0 8px; }
${SCOPE} tr:has(> td.library-col-name):hover > td:last-child::before { right: -8px; border-radius: 0 8px 8px 0; }

/* Palette "New chat" plus at Claude's 14.4px. */
${SCOPE} [data-slot='command-item'] svg[data-pixel-icon='plus'] {
  --cl-icon: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='1.67' stroke-linecap='round'%3E%3Cpath d='M12 2.4v19.2M2.4 12h19.2'/%3E%3C/svg%3E") !important;
}

/* ---- Strict review, round 14 ---- */

/* Chat composer: controls 8px inside the card, as in the new-chat composer. */
${SCOPE} [data-slot='composer-dock']:not(:has(.discovery-landing-greeting)) [data-portal-composer] .portal-composer-attach { translate: 1px 0; }
${SCOPE} [data-slot='composer-dock']:not(:has(.discovery-landing-greeting)) [data-portal-composer] :is(.portal-composer-mic, .portal-composer-talk) { translate: -1px 0; }
${SCOPE} [data-slot='composer-dock']:not(:has(.discovery-landing-greeting)) [data-portal-composer] :is(.portal-composer-mic, .portal-composer-talk) svg { translate: -0.5px -0.6px; }

/* ---- Strict review, round 15 ---- */

/* Install plus in its label's ink, as Claude's chip icons. */
${SCOPE} :is([data-page-surface], .settings-home, [data-slot='page-scroll']) button[data-variant='outline'] svg[data-pixel-icon='plus'][data-pixel-icon] {
  color: inherit !important;
}
/* New-chat composer: mic centred in its button, text 0.5px higher. */
${SCOPE} [data-portal-composer] :is(.portal-composer-mic, .portal-composer-talk) svg { translate: -0.5px 0.5px; }
${SCOPE} [data-slot='composer-dock']:has(.discovery-landing-greeting) [data-portal-composer] :is(.portal-composer-placeholder, [data-slot='composer-rich-input']) { translate: 0 -0.5px; }
/* The placeholder starts exactly where typed text starts. */
${SCOPE} [data-slot='composer-dock']:has(.discovery-landing-greeting) [data-portal-composer] .portal-composer-placeholder { translate: 4px -1.7px; }

/* ---- Strict review, round 16 ---- */

/* Palette icons level with their labels' cap centre. */
${SCOPE} [data-slot='command-item'] svg[data-pixel-icon] { translate: 0 0.75px; }
/* Install plus on the label's cap centre. */
${SCOPE} :is([data-page-surface], .settings-home, [data-slot='page-scroll']) button[data-variant='outline'] svg[data-pixel-icon='plus'] { translate: 0 0.5px; }

/* ---- Strict review, round 20 ---- */

/* Step lines: the boxes around a tool block clip 4px late, so the 3px pull-up from
   round 7 never cuts a descender. */
${SCOPE} [class*='group/tool-block']:has([data-slot='tool-title']),
${SCOPE} .grid:has(> [class*='group/tool-block'] [data-slot='tool-title']),
${SCOPE} div:has(> .grid > [class*='group/tool-block'] [data-slot='tool-title']),
${SCOPE} [data-tool-group]:has([data-slot='tool-title']),
${SCOPE} [data-drawer-phase]:has([data-slot='tool-title']) {
  overflow: clip !important;
  overflow-clip-margin: 4px;
}
/* The title truncates sideways only, so descenders are never cut. */
${SCOPE} [data-slot='tool-title'][data-slot] { overflow-x: clip !important; overflow-y: visible !important; }

/* ---- Strict review, round 21 ---- */

/* A tool drawer clips exactly while it animates open or shut. */
${SCOPE} :is([data-drawer-phase='opening'], [data-drawer-phase='closing']) { overflow-clip-margin: 0px !important; }
/* Palette row keycaps: glyphs centred as Claude's. */
${SCOPE} [data-slot='command'] [cmdk-item] kbd[data-slot='kbd'] { padding-block: 0 1.5px !important; }
/* Chats-panel "New chat" row: Claude's plus, keeping the label where it is. */
${SCOPE} .portal-sidebar .portal-new-session svg[data-pixel-icon] {
  --cl-icon: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round'%3E%3Cpath d='M12 2.4v19.2M2.4 12h19.2'/%3E%3C/svg%3E") !important;
  width: 14.75px !important;
  height: 14.75px !important;
  margin-left: -2.4px !important;
  margin-right: 1.15px !important;
}

/* ---- Review fixes ---- */

/* Chats panel: with its heading gone, "New chat" moves up into the heading row, beside
   the filter and search buttons, so the panel has no empty band at the top. */
${SCOPE} .portal-sidebar .portal-sidebar-head + .portal-new-session {
  position: relative;
  z-index: 1;
  margin-top: -49px;
  width: calc(100% - 88px) !important;
  align-self: flex-start;
  -webkit-app-region: no-drag;
}

/* A trigger's tooltip never sits over its own open menu. */
:root:has([data-slot='tooltip-trigger'][aria-haspopup][aria-expanded='true'])${SCOPE.slice(5)} [data-slot='tooltip-content'] {
  display: none !important;
}
/* Tooltips hug their text. */
${SCOPE} [data-slot='tooltip-content'] {
  width: max-content !important;
  max-width: 320px;
}

/* New-chat hero: Claude centres a ~30px serif greeting over the composer, no subtitle. */
${SCOPE} .discovery-landing-heading {
  text-align: center;
  align-items: center;
}
${SCOPE} .discovery-welcome-title {
  font-size: 32px !important;
  line-height: 1.2 !important;
}
${SCOPE} .discovery-landing-subtitle {
  display: none !important;
}

/* Status bar: quiet ink throughout, the panel toggle included. */
${SCOPE} [data-slot='portal-status-bar-toggle'] {
  color: color-mix(in srgb, var(--ui-base) 45%, transparent) !important;
  margin-inline-end: 4px;
}

/* Send: Claude's clay square with a white arrow. */
${SCOPE} [data-portal-composer] .portal-composer-send {
  background: ${clay.deep} !important;
  color: #ffffff !important;
  border-radius: 8px !important;
}
${SCOPE} [data-portal-composer] .portal-composer-send:hover:not(:disabled) {
  background: ${clay.base} !important;
}
${SCOPE} [data-portal-composer] .portal-composer-send:disabled {
  opacity: 0.5;
}

/* Display headings in the serif, sentence case, at a calm weight. */
${SCOPE} :is(h1, h2)[class*="display"],
${SCOPE} [data-slot="page-title"],
${SCOPE} .discovery-splash-layer h1 {
  font-family: ${SERIF};
  font-weight: 400;
  letter-spacing: -0.01em;
  text-transform: none;
}
`

const clermes = {
  name: THEME_NAME,
  label: 'Clermes',
  description: "Claude-inspired neutral greys, clay accent and soft shapes, light and dark (unofficial)",
  colors: lightColors,
  darkColors,
  terminal: lightTerminal,
  darkTerminal,
  typography: {
    fontSans: SANS,
    fontMono: MONO,
    fontUrl: '',
    lineHeight: '1.55',
    letterSpacing: '0'
  },
  customCSS
}

export default {
  id: ID,
  name: 'Clermes',
  description: "An unofficial Claude-inspired theme for Hermes, light and dark.",
  register(ctx) {
    // Register only. The user picks it in Settings > Appearance > Theme.
    ctx.register({ id: THEME_NAME, area: THEMES_AREA, data: clermes })
  }
}
