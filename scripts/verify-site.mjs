#!/usr/bin/env node
// Verify a RiskLantern build or deployment.
// Usage: node scripts/verify-site.mjs <url>
//        node scripts/verify-site.mjs --local
import fs from 'node:fs'
import http from 'node:http'
import os from 'node:os'
import path from 'node:path'
import { createRequire } from 'node:module'
import { execFileSync } from 'node:child_process'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { gzipSync } from 'node:zlib'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const DIST = path.join(ROOT, 'dist')
const CANONICAL = 'https://risklantern.pages.dev/'
const GITHUB = 'https://github.com/gunzaj/RiskLantern'
const LOCALES = ['en', 'de', 'es', 'fr', 'pt', 'it']
const VIEWPORTS = [
  { width: 360, height: 800 },
  { width: 390, height: 844 },
  { width: 1440, height: 900 },
]
const FOOTER = {
  en: 'Verify the source code on GitHub',
  de: 'Quellcode auf GitHub prüfen',
  es: 'Verifica el código fuente en GitHub',
  fr: 'Vérifier le code source sur GitHub',
  pt: 'Verifique o código-fonte no GitHub',
  it: 'Verifica il codice sorgente su GitHub',
}
const MOTION = {
  en: ['Full', 'Subtle', 'Reduced'],
  de: ['Voll', 'Sanft', 'Reduziert'],
  es: ['Completo', 'Sutil', 'Reducido'],
  fr: ['Complète', 'Subtile', 'Réduite'],
  pt: ['Completo', 'Sutil', 'Reduzido'],
  it: ['Completo', 'Leggero', 'Ridotto'],
}
const DEMO = {
  pm: ['some'], email_mfa: ['app'], sms_money: ['no'], updates: ['yes'],
  device_backup: ['partial'], past_incidents: ['breach'], family: ['yes'],
  travel: ['no'], public_profile: ['no'], at_risk: ['no'],
  money_accounts: ['bank', 'broker'], invest_size: ['medium'],
  money_mfa: ['sms'], money_alerts: ['no'], worries: ['banktakeover', 'dataloss'],
}
// Previously corrected spellings remain checked even if the source text regresses.
const KNOWN_BAD = {
  de: 'waermt ungeschuetzt geschuetzt fuer ueber zurueck pruefen geraet geraete geraeten schluessel passwoerter persoenlich koennen oeffentlich oeffne muessen moeglich spaeter bestaetigen bestaetigung aendern naechste naechsten rueckgaengig ausschliesslich schliessen schliesst menue'.split(' '),
  es: 'aplicacion codigo transaccion recuperacion ultima actualizacion operacion sesion contrasenas contrasena navegacion numeros despues conexion pagina telefono rapido'.split(' '),
  fr: 'verifier materiel ecran recuperation reglages derniere reseau deconnectez telechargements immediatement etapes securite securisez reponse probleme apres verification'.split(' '),
  pt: 'codigo voce nao transacao recuperacao versao atualizacao configuracoes permissao seguranca opcoes emergencia'.split(' '),
  it: 'piu cosi perche attivita'.split(' '),
}

const MIME = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json', '.webmanifest': 'application/manifest+json',
  '.woff': 'font/woff', '.woff2': 'font/woff2', '.ttf': 'font/ttf',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif',
  '.gif': 'image/gif', '.ico': 'image/x-icon', '.txt': 'text/plain',
  '.xml': 'application/xml',
}

const results = new Map()
function check(pass, name, ok, detail = '') {
  const key = pass + ' | ' + name
  if (!results.has(key)) results.set(key, { pass, name, count: 0, failures: new Map() })
  const r = results.get(key)
  r.count++
  if (!ok) {
    const message = String(detail || 'failed')
    r.failures.set(message, (r.failures.get(message) || 0) + 1)
  }
  return !!ok
}
const kb = (n) => (n / 1000).toFixed(1) + ' KB'
const errText = (e) => (e && e.cause && e.cause.message ? e.message + ' (' + e.cause.message + ')' : String(e && e.message || e))

async function pool(items, limit, fn) {
  let next = 0
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (next < items.length) {
      const i = next++
      await fn(items[i], i)
    }
  }))
}

function transliterations() {
  const out = Object.fromEntries(LOCALES.map((l) => [l, new Set(KNOWN_BAD[l] || [])]))
  for (const l of LOCALES.slice(1)) {
    const dir = path.join(ROOT, 'src', 'i18n', 'locales', l)
    if (!fs.existsSync(dir)) continue
    const text = fs.readdirSync(dir).filter((f) => f.endsWith('.ts'))
      .map((f) => fs.readFileSync(path.join(dir, f), 'utf8')).join('\n')
    const words = new Set((text.match(/\p{L}+/gu) || []).map((w) => w.toLowerCase()))
    for (const w of words) {
      if (w.length < 4 || /^[a-z]+$/.test(w)) continue
      const ascii = l === 'de'
        ? w.replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
        : w.normalize('NFD').replace(/\p{M}/gu, '')
      if (ascii !== w && !words.has(ascii) && /^[a-z]+$/.test(ascii)) out[l].add(ascii)
    }
  }
  return Object.fromEntries(LOCALES.map((l) => [l, [...new Set([
    ...out.de,
    ...out[l],
  ])]]))
}

// English sentences from the source text. A page in another language must not
// show any of them: that is how an untranslated section is told apart from a
// translated one. Only whole sentences of five words or more count, so a
// product name or a shared word never trips it.
function englishSentences() {
  const files = [
    path.join(ROOT, 'src', 'i18n', 'locales', 'en.ts'),
    ...['questions.ts', 'threats.ts', 'recommendations.ts', 'learn.ts'].map((f) => path.join(ROOT, 'src', 'content', f)),
  ]
  const out = new Set()
  for (const file of files) {
    if (!fs.existsSync(file)) continue
    const text = fs.readFileSync(file, 'utf8')
    for (const m of text.matchAll(/'((?:[^'\\\n]|\\.)*)'|"((?:[^"\\\n]|\\.)*)"/g)) {
      const value = (m[1] ?? m[2]).replace(/\\(['"])/g, '$1').replace(/\{\w+\}/g, '\u0000')
      // Placeholders split a string: each part is checked on its own.
      for (const part of value.split('\u0000')) {
        const sentence = part.trim()
        if (sentence.length >= 40 && sentence.split(/\s+/).length >= 6 && /^[\x20-\x7e\u2018\u2019\u201c\u201d\u2026]+$/.test(sentence)) out.add(sentence)
      }
    }
  }
  return [...out]
}

async function loadPlaywright() {
  const bases = [path.join(ROOT, 'package.json'), path.join(process.cwd(), 'package.json'), '/workspace/risklantern-audit/package.json']
  const globalRoots = new Set([
    ...(process.env.NODE_PATH || '').split(path.delimiter).filter(Boolean),
    path.resolve(path.dirname(process.execPath), '..', 'lib', 'node_modules'),
    '/usr/local/lib/node_modules', '/usr/lib/node_modules', '/usr/lib64/node_modules',
    path.join(os.homedir(), '.local', 'lib', 'node_modules'),
    path.join(os.homedir(), '.npm-global', 'lib', 'node_modules'),
  ])
  try {
    const g = execFileSync('npm', ['root', '-g'], { encoding: 'utf8', timeout: 5000, stdio: ['ignore', 'pipe', 'ignore'] }).trim()
    if (g) globalRoots.add(g)
  } catch { /* npm global discovery is optional */ }

  const tried = []
  const attempt = async (base) => {
    const req = createRequire(base)
    for (const name of ['playwright', 'playwright-core']) {
      try {
        const resolved = req.resolve(name)
        const mod = req(resolved)
        if (mod.chromium) return mod
      } catch { tried.push(base + ' -> ' + name) }
    }
    try {
      const resolved = req.resolve('@playwright/test')
      const mod = req(resolved)
      if (mod.chromium) return mod
    } catch { /* optional test runner */ }
    return null
  }

  // Check local and audit installations first, then global ones.
  for (const base of bases) {
    const mod = await attempt(base)
    if (mod) return mod
  }
  for (const dir of globalRoots) {
    const mod = await attempt(path.join(dir, '_verify-site.js'))
    if (mod) return mod
  }
  throw new Error('Playwright was not found. Install playwright or playwright-core locally, in /workspace/risklantern-audit, or globally. Searched ' + tried.length + ' locations.')
}

function findChrome(chromium) {
  const candidates = [process.env.CHROME_PATH, process.env.CHROMIUM_PATH, process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH]
  try { candidates.push(chromium.executablePath()) } catch { /* browser may not be installed by Playwright */ }
  const names = ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser']
  for (const dir of [...(process.env.PATH || '').split(path.delimiter), '/usr/bin', '/usr/local/bin', '/snap/bin']) {
    for (const n of names) if (dir) candidates.push(path.join(dir, n))
  }
  candidates.push(
    '/opt/google/chrome/chrome',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
  )
  const caches = [process.env.PLAYWRIGHT_BROWSERS_PATH, path.join(os.homedir(), '.cache', 'ms-playwright'), '/ms-playwright']
  for (const cache of caches.filter((c) => c && fs.existsSync(c))) {
    for (const entry of fs.readdirSync(cache).filter((e) => /^chromium/.test(e)).sort().reverse()) {
      for (const sub of ['chrome-linux/chrome', 'chrome-linux64/chrome', 'chrome-linux/headless_shell', 'chrome-linux64/headless_shell', 'chrome-headless-shell-linux64/chrome-headless-shell']) {
        candidates.push(path.join(cache, entry, sub))
      }
    }
  }
  return candidates.find((c) => {
    try { fs.accessSync(c, fs.constants.X_OK); return fs.statSync(c).isFile() } catch { return false }
  })
}

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name)
    return e.isDirectory() ? walk(p) : e.isFile() ? [p] : []
  })
}

async function startLocal() {
  if (!fs.existsSync(path.join(DIST, 'index.html'))) throw new Error('dist/index.html is missing. Run npm run build first.')
  const rules = []
  const hp = path.join(DIST, '_headers')
  if (fs.existsSync(hp)) {
    for (const line of fs.readFileSync(hp, 'utf8').split('\n')) {
      if (!line.trim() || line.trim().startsWith('#')) continue
      if (!/^\s/.test(line)) rules.push({ pattern: line.trim(), headers: {} })
      else if (rules.length) {
        const i = line.indexOf(':')
        if (i > 0) rules.at(-1).headers[line.slice(0, i).trim().toLowerCase()] = line.slice(i + 1).trim()
      }
    }
  }
  const compressed = new Map()
  const server = http.createServer((req, res) => {
    try {
      const pathname = decodeURIComponent(new URL(req.url || '/', 'http://localhost').pathname)
      const file = path.resolve(DIST, '.' + pathname)
      if (file !== DIST && !file.startsWith(DIST + path.sep)) {
        res.writeHead(403); res.end(); return
      }
      let target = pathname.endsWith('/') ? path.join(file, 'index.html') : file
      let status = 200
      if (!fs.existsSync(target) || !fs.statSync(target).isFile()) {
        if (!path.extname(pathname)) target = path.join(DIST, 'index.html')
        else status = 404
      }
      const headers = {}
      for (const rule of rules) {
        const re = new RegExp('^' + rule.pattern.split('*').map((s) => s.replace(/[.+?^$(){}|[\]\\]/g, '\\$&')).join('.*') + '$')
        if (re.test(pathname)) Object.assign(headers, rule.headers)
      }
      if (status === 404) {
        res.writeHead(404, { ...headers, 'content-type': 'text/plain' }); res.end('Not found'); return
      }
      const real = fs.realpathSync(target)
      if (!real.startsWith(fs.realpathSync(DIST) + path.sep)) {
        res.writeHead(403); res.end(); return
      }
      let body = fs.readFileSync(real)
      const ext = path.extname(real)
      headers['content-type'] = MIME[ext] || 'application/octet-stream'
      if (/\b(gzip)\b/.test(req.headers['accept-encoding'] || '') && ['.html', '.css', '.js', '.mjs', '.json', '.svg', '.txt', '.xml', '.webmanifest'].includes(ext)) {
        if (!compressed.has(real)) compressed.set(real, gzipSync(body))
        body = compressed.get(real)
        headers['content-encoding'] = 'gzip'
        headers.vary = 'Accept-Encoding'
      }
      headers['content-length'] = body.length
      res.writeHead(200, headers)
      res.end(req.method === 'HEAD' ? undefined : body)
    } catch (e) {
      if (!res.headersSent) res.writeHead(500)
      res.end(errText(e))
    }
  })
  await new Promise((resolve, reject) => {
    server.once('error', reject)
    server.listen(0, '127.0.0.1', resolve)
  })
  return { server, url: 'http://127.0.0.1:' + server.address().port + '/' }
}

