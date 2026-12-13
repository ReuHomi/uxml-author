// An SVG in `assets` goes through the core's prepareSvg (uxml-preview/svg),
// and the one result reaches both the page and the headless gate. Before this,
// preview.mjs sent the raw file as a data URL: the core got no natural size,
// so a correct <ui:Image source="icon.svg"/> collapsed to 0 and exited 1.
//
// Do not edit the expectations to match the implementation. The sizes come
// from Unity, not from this code: uxml-preview
// tests/layout/unity/6000.7.0f1/image/00-images.json (PanelDump, runtime
// panel, an icon.svg of 32 x 16 with a matching viewBox, a parent with
// align-items: flex-start). There, an Image with no size is 32 x 16, with
// width: 64px only it is 64 x 16, and with height: 64px only it is 32 x 64.
// The exit codes follow SKILL.md: a valid document is never a 1 because of
// an image the preview could not use.
import { execFileSync } from 'node:child_process';
import { writeFileSync, mkdirSync, rmSync, readFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { Window } from 'happy-dom';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const TMP = ROOT + 'tests/tmpsvg/';
rmSync(TMP, { recursive: true, force: true });
mkdirSync(TMP, { recursive: true });

let failures = 0;
function expect(cond, what) { if (!cond) failures++; console.log((cond ? '  ok   ' : '  FAIL ') + what); }

const w = new Window({ url: 'http://localhost' });
Object.assign(globalThis, {
  window: w, document: w.document, HTMLElement: w.HTMLElement,
  Node: w.Node, getComputedStyle: w.getComputedStyle.bind(w),
});
await import(pathToFileURL(ROOT + 'src/core.bundle.js').href);
const core = globalThis.UxmlCore;
await core.loadLayoutEngine();
new Function(readFileSync(ROOT + 'src/check.js', 'utf8'))();
const check = globalThis.UxmlCheck;

// A marker the core must not copy: prepareSvg rebuilds the markup from the
// names it knows, so a comment in the source never reaches the page.
const ICON = '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="16" viewBox="0 0 32 16">' +
  '<!-- source-marker --><rect width="32" height="16" fill="white"/></svg>';
const SCRIPTED = '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="16" viewBox="0 0 32 16">' +
  '<script>alert(1)</script><rect width="32" height="16" fill="white"/></svg>';
writeFileSync(TMP + 'icon.svg', ICON);
writeFileSync(TMP + 'scripted.svg', SCRIPTED);

const screen = (style) => `<ui:UXML xmlns:ui="UnityEngine.UIElements">
  <ui:VisualElement name="Root" style="align-items: flex-start; width: 300px; height: 200px;">
    <ui:Image name="Icon" source="icon.svg"${style ? ` style="${style}"` : ''} />
  </ui:VisualElement></ui:UXML>`;

function runCase(name, style, file, extra = {}, uxml = screen(style)) {
  writeFileSync(TMP + name + '.uxml', uxml);
  const jobPath = TMP + name + '.json';
  writeFileSync(jobPath, JSON.stringify({
    uxml: name + '.uxml', panel: { width: 400, height: 300 },
    assets: file === null ? {} : { 'icon.svg': file }, out: name + '.html', ...extra,
  }));
  let code = 0, out = '';
  try { out = execFileSync('node', [ROOT + 'scripts/preview.mjs', jobPath], { encoding: 'utf8', stdio: 'pipe' }); }
  catch (e) { code = e.status; out = (e.stdout || '') + (e.stderr || ''); }
  let input = null;
  try {
    const html = readFileSync(TMP + name + '.html', 'utf8');
    input = JSON.parse(html.match(/<script>var UXML_INPUT = ([\s\S]*?);?<\/script>/)[1]);
  } catch { /* no page: the assertions below say so */ }
  return { code, out, input };
}

// The gate the page runs, on the input the page carries: the size it finds is
// the size the person sees.
function boxOf(input, name) {
  const el = w.document.createElement('div');
  const res = check.run(core, el, input);
  const b = res.boxes.find((x) => x.name === name);
  res.dispose && res.dispose();
  return b && { w: Math.round(b.box.width), h: Math.round(b.box.height) };
}

console.log('\naccepted SVG: one prepared result, sized as Unity sizes it');
for (const [name, style, size] of [
  ['auto', '', { w: 32, h: 16 }],
  ['width-only', 'width: 64px;', { w: 64, h: 16 }],
  ['height-only', 'height: 64px;', { w: 32, h: 64 }],
  ['explicit', 'width: 64px; height: 64px;', { w: 64, h: 64 }],
]) {
  const r = runCase(name, style, 'icon.svg');
  expect(r.code === 0, `${name}: exit 0, not a document defect (got ${r.code})`);
  const asset = r.input && r.input.assets && r.input.assets['icon.svg'];
  expect(!!asset && typeof asset === 'object' && asset.width === 32 && asset.height === 16 &&
    /^data:image\/svg\+xml/.test(asset.url), `${name}: the page input carries the prepared URL and its natural size`);
  expect(!!asset && asset.ok !== false, `${name}: and no refusal`);
  const url = asset && typeof asset === 'object' ? String(asset.url) : String(asset);
  expect(!decodeURIComponent(url).includes('source-marker') &&
    !Buffer.from(url.split(',')[1] || '', 'base64').toString('utf8').includes('source-marker'),
    `${name}: the source markup is not copied into the page`);
  const box = r.input && boxOf(r.input, 'Icon');
  expect(!!box && box.w === size.w && box.h === size.h,
    `${name}: the Image is ${size.w} x ${size.h}, as in Unity 6000.7.0f1 (got ${box && box.w + ' x ' + box.h})`);
  expect(/supplied for the preview only \(1\)/.test(r.out), `${name}: listed as supplied for the preview only`);
}

console.log('\nrefused SVG: the core\'s reason, never a document defect, never "supplied"');
{
  const auto = runCase('refused-auto', '', 'scripted.svg');
  expect(auto.code === 3, `no size: the preview cannot know the size → 3, not 1 (got ${auto.code})`);
  expect(/unsafe/.test(auto.out) && /script/.test(auto.out), 'the report carries the core\'s reason and detail (unsafe: script)');
  expect(!/supplied for the preview only/.test(auto.out), 'a refused file is not listed as supplied: nothing of it was drawn');
  const decoded = (v) => { const u = String(v && typeof v === 'object' ? v.url : v);
    return decodeURIComponent(u) + Buffer.from(u.split(',')[1] || '', 'base64').toString('utf8'); };
  expect(!!auto.input && !Object.values(auto.input.assets || {}).some((v) => decoded(v).includes('alert')),
    'the refused markup is not in the page');

  const sized = runCase('refused-sized', 'width: 64px; height: 64px;', 'scripted.svg');
  expect(sized.code === 0, `explicit size: the layout does not depend on the file → 0 (got ${sized.code})`);
  expect(/unsafe/.test(sized.out), 'and the refusal is still reported');
  const box = sized.input && boxOf(sized.input, 'Icon');
  expect(!!box && box.w === 64 && box.h === 64, 'and the box keeps its USS size');
}

console.log('\nimage of unknown size: only the unknown axis is excused (integration audit A1, A2)');
// An Image whose picture the preview could not size has an unknown intrinsic
// size on each axis its USS leaves to content. Only a zero on such an axis is
// the preview's. An explicit 0 and an overflow on a known axis stay defects:
// the same USS gives them with the accepted file too. The accepted file is
// the control in each row. No new Unity measurement; the codes follow the
// SKILL.md contract (explicit 0 and overflow are 1, a preview gap is 3).
const problemLines = (out) => (out.split(/\nproblems \(\d+\)/)[1] || '').split('\n').filter((l) => /^\s+-/.test(l));
for (const [name, style, okCode, refusedCode, want, notWant] of [
  ['ax-width0', 'width: 0px;', 1, 1, /#Icon has no size/, null],
  ['ax-height0', 'height: 0px;', 1, 1, /#Icon has no size/, null],
  ['ax-wide', 'width: 420px;', 1, 1, /#Icon runs outside the panel/, /#Icon has no size/],
  ['ax-width0-h20', 'width: 0px; height: 20px;', 1, 1, /#Icon has no size/, null],
  // Re-audit edge cases (2026-12-14): a zero that a constraint gives, not the picture.
  ['ax-maxw0', 'max-width: 0px;', 1, 1, /#Icon has no size/, null],
  ['ax-maxh0', 'max-height: 0px;', 1, 1, /#Icon has no size/, null],
]) {
  const ok = runCase(name + '-ok', style, 'icon.svg');
  expect(ok.code === okCode, `${name}, accepted file: ${okCode} (got ${ok.code})`);
  const bad = runCase(name + '-refused', style, 'scripted.svg');
  const lines = problemLines(bad.out);
  expect(bad.code === refusedCode, `${name}, refused file: ${refusedCode}, as with the accepted file (got ${bad.code})`);
  expect(lines.some((l) => want.test(l)), `${name}, refused file: the problem names ${want.source}`);
  if (notWant) expect(!lines.some((l) => notWant.test(l)), `${name}, refused file: the unknown axis is not called ${notWant.source}`);
}

const wrapped = (wrapStyle) => `<ui:UXML xmlns:ui="UnityEngine.UIElements">
  <ui:VisualElement name="Root" style="align-items: flex-start; width: 300px; height: 200px;">
    <ui:VisualElement name="Wrap"${wrapStyle ? ` style="${wrapStyle}"` : ''}><ui:Image name="Icon" source="icon.svg" /></ui:VisualElement>
  </ui:VisualElement></ui:UXML>`;
{
  const ok = runCase('wrap-ok', '', 'icon.svg', {}, wrapped(''));
  expect(ok.code === 0, `wrapped, accepted file: 0 (got ${ok.code})`);
  const wb = ok.input && boxOf(ok.input, 'Wrap');
  expect(!!wb && wb.w === 32 && wb.h === 16, `wrapped, accepted file: #Wrap is 32 x 16 (got ${wb && wb.w + ' x ' + wb.h})`);
  for (const [name, file] of [['wrap-refused', 'scripted.svg'], ['wrap-absent', null]]) {
    const r = runCase(name, '', file, {}, wrapped(''));
    expect(r.code === 3, `${name}: an auto-size parent of an image of unknown size → 3, not 1 (got ${r.code})`);
    expect(!problemLines(r.out).some((l) => /#Wrap|#Icon/.test(l)), `${name}: neither #Wrap nor #Icon is a problem`);
  }
  // Re-audit edge cases (2026-12-14): two auto-size levels, and a parent that
  // also holds a child of known size. The accepted file is the control.
  const nested = `<ui:UXML xmlns:ui="UnityEngine.UIElements">
  <ui:VisualElement name="Root" style="align-items: flex-start; width: 300px; height: 200px;">
    <ui:VisualElement name="Outer"><ui:VisualElement name="Wrap"><ui:Image name="Icon" source="icon.svg" /></ui:VisualElement></ui:VisualElement>
  </ui:VisualElement></ui:UXML>`;
  const mixed = (dir) => `<ui:UXML xmlns:ui="UnityEngine.UIElements">
  <ui:VisualElement name="Root" style="align-items: flex-start; width: 300px; height: 200px;">
    <ui:VisualElement name="Wrap" style="flex-direction: ${dir}; align-items: flex-start;"><ui:VisualElement name="Known" style="width: 50px; height: 20px;" /><ui:Image name="Icon" source="icon.svg" /></ui:VisualElement>
  </ui:VisualElement></ui:UXML>`;
  for (const [name, uxml] of [['nested', nested], ['mixed-col', mixed('column')], ['mixed-row', mixed('row')]]) {
    const ok = runCase(name + '-ok', '', 'icon.svg', {}, uxml);
    expect(ok.code === 0, `${name}, accepted file: 0 (got ${ok.code})`);
    const bad = runCase(name + '-refused', '', 'scripted.svg', {}, uxml);
    expect(bad.code === 3, `${name}, refused file: 3 (got ${bad.code})`);
    expect(!problemLines(bad.out).length, `${name}, refused file: no problems (got ${problemLines(bad.out).join(' | ')})`);
  }
  // The cross axis has a size, so only the main axis can be zero: a rule that
  // takes the wrong axis as main lets the zero through.
  const basisIn = (dir) => `<ui:UXML xmlns:ui="UnityEngine.UIElements">
  <ui:VisualElement name="Root" style="flex-direction: ${dir}; align-items: flex-start; width: 300px; height: 200px;">
    <ui:Image name="Icon" source="icon.svg" style="flex-basis: 0px; flex-shrink: 1; ${dir === 'row' ? 'height' : 'width'}: 20px;" />
  </ui:VisualElement></ui:UXML>`;
  for (const dir of ['column', 'row']) {
    const basis = basisIn(dir);
    const ok = runCase('basis0-' + dir + '-ok', '', 'icon.svg', {}, basis);
    const bad = runCase('basis0-' + dir + '-refused', '', 'scripted.svg', {}, basis);
    const okZero = /#Icon has no size/.test(problemLines(ok.out).join('\n'));
    // flex-basis: 0 sets the main axis (height, in a column). Whatever the core
    // gives the accepted file, a refused file must not hide that zero.
    expect(!okZero || (bad.code === 1 && problemLines(bad.out).some((l) => /#Icon has no size/.test(l))),
      `flex-basis 0 in a ${dir}: the refused file keeps the zero the accepted file shows (accepted ${ok.code}, refused ${bad.code})`);
    expect(okZero, `flex-basis 0 in a ${dir}: the accepted file has a zero main axis, so the row above tests something`);
    console.log(`  info flex-basis 0 in a ${dir}: accepted ${ok.code}${okZero ? ' (#Icon has no size)' : ''}, refused ${bad.code}`);
  }
  const zero = runCase('wrap-zero', '', 'scripted.svg', {}, wrapped('height: 0px;'));
  expect(zero.code === 1, `wrapped, parent with an explicit height 0: still 1 (got ${zero.code})`);
  expect(problemLines(zero.out).some((l) => /#Wrap has no size/.test(l)), 'and the problem names #Wrap');
  const wide = runCase('wrap-wide', '', 'scripted.svg', {}, wrapped('width: 420px;'));
  expect(wide.code === 1, `wrapped, parent wider than the panel: still 1 (got ${wide.code})`);
  expect(problemLines(wide.out).some((l) => /#Wrap runs outside the panel/.test(l)), 'and the problem names #Wrap');
  expect(!problemLines(wide.out).some((l) => /has no size/.test(l)), 'and no zero size is blamed on the unknown axis');
}

console.log('\nSVG over the budget: counted on the bytes on disk, and a 3');
{
  const over = runCase('over', '', 'icon.svg', { assetBudget: { perFileMB: 0.0001 } });
  expect(over.code === 3, `over the per-file budget → 3 (got ${over.code})`);
  expect(/over the embed budget \(1\)/.test(over.out) && /icon\.svg/.test(over.out), 'listed over the budget with its path');
  expect(!!over.input && !over.input.assets['icon.svg'], 'and not embedded');
}

console.log('\nthe page reaches the verdict the gate reached');
for (const [name, verdict] of [['auto', /^Pass/], ['refused-auto', /^Incomplete preview/], ['over', /^Incomplete preview/]]) {
  let v = '';
  try {
    v = JSON.parse(execFileSync('node', [ROOT + 'tests/page-verdict.mjs', TMP + name + '.html'],
      { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] })).verdict;
  } catch { /* reported below */ }
  expect(verdict.test(v), `${name}: the page says ${v || '(nothing)'}`);
}

rmSync(TMP, { recursive: true, force: true });
console.log(failures ? `\nFAILED: ${failures}` : '\nSVG assets reach the page and the gate as one prepared result');
process.exit(failures ? 1 : 0);
