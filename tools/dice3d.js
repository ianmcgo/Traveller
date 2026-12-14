const D3 = {ready: null, ctx: null, scene: null, cam: null, ren: null, el: null, dice: [], tweens: [], raf: 0, skip: false, busy: false, mats: {}, geo: {}, sim: null, pulse: null, again: null, onClose: null};
const D3PREF = JSON.parse(localStorage.getItem("trav_dice3d") || '{"on":true,"sound":true}');
function d3save() { localStorage.setItem("trav_dice3d", JSON.stringify(D3PREF)); }
const D6VALS = [1, 6, 2, 5, 3, 4];

function loadThree() {
  if (window.THREE) return Promise.resolve(window.THREE);
  if (D3.ready) return D3.ready;
  const load = (src) => new Promise((res, rej) => {
    const sc = document.createElement("script");
    sc.src = src;
    sc.onload = () => res(window.THREE);
    sc.onerror = () => rej(new Error("three"));
    document.head.appendChild(sc);
  });
  D3.ready = load("assets/js/three.min.js").catch(() => load("https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js")).catch(e => { D3.ready = null; throw e; });
  return D3.ready;
}

function sfx() {
  if (!D3PREF.sound) return null;
  try {
    if (!D3.ctx) D3.ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (D3.ctx.state === "suspended") D3.ctx.resume();
    return D3.ctx;
  } catch (e) { return null; }
}

function noiseBuf(ac, len) {
  const b = ac.createBuffer(1, Math.floor(ac.sampleRate * len), ac.sampleRate);
  const ch = b.getChannelData(0);
  for (let i = 0; i < ch.length; i++) ch[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / ch.length, 3);
  return b;
}

function playClack(vol, pitch) {
  const ac = sfx();
  if (!ac) return;
  const t = ac.currentTime, src = ac.createBufferSource();
  src.buffer = noiseBuf(ac, 0.06);
  const bp = ac.createBiquadFilter();
  bp.type = "bandpass"; bp.frequency.value = 1500 + pitch * 2400; bp.Q.value = 2.6;
  const g = ac.createGain();
  g.gain.setValueAtTime(Math.min(1, vol) * 0.85, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + 0.07);
  src.connect(bp); bp.connect(g); g.connect(ac.destination);
  src.start(t);
  const o = ac.createOscillator(), og = ac.createGain();
  o.type = "triangle"; o.frequency.value = 900 + pitch * 1100;
  og.gain.setValueAtTime(Math.min(1, vol) * 0.1, t);
  og.gain.exponentialRampToValueAtTime(0.001, t + 0.05);
  o.connect(og); og.connect(ac.destination); o.start(t); o.stop(t + 0.06);
}

function playShake() {
  if (!sfx()) return;
  for (let i = 0; i < 8; i++) setTimeout(() => playClack(0.22 + Math.random() * 0.2, Math.random()), i * 34 + Math.random() * 20);
}

function playTick(i) {
  const ac = sfx();
  if (!ac) return;
  const t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain();
  o.type = "square"; o.frequency.value = 660 + i * 55;
  g.gain.setValueAtTime(0.035, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.08);
  o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + 0.09);
}

function playChime(good) {
  const ac = sfx();
  if (!ac) return;
  const notes = good ? [587.33, 880, 1174.66, 1760] : [440, 329.63, 246.94];
  notes.forEach((f, i) => {
    const t = ac.currentTime + i * 0.08, o = ac.createOscillator(), g = ac.createGain();
    o.type = good ? "sine" : "sawtooth"; o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(good ? 0.12 : 0.05, t + 0.02); g.gain.exponentialRampToValueAtTime(0.001, t + 0.45);
    o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + 0.5);
  });
}

