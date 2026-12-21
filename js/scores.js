/* Mango Egg online high scores (Supabase). Shared by the website and the ad-free games. */
(function () {
  var URL = 'https://uwvqyonqmgijpgugvnln.supabase.co/rest/v1/scores';
  var KEY = 'sb_publishable_G40A1QES7i1tX_vy39mkNw_GwOSJyor';
  var NAME_KEY = 'me_player_name', SKIP_KEY = 'me_name_skip';

  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function cleanName(n) { return String(n || '').replace(/[^A-Za-z0-9 _\-]/g, '').trim().slice(0, 12); }

  function top(game, category, n) {
    var q = '?select=name,score&game=eq.' + encodeURIComponent(game) + '&category=eq.' + encodeURIComponent(category) +
            '&order=score.desc,created_at.asc&limit=60';
    return fetch(URL + q, { headers: { apikey: KEY } })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (rows) {
        var seen = {}, out = [];
        rows.forEach(function (row) { var k = row.name.toLowerCase(); if (!seen[k]) { seen[k] = 1; out.push(row); } });
        return out.slice(0, n || 10);
      });
  }

  function submit(game, category, score, name) {
    return fetch(URL, {
      method: 'POST',
      headers: { apikey: KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify({ game: game, category: category, name: name, score: Math.floor(score) })
    }).then(function (r) { if (!r.ok) throw new Error(r.status); });
  }

  /* ---------- in-game watcher ---------- */
  var watching = null, timer = null, box = null;

  function check() {
    timer = null;
    if (!watching) return;
    var name = cleanName(get(NAME_KEY));
    var pending = false;
    Object.keys(watching.cats).forEach(function (cat) {
      var v = 0;
      try { v = Math.floor(+watching.cats[cat]() || 0); } catch (e) {}
      var sentKey = 'me_sent_' + watching.game + '_' + cat;
      var sent = +get(sentKey) || 0;
      if (v > 0 && v > sent) {
        if (!name) { pending = true; return; }
        submit(watching.game, cat, v, name).then(function () { set(sentKey, String(v)); }).catch(function () {});
      }
    });
    if (pending && !get(SKIP_KEY)) showNameBox();
  }
  function schedule() { if (timer) clearTimeout(timer); timer = setTimeout(check, 4000); }

  function showNameBox() {
    if (box || !document.body) return;
    box = document.createElement('div');
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-label', 'High score name');
    box.style.cssText = 'position:fixed;left:12px;bottom:12px;z-index:99999;background:#140f19;border:3px solid #ffc145;' +
      'box-shadow:4px 4px 0 #5a1f0c;padding:12px;font:14px monospace;color:#fff3b0;max-width:300px';
    box.innerHTML = '<div style="margin-bottom:8px;color:#ffc145">NEW BEST! Enter a name for the online high scores:</div>' +
      '<label for="me-name" style="position:absolute;left:-9999px">Your name</label>' +
      '<input id="me-name" maxlength="12" autocomplete="off" style="width:100%;box-sizing:border-box;padding:8px;background:#0f0b13;' +
      'color:#fff3b0;border:2px solid #3a2e44;font:inherit;margin-bottom:8px">' +
      '<div style="display:flex;gap:8px"><button type="button" id="me-save" style="flex:1;min-height:40px;background:#ffc145;border:0;' +
      'font:inherit;color:#120818;cursor:pointer">SAVE</button><button type="button" id="me-skip" style="min-height:40px;background:none;' +
      'border:2px solid #3a2e44;color:#e3c48a;font:inherit;cursor:pointer;padding:0 10px">NOT NOW</button></div>';
    document.body.appendChild(box);
    var input = box.querySelector('#me-name');
    input.addEventListener('keydown', function (e) { e.stopPropagation(); if (e.key === 'Enter') save(); });
    input.addEventListener('keyup', function (e) { e.stopPropagation(); });
    function close() { if (box) { box.remove(); box = null; } }
    function save() { var n = cleanName(input.value); if (!n) { input.focus(); return; } set(NAME_KEY, n); close(); check(); }
    box.querySelector('#me-save').onclick = save;
    box.querySelector('#me-skip').onclick = function () { set(SKIP_KEY, '1'); close(); };
  }

  function watch(game, cats) {
    watching = { game: game, cats: cats };
    try {
      var orig = Storage.prototype.setItem;
      Storage.prototype.setItem = function (k, v) {
        var r = orig.apply(this, arguments);
        if (String(k).indexOf('me_') !== 0) schedule();
        return r;
      };
    } catch (e) {}
    window.addEventListener('pagehide', check);
    schedule();
  }

  /* ---------- website boards ---------- */
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }

  function boards() {
    var els = document.querySelectorAll('.hs[data-game]');
    Array.prototype.forEach.call(els, function (el) {
      var game = el.getAttribute('data-game');
      var cats = el.getAttribute('data-cats').split('|').map(function (p) { var a = p.split(':'); return { id: a[0], label: a[1] }; });
      el.innerHTML = '<h4>HIGH SCORES</h4><div class="hs-tabs" role="tablist"></div><ol class="hs-list" aria-live="polite"></ol>';
      var tabs = el.querySelector('.hs-tabs'), list = el.querySelector('.hs-list');
      function load(cat, btn) {
        Array.prototype.forEach.call(tabs.children, function (b) { b.setAttribute('aria-selected', b === btn ? 'true' : 'false'); });
        list.innerHTML = '<li class="hs-empty">LOADING...</li>';
        top(game, cat.id, 10).then(function (rows) {
          list.innerHTML = rows.length ? rows.map(function (r, i) {
            return '<li><span class="hs-rank">' + (i + 1) + '</span><span class="hs-name">' + esc(r.name) +
                   '</span><span class="hs-score">' + Number(r.score).toLocaleString() + '</span></li>';
          }).join('') : '<li class="hs-empty">NO SCORES YET. BE THE FIRST!</li>';
        }).catch(function () { list.innerHTML = '<li class="hs-empty">SCORES UNAVAILABLE RIGHT NOW</li>'; });
      }
      cats.forEach(function (cat, i) {
        var b = document.createElement('button');
        b.type = 'button'; b.setAttribute('role', 'tab'); b.textContent = cat.label.toUpperCase();
        b.onclick = function () { load(cat, b); };
        tabs.appendChild(b);
        if (i === 0) load(cat, b);
      });
    });
  }

  window.MEScores = { top: top, submit: submit, watch: watch, boards: boards };
})();
