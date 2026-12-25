/* Arabic letters for children. Browser: window.Letters. Node: require('./letters.js'). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Letters = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var ZWJ = '\u200D';
  var DATA = [
    ['ا', 'ألف', 'alif', 'a', 'أسد', 'lion', '🦁'], ['ب', 'باء', 'baa', 'b', 'بطة', 'duck', '🦆'], ['ت', 'تاء', 'taa', 't', 'تفاحة', 'apple', '🍎'], ['ث', 'ثاء', 'thaa', 'th', 'ثعلب', 'fox', '🦊'],
    ['ج', 'جيم', 'jeem', 'j', 'جمل', 'camel', '🐫'], ['ح', 'حاء', 'ḥaa', 'ḥ', 'حصان', 'horse', '🐎'], ['خ', 'خاء', 'khaa', 'kh', 'خروف', 'sheep', '🐑'], ['د', 'دال', 'daal', 'd', 'دب', 'bear', '🐻'],
    ['ذ', 'ذال', 'dhaal', 'dh', 'ذرة', 'corn', '🌽'], ['ر', 'راء', 'raa', 'r', 'ريشة', 'feather', '🪶'], ['ز', 'زاي', 'zaay', 'z', 'زرافة', 'giraffe', '🦒'], ['س', 'سين', 'seen', 's', 'سمكة', 'fish', '🐟'],
    ['ش', 'شين', 'sheen', 'sh', 'شمس', 'sun', '☀️'], ['ص', 'صاد', 'ṣaad', 'ṣ', 'صقر', 'falcon', '🦅'], ['ض', 'ضاد', 'ḍaad', 'ḍ', 'ضفدع', 'frog', '🐸'], ['ط', 'طاء', 'ṭaa', 'ṭ', 'طائرة', 'aeroplane', '✈️'],
    ['ظ', 'ظاء', 'ẓaa', 'ẓ', 'ظرف', 'envelope', '✉️'], ['ع', 'عين', 'ʿayn', 'ʿ', 'عين', 'eye', '👁️'], ['غ', 'غين', 'ghayn', 'gh', 'غزال', 'gazelle', '🦌'], ['ف', 'فاء', 'faa', 'f', 'فيل', 'elephant', '🐘'],
    ['ق', 'قاف', 'qaaf', 'q', 'قمر', 'moon', '🌙'], ['ك', 'كاف', 'kaaf', 'k', 'كتاب', 'book', '📖'], ['ل', 'لام', 'laam', 'l', 'ليمون', 'lemon', '🍋'], ['م', 'ميم', 'meem', 'm', 'موز', 'banana', '🍌'],
    ['ن', 'نون', 'noon', 'n', 'نحلة', 'bee', '🐝'], ['ه', 'هاء', 'haa', 'h', 'هدية', 'gift', '🎁'], ['و', 'واو', 'waaw', 'w', 'وردة', 'rose', '🌹'], ['ي', 'ياء', 'yaa', 'y', 'يد', 'hand', '✋']
  ];
  var NON_JOINING = 'اأإآدذرزو';
  var LETTERS = DATA.map(function (r, i) { return { n: i + 1, ch: r[0], name: r[1], nameRom: r[2], sound: r[3], word: r[4], mean: r[5], pic: r[6], joins: NON_JOINING.indexOf(r[0]) < 0 }; });
  /** the four positional shapes, drawn with zero-width joiners so the font picks the right form */
  function forms(ch) {
    var joins = NON_JOINING.indexOf(ch) < 0;
    return { isolated: ch, initial: joins ? ch + ZWJ : ch, medial: joins ? ZWJ + ch + ZWJ : ZWJ + ch, final: ZWJ + ch };
  }
  function base(word) { return String(word).replace(/[\u064B-\u065F]/g, '').replace(/[أإآ]/g, 'ا')[0]; }
  function rng(seed) { var s = seed >>> 0 || 1; return function () { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
  function shuffle(a, r) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  /** game rounds. kind: 'word' (picture → first letter), 'shape' (shape → letter), 'sound' (sound → letter) */
  function round(kind, r, upTo) {
    var pool = LETTERS.slice(0, upTo || LETTERS.length), ans = pool[Math.floor(r() * pool.length)], f = forms(ans.ch);
    var others = shuffle(LETTERS.filter(function (x) { return x.ch !== ans.ch; }), r).slice(0, 3), opts = shuffle([ans].concat(others), r).map(function (x) { return x.ch; });
    var shapeKey = ['initial', 'medial', 'final'][Math.floor(r() * 3)];
    return { kind: kind, answer: ans.ch, options: opts, item: ans, shape: kind === 'shape' ? { key: shapeKey, text: f[shapeKey] } : null };
  }
  return { LETTERS: LETTERS, ZWJ: ZWJ, forms: forms, base: base, rng: rng, shuffle: shuffle, round: round };
});