function pipCanvas(v, body, ink, glow) {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const x = c.getContext("2d");
  const gr = x.createLinearGradient(0, 0, 256, 256);
  gr.addColorStop(0, body[0]); gr.addColorStop(1, body[1]);
  x.fillStyle = gr; x.fillRect(0, 0, 256, 256);
  x.strokeStyle = glow; x.globalAlpha = 0.55; x.lineWidth = 6;
  x.strokeRect(14, 14, 228, 228);
  x.globalAlpha = 0.25; x.lineWidth = 2;
  x.beginPath(); x.moveTo(14, 40); x.lineTo(40, 14); x.moveTo(216, 242); x.lineTo(242, 216); x.stroke();
  x.globalAlpha = 1;
  const P = {1: [[128, 128]], 2: [[70, 70], [186, 186]], 3: [[66, 66], [128, 128], [190, 190]], 4: [[70, 70], [186, 70], [70, 186], [186, 186]], 5: [[66, 66], [190, 66], [128, 128], [66, 190], [190, 190]], 6: [[70, 62], [186, 62], [70, 128], [186, 128], [70, 194], [186, 194]]}[v];
  P.forEach(([px, py]) => {
    x.shadowColor = glow; x.shadowBlur = 18;
    x.fillStyle = v === 1 ? "#ff6a1a" : ink;
    x.beginPath(); x.arc(px, py, v === 1 ? 30 : 22, 0, Math.PI * 2); x.fill();
  });
  x.shadowBlur = 0;
  const tx = new THREE.CanvasTexture(c);
  tx.anisotropy = 4;
  tx.encoding = THREE.sRGBEncoding;
  return tx;
}

function faceFrames(g) {
  const pos = g.attributes.position, uv = g.attributes.uv, out = [];
  const idx = g.index ? g.index.array : null;
  g.groups.forEach(gr => {
    const ids = [];
    for (let k = gr.start; k < gr.start + gr.count; k++) ids.push(idx ? idx[k] : k);
    const uniq = [...new Set(ids)];
    const P = uniq.map(i => new THREE.Vector3().fromBufferAttribute(pos, i));
    const V = uniq.map(i => uv.getY(i));
    const c = P.reduce((a, p) => a.add(p), new THREE.Vector3()).multiplyScalar(1 / P.length);
    const mv = V.reduce((a, b) => a + b, 0) / V.length;
    const up = new THREE.Vector3();
    P.forEach((p, k) => up.addScaledVector(p.clone().sub(c), V[k] - mv));
    const a = new THREE.Vector3().fromBufferAttribute(pos, ids[0]), b = new THREE.Vector3().fromBufferAttribute(pos, ids[1]), cc = new THREE.Vector3().fromBufferAttribute(pos, ids[2]);
    const n = b.clone().sub(a).cross(cc.clone().sub(a)).normalize();
    up.addScaledVector(n, -up.dot(n)).normalize();
    out[gr.materialIndex] = {n, up};
  });
  return out;
}

function buildAssets() {
  if (D3.geo.box) return;
  D3.geo.box = new THREE.BoxGeometry(1.45, 1.45, 1.45);
  D3.geo.boxF = faceFrames(D3.geo.box);
  const mk = (body, ink, glow, metal) => D6VALS.map(v => new THREE.MeshStandardMaterial({map: pipCanvas(v, body, ink, glow), roughness: 0.32, metalness: metal}));
  D3.mats.std = mk(["#e9eef5", "#b9c4d2"], "#0c1420", "#2fd0ff", 0.25);
  D3.mats.alt = mk(["#1b2636", "#0b111b"], "#7fe3ff", "#2fd0ff", 0.5);
  D3.mats.edge = new THREE.LineBasicMaterial({color: 0x2fd0ff, transparent: true, opacity: 0.55});
  D3.mats.ring = new THREE.MeshBasicMaterial({color: 0x2fd0ff, transparent: true, opacity: 0, side: THREE.DoubleSide, blending: THREE.AdditiveBlending});
}

