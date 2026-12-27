(function () {
  'use strict';
  var L = window.Letters, $ = function (id) { return document.getElementById(id); }, r = L.rng(Date.now() % 99991 + 1), ti = 0, round = null, stars = 0, locked = false, LK = 'ar-kids-learned', BK = 'ar-kids-best', learned = {}, best = 0, built = [];
  try { learned = JSON.parse(localStorage.getItem(LK)) || {}; best = +localStorage.getItem(BK) || 0; } catch (e) {}
  function save() { try { localStorage.setItem(LK, JSON.stringify(learned)); localStorage.setItem(BK, String(best)); } catch (e) {} }
  function paintLearned() {
    var n = L.LETTERS.filter(function (x) { return learned[x.ch]; }).length;
    $('learned').textContent = n ? '⭐ ' + n + ' of 28 letters found in the games.' + (n === 28 ? ' All of them, well done!' : '') : 'Play the games and each letter you find gets a star here.';
    Array.prototype.forEach.call($('grid').children, function (b) { b.classList.toggle('done', !!learned[b.textContent]); });
    $('best').textContent = best ? 'Best: ' + best + (best === 1 ? ' star' : ' stars') + ' in a row' : '';
  }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function say(t) { if (!window.speechSynthesis) return; var u = new SpeechSynthesisUtterance(t); u.lang = 'ar-SA'; u.rate = 0.75; var v = speechSynthesis.getVoices().filter(function (x) { return /^ar/i.test(x.lang); })[0]; if (v) u.voice = v; speechSynthesis.cancel(); speechSynthesis.speak(u); }
  Array.prototype.forEach.call(document.querySelectorAll('[role=tab]'), function (t) { t.onclick = function () { Array.prototype.forEach.call(document.querySelectorAll('[role=tab]'), function (x) { x.setAttribute('aria-selected', String(x === t)); }); Array.prototype.forEach.call(document.querySelectorAll('[data-panel]'), function (p) { p.hidden = p.dataset.panel !== t.dataset.tab; }); if (t.dataset.tab === 'play') ask(); }; });
  function hero(x) {
    var h = $('hero'), f = L.forms(x.ch); h.textContent = '';
    h.appendChild(el('div', 'big ar', x.ch));
    var info = el('div');
    var t = el('div', null, x.nameRom + ' · sounds like "' + x.sound + '"'); info.appendChild(t);
    var w = el('div', 'ar'); w.style.fontSize = '1.8rem'; w.dir = 'rtl'; w.appendChild(el('span', 'pic', x.pic + ' ')); w.appendChild(document.createTextNode(x.word)); info.appendChild(w);
    info.appendChild(el('div', 'note', x.mean));
    var forms = el('div', 'forms');
    [['isolated', 'alone'], ['initial', 'start'], ['medial', 'middle'], ['final', 'end']].forEach(function (k) { var d = el('div'); d.appendChild(el('b', 'ar', f[k[0]])); d.appendChild(el('small', null, k[1])); forms.appendChild(d); });
    info.appendChild(forms);
    if (!x.joins) info.appendChild(el('p', 'note', x.ch + ' never joins to the letter after it.'));
    var fam = L.family(x.ch); if (fam.length > 1) info.appendChild(el('p', 'note', 'Same shape, different dots: ' + fam.join('  ')));
    var sy = $('syl'); sy.textContent = ''; sy.appendChild(el('span', 'note', 'With short and long vowels:'));
    L.syllables(x.ch).forEach(function (p) { var b = el('button'); b.type = 'button'; b.appendChild(el('b', 'ar', p.text)); b.appendChild(el('small', null, p.rom)); b.onclick = function () { say(p.text); }; sy.appendChild(b); });
    var b = el('button', null, '🔊 Listen'); b.type = 'button'; b.onclick = function () { say(x.name + '، ' + x.word); }; info.appendChild(b);
    h.appendChild(info);
  }
  L.LETTERS.forEach(function (x) { var b = el('button', null, x.ch); b.type = 'button'; b.setAttribute('aria-label', x.nameRom); b.onclick = function () { hero(x); say(x.name); }; $('grid').appendChild(b); });
  hero(L.LETTERS[0]);
  // build words
  function paintBuilt() {
    var w = built.join(''); $('built').textContent = w || '…';
    var jr = $('joinrow'); jr.textContent = '';
    L.joinForms(w).forEach(function (f) { var d = el('div'); d.appendChild(el('b', null, f.text)); d.appendChild(el('small', null, { isolated: 'alone', initial: 'start', medial: 'middle', final: 'end' }[f.form])); jr.appendChild(d); });
  }
  L.LETTERS.forEach(function (x) { var b = el('button', null, x.ch); b.type = 'button'; b.setAttribute('aria-label', 'Add ' + x.nameRom); b.onclick = function () { if (built.length < 12) { built.push(x.ch); paintBuilt(); } }; $('bGrid').appendChild(b); });
  $('bBack').onclick = function () { built.pop(); paintBuilt(); }; $('bClear').onclick = function () { built = []; paintBuilt(); }; $('bSay').onclick = function () { if (built.length) say(built.join('')); };
  paintBuilt();
  L.NUMBERS.forEach(function (n) { var b = el('button'); b.type = 'button'; b.appendChild(el('b', null, n.digit)); b.appendChild(el('span', null, String(n.n))); b.appendChild(el('small', null, n.word)); b.onclick = function () { say(n.word); }; $('nums').appendChild(b); });
  L.COLOURS.forEach(function (c) { var b = el('button'); b.type = 'button'; var sw = el('span', 'sw'); sw.style.background = c.hex; b.appendChild(sw); b.appendChild(el('b', null, c.word)); b.appendChild(el('small', null, c.mean)); b.onclick = function () { say(c.word); }; $('cols').appendChild(b); });
  // trace
  var pad = $('pad'), g = pad.getContext && pad.getContext('2d'), drawing = false;
  function trace() { var x = L.LETTERS[ti]; $('ghost').textContent = L.forms(x.ch)[$('tForm').value]; $('ghost').hidden = !$('tGuide').checked; $('tName').textContent = x.ch + ' ' + x.name + ' (' + x.nameRom + ')'; if (g) g.clearRect(0, 0, pad.width, pad.height); }
  function pos(e) { var b = pad.getBoundingClientRect(); return [(e.clientX - b.left) / (b.width || 1) * pad.width, (e.clientY - b.top) / (b.height || 1) * pad.height]; }
  if (g) {
    pad.addEventListener('pointerdown', function (e) { drawing = true; var p = pos(e); g.beginPath(); g.moveTo(p[0], p[1]); g.lineWidth = 26; g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = '#e67e22'; });
    pad.addEventListener('pointermove', function (e) { if (drawing) { var p = pos(e); g.lineTo(p[0], p[1]); g.stroke(); } });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (k) { pad.addEventListener(k, function () { drawing = false; }); });
  }
  $('tPrev').onclick = function () { ti = (ti + 27) % 28; trace(); }; $('tNext').onclick = function () { ti = (ti + 1) % 28; trace(); }; $('tClear').onclick = trace; $('tForm').onchange = trace; $('tGuide').onchange = function () { $('ghost').hidden = !$('tGuide').checked; }; trace();
  $('tPrint').onclick = function () {
    var x = L.LETTERS[ti], f = L.forms(x.ch), sh = $('sheet'); sh.textContent = ''; sh.appendChild(el('h2', null, 'Practice: ' + x.ch + ' ' + x.name + ' (' + x.nameRom + ')'));
    ['isolated', 'initial', 'medial', 'final'].forEach(function (k) { var row = el('div', 'srow ar'); row.dir = 'rtl'; row.appendChild(el('span', 'model', f[k])); for (var i = 0; i < 5; i++) row.appendChild(el('span', 'trace', f[k])); sh.appendChild(row); });
    var w = el('div', 'srow ar'); w.dir = 'rtl'; w.appendChild(el('span', 'model', x.pic)); w.appendChild(el('span', 'trace wide', x.word)); w.appendChild(el('span', 'trace wide', x.word)); sh.appendChild(w);
    document.body.classList.add('printSheet'); try { window.print(); } catch (e) {} setTimeout(function () { document.body.classList.remove('printSheet'); }, 600);
  };
  // play
  function ask() {
    locked = false; var kind = $('game').value, p = $('gPrompt'); p.textContent = ''; $('spell').hidden = kind !== 'spell'; $('gOpts').hidden = kind === 'spell';
    if (kind === 'spell') return askSpell(p);
    round = L.round(kind === 'dots' ? 'word' : kind, r, +$('upTo').value);
    if (kind === 'dots') {
      var dots = { 'ب': 1, 'ت': 2, 'ث': 3, 'ج': 1, 'خ': 1, 'ذ': 1, 'ز': 1, 'ش': 3, 'ض': 1, 'ظ': 1, 'غ': 1, 'ف': 1, 'ق': 2, 'ن': 1, 'ي': 2 }, n = dots[round.item.ch] || 0;
      round = { kind: 'dots', item: round.item, answer: String(n), options: ['0', '1', '2', '3'] };
      p.appendChild(el('div', 'ar bigq', round.item.ch)); p.appendChild(el('div', 'note', 'How many dots does this letter have?'));
    } else
    if (round.kind === 'word') { p.appendChild(el('div', null, round.item.pic)); var w = el('div', 'ar', round.item.word.replace(/^./, '_')); w.style.fontSize = '1.6rem'; p.appendChild(w); }
    else if (round.kind === 'shape') { var s = el('div', 'ar', round.shape.text); p.appendChild(s); p.appendChild(el('div', 'note', 'This is the ' + { initial: 'start', medial: 'middle', final: 'end' }[round.shape.key] + ' shape. Which letter is it?')); }
    else { var b = el('button', null, '🔊 Play sound'); b.type = 'button'; b.onclick = function () { say(round.item.name); }; p.appendChild(b); say(round.item.name); }
    var box = $('gOpts'); box.textContent = '';
    round.options.forEach(function (o) { var b = el('button', null, o); b.type = 'button'; b.onclick = function () { pick(b, o); }; box.appendChild(b); });
  }
  function pick(b, o) {
    if (locked) return; locked = true;
    if (o === round.answer) { b.className = 'right'; win(); stars++; paintStars(); say(round.item.word); setTimeout(ask, 1200); }
    else { stars = 0; paintStars(); b.className = 'wrong'; setTimeout(function () { b.className = ''; locked = false; }, 700); }
  }
  function paintStars() { $('stars').textContent = new Array(Math.min(stars, 20) + 1).join('⭐') + (stars > 20 ? ' ' + stars : ''); if (stars > best) { best = stars; save(); } paintLearned(); }
  function win() { if (round && round.item && !learned[round.item.ch]) { learned[round.item.ch] = 1; save(); } }
  function askSpell(p) {
    var q = L.spellRound(r, +$('upTo').value), got = []; round = { kind: 'spell', item: q.item };
    p.appendChild(el('div', 'pic', q.item.pic)); p.appendChild(el('div', 'note', 'Tap the letters of "' + q.item.mean + '" from right to left.'));
    var line = el('div', 'ar slots'); line.dir = 'rtl'; p.appendChild(line);
    function paint() { line.textContent = q.letters.map(function (c, i) { return i < got.length ? c : '_'; }).join(' '); }
    var box = $('spell'); box.textContent = '';
    q.tiles.forEach(function (c) { var b = el('button', null, c); b.type = 'button'; b.onclick = function () {
      if (locked) return;
      if (c === q.letters[got.length]) { got.push(c); b.disabled = true; paint(); if (got.length === q.letters.length) { locked = true; line.textContent = q.item.word; win(); stars++; paintStars(); say(q.item.word); setTimeout(ask, 1500); } }
      else { stars = 0; paintStars(); b.className = 'wrong'; setTimeout(function () { b.className = ''; }, 600); }
    }; box.appendChild(b); });
    paint(); say(q.item.word);
  }
  $('game').onchange = ask; $('upTo').onchange = ask;
  paintLearned();
})();
