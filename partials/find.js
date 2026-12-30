// The library's search box and its three filters, on the library page and on every muscle and equipment page. The
// moves come in one file (findIndex in scripts/build-exercises.mjs), asked for when the box is first used: each has
// its name, its name in the other language and what the gym calls it, its muscle, its tool and its level. The
// well-known ones come first.
var libraryFind = (function () {
  // One spelling for each word: no marks, one alef, no "the" (ال), no hyphens, no plural s or es.
  function words(s) {
    return s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f\u064b-\u065f\u0670\u0640]/g, '')
      .replace(/[أإآٱ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي')
      .split(/[^\p{L}\p{N}]+/u).filter(Boolean)
      .map(function (w) {
        // The article only where a word is left behind it: آلة (machine) is not "the" and a letter.
        w = w.replace(/^[بو]?ال(?=\p{L}{2}|$)/u, '').replace(/^كيبل/, 'كابل');
        return w === 'ups' ? 'up' : w === 'lats' ? w : w.length > 3 ? w.replace(/ies$/, 'y').replace(/(ch|sh|ss|x|y)es$/, '$1').replace(/([^s])s$/, '$1') : w;
      })
      .filter(Boolean);
  }
  function entry(name, more, known) {
    var own = words(name);
    var all = own.concat(words(more));
    return { own: ' ' + own.join(' '), ownRun: own.join(''), all: ' ' + all.join(' '), run: all.join(''), known: known };
  }
  // Every word typed begins a word of the exercise; or, typed as one ("pushup"), runs across two. No word: all of them.
  function search(list, q) {
    var ask = words(q);
    if (!ask.length) return list;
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
      var muscle = row[3].split('|')[1];
      var e = entry(row[1], row[2] + ', ' + index.muscles[muscle][1] + ', ' + index.gear[row[4]], !!row[5]);
      e.slug = row[0];
      e.name = row[1];
      e.move = row[3];
      e.muscle = muscle;
      e.gear = row[4].toLowerCase();
      e.level = index.levels[row[6] || 0];
      e.home = !!row[7];
      return e;
    });
  }
  /** The moves of the picked muscle, tool and level; '' is any. 'home' is no tool of the app's: it is the moves that need none. */
  function pick(list, by) {
    return list.filter(function (e) {
      return (!by.muscle || e.muscle === by.muscle) && (!by.level || e.level === by.level)
        && (!by.gear || (by.gear === 'home' ? e.home : e.gear === by.gear));
    });
  }
  return { words: words, entries: entries, pick: pick, search: search };
})();

(function () {
  var box = document.querySelector('.find');
  if (!box) return;
  var STEP = 60;
  var input = box.querySelector('input');
  var picks = Array.from(box.querySelectorAll('select'));
  var fields = [input].concat(picks);
  var note = box.querySelector('.find-n');
  var clear = box.querySelector('.find-clear');
  var out = document.querySelector('.found');
  var more = document.querySelector('.found-more');
  var hits = [], turn = 0, got = false, list;
  // What a field holds before anybody touches it: the page about the chest starts on the chest.
  function own(f) { return f.options ? f.querySelector('[selected]').value : ''; }
  function load() {
    list = list || fetch(box.dataset.list).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.json();
    }).then(libraryFind.entries);
    list.then(function () { got = true; }, function () {});
    list.catch(function () { list = null; }); // the next letter or pick asks again
    return list;
  }
  // "Barbell · Beginner", in the page's own words; the muscle too, unless it is the picked one.
  function facts(e) {
    return picks.filter(function (s) { return s.name !== 'muscle' || s.value !== e.muscle; })
      .map(function (s) { return s.querySelector('[value="' + e[s.name] + '"]').text; }).join(' · ');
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
    var about = document.createElement('span');
    about.textContent = facts(e);
    text.append(name, about);
    a.append(img, text);
    li.append(a);
    return li;
  }
  function draw() {
    var from = out.children.length;
    out.append.apply(out, hits.slice(from, from + STEP).map(card));
    more.hidden = out.children.length >= hits.length;
    return out.children[from];
  }
  function show(found, text) {
    hits = found;
    // Nothing found: the lists stay, so the way on is right under the message.
    document.documentElement.classList.toggle('finding', hits.length > 0);
    // As the page writes its own counts: 2038 in Arabic, 2,038 in English.
    note.textContent = text.replace('{n}', document.documentElement.lang === 'ar' ? hits.length : hits.length.toLocaleString('en-US'));
    out.replaceChildren();
    draw();
  }
  // The address carries what was asked: Back from an exercise returns to it, and it can be sent to somebody.
  function keep() {
    var url = new URL(location.href);
    fields.forEach(function (f) {
      if (f.value === own(f)) url.searchParams.delete(f.name);
      else url.searchParams.set(f.name, f.value);
    });
    if (url.href !== location.href) history.replaceState(history.state, '', url.href);
  }
  // The index did not load: coming back to the box, or its Search key, is "try again".
  function again() { if (note.textContent === note.dataset.lost) find(); else load(); }
  function find() {
    var mine = ++turn, asked = input.value, by = {};
    picks.forEach(function (s) { by[s.name] = s.value; });
    var typed = libraryFind.words(asked).length > 0;
    var touched = typed || picks.some(function (s) { return s.value !== own(s); });
    clear.hidden = !touched;
    if (touched && !got) note.textContent = note.dataset.wait;
    if (!touched) show([], '');
    else load().then(function (all) {
      if (mine !== turn) return; // asked again since: that search answers
      var found = libraryFind.search(libraryFind.pick(all, by), asked), says = 'some';
      // "Squat" on the page about the chest: the word counts for more than the filters it was typed under.
      if (!found.length && typed) { found = libraryFind.search(all, asked); says = 'wide'; }
      if (!found.length) says = typed ? 'none' : 'empty';
      show(found, note.dataset[says]);
    }, function () {
      if (mine === turn) show([], note.dataset.lost);
    });
    keep();
  }
  box.addEventListener('submit', function (e) { e.preventDefault(); again(); input.blur(); });
  box.addEventListener('focusin', again);
  input.addEventListener('input', find);
  picks.forEach(function (s) { s.addEventListener('change', find); });
  clear.addEventListener('click', function () {
    fields.forEach(function (f) { f.value = own(f); });
    find();
    picks[0].focus(); // the button is gone
  });
  more.addEventListener('click', function () { draw().querySelector('a').focus({ preventScroll: true }); });
  var asked = new URLSearchParams(location.search);
  fields.forEach(function (f) {
    if (asked.has(f.name)) f.value = asked.get(f.name);
    if (f.selectedIndex < 0) f.value = own(f); // an address somebody typed
  });
  find();
  // Opened with a search in its address: the lists would only flash by before the answers.
  if (!clear.hidden) document.documentElement.classList.add('finding');
})();
