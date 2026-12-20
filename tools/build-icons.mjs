// Builds Claude-style outline icons for Hermes' Portal shell.
// Hermes swaps its icons for Pixelarticons glyphs, each tagged data-pixel-icon="<name>".
// For each one this writes a CSS rule that hides the pixel glyph and paints a Lucide
// outline icon (ISC licence) as a mask in its place, at Claude's thin round stroke.
// Usage: node build-icons.mjs  (rewrites the ICONS block in ../desktop/plugin.js)
import fs from 'node:fs'
import path from 'node:path'
import os from 'node:os'

const HERE = path.dirname(new URL(import.meta.url).pathname)
const APP = path.join(os.homedir(), '.hermes/hermes-agent/apps/desktop')
const LUCIDE = path.join(APP, 'node_modules/lucide-react/dist/esm/icons')
const registry = fs.readFileSync(path.join(APP, 'src/lib/pixel-icon-registry.ts'), 'utf8')
const block = registry.slice(registry.indexOf('export const PIXEL_ICONS'))
const names = [...block.matchAll(/^  '?([a-z0-9-]+)'?:/gm)].map(m => m[1])

const MAP = {
  'audio-waveform': 'audio-lines',
  algorithm: 'workflow', 'app-windows': 'app-window', 'arrow-bar-down': 'arrow-down-to-line',
  'arrow-bar-left': 'arrow-left-to-line', 'arrow-bar-right': 'arrow-right-to-line',
  'arrow-bar-up': 'arrow-up-to-line', 'arrow-right-box': 'square-arrow-right',
  'arrow-up-box': 'square-arrow-up', 'arrows-horizontal': 'move-horizontal', article: 'newspaper',
  attachment: 'paperclip', 'bookmark-filled': 'bookmark', bulletlist: 'list', cancel: 'ban',
  'check-double': 'check-check', 'checkbox-on': 'square-check', 'circle-info': 'info',
  'circle-question': 'circle-question-mark', 'circle-square': 'cable', close: 'x',
  'cloud-server': 'server', collapse: 'chevrons-down-up', 'colors-swatch': 'swatch-book',
  comment: 'message-square', 'comment-text': 'message-square-text', 'date-time': 'calendar-clock',
  debug: 'bug-play', fire: 'flame', gear: 'settings', 'grid-2x2-2': 'layout-grid',
  headphone: 'headphones', 'icon-category': 'shapes', invert: 'contrast',
  'letter-a-circle': 'case-sensitive', 'list-box': 'square-menu', login: 'log-in',
  message: 'message-circle', 'message-plus': 'message-square-plus',
  'message-text': 'message-square-text', 'minus-box': 'square-minus', modem: 'router',
  note: 'sticky-note', 'plus-box': 'square-plus', refresh: 'refresh-cw', robot: 'bot',
  script: 'scroll-text', 'section-copy': 'copy', 'settings-cog': 'settings',
  'sidebar-right': 'panel-right', 'sort-horizontal': 'arrow-left-right',
  'square-alert': 'circle-alert', 'square-cursor': 'square-mouse-pointer', 'star-filled': 'star',
  stop: 'square', 'stop-solid': 'square', 'text-colums': 'columns-2', tools: 'wrench',
  'warning-diamond': 'triangle-alert', 'window-frame': 'app-window', 'zap-filled': 'zap',
  home: 'house', loader: 'loader-circle', filter: 'funnel',
  'git-commit': 'git-commit-horizontal', layout: 'layout-dashboard', 'more-horizontal': 'ellipsis',
  'more-vertical': 'ellipsis-vertical', 'pen-square': 'square-pen', unlock: 'lock-open'
}
const FILLED = new Set(['bookmark-filled', 'star-filled', 'stop-solid', 'zap-filled'])

function nodes(name) {
  const file = path.join(LUCIDE, `${name}.js`)
  if (!fs.existsSync(file)) return null
  const src = fs.readFileSync(file, 'utf8')
  if (!src.includes('const __iconNode = ')) return null
  const arr = src.slice(src.indexOf('const __iconNode = ') + 19, src.indexOf('];', src.indexOf('const __iconNode')) + 1)
  return Function(`return ${arr}`)()
}
const attr = o => Object.entries(o).filter(([k]) => k !== 'key').map(([k, v]) => `${k}='${v}'`).join(' ')