function deckCanvas() {
  const N = 1024, c = document.createElement("canvas");
  c.width = c.height = N;
  const x = c.getContext("2d"), R = Math.random;
  const bg = x.createLinearGradient(0, 0, N, N);
  bg.addColorStop(0, "#0d1522"); bg.addColorStop(0.5, "#111b2b"); bg.addColorStop(1, "#0a111c");
  x.fillStyle = bg; x.fillRect(0, 0, N, N);
  for (let i = 0; i < 9000; i++) { x.fillStyle = `rgba(${150 + R() * 60},${170 + R() * 60},${200 + R() * 55},${R() * 0.05})`; x.fillRect(R() * N, R() * N, 1 + R() * 2, 1 + R() * 2); }
  const P = 256;
  for (let gx = 0; gx < N; gx += P) for (let gy = 0; gy < N; gy += P) {
    x.fillStyle = `rgba(255,255,255,${0.01 + R() * 0.025})`;
    x.fillRect(gx + 4, gy + 4, P - 8, P - 8);
    x.strokeStyle = "rgba(0,0,0,.65)"; x.lineWidth = 6; x.strokeRect(gx + 3, gy + 3, P - 6, P - 6);
    x.strokeStyle = "rgba(120,150,190,.18)"; x.lineWidth = 1.5; x.strokeRect(gx + 7, gy + 7, P - 14, P - 14);
    [[14, 14], [P - 14, 14], [14, P - 14], [P - 14, P - 14]].forEach(([bx, by]) => {
      x.fillStyle = "#05080d"; x.beginPath(); x.arc(gx + bx, gy + by, 5, 0, 7); x.fill();
      x.fillStyle = "rgba(160,190,220,.35)"; x.beginPath(); x.arc(gx + bx - 1, gy + by - 1, 2, 0, 7); x.fill();
    });
  }
  const hr = 40, hw = Math.sqrt(3) * hr;
  x.lineWidth = 1.4;
  for (let row = -1; row < N / (hr * 1.5) + 1; row++) for (let col = -1; col < N / hw + 1; col++) {
    const cx = col * hw + (row % 2 ? hw / 2 : 0), cy = row * hr * 1.5;
    x.beginPath();
    for (let k = 0; k < 6; k++) { const a = Math.PI / 6 + k * Math.PI / 3; x.lineTo(cx + Math.cos(a) * hr, cy + Math.sin(a) * hr); }
    x.closePath();
    x.strokeStyle = "rgba(47,208,255,.13)"; x.stroke();
    if (R() < 0.035) { x.fillStyle = "rgba(47,208,255,.07)"; x.fill(); }
  }
  x.shadowColor = "#2fd0ff"; x.shadowBlur = 14;
  for (let i = 0; i < 4; i++) {
    const y = (i + 0.5) * P;
    x.strokeStyle = "rgba(47,208,255,.45)"; x.lineWidth = 2;
    x.beginPath(); x.moveTo(0, y); x.lineTo(N, y); x.stroke();
  }
  x.shadowColor = "#ff7a2a";
  for (let i = 0; i < 26; i++) { x.fillStyle = R() < 0.7 ? "rgba(255,122,42,.9)" : "rgba(80,255,160,.85)"; x.fillRect(R() * N, Math.floor(R() * 4) * P + P / 2 - 2 + (R() < 0.5 ? -9 : 7), 6, 3); }
  x.shadowBlur = 0;
  x.font = "bold 18px monospace"; x.fillStyle = "rgba(140,170,210,.28)";
  ["DECK 07", "BAY 3", "JUMP-2", "CARGO", "TL-12", "AUX"].forEach((t, i) => x.fillText(t, (i % 4) * P + 22, Math.floor(i / 2) * P * 1.5 + 40));
  for (let i = 0; i < 3; i++) {
    const sx = Math.floor(R() * 4) * P + 30, sy = Math.floor(R() * 4) * P + P - 36;
    for (let k = 0; k < 8; k++) { x.fillStyle = k % 2 ? "rgba(20,20,20,.6)" : "rgba(242,180,30,.35)"; x.beginPath(); x.moveTo(sx + k * 22, sy); x.lineTo(sx + k * 22 + 22, sy); x.lineTo(sx + k * 22 + 10, sy + 18); x.lineTo(sx + k * 22 - 12, sy + 18); x.fill(); }
  }
  return c;
}

function spaceCanvas() {
  const W = 2048, H = 1024, c = document.createElement("canvas");
  c.width = W; c.height = H;
  const x = c.getContext("2d"), R = Math.random;
  x.fillStyle = "#03050b"; x.fillRect(0, 0, W, H);
  [["rgba(90,40,160,.35)", 0.25, 0.3, 520], ["rgba(20,120,200,.28)", 0.7, 0.55, 600], ["rgba(242,106,33,.16)", 0.5, 0.15, 380]].forEach(([col, px, py, r]) => {
    const g = x.createRadialGradient(px * W, py * H, 0, px * W, py * H, r);
    g.addColorStop(0, col); g.addColorStop(1, "rgba(0,0,0,0)");
    x.fillStyle = g; x.fillRect(0, 0, W, H);
  });
  for (let i = 0; i < 2400; i++) { const s = R() < 0.97 ? R() * 1.4 : 1.5 + R() * 1.8; x.fillStyle = `rgba(${200 + R() * 55},${210 + R() * 45},255,${0.3 + R() * 0.7})`; x.beginPath(); x.arc(R() * W, R() * H, s, 0, 7); x.fill(); }
  const t = new THREE.CanvasTexture(c);
  t.encoding = THREE.sRGBEncoding;
  return t;
}

