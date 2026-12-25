/** VoiceNarration: the only thing on the page that makes sound, so two clips can never overlap. */
class VoiceNarration {
  constructor() { this.el = new Audio(); this.el.preload = 'auto'; this.urls = {}; this.run = 0; this.el.addEventListener('ended', () => this.end('finished')); document.addEventListener('visibilitychange', () => document.hidden && this.stop()); }
  // held in memory so that replay and seeking work on any host
  load(id) { return this.urls[id] ||= fetch(VOICES[id].src).then(r => { if (!r.ok) throw Error(id); return r.blob(); }).then(b => this.ready[id] = URL.createObjectURL(new Blob([b], { type: 'audio/mpeg' }))).catch(e => { delete this.urls[id]; throw e; }); }
  ready = {};
  /** who: the avatar that speaks. on(state): loading, playing, paused, finished, idle, error */
  async play(id, who, on, from = 0) {
    this.end('idle'); const k = ++this.run; Object.assign(this, { id, who, on }); on('loading');
    try { const u = this.ready[id] || await this.load(id); if (k != this.run) return; if (this.src != u) { this.el.src = u; this.src = u; } this.el.currentTime = from; await this.el.play(); if (k != this.run) return; who.speak(() => this.shape()); on('playing'); }
    catch (e) { if (k == this.run) { this.run++; this.el.pause(); this.on = null; on('error'); } }
  }
  shape() { const v = VOICES[this.id], f = this.el.currentTime * v.rate, i = Math.floor(f), m = f - i, g = a => ((a[i] || 0) * (1 - m) + (a[i + 1] || 0) * m) / 100; return [g(v.open), g(v.wide), g(v.teeth)]; }
  get level() { const v = VOICES[this.id]; return (v.level[Math.floor(this.el.currentTime * v.rate)] || 0) / 100; }
  get caption() { return VOICES[this.id].captions.filter(c => c[0] <= this.el.currentTime).pop()?.[1] || ''; }
  pause() { if (!this.on) return; this.el.pause(); this.who.hush(); this.on('paused'); }
  resume() { return this.el.play().then(() => { this.who.speak(() => this.shape()); this.on('playing'); }); }
  end(s) { const f = this.on; this.run++; this.el.pause(); this.who?.hush(); this.on = null; f?.(s); }
  stop() { this.end('idle'); }
}

/** The card and button that show a clip: label, sound bars, live caption. */
class VoiceButton {
  constructor(el, voice, { idle, note, slot, again, who }) {
    Object.assign(this, { el, voice, idle, note, slot, again, who }); this.t = el.querySelector('b'); this.s = el.querySelector('small'); this.bars = [...el.querySelectorAll('.wv i')]; this.show('idle');
    el.addEventListener('click', () => this.state == 'playing' ? voice.stop() : this.state != 'loading' && this.play());
  }
  play() { const id = VOICE_SLOTS[this.played && this.again || this.slot]; this.voice.play(id, this.who(), s => this.show(s)); }
  show(s) {
    this.state = s; this.el.dataset.state = s; if (s == 'finished') this.played = true;
    const [a, b] = { idle: [this.idle, this.note], loading: ['One second', ''], playing: ['', 'Tap to stop'], finished: ['Play again', this.note], error: ['Try again', "The sound didn't load"] }[s]; this.t.textContent = a; this.s.textContent = b;
    this.el.setAttribute('aria-label', s == 'playing' ? 'Stop the recording' : s == 'finished' ? 'Play the recording again' : s == 'error' ? "The sound didn't load. Try again" : `${this.idle}: play my recorded voice`);
    if (s == 'playing') this.tick(); else this.bars.forEach(i => i.style.transform = '');
  }
  tick() { if (this.state != 'playing') return; const c = this.voice.caption, t = this.voice.el.currentTime; if (this.t.textContent != c) this.t.textContent = c; this.bars.forEach((b, i) => b.style.transform = `scaleY(${.18 + this.voice.level * (.5 + .4 * Math.sin(t * 17 + i * 1.9))})`); requestAnimationFrame(() => this.tick()); }
}

