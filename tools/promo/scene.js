/*
 * The uxml-author promo scene. The terminal on the left replays one session of the skill;
 * the report lines and exit codes are the real output of this run (window.DATA, written by
 * record.mjs). The browser on the right shows the two preview pages that the same run wrote.
 * window.seek(t) is a pure function of t, so record.mjs can capture frames in any order.
 */
(function () {
  var D = window.DATA;
  var stage = document.getElementById('stage');
  function el(tag, cls, parent, html) {
    var e = document.createElement(tag); e.className = cls; if (html) e.innerHTML = html; parent.appendChild(e); return e;
  }
  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

  var PROMPT = 'Make a settings screen for my Unity game: a sidebar with icons, display options, Apply and Cancel.';
  var DIFF = ['  .btn {', '-     min-width: 240px;', '+     min-width: 88px;'];
  var problemLines = function (text) { return text.split('\n').filter(function (l) { return l.length; }); };

  // [time, class, text, typed?] — a typed line is written at CPS characters a second.
  var CPS = 75;
  var T_PROMPT = 0.4;
  var T_FIX = 6.9;
  var T_RUN2 = 8.2;
  var T_BIND = 10.2;
  var T_END = 13.0;
  var DURATION = T_END + 2.4;
  var ROWS = [
    [2.2, 'tool', '● Skill(uxml-author)'],
    [2.45, 'dim', '  Write Settings.uxml (' + D.uxmlLines + ' lines)'],
    [2.65, 'dim', '  Write Settings.uss (' + D.ussLines + ' lines)'],
    [2.85, 'dim', '  5 SVG icons in "assets", checked by prepareSvg'],
    [3.2, 'cmd', '$ node preview.mjs job.json', true],
  ];
  var T_REPORT1 = 3.2 + 27 / CPS + 0.3;
  problemLines(D.draft.problems).forEach(function (l, i) { ROWS.push([T_REPORT1 + i * 0.12, 'out', l]); });
  ROWS.push([T_REPORT1 + 0.5, 'bad', 'exit ' + D.draft.code]);
  ROWS.push([T_FIX - 0.25, 'out', '']);
  ROWS.push([T_FIX, 'tool', '● The buttons\' min-width squeezes the footer row.']);
  ROWS.push([T_FIX + 0.3, 'dim', DIFF[0]]);
  ROWS.push([T_FIX + 0.5, 'del', DIFF[1]]);
  ROWS.push([T_FIX + 0.8, 'add', DIFF[2], true]);
  ROWS.push([T_RUN2, 'cmd', '$ node preview.mjs job.json', true]);
  var T_REPORT2 = T_RUN2 + 27 / CPS + 0.3;
  problemLines(D.fixed.problems).forEach(function (l, i) { ROWS.push([T_REPORT2 + i * 0.12, 'out', l]); });
  ROWS.push([T_REPORT2 + 0.3, 'good', 'exit ' + D.fixed.code + '  Pass']);
  ROWS.push([T_BIND - 0.2, 'out', '']);
  ROWS.push([T_BIND, 'cmd', '$ node bind-csharp.mjs bind.json', true]);
  var T_BINDOUT = T_BIND + 32 / CPS + 0.3;
  ROWS.push([T_BINDOUT, 'out', D.bind.summary]);
  ROWS.push([T_BINDOUT + 0.15, 'dim', '  SettingsController.Bindings.cs']);
  ROWS.push([T_BINDOUT + 0.3, 'dim', '  SettingsController.cs']);
  ROWS.push([T_BINDOUT + 0.45, 'dim', '  ui-contract.md']);

  // --- frame
  el('div', 'top', stage, '<span class="brand">uxml-author</span><span class="ver">skill for Claude</span><span class="tag">Unity UI Toolkit screens, checked before opening Unity</span>');
  var term = el('div', 'card term', stage);
  el('div', 'tabs', term, '<span class="tab on">Claude Code</span>');
  var src = el('div', 'src', term);
  var lines = el('div', 'lines', src);
  var browser = el('div', 'card browser', stage, '<div class="chrome"><span class="dots"><i></i><i></i><i></i></span><span class="url">Settings.html</span></div>');
  var viewport = el('div', 'viewport', browser);
  el('div', 'empty', viewport, 'The preview page appears here.');
  var frames = ['draft', 'fixed'].map(function (name) {
    var f = el('iframe', '', viewport); f.src = './' + name + '.html'; f.style.opacity = '0'; return f;
  });
  var caption = el('div', 'caption', stage);
  el('div', 'end', stage, '<div class="big">uxml-author</div><div class="pill">a skill for Claude</div>' +
    '<div class="line">Design Unity UI Toolkit screens and see them before Unity does.</div>' +
    '<div class="feat">UXML · USS · browser preview by uxml-preview 0.9.0 · exit codes · C# binding draft · name contract</div>');
  var end = stage.lastChild;

  // The preview page renders after load; wait for its verdict line.
  window.ready = Promise.all(frames.map(function (f) {
    return new Promise(function (resolve) {
      var poll = function () {
        var d = f.contentDocument;
        if (d && d.body && /Pass|Attention/.test(d.body.innerText)) {
          f.contentWindow.scrollTo(16, 140);
          resolve();
        } else setTimeout(poll, 100);
      };
      f.addEventListener('load', poll);
    });
  })).then(function () { window.seek(0); return { duration: DURATION }; });

  // --- timeline
  function clamp(x) { return Math.max(0, Math.min(1, x)); }
  function ease(x) { x = clamp(x); return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; }
  function span(t, a, b) { return ease((t - a) / (b - a)); }

  window.seek = function (t) {
    stage.style.opacity = String(span(t, 0, 0.5));
    var html = [];
    var pn = Math.floor(clamp((t - T_PROMPT) / (PROMPT.length / CPS * 0.6)) * PROMPT.length);
    if (t >= T_PROMPT) html.push('<div class="you">' + esc(PROMPT.slice(0, pn)) + (pn < PROMPT.length ? '<span class="cursor"></span>' : '') + '</div>');
    ROWS.forEach(function (r) {
      if (t < r[0]) return;
      var text = r[2];
      var cursor = false;
      if (r[3]) {
        var n = Math.floor(clamp((t - r[0]) / (text.length / CPS)) * text.length);
        cursor = n < text.length; text = text.slice(0, n);
      }
      html.push('<div class="' + r[1] + '">' + esc(text) + (cursor ? '<span class="cursor"></span>' : '') + '</div>');
    });
    lines.innerHTML = html.join('');
    var over = lines.offsetHeight - (src.offsetHeight - 24);
    lines.style.transform = over > 0 ? 'translateY(' + -over + 'px)' : '';
    frames[0].style.opacity = String(span(t, T_REPORT1 - 0.1, T_REPORT1 + 0.3));
    frames[1].style.opacity = String(span(t, T_REPORT2 - 0.1, T_REPORT2 + 0.3));
    var cap, a, b;
    if (t < T_REPORT1 - 0.2) { cap = 'Describe a screen. Claude writes the <b>UXML</b> and <b>USS</b> with the skill.'; a = 0.5; b = T_REPORT1 - 0.2; }
    else if (t < T_FIX) { cap = 'The skill renders it with <b>uxml-preview</b> and checks it. <b>Exit 1</b> shows what broke.'; a = T_REPORT1 - 0.2; b = T_FIX; }
    else if (t < T_BIND) { cap = 'Claude fixes it before you open Unity. <b>Exit 0</b>, and the page says Pass.'; a = T_FIX; b = T_BIND; }
    else { cap = 'Then a <b>C# binding draft</b> and a <b>name contract</b>, using the same names.'; a = T_BIND; b = T_END; }
    caption.innerHTML = cap;
    caption.style.opacity = String(span(t, a, a + 0.3) * (1 - span(t, b - 0.3, b)));
    end.style.opacity = String(span(t, T_END, T_END + 0.4));
  };
})();