function setupScene() {
  if (D3.el) return;
  const el = document.createElement("div");
  el.className = "roll3d";
  el.innerHTML = `<canvas></canvas><div class="r3-hud"></div><div class="r3-banner"></div><div class="r3-hint">Tap to skip</div><div class="r3-bar"><div class="r3-sum"></div><button class="btn gh r3-again">Roll Again</button><button class="btn r3-ok">Confirm</button></div>`;
  document.body.appendChild(el);
  D3.el = el;
  D3.ren = new THREE.WebGLRenderer({canvas: el.querySelector("canvas"), antialias: true});
  D3.ren.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  D3.ren.shadowMap.enabled = true;
  D3.ren.shadowMap.type = THREE.PCFSoftShadowMap;
  D3.ren.outputEncoding = THREE.sRGBEncoding;
  D3.scene = new THREE.Scene();
  D3.scene.background = spaceCanvas();
  D3.scene.fog = new THREE.Fog(0x050a14, 30, 66);
  D3.cam = new THREE.PerspectiveCamera(40, 1, 0.1, 200);
  D3.scene.add(new THREE.HemisphereLight(0xbfe6ff, 0x0a0f18, 0.7));
  const sun = new THREE.DirectionalLight(0xffffff, 0.9);
  sun.position.set(-6, 16, 8);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, {left: -18, right: 18, top: 18, bottom: -18, near: 1, far: 50});
  D3.scene.add(sun);
  D3.lc = new THREE.PointLight(0x2fd0ff, 1.1, 40); D3.lc.position.set(8, 6, 4); D3.scene.add(D3.lc);
  D3.lo = new THREE.PointLight(0xff7a2a, 0.8, 40); D3.lo.position.set(-8, 5, -6); D3.scene.add(D3.lo);
  const cv = deckCanvas();
  const ftx = new THREE.CanvasTexture(cv);
  ftx.encoding = THREE.sRGBEncoding;
  ftx.wrapS = ftx.wrapT = THREE.RepeatWrapping;
  ftx.repeat.set(4, 4);
  ftx.anisotropy = 8;
  const etx = new THREE.CanvasTexture(cv);
  etx.wrapS = etx.wrapT = THREE.RepeatWrapping;
  etx.repeat.set(4, 4);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(90, 90), new THREE.MeshStandardMaterial({map: ftx, emissiveMap: etx, emissive: 0x3a6f8f, emissiveIntensity: 0.55, roughness: 0.5, metalness: 0.55}));
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  D3.scene.add(floor);
  const resize = () => {
    const w = window.innerWidth, h = window.innerHeight;
    D3.ren.setSize(w, h, false);
    D3.cam.aspect = w / h;
    D3.cam.updateProjectionMatrix();
  };
  window.addEventListener("resize", resize);
  D3.resize = resize;
  el.addEventListener("pointerdown", e => { if (e.target.closest(".r3-bar")) return; D3.skip = true; });
  el.querySelector(".r3-ok").onclick = closeRoll3D;
  el.querySelector(".r3-again").onclick = () => { const f = D3.again; closeRoll3D(); if (f) f(); };
  document.addEventListener("keydown", e => {
    if (!D3.el || !D3.el.classList.contains("open")) return;
    if (!D3.el.querySelector(".r3-bar.on")) { if (e.key === "Escape" || e.key === " ") D3.skip = true; return; }
    if (e.key === "Enter" || e.key === "Escape") { e.preventDefault(); closeRoll3D(); }
    else if ((e.key === "r" || e.key === "R") && D3.again) { e.preventDefault(); const f = D3.again; closeRoll3D(); f(); }
  });
}

const VIEW = () => new THREE.Vector3(0, 22, 9).normalize();

function restQuat(frame, dirWorld, upWorld) {
  const n = frame.n, u = frame.up, w = n.clone().cross(u);
  const L = new THREE.Matrix4().makeBasis(n, u, w);
  const W = new THREE.Matrix4().makeBasis(dirWorld, upWorld, dirWorld.clone().cross(upWorld));
  return new THREE.Quaternion().setFromRotationMatrix(W.multiply(L.transpose()));
}

