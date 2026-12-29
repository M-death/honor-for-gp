/*⁠​‌​​‌​​​​‌‌​‌‌‌‌​‌‌​‌‌‌​​‌‌​‌‌‌‌​‌‌‌​​‌​​​‌​​​​​​‌‌​​‌‌​​‌‌​‌‌‌‌​‌‌‌​​‌​​​‌​​​​​​‌​​​‌‌‌​‌​‌​​​​​​‌​​​​​‌‌‌​​‌‌​‌​‌‌​​‌‌‌​‌​​​‌​‌‌‌​​​‌‌‌​​​​​​‌‌​‌​‌‌‌​‌‌‌​​‌​‌‌​​‌​​​​‌​​‌​​​‌‌‌‌​​​‌‌‌​​​​​​‌‌​​‌​​‌‌‌‌‌​​​‌‌‌​​​​​​‌‌​​​​‌‌​‌‌‌​​​‌‌‌​​​​​​‌‌​‌​‌​‌‌​​‌​​​​​​​‌​‌‌‌‌​​‌​​​​​​​‌​‌​​​​‌‌​​​‌‌​​‌​‌​​‌​​‌​​​​​​​‌‌​​‌​​​‌‌​​​​​​‌‌​​‌​​​‌‌​‌‌​​​‌​​​​​‌‌‌​​​‌‌‌​​​​​‌​‌​‌​‌​​​‌‌‌​​​‌‌‌​​​​​‌‌‌​‌​​​​​‌‌‌​​​‌‌‌​​​​​‌‌‌​​​​‌‌‌‌‌‌​​​‌‌‌​​​​​‌​‌​‌‌‌​​‌​​‌​​​​​​​‌​‌​​​​‌​​‌‌​‌​​‌​‌‌​‌​‌​​​‌​​​‌‌​​‌​‌​‌‌​​​​‌​‌‌‌​‌​​​‌‌​‌​​​​​‌​‌​​‌​​‌​​​​​​​‌​‌‌‌‌​​‌​​​​​​‌‌​‌‌‌‌​‌‌‌​​‌​​‌‌​‌​​‌​‌‌​​‌‌‌​‌‌​‌​​‌​‌‌​‌‌‌​​‌‌​​​​‌​‌‌​‌‌​​​​‌​​​​​​‌‌​​​‌‌​‌‌​‌‌‌‌​‌‌​​‌​​​‌‌​​‌​‌​​‌​‌‌​​​​‌​​​​​​‌‌​​​​‌​‌‌​‌‌​​​‌‌​‌‌​​​​‌​​​​​​‌‌‌​​‌​​‌‌​‌​​‌​‌‌​​‌‌‌​‌‌​‌​​​​‌‌‌​‌​​​‌‌‌​​‌‌​​‌​​​​​​‌‌‌​​‌​​‌‌​​‌​‌​‌‌‌​​‌‌​‌‌​​‌​‌​‌‌‌​​‌​​‌‌‌​‌‌​​‌‌​​‌​‌​‌‌​​‌​​​​‌​​​​​​​‌​‌‌‌‌​​‌​​​​​​‌​​‌​​​​‌​​​‌‌​​‌​​​‌‌‌​‌​‌​​​​​​‌​‌‌​‌​‌​‌​​‌‌​‌​​‌​​‌​‌​​​‌‌‌​​‌​‌‌​‌​​‌‌​​​‌⁠ d429 GPモード 枠番抽選の開封（まえ 2026-12-08: 選び終えたら3Dの画面に。6人並んで「開封してください」の声のあとに一斉に開封して札を掲げる）。
   setsu.js gpLot から GPDraw3D.play({ racers: [{ name, lane, height(cm), hair, me, model }], onDone }) で呼ぶ。素材は gpdraw-data.js（初回だけ読み込む）。
   モデルは骨なしの Tripo（高さ1.0、+z が正面、+x が本人の左）→ 腕だけメッシュから測った関節で簡易リグ、CPU スキニング＋2ボーンIK。
   ステージの背景は自前の HFGP 2026 紋章の市松（実物のロゴは使わない）。 */
import * as THREE from 'three';
import { GLTFLoader } from '../hfgp3d/viewer/vendor/GLTFLoader.js';

let S = null, R = null, cam = null, ov = null, racers = [], raf = 0, t0 = 0, done = null, labels = [];
const b64 = s => { const b = atob(s), a = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return a; };
function loadData() {
  if (window.GPDRAW_DATA) return Promise.resolve();
  return new Promise((res, rej) => { const sc = document.createElement('script'); sc.src = new URL('./gpdraw-data.js', import.meta.url).href; sc.onload = res; sc.onerror = rej; document.head.appendChild(sc); });
}
/* d531 モデルは人ごと: MODELS[id] があれば js/gpdraw-<id>.js（window.GPDRAW_MODELS[id] = { glb, mask? }、高さ1.0・+z が正面）、無い人・読めない時は共通の1体。
   J = 関節（肩・肘・手首・手先、+x 側）、torso = 上着の横幅の半分（脇の下）、top = 頭のてっぺんの高さ（髪のはねを除く）、fwd = 手を前へ出す量 */