/** ScrollStory: scroll position picks the scene; keys, buttons and swipes move between scenes. */
class ScrollStory {
  constructor(root, avatar, voice) {
    Object.assign(this, { root, avatar, voice, i: -1, narrate: false }); this.scenes = [...root.querySelectorAll('[data-pose]')]; this.dots = root.querySelector('.dots'); this.n = this.scenes.length;
    root.style.height = `${100 + (this.n - 1) * 82}vh`; this.calm = avatar.scene.calm;
    this.dots.innerHTML = this.scenes.map((s, i) => `<button type="button" aria-label="${s.dataset.name}" data-i="${i}"></button>`).join('');
    this.dots.addEventListener('click', e => { const b = e.target.closest('button'); if (b) this.go(+b.dataset.i); });
    root.querySelector('.prev').onclick = () => this.step(-1); root.querySelector('.next').onclick = () => this.step(1);
    addEventListener('keydown', e => { if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || !/^Arrow(Left|Right)$/.test(e.key) || e.target.closest?.('input,textarea,select,[contenteditable]') || !this.active) return; e.preventDefault(); this.step(e.key == 'ArrowRight' ? 1 : -1); });
    let sx, sy; root.addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    root.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.8) this.step(dx < 0 ? 1 : -1); }, { passive: true });
    this.toggle = root.querySelector('.nar'); this.toggle.onclick = () => { this.narrate = !this.narrate; this.toggle.setAttribute('aria-pressed', this.narrate); this.toggle.lastElementChild.textContent = this.narrate ? 'Narration on' : 'Narration off'; this.narrate ? this.speak() : voice.stop(); };
    addEventListener('scroll', () => this.read(), { passive: true }); this.read();
  }
  get active() { const r = this.root.getBoundingClientRect(); return !!this.root.offsetParent && r.top < innerHeight * .4 && r.bottom > innerHeight * .6; }
  top(i) { return this.root.getBoundingClientRect().top + scrollY + i / (this.n - 1) * (this.root.offsetHeight - innerHeight); }
  go(i) { scrollTo({ top: this.top(i) + (i ? 1 : 0), behavior: this.calm ? 'auto' : 'smooth' }); }
  step(d) { const i = (this.target ?? this.i) + d; this.avatar.turn(d); if (i < 0) return; clearTimeout(this.tt); this.target = Math.min(i, this.n); this.tt = setTimeout(() => this.target = null, 900); i >= this.n ? document.getElementById('work').scrollIntoView({ behavior: this.calm ? 'auto' : 'smooth' }) : this.go(i); }
  read() { if (!this.root.offsetParent) return; const r = this.root.getBoundingClientRect(), q = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight))); this.enter(Math.round(q * (this.n - 1))); if (r.bottom < innerHeight * .4 && this.voice.who == this.avatar && this.voice.on) this.voice.stop(); }
  enter(i) {
    if (i == this.i) return; const first = this.i < 0; this.i = i; this.scenes.forEach((s, j) => { s.classList.toggle('now', j == i); s.inert = j != i; }); [...this.dots.children].forEach((d, j) => d.toggleAttribute('aria-current', j == i));
    this.root.dataset.scene = i; const s = this.scenes[i], small = innerWidth < 820; if (first && !i) return;
    this.avatar.present(small && s.dataset.small || s.dataset.pose);
    if (this.voice.who == this.avatar && this.voice.on) this.voice.stop(); clearTimeout(this.vt); if (this.narrate) this.vt = setTimeout(() => this.speak(), 650);
    const n = this.scenes[i + 1]; if (n) AvatarScene.load(`av-${small && n.dataset.small || n.dataset.pose}.webp`).catch(() => {});
  }
  // narration only speaks in scenes that have a recording
  speak() { this.scenes[this.i].voiceButton?.play(); }
}

/** ContactAudioPlayer: play, pause, replay and a waveform that shows progress. */
class ContactAudioPlayer {
  constructor(el, voice, avatar) {
    Object.assign(this, { el, voice, avatar, id: VOICE_SLOTS.contact, state: 'idle' }); this.btn = el.querySelector('.pp'); this.time = el.querySelector('.tm'); this.cap = el.querySelector('.cp'); const v = VOICES[this.id], N = 34;
    this.wave = el.querySelector('.wf'); this.wave.innerHTML = Array.from({ length: N }, (_, i) => { const a = v.level.slice(i / N * v.level.length, (i + 1) / N * v.level.length); return `<i style="height:${12 + 88 * Math.max(...a) / 100}%"></i>`; }).join(''); this.bars = [...this.wave.children];
    this.btn.onclick = () => this.state == 'playing' ? voice.pause() : this.state == 'paused' ? voice.resume().catch(() => this.show('error')) : this.state != 'loading' && this.play(); el.querySelector('.rp').onclick = () => this.play(); this.show('idle');
  }
  play() { this.voice.play(this.id, this.avatar, s => this.show(s)); }
  show(s) { this.state = s; this.el.dataset.state = s; this.btn.setAttribute('aria-label', s == 'playing' ? 'Pause' : 'Play my message'); if (s == 'playing') this.tick(); if (s == 'idle' || s == 'finished') this.paint(0); if (s != 'playing' && s != 'paused') this.cap.textContent = s == 'error' ? "The sound didn't load. Try again." : s == 'loading' ? 'One second' : this.greeting || 'A short message from me'; }
  paint(t) { const d = VOICES[this.id].dur; this.bars.forEach((b, i) => b.classList.toggle('on', i / this.bars.length < t / d)); this.time.textContent = `0:0${Math.floor(t)} / 0:0${Math.round(d)}`; }
  tick() { if (this.state != 'playing') return; this.paint(this.voice.el.currentTime); const c = this.voice.caption; if (c && this.cap.textContent != c) this.cap.textContent = c; requestAnimationFrame(() => this.tick()); }
}
