// Browser-Anbindung: Anzeige, Beruehrung, Ton, Spielstand.
'use strict';
{
  const cv = document.getElementById('bild'), info = document.getElementById('info'), probe = document.getElementById('rand'), KEY = 'waidmannsheil.stand';
  let game = null, dead = false, vw = 0, vh = 0, rot = false, offY = 0, last = 0, gl = null, mem = null;
  const fail = e => { dead = true; console.error(e); info.hidden = false; info.classList.add('fehler'); info.querySelector('p').textContent = 'Da ist was schiefgegangen: ' + (e && e.message || e) + ' · ' + navigator.userAgent; };

  // ---- Daten: ein gepacktes Paket mit Verzeichnis
  const pack = fflate.inflateSync(Uint8Array.from(atob(DATEN.join('')), c => c.charCodeAt(0)), { out: new Uint8Array(DATEN_LEN) }); DATEN.length = 0;
  const n = new DataView(pack.buffer).getUint32(0, true), dir = JSON.parse(new TextDecoder().decode(pack.subarray(4, 4 + n))), file = k => { const e = dir[k]; if (!e) throw new Error('Datei fehlt: ' + k); return pack.slice(4 + n + e[0], 4 + n + e[0] + e[1]); };

  // ---- Ton
  const AC = window.AudioContext || window.webkitAudioContext; let ac = null, buf = {}, cur = null, want = null, wantV = 0, shown = true;
  const loopStop = () => { if (cur) { const c = cur; cur = null; try { c.g.gain.setTargetAtTime(0, ac.currentTime, .15); c.s.stop(ac.currentTime + .7); } catch (e) { /* schon aus */ } } };
  const loopStart = () => { if (!ac || !want || cur || !buf[want]) return; const s = ac.createBufferSource(), g = ac.createGain(), e = dir['snd/' + want + '.mp3']; s.buffer = buf[want]; s.loop = true; s.loopStart = .15; s.loopEnd = .15 + e[2]; g.gain.value = 0; g.gain.setTargetAtTime(wantV, ac.currentTime, .3); s.connect(g).connect(ac.destination); s.start(0, .15); cur = { s, g }; };
  const audio = () => { if (ac || !AC) return; try { ac = new AC(); } catch (e) { return; } for (const k of Object.keys(dir)) if (k.startsWith('snd/')) { const name = k.slice(4, -4); ac.decodeAudioData(file(k).buffer, b => { buf[name] = b; if (name === want) loopStart(); }, () => { /* ohne diesen Ton */ }); } };
  const wake = () => { audio(); if (ac && ac.state !== 'running' && shown) ac.resume().catch(() => { /* naechster Tipp */ }); };

  class WebPlat extends Plat {
    load(f) { return file(f); }
    sound(k, v, r) { if (!ac || ac.state !== 'running' || !buf[k]) return; const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = buf[k]; s.playbackRate.value = r; g.gain.value = v; s.connect(g).connect(ac.destination); s.start(); }
    loop(k, v) { loopStop(); want = k; wantV = v; loopStart(); }
    vibrate(ms) { if (navigator.vibrate) navigator.vibrate(ms); }
    loadSave() { try { return localStorage.getItem(KEY); } catch (e) { return mem; } }
    storeSave(s) { mem = s; try { localStorage.setItem(KEY, s); } catch (e) { /* privater Modus: nur fuer diese Sitzung */ } }
    quit() { }
  }
  // ---- Groesse. Hochkant wird das Bild gedreht, damit es auch mit Ausrichtungssperre passt.
  const size = () => {
    const w = window.innerWidth, h = window.innerHeight, c = getComputedStyle(probe), p = k => parseFloat(c['padding' + k]) || 0; if (!w || !h) return; rot = h > w; offY = rot ? 0 : p('Top'); vw = rot ? h : w; vh = (rot ? w : h) - offY;
    cv.style.width = vw + 'px'; cv.style.height = vh + 'px'; cv.style.transform = rot ? `translateX(${w}px) rotate(90deg)` : `translateY(${offY}px)`; if (!game) return; const k = 720 / vh; game.plat.insetL = (rot ? p('Top') : p('Left')) * k; game.plat.insetR = (rot ? p('Bottom') : p('Right')) * k;
    const q = game.r.quality, max = q === 2 ? 1080 : q === 1 ? 810 : 600, s = Math.min(window.devicePixelRatio || 1, max / vh), W = Math.round(vw * s), H = Math.round(vh * s); if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; } game.resize(W, H);
  };
  // ---- Eingabe
  let q = []; const at = (x, y) => { const k = 720 / vh; return rot ? [y * k, (window.innerWidth - x) * k] : [x * k, (y - offY) * k]; }, push = (a, id, x, y) => { const p = at(x, y); q.push([a, id, p[0], p[1]]); };
  const tch = a => e => { e.preventDefault(); for (const t of e.changedTouches) push(a, t.identifier & 0xFFFF, t.clientX, t.clientY); if (a === 2) wake(); }, o = { passive: false };
  cv.addEventListener('touchstart', tch(0), o); cv.addEventListener('touchmove', tch(1), o); cv.addEventListener('touchend', tch(2), o); cv.addEventListener('touchcancel', e => { e.preventDefault(); for (const t of e.changedTouches) q.push([2, t.identifier & 0xFFFF, -999, -999]); }, o);
  let mouse = false; cv.addEventListener('mousedown', e => { if (e.button) return; mouse = true; push(0, 70000, e.clientX, e.clientY); }); addEventListener('mousemove', e => { if (mouse) push(1, 70000, e.clientX, e.clientY); }); addEventListener('mouseup', e => { if (mouse) { mouse = false; push(2, 70000, e.clientX, e.clientY); wake(); } });
  for (const k of ['contextmenu', 'gesturestart', 'dblclick', 'selectstart']) document.addEventListener(k, e => e.preventDefault(), o);
  addEventListener('keydown', e => { wake(); if (e.key === 'Escape' && game) game.back(); });
  const feed = () => { const later = [], down = new Set(), hold = new Set(); for (const t of q) { if (hold.has(t[1])) { later.push(t); continue; } if (t[0] === 2 && down.has(t[1])) { hold.add(t[1]); later.push(t); continue; } if (t[0] === 0) down.add(t[1]); game.ui.touch(t[0], t[1], t[2], t[3]); } q = later; };

  const vis = on => { shown = on; if (!game) return; if (!on) { game.pauseGame(); if (ac) ac.suspend().catch(() => { /* egal */ }); } else { last = 0; if (ac) ac.resume().catch(() => { /* naechster Tipp */ }); } };
  document.addEventListener('visibilitychange', () => vis(!document.hidden)); addEventListener('pagehide', () => { if (game) game.sv.write(); });
  addEventListener('resize', size); addEventListener('orientationchange', () => setTimeout(size, 250));

  const frame = t => {
    if (dead) return; if (!window.SELBSTTEST) requestAnimationFrame(frame); if (gl.isContextLost()) return;
    try { const raw = last ? (t - last) / 1000 : .016; last = t; feed(); game.frame(Math.min(.05, Math.max(.001, raw))); game.autoQuality(raw); if (game.qualityChanged) { game.qualityChanged = false; size(); } } catch (e) { fail(e); }
  };
  const boot = () => {
    try {
      size(); gl = cv.getContext('webgl2', { alpha: false, stencil: true, depth: true, antialias: true, powerPreference: 'high-performance' }); if (!gl) throw new Error('WebGL 2 fehlt. Auf dem iPhone braucht es mindestens iOS 15.');
      GL.init(gl); cv.addEventListener('webglcontextlost', e => e.preventDefault()); cv.addEventListener('webglcontextrestored', () => { try { GL.init(gl); game.glInit(); size(); } catch (e) { fail(e); } });
      $statics(); game = new Game(new WebPlat()); game.glInit(); size(); audio(); info.hidden = true; window.spiel = game; window.spielTon = () => [Object.keys(buf).length, ac && ac.state, cur ? want : null]; requestAnimationFrame(frame); window.einBild = (n, dt) => { for (let i = 0; i < n; i++) { feed(); game.frame(dt); } };
    } catch (e) { fail(e); }
  };
  setTimeout(boot, 30);
}
