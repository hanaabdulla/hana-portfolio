// AvatarExpressions: what can move in each pose. Pixel positions inside av-<pose>.webp.
// g = width of the glasses, used to keep her head the same size in every pose.
const AvatarExpressions = {"wave":{"w":848,"h":912,"g":400,"eyes":[[375,356,56,43,-8],[563,333,48,39,-14]],"lid":["#f39969","#fda87a"],"mouth":[486,455,150,-8.5],"face":[331,312,314],"hand":{"x":0,"y":408,"w":300,"h":504,"px":205,"py":912}},
"present":{"w":1040,"h":824,"g":315,"eyes":[[200,297,45,34,-8],[346,260,35,31,-14]],"lid":["#f19365","#faac83"],"mouth":[300,368,120,-14.5],"face":[178,254,250]},
"right":{"w":864,"h":884,"g":435,"eyes":[[408,360,63,45,-8],[592,323,33,43,-6]],"lid":["#f99965","#feaa7e"],"mouth":[539,466,147,-14.6],"face":[388,326,308]},
"left":{"w":736,"h":808,"g":420,"eyes":[[222,332,46,44,8],[412,368,63,45,8]],"lid":["#ec9165","#fca270"],"mouth":[285,476,140,13.2],"face":[135,343,292]},
"phone":{"w":1136,"h":912,"g":390,"eyes":[[240,402,56,42,-6],[421,358,47,38,-16]],"lid":["#f39762","#ffaa7b"],"mouth":[360,488,145,-14.8],"face":[211,350,304]},
"tech":{"w":1128,"h":808,"g":340,"eyes":[[263,327,49,37,-8],[415,278,38,36,-14]],"lid":["#ef9062","#f29b73"],"mouth":[372,394,125,-17.3],"face":[246,276,260]},
"data":{"w":896,"h":808,"g":350,"eyes":[[273,380,53,37,-12],[422,317,37,37,-18]],"lid":["#e5814e","#f3a078"],"mouth":[384,439,126,-21.5],"face":[256,318,264]},
"ba":{"w":872,"h":800,"g":312,"eyes":[[245,308,47,34,-8],[386,264,35,33,-16]],"lid":["#f2976d","#faa982"],"mouth":[344,371,118,-18.7],"face":[223,258,248]},
"point":{"w":832,"h":896,"g":370,"eyes":[[297,374,54,38,-8],[460,326,41,37,-16]],"lid":["#f49a66","#fda77c"],"mouth":[412,446,135,-17.6],"face":[273,317,284]},
"arms":{"w":560,"h":800,"g":253,"eyes":[[202,237,38,29,-8],[317,198,27,27,-14]],"lid":["#e6926d","#faa47d"],"mouth":[286,284,98,-19.0],"face":[186,190,206]},
"close":{"w":832,"h":840,"g":323,"eyes":[[262,297,48,36,-6],[411,263,39,35,-16]],"lid":["#ee996e","#f7a179"],"mouth":[359,370,122,-14.3],"face":[235,254,254]}};

// WalkSheet: 24 frames of 288 x 633. eye = point between her eyes in frame 0, g = width of her glasses,
// sway = how far her head moves from there in each frame.
const WalkSheet = { w: 288, h: 633, n: 24, eye: [152, 95.5], g: 84.5, top: 25, foot: 609, sway: [[0,0],[2.25,-1.25],[4,-2.25],[5.75,-3.25],[7,-4],[8,-4.5],[8.25,-4.75],[8,-4.5],[7,-4],[5.75,-3.25],[4,-2.25],[2,-1.25],[0,0],[-2.25,-1.25],[-4,-2.75],[-5.75,-3.75],[-7.25,-4.5],[-8,-5],[-8.25,-5.25],[-8,-5],[-7.25,-4.5],[-5.75,-3.75],[-4,-2.75],[-2.25,-1.25]] };
// WalkTiming, in seconds: walk up, settle, move in to the close-up, raise the hand
const WalkTiming = { walk: 2.6, settle: .34, close: 1.15, hand: .55, from: .5, strides: 2.42 };