const BASE_J = { S: [.112, .800, -.005], E: [.190, .690, -.008], W: [.268, .578, .010], T: [.312, .488, .025] };
const MODELS = {
  joshi: { J: { S: [.112, .785, 0], E: [.195, .672, .008], W: [.278, .558, .022], T: [.302, .487, .035] }, torso: .108 },
  umi: { J: { S: [.082, .752, -.015], E: [.138, .625, -.010], W: [.190, .497, .005], T: [.207, .415, .018] }, torso: .088, top: .974, hood: true, out: .055 },
  ueda: { J: { S: [.078, .772, 0], E: [.125, .663, 0], W: [.168, .552, .010], T: [.181, .477, .018] }, torso: .088, top: .998, hood: true, out: .05 },
  kai: { J: { S: [.080, .772, .004], E: [.127, .663, .005], W: [.170, .552, .013], T: [.184, .478, .022] }, torso: .088, top: .99, hood: true, out: .055 },
  natsu: { J: { S: [.082, .765, .005], E: [.133, .645, .008], W: [.178, .520, .022], T: [.193, .445, .032] }, torso: .088, top: .967, hood: true, out: .055 },
  mitsuki: { J: { S: [.082, .772, 0], E: [.120, .665, 0], W: [.154, .555, .006], T: [.160, .478, .012] }, torso: .088, top: .998, hood: true, out: .05, hang: .56, veil: .35, bow: .46 },   // d538 her own model (まえ: うつむいて顔を隠す); hang = the long hair behind her (down to this height) stays with the body
};
const loaded = {};
const script = url => new Promise((res, rej) => { const sc = document.createElement('script'); sc.src = new URL(url, import.meta.url).href; sc.onload = res; sc.onerror = () => rej(new Error(url)); document.head.appendChild(sc); });
async function buildModel(D, o) {
  let src = null; const gltf = await new GLTFLoader().parseAsync(b64(D.glb).buffer, './');
  gltf.scene.traverse(o => { if (o.isMesh && !src) src = o; });
  src.updateMatrixWorld(true); src.geometry.applyMatrix4(src.matrixWorld); src.position.set(0, 0, 0); src.rotation.set(0, 0, 0); src.scale.set(1, 1, 1);
  const m = { src, J: BASE_J, torso: .138, top: 1, fwd: 0, ...o }; 
  if (D.mask) { m.mask = await new THREE.TextureLoader().loadAsync('data:image/png;base64,' + D.mask); m.mask.flipY = false; m.mask.colorSpace = THREE.NoColorSpace; }
  if (D.mask && D.hair) { m.hair = D.hair; m.keep = D.keep; hairVerts(src.geometry, m.mask.image, D.keep); }
  m.W8 = buildWeights(src.geometry.attributes.position, m);
  return m;
}
const baseModel = () => loaded.base || (loaded.base = loadData().then(() => buildModel(window.GPDRAW_DATA, {})));
function modelFor(id, f) {   // f = 女子: 専用モデルがまだ無い人は共通の女子で出す
  if (f && !MODELS[id]) id = 'joshi';
  if (!id || !MODELS[id]) return baseModel();
  if (MODELS[id].of) return loaded[id] || (loaded[id] = modelFor(MODELS[id].of).then(m => m.own ? { ...m, ...MODELS[id], hair: m.hair, tint: MODELS[id].hair } : m));
  return loaded[id] || (loaded[id] = script(`./gpdraw-${id}.js`).then(() => buildModel(window.GPDRAW_MODELS[id], { ...MODELS[id], own: true })).catch(e => { console.warn('gpdraw model', id, e); return baseModel(); }));
}
function stage() {
  ov = document.createElement('div'); ov.id = 'gpDraw3d';
  ov.style.cssText = 'position:fixed;inset:0;z-index:9999;background:#111;color:#eee;font-family:inherit';
  ov.innerHTML = `<div id="gd3sub" style="position:absolute;left:0;right:0;top:9%;text-align:center;font-size:clamp(18px,3.4vw,30px);font-weight:700;text-shadow:0 2px 6px #000;opacity:0;transition:opacity .3s">それでは、開封してください</div>
    <div id="gd3res" style="position:absolute;left:0;right:0;top:7%;text-align:center;opacity:0;transition:opacity .4s"><div id="gd3txt" style="font-size:clamp(18px,3vw,26px);font-weight:700;margin-bottom:10px;text-shadow:0 2px 6px #000"></div><button class="btn" id="gd3ok" disabled>番組を見る</button></div>
    <button class="btn ghost" id="gd3skip" style="position:absolute;right:14px;top:14px">スキップ</button><div id="gd3lab"></div>`;
  document.body.appendChild(ov);
  R = new THREE.WebGLRenderer({ antialias: true }); R.setPixelRatio(Math.min(2, devicePixelRatio)); R.setSize(innerWidth, innerHeight);
  R.outputColorSpace = THREE.SRGBColorSpace; R.shadowMap.enabled = true; R.domElement.style.cssText = 'position:absolute;inset:0;width:100%;height:100%'; ov.prepend(R.domElement);
  S = new THREE.Scene(); S.background = new THREE.Color(0x1a1d24);
  cam = new THREE.PerspectiveCamera(30, innerWidth / innerHeight, .1, 60); fitCam();
  S.add(new THREE.HemisphereLight(0xffffff, 0x553333, 1.1));
  const key = new THREE.DirectionalLight(0xffffff, 2.4); key.position.set(1.5, 5, 6); key.castShadow = true; key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, { left: -5, right: 5, top: 4, bottom: -1 }); S.add(key);
  const rim = new THREE.DirectionalLight(0xbcd4ff, .8); rim.position.set(-3, 3, -4); S.add(rim);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(14, 6), new THREE.MeshStandardMaterial({ color: 0x9c1b1b, roughness: .9 }));
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; S.add(floor);
  const bd = document.createElement('canvas'); bd.width = 2048; bd.height = 768; const g = bd.getContext('2d');
  const bdTex = new THREE.CanvasTexture(bd); bdTex.colorSpace = THREE.SRGBColorSpace;
  const em = new Image();
  const draw = () => { for (let y = 0; y < 6; y++) for (let x = 0; x < 16; x++) { g.fillStyle = (x + y) % 2 ? '#f4f1ea' : '#c42a22'; g.fillRect(x * 128, y * 128, 128, 128);
    if ((x + y) % 2 && em.complete && em.naturalWidth) g.drawImage(em, x * 128 + 22, y * 128 + 22, 84, 84); } bdTex.needsUpdate = true; };
  em.onload = draw; em.src = 'data:image/png;base64,' + window.GPDRAW_EMBLEM; draw();
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(12, 4.5), new THREE.MeshStandardMaterial({ map: bdTex, roughness: .8 }));
  wall.position.set(0, 2.25, -1.4); wall.receiveShadow = true; S.add(wall);
  addEventListener('resize', onResize);
}
function fitCam() {   // the whole row in view, narrow screens step back
  const a = innerWidth / innerHeight; cam.aspect = a; cam.position.set(0, 1.45, a < 1 ? 11.5 : a < 1.5 ? 8.6 : 7.2); cam.lookAt(0, 1.12, 0); cam.updateProjectionMatrix();
}
function onResize() { if (!R) return; R.setSize(innerWidth, innerHeight); fitCam(); }
function close() {
  cancelAnimationFrame(raf); removeEventListener('resize', onResize);
  try { speechSynthesis.cancel(); } catch (e) {}
  if (R) { R.dispose(); R.forceContextLoss(); } if (ov) ov.remove();
  for (const r of racers) { r.mesh.geometry.dispose(); r.mesh.material.dispose(); }
  R = S = ov = null; racers = []; labels = [];
}
// ---------- rig (the Tripo model has no bones: joints measured from its mesh, height 1.0, faces +z, +x = its left) ----------
const V = (a, s = 1) => new THREE.Vector3(a[0] * s, a[1], a[2]);
/* the sleeve and the coat are separate surfaces below the armpit: find the highest cut where they are not joined, then every vertex
   below it is wholly the arm's or wholly the body's (no web between them when the arm goes up) */
