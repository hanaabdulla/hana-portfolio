/** Greeting: the one sound on the page. It plays only when a visitor presses "Say hello". */
class Greeting {
  constructor(clip, who) {
    Object.assign(this, { clip, who, run: 0, on: null }); this.el = new Audio(); this.el.preload = 'none';
    this.el.addEventListener('ended', () => this.end('finished')); document.addEventListener('visibilitychange', () => document.hidden && this.stop());
  }
  // held in memory so that replay works on any host
  load() { return this.file ||= fetch(this.clip.src).then(r => { if (!r.ok) throw Error(r.status); return r.blob(); }).then(b => { this.el.src = URL.createObjectURL(new Blob([b], { type: 'audio/mpeg' })); this.ready = true; }).catch(e => { this.file = null; throw e; }); }
  /** on(state): loading, playing, finished, idle, error */
  async play(on) {
    this.end('idle'); const k = ++this.run; this.on = on; on('loading');
    try { if (!this.ready) await this.load(); if (k != this.run) return; this.el.currentTime = 0; await this.el.play(); if (k != this.run) return; this.who.speak(() => this.shape()); on('playing'); }
    catch (e) { if (k == this.run) { this.run++; this.el.pause(); this.on = null; on('error'); } }
  }
  shape() { const v = this.clip, f = this.el.currentTime * v.rate, i = Math.floor(f), m = f - i, g = a => ((a[i] || 0) * (1 - m) + (a[i + 1] || 0) * m) / 100; return [g(v.open), g(v.wide), g(v.teeth)]; }
  get level() { return (this.clip.level[Math.floor(this.el.currentTime * this.clip.rate)] || 0) / 100; }
  get caption() { return this.clip.captions.filter(c => c[0] <= this.el.currentTime).pop()?.[1] || ''; }
  end(s) { const f = this.on; this.run++; this.el.pause(); this.who.hush(); this.on = null; f?.(s); }
  stop() { this.end('idle'); }
}

/** The "Say hello" card: label, sound bars, live caption, replay. */
class HelloButton {
  constructor(el, voice) {
    Object.assign(this, { el, voice }); this.t = el.querySelector('b'); this.s = el.querySelector('small'); this.bars = [...el.querySelectorAll('.wv i')]; this.show('idle');
    el.addEventListener('click', () => this.state == 'playing' ? voice.stop() : this.state != 'loading' && voice.play(s => this.show(s)));
  }
  show(s) {
    this.state = s; this.el.dataset.state = s;
    const [a, b] = { idle: ['Say hello', 'Hear my voice'], loading: ['One second', ''], playing: ['', 'Tap to stop'], finished: ['Play again', 'Hear my voice'], error: ['Try again', "The sound didn't load"] }[s]; this.t.textContent = a; this.s.textContent = b;
    this.el.setAttribute('aria-label', { playing: 'Stop the recording', finished: 'Play the recording again', error: "The sound didn't load. Try again" }[s] || 'Say hello: play my recorded voice');
    if (s == 'playing') this.tick(); else this.bars.forEach(i => i.style.transform = '');
  }
  tick() { if (this.state != 'playing') return; const c = this.voice.caption, t = this.voice.el.currentTime; if (this.t.textContent != c) this.t.textContent = c; this.bars.forEach((b, i) => b.style.transform = `scaleY(${.18 + this.voice.level * (.5 + .4 * Math.sin(t * 17 + i * 1.9))})`); requestAnimationFrame(() => this.tick()); }
}

