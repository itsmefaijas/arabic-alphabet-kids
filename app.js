(function () {
  'use strict';
  var L = window.Letters, $ = function (id) { return document.getElementById(id); }, r = L.rng(Date.now() % 99991 + 1), ti = 0, round = null, stars = 0, locked = false;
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
    var b = el('button', null, '🔊 Listen'); b.type = 'button'; b.onclick = function () { say(x.name + '، ' + x.word); }; info.appendChild(b);
    h.appendChild(info);
  }
  L.LETTERS.forEach(function (x) { var b = el('button', null, x.ch); b.type = 'button'; b.setAttribute('aria-label', x.nameRom); b.onclick = function () { hero(x); say(x.name); }; $('grid').appendChild(b); });
  hero(L.LETTERS[0]);
  // trace
  var pad = $('pad'), g = pad.getContext && pad.getContext('2d'), drawing = false;
  function trace() { var x = L.LETTERS[ti]; $('ghost').textContent = x.ch; $('tName').textContent = x.ch + ' ' + x.name + ' (' + x.nameRom + ')'; if (g) g.clearRect(0, 0, pad.width, pad.height); }
  function pos(e) { var b = pad.getBoundingClientRect(); return [(e.clientX - b.left) / (b.width || 1) * pad.width, (e.clientY - b.top) / (b.height || 1) * pad.height]; }
  if (g) {
    pad.addEventListener('pointerdown', function (e) { drawing = true; var p = pos(e); g.beginPath(); g.moveTo(p[0], p[1]); g.lineWidth = 26; g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = '#e67e22'; });
    pad.addEventListener('pointermove', function (e) { if (drawing) { var p = pos(e); g.lineTo(p[0], p[1]); g.stroke(); } });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (k) { pad.addEventListener(k, function () { drawing = false; }); });
  }
  $('tPrev').onclick = function () { ti = (ti + 27) % 28; trace(); }; $('tNext').onclick = function () { ti = (ti + 1) % 28; trace(); }; $('tClear').onclick = trace; trace();
  // play
  function ask() {
    locked = false; round = L.round($('game').value, r, +$('upTo').value); var p = $('gPrompt'); p.textContent = '';
    if (round.kind === 'word') { p.appendChild(el('div', null, round.item.pic)); var w = el('div', 'ar', round.item.word.replace(/^./, '_')); w.style.fontSize = '1.6rem'; p.appendChild(w); }
    else if (round.kind === 'shape') { var s = el('div', 'ar', round.shape.text); p.appendChild(s); p.appendChild(el('div', 'note', 'This is the ' + { initial: 'start', medial: 'middle', final: 'end' }[round.shape.key] + ' shape. Which letter is it?')); }
    else { var b = el('button', null, '🔊 Play sound'); b.type = 'button'; b.onclick = function () { say(round.item.name); }; p.appendChild(b); say(round.item.name); }
    var box = $('gOpts'); box.textContent = '';
    round.options.forEach(function (o) { var b = el('button', null, o); b.type = 'button'; b.onclick = function () { pick(b, o); }; box.appendChild(b); });
  }
  function pick(b, o) {
    if (locked) return; locked = true;
    if (o === round.answer) { b.className = 'right'; stars++; $('stars').textContent = new Array(Math.min(stars, 20) + 1).join('⭐') + (stars > 20 ? ' ' + stars : ''); say(round.item.word); setTimeout(ask, 1200); }
    else { b.className = 'wrong'; setTimeout(function () { b.className = ''; locked = false; }, 700); }
  }
  $('game').onchange = ask; $('upTo').onchange = ask;
})();