function armCut(pos, idx, J, back) {
  const n = pos.count, id = new Int32Array(n), map = new Map(); for (let i = 0; i < n; i++) { const k = Math.round(pos.getX(i) * 2e4) + ',' + Math.round(pos.getY(i) * 2e4) + ',' + Math.round(pos.getZ(i) * 2e4); let v = map.get(k); if (v === undefined) map.set(k, v = i); id[i] = v; }
  const near = (x, y, z) => { let b = 0, bd = 9; for (let i = 0; i < n; i++) { const d = (pos.getX(i) - x) ** 2 + (pos.getY(i) - y) ** 2 + (pos.getZ(i) - z) ** 2; if (d < bd) { bd = d; b = id[i]; } } return b; };
  const hands = [1, -1].map(s => near(s * J.T[0], J.T[1], J.T[2])), hem = near(0, .35, .1);
  for (let pit = J.S[1] - .04; pit > J.W[1]; pit -= .006) {
    const par = new Int32Array(n).map((_, i) => i), f = i => { while (par[i] !== i) i = par[i] = par[par[i]]; return i; };
    for (let t = 0; t < idx.count; t += 3) { const a = idx.getX(t), b = idx.getX(t + 1), c = idx.getX(t + 2); if (back && (back[a] || back[b] || back[c])) continue; if (pos.getY(a) > pit || pos.getY(b) > pit || pos.getY(c) > pit) continue; par[f(id[a])] = f(id[b]); par[f(id[b])] = f(id[c]); }
    const H = hands.map(f), B = f(hem); if (H.includes(B)) continue;
    const ch = [[J.S, J.E], [J.E, J.W], [J.W, J.T]], near2 = i => { const p = [Math.abs(pos.getX(i)), pos.getY(i), pos.getZ(i)];   // loose scraps of the sleeve go with the arm
      return ch.some(([a, b]) => { const d = b.map((v, k) => v - a[k]), L = d[0] ** 2 + d[1] ** 2 + d[2] ** 2, t = Math.max(0, Math.min(1, d.reduce((q, v, k) => q + v * (p[k] - a[k]), 0) / L)); return Math.hypot(...p.map((v, k) => v - a[k] - d[k] * t)) < .05; }); };
    const arm = new Int8Array(n); let x0 = 9, x1 = 0;
    for (let i = 0; i < n; i++) { const y = pos.getY(i); if (back && back[i]) continue; if (y > pit) { arm[i] = -1; continue; } const q = f(id[i]); arm[i] = H.includes(q) ? 1 : q === B ? 0 : near2(i) ? 1 : 0; if (y > pit - .015) { const ax = Math.abs(pos.getX(i)); if (arm[i]) x0 = Math.min(x0, ax); else if (q === B) x1 = Math.max(x1, ax); } }
    return { pit, arm, x: (x0 + x1) / 2 };
  }
  return null;
}
function buildWeights(pos, m) {
  const hv = m.hang && m.src.geometry.attributes.hairV, back = hv ? new Uint8Array(pos.count).map((_, i) => hv.getX(i) > .3 && pos.getY(i) > m.hang && pos.getZ(i) < -.02 ? 1 : 0) : null;
  const J = m.J, cut = m.own && m.src.geometry.index ? armCut(pos, m.src.geometry.index, J, back) : null, tw = m.torso;
  // per vertex: side (0 none, 1 left +x, -1 right), weights for [body, upper, fore, hand]
  const n = pos.count, W = new Float32Array(n * 4), side = new Int8Array(n), p = new THREE.Vector3();
  const seg = (p, a, b) => { const ab = b.clone().sub(a), t = THREE.MathUtils.clamp(p.clone().sub(a).dot(ab) / ab.lengthSq(), -1, 2); return { t, d: p.clone().sub(a.clone().addScaledVector(ab, THREE.MathUtils.clamp(t, 0, 1))).length() }; };
  const sm = (e0, e1, x) => { const t = THREE.MathUtils.clamp((x - e0) / (e1 - e0), 0, 1); return t * t * (3 - 2 * t); };
  for (let i = 0; i < n; i++) {
    p.fromBufferAttribute(pos, i); const s = p.x >= 0 ? 1 : -1; const ax = Math.abs(p.x);
    let w = [1, 0, 0, 0];
    if (back && back[i]) { W.set(w, i * 4); continue; }
    if (cut && cut.arm[i] === 0) { W.set(w, i * 4); continue; }
    const free = cut && cut.arm[i] === 1;
    if ((ax > .085 || cut && ax > tw - .012) && p.y > .40 || free) {
      const Sx = V(J.S, s), E = V(J.E, s), Wr = V(J.W, s), T = V(J.T, s);
      const u = seg(p, Sx, E), f = seg(p, E, Wr), h = seg(p, Wr, T);
      const d = Math.min(u.d, f.d, h.d);
      // arm: near the chain and outside the torso (torso half width ≈ .135 below the armpit)
      const torso = free ? 0 : p.y < J.S[1] - .10 ? tw : p.y < J.S[1] - .04 ? tw - (p.y - J.S[1] + .10) * .5 : tw - .03;   // the coat's side, narrowing up to the shoulder
      if (free || d < .085 && ax > torso - .012 && !(m.hood && p.y > J.S[1] + .025)) {   // hood: hair and hood above the shoulder stay with the body
        const a = sm(-.02, .28, u.t) * sm(torso - .012, torso + .012, ax);
        const toFore = sm(.80, 1.15, u.t) * (f.t > -.2 ? 1 : 0), toHand = sm(.85, 1.05, f.t);
        const arm = [1 - toFore, toFore * (1 - toHand), toFore * toHand];
        w = [1 - a, a * arm[0], a * arm[1], a * arm[2]]; side[i] = s;
      }
    }
    W.set(w, i * 4);
  }
  return { W, side };
}
function ik(Sx, l1, l2, T, pole) {   // 2-bone: elbow position
  const d = T.clone().sub(Sx); let L = d.length(); const maxL = (l1 + l2) * .999; if (L > maxL) { d.multiplyScalar(maxL / L); L = maxL; }
  const dir = d.clone().normalize(), a = (l1 * l1 - l2 * l2 + L * L) / (2 * L), h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
  const pv = pole.clone().sub(dir.clone().multiplyScalar(pole.dot(dir))).normalize();
  return { E: Sx.clone().addScaledVector(dir, a).addScaledVector(pv, h), W: Sx.clone().add(d) };
}
const rot = (m, q, from, to) => m.makeTranslation(to.x, to.y, to.z).multiply(new THREE.Matrix4().makeRotationFromQuaternion(q)).multiply(new THREE.Matrix4().makeTranslation(-from.x, -from.y, -from.z));