/** ScrollStory: scroll position picks the scene; keys, buttons and swipes move between scenes. */
class ScrollStory {
  constructor(root, avatar, voice) {
    Object.assign(this, { root, avatar, voice, i: -1 }); this.scenes = [...root.querySelectorAll('[data-pose]')]; this.dots = root.querySelector('.dots'); this.n = this.scenes.length;
    root.style.height = `${100 + (this.n - 1) * 82}vh`; this.calm = avatar.scene.calm;
    this.dots.innerHTML = this.scenes.map((s, i) => `<button type="button" aria-label="${s.dataset.name}" data-i="${i}"></button>`).join('');
    this.dots.addEventListener('click', e => { const b = e.target.closest('button'); if (b) this.go(+b.dataset.i); });
    root.querySelector('.prev').onclick = () => this.step(-1); root.querySelector('.next').onclick = () => this.step(1);
    addEventListener('keydown', e => { if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || !/^Arrow(Left|Right)$/.test(e.key) || e.target.closest?.('input,textarea,select,[contenteditable]') || !this.active) return; e.preventDefault(); this.step(e.key == 'ArrowRight' ? 1 : -1); });
    let sx, sy; root.addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    root.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.8) this.step(dx < 0 ? 1 : -1); }, { passive: true });
    addEventListener('scroll', () => this.read(), { passive: true }); this.read();
  }
  get active() { const r = this.root.getBoundingClientRect(); return !!this.root.offsetParent && r.top < innerHeight * .4 && r.bottom > innerHeight * .6; }
  top(i) { return this.root.getBoundingClientRect().top + scrollY + i / (this.n - 1) * (this.root.offsetHeight - innerHeight); }
  go(i) { scrollTo({ top: this.top(i) + (i ? 1 : 0), behavior: this.calm ? 'auto' : 'smooth' }); }
  step(d) { const i = (this.target ?? this.i) + d; this.avatar.turn(d); if (i < 0) return; clearTimeout(this.tt); this.target = Math.min(i, this.n); this.tt = setTimeout(() => this.target = null, 900); i >= this.n ? document.getElementById('work').scrollIntoView({ behavior: this.calm ? 'auto' : 'smooth' }) : this.go(i); }
  read() { if (!this.root.offsetParent) return; const r = this.root.getBoundingClientRect(), q = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight))); this.enter(Math.round(q * (this.n - 1)));  }
  enter(i) {
    if (i == this.i) return; const first = this.i < 0; this.i = i; this.scenes.forEach((s, j) => { s.classList.toggle('now', j == i); s.inert = j != i; }); [...this.dots.children].forEach((d, j) => d.toggleAttribute('aria-current', j == i));
    this.root.dataset.scene = i; const s = this.scenes[i], small = innerWidth < 820; if (first && !i) return;
    this.avatar.present(small && s.dataset.small || s.dataset.pose);
    if (this.voice.on) this.voice.stop(); // the greeting belongs to the first scene
    const n = this.scenes[i + 1]; if (n) AvatarScene.load(`av-${small && n.dataset.small || n.dataset.pose}.webp`).catch(() => {});
  }
}

/** ContactScene: silent. She turns to the form while you write and answers in text and gestures. */
class ContactScene {
  constructor(form, bubble, avatar) {
    Object.assign(this, { form, bubble, avatar, said: '' }); const [name, org, what, when, mail] = form.querySelectorAll('input'), first = () => name.value.trim().split(' ')[0].slice(0, 14);
    this.reply = e => e == name ? first() ? [`Hi, ${first()}!`, 'wave'] : ["What's your name?", 'left'] : e == org ? ['Where do you work?', 'left'] : e == what ? ['What is it about?', 'close'] : e == when ? ['When suits you?', 'ba'] : mail.value && mail.validity.valid ? ['Ready to send.', 'arms'] : ['Where can I write back?', 'left'];
    form.addEventListener('focusin', e => e.target.matches('input') && this.react(e.target));
    form.addEventListener('input', e => { clearTimeout(this.t); this.t = setTimeout(() => this.react(e.target), 450); });
    form.addEventListener('focusout', () => setTimeout(() => form.contains(document.activeElement) && document.activeElement.matches('input') || this.rest(), 60)); this.rest();
  }
  react(e) { const [t, pose] = this.reply(e); this.say(t); this.avatar.present(pose); if (pose == 'wave') this.avatar.scene.wave(); }
  rest() { clearTimeout(this.t); this.say("Let's connect."); this.avatar.present('wave'); }
  say(t) { if (t == this.said) return; this.said = this.bubble.textContent = t; this.bubble.classList.remove('new'); void this.bubble.offsetWidth; this.bubble.classList.add('new'); }
}
