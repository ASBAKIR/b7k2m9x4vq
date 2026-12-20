/* KELGAMES — Undertale dokunmatik kontroller (sol joystick, sağ Z X C)
   Telefonda otomatik açılır. Sağ üstteki düğmeyle gizlenip gösterilir. */
(function () {
  'use strict';

  var touch = false;
  try {
    touch = ('ontouchstart' in window) || navigator.maxTouchPoints > 0 ||
      (window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
  } catch (e) {}
  if (!touch && !/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || '')) return;

  var KEYS = {
    left:  { key: 'ArrowLeft',  code: 'ArrowLeft',  keyCode: 37 },
    up:    { key: 'ArrowUp',    code: 'ArrowUp',    keyCode: 38 },
    right: { key: 'ArrowRight', code: 'ArrowRight', keyCode: 39 },
    down:  { key: 'ArrowDown',  code: 'ArrowDown',  keyCode: 40 },
    z:     { key: 'z', code: 'KeyZ', keyCode: 90 },
    x:     { key: 'x', code: 'KeyX', keyCode: 88 },
    c:     { key: 'c', code: 'KeyC', keyCode: 67 }
  };
  var held = Object.create(null);

  function fire(type, name) {
    var k = KEYS[name];
    if (!k) return;
    var target = document.getElementById('canvas') || document.body || document;
    var ev;
    try {
      ev = new KeyboardEvent(type, { key: k.key, code: k.code, bubbles: true, cancelable: true, view: window });
    } catch (e) {
      ev = document.createEvent('Event');
      ev.initEvent(type, true, true);
    }
    try {
      Object.defineProperty(ev, 'keyCode', { get: function () { return k.keyCode; } });
      Object.defineProperty(ev, 'which', { get: function () { return k.keyCode; } });
      Object.defineProperty(ev, 'charCode', { get: function () { return 0; } });
    } catch (e) {}
    try { target.dispatchEvent(ev); } catch (e) {}
  }
  function down(name) { if (held[name]) return; held[name] = true; fire('keydown', name); }
  function up(name) { if (!held[name]) return; held[name] = false; fire('keyup', name); }
  function releaseAll() {
    for (var n in held) { if (held[n]) up(n); }
  }

  var CSS =
    '#kgut{position:fixed;left:0;top:0;right:0;bottom:0;z-index:2147483000;pointer-events:none;' +
      'font-family:"Courier New","Lucida Console",monospace;-webkit-user-select:none;user-select:none;' +
      '-webkit-tap-highlight-color:transparent;image-rendering:pixelated}' +
    '#kgut.kgut-hide{display:none}' +
    '#kgut .kgut-stick{position:absolute;left:calc(16px + env(safe-area-inset-left,0px));' +
      'bottom:calc(22px + env(safe-area-inset-bottom,0px));width:128px;height:128px;border-radius:50%;' +
      'border:3px solid #fff;background:rgba(0,0,0,.5);box-sizing:border-box;' +
      'box-shadow:0 0 0 3px #000,0 0 16px rgba(255,255,255,.25);pointer-events:auto;touch-action:none}' +
    '#kgut .kgut-stick.active{border-color:#ffe600;box-shadow:0 0 0 3px #000,0 0 18px rgba(255,230,0,.5)}' +
    '#kgut .kgut-knob{position:absolute;left:50%;top:50%;width:58px;height:58px;margin:-29px 0 0 -29px;' +
      'border-radius:50%;border:2px solid #fff;background:rgba(0,0,0,.65);box-sizing:border-box;' +
      'display:flex;align-items:center;justify-content:center;color:#ff2b2b;font-size:27px;line-height:1;' +
      'text-shadow:0 0 8px rgba(255,43,43,.85);pointer-events:none;will-change:transform}' +
    '#kgut .kgut-stick.active .kgut-knob{border-color:#ff2b2b;background:#fff}' +
    '#kgut .kgut-pad{position:absolute;right:calc(16px + env(safe-area-inset-right,0px));' +
      'bottom:calc(22px + env(safe-area-inset-bottom,0px));display:grid;' +
      'grid-template-columns:64px 76px;grid-template-rows:56px 76px;column-gap:10px;row-gap:8px;' +
      'align-items:end;justify-items:center;pointer-events:none}' +
    '#kgut .kgut-btn{pointer-events:auto;touch-action:none;box-sizing:border-box;width:60px;height:60px;' +
      'padding:0;border:3px solid #fff;border-radius:50%;background:rgba(0,0,0,.5);color:#fff;' +
      'font-family:inherit;font-weight:700;font-size:23px;line-height:1;display:flex;' +
      'align-items:center;justify-content:center;box-shadow:0 0 0 3px #000,0 0 14px rgba(255,255,255,.22);' +
      '-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;-webkit-appearance:none}' +
    '#kgut .kgut-active{color:#ffe600;border-color:#ffe600;background:rgba(45,0,0,.65);' +
      'box-shadow:0 0 0 3px #000,0 0 18px rgba(255,230,0,.6);transform:scale(.93)}' +
    '#kgut .kgut-c{grid-column:1;grid-row:1;width:52px;height:52px;font-size:20px}' +
    '#kgut .kgut-x{grid-column:1;grid-row:2}' +
    '#kgut .kgut-z{grid-column:2;grid-row:2;width:76px;height:76px;font-size:29px}' +
    '#kgut-toggle{position:fixed;right:calc(10px + env(safe-area-inset-right,0px));' +
      'top:calc(10px + env(safe-area-inset-top,0px));z-index:2147483001;pointer-events:auto;' +
      'touch-action:manipulation;min-width:40px;height:34px;padding:0 10px;border:2px solid #fff;' +
      'border-radius:8px;background:rgba(0,0,0,.6);color:#fff;box-sizing:border-box;' +
      'font-family:"Courier New","Lucida Console",monospace;font-weight:700;font-size:14px;line-height:1;' +
      'box-shadow:0 0 0 2px #000;-webkit-appearance:none;-webkit-tap-highlight-color:transparent}' +
    '#kgut-toggle:active{color:#ffe600;border-color:#ffe600}';

  function build() {
    if (document.getElementById('kgut')) return;

    var style = document.createElement('style');
    style.id = 'kgut-style';
    style.textContent = CSS;
    (document.head || document.documentElement).appendChild(style);

    var wrap = document.createElement('div');
    wrap.id = 'kgut';
    wrap.innerHTML =
      '<div class="kgut-stick" id="kgut-stick" aria-label="Yön joystick">' +
        '<div class="kgut-knob" id="kgut-knob"><span>\u2665</span></div>' +
      '</div>' +
      '<div class="kgut-pad">' +
        '<button type="button" class="kgut-btn kgut-c" data-k="c" aria-label="C tuşu">C</button>' +
        '<button type="button" class="kgut-btn kgut-x" data-k="x" aria-label="X tuşu">X</button>' +
        '<button type="button" class="kgut-btn kgut-z" data-k="z" aria-label="Z tuşu">Z</button>' +
      '</div>';
    document.body.appendChild(wrap);

    var toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.id = 'kgut-toggle';
    toggle.className = 'kgut-toggle';
    document.body.appendChild(toggle);

    var hidden = false;
    try { hidden = localStorage.getItem('kgut-hidden') === '1'; } catch (e) {}

    /* ---- joystick ---- */
    var stick = document.getElementById('kgut-stick');
    var knob = document.getElementById('kgut-knob');
    var stickId = null, cx = 0, cy = 0, maxR = 40, dead = 12;

    function setDir(name, on) { if (on) down(name); else up(name); }

    function applyStick(px, py) {
      var dx = px - cx, dy = py - cy;
      var len = Math.sqrt(dx * dx + dy * dy);
      if (len > maxR) { dx = dx / len * maxR; dy = dy / len * maxR; }
      knob.style.transform = 'translate(' + dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px)';
      setDir('left', dx < -dead);
      setDir('right', dx > dead);
      setDir('up', dy < -dead);
      setDir('down', dy > dead);
    }

    function stickEnd(e) {
      if (stickId === null) return;
      if (e && e.pointerId !== undefined && e.pointerId !== stickId) return;
      stickId = null;
      stick.classList.remove('active');
      knob.style.transform = 'translate(0px,0px)';
      setDir('left', false); setDir('right', false); setDir('up', false); setDir('down', false);
    }

    stick.addEventListener('pointerdown', function (e) {
      if (stickId !== null) return;
      e.preventDefault();
      stickId = e.pointerId;
      try { stick.setPointerCapture(e.pointerId); } catch (err) {}
      var r = stick.getBoundingClientRect();
      cx = r.left + r.width / 2;
      cy = r.top + r.height / 2;
      maxR = r.width * 0.31;
      dead = Math.max(9, r.width * 0.1);
      stick.classList.add('active');
      applyStick(e.clientX, e.clientY);
    }, { passive: false });

    stick.addEventListener('pointermove', function (e) {
      if (e.pointerId !== stickId) return;
      e.preventDefault();
      applyStick(e.clientX, e.clientY);
    }, { passive: false });

    stick.addEventListener('pointerup', stickEnd);
    stick.addEventListener('pointercancel', stickEnd);
    stick.addEventListener('lostpointercapture', stickEnd);
    stick.addEventListener('contextmenu', function (e) { e.preventDefault(); });

    /* ---- Z X C ---- */
    var btns = wrap.querySelectorAll('.kgut-btn');
    for (var i = 0; i < btns.length; i++) {
      (function (btn) {
        var name = btn.getAttribute('data-k');
        var pid = null;
        btn.addEventListener('pointerdown', function (e) {
          if (pid !== null) return;
          e.preventDefault();
          pid = e.pointerId;
          try { btn.setPointerCapture(e.pointerId); } catch (err) {}
          btn.classList.add('kgut-active');
          down(name);
        }, { passive: false });
        function end(e) {
          if (pid !== null && e.pointerId !== undefined && e.pointerId !== pid) return;
          pid = null;
          btn.classList.remove('kgut-active');
          up(name);
        }
        btn.addEventListener('pointerup', end);
        btn.addEventListener('pointercancel', end);
        btn.addEventListener('lostpointercapture', end);
        btn.addEventListener('contextmenu', function (e) { e.preventDefault(); });
      })(btns[i]);
    }

    /* ---- gizle / göster ---- */
    function setHidden(h) {
      hidden = !!h;
      wrap.classList.toggle('kgut-hide', hidden);
      toggle.textContent = hidden ? 'Tu\u015flar' : '\u00d7';
      toggle.setAttribute('aria-label', hidden ? 'Tu\u015flar\u0131 g\u00f6ster' : 'Tu\u015flar\u0131 gizle');
      try { localStorage.setItem('kgut-hidden', hidden ? '1' : '0'); } catch (e) {}
      if (hidden) { releaseAll(); stickEnd(); }
    }
    toggle.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      setHidden(!hidden);
    });
    setHidden(hidden);

    window.addEventListener('blur', function () { releaseAll(); stickEnd(); });
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) { releaseAll(); stickEnd(); }
    });
  }

  if (document.body) build();
  else document.addEventListener('DOMContentLoaded', build);
})();
