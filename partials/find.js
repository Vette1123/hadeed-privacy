// The library's search box. The moves come in one file (findIndex in scripts/build-exercises.mjs), asked for when
// the box is first used: each has its name, its name in the other language and what the gym calls it, its muscle
// and its tool. The well-known ones come first.
var libraryFind = (function () {
  // One spelling for each word: no marks, one alef, no "the" (ال), no hyphens, no plural s or es.
  function words(s) {
    return s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f\u064b-\u065f\u0670\u0640]/g, '')
      .replace(/[أإآٱ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي')
      .split(/[^\p{L}\p{N}]+/u).filter(Boolean)
      .map(function (w) {
        // The article only where a word is left behind it: آلة (machine) is not "the" and a letter.
        w = w.replace(/^[بو]?ال(?=\p{L}{3}|$)/u, '').replace(/^كيبل/, 'كابل');
        return w === 'ups' ? 'up' : w === 'lats' ? w : w.length > 3 ? w.replace(/ies$/, 'y').replace(/(ch|sh|ss|x|y)es$/, '$1').replace(/([^s])s$/, '$1') : w;
      })
      .filter(Boolean);
  }
  function entry(name, more, known) {
    var own = words(name);
    var all = own.concat(words(more));
    return { own: ' ' + own.join(' '), ownRun: own.join(''), all: ' ' + all.join(' '), run: all.join(''), known: known };
  }
  // Every word typed begins a word of the exercise; or, typed as one ("pushup"), runs across two.
  function search(list, q) {
    var ask = words(q);
    if (!ask.length) return [];
    var run = ask.join('');
    var has = function (text) { return ask.every(function (w) { return text.indexOf(' ' + w) >= 0; }); };
    var across = function (text) { return run.length > 4 && text.indexOf(run) >= 0; };
    var score = function (e) { return (has(e.own) || across(e.ownRun) ? 0 : 2) + (e.known ? 0 : 1); };
    return list.filter(function (e) { return has(e.all) || across(e.run); })
      .map(function (e, i) { return { e: e, s: score(e), i: i }; })
      .sort(function (a, b) { return a.s - b.s || a.i - b.i; })
      .map(function (x) { return x.e; });
  }
  /** The moves of the index file, ready to be searched. */
  function entries(index) {
    return index.moves.map(function (row) {
      var muscle = index.muscles[row[3].split('|')[1]];
      var e = entry(row[1], row[2] + ', ' + muscle[1] + ', ' + index.gear[row[4]], !!row[5]);
      e.slug = row[0];
      e.name = row[1];
      e.move = row[3];
      e.group = muscle[0];
      return e;
    });
  }
  return { words: words, entries: entries, search: search };
})();

(function () {
  var box = document.querySelector('.find');
  if (!box) return;
  var MOST = 60;
  var input = box.querySelector('input');
  var note = box.querySelector('.find-n');
  var out = document.querySelector('.found');
  var list;
  function load() {
    list = list || fetch(box.dataset.list).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.json();
    }).then(libraryFind.entries);
    list.catch(function () { list = null; }); // the next letter asks again
    return list;
  }
  function card(e) {
    var li = document.createElement('li');
    var a = document.createElement('a');
    a.href = box.dataset.root + e.slug;
    var img = new Image(88, 88);
    img.alt = '';
    img.loading = 'lazy';
    img.dataset.move = e.move; // it moves while pointed at, like every other tile
    img.src = box.dataset.img + e.slug + '.webp';
    var text = document.createElement('span');
    var name = document.createElement('b');
    name.textContent = e.name;
    var group = document.createElement('span');
    group.textContent = e.group;
    text.append(name, group);
    a.append(img, text);
    li.append(a);
    return li;
  }
  function show(hits, text) {
    // Nothing found: the lists stay, so the way on is right under the message.
    document.documentElement.classList.toggle('finding', hits.length > 0);
    note.textContent = text.replace('{n}', hits.length).replace('{m}', MOST);
    out.replaceChildren.apply(out, hits.slice(0, MOST).map(card));
  }
  function find() {
    var asked = input.value;
    if (!libraryFind.words(asked).length) return show([], '');
    load().then(function (all) {
      if (input.value !== asked) return; // more was typed since: that search answers
      var hits = libraryFind.search(all, asked);
      show(hits, hits.length > MOST ? note.dataset.many : hits.length ? note.dataset.some : note.dataset.none);
    }, function () {
      if (input.value === asked) show([], note.dataset.lost);
    });
  }
  box.hidden = false;
  box.addEventListener('submit', function (e) { e.preventDefault(); input.blur(); });
  input.addEventListener('focus', load);
  input.addEventListener('input', find);
  // Coming back from an exercise, the browser may put the word back without an input event.
  addEventListener('pageshow', find);
  var asked = new URLSearchParams(location.search).get('q');
  if (asked) input.value = asked;
  find();
})();