function screenUp(dir) {
  const camUp = new THREE.Vector3(0, 1, 0);
  const s = camUp.clone().addScaledVector(dir, -camUp.dot(dir));
  if (s.lengthSq() < 1e-6) s.set(0, 0, -1);
  return s.normalize();
}

function makeDie(spec) {
  const mesh = new THREE.Mesh(D3.geo.box, spec.alt ? D3.mats.alt : D3.mats.std);
  mesh.castShadow = true;
  mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(mesh.geometry, 20), D3.mats.edge));
  const ring = new THREE.Mesh(new THREE.RingGeometry(1.08, 1.26, 6), D3.mats.ring.clone());
  ring.renderOrder = -1;
  ring.material.depthWrite = false;
  D3.scene.add(ring);
  D3.scene.add(mesh);
  return {mesh, frames: D3.geo.boxF, rest: 0.725, ring, spec};
}

function clearDice() {
  D3.dice.forEach(o => { D3.scene.remove(o.mesh); D3.scene.remove(o.ring); o.mesh.children.forEach(c => c.geometry.dispose()); o.ring.geometry.dispose(); });
  D3.dice = [];
}

function tween(dur, fn) { return new Promise(res => D3.tweens.push({t0: performance.now(), dur, fn, res})); }

function loop() {
  const now = performance.now();
  D3.tweens = D3.tweens.filter(tw => {
    const t = D3.skip ? 1 : Math.min(1, (now - tw.t0) / tw.dur);
    tw.fn(t);
    if (t >= 1) { tw.res(); return false; }
    return true;
  });
  if (D3.sim) D3.sim();
  if (D3.pulse) D3.pulse(now);
  const s = now / 1000;
  D3.lc.position.set(Math.cos(s * 0.4) * 10, 6, Math.sin(s * 0.4) * 8);
  D3.lo.position.set(Math.cos(s * 0.3 + 3) * 10, 5, Math.sin(s * 0.3 + 3) * 8);
  D3.ren.render(D3.scene, D3.cam);
  D3.raf = requestAnimationFrame(loop);
}

const easeO = t => 1 - Math.pow(1 - t, 3);
const easeIO = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

function camTo(dist, dur) {
  const from = D3.cam.position.clone(), to = VIEW().multiplyScalar(dist);
  return tween(dur, t => { D3.cam.position.lerpVectors(from, to, easeIO(t)); D3.cam.lookAt(0, 0, 0); });
}

function floorBox(dist) {
  const cam = D3.cam.clone();
  cam.position.copy(VIEW().multiplyScalar(dist));
  cam.lookAt(0, 0, 0);
  cam.updateMatrixWorld(true);
  cam.updateProjectionMatrix();
  const hit = (x, y) => {
    const r = new THREE.Raycaster();
    r.setFromCamera(new THREE.Vector2(x, y), cam);
    const t = -r.ray.origin.y / r.ray.direction.y;
    return r.ray.origin.clone().addScaledVector(r.ray.direction, t);
  };
  const top = window.innerWidth < 600 ? 0.8 : 0.84, bot = window.innerWidth < 600 ? -0.78 : -0.8;
  const tl = hit(-0.94, top), tr = hit(0.94, top), bl = hit(-0.94, bot), br = hit(0.94, bot);
  return {minX: Math.max(tl.x, bl.x), maxX: Math.min(tr.x, br.x), minZ: Math.max(tl.z, tr.z), maxZ: Math.min(bl.z, br.z)};
}

function throwDist(n, s) {
  const need = n * Math.pow(2.5 * s, 2) * 2.2;
  let dist = 21;
  for (let k = 0; k < 40; k++) {
    const b = floorBox(dist);
    if ((b.maxX - b.minX) * (b.maxZ - b.minZ) >= need && (b.maxX - b.minX) > 5 * s) return {dist, box: b};
    dist *= 1.07;
  }
  return {dist, box: floorBox(dist)};
}

