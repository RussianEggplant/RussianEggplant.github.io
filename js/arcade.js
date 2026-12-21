/* Mango Egg mobile arcade cabinet.
   On touch phones held upright, puts the game inside an arcade cabinet and adds arcade controls.
   The controls send the same keys a keyboard would, so the game code itself stays the same.
   Desktop is untouched. Add ?arcade=1 to the address to force it on for testing. */
(function () {
  var cfg = null, built = false, on = false, wrap, cab, bezel, glass, ctl, mq;
  var force = /[?&]arcade=1/.test(location.search);

  function key(type, k, code) {
    try { window.dispatchEvent(new KeyboardEvent(type, { key: k, code: code, bubbles: true, cancelable: true })); } catch (e) {}
  }

  var CSS = '' +
    'html.arcade,html.arcade body{background:#120a1a !important}' +
    '#arc-cab{position:fixed;inset:0;z-index:0;pointer-events:none;' +
      'background:linear-gradient(90deg,#24123a 0 10px,#5b2f8a 10px 14px,#1a0f26 14px calc(100% - 14px),#5b2f8a calc(100% - 14px) calc(100% - 10px),#24123a calc(100% - 10px))}' +
    '#arc-mq{position:absolute;left:14px;right:14px;top:0;display:flex;align-items:center;justify-content:center;text-align:center;' +
      'border-bottom:4px solid #0b0710;font-family:"Press Start 2P",monospace;letter-spacing:1px;line-height:1.3;padding:0 10px;box-sizing:border-box}' +
    '#arc-mq::before,#arc-mq::after{content:"";position:absolute;top:50%;width:10px;height:10px;margin-top:-5px;background:#fff3b0;box-shadow:0 0 8px #ffd75e}' +
    '#arc-mq::before{left:10px}#arc-mq::after{right:10px}' +
    '#arc-bezel{position:fixed;z-index:1;pointer-events:none;box-sizing:border-box;border-radius:16px;background:#050307;' +
      'box-shadow:0 0 0 4px #2a1640,0 0 0 8px #5b2f8a,inset 0 0 0 3px #1c1324}' +
    '#arc-glass{position:fixed;z-index:3;pointer-events:none;border-radius:8px;' +
      'background:linear-gradient(160deg,rgba(255,255,255,.10),rgba(255,255,255,0) 35%),repeating-linear-gradient(to bottom,rgba(0,0,0,.18) 0 2px,rgba(0,0,0,0) 2px 4px);' +
      'box-shadow:inset 0 0 30px rgba(0,0,0,.75)}' +
    'html.arcade #wrap{z-index:2;overflow:hidden;border-radius:8px;background:#000}' +
    '#arc-ctl{position:fixed;left:0;right:0;bottom:0;z-index:10;display:flex;align-items:center;justify-content:space-between;gap:10px;' +
      'padding:14px 22px calc(14px + env(safe-area-inset-bottom));box-sizing:border-box;touch-action:none;user-select:none;-webkit-user-select:none;' +
      'background:linear-gradient(to bottom,#4a2f63 0,#3a2550 6px,#2a1a3a 60%,#1c1128);border-top:4px solid #0b0710;box-shadow:inset 0 3px 0 #6d48909c}' +
    '#arc-ctl *{-webkit-tap-highlight-color:transparent}' +
    '.arc-col{display:flex;flex-direction:column;align-items:center;gap:6px}' +
    '.arc-row{display:flex;align-items:flex-end;gap:12px}' +
    '.arc-lbl{font:9px/1 "Press Start 2P",monospace;color:#e3c48a;text-shadow:1px 1px 0 #000;white-space:nowrap}' +
    '.arc-btn{--c:#e8452c;--d:#8a1f12;width:64px;height:64px;border-radius:50%;border:4px solid #0b0710;padding:0;cursor:pointer;touch-action:none;' +
      'background:radial-gradient(circle at 35% 30%,#ffffffb0 0 8%,var(--c) 30%,var(--d) 100%);' +
      'box-shadow:0 6px 0 #0b0710,0 8px 14px rgba(0,0,0,.6),inset 0 -4px 0 rgba(0,0,0,.25);color:#fff;font:bold 18px/1 monospace;text-shadow:0 2px 0 rgba(0,0,0,.5);' +
      'transition:transform .05s,box-shadow .05s}' +
    '.arc-btn.on{transform:translateY(5px);box-shadow:0 1px 0 #0b0710,0 2px 6px rgba(0,0,0,.6),inset 0 -2px 0 rgba(0,0,0,.25)}' +
    '.arc-btn.big{width:84px;height:84px;font-size:20px}' +
    '.arc-btn.sm{width:46px;height:46px;font-size:12px}' +
    '.arc-blue{--c:#3d8bff;--d:#173f8a}.arc-yel{--c:#ffd75e;--d:#b07a10;color:#3a1408;text-shadow:none}.arc-grn{--c:#4caf50;--d:#1f5c22}.arc-pur{--c:#9a5bd1;--d:#4a1e73}' +
    '.arc-joy{position:relative;width:132px;height:132px;border-radius:50%;touch-action:none;' +
      'background:radial-gradient(circle,#0b0710 0 24%,#1c1324 25% 60%,#2a1a3a 61% 100%);box-shadow:inset 0 0 0 4px #0b0710,inset 0 6px 12px rgba(0,0,0,.6),0 2px 0 #6d4890}' +
    '.arc-joy::before{content:"";position:absolute;left:50%;top:50%;width:18px;height:18px;margin:-9px;border-radius:50%;background:#0b0710}' +
    '.arc-knob{position:absolute;left:50%;top:50%;width:60px;height:60px;margin:-30px;border-radius:50%;pointer-events:none;' +
      'background:radial-gradient(circle at 35% 30%,#ffffffc0 0 9%,#e8452c 32%,#7a1e14 100%);border:4px solid #0b0710;box-shadow:0 8px 0 rgba(0,0,0,.45)}';

  function el(tag, attrs, html) {
    var e = document.createElement(tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (html != null) e.innerHTML = html;
    return e;
  }

  /* a button that holds a key while pressed */
  function holdBtn(label, cls, k, code, sub) {
    var col = el('div', { class: 'arc-col' });
    var b = el('button', { type: 'button', class: 'arc-btn ' + (cls || ''), 'aria-label': sub || label }, label);
    var down = false;
    function press(e) { e.preventDefault(); if (down) return; down = true; b.classList.add('on'); try { b.setPointerCapture(e.pointerId); } catch (x) {} key('keydown', k, code); }
    function release() { if (!down) return; down = false; b.classList.remove('on'); key('keyup', k, code); }
    b.addEventListener('pointerdown', press);
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (ev) { b.addEventListener(ev, release); });
    b.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    col.appendChild(b);
    if (sub) col.appendChild(el('span', { class: 'arc-lbl' }, sub));
    return col;
  }

  /* 8-way joystick that holds the arrow keys */
  function joystick() {
    var col = el('div', { class: 'arc-col' });
    var base = el('div', { class: 'arc-joy', role: 'application', 'aria-label': 'Joystick' });
    var knob = el('div', { class: 'arc-knob' });
    base.appendChild(knob); col.appendChild(base); col.appendChild(el('span', { class: 'arc-lbl' }, 'MOVE'));
    var held = {}, id = null, R = 38;
    var map = { l: ['ArrowLeft', 'ArrowLeft'], r: ['ArrowRight', 'ArrowRight'], u: ['ArrowUp', 'ArrowUp'], d: ['ArrowDown', 'ArrowDown'] };
    function set(want) {
      for (var d in map) {
        if (want[d] && !held[d]) { held[d] = 1; key('keydown', map[d][0], map[d][1]); }
        else if (!want[d] && held[d]) { held[d] = 0; key('keyup', map[d][0], map[d][1]); }
      }
    }
    function move(e) {
      var r = base.getBoundingClientRect();
      var dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
      var len = Math.sqrt(dx * dx + dy * dy) || 1, k = Math.min(1, R / len);
      knob.style.transform = 'translate(' + dx * k + 'px,' + dy * k + 'px)';
      var nx = dx / Math.max(len, R), ny = dy / Math.max(len, R), t = 0.38;
      set({ l: nx < -t, r: nx > t, u: ny < -t, d: ny > t });
    }
    function end() { id = null; knob.style.transform = ''; set({}); }
    base.addEventListener('pointerdown', function (e) { e.preventDefault(); id = e.pointerId; try { base.setPointerCapture(id); } catch (x) {} move(e); });
    base.addEventListener('pointermove', function (e) { if (e.pointerId === id) move(e); });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (ev) { base.addEventListener(ev, function (e) { if (e.pointerId === id) end(); }); });
    return col;
  }

  function build() {
    if (built) return; built = true;
    if (!document.querySelector('link[href*="Press+Start+2P"]')) {
      document.head.appendChild(el('link', { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap' }));
    }
    document.head.appendChild(el('style', {}, CSS + (cfg.css || '')));
    cab = el('div', { id: 'arc-cab', 'aria-hidden': 'true' });
    mq = el('div', { id: 'arc-mq' }, cfg.title);
    mq.style.cssText = 'background:' + cfg.marquee + ';color:' + (cfg.marqueeText || '#fff3b0') + ';text-shadow:' + (cfg.marqueeShadow || '3px 3px 0 #3a1408,0 0 12px rgba(255,155,47,.7)');
    cab.appendChild(mq);
    bezel = el('div', { id: 'arc-bezel', 'aria-hidden': 'true' });
    glass = el('div', { id: 'arc-glass', 'aria-hidden': 'true' });
    ctl = el('div', { id: 'arc-ctl' });
    cfg.controls(ctl, { holdBtn: holdBtn, joystick: joystick, el: el });
    document.body.appendChild(cab); document.body.appendChild(bezel); document.body.appendChild(glass); document.body.appendChild(ctl);
  }

  var lastSig = '';
  function layout() {
    var coarse = force || (window.matchMedia && matchMedia('(pointer:coarse)').matches);
    var want = coarse && innerHeight > innerWidth * 1.15;
    if (want && !built) build();
    if (built) [cab, bezel, glass, ctl].forEach(function (n) { n.style.display = want ? '' : 'none'; });
    document.documentElement.classList.toggle('arcade', want);
    if (!want) {
      if (on) { on = false; wrap.style.cssText = ''; lastSig = ''; window.dispatchEvent(new Event('resize')); }
      return;
    }
    on = true;
    var W = innerWidth, H = innerHeight, side = 22, B = 10;
    var MH = Math.round(Math.min(78, Math.max(56, H * 0.085)));
    var ctlH = cfg.ctlHeight || 200;
    var maxW = W - side * 2 - B * 2, maxH = H - MH - B * 2 - 22 - ctlH;
    var w = Math.floor(Math.min(maxW, maxH * cfg.aspect)), h = Math.floor(w / cfg.aspect);
    var left = Math.round((W - w) / 2), top = MH + B + 12;
    mq.style.height = MH + 'px';
    mq.style.fontSize = Math.max(11, Math.min(20, Math.floor((W - 70) / (cfg.title.length + 2)))) + 'px';
    wrap.style.cssText = 'position:fixed;inset:auto;left:' + left + 'px;top:' + top + 'px;width:' + w + 'px;height:' + h + 'px';
    bezel.style.cssText = 'left:' + (left - B) + 'px;top:' + (top - B) + 'px;width:' + (w + B * 2) + 'px;height:' + (h + B * 2) + 'px';
    glass.style.cssText = 'left:' + left + 'px;top:' + top + 'px;width:' + w + 'px;height:' + h + 'px';
    ctl.style.top = (top + h + B + 14) + 'px';
    var sig = w + 'x' + h;
    if (sig !== lastSig) { lastSig = sig; window.dispatchEvent(new Event('resize')); }
  }

  function init(c) {
    cfg = c;
    wrap = document.getElementById(c.wrapId || 'wrap');
    if (!wrap) return;
    var t = null;
    window.addEventListener('resize', function () { if (t) return; t = setTimeout(function () { t = null; layout(); }, 60); });
    window.addEventListener('orientationchange', function () { setTimeout(layout, 250); });
    layout();
  }

  window.Arcade = { init: init, key: key };
})();
