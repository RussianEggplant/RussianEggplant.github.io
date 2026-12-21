/* Press Escape on a game's main menu to ask "Quit to the website?" */
(function () {
  var isMenu = function () { return false; }, dlg = null, prevFocus = null;
  var BACK = '../../index.html#games';

  function T(s, v) { if (window.MEi18n) return MEi18n.t(s, v); if (v) for (var k in v) s = s.split('{' + k + '}').join(v[k]); return s; }
  function open() {
    if (dlg) return;
    prevFocus = document.activeElement;
    dlg = document.createElement('div');
    dlg.setAttribute('role', 'alertdialog');
    dlg.setAttribute('aria-modal', 'true');
    dlg.setAttribute('aria-label', T('QUIT GAME?'));
    dlg.style.cssText = 'position:fixed;inset:0;z-index:100000;display:flex;align-items:center;justify-content:center;background:rgba(5,3,8,.78)';
    dlg.innerHTML =
      '<div style="background:#140f19;border:4px solid #ffc145;box-shadow:6px 6px 0 #5a1f0c,0 0 40px rgba(255,155,47,.35);padding:24px 26px;' +
      'max-width:min(420px,90vw);text-align:center;font-family:\'Press Start 2P\',monospace;color:#fff3b0">' +
      '<p style="margin:0 0 10px;font-size:16px;line-height:1.5;color:#ffc145;text-shadow:3px 3px 0 #5a1f0c">' + T('QUIT GAME?') + '</p>' +
      '<p style="margin:0 0 22px;font:18px/1.4 monospace;color:#e3c48a">' + T('Head back to the games on the website?') + '</p>' +
      '<div style="display:flex;gap:14px;justify-content:center;flex-wrap:wrap">' +
      '<button type="button" id="q-yes" style="font:12px \'Press Start 2P\',monospace;min-height:44px;padding:12px 18px;border:0;cursor:pointer;background:#ffc145;color:#120818;box-shadow:4px 4px 0 #5a1f0c">' + T('YES, QUIT') + '</button>' +
      '<button type="button" id="q-no" style="font:12px \'Press Start 2P\',monospace;min-height:44px;padding:12px 18px;border:0;cursor:pointer;background:transparent;color:#ffc145;box-shadow:inset 0 0 0 3px #ffc145">' + T('NO, STAY') + '</button>' +
      '</div><p style="margin:16px 0 0;font:14px monospace;color:#a89a80">' + T('Enter = quit · Esc = stay') + '</p></div>';
    ['pointerdown', 'mousedown', 'touchstart', 'click'].forEach(function (ev) { dlg.addEventListener(ev, function (e) { e.stopPropagation(); }); });
    document.body.appendChild(dlg);
    dlg.querySelector('#q-yes').onclick = quit;
    dlg.querySelector('#q-no').onclick = close;
    dlg.querySelector('#q-no').focus();
  }
  function close() {
    if (!dlg) return;
    dlg.remove(); dlg = null;
    if (prevFocus && prevFocus.focus) try { prevFocus.focus(); } catch (e) {}
  }
  function quit() { location.href = BACK; }

  window.addEventListener('keydown', function (e) {
    if (dlg) {
      if (e.key === 'Tab') {
        var b = dlg.querySelectorAll('button'), i = Array.prototype.indexOf.call(b, document.activeElement);
        b[(i + (e.shiftKey ? b.length - 1 : 1)) % b.length].focus();
      } else if (e.code === 'Escape' || e.key === 'n' || e.key === 'N') close();
      else if (e.code === 'Enter' || e.key === 'y' || e.key === 'Y') quit();
      else if (e.code === 'Space' && document.activeElement && document.activeElement.click) document.activeElement.click();
      e.preventDefault(); e.stopImmediatePropagation();
      return;
    }
    if (e.code === 'Escape' && !e.repeat) {
      var m = false; try { m = isMenu(); } catch (x) {}
      if (m) { e.preventDefault(); e.stopImmediatePropagation(); open(); }
    }
  }, true);
  window.addEventListener('keyup', function (e) { if (dlg) { e.stopImmediatePropagation(); } }, true);

  window.MEQuit = { init: function (fn) { isMenu = fn; }, open: open };
})();