function stepSim(sim, dt) {
  const G = 34, B = sim.box, list = sim.list;
  list.forEach(o => {
    const P = o.p, V = o.v;
    V.y -= G * dt;
    P.addScaledVector(V, dt);
    const fh = o.fh;
    if (P.y > sim.ceil) { P.y = sim.ceil; if (V.y > 0) V.y = -V.y * 0.3; }
    if (P.y < fh) {
      P.y = fh;
      if (V.y < -1.6) { if (!sim.silent) playClack(Math.min(1, -V.y / 14), Math.random()); o.w.multiplyScalar(0.8).add(new THREE.Vector3(V.z, 0, -V.x).multiplyScalar(0.35 / o.r)); }
      V.y = V.y < -1.6 ? -V.y * 0.42 : 0;
      V.x *= 0.86; V.z *= 0.86;
    }
    if (P.y <= fh + 0.02) {
      const f = Math.max(0, 1 - 2.6 * dt);
      V.x *= f; V.z *= f;
      o.w.multiplyScalar(Math.max(0, 1 - 3.2 * dt));
      o.w.lerp(new THREE.Vector3(V.z, 0, -V.x).multiplyScalar(1 / o.r), 0.08);
    } else o.w.multiplyScalar(Math.max(0, 1 - 0.3 * dt));
    const wall = (val, lo, hi, axis) => {
      if (val < lo) { P[axis] = lo; if (V[axis] < 0) { if (!sim.silent && V[axis] < -3) playClack(Math.min(0.6, -V[axis] / 20), 0.3); V[axis] = -V[axis] * 0.62; o.w.multiplyScalar(0.9); } }
      else if (val > hi) { P[axis] = hi; if (V[axis] > 0) { if (!sim.silent && V[axis] > 3) playClack(Math.min(0.6, V[axis] / 20), 0.3); V[axis] = -V[axis] * 0.62; o.w.multiplyScalar(0.9); } }
    };
    wall(P.x, B.minX + o.r, B.maxX - o.r, "x");
    wall(P.z, B.minZ + o.r, B.maxZ - o.r, "z");
    const wl = o.w.length();
    if (wl > 1e-4) o.q.premultiply(new THREE.Quaternion().setFromAxisAngle(o.w.clone().multiplyScalar(1 / wl), wl * dt));
  });
  const all = list.concat(sim.statics);
  for (let it = 0; it < 3; it++)
  for (let i = 0; i < list.length; i++) {
    const a = list[i];
    for (let j = i + 1; j < all.length; j++) {
      const b = all[j];
      const d = b.p.clone().sub(a.p), dist = d.length(), min = a.r + b.r;
      if (dist >= min || dist < 1e-6) continue;
      const n = d.multiplyScalar(1 / dist), over = min - dist;
      if (b.stat) a.p.addScaledVector(n, -over);
      else { a.p.addScaledVector(n, -over / 2); b.p.addScaledVector(n, over / 2); }
      const bv = b.stat ? new THREE.Vector3() : b.v;
      const vn = bv.clone().sub(a.v).dot(n);
      if (vn < 0 && it === 0) {
        const jimp = -(1.5) * vn / (b.stat ? 1 : 2);
        a.v.addScaledVector(n, -jimp);
        if (!b.stat) b.v.addScaledVector(n, jimp);
        const kick = new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).multiplyScalar(Math.min(12, -vn * 2));
        a.w.add(kick); if (!b.stat) b.w.sub(kick);
        if (!sim.silent && vn < -2.5) playClack(Math.min(0.8, -vn / 12), 0.6 + Math.random() * 0.4);
      }
    }
  }
  sim.t += dt;
  const moving = list.some(o => o.v.lengthSq() > 0.25 || o.p.y > o.fh + 0.05 || o.w.lengthSq() > 4);
  sim.still = moving ? 0 : sim.still + dt;
  if (sim.still > 0.15 || sim.t > 3.6) sim.done = true;
}