class Racer {
  constructor(m, tint, height, lane, x) {
    const src = m.src; this.m = m;
    this.g = new THREE.Group(); this.g.position.x = x; this.g.scale.setScalar(height / m.top); S.add(this.g);
    this.mesh = src.clone(); this.mesh.castShadow = true;
    this.mesh.geometry = src.geometry.clone();
    this.mesh.material = src.material.clone(); if (m.mask && tint) hairTint(this.mesh.material, m.keep ? m.hair : tint, m.mask, m.hair, m.veil, m.keep);
    if (m.veil) { const y = this.mesh.geometry.attributes.position; this.mesh.geometry.setAttribute('restY', new THREE.BufferAttribute(new Float32Array(y.count).map((_, i) => y.getY(i)), 1)); }
    if (m.long) { const h = longHair(m.bow); bowHead(h.geometry, m.bow, .02); this.g.add(h); }
    if (m.bow) bowHead(this.mesh.geometry, m.bow, 0, m.hang);
    this.g.add(this.mesh);
    this.rest = this.mesh.geometry.attributes.position.array.slice(); this.restN = this.mesh.geometry.attributes.normal.array.slice();
    this.lane = lane; this.delay = Math.random() * .35; this.speed = .85 + Math.random() * .3;
    const env = new THREE.Mesh(new THREE.BoxGeometry(.075, .105, .004), new THREE.MeshStandardMaterial({ color: 0xc8261f, roughness: .6 }));
    const card = new THREE.Mesh(new THREE.BoxGeometry(.062, .085, .002), [0, 0, 0, 0, cardMat(lane), cardMat(lane, true)].map(m => m || new THREE.MeshStandardMaterial({ color: LANE[lane][0] })));
    env.castShadow = card.castShadow = true; this.g.add(env, card); this.env = env; this.card = card;
  }
}
const LANE = [['#f4f7f6', '#0a2c38'], ['#1f2629', '#f4f7f6'], ['#e0453c', '#ffffff'], ['#2f6fe0', '#ffffff'], ['#f2cf2e', '#1c1300'], ['#2fa35a', '#ffffff']];
function cardMat(l, back) {
  const c = document.createElement('canvas'); c.width = 128; c.height = 176; const x = c.getContext('2d');
  x.fillStyle = LANE[l][0]; x.fillRect(0, 0, 128, 176); x.strokeStyle = '#d8b45c'; x.lineWidth = 6; x.strokeRect(3, 3, 122, 170);
  if (!back) { x.fillStyle = LANE[l][1]; x.font = '900 120px system-ui,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(String(l + 1), 64, 96); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return new THREE.MeshStandardMaterial({ map: t, roughness: .5 });
}
/* own models: mark the vertices of the hair, so the seams of the texture (where the white coat bleeds in from far away) keep the hair colour */
function hairVerts(g, img, face) {   // face = [y0, y1, half width, z0]: the eyes are not hair
  const c = document.createElement('canvas'); c.width = img.width; c.height = img.height; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0);
  const D = x.getImageData(0, 0, c.width, c.height).data, uv = g.attributes.uv, ix = g.index, n = uv.count, sum = new Float32Array(n), cnt = new Uint16Array(n), at = i => ix ? ix.getX(i) : i;
  const px = (u, v) => D[4 * (Math.min(c.height - 1, Math.max(0, v * c.height | 0)) * c.width + Math.min(c.width - 1, Math.max(0, u * c.width | 0)))] > 127 ? 1 : 0;
  for (let i = 0, m = ix ? ix.count : n; i < m; i += 3) {
    const k = [at(i), at(i + 1), at(i + 2)], u = k.map(j => uv.getX(j)), v = k.map(j => uv.getY(j)), cu = (u[0] + u[1] + u[2]) / 3, cv = (v[0] + v[1] + v[2]) / 3, h = px(cu, cv);
    for (const j of k) { sum[j] += h; cnt[j]++; }
  }
  if (face && face.length) { const q = g.attributes.position; for (let i = 0; i < n; i++) if (q.getY(i) < (face[4] || 0) || q.getZ(i) > face[3] && q.getY(i) > face[0] && q.getY(i) < face[1] && Math.abs(q.getX(i)) < face[2]) sum[i] = 0; }
  g.setAttribute('hairV', new THREE.BufferAttribute(sum.map((s, i) => s / (cnt[i] || 1)), 1));
}
/* d536 (まえ: うつむいて隠せないかな): the head tilts forward from the neck; bow = radians */
function bowHead(g, a, up, hang) {   // hang: long hair of the model itself, its back part eases in up to the crown
  if (!a) return; const P = g.attributes.position, N = g.attributes.normal, py = .845, pz = -.005;
  for (let i = 0; i < P.count; i++) {
    const y = P.getY(i), z = P.getZ(i); let u = Math.min(1, Math.max(0, (y - .825 - up) / (hang ? .05 + .09 * Math.min(1, Math.max(0, (-.01 - z) / .035)) : .05))); if (!u || Math.abs(P.getX(i)) > .13) continue; u = u * u * (3 - 2 * u);
    if (!up && !hang && z < -.045 && y < .87) continue;   // the hood stays
    const c = Math.cos(a * u), s = Math.sin(a * u), dy = y - py, dz = z - pz; P.setY(i, py + dy * c - dz * s); P.setZ(i, pz + dy * s + dz * c);
    const ny = N.getY(i), nz = N.getZ(i); N.setY(i, ny * c - nz * s); N.setZ(i, ny * s + nz * c);
  }
}
/* long black hair: tapering locks from the crown down the back, over the hood, and two bundles in front of the shoulders (model units) */
function longHair(fringe) {
  const P = [], UV = [], I = [], R = (a => () => (a = (a * 16807) % 2147483647) / 2147483647)(77), seg = 14;
  const Y = [.985, .95, .90, .855, .815, .77, .70, .60, .40], RX = [.020, .052, .064, .068, .080, .092, .094, .092, .086], RZ = [.024, .056, .066, .074, .100, .116, .112, .110, .112], CZ = [-.012, -.010, -.008, -.006, -.004, 0, 0, 0, 0];
  const at = (T, y) => { let i = 1; while (i < Y.length - 1 && y < Y[i]) i++; const u = Math.min(1, Math.max(0, (Y[i - 1] - y) / (Y[i - 1] - Y[i]))); return T[i - 1] + (T[i] - T[i - 1]) * u; };
  const lock = (a, y0, y1, w, off, sway) => {
    const b = P.length / 3, v0 = R();
    for (let k = 0; k <= seg; k++) {
      const t = k / seg, y = y0 + (y1 - y0) * t, wd = w * (t < .7 ? 1 : Math.sqrt(Math.max(0, 1 - (t - .7) / .3))), A = a + sway * t * t;
      for (const e of [-1, 0, 1]) { const th = A + e * wd, rr = 1 + off + (e ? 0 : .035); P.push(at(RX, y) * rr * Math.sin(th), y, at(CZ, y) - at(RZ, y) * rr * Math.cos(th)); UV.push(v0 + (e + 1) * .06, t); }
      if (k < seg) for (const j of [0, 1]) { const q = b + k * 3 + j; I.push(q, q + 1, q + 3, q + 1, q + 4, q + 3); }
    }
  };
  for (let l = 0; l < 3; l++) for (let i = 0; i < 26; i++) { const a = (i + R() * .8 - 12.9) / 13 * 1.55; lock(a, .985 - R() * .01, .47 + Math.abs(a) * .05 + R() * .07, .11 + R() * .05, .02 + l * .03 + R() * .03, (R() - .5) * .12); }
  for (const s of [-1, 1]) for (let i = 0; i < 14; i++) lock(s * (1.5 + i * .055 + R() * .04), .955 - i * .003, .56 + R() * .10, .08 + R() * .04, .05 + R() * .07, s * (.22 + R() * .16));
  if (fringe) for (let l = 0; l < 2; l++) for (let i = 0; i < 11; i++) {   // the fringe: hugs the head from the crown, uneven tips over the eyes
    const a = (i - 5 + R() * .7 - .35) / 5 * 1.15, y1 = .868 + R() * .034 - Math.abs(a) * .012, w = .10 + R() * .07, sway = (R() - .5) * .35, b = P.length / 3, v0 = R();
    for (let k = 0; k <= seg; k++) {
      const t = k / seg, y = .988 + (y1 - .988) * t, q = Math.min(1, Math.sqrt(Math.max(0, (.992 - y) / .052))), wd = w * (t < .55 ? 1 : Math.pow(Math.max(0, 1 - (t - .55) / .45), .7)), A = a + sway * t * t, off = 1 + l * .035;
      for (const e of [-1, 0, 1]) { const th = A + e * wd, rr = off + (e ? 0 : .03); P.push(.066 * q * rr * Math.sin(th), y, -.006 + .088 * q * rr * Math.cos(th)); UV.push(v0 + (e + 1) * .06, t); }
      if (k < seg) for (const j of [0, 1]) { const q = b + k * 3 + j; I.push(q, q + 3, q + 1, q + 1, q + 3, q + 4); }
    }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(UV, 2)); g.setIndex(I); g.computeVertexNormals();
  const c = document.createElement('canvas'); c.width = 256; c.height = 8; const x = c.getContext('2d'); for (let i = 0; i < 256; i++) { const v = 20 + R() * 26 | 0; x.fillStyle = `rgb(${v},${v},${v + 3})`; x.fillRect(i, 0, 1, 8); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; t.anisotropy = 4;
  const mesh = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: t, roughness: .55, side: THREE.DoubleSide })); mesh.castShadow = true; return mesh;
}
function hairTint(mat, tint, hairMask, own, veil, keep) {   // own = the hair colour of the model's own texture
  const lin = v => { v /= 255; return v <= .04045 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); };   // the map is decoded to linear before this
  const B = own || [24, 19, 14], tc = new THREE.Color(lin(tint[0]) / lin(B[0]), lin(tint[1]) / lin(B[1]), lin(tint[2]) / lin(B[2]));
  mat.onBeforeCompile = sh => {
    sh.uniforms.hairMask = { value: hairMask }; sh.uniforms.hairTint = { value: tc };
    if (own) { sh.uniforms.hairMax = { value: new THREE.Color(lin(B[0] * 1.5), lin(B[1] * 1.5), lin(B[2] * 1.5)) };
      sh.uniforms.hairMin = { value: keep ? new THREE.Color(lin(B[0] * .72), lin(B[1] * .70), lin(B[2] * .69)) : new THREE.Color(0, 0, 0) }; if (keep) sh.uniforms.hairMax.value.setRGB(lin(Math.min(255, B[0] * 1.16)), lin(Math.min(255, B[1] * 1.16)), lin(Math.min(255, B[2] * 1.16)));
      sh.vertexShader = 'attribute float hairV; varying float vHairV;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vHairV = hairV;'); }
    sh.fragmentShader = (own ? 'varying float vHairV; uniform vec3 hairMax; uniform vec3 hairMin;\n' : '') + 'uniform sampler2D hairMask; uniform vec3 hairTint;\n' + sh.fragmentShader.replace('#include <map_fragment>',
      '#include <map_fragment>\n float hm = texture2D(hairMask, vMapUv).r;' + (own ? ' float hv = smoothstep(.45, .75, vHairV); hm = max(hm, hv); diffuseColor.rgb = mix(diffuseColor.rgb, clamp(diffuseColor.rgb, hairMin, hairMax), hv);' : '') + ' diffuseColor.rgb = mix(diffuseColor.rgb, min(diffuseColor.rgb * hairTint, vec3(1.0)), hm);' + (veil ? ' float vl = smoothstep(.80, .90, vRestY); vl = 1. - (1. - vl) * (1. - vl); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.0035, .0035, .005), vl * ' + (+veil).toFixed(2) + ');' : ''));
    if (veil) { sh.vertexShader = 'attribute float restY; varying float vRestY;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vRestY = restY;'); sh.fragmentShader = 'varying float vRestY;\n' + sh.fragmentShader; }
  };
  mat.customProgramCacheKey = () => (own ? 'hairv' : 'hair') + (keep ? 'k' + own : '') + (veil ? 'v' : '') + tc.getHexString();
}

