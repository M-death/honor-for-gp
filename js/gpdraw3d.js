/*⁠​‌​​‌​​​​‌‌​‌‌‌‌​‌‌​‌‌‌​​‌‌​‌‌‌‌​‌‌‌​​‌​​​‌​​​​​​‌‌​​‌‌​​‌‌​‌‌‌‌​‌‌‌​​‌​​​‌​​​​​​‌​​​‌‌‌​‌​‌​​​​​​‌​​​​​‌‌‌​​‌‌​‌​‌‌​​‌‌‌​‌​​​‌​‌‌‌​​​‌‌‌​​​​​​‌‌​‌​‌‌‌​‌‌‌​​‌​‌‌​​‌​​​​‌​​‌​​​‌‌‌‌​​​‌‌‌​​​​​​‌‌​​‌​​‌‌‌‌‌​​​‌‌‌​​​​​​‌‌​​​​‌‌​‌‌‌​​​‌‌‌​​​​​​‌‌​‌​‌​‌‌​​‌​​​​​​​‌​‌‌‌‌​​‌​​​​​​​‌​‌​​​​‌‌​​​‌‌​​‌​‌​​‌​​‌​​​​​​​‌‌​​‌​​​‌‌​​​​​​‌‌​​‌​​​‌‌​‌‌​​​‌​​​​​‌‌‌​​​‌‌‌​​​​​‌​‌​‌​‌​​​‌‌‌​​​‌‌‌​​​​​‌‌‌​‌​​​​​‌‌‌​​​‌‌‌​​​​​‌‌‌​​​​‌‌‌‌‌‌​​​‌‌‌​​​​​‌​‌​‌‌‌​​‌​​‌​​​​​​​‌​‌​​​​‌​​‌‌​‌​​‌​‌‌​‌​‌​​​‌​​​‌‌​​‌​‌​‌‌​​​​‌​‌‌‌​‌​​​‌‌​‌​​​​​‌​‌​​‌​​‌​​​​​​​‌​‌‌‌‌​​‌​​​​​​‌‌​‌‌‌‌​‌‌‌​​‌​​‌‌​‌​​‌​‌‌​​‌‌‌​‌‌​‌​​‌​‌‌​‌‌‌​​‌‌​​​​‌​‌‌​‌‌​​​​‌​​​​​​‌‌​​​‌‌​‌‌​‌‌‌‌​‌‌​​‌​​​‌‌​​‌​‌​​‌​‌‌​​​​‌​​​​​​‌‌​​​​‌​‌‌​‌‌​​​‌‌​‌‌​​​​‌​​​​​​‌‌‌​​‌​​‌‌​‌​​‌​‌‌​​‌‌‌​‌‌​‌​​​​‌‌‌​‌​​​‌‌‌​​‌‌​​‌​​​​​​‌‌‌​​‌​​‌‌​​‌​‌​‌‌‌​​‌‌​‌‌​​‌​‌​‌‌‌​​‌​​‌‌‌​‌‌​​‌‌​​‌​‌​‌‌​​‌​​​​‌​​​​​​​‌​‌‌‌‌​​‌​​​​​​‌​​‌​​​​‌​​​‌‌​​‌​​​‌‌‌​‌​‌​​​​​​‌​‌‌​‌​‌​‌​​‌‌​‌​​‌​​‌​‌​​​‌‌‌​​‌​‌‌​‌​​‌‌​​​‌⁠ d429 GPモード 枠番抽選の開封（まえ 2026-12-08: 選び終えたら3Dの画面に。6人並んで「開封してください」の声のあとに一斉に開封して札を掲げる）。
   setsu.js gpLot から GPDraw3D.play({ racers: [{ name, lane, height(cm), hair, me }], onDone }) で呼ぶ。素材は gpdraw-data.js（初回だけ読み込む）。
   モデルは骨なしの Tripo（高さ1.0、+z が正面、+x が本人の左）→ 腕だけメッシュから測った関節で簡易リグ、CPU スキニング＋2ボーンIK。
   ステージの背景は自前の HFGP 2026 紋章の市松（実物のロゴは使わない）。 */
import * as THREE from 'three';
import { GLTFLoader } from '../hfgp3d/viewer/vendor/GLTFLoader.js';