/** AvatarScene: one canvas that draws a pose, blinks, waves, speaks and walks. */
class AvatarScene {
  constructor(canvas, place, lane) {
    this.c = canvas; this.x = canvas.getContext('2d'); this.place = place; // place(w,h) -> {x,y,g,floor,soft}: face centre, glasses width, and where the drawing fades out
    this.lane = lane; // lane(w,h) -> {x,top,foot}: the clear space she walks in
    this.calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.pose = null; this.prev = null; this.fade = 1; this.at = null; this.look = { x: 0, y: 0 };
    this.lid = 0; this.nextBlink = 1.5; this.voice = null; this.talk = 0; this.waveT = -9; this.walkT = null; this.visible = true; this.screen = null; this.imgs = {};
    new IntersectionObserver(e => { this.visible = e[0].isIntersecting; }).observe(canvas);
    new ResizeObserver(() => this.size()).observe(canvas); this.size();
    const tick = t => { if (this.visible && this.c.offsetParent) this.draw(t / 1000); requestAnimationFrame(tick); }; requestAnimationFrame(tick);
  }
  size() { const d = Math.min(devicePixelRatio || 1, 2); this.w = this.c.clientWidth; this.h = this.c.clientHeight; this.c.width = this.w * d; this.c.height = this.h * d; this.d = d; this.at = null; }
  static load(src) { const m = AvatarScene.cache ||= {}; return m[src] ||= new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; }).catch(e => { delete m[src]; throw e; }); }
  // resolves once the pose is ready; a pose that fails to load leaves the current one standing
  async show(name) {
    if (this.want == name) return; this.want = name;
    try {
      const n = ['', '-face'].concat(AvatarExpressions[name].hand ? ['-hand'] : []), im = await Promise.all(n.map(s => AvatarScene.load(`av-${name}${s}.webp`)));
      this.imgs[name] = im; if (this.want != name || this.pose == name) return;
      this.prev = this.pose; this.pose = name; this.fade = this.prev && !this.calm ? 0 : 1; if (name == 'wave') this.wave();
    } catch (e) { if (this.want == name) this.want = this.pose; }
  }
  wave() { this.waveT = performance.now() / 1000; }
  walkIn() { // resolves when she has arrived
    if (this.calm) return Promise.resolve();
    return Promise.race([AvatarScene.load('av-walk.webp'), new Promise((_, no) => setTimeout(no, 4000))]).then(i => new Promise(ok => { this.sheet = i; this.walkT = performance.now() / 1000; this.push = null; this.arrived = ok; })).catch(() => {});
  }
  hurry() { if (this.walkT != null && !this.push) this.rush = true; } // skip the rest of the walk, not the transition
  draw(t) {
    const { x, w, h, d } = this, dt = Math.min(.05, t - (this.last || t)); this.last = t;
    x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, w, h); if (!w) return;
    const T = { floor: h + 2, soft: 0, ...this.place(w, h, this.pose) }; if (!this.at) this.at = { ...T }; const k = this.calm ? 1 : 1 - Math.exp(-dt * 7); for (const q in T) this.at[q] += (T[q] - this.at[q]) * k;
    const v = this.voice && this.voice(); this.talk += ((v ? 1 : 0) - this.talk) * Math.min(1, dt * 16); this.mouth = v || this.mouth;
    if (this.walkT != null) { this.stride(t, T); return; }
    if (!this.pose) return;
    this.fade = Math.min(1, this.fade + dt / .24); if (this.fade == 1) this.prev = null;
    if (!this.calm) { if (t > this.nextBlink) { this.blinkT = t; this.nextBlink = t + (Math.random() < .15 ? .32 : 2.4 + Math.random() * 3.8); } const b = t - (this.blinkT ?? -9); this.lid = b < .07 ? b / .07 : b < .12 ? 1 : b < .26 ? 1 - (b - .12) / .14 : 0; }
    const e = 1 - Math.pow(1 - this.fade, 3), pop = Math.sin(Math.min(1, this.fade) * Math.PI) * .012;
    if (this.prev) this.figure(this.prev, t, this.fade < .55 ? 1 : 1 - (this.fade - .55) / .45, 0, 0);
    this.figure(this.pose, t, this.prev ? Math.min(1, this.fade / .55) : 1, (1 - e) * 16, pop);
    this.trim(this.at.floor, this.at.soft);
  }
  // fade her out above the floor line, so nothing below it is ever covered
  trim(floor, soft) { const { x, w, h } = this; if (floor > h) return; x.globalCompositeOperation = 'destination-out'; const g = x.createLinearGradient(0, floor - Math.max(1, soft), 0, floor); g.addColorStop(0, '#0000'); g.addColorStop(1, '#000'); x.fillStyle = g; x.fillRect(0, floor - soft, w, h); x.globalCompositeOperation = 'source-over'; }
  figure(name, t, alpha, dy, pop, at = this.at, hand = 1) {
    const { x } = this, free = at != this.at, p = AvatarExpressions[name], im = this.imgs[name], s = at.g / p.g * (1 + pop), fx = (p.eyes[0][0] + p.eyes[1][0]) / 2, fy = (p.eyes[0][1] + p.eyes[1][1]) / 2;
    const live = this.calm ? 0 : 1, nod = this.talk * live * Math.sin(t * 5.2) * .35, y = free ? at.y : Math.max(at.y, Math.min(at.floor, this.h) - (p.h - fy) * s + 1); // never let the cut edge of the drawing show
    x.save(); x.globalAlpha = Math.max(0, alpha); x.translate(at.x + this.look.x * 16 * live, y + dy + this.look.y * 6 * live);
    // breathe and lean from the waist
    const base = (p.h - fy) * s; x.translate(0, base); x.rotate((Math.sin(t * .9) * .35 + this.look.x * 1.2 + nod) * live * Math.PI / 180); x.scale(1, 1 + Math.sin(t * 1.7) * .004 * live); x.translate(0, -base);
    x.scale(s, s); x.translate(-fx, -fy); x.drawImage(im[0], 0, 0);
    if (this.talk > .02 && this.mouth) { const a = x.globalAlpha; x.globalAlpha = a * this.talk; x.drawImage(im[1], p.face[0], p.face[1], p.face[2], p.face[2]); this.lips(p.mouth, this.mouth); x.globalAlpha = a; }
    if (this.lid > 0) p.eyes.forEach((e, i) => this.eyelid(e, p.lid[i]));
    if (p.hand && hand > 0) { const a = t - this.waveT, r = a < 2.6 && live ? Math.sin(a * 9.5) * 9 * Math.min(1, a * 4) * Math.min(1, (2.6 - a) * 2.5) : 0; x.save(); x.translate(p.hand.px, p.hand.py); x.translate(-60 * (1 - hand), 470 * (1 - hand)); x.rotate((r - 26 * (1 - hand)) * Math.PI / 180); x.drawImage(im[2], p.hand.x - p.hand.px, p.hand.y - p.hand.py); x.restore(); if (live && a > 9) this.waveT = t; }
    if (name == 'phone' && this.screen) this.device();
    x.restore();
  }
  eyelid([cx, cy, rx, ry, deg], skin) {
    const x = this.x, p = this.lid; x.save(); x.translate(cx, cy); x.rotate(deg * Math.PI / 180); x.beginPath(); x.ellipse(0, 0, rx * 1.1, ry * 1.13, 0, 0, 7); x.clip();
    const e = -ry * .35 + ry * .75 * p, c = -ry * 1.7 + ry * 2.9 * p; x.beginPath(); x.moveTo(-rx * 1.3, -ry * 1.5); x.lineTo(-rx * 1.12, e); x.quadraticCurveTo(0, c, rx * 1.12, e); x.lineTo(rx * 1.3, -ry * 1.5); x.closePath(); x.fillStyle = skin; x.fill();
    if (p > .85) { x.fillRect(-rx * 1.2, ry * .3, rx * 2.4, ry); x.beginPath(); x.moveTo(-rx * 1.12, e); x.quadraticCurveTo(0, c, rx * 1.12, e); }
    else { x.beginPath(); x.moveTo(-rx * 1.12, e); x.quadraticCurveTo(0, c, rx * 1.12, e); }
    x.lineWidth = rx * .13; x.strokeStyle = '#2b140f'; x.stroke(); x.restore();
  }
  lips([cx, cy, w, deg], [open, wide, teeth]) {
    const x = this.x, hw = w * .5 * (.86 + (wide > 0 ? .12 : .34) * wide), h = w * .46 * open, up = -h * .22, lo = h * .8, cr = -w * .1 * (1 + .6 * wide) + h * .1, b = w * (.036 + .03 * Math.max(0, -wide));
    x.save(); x.translate(cx, cy + w * .055); x.rotate(deg * Math.PI / 180); x.lineJoin = 'round';
    const inner = () => { x.beginPath(); x.moveTo(-hw * .95, cr); x.bezierCurveTo(-hw * .5, up + w * .012, hw * .5, up + w * .012, hw * .95, cr); x.bezierCurveTo(hw * .62, lo * 1.15 + w * .035, -hw * .62, lo * 1.15 + w * .035, -hw * .95, cr); x.closePath(); };
    // lower lip fades into the chin; upper lip is a thin bow
    const g = x.createLinearGradient(0, lo, 0, lo + b * 3 + w * .05); g.addColorStop(0, '#cf7650'); g.addColorStop(.5, '#ec9871'); g.addColorStop(1, '#ec986e00');
    x.beginPath(); x.moveTo(-hw * .92, cr + w * .01); x.bezierCurveTo(-hw * .6, lo * 1.12 + b * 3 + w * .05, hw * .6, lo * 1.12 + b * 3 + w * .05, hw * .92, cr + w * .01); x.closePath(); x.fillStyle = g; x.fill();
    x.beginPath(); x.moveTo(-hw, cr); x.bezierCurveTo(-hw * .55, up - b * .5, -hw * .22, up - b * 1.35, 0, up - b * .75); x.bezierCurveTo(hw * .22, up - b * 1.35, hw * .55, up - b * .5, hw, cr); x.bezierCurveTo(hw * .5, up + w * .03, -hw * .5, up + w * .03, -hw, cr); x.fillStyle = '#c26c45'; x.fill();
    if (h > w * .025) { x.save(); inner(); x.fillStyle = '#4b1613'; x.fill(); x.clip(); x.fillStyle = '#c4554c'; x.beginPath(); x.ellipse(0, lo * 1.05, hw * .55, h * .42, 0, 0, 7); x.fill(); if (teeth > .1) { x.fillStyle = '#fbf6f0'; const q = Math.min(h * .42, w * .1) * Math.min(1, teeth * 1.2); x.beginPath(); x.moveTo(-hw * .86, cr - 2); x.bezierCurveTo(-hw * .5, up + q * 1.3 + w * .01, hw * .5, up + q * 1.3 + w * .01, hw * .86, cr - 2); x.lineTo(hw, up - w * .3); x.lineTo(-hw, up - w * .3); x.closePath(); x.fill(); } x.restore(); }
    else { x.beginPath(); x.moveTo(-hw * .97, cr); x.bezierCurveTo(-hw * .5, w * .03, hw * .5, w * .03, hw * .97, cr); x.lineWidth = w * .02; x.strokeStyle = '#6d2c1c'; x.lineCap = 'round'; x.stroke(); }
    x.restore();
  }
  device() { // the screen she holds
    const x = this.x; x.save(); x.translate(852, 450); x.rotate(-6.5 * Math.PI / 180); x.fillStyle = '#050506'; x.fillRect(-205, -125, 410, 250); x.fillStyle = '#f0eeea'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '400 50px "Geist Mono",monospace'; this.screen.forEach((l, i) => x.fillText(l, 0, (i - (this.screen.length - 1) / 2) * 68)); x.restore();
  }
  // One continuous move: she walks up, comes to rest, then the view closes in on her face.
  // Both drawings are pinned to the same eyes and glasses all the way, so the change between them does not show.
  stride(t, T) {
    const S = WalkSheet, C = WalkTiming, L = this.lane(this.w, this.h), size = (L.foot - L.top) / (S.foot - S.top), a = t - this.walkT;
    // steady speed, easing to a stop over the last quarter; size follows from distance, as it would for a camera
    const u = Math.min(1, a / C.walk), b = .74, v = 2 / (1 + b), p = u < b ? v * u : 1 - v * (1 - u) ** 2 / (2 * (1 - b)), s = size / (1 / C.from - (1 / C.from - 1) * p);
    const f = ((p - 1) * C.strides * S.n + 10 + S.n * 9) % S.n, level = L.foot - (S.foot - S.top) * size * .62, foot = level + (L.foot - level) * s / size;
    const sway = S.sway[Math.floor(f)], next = S.sway[Math.ceil(f) % S.n], m = f % 1, ox = sway[0] + (next[0] - sway[0]) * m, oy = sway[1] + (next[1] - sway[1]) * m;
    const rest = Math.max(0, a - C.walk), calmDown = Math.sin(Math.min(1, rest / .5) * Math.PI) * 2.2 * size; // a small give as she stops
    let F = { x: L.x + ox * s, y: foot - (S.foot - S.eye[1] - oy) * s + calmDown, g: S.g * s };
    if (!this.push && this.pose && (rest > C.settle || this.rush)) { this.push = { t, F, f, foot }; this.rush = false; this.nextBlink = t + C.close + C.hand + .5; }
    if (!this.push) { this.walker(F, f, Math.min(1, a * 3.2), foot, 1); return; }
    const P = this.push, q = Math.min(1, (t - P.t) / C.close), e = q * q * q * (q * (q * 6 - 15) + 10), p0 = AvatarExpressions[this.pose], over = z => { z = Math.min(1, Math.max(0, z)); return z * z * (3 - 2 * z); };
    const end = Math.max(T.y, Math.min(T.floor, this.h) - (p0.h - (p0.eyes[0][1] + p0.eyes[1][1]) / 2) * T.g / p0.g + 1);
    F = { g: P.F.g * (T.g / P.F.g) ** e, floor: T.floor }; const w = (F.g - P.F.g) / (T.g - P.F.g || 1); F.x = P.F.x + (T.x - P.F.x) * w; F.y = P.F.y + (end - P.F.y) * w;
    const hand = over((t - P.t - C.close * .72) / C.hand), cut = (p0.h - (p0.eyes[0][1] + p0.eyes[1][1]) / 2) / p0.g * F.g / (T.floor - F.y); // above 1 once the lower edge of the close-up has passed the floor line
    const body = 1 - over((cut - 1.1) / .13), full = over((cut - 1) / .1);
    if (body > 0) this.walker(F, P.f, body, P.foot, 1 - over(q * 4));
    if (full < 1) this.bust(F, over((q - .16) / .3)); if (full > 0) this.figure(this.pose, t, full, 0, 0, F, 1 - (1 - hand) ** 2);
    this.trim(T.floor, T.soft * over(q * 1.6));
    if (hand > .35 && this.arrived) { this.arrived(); this.arrived = null; }
    if (q == 1 && hand == 1) { this.walkT = this.push = null; this.at = { ...T }; this.fade = 1; this.prev = null; this.last = t; }
  }
  // head and collar of the close-up, melting into the shirt she walked in with
  bust(F, alpha) {
    const p = AvatarExpressions[this.pose], s = F.g / p.g, fx = (p.eyes[0][0] + p.eyes[1][0]) / 2, fy = (p.eyes[0][1] + p.eyes[1][1]) / 2;
    if (!this.soft) { const c = this.soft = document.createElement('canvas'), y = c.getContext('2d'); c.width = p.w; c.height = p.h; y.drawImage(this.imgs[this.pose][0], 0, 0); y.globalCompositeOperation = 'destination-out'; const cutAway = (x0, y0, x1, y1) => { const g = y.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, '#0000'); g.addColorStop(1, '#000'); y.fillStyle = g; y.fillRect(0, 700, p.w, p.h); }; cutAway(0, 735, 0, 815); cutAway(660, 735, 735, 770); cutAway(300, 730, 232, 760); }
    this.x.globalAlpha = alpha; this.x.drawImage(this.soft, F.x - fx * s, F.y - fy * s, p.w * s, p.h * s); this.x.globalAlpha = 1;
  }
  walker(F, f, alpha, foot, shadow) {
    const { x } = this, S = WalkSheet, s = F.g / S.g, i = Math.floor(f), m = f - i, sw = S.sway[i], nx = S.sway[(i + 1) % S.n], ox = sw[0] + (nx[0] - sw[0]) * m, oy = sw[1] + (nx[1] - sw[1]) * m, X = F.x - (S.eye[0] + ox) * s, Y = F.y - (S.eye[1] + oy) * s;
    const cell = n => x.drawImage(this.sheet, n % 6 * S.w, Math.floor(n / 6) * S.h, S.w, S.h, X, Y, S.w * s, S.h * s);
    if (shadow > 0) { x.globalAlpha = alpha * shadow * .5; x.fillStyle = '#000'; x.beginPath(); x.ellipse(X + 144 * s, foot - 5 * s, 78 * s, 9 * s, 0, 0, 7); x.fill(); }
    x.globalAlpha = alpha; cell(i); if (m > .02) { x.globalAlpha = alpha * m; cell((i + 1) % S.n); } x.globalAlpha = 1;
  }
}