// ---------- motion ----------
// keyframes for the wrist targets (model units, before the height scale), per side: R = −x (its right hand), L = +x
const K = {
  hold: { R: [-.045, .62, .15], L: [.045, .62, .15], env: [0, .63, .165], open: 0, card: 0 },
  open: { R: [-.03, .66, .16], L: [.05, .60, .15], env: [.01, .61, .17], open: 1, card: 0 },
  pull: { R: [-.06, .74, .14], L: [.06, .58, .15], env: [.03, .59, .17], open: 1, card: 1 },
  up:   { R: [-.12, 1.02, .10], L: [.10, .57, .12], env: [.10, .55, .13], open: 1, card: 1 },
};
const TL = [[0, 'hold'], [1.6, 'hold'], [2.3, 'open'], [2.9, 'pull'], [3.6, 'up'], [7, 'up']];   // seconds after the call
const ease = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
const lerp3 = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
function sample(t) {
  if (t <= TL[0][0]) return K[TL[0][1]];
  for (let i = 1; i < TL.length; i++) if (t <= TL[i][0]) {
    const [t0, a] = TL[i - 1], [t1, b] = TL[i], u = ease((t - t0) / (t1 - t0)), A = K[a], B = K[b];
    return { R: lerp3(A.R, B.R, u), L: lerp3(A.L, B.L, u), env: lerp3(A.env, B.env, u), open: A.open + (B.open - A.open) * u, card: A.card + (B.card - A.card) * u };
  }
  return K[TL[TL.length - 1][1]];
}
const M = [new THREE.Matrix4(), new THREE.Matrix4(), new THREE.Matrix4(), new THREE.Matrix4()];
const N3 = [new THREE.Matrix3(), new THREE.Matrix3(), new THREE.Matrix3(), new THREE.Matrix3()];
function armMats(s, target, m) {
  const J = m.J; target = [target[0] + s * (J.S[0] - BASE_J.S[0]) + s * (m.out || 0) * Math.max(0, Math.min(1, (target[1] - .72) / .25)), target[1] + J.S[1] - BASE_J.S[1], target[2] + J.S[2] - BASE_J.S[2] + m.fwd];
  const Sx = V(J.S, s), E = V(J.E, s), Wr = V(J.W, s), T = V(J.T, s);
  const l1 = E.distanceTo(Sx), l2 = Wr.distanceTo(E);
  const sol = ik(Sx, l1, l2, new THREE.Vector3(...target), new THREE.Vector3(s * .35, -.55, -.75));
  const q1 = new THREE.Quaternion().setFromUnitVectors(E.clone().sub(Sx).normalize(), sol.E.clone().sub(Sx).normalize());
  const q2 = new THREE.Quaternion().setFromUnitVectors(Wr.clone().sub(E).normalize(), sol.W.clone().sub(sol.E).normalize());
  const m1 = rot(new THREE.Matrix4(), q1, Sx, Sx), m2 = rot(new THREE.Matrix4(), q2, E, sol.E), m3 = rot(new THREE.Matrix4(), q2, Wr, sol.W);
  const hand = sol.W.clone().add(T.clone().sub(Wr).applyQuaternion(q2).multiplyScalar(.55));
  return { m: [m1, m2, m3], hand, q: q2 };
}
function deform(r, st) {
  const A = { 1: armMats(1, st.L, r.m), '-1': armMats(-1, st.R, r.m) };
  const pos = r.mesh.geometry.attributes.position, nor = r.mesh.geometry.attributes.normal, P = pos.array, Nn = nor.array, RP = r.rest, RN = r.restN, Wt = r.m.W8.W, sd = r.m.W8.side;
  const e = [], n3 = [];
  for (const k of ['1', '-1']) { e[k] = A[k].m.map(m => m.elements); n3[k] = A[k].m.map(m => new THREE.Matrix3().setFromMatrix4(m).elements); }
  for (let i = 0, n = pos.count; i < n; i++) {
    const s = sd[i]; if (!s) continue;
    const x = RP[i * 3], y = RP[i * 3 + 1], z = RP[i * 3 + 2], nx = RN[i * 3], ny = RN[i * 3 + 1], nz = RN[i * 3 + 2];
    const w0 = Wt[i * 4]; let X = x * w0, Y = y * w0, Z = z * w0, NX = nx * w0, NY = ny * w0, NZ = nz * w0;
    for (let b = 0; b < 3; b++) { const w = Wt[i * 4 + 1 + b]; if (!w) continue; const m = e[s][b], q = n3[s][b];
      X += w * (m[0] * x + m[4] * y + m[8] * z + m[12]); Y += w * (m[1] * x + m[5] * y + m[9] * z + m[13]); Z += w * (m[2] * x + m[6] * y + m[10] * z + m[14]);
      NX += w * (q[0] * nx + q[3] * ny + q[6] * nz); NY += w * (q[1] * nx + q[4] * ny + q[7] * nz); NZ += w * (q[2] * nx + q[5] * ny + q[8] * nz); }
    P[i * 3] = X; P[i * 3 + 1] = Y; P[i * 3 + 2] = Z; const l = Math.hypot(NX, NY, NZ) || 1; Nn[i * 3] = NX / l; Nn[i * 3 + 1] = NY / l; Nn[i * 3 + 2] = NZ / l;
  }
  pos.needsUpdate = true; nor.needsUpdate = true;
  // the envelope rides between the hands (then in the left), the card comes out with the right hand and goes up
  const hl = A['1'].hand, hr = A['-1'].hand;
  const envAt = st.open < .5 ? hl.clone().lerp(hr, .5) : hl.clone().add(new THREE.Vector3(-.03, .03, .01));
  r.env.position.copy(envAt); r.env.rotation.set(-.25, 0, st.open * .5);
  const cardIn = envAt.clone().add(new THREE.Vector3(0, .01, -.004)), cardOut = hr.clone().add(new THREE.Vector3(0, .05, .01));
  r.card.position.copy(cardIn.lerp(cardOut, st.card)); r.card.rotation.set(-.25 * (1 - st.card) + -.15 * st.card, 0, 0);
  r.card.visible = st.open > .3;
}
function pose(t) { for (const r of racers) deform(r, sample((t - r.delay) * r.speed)); }


