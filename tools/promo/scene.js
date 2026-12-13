/*
 * The uxml-author promo scene: one agent chat session with the skill. The person types,
 * the agent answers and calls the skill's tools, and the preview pane shows the pages the
 * tools wrote. Every tool result (report lines, exit codes, file names) is the real output
 * of this run (window.DATA, written by record.mjs).
 * window.seek(t) is a pure function of t, so record.mjs can capture frames in any order.
 */
(function () {
  var D = window.DATA;
  var stage = document.getElementById('stage');
  function el(tag, cls, parent, html) {
    var e = document.createElement(tag); e.className = cls; if (html) e.innerHTML = html; parent.appendChild(e); return e;
  }
  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  var lines = function (text) { return text.split('\n').filter(function (l) { return l.length; }); };

  // The conversation. A user line is typed in the composer, then sent; an agent line
  // streams in; a tool call runs, then shows its result.
  var SCRIPT = [
    { kind: 'user', text: 'Make a settings screen for my Unity game: a sidebar with icons, display options, Apply and Cancel.' },
    { kind: 'agent', text: 'I\'ll write the UXML and USS with uxml-author, then check them in the preview.' },
    { kind: 'tool', name: 'Write', arg: 'Settings.uxml', code: null, body: ['<span class="dim">' + D.uxmlLines + ' lines</span>'] },
    { kind: 'tool', name: 'Write', arg: 'Settings.uss', code: null, body: ['<span class="dim">' + D.ussLines + ' lines, 5 SVG icons in "assets"</span>'] },
    { kind: 'tool', name: 'Run', arg: 'preview.mjs job.json', code: D.draft.code, preview: 0,
      body: lines(D.draft.problems).map(esc) },
    { kind: 'agent', text: 'The check found two problems. The buttons\' min-width squeezes the footer: the restart note collapses and Apply overflows the panel. I\'ll fix them.' },
    { kind: 'tool', name: 'Edit', arg: 'Settings.uss', code: null,
      body: ['<span class="dim">  .btn {</span>', '<span class="del">-     min-width: 240px;</span>', '<span class="add">+     min-width: 88px;</span>'] },
    { kind: 'tool', name: 'Run', arg: 'preview.mjs job.json', code: D.fixed.code, preview: 1,
      body: lines(D.fixed.problems).map(esc).concat(['<span class="good">Pass</span>']) },
    { kind: 'agent', text: 'Fixed. The preview passes, and the page on the right is the exact one it checked.' },
    { kind: 'user', text: 'Nice. Can I get the C# for it?' },
    { kind: 'tool', name: 'Run', arg: 'bind-csharp.mjs bind.json', code: D.bind.code,
      body: [esc(D.bind.summary), '<span class="dim">SettingsController.Bindings.cs  SettingsController.cs  ui-contract.md</span>'] },
    { kind: 'agent', text: 'Done. The .Bindings.cs file is rewritten on every run; SettingsController.cs is yours to edit. ui-contract.md lists the names the C# uses.' },
  ];
  var TYPE_CPS = 42, STREAM_CPS = 130;
  var t = 0.6;
  SCRIPT.forEach(function (s) {
    s.start = t;
    if (s.kind === 'user') { s.typeEnd = t + s.text.length / TYPE_CPS; s.shown = s.typeEnd + 0.35; t = s.shown + 0.5; }
    else if (s.kind === 'agent') { s.shown = t; s.end = t + s.text.length / STREAM_CPS; t = s.end + 0.45; }
    else { s.shown = t; s.done = t + (s.name === 'Run' ? 0.9 : 0.45); t = s.done + 0.25 + s.body.length * 0.12 + (s.code ? 0.9 : 0.25); }
  });
  var T_END = t + 1.2;
  var DURATION = T_END + 2.6;

  // --- frame
  el('div', 'bar', stage, '<span class="dot"></span><span class="title">New session</span><span class="skill">skill: uxml-author</span><span class="right">Unity UI Toolkit screens, checked before opening Unity</span>');
  var chat = el('div', 'chat', stage);
  var log = el('div', 'log', chat);
  var composer = el('div', 'composer', chat);
  var pane = el('div', 'pane', stage, '<div class="ptabs"><span class="ptab on">Settings.html</span><span class="ptab">Report</span></div>');
  var view = el('div', 'view', pane);
  el('div', 'empty', view, 'The preview page will open here.');
  var frames = ['draft', 'fixed'].map(function (name) {
    var f = el('iframe', '', view); f.src = './' + name + '.html'; f.style.opacity = '0'; return f;
  });
  var end = el('div', 'end', stage, '<div class="big">uxml-author</div><div class="pill">a skill for Claude and other agents</div>' +
    '<div class="line">Design Unity UI Toolkit screens and see them before Unity does.</div>' +
    '<div class="feat">UXML · USS · browser preview by uxml-preview 0.9.0 · exit codes · C# binding draft · name contract</div>');

  window.ready = Promise.all(frames.map(function (f) {
    return new Promise(function (resolve) {
      var poll = function () {
        var d = f.contentDocument;
        if (d && d.body && /Pass|Attention/.test(d.body.innerText)) { f.contentWindow.scrollTo(16, 140); resolve(); }
        else setTimeout(poll, 100);
      };
      f.addEventListener('load', poll);
    });
  })).then(function () { window.seek(0); return { duration: DURATION }; });

  function clamp(x) { return Math.max(0, Math.min(1, x)); }
  function ease(x) { x = clamp(x); return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; }
  function span(t, a, b) { return ease((t - a) / (b - a)); }

  window.seek = function (t) {
    stage.style.opacity = String(span(t, 0, 0.5));
    var html = [];
    var typing = null;
    var preview = -1;
    SCRIPT.forEach(function (s) {
      if (t < s.start) return;
      if (s.kind === 'user') {
        if (t < s.shown) { typing = s; return; }
        html.push('<div class="msg user"><div class="bubble">' + esc(s.text) + '</div></div>');
      } else if (s.kind === 'agent') {
        var n = Math.floor(clamp((t - s.shown) / (s.end - s.shown)) * s.text.length);
        html.push('<div class="msg agent"><div class="av">✦</div><div class="text">' + esc(s.text.slice(0, n)) + '</div></div>');
      } else {
        var done = t >= s.done;
        var state = !done ? 'run' : s.code === null || s.code === 0 ? 'ok' : 'fail';
        var head = '<div class="head"><span class="icon ' + state + '"></span><span class="name">' + s.name + '</span><span class="arg">' + esc(s.arg) + '</span>' +
          (done && s.code !== null ? '<span class="code ' + (s.code === 0 ? 'ok' : 'fail') + '">exit ' + s.code + '</span>' : '') + '</div>';
        var shown = done ? Math.floor((t - s.done) / 0.12) + 1 : 0;
        var body = shown > 0 ? '<div class="body">' + s.body.slice(0, shown).join('\n') + '</div>' : '';
        html.push('<div class="tool">' + head + body + '</div>');
        if (done && s.preview !== undefined) preview = s.preview;
      }
    });
    log.innerHTML = html.join('');
    var room = chat.offsetHeight - 92;
    var over = log.offsetHeight - room;
    log.style.transform = over > 0 ? 'translateY(' + -over + 'px)' : '';
    if (typing) {
      var k = Math.floor(clamp((t - typing.start) / (typing.typeEnd - typing.start)) * typing.text.length);
      var shownText = typing.text.slice(0, k);
      var max = 58;
      if (shownText.length > max) shownText = '…' + shownText.slice(-max);
      composer.innerHTML = '<span>' + esc(shownText) + '</span><span class="cursor"></span><span class="send on"></span>';
    } else composer.innerHTML = '<span class="ph">Message the agent</span><span class="send"></span>';
    frames.forEach(function (f, i) { f.style.opacity = preview === i ? '1' : '0'; });
    end.style.opacity = String(span(t, T_END, T_END + 0.4));
  };
})();
