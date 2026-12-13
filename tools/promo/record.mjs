// Builds and captures the uxml-author promo. Writes out/frames/f_00000.png ...
// Usage: node tools/promo/record.mjs, then python3 tools/promo/encode.py writes
// docs/media/uxml-author-promo.gif.
//
// Nothing in the scene is staged by hand. The two preview pages and every report
// line come from this run of scripts/preview.mjs and scripts/bind-csharp.mjs on
// screen/ (the uxml-preview 0.8.0 promo screen, fonts left to the browser, with
// five SVG icons). The first draft differs from screen/ in one value:
// `.btn { min-width: 240px }` squeezes the footer, so the check exits 1; the fix
// is the `88px` that screen/ holds.
// The fonts are Inter and DejaVu Sans Mono, copied from the system into out/site;
// they are not committed. Playwright and Chromium must be installed.
import { createServer } from 'node:http';
import { readFile, mkdir, rm, cp, writeFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { extname, join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '../..');
const out = join(here, 'out');
const site = join(out, 'site');
const frames = join(out, 'frames');
const FPS = 20;
const DRAFT = 'min-width: 240px;';
const FIXED = 'min-width: 88px;';

function run(script, cwd, job) {
  try {
    return { code: 0, text: execFileSync('node', [join(root, 'scripts', script), job], { cwd, encoding: 'utf8' }) };
  } catch (e) { return { code: e.status, text: (e.stdout || '') + (e.stderr || '') }; }
}

await rm(out, { recursive: true, force: true });
await mkdir(site, { recursive: true });
const data = {};
for (const [name, value] of [['draft', DRAFT], ['fixed', FIXED]]) {
  const work = join(out, 'work', name);
  await cp(join(here, 'screen'), work, { recursive: true });
  const uss = await readFile(join(work, 'Settings.uss'), 'utf8');
  if (!uss.includes(FIXED)) throw new Error('screen/Settings.uss no longer holds ' + FIXED);
  await writeFile(join(work, 'Settings.uss'), uss.replace(FIXED, value));
  const r = run('preview.mjs', work, 'job.json');
  await cp(join(work, 'Settings.html'), join(site, name + '.html'));
  data[name] = { code: r.code, problems: r.text.split(/\n(?=problems \()/)[1]?.split('\n\npreview')[0] ?? '' };
  console.log(name, 'exit', r.code);
}
{
  const work = join(out, 'work', 'fixed');
  await writeFile(join(work, 'bind.json'), JSON.stringify({ uxml: 'Settings.uxml', className: 'SettingsController', outDir: '.', contract: 'ui-contract.md' }));
  const r = run('bind-csharp.mjs', work, 'bind.json');
  data.bind = { code: r.code, summary: r.text.split('\n')[0] };
  console.log('bind exit', r.code, data.bind.summary);
}
if (data.draft.code !== 1 || data.fixed.code !== 0 || data.bind.code !== 0) throw new Error('unexpected exit codes ' + JSON.stringify(data));
data.ussLines = (await readFile(join(here, 'screen/Settings.uss'), 'utf8')).split('\n').length;
data.uxmlLines = (await readFile(join(here, 'screen/Settings.uxml'), 'utf8')).split('\n').length;
await writeFile(join(site, 'data.js'), 'window.DATA = ' + JSON.stringify(data) + ';\n');
for (const f of ['index.html', 'scene.css', 'scene.js']) await cp(join(here, f), join(site, f));
await mkdir(join(site, 'fonts'), { recursive: true });
for (const [from, to] of [
  ['/usr/share/fonts/opentype/inter/Inter-Regular.otf', 'Inter-Regular.otf'],
  ['/usr/share/fonts/opentype/inter/Inter-SemiBold.otf', 'Inter-SemiBold.otf'],
  ['/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf', 'DejaVuSansMono.ttf'],
]) await cp(from, join(site, 'fonts', to));

const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.otf': 'font/otf', '.ttf': 'font/ttf' };
const server = createServer(async (req, res) => {
  try {
    const path = join(site, decodeURIComponent(new URL(req.url, 'http://x').pathname).replace(/\/$/, '/index.html'));
    res.writeHead(200, { 'content-type': types[extname(path)] ?? 'application/octet-stream' });
    res.end(await readFile(path));
  } catch { res.writeHead(404); res.end(); }
}).listen(0);
await mkdir(frames, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 675 }, deviceScaleFactor: 1 });
page.on('pageerror', (e) => console.error('pageerror', e.message));
await page.goto(`http://localhost:${server.address().port}/`);
const info = await page.evaluate(() => window.ready);
const total = Math.round(info.duration * FPS);
const stage = await page.$('#stage');
for (let i = 0; i < total; i++) {
  await page.evaluate((t) => window.seek(t), i / FPS);
  await stage.screenshot({ path: join(frames, `f_${String(i).padStart(5, '0')}.png`) });
}
console.log('frames', total);
await browser.close();
server.close();