async function get(url) {
  const res = await fetch(url, { redirect: 'manual', signal: AbortSignal.timeout(20000) })
  const body = Buffer.from(await res.arrayBuffer())
  return { status: res.status, headers: res.headers, body }
}

const BAD_HOST_PATH = /\/\.netlify\/scripts\/|\/cdn-cgi\/|rocket-loader/i
function injectedReason(value) {
  if (BAD_HOST_PATH.test(value)) return 'host-injected or platform script path'
  return null
}

export async function main() {
  const started = Date.now()
  const args = process.argv.slice(2)
  if (args.includes('--help') || args.includes('-h')) {
    console.log('Usage: node scripts/verify-site.mjs <url>\n       node scripts/verify-site.mjs --local')
    return
  }
  const local = args.length === 1 && args[0] === '--local'
  if (!local && (args.length !== 1 || args[0].startsWith('-'))) {
    console.error('Usage: node scripts/verify-site.mjs <url>\n       node scripts/verify-site.mjs --local')
    process.exitCode = 2
    return
  }

  let server, browser
  try {
    let base
    if (local) {
      const served = await startLocal()
      server = served.server
      base = new URL(served.url)
    } else {
      base = new URL(args[0])
      if (!['http:', 'https:'].includes(base.protocol)) throw new Error('URL must use http or https.')
      base.hash = ''
    }
    console.log('Verifying ' + base.href + (local ? ' (local dist/)' : ''))
    const initial = await get(base.href)
    check('A', 'Entry page returns HTTP 200', initial.status === 200, base.href + ': HTTP ' + initial.status + (initial.headers.get('location') ? ' -> ' + initial.headers.get('location') : ''))
    if (initial.status !== 200) throw new Error('Entry page returned HTTP ' + initial.status + '.')

    const { chromium } = await loadPlaywright()
    const executablePath = findChrome(chromium)
    const launchOptions = { headless: true }
    if (executablePath) launchOptions.executablePath = executablePath
    // Chrome refuses to start as root without disabling its sandbox.
    if (typeof process.getuid === 'function' && process.getuid() === 0) launchOptions.args = ['--no-sandbox']
    browser = await chromium.launch(launchOptions)
    await runChecks({ browser, base, local, initialHtml: initial.body.toString('utf8'), initialHeaders: initial.headers })
  } catch (e) {
    check('A', 'Verification completed', false, errText(e))
  } finally {
    if (browser) await browser.close().catch(() => {})
    if (server) {
      server.closeAllConnections?.()
      await new Promise((resolve) => server.close(resolve))
    }
  }

  console.log('\nVerification summary')
  let failed = 0, assertions = 0
  for (const r of [...results.values()].sort((a, b) => a.pass.localeCompare(b.pass))) {
    assertions += r.count
    const n = [...r.failures.values()].reduce((a, b) => a + b, 0)
    failed += n
    console.log((n ? 'FAIL' : 'PASS') + '  ' + r.pass + '  ' + r.name + ' (' + (r.count - n) + '/' + r.count + ')')
    if (n) {
      const entries = [...r.failures.entries()]
      for (const [msg, count] of entries.slice(0, 12)) console.log('      ' + msg + (count > 1 ? ' [x' + count + ']' : ''))
      if (entries.length > 12) console.log('      ... and ' + (entries.length - 12) + ' more distinct failures')
    }
  }
  console.log('\n' + (failed ? 'FAILED' : 'PASSED') + ': ' + (assertions - failed) + '/' + assertions + ' assertions passed in ' + ((Date.now() - started) / 1000).toFixed(1) + 's.')
  process.exitCode = failed ? 1 : 0
}

