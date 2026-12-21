/* Mango Egg online high scores (Supabase). Shared by the website and the ad-free games. */
(function () {
  var URL = 'https://uwvqyonqmgijpgugvnln.supabase.co/rest/v1/scores';
  var KEY = 'sb_publishable_G40A1QES7i1tX_vy39mkNw_GwOSJyor';
  var NAME_KEY = 'me_player_name', SKIP_KEY = 'me_name_skip';

  function T(s, v) { if (window.MEi18n) return MEi18n.t(s, v); if (v) for (var k in v) s = s.split('{' + k + '}').join(v[k]); return s; }
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  /* bad-word barrier (the database runs the same check, see the SQL) */
  var BAD_PART = ['fuck','fuk','fck','shit','cunt','bitch','nigg','niga','fag','whore','slut','nazi','hitler','porn','penis','vagin',
    'pussy','retard','kike','chink','twat','wank','asshole','jizz','dildo','pedo','molest','tranny','bastard','cock','dick'];
  var BAD_WORD = ['ass','cum','tit','tits','sex','sexy','spic','hoe','boob','boobs','anal','kys','coon','dyke','homo','rape','rapist','nut','nuts','balls'];
  var OK_PART = ['peacock','hancock','dickens','cockatoo','cockpit','dickson','shitake','scunthorpe'];
  function norm(s) {
    return String(s).toLowerCase().replace(/[0]/g, 'o').replace(/[1!|]/g, 'i').replace(/3/g, 'e').replace(/[4@]/g, 'a')
      .replace(/[5$]/g, 's').replace(/7/g, 't').replace(/8/g, 'b');
  }
  function badName(n) {
    var low = norm(n), flat = low.replace(/[^a-z]/g, ''), sq = flat.replace(/(.)\1+/g, '$1');
    for (var i = 0; i < OK_PART.length; i++) { flat = flat.split(OK_PART[i]).join(''); sq = sq.split(OK_PART[i]).join(''); }
    for (i = 0; i < BAD_PART.length; i++) if (flat.indexOf(BAD_PART[i]) >= 0 || sq.indexOf(BAD_PART[i]) >= 0) return true;
    var toks = low.split(/[^a-z]+/).filter(Boolean).concat([flat, sq]);
    for (i = 0; i < toks.length; i++) if (BAD_WORD.indexOf(toks[i]) >= 0 || BAD_WORD.indexOf(toks[i].replace(/(.)\1+/g, '$1')) >= 0) return true;
    return false;
  }
  function cleanName(n) { return String(n || '').replace(/[^A-Za-z0-9 _\-]/g, '').trim().slice(0, 12); }

  function top(game, category, n) {
    var q = '?select=name,score,user_id&game=eq.' + encodeURIComponent(game) + '&category=eq.' + encodeURIComponent(category) +
            '&order=score.desc,created_at.asc&limit=60';
    return fetch(URL + q, { headers: { apikey: KEY } })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (rows) {
        var seen = {}, out = [];
        rows.forEach(function (row) { var k = row.name.toLowerCase(); if (!seen[k] && !badName(row.name)) { seen[k] = 1; out.push(row); } });
        return out.slice(0, n || 10);
      });
  }

  /* ---------- accounts (Supabase login, shared by the site and the games) ---------- */
  var BASE = URL.replace('/rest/v1/scores', ''), clientP = null;
  function client() {
    if (clientP) return clientP;
    clientP = new Promise(function (res, rej) {
      function make() { try { res(window.supabase.createClient(BASE, KEY)); } catch (e) { rej(e); } }
      if (window.supabase && window.supabase.createClient) return make();
      var sc = document.createElement('script');
      sc.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';
      sc.onload = make; sc.onerror = rej;
      document.head.appendChild(sc);
    });
    return clientP;
  }
  /* resolves to {id, username, email} for a signed-in player with a username, else null */
  function player() {
    return client().then(function (c) {
      return c.auth.getSession().then(function (r) {
        var u = r.data && r.data.session && r.data.session.user;
        if (!u) return null;
        return c.from('profiles').select('username').eq('id', u.id).maybeSingle().then(function (p) {
          return p.data ? { id: u.id, username: p.data.username, email: u.email } : { id: u.id, username: null, email: u.email };
        });
      });
    }).catch(function () { return null; });
  }
  function claimed(name) {
    return fetch(BASE + '/rest/v1/profiles?select=username&username=ilike.' + encodeURIComponent(name), { headers: { apikey: KEY } })
      .then(function (r) { return r.ok ? r.json() : []; })
      .then(function (rows) { return rows.some(function (x) { return x.username.toLowerCase() === name.toLowerCase(); }); })
      .catch(function () { return false; });
  }
  function submitAsPlayer(pl, game, category, score) {
    return client().then(function (c) {
      return c.from('scores').insert({ game: game, category: category, name: pl.username, score: Math.floor(score), user_id: pl.id })
        .then(function (r) { if (r.error) throw r.error; });
    });
  }
  var ACCOUNT_URL = '/account.html';

  function submit(game, category, score, name) {
    return fetch(URL, {
      method: 'POST',
      headers: { apikey: KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify({ game: game, category: category, name: name, score: Math.floor(score) })
    }).then(function (r) { if (!r.ok) throw new Error(r.status); });
  }

  /* ---------- in-game watcher ---------- */
  var watching = null, timer = null, box = null, pill = null, failed = false, inflight = {};

  function arcade() { return document.documentElement.classList.contains('arcade'); }
  function toast(msg, ok) {
    var t = document.createElement('div');
    t.setAttribute('role', 'status');
    t.textContent = msg;
    t.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);' + (arcade() ? 'top:12px;' : 'bottom:16px;') +
      'z-index:99998;max-width:calc(100% - 40px);box-sizing:border-box;padding:10px 14px;font:14px monospace;pointer-events:none;' +
      'background:#140f19;color:' + (ok ? '#fff3b0' : '#ffb4a8') + ';border:3px solid ' + (ok ? '#4caf50' : '#e8452c') + ';box-shadow:4px 4px 0 #000;transition:opacity .4s';
    document.body.appendChild(t);
    setTimeout(function () { t.style.opacity = '0'; }, 3200);
    setTimeout(function () { t.remove(); }, 3700);
  }
  function showPill() {
    if (pill || box || !document.body) return;
    pill = document.createElement('button');
    pill.type = 'button';
    pill.textContent = T('★ POST MY SCORE');
    pill.style.cssText = 'position:fixed;z-index:99997;' + (arcade() ? 'top:10px;right:22px;' : 'bottom:12px;left:12px;') +
      'min-height:40px;padding:8px 12px;font:bold 13px monospace;color:#120818;background:#ffc145;border:3px solid #0b0710;box-shadow:3px 3px 0 #000;cursor:pointer';
    ['pointerdown', 'touchstart', 'mousedown'].forEach(function (ev) { pill.addEventListener(ev, function (e) { e.stopPropagation(); }); });
    pill.onclick = function () { try { sessionStorage.removeItem(SKIP_KEY); } catch (e) {} hidePill(); showNameBox(); };
    document.body.appendChild(pill);
  }
  function hidePill() { if (pill) { pill.remove(); pill = null; } }

  function check() {
    timer = null;
    if (!watching) return;
    player().then(run);
  }
  function run(pl) {
    var me = pl && pl.username ? pl : null;
    var name = me ? me.username : cleanName(get(NAME_KEY));
    if (name && badName(name)) name = '';
    var pending = false;
    Object.keys(watching.cats).forEach(function (cat) {
      var v = 0;
      try { v = Math.floor(+watching.cats[cat]() || 0); } catch (e) {}
      var sentKey = 'me_sent_' + watching.game + '_' + cat;
      var sent = +get(sentKey) || 0;
      if (v > 0 && v > sent) {
        if (!name) { pending = true; return; }
        if (inflight[sentKey] >= v) return;
        inflight[sentKey] = v;
        (me ? submitAsPlayer(me, watching.game, cat, v) : submit(watching.game, cat, v, name)).then(function () {
          set(sentKey, String(v));
          toast(T('★ SCORE POSTED: {score} · {cat} as {name}', { score: v.toLocaleString(), cat: T(watching.labels[cat] || cat), name: name }) + (me ? ' ★' : ''), true);
        }).catch(function () {
          inflight[sentKey] = 0;
          if (!me) return claimed(name).then(function (taken) {
            if (taken) { set(NAME_KEY, ''); toast(T('"{name}" belongs to a player account. Sign in or pick another name.', { name: name }), false); schedule(); }
            else if (!failed) { failed = true; toast(T("Couldn't post your score right now. It'll try again later."), false); }
          });
          if (!failed) { failed = true; toast(T("Couldn't post your score right now. It'll try again later."), false); }
        });
      }
    });
    var skipped = false; try { skipped = !!sessionStorage.getItem(SKIP_KEY); } catch (e) {}
    if (pending && !skipped) showNameBox();
    else if (pending) showPill();
    else hidePill();
  }
  function schedule() { if (timer) clearTimeout(timer); timer = setTimeout(check, 4000); }

  function showNameBox() {
    if (box || !document.body) return;
    box = document.createElement('div');
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-label', 'High score name');
    var arc = document.documentElement.classList.contains('arcade');
    box.style.cssText = (arc ? 'position:fixed;left:50%;top:12px;transform:translateX(-50%);width:calc(100% - 40px);' : 'position:fixed;left:12px;bottom:12px;') +
      'z-index:99999;touch-action:auto;-webkit-user-select:text;user-select:text;background:#140f19;border:3px solid #ffc145;' +
      'box-shadow:4px 4px 0 #5a1f0c;padding:12px;font:14px monospace;color:#fff3b0;max-width:300px';
    box.innerHTML = '<div style="margin-bottom:8px;color:#ffc145">' + T('NEW BEST! Enter a name for the online high scores:') + '</div>' +
      '<div style="margin:-2px 0 8px;font-size:12px;color:#e3c48a">' + T('Have an account?') + ' <a href="' + ACCOUNT_URL + '" style="color:#ffc145">' + T('Sign in') + '</a> ' + T('to post with your claimed name ★') + '</div>' +
      '<label for="me-name" style="position:absolute;left:-9999px">Your name</label>' +
      '<input id="me-name" maxlength="12" autocomplete="off" autocapitalize="off" style="-webkit-user-select:text;user-select:text;touch-action:auto;font-size:16px !important;width:100%;box-sizing:border-box;padding:8px;background:#0f0b13;' +
      'color:#fff3b0;border:2px solid #3a2e44;font:inherit;margin-bottom:8px">' +
      '<div style="display:flex;gap:8px"><button type="button" id="me-save" style="flex:1;min-height:40px;background:#ffc145;border:0;' +
      'font:inherit;color:#120818;cursor:pointer">' + T('SAVE') + '</button><button type="button" id="me-skip" style="min-height:40px;background:none;' +
      'border:2px solid #3a2e44;color:#e3c48a;font:inherit;cursor:pointer;padding:0 10px">' + T('NOT NOW') + '</button></div>';
    document.body.appendChild(box);
    var input = box.querySelector('#me-name');
    input.value = cleanName(get(NAME_KEY)) || '';
    ['pointerdown', 'touchstart', 'mousedown'].forEach(function (ev) { box.addEventListener(ev, function (e) { e.stopPropagation(); }); });
    input.addEventListener('keydown', function (e) { e.stopPropagation(); if (e.key === 'Enter') save(); });
    input.addEventListener('keyup', function (e) { e.stopPropagation(); });
    function close() { if (box) { box.remove(); box = null; } setTimeout(check, 50); }
    function save() {
      var n = cleanName(input.value); if (!n) { input.focus(); return; }
      if (badName(n)) { box.querySelector('div').textContent = T("That name isn't allowed. Try another one:"); input.value = ''; input.focus(); return; }
      claimed(n).then(function (taken) {
        if (taken) { box.querySelector('div').textContent = T('"{name}" is claimed by a player. Sign in or pick another:', { name: n }); input.value = ''; input.focus(); return; }
        set(NAME_KEY, n); close(); check();
      });
    }
    box.querySelector('#me-save').onclick = save;
    box.querySelector('#me-skip').onclick = function () { try { sessionStorage.setItem(SKIP_KEY, '1'); } catch (e) {} close(); };
    hidePill();
  }

  function watch(game, cats) {
    var labels = {};
    Object.keys(cats).forEach(function (c) { labels[c] = c.replace(/-/g, ' ').replace(/\b\w/g, function (m) { return m.toUpperCase(); }); });
    watching = { game: game, cats: cats, labels: labels };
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

  function nameField() {
    var host = document.getElementById('hs-namebox');
    if (!host) return;
    player().then(function (pl) {
      if (!pl || !pl.username) return;
      host.innerHTML = '<label>' + T('SIGNED IN AS') + '</label><span class="hs-me">★ ' + esc(pl.username) + '</span>' +
        '<span id="hs-name-msg">' + T('Your new bests post automatically.') + ' <a href="account.html">' + T('Account') + '</a></span>';
    });
    host.innerHTML = '<label for="hs-name-in">' + T('YOUR HIGH SCORE NAME') + '</label><input id="hs-name-in" maxlength="12" autocomplete="off">' +
      '<button type="button" id="hs-name-save">' + T('SAVE') + '</button><span id="hs-name-msg" aria-live="polite"></span>';
    var inp = host.querySelector('input'), msg = host.querySelector('#hs-name-msg');
    inp.value = cleanName(get(NAME_KEY)) || '';
    host.querySelector('button').onclick = function () {
      var n = cleanName(inp.value); if (!n) { inp.focus(); return; }
      if (badName(n)) { msg.textContent = T("That name isn't allowed. Try another one."); inp.value = ''; inp.focus(); return; }
      set(NAME_KEY, n); inp.value = n; msg.textContent = T('SAVED! Your next new best will be posted as {name}.', { name: n });
    };
  }

  function navAccount() {
    var a = document.getElementById('nav-acct');
    if (!a) return;
    player().then(function (pl) { a.textContent = pl ? (pl.username ? '★ ' + pl.username.toUpperCase() : T('MY ACCOUNT')) : T('SIGN IN'); });
  }

  function boards() {
    nameField();
    navAccount();
    var els = document.querySelectorAll('.hs[data-game]');
    Array.prototype.forEach.call(els, function (el) {
      var game = el.getAttribute('data-game');
      var cats = el.getAttribute('data-cats').split('|').map(function (p) { var a = p.split(':'); return { id: a[0], label: a[1] }; });
      el.innerHTML = '<h4>' + T('HIGH SCORES') + '</h4><div class="hs-tabs" role="tablist"></div><ol class="hs-list" aria-live="polite"></ol>';
      var tabs = el.querySelector('.hs-tabs'), list = el.querySelector('.hs-list');
      function load(cat, btn) {
        Array.prototype.forEach.call(tabs.children, function (b) { b.setAttribute('aria-selected', b === btn ? 'true' : 'false'); });
        list.innerHTML = '<li class="hs-empty">' + T('LOADING...') + '</li>';
        top(game, cat.id, 10).then(function (rows) {
          list.innerHTML = rows.length ? rows.map(function (r, i) {
            return '<li><span class="hs-rank">' + (i + 1) + '</span><span class="hs-name">' + esc(r.name) + (r.user_id ? ' <span class="hs-star" title="Player account">★</span>' : '') +
                   '</span><span class="hs-score">' + Number(r.score).toLocaleString() + '</span></li>';
          }).join('') : '<li class="hs-empty">' + T('NO SCORES YET. BE THE FIRST!') + '</li>';
        }).catch(function () { list.innerHTML = '<li class="hs-empty">' + T('SCORES UNAVAILABLE RIGHT NOW') + '</li>'; });
      }
      cats.forEach(function (cat, i) {
        var b = document.createElement('button');
        b.type = 'button'; b.setAttribute('role', 'tab'); b.textContent = T(cat.label).toUpperCase();
        b.onclick = function () { load(cat, b); };
        tabs.appendChild(b);
        if (i === 0) load(cat, b);
      });
    });
  }

  document.addEventListener('me-lang', function () { if (document.querySelector('.hs[data-game]')) boards(); });
  window.MEScores = { top: top, submit: submit, watch: watch, boards: boards, badName: badName, client: client, player: player, claimed: claimed };
})();