async function throwWave(specs, label, s) {
  if (label) showBanner(label);
  const statics = D3.dice.map(o => ({p: o.mesh.position.clone(), r: o.r, stat: 1}));
  const {dist, box} = throwDist(specs.length + statics.length * 0.6, s);
  await camTo(dist, statics.length ? 450 : 1);
  const W = box.maxX - box.minX;
  const list = specs.map((sp, i) => {
    const o = makeDie(sp);
    o.mesh.scale.setScalar(s);
    o.s = s; o.r = 1.0 * s; o.fh = 0.86 * s;
    const perRow = Math.max(1, Math.floor((W - 2 * o.r) / (2.3 * o.r))), row = Math.floor(i / perRow), col = i % perRow, inRow = Math.min(perRow, specs.length - row * perRow);
    const x = box.minX + o.r + (W - 2 * o.r) * ((col + 0.5) / inRow);
    o.p = new THREE.Vector3(x, 1.4 * s + (row % 3) * 2.3 * s, Math.min(box.maxZ - o.r, box.maxZ - o.r - (row >= 3 ? (row - 2) * 2.3 * s : 0)));
    o.v = new THREE.Vector3((Math.random() - 0.5) * 10, 2 + Math.random() * 4, -(11 + Math.random() * 9));
    o.w = new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).normalize().multiplyScalar(10 + Math.random() * 14);
    o.q = new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.random() * 6.3, Math.random() * 6.3, Math.random() * 6.3));
    o.mesh.position.copy(o.p);
    o.mesh.quaternion.copy(o.q);
    D3.dice.push(o);
    return o;
  });
  playShake();
  const sim = {list, statics, box, t: 0, still: 0, done: false, silent: false, ceil: 4.2 + 2 * s};
  await new Promise(res => {
    let last = performance.now(), acc = 0;
    D3.sim = () => {
      if (D3.skip) {
        sim.silent = true;
        let g = 0;
        while (!sim.done && g++ < 1200) stepSim(sim, 1 / 120);
        sim.done = true;
      } else {
        const now = performance.now();
        acc += Math.min(0.05, (now - last) / 1000);
        last = now;
        while (acc >= 1 / 120 && !sim.done) { stepSim(sim, 1 / 120); acc -= 1 / 120; }
      }
      list.forEach(o => { o.mesh.position.copy(o.p); o.mesh.quaternion.copy(o.q); });
      if (sim.done) { D3.sim = null; res(); }
    };
  });
  await Promise.all(list.map(o => {
    const restAng = Math.random() * 40 - 20;
    const floorUp = new THREE.Vector3(0, 0, -1).applyAxisAngle(new THREE.Vector3(0, 1, 0), -restAng * Math.PI / 180);
    const qT = restQuat(o.frames[D6VALS.indexOf(o.spec.v)], new THREE.Vector3(0, 1, 0), floorUp);
    const qF = o.mesh.quaternion.clone(), y0 = o.mesh.position.y, yR = o.rest * s;
    if (!D3.skip) setTimeout(() => playClack(0.35, Math.random()), 200 + Math.random() * 120);
    return tween(380, t => {
      const e = easeIO(t);
      o.mesh.quaternion.copy(qF).slerp(qT, e);
      o.mesh.position.y = y0 + (yR - y0) * e + Math.sin(Math.PI * e) * 0.45 * s;
    });
  }));
}

async function lineUp(s, rows0) {
  const dir = VIEW(), aspect = D3.cam.aspect, maxCols = aspect >= 1 ? 10 : 5;
  const sp = 2.35 * s, spY = sp * 1.32;
  const rows = [];
  rows0.forEach(g => { for (let i = 0; i < g.length; i += maxCols) rows.push(g.slice(i, i + maxCols)); });
  const cols = Math.max(...rows.map(r => r.length));
  const Wd = cols * sp + 1.2, Hd = rows.length * spY + 1.6;
  const vf = D3.cam.fov * Math.PI / 180, hf = 2 * Math.atan(Math.tan(vf / 2) * aspect);
  const dist = Math.max(21.4, (Wd / 2) / Math.tan(hf / 2) + 2, (Hd / 2) / Math.tan(vf / 2) * 1.1 + 4);
  const camP = camTo(dist, 700);
  const right = new THREE.Vector3(1, 0, 0), down = new THREE.Vector3().crossVectors(dir, right).normalize().negate();
  const moves = [];
  let k = 0;
  rows.forEach((row, ri) => row.forEach((o, ci) => {
    const target = new THREE.Vector3().addScaledVector(right, (ci - (row.length - 1) / 2) * sp).addScaledVector(down, (ri - (rows.length - 1) / 2) * spY).add(new THREE.Vector3(0, 1.0 * s, 0));
    target.y = Math.max(target.y, 1.0 * s);
    const qT = restQuat(o.frames[D6VALS.indexOf(o.spec.v)], dir, screenUp(dir));
    const from = o.mesh.position.clone(), qF = o.mesh.quaternion.clone();
    const sight = VIEW().multiplyScalar(dist).sub(target).normalize();
    const ringT = target.clone().addScaledVector(sight, -1.0 * s);
    const ringLow = ringT.y - 1.3 * s * Math.sqrt(Math.max(0, 1 - sight.y * sight.y));
    if (ringLow < 0.05) { const lift = 0.05 - ringLow; target.y += lift; ringT.y += lift; }
    const ringQ = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), sight);
    const idx = k++;
    moves.push(new Promise(res => setTimeout(res, D3.skip ? 0 : idx * 45)).then(() => {
      if (!D3.skip) playTick(idx % 12);
      return tween(520, t => {
        const e = easeIO(t);
        o.mesh.position.lerpVectors(from, target, e);
        o.mesh.position.y += Math.sin(Math.PI * e) * 1.2 * s;
        o.mesh.quaternion.copy(qF).slerp(qT, e);
        o.ring.position.copy(ringT);
        o.ring.quaternion.copy(ringQ);
        o.ring.scale.setScalar(s);
      });
    }));
  }));
  await Promise.all([camP, ...moves]);
}