/** AvatarController: the state machine. One state at a time; a later request always wins.
 *  hidden -> walking -> greeting -> idle <-> presenting / looking / speaking */
class AvatarController {
  constructor(scene) { this.scene = scene; this.state = 'hidden'; this.home = 'wave'; this.token = 0; }
  set(s) { this.state = s; this.scene.c.dataset.state = s; }
  async enter(pose) { const k = ++this.token; this.home = pose; this.set('walking'); const w = this.scene.walkIn(); this.scene.show(pose); await w; if (k == this.token) { this.set('greeting'); this.scene.wave(); this.settle(2600, k); } }
  settle(ms, k) { setTimeout(() => k == this.token && this.state != 'speaking' && this.set('idle'), ms); }
  present(pose) { this.home = pose; if (this.state == 'looking') return; const k = ++this.token; this.scene.walkT = null; this.set('presenting'); this.scene.show(pose); this.settle(1200, k); }
  turn(dir) { const k = ++this.token; this.scene.walkT = null; this.set('looking'); this.scene.show(dir > 0 ? 'right' : 'left'); setTimeout(() => { if (k != this.token) return; this.set('idle'); this.scene.show(this.home); }, 820); }
  speak(mouth) { this.token++; this.scene.hurry(); this.scene.show(this.home); this.scene.voice = mouth; this.set('speaking'); }
  hush() { this.scene.voice = null; if (this.state == 'speaking') this.set('idle'); }
}