// 24-unit grid shown at 16-20px; 1.75 units lands near Claude's 1.25px line.
// 1.65 on the 24 grid draws Claude's 1.25px line at the 18px size most icons use here.
const STROKE = 1.65
const rules = []
const missing = []
for (const n of names) {
  const target = MAP[n] || n
  const ns = nodes(target)
  if (!ns) { missing.push(`${n}->${target}`); continue }
  const fill = FILLED.has(n) ? 'black' : 'none'
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='${fill}' stroke='black' stroke-width='${STROKE}' stroke-linecap='round' stroke-linejoin='round'>${ns.map(([t, a]) => `<${t} ${attr(a)}/>`).join('')}</svg>`
  rules.push(`[data-pixel-icon='${n}']{--cl-icon:url("data:image/svg+xml,${encodeURIComponent(svg).replace(/'/g, '%27')}")}`)
}
// Glyphs drawn to Claude's own shapes where Lucide's differ: the voice button's five
// symmetric bars, and the mic's wider, shorter capsule.
const CUSTOM = {
  'audio-waveform': `<path d='M4 11.45v1.1M8 9v6M12 4v16M16 9v6M20 11.45v1.1'/>`,
  mic: `<rect x='7.75' y='3' width='8.5' height='11.5' rx='4.25'/><path d='M20 10.5a8 8 0 0 1-16 0M12 18.5v2.9'/>`,
}
for (const [n, body] of Object.entries(CUSTOM)) {
  const i = rules.findIndex(r => r.startsWith(`[data-pixel-icon='${n}']`))
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='${STROKE}' stroke-linecap='round' stroke-linejoin='round'>${body}</svg>`
  const rule = `[data-pixel-icon='${n}']{--cl-icon:url("data:image/svg+xml,${encodeURIComponent(svg).replace(/'/g, '%27')}")}`
  if (i >= 0) rules[i] = rule; else rules.push(rule)
}
// Icons Hermes draws outside the pixel set, keyed by their own class.
for (const [cls, target] of [['portal-rail-robot', 'bot']]) {
  const ns = nodes(target)
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='${STROKE}' stroke-linecap='round' stroke-linejoin='round'>${ns.map(([t, a]) => `<${t} ${attr(a)}/>`).join('')}</svg>`
  rules.push(`.${cls}{--cl-icon:url("data:image/svg+xml,${encodeURIComponent(svg).replace(/'/g, '%27')}")}`)
}
if (missing.length) console.error('no Lucide twin:', missing.join(' '))

// The search palette shows each place with the same glyph as the rail, as Claude does.
const urlOf = sel => { const r = rules.find(x => x.startsWith(sel)); return r && r.slice(r.indexOf('{')) }
for (const [value, sel] of [
  ['nav-capabilities', "[data-pixel-icon='plug']"],
  ['nav-connections', "[data-pixel-icon='circle-square']"],
  ['nav-artifacts', "[data-pixel-icon='file']"],
  ['nav-settings', "[data-pixel-icon='settings-cog']"],
  ['nav-messaging', "[data-pixel-icon='message']"],
  ['nav-profiles', '.portal-rail-robot'],
]) {
  const body = urlOf(sel)
  if (body) rules.push(`[data-slot='command-item'][data-value$='${value}'] svg${body}`)
}
const css = `${rules.join('\n')}`
const out = `const ICON_MASKS = \`\n${css}\n\`\n`
const plugin = path.join(HERE, '../desktop/plugin.js')
let src = fs.readFileSync(plugin, 'utf8')
const begin = '/* ICONS:BEGIN (generated by preview/build-icons.mjs) */'
const end = '/* ICONS:END */'
src = src.includes(begin)
  ? src.slice(0, src.indexOf(begin) + begin.length) + '\n' + out + src.slice(src.indexOf(end))
  : src.replace('const customCSS = `', `${begin}\n${out}${end}\n\nconst customCSS = \``)
fs.writeFileSync(plugin, src)
console.log(`${rules.length} icons written, ${missing.length} missing`)