function showBanner(txt) {
  const b = D3.el.querySelector(".r3-banner");
  b.textContent = txt;
  b.classList.remove("on"); void b.offsetWidth; b.classList.add("on");
}

function lightRings(good) {
  D3.dice.forEach(o => { if (!o.spec.dim) tween(350, t => { o.ring.material.opacity = 0.85 * t; }); else tween(350, t => { o.mesh.scale.setScalar(o.s * (1 - 0.18 * t)); }); });
  const t0 = performance.now(), base = good === false ? 0.02 : good === true ? 0.52 : 0.55;
  D3.pulse = now => {
    const t = (now - t0) / 1000;
    D3.dice.forEach((o, i) => {
      if (o.spec.dim) return;
      o.ring.material.color.setHSL((base + Math.sin(t * 0.8 + i) * 0.04 + 1) % 1, 0.95, 0.58);
      o.ring.scale.setScalar(o.s * (1 + 0.07 * Math.sin(t * 2.4 + i * 0.7)));
      o.ring.rotation.z = t * 0.6 + i;
    });
  };
}

function closeRoll3D() {
  if (!D3.el) return;
  D3.el.classList.remove("open");
  cancelAnimationFrame(D3.raf);
  D3.tweens.forEach(tw => tw.res());
  D3.tweens = [];
  D3.sim = null; D3.pulse = null;
  clearDice();
  D3.busy = false;
  if (D3.onClose) { const f = D3.onClose; D3.onClose = null; f(); }
}

async function roll3D(opt) {
  const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!D3PREF.on || reduce || D3.busy) { if (opt.onClose) opt.onClose(); return false; }
  D3.busy = true;
  sfx();
  try { await loadThree(); } catch (e) { D3.busy = false; if (opt.onClose) opt.onClose(); return false; }
  buildAssets();
  setupScene();
  D3.resize();
  const waves = opt.waves;
  const total = waves.reduce((a, w) => a + w.dice.length, 0);
  const s = total > 30 ? 0.62 : total > 16 ? 0.78 : total <= 2 ? 1.6 : total <= 4 ? 1.3 : 1;
  D3.skip = false;
  D3.pulse = null;
  clearDice();
  D3.again = opt.again || null;
  D3.onClose = opt.onClose || null;
  const bar = D3.el.querySelector(".r3-bar"), hint = D3.el.querySelector(".r3-hint");
  bar.classList.remove("on");
  hint.style.display = "";
  D3.el.querySelector(".r3-hud").innerHTML = opt.hud || "";
  D3.el.querySelector(".r3-again").style.display = D3.again ? "" : "none";
  D3.el.classList.add("open");
  D3.cam.position.copy(VIEW().multiplyScalar(throwDist(total, s).dist));
  D3.cam.lookAt(0, 0, 0);
  cancelAnimationFrame(D3.raf);
  loop();
  const rows = [];
  for (const w of waves) {
    if (rows.length) { D3.skip = false; await new Promise(r => setTimeout(r, 300)); }
    const before = D3.dice.length;
    await throwWave(w.dice, w.label, s);
    if (!D3.skip) await new Promise(r => setTimeout(r, 260));
    rows.push(D3.dice.slice(before));
    await lineUp(s, rows);
  }
  lightRings(opt.good);
  playChime(opt.good !== false);
  hint.style.display = "none";
  D3.el.querySelector(".r3-sum").innerHTML = opt.sum || "";
  bar.classList.add("on");
  bar.querySelector(".r3-ok").focus();
  return true;
}
