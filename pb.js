/* shared core for the three photo demos: garden, sound, camera, viewer */
const PB = (() => {
  const $ = (s, r = document) => r.querySelector(s);
  const h = html => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const R = m => { let a = m; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wait = ms => new Promise(r => setTimeout(r, reduce ? Math.min(ms, 150) : ms));
  const svg = (vb, body, par = 'xMidYMid meet') => `<svg viewBox="${vb}" preserveAspectRatio="${par}" aria-hidden="true">${body}</svg>`;
  const MOVE = 'cubic-bezier(.77,0,.175,1)', OUT = 'cubic-bezier(.16,1,.3,1)';
  const icon = {
    cam: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8.5h3l1.6-2.5h6.8L17 8.5h3v10H4z"/><circle cx="12" cy="13" r="3.6"/></svg>',
    gal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="4.5" width="17" height="15" rx="2"/><circle cx="9" cy="9.5" r="1.6"/><path d="M4 17l5-4.5 3.5 3 3-2.5 4.5 4"/></svg>',
    flip: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8.5h3l1.6-2.5h6.8L17 8.5h3v10H4z"/><path d="M9.2 12.2a3 3 0 0 1 5.3-1l.6.8M14.8 13.8a3 3 0 0 1-5.3 1l-.6-.8"/><path d="M15.2 9.6v2.4h-2.4M8.8 16.4V14h2.4"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    on: '<svg class="on" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h3l5-4v14l-5-4H4z"/><path d="M16 9.5a3.5 3.5 0 0 1 0 5M18.5 7a7 7 0 0 1 0 10"/></svg>',
    off: '<svg class="off" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h3l5-4v14l-5-4H4z"/><path d="M16 10l5 5M21 10l-5 5"/></svg>'
  };
  // the invitation's gold bow
  const bow = `<svg viewBox="20 40 60 30" aria-hidden="true"><defs><radialGradient id="lpg" cx="35%" cy="40%" r="75%"><stop offset="0" stop-color="#f9eecb"/><stop offset=".6" stop-color="#e8cf86"/><stop offset="1" stop-color="#c9aa5d"/></radialGradient><linearGradient id="rbg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b8974c"/><stop offset=".5" stop-color="#fbf2d4"/><stop offset="1" stop-color="#b3924a"/></linearGradient></defs><g stroke-linecap="round"><path d="M50 60C40 45 23 44 24.5 55C26 65 42 65.5 50 60Z" fill="url(#lpg)" stroke="#a8873f" stroke-width=".5"/><path d="M50 60C60 45 77 44 75.5 55C74 65 58 65.5 50 60Z" fill="url(#lpg)" stroke="#a8873f" stroke-width=".5"/><path d="M47.5 56.5C43 50.5 34 49.5 29.5 52.5M52.5 56.5C57 50.5 66 49.5 70.5 52.5" fill="none" stroke="#fffaf0" stroke-width="1.1" opacity=".9"/><rect x="46.6" y="56" width="6.8" height="8" rx="2.4" fill="url(#rbg)" stroke="#a8873f" stroke-width=".5"/></g></svg>`;

  /* ---------- the garden from the invitation ---------- */
  function garden(root, opt = {}) {
    let stars = ''; { const rnd = R(7); for (let i = 0; i < 34; i++) stars += `<circle cx="${(rnd() * 1000).toFixed(0)}" cy="${(rnd() * 500).toFixed(0)}" r="${(.8 + rnd() * 1.5).toFixed(1)}" fill="#ece5d2" opacity="${(.3 + rnd() * .55).toFixed(2)}"/>`; }
    let far = '<defs><linearGradient id="fg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#26324a"/><stop offset="1" stop-color="#1a2436"/></linearGradient></defs>';
    { const rnd = R(3); for (let x = -20; x < 2420; x += 46 + rnd() * 50) { const hh = 130 + rnd() * 120, w = 16 + rnd() * 12; far += `<path d="M${x.toFixed(0)} ${(400 - hh).toFixed(0)}C${(x + w * .9).toFixed(0)} ${(400 - hh * .6).toFixed(0)} ${(x + w * 1.1).toFixed(0)} 380 ${x.toFixed(0)} 400C${(x - w * 1.1).toFixed(0)} 380 ${(x - w * .9).toFixed(0)} ${(400 - hh * .6).toFixed(0)} ${x.toFixed(0)} ${(400 - hh).toFixed(0)}z" fill="url(#fg)"/>`; }
      far += `<path d="M1010 400V250h380v150z" fill="#253149"/><path d="M990 252l210-70 210 70z" fill="#1c2639"/>`;
      for (let i = 0; i < 5; i++) far += `<rect x="${1036 + i * 70}" y="290" width="26" height="40" rx="13" fill="#ecc985" opacity=".9"/>`;
      far += `<rect x="0" y="380" width="2400" height="20" fill="#1a2436"/>`; }
    let hedge = '<defs><linearGradient id="hg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b5142"/><stop offset="1" stop-color="#2a3b31"/></linearGradient><radialGradient id="glow"><stop offset="0" stop-color="#f6d896" stop-opacity=".55"/><stop offset="1" stop-color="#f6d896" stop-opacity="0"/></radialGradient></defs>';
    hedge += `<path d="M0 300V70${Array.from({ length: 24 }, () => 'q50 -26 100 0').join('')}V300z" fill="url(#hg)"/>`;
    for (let x = 140; x < 2400; x += 400) hedge += `<path d="M${x} 300V170a60 60 0 0 1 120 0V300z" fill="#1d2a24"/>`;
    if (opt.lights !== false) for (let x = 0; x < 2400; x += 600) { hedge += `<path d="M${x} 28Q${x + 300} 128 ${x + 600} 28" fill="none" stroke="#10161f" stroke-width="2"/>`; for (let t = .06; t < 1; t += .088) { const bx = x + 600 * t, by = 28 + 2 * t * (1 - t) * 100; hedge += `<circle cx="${bx.toFixed(0)}" cy="${(by + 6).toFixed(0)}" r="24" fill="url(#glow)"/><circle cx="${bx.toFixed(0)}" cy="${(by + 6).toFixed(0)}" r="4.5" fill="#fbe3a8"/>`; } }
    const ground = `<defs><linearGradient id="lg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#26332b"/><stop offset="1" stop-color="#1a231e"/></linearGradient><linearGradient id="pg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a4a45"/><stop offset="1" stop-color="#5d5a52"/></linearGradient></defs><rect width="1000" height="270" fill="url(#lg)"/><path d="M430 0h140l250 270H180z" fill="url(#pg)"/>`;
    root.className = 'garden'; root.setAttribute('aria-hidden', 'true');
    root.innerHTML = `<div class="sky"></div><div class="l stars">${svg('0 0 1000 500', stars, 'none')}</div>
      <div class="l moon">${svg('0 0 40 40', '<circle cx="20" cy="20" r="18" fill="#efe5c9"/><circle cx="28" cy="15" r="16" fill="#141c2c"/>')}</div>
      <div class="l far">${svg('0 0 2400 400', far, 'xMidYMax slice')}</div><div class="l hedge">${svg('0 0 2400 300', hedge, 'xMidYMax slice')}</div>
      <div class="l ground">${svg('0 0 1000 270', ground, 'none')}</div><div class="grain"></div>${opt.dim ? '<div class="dim"></div>' : ''}`;
  }

  /* ---------- sound and touch ---------- */
  let ac = null, muted = false; try { muted = localStorage.getItem('pb-mute') === '1'; } catch (e) {}
  const ctx = () => { if (!ac) { const C = window.AudioContext || window.webkitAudioContext; if (C) ac = new C(); } if (ac && ac.state === 'suspended') ac.resume(); return ac; };
  function noise(a, dur, f, q = 1, type = 'bandpass', gain = .5, t0 = 0) {
    const n = a.createBuffer(1, Math.ceil(a.sampleRate * dur), a.sampleRate), d = n.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 2;
    const s = a.createBufferSource(); s.buffer = n; const fl = a.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; const g = a.createGain(); g.gain.value = gain; s.connect(fl).connect(g).connect(a.destination); s.start(a.currentTime + t0); return fl;
  }
  function tone(a, f, dur, gain = .15, type = 'sine', t0 = 0, f2) {
    const o = a.createOscillator(), g = a.createGain(), t = a.currentTime + t0; o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(gain, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + dur); o.connect(g).connect(a.destination); o.start(t); o.stop(t + dur + .02);
  }
  function sfx(name) {
    if (muted) return; const a = ctx(); if (!a) return;
    if (name === 'shutter') { noise(a, .05, 3200, .7, 'bandpass', .9); noise(a, .07, 1400, .9, 'bandpass', .7, .06); tone(a, 180, .06, .12, 'square', 0, 90); }
    if (name === 'whir') { const o = a.createOscillator(), g = a.createGain(), f = a.createBiquadFilter(), t = a.currentTime; o.type = 'sawtooth'; o.frequency.setValueAtTime(95, t); o.frequency.linearRampToValueAtTime(130, t + .7); f.type = 'lowpass'; f.frequency.value = 700; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.06, t + .05); g.gain.setValueAtTime(.06, t + .75); g.gain.linearRampToValueAtTime(0, t + .9); o.connect(f).connect(g).connect(a.destination); o.start(t); o.stop(t + .95); }
    if (name === 'peg') { tone(a, 1900, .03, .12, 'square'); noise(a, .03, 2500, 2, 'bandpass', .5, .02); }
    if (name === 'tape') { const f = noise(a, .28, 1200, .8, 'bandpass', .35); f.frequency.linearRampToValueAtTime(3800, a.currentTime + .28); }
    if (name === 'tie') { const f = noise(a, .35, 900, .6, 'bandpass', .25); f.frequency.linearRampToValueAtTime(2600, a.currentTime + .35); }
    if (name === 'sent') { tone(a, 784, .9, .12, 'sine'); tone(a, 1175, 1.1, .1, 'sine', .12); tone(a, 1568, 1.3, .07, 'sine', .24); }
    if (name === 'pop') tone(a, 600, .12, .1, 'sine', 0, 900);
  }
  const buzz = p => { try { navigator.vibrate && navigator.vibrate(p); } catch (e) {} };
  function soundButton() {
    const b = h(`<button class="snd${muted ? ' muted' : ''}" aria-label="Sound" aria-pressed="${!muted}">${icon.on}${icon.off}</button>`);
    b.onclick = () => { muted = !muted; b.classList.toggle('muted', muted); b.setAttribute('aria-pressed', !muted); try { localStorage.setItem('pb-mute', muted ? '1' : '0'); } catch (e) {} if (!muted) sfx('pop'); };
    document.body.append(b);
  }

  /* ---------- photos ---------- */
  let uid = 0;
  const photos = [];
  const add = (blob, url) => { const p = { id: ++uid, blob, url: url || URL.createObjectURL(blob), born: performance.now() }; photos.push(p); return p; };
  const remove = id => { const i = photos.findIndex(p => p.id === id); if (i > -1) photos.splice(i, 1); };
  // dev: a born time keeps the developing going across copies of the same photo
  const polaroid = (url, born) => {
    const e = born ? performance.now() - born : 1e9, dev = e < 3700;
    const el = h(`<div class="pol${dev ? ' dev' : ''}"><div class="in"><div class="win"><img src="${url}" alt=""><div class="tint"></div><div class="film"></div></div><div class="chin" aria-hidden="true"><span class="nm">Shehab &amp; Amina</span><span class="dt">22.12.26</span></div></div></div>`);
    if (dev) { $('.tint', el).style.animationDelay = -e + 'ms'; $('.film', el).style.animationDelay = (150 - e) + 'ms'; setTimeout(() => el.classList.remove('dev'), 3700 - e); }
    return el;
  };

  // file picker: gallery (multiple) or the phone's own camera (fallback)
  const picker = h('<input type="file" accept="image/*" hidden>'); document.addEventListener('DOMContentLoaded', () => document.body.append(picker));
  function pick(camera) {
    return new Promise(res => {
      picker.multiple = !camera; camera ? picker.setAttribute('capture', 'environment') : picker.removeAttribute('capture'); picker.value = '';
      picker.onchange = () => res([...picker.files].filter(f => /^image\//.test(f.type) || /\.(heic|heif)$/i.test(f.name)));
      picker.click();
    });
  }

  /* ---------- live camera ---------- */
  const cam = {
    stream: null, facing: 'environment', video: null, zoom: 1,
    look() { if (this.video) this.video.style.transform = (this.facing === 'user' ? 'scaleX(-1) ' : '') + `scale(${this.zoom})`; },
    setZoom(z) { this.zoom = Math.min(4, Math.max(1, z)); this.look(); return this.zoom; },
    async start(video) {
      this.video = video || this.video; this.stop();
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return false;
      try {
        this.stream = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: this.facing, width: { ideal: 1920 }, height: { ideal: 1440 } } });
        const v = this.video; v.muted = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.srcObject = this.stream; await v.play();
        this.look(); return true;
      } catch (e) { this.stream = null; return false; }
    },
    flip() { this.facing = this.facing === 'user' ? 'environment' : 'user'; return this.start(); },
    stop() { if (this.stream) this.stream.getTracks().forEach(t => t.stop()); this.stream = null; },
    live() { return !!(this.stream && this.video && this.video.videoWidth && this.stream.getVideoTracks().some(t => t.readyState === 'live')); },
    snap() {
      const v = this.video, w = v.videoWidth, hh = v.videoHeight, s = Math.min(w, hh) / this.zoom, o = Math.min(Math.round(s), 1400);
      const c = document.createElement('canvas'); c.width = c.height = o; const g = c.getContext('2d');
      if (this.facing === 'user') { g.translate(o, 0); g.scale(-1, 1); }
      g.drawImage(v, (w - s) / 2, (hh - s) / 2, s, s, 0, 0, o, o);
      return new Promise(r => c.toBlob(b => r(b), 'image/jpeg', .9));
    }
  };
  document.addEventListener('visibilitychange', () => { if (document.hidden) cam.stop(); });

  function flash(strong) { const f = document.querySelector('.flash') || document.body.appendChild(h('<div class="flash"></div>')); f.animate([{ opacity: 0 }, { opacity: strong ? .95 : .7, offset: .15 }, { opacity: 0 }], { duration: reduce ? 120 : 380, easing: 'ease-out' }); }

  /* ---------- travel along an arc ---------- */
  function fly(node, a, b, o = {}) {
    const dur = reduce ? 1 : (o.dur || 650), lift = o.lift ?? 90, r0 = o.r0 || 0, r1 = o.r1 || 0, s1 = o.scale ?? (b.width / a.width);
    Object.assign(node.style, { position: 'fixed', left: a.left + 'px', top: a.top + 'px', width: a.width + 'px', margin: 0, zIndex: 70, transformOrigin: '50% 50%', pointerEvents: 'none' });
    const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2), fr = [];
    for (let i = 0; i <= 12; i++) { const t = i / 12; fr.push({ transform: `translate(${(dx * t).toFixed(1)}px,${(dy * t - lift * 4 * t * (1 - t)).toFixed(1)}px) rotate(${(r0 + (r1 - r0) * t).toFixed(2)}deg) scale(${(1 + (s1 - 1) * t).toFixed(3)})`, opacity: o.fade && t > .7 ? 1 - (t - .7) / .3 : 1 }); }
    return node.animate(fr, { duration: dur, delay: reduce ? 0 : (o.delay || 0), easing: o.ease || MOVE, fill: 'forwards' }).finished;
  }
  const rect = el => { const r = el.getBoundingClientRect(); return { left: r.left, top: r.top, width: r.width, height: r.height }; };

  /* ---------- the viewfinder sheet (lines and scrapbook) ---------- */
  function shooter({ onClose }) {
    const vf = h(`<div class="vf" role="dialog" aria-modal="true" aria-label="Camera">
      <div class="vtop"><button class="link done">Done</button><button class="x close" aria-label="Close">${icon.x}</button></div>
      <div class="vmid"><div class="frame pol"><div class="in"><div class="win"><video muted playsinline></video><button class="ask">${icon.cam}<span>Starting the camera</span></button></div><div class="chin" aria-hidden="true"><span class="nm">Shehab &amp; Amina</span><span class="dt">22.12.26</span></div></div></div></div>
      <div class="vbot"><button class="stack" aria-label="Photos taken"><b></b></button><button class="shut" aria-label="Take a photo"><i></i></button><button class="x flip" aria-label="Switch camera">${icon.flip}</button></div></div>`);
    document.body.append(vf);
    const video = $('video', vf), ask = $('.ask', vf), frame = $('.frame', vf), stack = $('.stack', vf), win = $('.win', vf);
    let fresh = [], busy = false;
    $('.done', vf).style.visibility = 'hidden';
    async function wake() {
      ask.hidden = false; $('span', ask).textContent = 'Starting the camera';
      const ok = await cam.start(video);
      if (ok) ask.hidden = true; else $('span', ask).textContent = 'Tap to use your phone camera';
    }
    ask.onclick = async () => { if (cam.live()) return; const f = await pick(true); for (const file of f) await land(file); };
    async function land(blob) {
      const p = add(blob); fresh.push(p);
      const fl = polaroid(p.url, p.born); document.body.append(fl);
      const a = rect(frame); await fly(fl, a, rect(stack), { dur: 620, lift: 60, r0: 0, r1: -6, scale: 58 / a.width });
      fl.remove(); const mini = polaroid(p.url, p.born); stack.insertBefore(mini, $('b', stack)); while (stack.querySelectorAll('.pol').length > 2) stack.querySelector('.pol').remove();
      stack.classList.add('has'); $('b', stack).textContent = fresh.length; $('.done', vf).style.visibility = 'visible';
      stack.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.06)' }, { transform: 'scale(1)' }], { duration: 260, easing: OUT });
    }
    $('.shut', vf).onclick = async () => {
      if (busy) return;
      if (!cam.live()) { const f = await pick(true); for (const file of f) await land(file); return; }
      busy = true; sfx('shutter'); buzz(12); flash(cam.facing === 'user');
      frame.animate([{ transform: 'scale(1)' }, { transform: 'scale(.97)' }, { transform: 'scale(1)' }], { duration: 220, easing: OUT });
      const blob = await cam.snap(); await land(blob); busy = false;
    };
    $('.flip', vf).onclick = async () => { const b = $('.flip', vf); b.animate([{ transform: 'rotate(0)' }, { transform: 'rotate(180deg)' }], { duration: 300, easing: MOVE }); win.animate([{ filter: 'blur(0)' }, { filter: 'blur(8px)' }, { filter: 'blur(0)' }], { duration: 500 }); await cam.flip(); };
    const close = () => { vf.classList.remove('open'); cam.stop(); const f = fresh; fresh = []; setTimeout(() => { stack.querySelectorAll('.pol').forEach(n => n.remove()); stack.classList.remove('has'); $('.done', vf).style.visibility = 'hidden'; }, 350); onClose(f); };
    $('.done', vf).onclick = close; $('.close', vf).onclick = close;
    return { open() { vf.classList.add('open'); wake(); } };
  }

  /* ---------- viewer: swipe through, remove ---------- */
  function viewer(onRemove) {
    const vw = h(`<div class="vw" role="dialog" aria-modal="true" aria-label="Your photos"><div class="vtop"><span class="cnt" aria-live="polite"></span><button class="x" aria-label="Close">${icon.x}</button></div><div class="track"></div><div class="vbot"><button class="link rm">Remove this photo</button></div></div>`);
    document.body.append(vw);
    const track = $('.track', vw), cnt = $('.cnt', vw);
    const idx = () => Math.round(track.scrollLeft / track.clientWidth);
    const label = () => { cnt.textContent = photos.length ? `${idx() + 1} of ${photos.length}` : ''; };
    track.addEventListener('scroll', label, { passive: true });
    const close = () => vw.classList.remove('open');
    $('.x', vw).onclick = close;
    $('.rm', vw).onclick = async () => {
      const i = idx(), p = photos[i]; if (!p) return; const s = track.children[i];
      sfx('pop'); await $('.pol', s).animate([{ transform: 'none', opacity: 1 }, { transform: 'translateY(40px) rotate(8deg) scale(.6)', opacity: 0 }], { duration: reduce ? 1 : 260, easing: 'cubic-bezier(.5,0,.75,0)', fill: 'forwards' }).finished;
      s.remove(); remove(p.id); onRemove(p.id); label(); if (!photos.length) close();
    };
    return {
      open(i) {
        track.innerHTML = ''; photos.forEach(p => { const s = h('<div class="slide"></div>'); s.append(polaroid(p.url, p.born)); track.append(s); });
        vw.classList.add('open'); requestAnimationFrame(() => { track.scrollLeft = i * track.clientWidth; label(); });
      }
    };
  }

  /* ---------- sending (demo: nothing leaves the phone) ---------- */
  async function send(btn, n) {
    const fill = $('.fill', btn), txt = $('span', btn);
    for (let i = 1; i <= n; i++) { txt.textContent = `Sending ${i} of ${n}`; fill.style.transform = `scaleX(${i / n})`; await wait(320); }
  }
  const plural = n => `${n} photo${n === 1 ? '' : 's'}`;

  return { $, h, R, reduce, wait, svg, icon, bow, garden, sfx, buzz, soundButton, photos, add, remove, polaroid, pick, cam, flash, fly, rect, shooter, viewer, send, plural, MOVE, OUT };
})();