let S = null, R = null, cam = null, ov = null, src = null, W8 = null, hairMask = null, racers = [], raf = 0, t0 = 0, done = null, labels = [];
const b64 = s => { const b = atob(s), a = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return a; };
function loadData() {
  if (window.GPDRAW_DATA) return Promise.resolve();
  return new Promise((res, rej) => { const sc = document.createElement('script'); sc.src = new URL('./gpdraw-data.js', import.meta.url).href; sc.onload = res; sc.onerror = rej; document.head.appendChild(sc); });
}
async function init() {
  if (src) return;
  await loadData(); const D = window.GPDRAW_DATA;
  const gltf = await new GLTFLoader().parseAsync(b64(D.glb).buffer, './');
  gltf.scene.traverse(o => { if (o.isMesh && !src) src = o; });
  src.updateMatrixWorld(true); src.geometry.applyMatrix4(src.matrixWorld); src.position.set(0, 0, 0); src.rotation.set(0, 0, 0); src.scale.set(1, 1, 1);
  W8 = buildWeights(src.geometry.attributes.position);
  hairMask = await new THREE.TextureLoader().loadAsync('data:image/png;base64,' + D.mask); hairMask.flipY = false; hairMask.colorSpace = THREE.NoColorSpace;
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
  em.onload = draw; em.src = 'data:image/png;base64,' + window.GPDRAW_DATA.emblem; draw();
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
const J = { S: [.112, .800, -.005], E: [.190, .690, -.008], W: [.268, .578, .010], T: [.312, .488, .025] };
const V = (a, s = 1) => new THREE.Vector3(a[0] * s, a[1], a[2]);
function buildWeights(pos) {
  // per vertex: side (0 none, 1 left +x, -1 right), weights for [body, upper, fore, hand]
  const n = pos.count, W = new Float32Array(n * 4), side = new Int8Array(n), p = new THREE.Vector3();
  const seg = (p, a, b) => { const ab = b.clone().sub(a), t = THREE.MathUtils.clamp(p.clone().sub(a).dot(ab) / ab.lengthSq(), -1, 2); return { t, d: p.clone().sub(a.clone().addScaledVector(ab, THREE.MathUtils.clamp(t, 0, 1))).length() }; };
  const sm = (e0, e1, x) => { const t = THREE.MathUtils.clamp((x - e0) / (e1 - e0), 0, 1); return t * t * (3 - 2 * t); };
  for (let i = 0; i < n; i++) {
    p.fromBufferAttribute(pos, i); const s = p.x >= 0 ? 1 : -1; const ax = Math.abs(p.x);
    let w = [1, 0, 0, 0];
    if (ax > .085 && p.y > .40) {
      const Sx = V(J.S, s), E = V(J.E, s), Wr = V(J.W, s), T = V(J.T, s);
      const u = seg(p, Sx, E), f = seg(p, E, Wr), h = seg(p, Wr, T);
      const d = Math.min(u.d, f.d, h.d);
      // arm: near the chain and outside the torso (torso half width ≈ .135 below the armpit)
      const torso = p.y < .70 ? .138 : p.y < .76 ? .138 - (p.y - .70) * .5 : .108;   // the coat's side, narrowing up to the shoulder
      if (d < .085 && ax > torso - .012) {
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
  constructor(src, tint, height, lane, x) {
    this.g = new THREE.Group(); this.g.position.x = x; this.g.scale.setScalar(height); S.add(this.g);
    this.mesh = src.clone(); this.mesh.castShadow = true;
    this.mesh.geometry = src.geometry.clone();
    this.mesh.material = src.material.clone(); hairTint(this.mesh.material, tint);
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
function hairTint(mat, tint) {
  const lin = v => { v /= 255; return v <= .04045 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); };   // the map is decoded to linear before this
  const tc = new THREE.Color(lin(tint[0]) / lin(24), lin(tint[1]) / lin(19), lin(tint[2]) / lin(14));
  mat.onBeforeCompile = sh => {
    sh.uniforms.hairMask = { value: hairMask }; sh.uniforms.hairTint = { value: tc };
    sh.fragmentShader = 'uniform sampler2D hairMask; uniform vec3 hairTint;\n' + sh.fragmentShader.replace('#include <map_fragment>',
      '#include <map_fragment>\n float hm = texture2D(hairMask, vMapUv).r; diffuseColor.rgb = mix(diffuseColor.rgb, min(diffuseColor.rgb * hairTint, vec3(1.0)), hm);');
  };
  mat.customProgramCacheKey = () => 'hair' + tc.getHexString();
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
function armMats(s, target) {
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
  const A = { 1: armMats(1, st.L), '-1': armMats(-1, st.R) };
  const pos = r.mesh.geometry.attributes.position, nor = r.mesh.geometry.attributes.normal, P = pos.array, Nn = nor.array, RP = r.rest, RN = r.restN, Wt = W8.W, sd = W8.side;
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
window.GPDraw3D = {
  async play(o) {
    done = o.onDone || null;
    await init();
    stage();
    o.racers.forEach((q, i) => { const r = new Racer(src, HAIRS[q.hair % HAIRS.length], Math.min(1.70, Math.max(1.60, (q.height || 165) / 100)), q.lane, (i - 2.5) * .82);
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
