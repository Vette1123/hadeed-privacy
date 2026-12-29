// The library's search box. Every exercise is already on the page as a link, so this only reads
// them: its name, and in data-k its name in the other language, what the gym calls it, the muscle
// and the tool. data-s marks the well-known moves, which come first.
var libraryFind = (function () {
  // One spelling for each word: no marks, one alef, no "the" (ال), no hyphens, no plural s or es.
  function words(s) {
    return s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f\u064b-\u065f\u0670\u0640]/g, '')
      .replace(/[أإآٱ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي')
      .split(/[^\p{L}\p{N}]+/u).filter(Boolean)
      .map(function (w) {
        w = w.replace(/^[بو]?ال(?=\p{L}|$)/u, '');
        return w === 'ups' ? 'up' : w.length > 3 ? w.replace(/(ch|sh|ss|x|y)es$/, '$1').replace(/([^s])s$/, '$1') : w;
      })
      .filter(Boolean);
  }
  function entry(name, more, known) {
    var own = words(name);
    var all = own.concat(words(more));
    return { own: ' ' + own.join(' '), all: ' ' + all.join(' '), run: all.join(''), known: known };
  }
  // Every word typed begins a word of the exercise; or, typed as one ("pushup"), runs across two.
  function search(list, q) {
    var ask = words(q);
    if (!ask.length) return [];
    var run = ask.join('');
    var has = function (text) { return ask.every(function (w) { return text.indexOf(' ' + w) >= 0; }); };
    var score = function (e) { return (has(e.own) ? 0 : 2) + (e.known ? 0 : 1); };
    return list.filter(function (e) { return has(e.all) || (run.length > 4 && e.run.indexOf(run) >= 0); })
      .map(function (e, i) { return { e: e, s: score(e), i: i }; })
      .sort(function (a, b) { return a.s - b.s || a.i - b.i; })
      .map(function (x) { return x.e; });
  }
  return { words: words, entry: entry, search: search };
})();

(function () {
  var box = document.querySelector('.find');
  if (!box) return;
  var input = box.querySelector('input');
  var note = box.querySelector('.find-n');
  var out = document.querySelector('.found');
  var list = [].map.call(document.querySelectorAll('.az a'), function (a) {
    var e = libraryFind.entry(a.textContent, a.dataset.k || '', 's' in a.dataset);
    e.a = a;
    return e;
  });
  function card(e) {
    var li = document.createElement('li');
    var a = document.createElement('a');
    a.href = e.a.href;
    var img = new Image(88, 88);
    img.alt = '';
    img.loading = 'lazy';
    img.dataset.move = e.a.dataset.m; // it moves while pointed at, like every other tile
    img.src = box.dataset.img + e.a.pathname.split('/').pop() + '.webp';
    var text = document.createElement('span');
    var name = document.createElement('b');
    name.textContent = e.a.textContent;
    var group = document.createElement('span');
    group.textContent = e.a.closest('section').querySelector('h2').textContent;
    text.append(name, group);
    a.append(img, text);
    li.append(a);
    return li;
  }
  function find() {
    var asked = libraryFind.words(input.value).length > 0;
    var hits = libraryFind.search(list, input.value);
    // Nothing found: the lists stay, so the way on is right under the message.
    document.documentElement.classList.toggle('finding', hits.length > 0);
    note.textContent = !asked ? '' : hits.length ? note.dataset.some.replace('{n}', hits.length) : note.dataset.none;
    out.replaceChildren.apply(out, hits.map(card));
  }
  box.hidden = false;
  box.addEventListener('submit', function (e) { e.preventDefault(); input.blur(); });
  input.addEventListener('input', find);
  // Coming back from an exercise, the browser may put the word back without an input event.
  addEventListener('pageshow', find);
  var asked = new URLSearchParams(location.search).get('q');
  if (asked) input.value = asked;
  find();
})();