// This function runs inside the browser.
function inspectDocument(options) {
  const issues = []
  const add = (pass, name, message) => issues.push({ pass, name, message })
  const doc = document.documentElement
  const vw = doc.clientWidth
  const vh = window.innerHeight
  const rect = (el) => el.getBoundingClientRect()
  const short = (el) => {
    const cls = typeof el.className === 'string' ? el.className.trim().split(/\s+/).slice(0, 3).join('.') : ''
    const text = (el.textContent || el.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').slice(0, 75)
    return el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (cls ? '.' + cls : '') + (text ? ' "' + text + '"' : '')
  }
  const visible = (el) => {
    if (!el || !el.isConnected) return false
    if (el.closest('[inert], [hidden]')) return false
    const r = rect(el)
    if (r.width <= 0 || r.height <= 0) return false
    if (el.checkVisibility && !el.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true, opacityProperty: true, visibilityProperty: true })) return false
    return true
  }
  const srOnly = (el) => !!el.closest('.sr-only, .visually-hidden')
  const horizontalOutside = (r, box, tol = 1) => r.left < box.left - tol || r.right > box.right + tol
  const outside = (r, box, tol = 1) => horizontalOutside(r, box, tol) || r.top < box.top - tol || r.bottom > box.bottom + tol

  if (doc.scrollWidth > doc.clientWidth) add('A', 'Horizontal overflow', 'document ' + doc.scrollWidth + ' > ' + doc.clientWidth)
  // The root clips horizontal overflow, so also check meaningful content.
  for (const el of document.querySelectorAll('main h1, main h2, main h3, main p, main label, main input:not([type="hidden"]), main select, main textarea')) {
    if (!visible(el) || srOnly(el) || el.closest('[aria-hidden="true"]')) continue
    if (horizontalOutside(rect(el), { left: 0, right: vw })) {
      add('A', 'Horizontal overflow', 'content outside viewport: ' + short(el))
    }
  }

  const scripts = []
  const allScripts = [...document.querySelectorAll('script')].map((s) => ({
    src: s.getAttribute('src'), type: s.getAttribute('type') || '',
    text: s.textContent || '', attrs: [...s.attributes].map((a) => a.name).join(' '),
  }))
  for (const s of [...allScripts, ...(window.__verifySeenScripts || [])]) {
    const key = JSON.stringify(s)
    if (scripts.some((x) => JSON.stringify(x) === key)) continue
    scripts.push(s)
  }
  for (const s of scripts) {
    let problem = null
    const joined = (s.src || '') + ' ' + s.type + ' ' + s.attrs
    if (/\/\.netlify\/scripts\/|\/cdn-cgi\/|rocket-loader|data-cf-beacon/i.test(joined)) problem = 'host-injected script'
    else if (s.src) {
      const u = new URL(s.src, location.href)
      if (u.origin !== location.origin) problem = 'third-party script'
      else if (!/^\/assets\/[\w.-]+\.js$/.test(u.pathname)) problem = 'unexpected same-origin script'
    } else if (s.type !== 'application/ld+json') problem = 'unexpected inline script'
    if (problem) add('A', 'No injected or unexpected scripts', problem + ': ' + (s.src || s.text.slice(0, 100)))
  }

  // Normalize any CSS color (including oklch) to RGBA.
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 1
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  const colors = new Map()
  const rgba = (value) => {
    if (colors.has(value)) return colors.get(value)
    let c = null
    const m = /^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:\s*[,/]\s*([\d.]+))?\s*\)$/.exec(value)
    if (m) c = [Number(m[1]), Number(m[2]), Number(m[3]), m[4] === undefined ? 1 : Number(m[4])]
    else if (ctx && value) {
      ctx.clearRect(0, 0, 1, 1)
      ctx.fillStyle = 'transparent'
      ctx.fillStyle = value
      ctx.fillRect(0, 0, 1, 1)
      const p = ctx.getImageData(0, 0, 1, 1).data
      c = [p[0], p[1], p[2], p[3] / 255]
    }
    colors.set(value, c)
    return c
  }
  const isDark = (c) => c && c[3] >= 0.5 && (0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]) < 100

  if (!matchMedia('(prefers-color-scheme: dark)').matches) add('A', 'Light mode under dark OS preference', 'dark OS preference was not emulated')
  if (doc.getAttribute('data-theme') !== 'light' || doc.classList.contains('dark')) add('A', 'Light mode under dark OS preference', 'document theme is ' + doc.getAttribute('data-theme'))
  for (const el of [doc, document.body]) {
    const c = rgba(getComputedStyle(el).backgroundColor)
    if (isDark(c)) add('A', 'Light mode under dark OS preference', 'dark page background on ' + el.tagName)
  }
  for (const el of document.body.querySelectorAll('*')) {
    if (el instanceof SVGElement && el.tagName.toLowerCase() !== 'svg') continue
    if (!visible(el)) continue
    const r = rect(el)
    if (r.width < 160 || r.height < 80 || r.width * r.height < 16000) continue
    const cs = getComputedStyle(el)
    if (isDark(rgba(cs.backgroundColor))) add('A', 'Light mode under dark OS preference', 'dark background ' + cs.backgroundColor + ' on ' + short(el))
  }

  const titles = new Set()
  for (const el of document.querySelectorAll('.task-title, .risk-title, .risk-side-name, [data-title], [data-risk-title]')) {
    titles.add(el)
    for (const child of el.querySelectorAll('*')) if (!(child instanceof SVGElement)) titles.add(child)
  }
  const textRects = (el) => {
    const out = []
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT)
    while (walker.nextNode()) {
      const n = walker.currentNode
      if (!n.textContent.trim()) continue
      const p = n.parentElement
      if (!p || srOnly(p) || p.closest('svg') || !visible(p)) continue
      const range = document.createRange()
      range.selectNodeContents(n)
      for (const r of range.getClientRects()) if (r.width > 0 && r.height > 0) out.push(r)
    }
    return out
  }
  for (const el of titles) {
    if (!visible(el) || srOnly(el)) continue
    const cs = getComputedStyle(el)
    const clamp = [cs.webkitLineClamp, cs.getPropertyValue('line-clamp')].some((v) => v && v !== 'none' && v !== '')
    const clipping = ['hidden', 'clip'].includes(cs.overflowX) || ['hidden', 'clip'].includes(cs.overflowY)
    if (clamp) add('A', 'Task and risk titles are not truncated', 'line clamp on ' + short(el))
    if (cs.textOverflow === 'ellipsis') add('A', 'Task and risk titles are not truncated', 'text ellipsis on ' + short(el))
    if (el.clientHeight > 0 && el.scrollHeight > el.clientHeight + 1 && (clipping || clamp)) add('A', 'Task and risk titles are not truncated', 'vertical clipping on ' + short(el) + ' ' + el.scrollHeight + ' > ' + el.clientHeight)
    if (el.clientWidth > 0 && el.scrollWidth > el.clientWidth + 1 && (clipping || cs.textOverflow === 'ellipsis')) add('A', 'Task and risk titles are not truncated', 'horizontal clipping on ' + short(el) + ' ' + el.scrollWidth + ' > ' + el.clientWidth)
    for (const pseudo of ['::before', '::after']) {
      const content = getComputedStyle(el, pseudo).content
      if (content && /[…]|\.\.\./.test(content)) add('A', 'Task and risk titles are not truncated', 'ellipsis generated by ' + short(el))
    }
    if (horizontalOutside(rect(el), { left: 0, right: vw })) add('A', 'Task and risk titles are not truncated', 'title outside viewport: ' + short(el))
  }
  for (const el of document.querySelectorAll('.task-title, .risk-title, .risk-side-name, [data-title], [data-risk-title]')) {
    if (!visible(el)) continue
    if (/…|\.\.\.$/.test((el.textContent || '').trim())) add('A', 'Task and risk titles are not truncated', 'ellipsis text in ' + short(el))
    const texts = textRects(el)
    for (let p = el; p && p !== document.body; p = p.parentElement) {
      const cs = getComputedStyle(p)
      const clipX = ['hidden', 'clip'].includes(cs.overflowX)
      const clipY = ['hidden', 'clip'].includes(cs.overflowY)
      if (!clipX && !clipY) continue
      const box = rect(p)
      if (texts.some((r) => (clipX && (r.left < box.left - 2 || r.right > box.right + 2)) || (clipY && (r.top < box.top - 3 || r.bottom > box.bottom + 3)))) {
        add('A', 'Task and risk titles are not truncated', 'title clipped by ' + short(p) + ': ' + short(el))
        break
      }
    }
  }

  const checkContent = (el, pass, name) => {
    const box = rect(el)
    // Ignore overflow caused only by decorative pseudo-elements (expanded
    // checkbox hit areas and card glows). Text and child element bounds below
    // are always checked.
    if (el.clientWidth > 0 && el.scrollWidth > el.clientWidth + 1) {
      const decorative = ['::before', '::after'].some((pseudo) => {
        const cs = getComputedStyle(el, pseudo)
        return cs.content !== 'none' && cs.content !== 'normal' && ['absolute', 'fixed'].includes(cs.position)
      })
      if (!decorative) add(pass, name, 'scroll width ' + el.scrollWidth + ' > ' + el.clientWidth + ': ' + short(el))
    }
    if (textRects(el).some((r) => outside(r, box, 2))) add(pass, name, 'text outside bounds: ' + short(el))
    for (const child of el.querySelectorAll('*')) {
      if (child.ownerSVGElement) continue
      if (!visible(child) || srOnly(child)) continue
      if (outside(rect(child), box, 1.5)) {
        add(pass, name, 'child outside bounds: ' + short(el) + ' -> ' + short(child))
        break
      }
    }
  }
  const contain = (el, container, pass, name) => {
    if (!container || container === document.body || container === document.documentElement) return
    const cs = getComputedStyle(container)
    if (cs.display === 'contents' || cs.display === 'inline') return
    const box = rect(container)
    if (box.width <= 0 || box.height <= 0) return
    if (horizontalOutside(rect(el), box, 1.5)) add(pass, name, 'outside container ' + short(container) + ': ' + short(el))
  }

  for (const header of document.querySelectorAll('header')) {
    if (!visible(header)) continue
    if (horizontalOutside(rect(header), { left: 0, right: vw })) add('A', 'Header controls stay within bounds', 'header outside viewport: ' + short(header))
    for (const el of header.querySelectorAll('a, button, select, input, [role="button"]')) {
      if (!visible(el)) continue
      if (horizontalOutside(rect(el), { left: 0, right: vw })) add('A', 'Header controls stay within bounds', 'outside viewport: ' + short(el))
      const box = rect(header), r = rect(el)
      if (outside(r, box, 1.5)) add('A', 'Header controls stay within bounds', 'outside header: ' + short(el))
      checkContent(el, 'A', 'Header controls stay within bounds')
    }
  }

  for (const el of document.querySelectorAll('button, [role="button"], a.btn, .btn, .toggle-pill, .cat-pill, .pill, .risk-status-pill')) {
    if (!visible(el) || srOnly(el)) continue
    if (el.closest('.is-leaving')) continue
    if (horizontalOutside(rect(el), { left: 0, right: vw })) add('A', 'Buttons and pills stay within bounds', 'outside viewport: ' + short(el))
    checkContent(el, 'A', 'Buttons and pills stay within bounds')
    if (getComputedStyle(el).position !== 'fixed') {
      let parent = el.parentElement
      while (parent && ['contents'].includes(getComputedStyle(parent).display)) parent = parent.parentElement
      // Task checkboxes intentionally extend into the row's left padding to
      // provide a larger tap target.
      if (parent && el.matches('.task-check')) parent = el.closest('.task-row') || parent
      else if (parent && el.closest('.task-sheet-head')) parent = el.closest('.task-sheet-head')
      contain(el, parent, 'A', 'Buttons and pills stay within bounds')
    }
  }

  for (const toast of document.querySelectorAll('.toast[data-open="true"], [data-toast]')) {
    if (!visible(toast)) continue
    const r = rect(toast)
    if (outside(r, { left: 0, top: 0, right: vw, bottom: vh }, 0.5)) add('A', 'Undo toasts stay within bounds', 'toast outside viewport: ' + JSON.stringify({ left: r.left, right: r.right, top: r.top, bottom: r.bottom, vw, vh }))
    checkContent(toast, 'A', 'Undo toasts stay within bounds')
    contain(toast, toast.parentElement, 'A', 'Undo toasts stay within bounds')
  }

  for (const sheet of document.querySelectorAll('.task-sheet.is-open, [role="dialog"][aria-modal="true"]')) {
    if (!visible(sheet)) continue
    if (horizontalOutside(rect(sheet), { left: 0, right: vw })) add('A', 'Buttons and pills stay within bounds', 'dialog outside viewport: ' + short(sheet))
  }

  if (vw < 640) {
    const targets = new Set(document.querySelectorAll('.task-check, [role="checkbox"], input[type="checkbox"], .btn-primary, footer a[href="https://github.com/gunzaj/RiskLantern"]'))
    for (let el of targets) {
      if (el.matches('input[type="checkbox"]')) {
        const label = el.labels && el.labels[0]
        if (label && visible(label)) {
          const lr = rect(label)
          if (lr.width >= 43.9 && lr.height >= 43.9) continue
          if (!visible(el)) el = label
        }
      }
      if (!visible(el) || el.closest('.is-leaving')) continue
      const r = rect(el)
      if (r.width < 43.9 || r.height < 43.9) add('A', 'Mobile tap targets are at least 44x44', short(el) + ' is ' + r.width.toFixed(1) + 'x' + r.height.toFixed(1))
    }
    for (const bar of document.querySelectorAll('[data-mobile-arc-bar]')) {
      if (!visible(bar)) continue
      for (const item of bar.querySelectorAll('.mobile-arc-meta, .mobile-arc-meta-item')) {
        if (outside(rect(item), rect(bar), 1.5) || item.scrollWidth > item.clientWidth + 1 && getComputedStyle(item).display !== 'inline') {
          add('C', 'Mobile score bar text stays within bounds', short(item))
        }
      }
    }
    for (const row of document.querySelectorAll('.task-list > .task-row:first-child, .task-list > .task-row:last-child')) {
      if (!visible(row)) continue
      const cs = getComputedStyle(row)
      const rounded = parseFloat(cs.borderTopLeftRadius) > 0 || parseFloat(cs.borderBottomLeftRadius) > 0
      const left = rgba(cs.borderLeftColor)
      if (rounded && parseFloat(cs.borderLeftWidth) >= 2 && left && left[3] > 0.1) {
        add('C', 'Mobile task accents are straight', 'curved left border on ' + short(row))
      }
    }
  }

  let knobs = 0
  for (const knob of document.querySelectorAll('.score-arc-knob')) {
    if (!visible(knob)) continue
    knobs++
    const r = rect(knob)
    const svg = knob.ownerSVGElement
    const score = svg ? svg.getAttribute('aria-valuenow') : '?'
    if (Math.abs(r.width - r.height) > 1.5) add('C', 'Score arc knobs are circular and on the arc', 'knob ' + r.width.toFixed(2) + 'x' + r.height.toFixed(2) + ' at score ' + score)
    const cx = Number(knob.getAttribute('cx')), cy = Number(knob.getAttribute('cy'))
    if (Math.abs(Math.hypot(cx - 120, cy - 128) - 90) > 1 || cy > 129) add('C', 'Score arc knobs are circular and on the arc', 'knob off arc at score ' + score)
  }

  const rendered = document.body.innerText || ''
  if (rendered.includes('\u2014')) {
    const i = rendered.indexOf('\u2014')
    add('C', 'No em-dashes in rendered UI', rendered.slice(Math.max(0, i - 45), i + 45).replace(/\s+/g, ' '))
  }
  const bad = new Set(options.badWords)
  const clean = rendered.replace(/https?:\/\/\S+/g, ' ')
  const found = new Set()
  for (const w of clean.match(/\p{L}+/gu) || []) {
    const lower = w.toLowerCase()
    if (bad.has(lower)) found.add(w)
  }
  for (const w of found) add('C', 'Correct umlauts and accented text', 'ASCII transliteration "' + w + '"')

  const motionControls = document.querySelectorAll('[data-motion-toggle], [data-motion-control], .motion-control, .motion-toggle, [class*="motion-control"], [class*="motion-toggle"]')
  for (const el of motionControls) {
    if (visible(el)) add('C', 'Motion toggle is absent', short(el))
  }
  const motionLabels = new Set(Object.values(options.motion).flatMap((x) => x).map((x) => x.toLowerCase()))
  for (const el of document.querySelectorAll('button, [role="button"], [role="radio"], [role="switch"], option, label, select')) {
    const label = ((el.textContent || '') + ' ' + (el.getAttribute('aria-label') || '')).trim().toLowerCase()
    if (el.tagName === 'SELECT' || /motion|bewegung|movimiento|movimento|animation/.test(el.getAttribute('aria-label') || '')) {
      if (/motion|bewegung|movimiento|movimento|animation/.test(label) && (el.tagName !== 'OPTION' || visible(el.parentElement))) {
        if (visible(el) || el.tagName === 'OPTION' && visible(el.parentElement)) add('C', 'Motion toggle is absent', short(el))
      }
    }
    const individual = (el.textContent || el.getAttribute('aria-label') || '').trim().toLowerCase()
    if (motionLabels.has(individual) && visible(el)) {
      const parent = el.parentElement
      const groupText = parent ? (parent.textContent || '').toLowerCase() : ''
      if (Object.values(options.motion).some((set) => set.filter((x) => groupText.includes(x.toLowerCase())).length >= 2)) {
        add('C', 'Motion toggle is absent', short(parent))
      }
    }
  }

  const links = [...document.querySelectorAll('a[href]')].map((a) => a.href)
  const images = new Set()
  for (const el of document.querySelectorAll('img, source, link[rel="preload"][as="image"]')) {
    for (const attr of ['src', 'href', 'srcset']) {
      const value = el.getAttribute(attr)
      if (!value) continue
      const values = attr === 'srcset' ? value.split(',').map((s) => s.trim().split(/\s+/)[0]) : [value]
      for (const v of values) if (v) images.add(new URL(v, location.href).href)
    }
  }
  for (const entry of performance.getEntriesByType('resource')) {
    if (/\.(webp|avif)(?:[?#]|$)/i.test(entry.name)) images.add(entry.name)
  }
  return { issues: [...new Map(issues.map((i) => [i.pass + i.name + i.message, i])).values()], links, images: [...images], knobs, lang: doc.lang }
}

function metadata(docUrl) {
  // Executed in the browser against the current document or a parsed HTML string.
  const read = (d) => ({
    schemes: [...d.querySelectorAll('meta[name="color-scheme"]')].map((m) => m.getAttribute('content') || ''),
    themes: [...d.querySelectorAll('meta[name="theme-color"]')].map((m) => ({
      content: m.getAttribute('content') || '', media: m.getAttribute('media') || '',
    })),
    canonical: [...d.querySelectorAll('link[rel="canonical"]')].map((m) => m.getAttribute('href') || ''),
    ogUrl: [...d.querySelectorAll('meta[property="og:url"]')].map((m) => m.getAttribute('content') || ''),
    ogImage: [...d.querySelectorAll('meta[property="og:image"]')].map((m) => m.getAttribute('content') || ''),
    twitterImage: [...d.querySelectorAll('meta[name="twitter:image"]')].map((m) => m.getAttribute('content') || ''),
    scripts: [...d.querySelectorAll('script')].map((s) => ({
      src: s.getAttribute('src'), type: s.getAttribute('type') || '',
      text: s.getAttribute('src') ? '' : (s.textContent || ''),
      attrs: [...s.attributes].map((a) => a.name).join(' '),
    })),
    preloads: [...d.querySelectorAll('link[rel="modulepreload"]')].map((l) => l.getAttribute('href') || ''),
    images: [...d.querySelectorAll('img[src], source[srcset]')].flatMap((el) => {
      const out = []
      if (el.getAttribute('src')) out.push(el.getAttribute('src'))
      if (el.getAttribute('srcset')) out.push(...el.getAttribute('srcset').split(',').map((s) => s.trim().split(/\s+/)[0]))
      return out
    }),
  })
  return read(typeof docUrl === 'string' ? new DOMParser().parseFromString(docUrl, 'text/html') : document)
}

function cssLight(color) {
  let c = color.trim().toLowerCase()
  if (c === 'white') return true
  let m = /^#([\da-f]{3})$/.exec(c)
  if (m) c = '#' + [...m[1]].map((x) => x + x).join('')
  m = /^#([\da-f]{6})(?:[\da-f]{2})?$/.exec(c)
  if (m) {
    const n = parseInt(m[1], 16)
    return (0.2126 * (n >> 16) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255)) >= 160
  }
  m = /^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/.exec(c)
  if (m) return 0.2126 * Number(m[1]) + 0.7152 * Number(m[2]) + 0.0722 * Number(m[3]) >= 160
  return false
}

async function runChecks({ browser, base, local, initialHtml, initialHeaders }) {
  const origin = base.origin
  const badWords = transliterations()
  const english = englishSentences()
  const links = new Map()
  const images = new Set()
  const initialScripts = Object.fromEntries(LOCALES.map((l) => [l, new Set()]))
  const assetCache = new Map()
  const fetchAsset = (url) => {
    if (!assetCache.has(url)) assetCache.set(url, get(url))
    return assetCache.get(url)
  }
  const counters = { console: 0, page: 0, hydration: 0, external: 0 }
  const urlFor = (hash) => {
    const u = new URL(base.href)
    u.hash = hash
    return u.href
  }
  const savedPlanUrl = (state) => {
    const u = new URL(base.href)
    u.searchParams.set('__verify', state)
    u.hash = '#/plan'
    return u.href
  }
  const collect = (data) => {
    for (const href of data.links || []) {
      try {
        const u = new URL(href, base)
        if (!['http:', 'https:'].includes(u.protocol)) continue
        if (u.origin !== origin) continue
        // Restore the original query string if this link inherited a query
        // used only to reload saved-plan states during verification.
        if (u.searchParams.has('__verify')) {
          if (base.searchParams.has('__verify')) u.searchParams.set('__verify', base.searchParams.get('__verify'))
          else u.searchParams.delete('__verify')
          if (!u.search && !base.search) u.search = ''
        }
        links.set(u.href, true)
      } catch { /* ignore invalid links */ }
    }
    for (const src of data.images || []) {
      if (/\.(webp|avif)(?:[?#]|$)/i.test(src)) images.add(src)
    }
  }

  async function openContext(lang, viewport, onScript) {
    const mobile = viewport.width < 640
    const context = await browser.newContext({
      viewport, colorScheme: 'dark', isMobile: mobile, hasTouch: mobile,
      deviceScaleFactor: 1, serviceWorkers: 'block',
      locale: lang === 'pt' ? 'pt-BR' : lang,
    })
    const label = lang + ' ' + viewport.width + 'px'
    const stats = { console: [], page: [], hydration: [], external: [], injected: [], http: [] }
    await context.addInitScript((l) => {
      try {
        localStorage.setItem('risklantern.lang', l)
        localStorage.setItem('risklantern.theme', 'dark')
      } catch { /* storage unavailable */ }
      window.__verifySeenScripts = []
      const remember = (node) => {
        if (!(node instanceof Element)) return
        const list = node.matches('script') ? [node] : [...node.querySelectorAll('script')]
        for (const s of list) {
          window.__verifySeenScripts.push({
            src: s.getAttribute('src'), type: s.getAttribute('type') || '',
            text: s.getAttribute('src') ? '' : (s.textContent || '').slice(0, 200),
            attrs: [...s.attributes].map((a) => a.name).join(' '),
          })
        }
      }
      new MutationObserver((records) => {
        for (const r of records) for (const n of r.addedNodes) remember(n)
      }).observe(document, { childList: true, subtree: true })
    }, lang)

    const page = await context.newPage()
    page.setDefaultTimeout(12000)
    page.on('console', (m) => {
      const text = m.text()
      if (/hydration|did not match.*server|server rendered HTML|Minified React error #(418|423|425)/i.test(text)) {
        stats.hydration.push(text); counters.hydration++
      }
      if (m.type() === 'error') { stats.console.push(text); counters.console++ }
    })
    page.on('pageerror', (e) => {
      stats.page.push(e.message); counters.page++
      if (/hydration|#418|#423|#425/i.test(e.message)) { stats.hydration.push(e.message); counters.hydration++ }
    })
    page.on('request', (req) => {
      const value = req.url()
      let u
      try { u = new URL(value) } catch { return }
      if (['data:', 'blob:', 'about:'].includes(u.protocol)) return
      if (u.origin !== origin) { stats.external.push(value); counters.external++ }
      if (injectedReason(value) && (req.resourceType() === 'script' || /rocket-loader/i.test(value))) stats.injected.push(value)
      if (req.resourceType() === 'script' && onScript) onScript(value)
      if (req.resourceType() === 'image' && /\.(webp|avif)(?:[?#]|$)/i.test(value)) images.add(value)
    })
    page.on('websocket', (ws) => {
      try {
        const u = new URL(ws.url())
        const expected = base.protocol === 'https:' ? 'wss:' : 'ws:'
        if (u.host !== base.host || u.protocol !== expected) { stats.external.push(ws.url()); counters.external++ }
      } catch { stats.external.push(ws.url()); counters.external++ }
    })
    page.on('response', (res) => {
      if (res.status() >= 400) stats.http.push('HTTP ' + res.status() + ' ' + res.url())
      if (res.request().resourceType() === 'image' && /image\/(webp|avif)/i.test(res.headers()['content-type'] || '')) images.add(res.url())
    })
    await context.route('**/*', async (route) => {
      const u = new URL(route.request().url())
      if (['http:', 'https:'].includes(u.protocol) && u.origin !== origin) await route.abort('blockedbyclient')
      else await route.continue()
    })

    const close = async () => {
      for (const [key, name] of [
        ['console', 'Zero console errors'], ['page', 'Zero uncaught page errors'],
        ['hydration', 'Zero React hydration errors'], ['external', 'Zero external requests'],
        ['injected', 'No injected or unexpected scripts'], ['http', 'Browser resources load successfully'],
      ]) {
        check('A', name, stats[key].length === 0, label + ': ' + [...new Set(stats[key])].join(' | '))
      }
      await context.close()
    }
    return { context, page, close, label, stats }
  }

  async function settle(page, lang) {
    await page.waitForFunction((l) => {
      return document.documentElement.lang.startsWith(l) &&
        !!document.querySelector('main') &&
        !document.querySelector('main[aria-busy="true"], #root [aria-busy="true"]:empty') &&
        !document.querySelector('.task-row.is-leaving')
    }, lang)
    await page.evaluate(async () => {
      await document.fonts.ready
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))
      for (const animation of document.getAnimations()) {
        try {
          const timing = animation.effect && animation.effect.getComputedTiming()
          if (timing && Number.isFinite(timing.endTime)) animation.finish()
        } catch { /* animation may have been cancelled */ }
      }
      await new Promise((r) => requestAnimationFrame(r))
    })
  }

  async function navigate(page, lang, route) {
    const hash = '#/' + route.replace(/^\//, '')
    await page.evaluate((h) => { window.location.hash = h }, hash)
    await page.waitForTimeout(80)
    await settle(page, lang)
  }

  function verifyMeta(meta, label) {
    check('C', 'Light-only head metadata', meta.schemes.length > 0 && meta.schemes.every((s) => s.trim().toLowerCase() === 'light'), label + ': color-scheme = ' + JSON.stringify(meta.schemes))
    check('C', 'Light-only head metadata', meta.themes.length > 0 && meta.themes.every((t) => cssLight(t.content) && !/dark/i.test(t.media)), label + ': theme-color = ' + JSON.stringify(meta.themes))
    const one = (arr, expected) => arr.length === 1 && arr[0] === expected
    check('C', 'Canonical and social metadata URLs',
      one(meta.canonical, CANONICAL) && one(meta.ogUrl, CANONICAL) && one(meta.ogImage, CANONICAL + 'og.png') &&
      meta.twitterImage.every((v) => v.startsWith(CANONICAL)),
      label + ': ' + JSON.stringify({ canonical: meta.canonical, ogUrl: meta.ogUrl, ogImage: meta.ogImage }))
    for (const s of meta.scripts) {
      let problem = ''
      const attrs = (s.src || '') + ' ' + s.type + ' ' + s.attrs
      if (/\/\.netlify\/scripts\/|\/cdn-cgi\/|rocket-loader|data-cf-beacon/i.test(attrs)) problem = 'host-injected script'
      else if (s.src) {
        const u = new URL(s.src, base)
        if (u.origin !== origin) problem = 'third-party script'
        else if (!/^\/assets\/[\w.-]+\.js$/.test(u.pathname)) problem = 'unexpected same-origin script'
      } else if (s.type !== 'application/ld+json') problem = 'unexpected inline script'
      if (problem) check('A', 'No injected or unexpected scripts', false, label + ': ' + problem + ' ' + (s.src || s.text.slice(0, 100)))
    }
  }

  async function inspect(page, lang, label) {
    await settle(page, lang)
    const data = await page.evaluate(inspectDocument, { badWords: badWords[lang], motion: MOTION })
    collect(data)
    check('C', 'Requested locale is rendered', data.lang.split('-')[0] === lang, label + ': rendered ' + data.lang)
    if (lang !== 'en') {
      const leftovers = await page.evaluate((sentences) => {
        const text = document.body.innerText.replace(/\s+/g, ' ')
        return sentences.filter((s) => text.includes(s)).slice(0, 2)
      }, english)
      check('C', 'No untranslated English text', leftovers.length === 0, label + ': ' + leftovers.map((s) => JSON.stringify(s.slice(0, 70))).join(' | '))
    }
    const categories = [
      ['A', 'Horizontal overflow'], ['A', 'No injected or unexpected scripts'],
      ['A', 'Light mode under dark OS preference'], ['A', 'Task and risk titles are not truncated'],
      ['A', 'Header controls stay within bounds'], ['A', 'Buttons and pills stay within bounds'],
      ['A', 'Undo toasts stay within bounds'], ['A', 'Mobile tap targets are at least 44x44'],
      ['C', 'Mobile score bar text stays within bounds'], ['C', 'Mobile task accents are straight'],
      ['C', 'Score arc knobs are circular and on the arc'], ['C', 'No em-dashes in rendered UI'],
      ['C', 'Correct umlauts and accented text'], ['C', 'Motion toggle is absent'],
    ]
    for (const [pass, name] of categories) {
      const failures = data.issues.filter((i) => i.pass === pass && i.name === name)
      if (!failures.length) check(pass, name, true)
      else for (const f of failures) check(pass, name, false, label + ': ' + f.message)
    }
    return data
  }

  // Measure performance before starting parallel browser work.
  console.log('Measuring mobile landing performance on Fast 4G...')
  const perf = await openContext('en', VIEWPORTS[0], (u) => initialScripts.en.add(u))
  try {
    await perf.context.addInitScript(() => {
      window.__verifyLcp = 0
      try {
        new PerformanceObserver((list) => {
          for (const e of list.getEntries()) window.__verifyLcp = e.startTime
        }).observe({ type: 'largest-contentful-paint', buffered: true })
      } catch { /* reported below if no measurement is available */ }
    })
    const cdp = await perf.context.newCDPSession(perf.page)
    await cdp.send('Network.enable')
    await cdp.send('Network.setCacheDisabled', { cacheDisabled: true })
    await cdp.send('Network.emulateNetworkConditions', {
      offline: false,
      latency: 60 * 2.75,
      downloadThroughput: 9 * 1000 * 1000 / 8 * 0.9,
      uploadThroughput: 1.5 * 1000 * 1000 / 8 * 0.9,
    })
    await perf.page.goto(urlFor('#/'), { waitUntil: 'load', timeout: 30000 })
    await perf.page.waitForSelector('main', { timeout: 15000 })
    await perf.page.waitForTimeout(700)
    const lcp = await perf.page.evaluate(() => window.__verifyLcp)
    check('A', 'Mobile LCP under 2.5s on Fast 4G', lcp > 0 && lcp < 2500, 'LCP was ' + Math.round(lcp) + 'ms')
    console.log('  Mobile LCP (360x800, en): ' + (lcp ? Math.round(lcp) + 'ms' : 'not measured'))
    const raw = await perf.page.evaluate(metadata, initialHtml)
    verifyMeta(raw, 'served HTML')
    for (const src of raw.images) if (/\.(webp|avif)(?:[?#]|$)/i.test(src)) images.add(new URL(src, base).href)
    for (const src of [...raw.ogImage, ...raw.twitterImage]) {
      if (/\.(webp|avif)(?:[?#]|$)/i.test(src)) {
        const u = new URL(src, base)
        images.add(u.origin === new URL(CANONICAL).origin ? new URL(u.pathname + u.search, origin).href : u.href)
      }
    }
    for (const src of [...raw.scripts.filter((s) => s.src).map((s) => s.src), ...raw.preloads]) {
      initialScripts.en.add(new URL(src, base).href)
    }
  } finally {
    await perf.close()
  }

  // ── Accessibility: an automated WCAG scan of every screen ────────────────
  // Run in English at a phone and a desktop width. The scanner is evaluated in
  // the page from here, so the site's own script policy stays untouched.
  const scanAccessibility = async () => {
    let source
    try {
      source = fs.readFileSync(createRequire(path.join(ROOT, 'package.json')).resolve('axe-core/axe.min.js'), 'utf8')
    } catch {
      check('C', 'Accessibility scan finds no violations', false, 'axe-core is not installed (run npm ci)')
      return
    }
    const STORY_PLAN = {
      ...DEMO, money_accounts: ['bank', 'crypto'], crypto_holdings: ['small'], crypto_where: ['hot'], backup: ['multi'],
      seed_handling: ['typed'], seed_where: ['site'], verify: ['computer'], past_incidents: ['hacked'], incident_recent: ['hacked'],
    }
    for (const viewport of [VIEWPORTS[1], VIEWPORTS[2]]) {
      const session = await openContext('en', viewport, () => {})
      const { page, label } = session
      try {
        await page.goto(urlFor('#/'), { waitUntil: 'load', timeout: 30000 })
        await settle(page, 'en')
        const scan = async (name, route, prepare) => {
          if (route !== null) await navigate(page, 'en', route)
          if (prepare) await prepare()
          await settle(page, 'en')
          await page.evaluate(source)
          const found = await page.evaluate(async () => {
            const result = await window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'best-practice'] })
            return result.violations.map((v) => v.id + ' (' + v.impact + ', ' + v.nodes.length + 'x): ' + v.nodes[0].target.join(' ').slice(0, 80))
          })
          check('C', 'Accessibility scan finds no violations', found.length === 0, label + ' ' + name + ': ' + found.join(' | '))
        }
        const openAll = () => page.evaluate(() => { for (const d of document.querySelectorAll('details')) d.open = true })
        await scan('landing', null)
        await scan('assessment', 'assessment', () => page.waitForSelector('main [role="radio"], main [role="checkbox"]'))
        await scan('sample plan', 'sample', async () => { await page.waitForSelector('button.task-title'); await openAll() })
        await scan('learn', 'learn')
        await scan('help', 'help', openAll)
        await scan('story without a plan', 'whatif', () => page.waitForSelector('[data-story="true"]'))
        await page.evaluate((answers) => localStorage.setItem('risklantern.v1', JSON.stringify({ version: 2, answers, done: {}, createdAt: Date.now() - 100 * 864e5 })), STORY_PLAN)
        await page.goto(savedPlanUrl('a11y'), { waitUntil: 'load' })
        await settle(page, 'en')
        await scan('plan with urgent steps', null, async () => { await page.waitForSelector('.task-check'); await openAll() })
        await scan('plan with a task open', null, async () => {
          await page.locator('button.task-title:visible').first().click()
          await page.waitForSelector('.task-sheet.is-open')
        })
        await scan('answers', 'answers', () => page.waitForSelector('.ans-q'))
        await scan('check-up', 'checkup', async () => {
          await page.waitForSelector('[data-checkup-topic]')
          await page.locator('[data-checkup-choice="changed"]').click()
        })
        await scan('story', 'whatif', async () => {
          await page.waitForSelector('[data-story="true"]')
          await page.locator('[data-lock="no"]').click()
          for (let i = 0; i < 5; i++) await page.locator('[data-story-next="true"]').click()
          await page.waitForSelector('[data-story-end="true"]')
        })
        // Keyboard: nothing that can take focus is invisible.
        await page.goto(savedPlanUrl('a11y-keys'), { waitUntil: 'load' })
        await settle(page, 'en')
        await page.waitForSelector('.task-check')
        const hiddenStops = await page.evaluate(() => [...document.querySelectorAll('main summary, main button, main a[href]')]
          .filter((el) => el.tabIndex >= 0 && el.checkVisibility({ contentVisibilityAuto: true, visibilityProperty: true }))
          .filter((el) => { const r = el.getBoundingClientRect(); return r.width < 8 || r.height < 8 })
          .map((el) => el.tagName + '.' + String(el.className).slice(0, 40)))
        check('C', 'No invisible keyboard stops on the plan', hiddenStops.length === 0, label + ': ' + hiddenStops.join(' | '))
      } catch (e) {
        check('C', 'Accessibility scan finds no violations', false, label + ': ' + errText(e).split('\n')[0])
      } finally {
        await session.close()
      }
    }
  }
  console.log('Scanning accessibility...')
  await scanAccessibility()

  const cases = LOCALES.flatMap((lang) => VIEWPORTS.map((viewport) => ({ lang, viewport })))
  console.log('Checking ' + cases.length + ' locale and viewport combinations...')
  await pool(cases, 4, async ({ lang, viewport }) => {
    let loadingInitial = true
    const session = await openContext(lang, viewport, (u) => {
      if (loadingInitial) initialScripts[lang].add(u)
    })
    const { page, label } = session
    let stage = 'landing'
    try {
      await page.goto(urlFor('#/'), { waitUntil: 'load', timeout: 30000 })
      await settle(page, lang)
      loadingInitial = false
      await inspect(page, lang, label + ' landing')
      const footer = await page.evaluate((href) => {
        const a = [...document.querySelectorAll('footer a[href]')].find((el) => el.href === href)
        if (!a) return null
        const copy = a.cloneNode(true)
        for (const hidden of copy.querySelectorAll('.sr-only, .visually-hidden')) hidden.remove()
        return { text: (copy.textContent || '').trim().replace(/\s+/g, ' '), visible: a.getBoundingClientRect().width > 0 }
      }, GITHUB)
      check('C', 'Localized footer GitHub link', !!footer && footer.visible && footer.text === FOOTER[lang], label + ': ' + JSON.stringify(footer))
      verifyMeta(await page.evaluate(metadata, null), label)
      const storyLink = await page.locator('[data-landing-story="true"]').evaluateAll((els) => els.map((el) => ({ href: el.getAttribute('href'), shown: el.getBoundingClientRect().width > 0 })))
      const hero = await page.evaluate(() => ({
        inHero: document.querySelectorAll('.land-hero a, .land-hero button.link').length,
        more: [...document.querySelectorAll('[data-landing-more] a, [data-landing-more] button')].length,
      }))
      check('C', 'Landing hero keeps to the main button and the sample', hero.inHero <= 3 && hero.more === 3, label + ': ' + JSON.stringify(hero))
      check('C', 'The what-if story can be found from the landing page', storyLink.length === 1 && storyLink[0].shown && /#\/whatif$/.test(storyLink[0].href || ''), label + ': ' + JSON.stringify(storyLink))

      stage = 'assessment'
      await navigate(page, lang, 'assessment')
      await page.waitForFunction(() => location.hash.startsWith('#/assessment') && !!document.querySelector('main input, main [role="radio"], main [role="checkbox"], main button'))
      await inspect(page, lang, label + ' assessment')

      stage = 'sample plan'
      await navigate(page, lang, 'sample')
      await page.waitForSelector('button.task-title')
      await inspect(page, lang, label + ' plan')

      const knobSelector = viewport.width < 960 ? '[data-mobile-arc-bar] .score-arc-knob' : '[data-desktop-arc-panel] .score-arc-knob'
      const requireKnob = async (state) => {
        const k = page.locator(knobSelector).first()
        const ok = await k.count() > 0 && await k.isVisible()
        check('C', 'Score arc knobs are circular and on the arc', ok, label + ' ' + state + ': missing ' + knobSelector)
        if (ok) {
          const d = await k.evaluate((el) => {
            const r = el.getBoundingClientRect()
            return { w: r.width, h: r.height, score: Number(el.ownerSVGElement.getAttribute('aria-valuenow')) }
          })
          check('C', 'Score arc knobs are circular and on the arc', d.w > 0 && Math.abs(d.w - d.h) <= 1.5, label + ' ' + state + ': ' + JSON.stringify(d))
          return d.score
        }
        return null
      }
      const initialScore = await requireKnob('initial score')

      stage = 'undo toast'
      const task = page.locator('.task-check[aria-checked="false"]').first()
      const taskId = await task.getAttribute('data-check')
      await task.click()
      await page.waitForSelector('.toast[data-open="true"] .toast-action', { state: 'visible' })
      check('A', 'Undo toasts stay within bounds', true)
      await inspect(page, lang, label + ' undo toast')
      const changedScore = await requireKnob('after completing a task')
      check('C', 'Score arc knobs are circular and on the arc', initialScore !== null && changedScore !== null && changedScore !== initialScore, label + ': score did not change (' + initialScore + ' -> ' + changedScore + ')')

      stage = 'task details'
      await page.locator('button.task-title:visible').first().click()
      await page.waitForSelector('.task-sheet.is-open')
      await settle(page, lang)
      const prompt = page.locator('.task-sheet.is-open section.no-print').filter({ has: page.locator('pre') })
      const hasPrompt = await prompt.count() > 0
      check('A', 'Task detail AI button is present', hasPrompt, label + ': AI prompt section missing for task ' + taskId)
      if (hasPrompt) {
        await prompt.first().locator('button').first().scrollIntoViewIfNeeded()
        check('A', 'Task detail AI button is present', await prompt.first().locator('button').first().isVisible(), label + ': AI copy button hidden')
      }
      await inspect(page, lang, label + ' task details')
      await page.keyboard.press('Escape')
      if (await page.locator('.task-sheet.is-open').count()) {
        await page.locator('.task-sheet.is-open .task-sheet-head button').first().click()
      }
      await page.waitForSelector('.task-sheet.is-open', { state: 'detached' }).catch(async () => {})
      if (await page.locator('.task-sheet.is-open').count()) throw new Error('Task detail sheet did not close')

      stage = 'risks'
      const riskCount = await page.locator('details.risk').count()
      check('A', 'Task and risk titles are not truncated', riskCount > 0, label + ': no risk titles found')
      await page.evaluate(() => { for (const d of document.querySelectorAll('details.risk')) d.open = true })
      await inspect(page, lang, label + ' expanded risks')

      // ── Release 1 regressions: a plan people can trust ──────────────────
      stage = 'plan layout'
      await page.evaluate(() => window.scrollTo(0, 0))
      const layout = await page.evaluate(() => {
        const top = (sel) => {
          const el = document.querySelector(sel)
          if (!el) return null
          const r = el.getBoundingClientRect()
          return r.width > 0 ? { top: r.top + scrollY, bottom: r.bottom + scrollY } : null
        }
        const text = (sel) => [...document.querySelectorAll(sel)].map((el) => (el.textContent || '').trim())
        const visibleText = (sel) => [...document.querySelectorAll(sel)]
          .filter((el) => el.getBoundingClientRect().width > 0).map((el) => (el.textContent || '').trim())
        const statuses = [...document.querySelectorAll('[data-risk-id]')].map((li) => {
          const pill = li.querySelector('[data-threat-status]')
          return {
            id: li.getAttribute('data-risk-id'),
            status: pill && pill.getAttribute('data-threat-status'),
            words: pill ? (pill.textContent || '').trim() : '',
            icon: !!(pill && pill.querySelector('svg')),
            linked: !!li.querySelector('[data-before-after]'),
            why: !!li.querySelector('[data-no-step]'),
          }
        })
        const skip = document.querySelector('[data-skip-section]')
        return {
          reveal: text('[data-reveal]'),
          protections: top('[data-protections]'),
          protectionsTitle: text('[data-protections-title]'),
          protectionRows: document.querySelectorAll('[data-protection]').length,
          start: top('[data-start-here]'),
          risks: top('[data-risk-id]'),
          tasks: top('.task-list'),
          skip: top('[data-skip-section]'),
          skipItems: text('[data-skip-item]'),
          skipFolded: !!(skip && skip.closest('details')),
          skipInsideProtections: !!(skip && skip.closest('[data-protections]')),
          emergencyToggle: document.querySelectorAll('[data-emergency-toggle]').length,
          legend: [...document.querySelectorAll('[data-legend]')].filter((el) => el.getBoundingClientRect().width > 0)
            .map((el) => [...el.querySelectorAll('li')].map((li) => [...li.children].map((c) => (c.textContent || '').trim()))),
          timeLeft: visibleText('[data-time-left]'),
          summary: text('[data-plan-summary]'),
          saveNote: text('[data-save-note]'),
          statuses,
          body: document.body.innerText,
          viewport: innerHeight,
        }
      })
      check('C', 'Plan opens with the reveal', layout.reveal.length === 1 && layout.reveal[0].length > 10, label + ': ' + JSON.stringify(layout.reveal))
      check('C', 'Protections are shown up front', !!layout.protections && layout.protectionsTitle.length === 1 && layout.protectionsTitle[0].length > 0 && layout.protectionRows > 0,
        label + ': ' + JSON.stringify([layout.protectionsTitle, layout.protectionRows]))
      const order = [layout.protections, layout.start, layout.risks, layout.tasks, layout.skip]
      check('C', 'Plan order: protections, first step, risks, tasks, skip',
        order.every(Boolean) && order.every((o, i) => i === 0 || o.top > order[i - 1].top),
        label + ': ' + JSON.stringify(order.map((o) => o && Math.round(o.top))))
      if (viewport.width === 390) {
        check('C', 'First step is visible without scrolling on a phone', !!layout.start && layout.start.bottom <= layout.viewport,
          label + ': start card ends at ' + (layout.start && Math.round(layout.start.bottom)) + 'px of ' + layout.viewport + 'px')
      }
      check('C', 'Manual emergency toggle is gone', layout.emergencyToggle === 0, label + ': toggle still rendered')
      check('C', 'Legend labels explain themselves inline',
        layout.legend.length > 0 && layout.legend.every((rows) => rows.length === 4 && rows.every((r) => r.length === 2 && r[0] && r[1].length > 5)),
        label + ': ' + JSON.stringify(layout.legend))
      check('C', 'One duration format on the plan',
        // "330 min" in one place and "5.5 hours" in another is the regression.
        layout.timeLeft.length > 0 && layout.timeLeft.every((x) => x.length > 2 && !/\b\d{3,}\b/.test(x) && !/\bmin\b/.test(x)),
        label + ': ' + JSON.stringify(layout.timeLeft) + ' / ' + JSON.stringify(layout.summary))
      check('C', 'What you can skip is rendered', !!layout.skip && layout.skipItems.length >= 2 && layout.skipItems.every((x) => x.length > 15) && !layout.skipFolded && !layout.skipInsideProtections,
        label + ': ' + JSON.stringify({ items: layout.skipItems.length, folded: layout.skipFolded }))
      check('C', 'Saved-file note says what the file holds', layout.saveNote.length === 1 && layout.saveNote[0].length > 40, label + ': ' + JSON.stringify(layout.saveNote))
      if (lang === 'en') {
        check('C', 'No internal design notes in the copy', !/Pinned at the top/i.test(layout.body), label + ': internal explainer still shown')
        check('C', 'Saved-file note says what the file holds', /answers/.test(layout.saveNote[0] || '') && /do not come back/.test(layout.saveNote[0] || ''), label + ': ' + layout.saveNote[0])
      }
      const STATUSES = ['needs-work', 'partly', 'covered', 'no-step']
      check('C', 'Risk statuses are words plus a mark, and never bare',
        layout.statuses.length === 5 && layout.statuses.every((r) => STATUSES.includes(r.status) && r.words.length > 2 && r.icon),
        label + ': ' + JSON.stringify(layout.statuses))
      check('C', 'Needs work always has a linked task', layout.statuses.every((r) => r.status !== 'needs-work' || r.linked),
        label + ': ' + JSON.stringify(layout.statuses.filter((r) => r.status === 'needs-work' && !r.linked)))
      check('C', 'No extra step needed says why', layout.statuses.every((r) => r.status !== 'no-step' || r.why),
        label + ': ' + JSON.stringify(layout.statuses.filter((r) => r.status === 'no-step')))

      if (viewport.width >= 960) {
        const sidePills = await page.locator('[data-desktop-arc-panel] .risk-status-pill').evaluateAll((els) => els.map((el) => Math.round(el.getBoundingClientRect().height)))
        check('C', 'Side panel status labels stay on one line', sidePills.length === 5 && sidePills.every((h) => h > 0 && h <= 28), label + ': heights ' + JSON.stringify(sidePills))
      }

      stage = 'protections and more steps'
      await page.locator('[data-protections] > summary').click()
      await inspect(page, lang, label + ' protections open')
      const openRow = page.locator('[data-protection-task]').first()
      const wanted = await openRow.getAttribute('data-protection-task').catch(() => null)
      check('C', 'A protection that is not in place opens its task', !!wanted, label + ': no "Not yet" protection links to a task')
      if (wanted) {
        await openRow.click()
        await page.waitForSelector('.task-sheet.is-open')
        check('C', 'A protection that is not in place opens its task', page.url().includes('task=' + wanted), label + ': opened ' + page.url() + ' for ' + wanted)
        await page.keyboard.press('Escape')
        if (await page.locator('.task-sheet.is-open').count()) await page.locator('.task-sheet.is-open .task-sheet-head button').first().click()
        await page.waitForSelector('.task-sheet.is-open', { state: 'detached' }).catch(async () => {})
      }
      const beforeMore = await requireKnob('before more steps')
      const more = page.locator('[data-more-toggle="true"]')
      check('C', 'Every risk level can open more steps', await more.count() === 1, label + ': no "more steps" button on a medium-risk plan')
      if (await more.count()) {
        await more.click()
        const extraRows = await page.locator('[data-more-steps] .task-row').count()
        const afterMore = await requireKnob('after more steps')
        check('C', 'Every risk level can open more steps', extraRows > 0 && afterMore === beforeMore,
          label + ': ' + extraRows + ' extra rows, score ' + beforeMore + ' -> ' + afterMore)
        await inspect(page, lang, label + ' more steps')
      }

      stage = 'sprint'
      await page.locator('[data-sprint-toggle="true"]').click()
      await inspect(page, lang, label + ' sprint')

      stage = 'sample story'
      await navigate(page, lang, 'sample')
      await page.waitForSelector('[data-whatif-link="true"]')
      const sampleStory = await page.locator('[data-whatif-link="true"]').getAttribute('href')
      await navigate(page, lang, 'whatif?sample=1')
      await page.waitForSelector('[data-story="true"]')
      await page.locator('[data-lock="no"]').click()
      for (let i = 0; i < 5; i++) await page.locator('[data-story-next="true"]').click()
      await page.waitForSelector('[data-story-end="true"]')
      const sampleTasks = await page.locator('[data-story-task]').evaluateAll((els) => els.map((el) => el.getAttribute('href')))
      const touched = await page.evaluate(() => [localStorage.getItem('risklantern.whatif.v1'), localStorage.getItem('risklantern.v1')])
      check('C', 'The sample plan tells its own story', /whatif\?sample=1$/.test(sampleStory || '') && sampleTasks.length > 0 && sampleTasks.every((href) => /#\/sample\?task=/.test(href)) && touched.every((v) => v === null),
        label + ': ' + JSON.stringify({ sampleStory, sampleTasks: sampleTasks.slice(0, 2), touched }))
      await inspect(page, lang, label + ' sample story')

      // The Learn library: its list and one explainer, in every language.
      stage = 'learn library'
      await navigate(page, lang, 'learn')
      await page.waitForSelector('main a[href*="learn/"]')
      await inspect(page, lang, label + ' learn library')
      await navigate(page, lang, 'learn/seed-phrase')
      await page.waitForSelector('main h1')
      await inspect(page, lang, label + ' learn explainer')

      stage = 'incident guides'
      await navigate(page, lang, 'help')
      await page.waitForSelector('[data-incident-guides]')
      const guides = await page.locator('[data-incident-guides] details').count()
      check('C', 'Incident guides are reachable without a plan', guides >= 4, label + ': ' + guides + ' guides on the help page')
      await page.evaluate(() => { for (const d of document.querySelectorAll('[data-incident-guides] details')) d.open = true })
      await inspect(page, lang, label + ' help guides')

      stage = 'what if story'
      await navigate(page, lang, 'whatif')
      await page.waitForSelector('[data-story="true"]')
      await page.locator('[data-lock="yes"]').click()
      for (let i = 0; i < 5; i++) await page.locator('[data-story-next="true"]').click()
      await page.waitForSelector('[data-story-end="true"]')
      const story = await page.evaluate(() => ({
        moments: [...document.querySelectorAll('[data-moment]')].map((el) => [el.getAttribute('data-moment'), el.getAttribute('data-outcome'), !!el.querySelector('[data-outcome-label] svg')]),
        timers: /\b\d+\s?%|\bseconds? left\b/i.test(document.body.innerText),
      }))
      check('C', 'What-if story walks five moments to one next step',
        story.moments.length === 5 && story.moments.every((m) => ['habit', 'task', 'open'].includes(m[1]) && m[2]) && story.moments[0][1] === 'habit' && !story.timers,
        label + ': ' + JSON.stringify(story))
      await inspect(page, lang, label + ' what if story')
      await page.evaluate(() => localStorage.removeItem('risklantern.whatif.v1'))

      if ([360, 1440].includes(viewport.width)) {
        stage = 'saved plan score states'
        await page.evaluate((answers) => {
          localStorage.setItem('risklantern.v1', JSON.stringify({ version: 2, answers, done: {} }))
          localStorage.removeItem('risklantern.fullplan')
        }, DEMO)

        // Use a full saved plan to exercise low, intermediate, and complete scores.
        await page.evaluate(() => localStorage.setItem('risklantern.fullplan', '1'))
        await page.goto(savedPlanUrl('zero'), { waitUntil: 'load' })
        await settle(page, lang)
        await page.waitForSelector('.task-check')
        const zero = await requireKnob('zero score')
        check('C', 'Score arc knobs are circular and on the arc', zero === 0, label + ': expected zero score, got ' + zero)
        const visibleIds = [...new Set(await page.locator('[data-check]').evaluateAll((els) => els.map((el) => el.getAttribute('data-check'))))]
        // Include remaining tasks so the full-score state completes the whole plan.
        const ids = [...new Set([...visibleIds, ...recommendationIds()])]
        for (const state of ['middle', 'full']) {
          await page.evaluate(({ answers, ids, visibleIds, state }) => {
            const selected = state === 'full' ? ids : visibleIds.filter((_, i) => i % 2 === 0)
            localStorage.setItem('risklantern.v1', JSON.stringify({
              version: 2, answers, done: Object.fromEntries(selected.flatMap((id) => [[id, true], ...Array.from({ length: 12 }, (_, i) => [id + ':' + i, true])])),
            }))
            localStorage.setItem('risklantern.fullplan', '1')
          }, { answers: DEMO, ids, visibleIds, state })
          await page.goto(savedPlanUrl(state), { waitUntil: 'load' })
          await settle(page, lang)
          await page.locator(knobSelector).first().waitFor({ state: 'visible' })
          const score = await requireKnob(state + ' score')
          check('C', 'Score arc knobs are circular and on the arc',
            state === 'full' ? score === 1000 : score > 0 && score < 1000,
            label + ': unexpected ' + state + ' score ' + score)
          await inspect(page, lang, label + ' ' + state + ' plan')
        }
      }
      if (viewport.width === 390) {
        const HOLDER = {
          ...DEMO, money_accounts: ['bank', 'crypto'], crypto_holdings: ['medium'], crypto_where: ['hot'],
          backup: ['cloud'], seed_handling: ['typed'], verify: ['computer'], past_incidents: ['hacked'],
        }
        const openPlan = async (name, store) => {
          await page.evaluate((value) => {
            localStorage.removeItem('risklantern.fullplan')
            localStorage.setItem('risklantern.v1', JSON.stringify(value))
          }, { version: 2, done: {}, ...store })
          await page.goto(savedPlanUrl(name), { waitUntil: 'load' })
          await settle(page, lang)
          await page.waitForSelector('.task-check')
        }
        const has = (sel) => page.locator(sel).count().then((n) => n > 0)
        const download = async (sel) => {
          const [file] = await Promise.all([page.waitForEvent('download'), page.locator(sel).click()])
          return fs.readFileSync(await file.path(), 'utf8')
        }

        // A plan saved before the follow-up questions existed: an old incident
        // is not an emergency, and a calm prompt asks where the words were typed.
        stage = 'saved plan without follow-ups'
        await openPlan('legacy', { answers: HOLDER })
        check('C', 'Old incidents are not emergencies', !(await has('[data-act-now-strip]')), label + ': "Act right now" shown for an incident with no date')
        check('C', 'Typed recovery words get a calm follow-up prompt', await has('[data-seed-prompt]'), label + ': no prompt to say where the words were typed')
        check('C', 'Dangerous crypto answers get their required task', await has('[data-required="get-hww"]'), label + ': digital copy of words guarding $1,000+ has no required move')
        await inspect(page, lang, label + ' legacy crypto plan')

        stage = 'saved plan with exposed words'
        await openPlan('exposed', { answers: { ...HOLDER, seed_where: ['site'], incident_recent: ['none'] } })
        check('C', 'Exposed recovery words are urgent', await has('[data-act-now-strip] [data-check="seed-compromised"]'), label + ': no urgent move for words typed into a website')
        check('C', 'Old incidents are not emergencies', !(await has('[data-act-now-strip] [data-check="account-hacked"]')), label + ': an incident older than 30 days is in "Act right now"')
        check('C', 'Typed recovery words get a calm follow-up prompt', !(await has('[data-seed-prompt]')), label + ': prompt shown although the follow-up is answered')
        await inspect(page, lang, label + ' urgent crypto plan')
        const savedFile = await download('[data-save-plan="true"]')
        check('C', 'Saved file carries the urgent steps', savedFile.includes('data-id="seed-compromised"') && savedFile.includes('class="urgent"'),
          label + ': the saved plan leaves out the urgent wallet move')
        check('C', 'Saved file carries the urgent steps', savedFile.includes('id="risklantern-plan-data"') && !savedFile.includes('\u2014'),
          label + ': the saved plan has no restore data, or contains an em-dash')
        const checklist = await download('[data-save-checklist="true"]')
        check('C', 'Checklist-only file leaves the answers out', !checklist.includes('risklantern-plan-data') && checklist.includes('data-id="seed-compromised"') && (await has('[data-checklist-note]')),
          label + ': the checklist-only file still holds answers, or lost its tasks')
        check('C', 'Saved file holds the whole plan', savedFile.includes('class="extras"') && savedFile.includes('class="skip"'),
          label + ': the saved plan leaves out the optional steps or what can be skipped')
        const ics = await download('[data-export-ics="true"]')
        const start = /DTSTART:(\d{4})(\d{2})(\d{2})T/.exec(ics)
        const days = start ? (Date.UTC(+start[1], +start[2] - 1, +start[3]) - Date.now()) / 864e5 : -1
        check('C', 'Calendar reminder and in-app check-up share the 90-day rhythm', days > 88 && days < 91, label + ': reminder is ' + Math.round(days) + ' days ahead')

        // Every urgent step ticked: the strip steps back to one line.
        for (const box of await page.locator('[data-act-now-strip] [data-check][aria-checked="false"]').all()) await box.click()
        const strip = await page.locator('[data-act-now-strip]').evaluate((el) => ({
          done: el.getAttribute('data-act-now-done'), summary: !!el.querySelector('[data-act-now-summary]'),
          // A closed <details> keeps its layout boxes, so ask the browser what is really shown.
          rowsShown: [...el.querySelectorAll('.task-row')].filter((r) => r.checkVisibility({ contentVisibilityAuto: true, visibilityProperty: true })).length,
          closed: el.querySelector('details') ? !el.querySelector('details').open : false,
        }))
        check('C', 'Finished urgent steps step back to one line', strip.done === 'true' && strip.summary && strip.closed && strip.rowsShown === 0, label + ': ' + JSON.stringify(strip))
        await inspect(page, lang, label + ' urgent steps done')

        stage = 'saved plan with a recent incident'
        const recentAnswers = { ...DEMO, past_incidents: ['hacked', 'breach'], incident_recent: ['hacked'] }
        await openPlan('recent', { answers: recentAnswers, incidentAt: Date.now() - 5 * 864e5 })
        check('C', 'Recent incidents get their guide', await has('[data-act-now-strip] [data-check="account-hacked"]'), label + ': recent hack has no urgent guide')
        // "The last 30 days" is only true for 30 days.
        await openPlan('expired', { answers: recentAnswers, incidentAt: Date.now() - 31 * 864e5 })
        check('C', 'An incident stops being recent after 30 days', !(await has('[data-act-now-strip]')), label + ': "Act right now" still shown 31 days after the incident was reported')
        const aged = await page.evaluate(() => JSON.parse(localStorage.getItem('risklantern.v1')).answers)
        check('C', 'An incident stops being recent after 30 days', aged.incident_recent.join() === 'none' && aged.past_incidents.includes('hacked'), label + ': ' + JSON.stringify([aged.incident_recent, aged.past_incidents]))

        // Finished before this release, and the answer already says so: the
        // task stays, as done, with its points.
        stage = 'honest answers keep points'
        const pmDone = Object.fromEntries([['password-manager', true], ...Array.from({ length: 12 }, (_, i) => ['password-manager:' + i, true])])
        await openPlan('honest', { answers: { ...DEMO, pm: ['all'] }, done: pmDone })
        const kept = await requireKnob('finished task with matching answer')
        check('C', 'Honest answers keep earned points', kept > 0, label + ': score is ' + kept + ' after the answer was updated to match a finished task')

        stage = 'protections that count'
        await openPlan('bare-email', { answers: { ...DEMO, email_mfa: ['none'] } })
        check('C', 'No-text-codes credit needs a second lock on email', await has('[data-protection="no-sms"][data-in-place="false"]'), label + ': an email with only a password is credited for "no text-message codes"')
        await openPlan('honest', { answers: { ...DEMO, pm: ['all'] }, done: pmDone })

        // The story with a real plan behind it: open moments link to their task.
        stage = 'what if story with a plan'
        await navigate(page, lang, 'whatif')
        await page.waitForSelector('[data-story="true"]')
        await page.locator('[data-lock="no"]').click()
        for (let i = 0; i < 5; i++) await page.locator('[data-story-next="true"]').click()
        await page.waitForSelector('[data-story-end="true"]')
        const linked = await page.locator('[data-story-task]').evaluateAll((els) => els.map((el) => el.getAttribute('href')))
        check('C', 'What-if story links open moments to their task',
          linked.length > 0 && linked.every((href) => /#\/plan\?task=/.test(href)) && linked[0].endsWith('screen-lock'),
          label + ': ' + JSON.stringify(linked))
        // This plan has a second lock on email. With no screen lock on the
        // phone, that moment must still not read as "stopped".
        const emailMoment = await page.locator('[data-moment="email"]').evaluate((el) => ({
          outcome: el.getAttribute('data-outcome'), first: el.querySelector('[data-story-task]')?.getAttribute('href') || '',
        }))
        const guide = await page.locator('[data-story-guide="true"]').getAttribute('href').catch(() => null)
        check('C', 'The story points to the real stolen-phone guide', /#\/help\?guide=lost-phone$/.test(guide || ''), label + ': ' + guide)
        check('C', 'An unlocked phone leaves email open in the story', emailMoment.outcome === 'task' && emailMoment.first.endsWith('screen-lock'), label + ': ' + JSON.stringify(emailMoment))
        await inspect(page, lang, label + ' what if story with tasks')
        await page.evaluate(() => localStorage.removeItem('risklantern.whatif.v1'))

        // A PIN at the phone company does not stop codes sent to the stolen phone.
        stage = 'what if story and text-message codes'
        const pinDone = Object.fromEntries([['carrier-pin', true], ...Array.from({ length: 12 }, (_, i) => ['carrier-pin:' + i, true])])
        await openPlan('texting', { answers: { ...DEMO, sms_money: ['yes'] }, done: pinDone })
        await navigate(page, lang, 'whatif')
        await page.waitForSelector('[data-story="true"]')
        await page.locator('[data-lock="yes"]').click()
        for (let i = 0; i < 5; i++) await page.locator('[data-story-next="true"]').click()
        const smsOutcome = await page.locator('[data-moment="sms"]').getAttribute('data-outcome')
        check('C', 'Only dropping text-message codes stops that moment in the story', smsOutcome !== 'habit', label + ': text-message moment reads as stopped with codes still in use')
        await page.evaluate(() => localStorage.removeItem('risklantern.whatif.v1'))

        // The same plan open in two tabs: a tick in one is not lost to a tick in the other.
        stage = 'two tabs'
        await openPlan('two-tabs', { answers: DEMO })
        const second = await session.context.newPage()
        await second.goto(savedPlanUrl('two-tabs-b'), { waitUntil: 'load' })
        await second.waitForSelector('.task-check')
        const [tickA, tickB] = await page.locator('.task-list [data-check]').evaluateAll((els) => els.slice(0, 2).map((el) => el.getAttribute('data-check')))
        await page.locator('[data-check="' + tickA + '"]').click()
        await second.waitForSelector('[data-check="' + tickA + '"][aria-checked="true"]', { timeout: 5000 }).catch(() => {})
        await second.locator('[data-check="' + tickB + '"]').click()
        const both = await second.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('risklantern.v1')).done).map((k) => k.split(':')[0]))
        check('C', 'Progress made in two tabs is kept', both.includes(tickA) && both.includes(tickB), label + ': ticked ' + tickA + ' and ' + tickB + ', stored ' + JSON.stringify([...new Set(both)]))
        await second.close()

        // On paper: task names under a risk, "not yet" protections and a box to tick.
        stage = 'print'
        await page.emulateMedia({ media: 'print' })
        const paper = await page.evaluate(() => {
          // The print styles hide every button. These are buttons on screen
          // and words on paper, so they must not be hidden with the rest.
          const printed = (el) => getComputedStyle(el).display !== 'none'
          const names = [...document.querySelectorAll('[data-risk-id] .text-link')]
          const rows = [...document.querySelectorAll('[data-protection] .protect-row')]
          return {
            namedTasks: names.length > 0 && names.every(printed),
            protections: rows.length > 0 && rows.every(printed),
            boxes: [...document.querySelectorAll('.task-list .task-row')].every((row) => getComputedStyle(row, '::before').borderTopStyle === 'solid'),
          }
        })
        check('C', 'The printed plan is complete', paper.namedTasks && paper.protections && paper.boxes, label + ': ' + JSON.stringify(paper))
        await page.emulateMedia({ media: 'screen' })

        stage = 'check-up'
        await openPlan('checkup', { answers: DEMO, createdAt: Date.now() - 100 * 24 * 60 * 60 * 1000 })
        check('C', 'Check-up is offered after 90 days', await has('[data-checkup-offer]'), label + ': no offer on a 100-day-old plan')
        await inspect(page, lang, label + ' check-up offer')
        await navigate(page, lang, 'checkup')
        await page.waitForSelector('[data-checkup-topic]')
        let asked = 0
        for (; asked < 7 && await has('[data-checkup-topic]'); asked++) {
          if (asked === 0) {
            await page.locator('[data-checkup-choice="changed"]').click()
            await inspect(page, lang, label + ' check-up question')
          }
          await page.locator('[data-checkup-choice="same"]').click()
          await page.locator('[data-checkup-next="true"]').click()
          if (asked === 0) {
            // Leaving midway and coming back picks up at the same question.
            const reached = await page.locator('[data-checkup-topic]').getAttribute('data-checkup-topic')
            await navigate(page, lang, 'help')
            await navigate(page, lang, 'checkup')
            await page.waitForSelector('[data-checkup-topic]')
            const resumed = await page.locator('[data-checkup-topic]').getAttribute('data-checkup-topic')
            check('C', 'A check-up left midway is kept', reached === 'devices' && resumed === reached, label + ': left at ' + reached + ', came back to ' + resumed)
          }
        }
        const outcome = await page.locator('[data-checkup-result]').getAttribute('data-checkup-result').catch(() => null)
        check('C', 'Check-up asks at most six questions and ends with a result', asked <= 6 && outcome === 'nothing', label + ': ' + asked + ' questions, result ' + outcome)
        const checkedAt = await page.evaluate(() => JSON.parse(localStorage.getItem('risklantern.v1')).checkedAt)
        check('C', 'Check-up asks at most six questions and ends with a result', Date.now() - checkedAt < 60000, label + ': check-up date not stored')
        await inspect(page, lang, label + ' check-up result')

        // Restore: a file is untrusted. A foreign file changes nothing, a real
        // one replaces the plan only after a yes.
        stage = 'restore a saved plan'
        await page.evaluate(() => localStorage.removeItem('risklantern.v1'))
        await page.goto(urlFor('#/'), { waitUntil: 'load' })
        await settle(page, lang)
        const fileOf = (name, text) => ({ name, mimeType: 'text/html', buffer: Buffer.from(text) })
        await page.setInputFiles('[data-restore-input="true"]', fileOf('holiday.html', '<html><script>window.__pwned = 1</script><body>hello</body></html>'))
        await page.waitForSelector('.toast[data-open="true"]')
        const refused = await page.evaluate(() => ({ stored: localStorage.getItem('risklantern.v1'), ran: window.__pwned, hash: location.hash }))
        check('C', 'Foreign files are refused safely', refused.stored === null && refused.ran === undefined && !refused.hash.startsWith('#/plan'), label + ': ' + JSON.stringify(refused))
        await inspect(page, lang, label + ' restore refused')
        const builtAt = Date.now() - 100 * 864e5
        const payload = { app: 'risklantern', schema: 2, savedAt: 1, createdAt: builtAt, answers: { ...DEMO, bogus: ['x'] }, basis: DEMO, done: { ...pmDone, 'no-such-task': true } }
        const saved = '<!doctype html><title>RiskLantern</title><script type="application/json" id="risklantern-plan-data">' + JSON.stringify(payload) + '</' + 'script>'
        await page.setInputFiles('[data-restore-input="true"]', fileOf('risklantern-plan.html', saved))
        await page.waitForFunction(() => location.hash.startsWith('#/plan') && !!document.querySelector('.task-check'))
        const restored = await page.evaluate(() => JSON.parse(localStorage.getItem('risklantern.v1')))
        check('C', 'A saved plan file restores answers and progress',
          !!restored && restored.answers.pm[0] === 'some' && !('bogus' in restored.answers) && restored.done['password-manager'] === true && !('no-such-task' in restored.done),
          label + ': ' + JSON.stringify(restored && { answers: Object.keys(restored.answers).length, done: Object.keys(restored.done).length }))
        check('C', 'A restored plan keeps its dates', !!restored && restored.createdAt === builtAt, label + ': createdAt ' + (restored && restored.createdAt) + ', expected ' + builtAt)
        await page.setInputFiles('[data-restore-input="true"]', fileOf('risklantern-plan.html', saved))
        await page.waitForSelector('[role="alertdialog"]')
        check('C', 'Restoring over a plan asks first', true)
        await inspect(page, lang, label + ' restore confirm')
        await page.keyboard.press('Escape')
      }
      console.log('  checked ' + label)
    } catch (e) {
      check('A', 'All screens and interactions load', false, label + ' ' + stage + ': ' + errText(e).split('\n')[0])
    } finally {
      await session.close()
    }
  })

  // Pass B: crawl internal links, including hash-routed pages.
  console.log('Checking internal links, assets, and security headers...')
  const crawler = await openContext('en', VIEWPORTS[2])
  let rawMeta
  try {
    await crawler.page.goto(urlFor('#/'), { waitUntil: 'load' })
    await settle(crawler.page, 'en')
    rawMeta = await crawler.page.evaluate(metadata, initialHtml)
    const crawled = new Set()
    while (true) {
      const pending = [...links.keys()].filter((l) => !crawled.has(l))
      if (!pending.length) break
      if (crawled.size >= 500) {
        check('B', 'Internal link crawl completed', false, 'Stopped after 500 distinct internal links')
        break
      }
      await pool(pending, 6, async (href) => {
        crawled.add(href)
        const u = new URL(href)
        u.hash = ''
        try {
          const res = await fetchAsset(u.href)
          check('B', 'Internal links return HTTP 200 without redirects', res.status === 200,
            href + ': HTTP ' + res.status + (res.headers.get('location') ? ' -> ' + res.headers.get('location') : ''))
        } catch (e) {
          check('B', 'Internal links return HTTP 200 without redirects', false, href + ': ' + errText(e))
        }
      })

      // Visit each discovered SPA route once to find nested links and catch broken routes.
      const visitedRoutes = crawler.visited || (crawler.visited = new Set())
      for (const href of pending) {
        const u = new URL(href)
        if (!u.hash.startsWith('#/')) continue
        const routeUrl = new URL(u.href)
        routeUrl.hash = u.hash
        const key = routeUrl.href
        if (visitedRoutes.has(key)) continue
        visitedRoutes.add(key)
        try {
          const current = new URL(crawler.page.url())
          if (current.pathname === u.pathname && current.search === u.search) {
            await crawler.page.evaluate((h) => { location.hash = h }, u.hash)
            await crawler.page.waitForTimeout(80)
          } else {
            await crawler.page.goto(u.href, { waitUntil: 'load' })
          }
          await settle(crawler.page, 'en')
          const data = await crawler.page.evaluate(() => ({
            links: [...document.querySelectorAll('a[href]')].map((a) => a.href),
            heading: document.querySelector('main h1')?.textContent?.trim() || '',
          }))
          collect(data)
          check('B', 'Internal app routes exist', data.heading !== notFoundTitle(), href + ' renders the not-found page')
        } catch (e) {
          check('B', 'Internal app routes exist', false, href + ': ' + errText(e).split('\n')[0])
        }
      }
    }
    check('B', 'Internal links return HTTP 200 without redirects', links.size > 0, 'No internal links found')
    console.log('  Internal links checked: ' + links.size + ' (' + (crawler.visited?.size || 0) + ' app routes)')
    // Plain fragments that point to an element on the current page.
    for (const href of links.keys()) {
      const u = new URL(href)
      if (!u.hash || u.hash.startsWith('#/')) continue
      const id = decodeURIComponent(u.hash.slice(1))
      if (!id) continue
      await crawler.page.goto(href, { waitUntil: 'load' })
      await settle(crawler.page, 'en')
      const exists = await crawler.page.evaluate((fragment) => !!document.getElementById(fragment) || !!document.getElementsByName(fragment).length, id)
      check('B', 'Internal fragment links exist', exists, href)
    }
  } finally {
    await crawler.close()
  }

  try {
    const og = await fetchAsset(new URL('/og.png', origin).href)
    const type = (og.headers.get('content-type') || '').split(';')[0].trim().toLowerCase()
    check('B', 'Social image /og.png', og.status === 200 && type === 'image/png', '/og.png: HTTP ' + og.status + ', ' + type)
    console.log('  /og.png: HTTP ' + og.status + ', ' + type)
  } catch (e) { check('B', 'Social image /og.png', false, errText(e)) }

  function security(headers, label) {
    const h = (name) => headers.get(name) || ''
    const csp = h('content-security-policy')
    const frameNone = csp.split(';').some((d) => /^\s*frame-ancestors\s+'none'\s*$/i.test(d))
    check('B', 'Security headers', h('x-content-type-options').trim().toLowerCase() === 'nosniff', label + ': X-Content-Type-Options = ' + (h('x-content-type-options') || '(missing)'))
    check('B', 'Security headers', h('x-frame-options').trim().toUpperCase() === 'DENY' || frameNone, label + ': missing frame protection')
    check('B', 'Security headers', !!h('referrer-policy').trim(), label + ': missing Referrer-Policy')
    check('B', 'Security headers', !!h('permissions-policy').trim(), label + ': missing Permissions-Policy')
    check('B', 'Security headers', !!csp.trim(), label + ': missing Content-Security-Policy')
    console.log('  Security headers (' + label + ')')
    for (const name of ['x-content-type-options', 'x-frame-options', 'referrer-policy', 'permissions-policy', 'content-security-policy']) {
      console.log('    ' + name + ': ' + (h(name) || '(missing)'))
    }
  }

  if (base.protocol === 'https:') {
    const httpUrl = new URL(base.href)
    httpUrl.protocol = 'http:'
    if (base.port === '443') httpUrl.port = ''
    try {
      const res = await get(httpUrl.href)
      const location = res.headers.get('location')
      const target = location ? new URL(location, httpUrl) : null
      const ok = [301, 308].includes(res.status) && target && target.protocol === 'https:' && target.hostname === base.hostname
      check('B', 'HTTP redirects permanently to HTTPS', !!ok, httpUrl.href + ': HTTP ' + res.status + ' -> ' + (location || '(none)'))
      console.log('  HTTP to HTTPS: HTTP ' + res.status + ' -> ' + (location || '(none)'))
    } catch (e) { check('B', 'HTTP redirects permanently to HTTPS', false, errText(e)) }
    security(initialHeaders, base.hostname)
    const hsts = initialHeaders.get('strict-transport-security') || ''
    const pagesDev = base.hostname === 'pages.dev' || base.hostname.endsWith('.pages.dev')
    if (pagesDev) console.log('  INFO HSTS on *.pages.dev (not enforced): ' + (hsts || '(not set)'))
    else {
      const age = /(?:^|;)\s*max-age\s*=\s*"?(\d+)/i.exec(hsts)
      check('B', 'HSTS on custom domain', !!age && Number(age[1]) > 0, 'Strict-Transport-Security = ' + (hsts || '(missing)'))
    }
  } else if (local) {
    security(initialHeaders, 'local preview')
    console.log('  INFO HTTPS redirect and HSTS: skipped for local HTTP preview')
  } else {
    console.log('  INFO Live HTTPS redirect, security headers, and HSTS: skipped because target is not HTTPS')
  }

  // Asset budgets. Recompressing decoded bytes makes local and live results comparable.
  const staticImports = (source) => {
    const out = []
    const re = /(?:^|[;\n])\s*(?:import\s*(?:[\w$*{}\s,]+?\s*from\s*)?|export\s*[\w$*{}\s,]+?\s*from\s*)["']([^"']+)["']/g
    let m
    while ((m = re.exec(source))) out.push(m[1])
    return out
  }
  for (const lang of LOCALES) {
    const queue = new Set(initialScripts[lang])
    if (rawMeta) {
      for (const src of [...rawMeta.scripts.filter((s) => s.src).map((s) => s.src), ...rawMeta.preloads]) queue.add(new URL(src, base).href)
    }
    const seen = new Set()
    let total = 0
    while (queue.size) {
      const url = queue.values().next().value
      queue.delete(url)
      if (seen.has(url)) continue
      seen.add(url)
      try {
        if (new URL(url).origin !== origin) {
          check('A', 'Initial JavaScript under 200 KB gzipped', false, lang + ': external initial script ' + url)
          continue
        }
        const res = await fetchAsset(url)
        if (res.status !== 200) {
          check('A', 'Initial JavaScript under 200 KB gzipped', false, url + ': HTTP ' + res.status)
          continue
        }
        total += gzipSync(res.body, { level: 9 }).length
        for (const imp of staticImports(res.body.toString('utf8'))) {
          if (imp.startsWith('.') || imp.startsWith('/') || /^https?:/.test(imp)) queue.add(new URL(imp, url).href)
        }
      } catch (e) {
        check('A', 'Initial JavaScript under 200 KB gzipped', false, url + ': ' + errText(e))
      }
    }
    check('A', 'Initial JavaScript under 200 KB gzipped', seen.size > 0 && total < 200000, lang + ': ' + kb(total) + ' across ' + seen.size + ' scripts')
    console.log('  Initial JS ' + lang + ': ' + kb(total) + ' gzipped (' + seen.size + ' files)')
  }

  if (local) {
    for (const file of walk(DIST)) {
      if (/\.(webp|avif)$/i.test(file)) {
        const rel = path.relative(DIST, file).split(path.sep).map(encodeURIComponent).join('/')
        images.add(new URL('/' + rel, origin).href)
      }
    }
  } else {
    // Find WebP/AVIF assets referenced by CSS, which may not appear as <img> elements.
    const css = new Set()
    if (rawMeta) {
      for (const m of initialHtml.matchAll(/<link\b[^>]*>/gi)) {
        if (!/rel\s*=\s*["']stylesheet["']/i.test(m[0])) continue
        const href = /href\s*=\s*["']([^"']+)["']/i.exec(m[0])
        if (href) css.add(new URL(href[1], base).href)
      }
    }
    for (const url of css) {
      if (new URL(url).origin !== origin) continue
      try {
        const res = await fetchAsset(url)
        for (const m of res.body.toString('utf8').matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/gi)) {
          if (/\.(webp|avif)(?:[?#]|$)/i.test(m[1])) images.add(new URL(m[1], url).href)
        }
      } catch (e) {
        check('A', 'WebP and AVIF images under 150 KB', false, url + ': ' + errText(e))
      }
    }
  }
  for (const url of images) {
    try {
      if (new URL(url).origin !== origin) {
        check('A', 'WebP and AVIF images under 150 KB', false, 'External image: ' + url)
        continue
      }
      const res = await fetchAsset(url)
      check('A', 'WebP and AVIF images under 150 KB', res.status === 200 && res.body.length < 150000, url + ': HTTP ' + res.status + ', ' + kb(res.body.length))
    } catch (e) { check('A', 'WebP and AVIF images under 150 KB', false, url + ': ' + errText(e)) }
  }
  console.log('  WebP/AVIF images checked: ' + images.size)
  console.log('  Browser totals: ' + counters.console + ' console errors, ' + counters.page + ' page errors, ' + counters.hydration + ' hydration errors, ' + counters.external + ' external requests')
}

function recommendationIds() {
  const file = path.join(ROOT, 'src', 'content', 'recommendations.ts')
  if (!fs.existsSync(file)) return []
  const text = fs.readFileSync(file, 'utf8')
  return [...new Set([...text.matchAll(/\bid:\s*['"]([^'"]+)['"]/g)].map((m) => m[1]))]
}

function notFoundTitle() {
  try {
    const text = fs.readFileSync(path.join(ROOT, 'src', 'i18n', 'locales', 'en.ts'), 'utf8')
    const m = /['"]notFound\.title['"]\s*:\s*(['"])(.*?)\1/.exec(text)
    if (m) return m[2]
  } catch { /* use default */ }
  return 'Page not found'
}

if (process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url) {
  await main()
}