const HAIRS = [[24, 19, 14], [48, 33, 22], [82, 55, 34], [128, 90, 56], [78, 72, 66]];
const HAIRS_F = [[24, 19, 14], [43, 28, 20], [66, 45, 30], [98, 69, 46], [70, 58, 50]];   // 女子（専用モデル）用
function placeLabels() {
  const box = ov && ov.querySelector('#gd3lab'); if (!box) return;
  if (!labels.length) labels = racers.map(r => { const d = document.createElement('div');
    d.style.cssText = `position:absolute;transform:translateX(-50%);padding:2px 8px;border-radius:6px;font-size:clamp(11px,1.5vw,15px);font-weight:700;white-space:nowrap;background:${r.me ? '#ffd34d' : 'rgba(0,0,0,.6)'};color:${r.me ? '#222' : '#fff'}`;
    d.textContent = r.name; box.appendChild(d); return d; });
  racers.forEach((r, i) => { const v = new THREE.Vector3(r.g.position.x, .02, .3).project(cam);
    labels[i].style.left = ((v.x + 1) / 2 * innerWidth) + 'px'; labels[i].style.top = ((1 - v.y) / 2 * innerHeight + 6) + 'px'; });
}
function loop() {
  raf = requestAnimationFrame(loop);
  const t = performance.now() / 1000 - t0;
  pose(t - 2.2);   // the call comes at 1.2 s, the hands move a beat later
  R.render(S, cam); placeLabels();
}
// d539: the models are fetched while the envelopes are drawn (the men's model, 6 MB, only when a man stands in the row)
const prepare = list => Promise.all([window.GPDRAW_EMBLEM ? null : script('./gpdraw-emblem.js'), ...list.map(q => modelFor(q.model, q.f))]).then(a => a.slice(1));
window.GPDraw3D = {
  prepare,
  async play(o) {
    done = o.onDone || null;
    const models = await prepare(o.racers);
    stage();
    o.racers.forEach((q, i) => { const m = models[i], h = (q.height || 165) / 100, r = new Racer(m, (m.own ? HAIRS_F : HAIRS)[(m.tint != null ? m.tint : q.hair) % HAIRS.length], m.own ? h : Math.min(1.70, Math.max(1.60, h)), q.lane, (i - 2.5) * .82);
      r.name = q.name; r.me = !!q.me; racers.push(r); });
    t0 = performance.now() / 1000;
    const sub = ov.querySelector('#gd3sub'), res = ov.querySelector('#gd3res'), me = o.racers.find(q => q.me);
    const finish = () => { const f = done; done = null; close(); if (f) f(); };
    ov.querySelector('#gd3ok').onclick = finish; ov.querySelector('#gd3skip').onclick = finish;
    setTimeout(() => { if (!ov) return; sub.style.opacity = 1;
      try { const u = new SpeechSynthesisUtterance('それでは、開封してください'); u.lang = 'ja-JP'; u.rate = 1.05; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) {} }, 1200);
    setTimeout(() => { if (ov) sub.style.opacity = 0; }, 3700);
    setTimeout(() => { if (!ov) return; ov.querySelector('#gd3txt').textContent = me ? `あなたは ${me.lane + 1}号艇` : ''; res.style.opacity = 1;
      // d445 (まえ: 番組を見るをコントローラのAで): enabled only once the result is up, and the pad cursor goes to it
      const ok = ov.querySelector('#gd3ok'); ok.disabled = false; if (typeof padMenuMark === 'function') padMenuMark(ok); }, 6200);
    loop();
  },
  close
};
