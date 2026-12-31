/*⁠​‌​​‌​​​​‌‌​‌‌‌‌​‌‌​‌‌‌​​‌‌​‌‌‌‌​‌‌‌​​‌​​​‌​​​​​​‌‌​​‌‌​​‌‌​‌‌‌‌​‌‌‌​​‌​​​‌​​​​​​‌​​​‌‌‌​‌​‌​​​​​​‌​​​​​‌‌‌​​‌‌​‌​‌‌​​‌‌‌​‌​​​‌​‌‌‌​​​‌‌‌​​​​​​‌‌​‌​‌‌‌​‌‌‌​​‌​‌‌​​‌​​​​‌​​‌​​​‌‌‌‌​​​‌‌‌​​​​​​‌‌​​‌​​‌‌‌‌‌​​​‌‌‌​​​​​​‌‌​​​​‌‌​‌‌‌​​​‌‌‌​​​​​​‌‌​‌​‌​‌‌​​‌​​​​​​​‌​‌‌‌‌​​‌​​​​​​​‌​‌​​​​‌‌​​​‌‌​​‌​‌​​‌​​‌​​​​​​​‌‌​​‌​​​‌‌​​​​​​‌‌​​‌​​​‌‌​‌‌​​​‌​​​​​‌‌‌​​​‌‌‌​​​​​‌​‌​‌​‌​​​‌‌‌​​​‌‌‌​​​​​‌‌‌​‌​​​​​‌‌‌​​​‌‌‌​​​​​‌‌‌​​​​‌‌‌‌‌‌​​​‌‌‌​​​​​‌​‌​‌‌‌​​‌​​‌​​​​​​​‌​‌​​​​‌​​‌‌​‌​​‌​‌‌​‌​‌​​​‌​​​‌‌​​‌​‌​‌‌​​​​‌​‌‌‌​‌​​​‌‌​‌​​​​​‌​‌​​‌​​‌​​​​​​​‌​‌‌‌‌​​‌​​​​​​‌‌​‌‌‌‌​‌‌‌​​‌​​‌‌​‌​​‌​‌‌​​‌‌‌​‌‌​‌​​‌​‌‌​‌‌‌​​‌‌​​​​‌​‌‌​‌‌​​​​‌​​​​​​‌‌​​​‌‌​‌‌​‌‌‌‌​‌‌​​‌​​​‌‌​​‌​‌​​‌​‌‌​​​​‌​​​​​​‌‌​​​​‌​‌‌​‌‌​​​‌‌​‌‌​​​​‌​​​​​​‌‌‌​​‌​​‌‌​‌​​‌​‌‌​​‌‌‌​‌‌​‌​​​​‌‌‌​‌​​​‌‌‌​​‌‌​​‌​​​​​​‌‌‌​​‌​​‌‌​​‌​‌​‌‌‌​​‌‌​‌‌​​‌​‌​‌‌‌​​‌​​‌‌‌​‌‌​​‌‌​​‌​‌​‌‌​​‌​​​​‌​​​​​​​‌​‌‌‌‌​​‌​​​​​​‌​​‌​​​​‌​​​‌‌​​‌​​​‌‌‌​‌​‌​​​​​​‌​‌‌​‌​‌​‌​​‌‌​‌​​‌​​‌​‌​​​‌‌‌​​‌​‌‌​‌​​‌‌​​​‌⁠ 3D視点 (d268 本編・体験版に統合, まえ: 3D試作を本編、体験版に統合、ゴーストも共用): the race seen in 3D — 追尾（少し上から）/ レーサー視点. Looks only: reads the boats, never writes race
 * state, never calls the race RNG. The physics, the HUD, the mini map and every rule stay the 2D game's.
 * World: three.js Y up; game (x, y) → (X, Z) = (x, y), so seen from above it matches the 2D screen (+y down).
 * Boats are the hfgp3d actors (the same models as 3D（新モデル）). Toggle: the 視点 button or the V key. */
import * as THREE from 'three';
import { loadAssetSet, LANE_COLORS } from '../hfgp3d/runtime/boat_actor.js';
import { GLTFLoader } from '../hfgp3d/viewer/vendor/GLTFLoader.js';
import { buildVenue3d, loadVenueModels, venueReady, CITY3D, cityCredit, cityData, cityIn } from './venue3d.js';

const V3 = { modes: ['2d', 'chase', 'racer', 'top'], names: { '2d': '2D', chase: '追尾', racer: 'レーサー', top: '上空' }, key: 'honorGP.view3d', lastKey: 'honorGP.view3dLast',
  cams: { follow: '追いかけ', close: '拡大', auto: '全艇' },   // d286 (まえ): 表示 2D／3D, then the 視点 inside it; 上空 frames like the 2D カメラ
  bank: typeof BANK_VIEW !== 'undefined' ? BANK_VIEW.k : 1, px: 6 };
// スマホ (指で操作する端末): lighter everything — the page was being killed for memory on a phone
const PHONE = (() => { try { return matchMedia('(pointer: coarse)').matches && !matchMedia('(any-pointer: fine)').matches; } catch (e) { return false; } })();
/* d279 3D画質 (まえ: スマホ軽量・スマホリッチ・PC に分ける、水面処理をするかしないか): looks only, the race never sees it.
   px: water texture px/m · fps: 0 = every frame · dpr: max pixel ratio · water: 簡易 / 陰影 / 反射 by default · spray / wake / rain:
   particle and quad budgets · sky: skyline texture width · lod: model detail factor · shadow: shadow map size (0 = none) ·
   models: hfgp3d set · venue: d280 会場 (0 = the plain stand box, 1 = stand + city / hills + masts, 2 = + the crowd). 自動 = phone → スマホ軽量, PC → PC; if frames run slow for a few seconds it steps down one (this visit only). */
const GFX = { key: 'honorGP.gfx3d', wKey: 'honorGP.water3d', order: ['lite', 'rich', 'pc'],
  tiers: {
    lite: { label: 'スマホ軽量', px: 3, fps: 30, dpr: 1, aa: false, water: 'simple', spray: 0, wake: 8000, rain: 450, sky: 2048, lod: .8, shadow: 0, models: 'mobile', aniso: 2, ripDiv: 20, venue: 0 },
    rich: { label: 'スマホリッチ', px: 5, fps: 0, dpr: 1.25, aa: false, water: 'shade', spray: 2500, wake: 14000, rain: 900, sky: 2048, lod: 1.2, shadow: 0, models: 'mobile', aniso: 4, ripDiv: 12, venue: 1 },
    pc: { label: 'PC', px: 8, fps: 0, dpr: 1.5, aa: true, water: 'reflect', spray: 7000, wake: 24000, rain: 1400, sky: 4096, lod: 1, shadow: 2048, models: 'pc1080ti', aniso: 8, ripDiv: 7, venue: 2 } },
  slow: { ms: 25, msCap: 1.35, secs: 4 },   // 自動: step down after this long above ms (or a capped tier's frame × msCap) — d297 (まえ): 40 fps (25 ms) is the line
  refl: { scale: .5, k: .55, distort: .035 } };   // 反射: render size, strength, ripple distortion
// d333 (まえ: 最高級としてのフルHDを入れてみよう): 最高（フルHD）= PC plus a picture of about 1920×1080 pixels (same count whatever the shape),
// never below PC's ×1.5 nor above the screen's own pixels; chosen only by hand (自動 never goes there)
GFX.tiers.fhd = Object.assign({}, GFX.tiers.pc, { label: '最高（フルHD）', fhdPx: 1920 * 1080 });
const dprFor = (w, h) => { const dev = devicePixelRatio || 1;
  return Q.fhdPx ? Math.min(dev, 3, Math.max(Q.dpr, Math.sqrt(Q.fhdPx / Math.max(1, w * h)))) : Math.min(Q.dpr, dev); };
const gfxGet = (k, d) => { try { return localStorage.getItem(k) || d; } catch (e) { return d; } };
let gfxSet = gfxGet(GFX.key, 'auto'), waterSet = gfxGet(GFX.wKey, 'auto');
if (gfxSet !== 'auto' && !GFX.tiers[gfxSet]) gfxSet = 'auto';
// d331 (まえ: スマホは初回起動時だけスマホリッチから、あとは設定どおり): a phone with no 3D画質 saved yet starts on スマホリッチ and keeps it
if (PHONE) { let saved = null; try { saved = localStorage.getItem(GFX.key); } catch (e) {}
  if (!saved) { gfxSet = 'rich'; try { localStorage.setItem(GFX.key, 'rich'); } catch (e) {} } }
// d297 (まえ: Xperia 1 II でも PC 画質で50fps超え): 自動 starts every device on PC and steps down below 40 fps
// d327 (まえ: BraveでPCにしたら新モデルも読めなくなり、戻してもだめ): a phone's browser that drops the 3D (not from being sent to the
// background) at some 画質 remembers it: 自動 starts below that 画質 from then on (a chosen 画質 is kept as chosen)
const GL_CAP = 'honorGP.gl3dCap';
const autoTier = () => { let c = null; try { c = localStorage.getItem(GL_CAP); } catch (e) {} return GFX.order.includes(c) ? c : PHONE ? 'rich' : 'pc'; };   // d332 (まえ: 自動はスマホだとスマホリッチから、スマホでPCは特殊な使い方)
function capBelow(t) { if (!PHONE) return; const i = GFX.order.indexOf(t); if (i <= 0) return; const c = GFX.order[i - 1], now = autoTier(); if (GFX.order.indexOf(c) < GFX.order.indexOf(now)) try { localStorage.setItem(GL_CAP, c); } catch (e) {} }
let tierNow = gfxSet !== 'auto' ? gfxSet : autoTier(), Q = GFX.tiers[tierNow];
// d342 (まえ: 設定PCのままやめると、次回3Dが使えない): a phone that starts straight on PC/最高 builds the heavy renderer and
// pulls 3.8 MB more at once; starts now on スマホリッチ and goes up to the chosen 画質 once 3D has run for a few seconds (PC_LATE)
const PC_LATE = { tier: '', wait: 5 };
if (PHONE && GFX.tiers[tierNow].models === 'pc1080ti') { PC_LATE.tier = tierNow; tierNow = 'rich'; Q = GFX.tiers[tierNow]; }
const waterNow = () => waterSet !== 'auto' && ['simple', 'shade', 'reflect'].includes(waterSet) ? waterSet : Q.water;
const LITE = PHONE;   // (kept for what only a phone's screen decides)
let mode = '2d'; try { mode = localStorage.getItem(V3.key) || '2d'; } catch (e) {}
if (!V3.modes.includes(mode)) mode = '2d';
const fin = (v, d = 0) => Number.isFinite(v) ? v : d;
const lim = (v, lo, hi) => Math.max(lo, Math.min(hi, fin(v)));

let renderer, canvas, scene, camera, hemi, sun, set = null, world = null, wakeMesh, tod = '', venueId = '', skySeason = '', crowdNow = '';
const actors = new Map(), poseS = new WeakMap();   // d280: per-boat smoothed 体重移動 for the turn poses
const camS = { x: 0, y: 0, a: 0, init: false };

/* ---------- the GLBs come embedded (js/hfgp3d-glb.js), as boat3dx.js does ---------- */
const loadScript = src => new Promise((ok, ng) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => ng(Error(src)); document.head.appendChild(s); });
// d317 (まえ: 待ち時間を可視化できる？): the model files are fetched once with a progress count (the browser keeps them, so the
// <script> that follows comes from its cache) and the 視点 pill shows MB / % / seconds, then 組み立て中 while they are put together
const LOADP = { stage: '', step: '', glb: 0, tex: 0, log: [], got: 0, total: 0, t0: 0, pcStage: '', pcGot: 0, pcTotal: 0 };
const LOAD_NET = { stall: 8, tries: 3 };
const LOAD_MB = { 'hfgp3d-glb.js': 5.6, 'hfgp3d-glb-pc.js': 15.57 };   // d476: the files' sizes now (the count is of the unpacked bytes)
async function loadScriptP(src, pc) {
  const k = pc ? 'pc' : '', name = src.split('/').pop().split('?')[0];
  const set = (st, got, tot) => { if (pc) { LOADP.pcStage = st; LOADP.pcGot = got; LOADP.pcTotal = tot; } else { LOADP.stage = st; LOADP.got = got; LOADP.total = tot; } };
  set('dl', 0, LOAD_MB[name] || 0);
  // d319: the fetched bytes themselves run as the script (a blob URL) — no second download if the browser doesn't keep it
  // d324 (まえ: Wi-Fi の調子が悪いと終わらなかった): a download that stops for STALL s is dropped and asked for again (up to 3 tries)
  let parts = null;
  for (let tr = 0; tr < LOAD_NET.tries && !parts; tr++) {
    const ac = window.AbortController ? new AbortController() : null; let wd = 0;
    const kick = () => { clearTimeout(wd); if (ac) wd = setTimeout(() => ac.abort(), LOAD_NET.stall * 1000); };
    try {
      if (!pc) LOADP.retry = tr; kick();
      const r = await fetch(src, { ...(ac ? { signal: ac.signal } : {}), ...(tr ? { cache: 'force-cache' } : {}) });   // d325: a retry takes the browser's saved copy without asking GitHub first
      if (r.ok && r.body && r.body.getReader) {
        const len = +r.headers.get('content-length') || 0, rd = r.body.getReader(); let got = 0; const ps = [];
        const tot = Math.max(LOAD_MB[name] || 0, r.headers.get('content-encoding') ? 0 : len / 1e6);
        for (;;) { kick(); const { done, value } = await rd.read(); if (done) break; ps.push(value); got += value.length; set('dl', got / 1e6, tot); }
        parts = ps;
      } else if (r.ok) break;
    } catch (e) { parts = null; } finally { clearTimeout(wd); }   // (a failed count is no failure: the <script> below still loads it)
  }
  set('build', 0, 0); if (!pc) loadStep('script');
  if (parts) { const u = URL.createObjectURL(new Blob(parts, { type: 'text/javascript' })); parts = null; try { await loadScript(u); return; } catch (e) {} finally { URL.revokeObjectURL(u); } }
  await loadScript(src);
}
// d320 (まえ: 組み立て中で200秒): which part of 組み立て — the pill names it and View3D.loadLog keeps [step, s] for each
const LOAD_STEP = { script: 'データ展開', rig: '骨格', model: 'モデル', tex: '番号' };
function loadStep(st) { if (LOADP.step === st) return; LOADP.step = st; LOADP.log.push([st, +((performance.now() - LOADP.t0) / 1000).toFixed(1)]); }
function loadText() {
  const sec = ((performance.now() - LOADP.t0) / 1000).toFixed(1);
  const st = LOADP.step, stT = st === 'model' ? `モデル ${LOADP.glb}/9` : st === 'tex' ? `番号 ${LOADP.tex}/12` : LOAD_STEP[st];
  if (LOADP.stage === 'build' && stT) return `3D組み立て中（${stT}） ${sec}秒`;
  if (LOADP.stage === 'dl') return `3D読み込み中${LOADP.retry ? '（取り直し' + LOADP.retry + '）' : ''} ${LOADP.total ? Math.min(99, Math.round(LOADP.got / LOADP.total * 100)) + '%' : LOADP.got.toFixed(1) + 'MB'} ${sec}秒`;
  return `3D組み立て中… ${sec}秒`;
}
// d324: rig_rest.json and the 12 number textures are in hfgp3d-glb.js too (tools/embed_hfgp3d.py) — 組み立て asks the network for nothing
const ENV_LAMP = { k: 14, r: 4 };   // d384: floodlight brightness (×, linear HDR) and size (m) in the night reflections
const EMB = /(runtime\/rig_rest\.json|textures\/[a-z_]+_\d\.png|textures\/racer_real_[a-z]+_[a-z]+_[12]k\.(?:png|jpg)|liveries\/[a-z0-9_-]+\/[A-Za-z0-9_.-]+\.(?:json|png|jpe?g|webp))$/;   // d369: + the realistic racers' textures; d376: + the venue paint sheets
function embedded(url) { const E = window.HFGP3D_GLB, m = E && EMB.exec(String(url).split('?')[0]); return m && E[m[1]] || null; }
if (!window.fetch._p3d) {
  const _fetch = window.fetch;
  window.fetch = function (u, o) {
    const em = embedded(u instanceof Request ? u.url : u);
    const ext = em && (/\.(json|png|jpe?g|webp)$/.exec(String(u instanceof Request ? u.url : u).split('?')[0]) || [])[1];
    if (ext && (ext === 'json' || /\/liveries\//.test(String(u instanceof Request ? u.url : u)))) return Promise.resolve(new Response(Uint8Array.from(atob(em), c => c.charCodeAt(0)), { headers: { 'content-type': ext === 'json' ? 'application/json' : 'image/' + (ext === 'jpg' ? 'jpeg' : ext) } }));   // d376: livery images too
    return _fetch.call(this, u, o);
  };
  window.fetch._p3d = true;
}
const _loadAsync = GLTFLoader.prototype.loadAsync;
if (!GLTFLoader.prototype._p3d) {
  GLTFLoader.prototype._p3d = true;
  GLTFLoader.prototype.loadAsync = function (url, onProgress) {
    const E = window.HFGP3D_GLB, key = E && Object.keys(E).find(k => String(url).endsWith(k));
    if (!key) return _loadAsync.call(this, url, onProgress);
    const cnt = LOADP.stage === 'build' && /^mobile\//.test(key); if (cnt) loadStep('model');
    const raw = atob(E[key]), bytes = new Uint8Array(raw.length); for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
    return this.parseAsync(bytes.buffer, new URL('.', url).href).then(g => { if (cnt) LOADP.glb++; return g; });
  };
  // d320: count the number-plate textures while the phone set is put together
  const _texLoad = THREE.TextureLoader.prototype.load;
  THREE.TextureLoader.prototype.load = function (url, onLoad, onProg, onErr) {
    const em = embedded(url); if (em) url = 'data:image/' + (/\.jpg$/.test(String(url).split('?')[0]) ? 'jpeg' : 'png') + ';base64,' + em;   // d324: the number textures come in hfgp3d-glb.js
    if (LOADP.stage !== 'build') return _texLoad.call(this, url, onLoad, onProg, onErr);
    loadStep('tex'); return _texLoad.call(this, url, t => { LOADP.tex++; onLoad && onLoad(t); }, onProg, onErr);
  };
}

/* d286 上空 (まえの提案書 第2段階): what the 2D overhead shows on the water that the 3D water texture has not — the 1M / 2M
   names, スタート／ゴール, and at night the glowing guide lines (view.js drawNightGuides, painted once at TOPDECO.px px/m).
   One group, built with the world, shown in 上空 only. Looks only. */
const TOPDECO = { px: 4, blur: .6, mark: 1.8, start: 1.6, y: .08 };
function textPlane(txt, hM, font, col) {
  const c = document.createElement('canvas'), g = c.getContext('2d'), F = 64, f = `700 ${F}px ${font}`;
  g.font = f; const w = Math.ceil(g.measureText(txt).width) + 8; c.width = w; c.height = Math.ceil(F * 1.3);
  g.font = f; g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, w / 2, c.height / 2);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  const hh = hM * c.height / F, m = new THREE.Mesh(new THREE.PlaneGeometry(hh * w / c.height, hh), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, fog: false }));
  m.rotation.x = -Math.PI / 2; m.renderOrder = 4; return m;   // lying on the water, upright on screen (上空: screen up = −y)
}
function topDeco(t) {
  const grp = new THREE.Group(), D = TOPDECO; grp.visible = false;
  for (const m of COURSE.marks) { const p = textPlane(m.name, D.mark, '"Chakra Petch", sans-serif', 'rgba(233,245,242,.85)'); p.position.set(m.x, D.y, m.y - 2.6 - D.mark * .35); grp.add(p); }
  { const y = standY(0) - 2, p = textPlane('スタート／ゴール', D.start, '"Zen Kaku Gothic New", sans-serif', 'rgba(233,245,242,.6)'); p.position.set(slitXAt(y), D.y, y - D.start * .35); grp.add(p); }
  if (t === 'night' && typeof drawNightGuides === 'function') {
    const w = COURSE.xMax - COURSE.xMin, h = COURSE.yMax - COURSE.yMin, c = document.createElement('canvas'); c.width = Math.ceil(w * D.px); c.height = Math.ceil(h * D.px);
    const g = c.getContext('2d'); g.scale(D.px, D.px); g.translate(-COURSE.xMin, -COURSE.yMin);
    drawNightGuides(g, { blur: D.blur * D.px, marks: false });
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.onUpdate = () => { c.width = c.height = 1; };
    const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
    p.rotation.x = -Math.PI / 2; p.position.set((COURSE.xMin + COURSE.xMax) / 2, D.y * .5, (COURSE.yMin + COURSE.yMax) / 2); p.renderOrder = 2; grp.add(p);
  }
  return grp;
}

/* ---------- the water: one canvas texture painted once per venue / time of day ---------- */
function waterTexture(t) {
  const PX = Q.px, w = COURSE.xMax - COURSE.xMin, h = COURSE.yMax - COURSE.yMin;
  const c = document.createElement('canvas'); c.width = Math.ceil(w * PX); c.height = Math.ceil(h * PX);
  const g = c.getContext('2d'); g.scale(PX, PX); g.translate(-COURSE.xMin, -COURSE.yMin);
  const gr = g.createLinearGradient(0, COURSE.yMin, 0, COURSE.yMax);
  gr.addColorStop(0, '#245d65'); gr.addColorStop(.27, '#28747b'); gr.addColorStop(.66, '#185b69'); gr.addColorStop(1, '#103b4c');
  g.fillStyle = gr; g.fillRect(COURSE.xMin, COURSE.yMin, w, h);
  // the depth bands of the 2D game (d259): 10 m steps, darker toward the mark line, faint at dusk / night
  const K = DEPTH.k[t] || DEPTH.k.day;
  for (const side of [1, -1]) {
    const far = side > 0 ? COURSE.yMax : -COURSE.yMin, n = Math.ceil(far / DEPTH.step);
    for (let i = 0; i < n; i++) {
      g.fillStyle = depthCol(i, K);
      const y0 = i * DEPTH.step, y1 = Math.min(far, (i + 1) * DEPTH.step), top = side > 0 ? y0 : -y1, hh = y1 - y0;
      const N = 20;
      for (let k = 0; k < N; k++) { g.globalAlpha = (k + .5) / N; const d = DEPTH.fade * k / N, ww = DEPTH.fade / N; g.fillRect(-MK + d, top, ww, hh); g.fillRect(MK - d - ww, top, ww, hh); }
      g.globalAlpha = 1; g.fillRect(-MK + DEPTH.fade, top, 2 * MK - 2 * DEPTH.fade, hh);
    }
  }
  // ripples tied to the water: what tells you how fast you go
  let s = 12345; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  g.lineCap = 'round';
  for (let i = 0; i < w * h / Q.ripDiv; i++) {
    const x = COURSE.xMin + rnd() * w, y = COURSE.yMin + rnd() * h, L = .5 + rnd() * 1.4, dark = rnd() < .55;
    g.strokeStyle = dark ? 'rgba(3,32,43,.22)' : 'rgba(186,231,222,.16)'; g.lineWidth = dark ? .16 : .09;
    g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + L / 2, y - .18, x + L, y); g.stroke();
  }
  // start line, the line through each mark, the dashed line 20 m before each mark (as in 2D)
  g.setLineDash([1.2, 1]); g.strokeStyle = 'rgba(233,245,242,.6)'; g.lineWidth = .3;
  g.beginPath(); g.moveTo(slitXAt(6), 6); g.lineTo(slitXAt(standY(0)), standY(0)); g.stroke();
  g.setLineDash([.8, 1.4]); g.strokeStyle = 'rgba(233,245,242,.2)'; g.lineWidth = .2;
  for (const m of COURSE.marks) { g.beginPath(); g.arc(m.x, m.y, 11, 0, Math.PI * 2); g.stroke(); }
  g.setLineDash([]); g.strokeStyle = 'rgba(233,245,242,.16)';
  for (const m of COURSE.marks) { g.beginPath(); g.moveTo(m.x, backY(m.x)); g.lineTo(m.x, standY(m.x)); g.stroke(); }
  g.setLineDash([1, 1]); g.strokeStyle = 'rgba(233,245,242,.22)';
  g.beginPath(); g.moveTo(MK - 20, 0); g.lineTo(MK - 20, standY(MK - 20)); g.stroke();
  g.beginPath(); g.moveTo(-MK + 20, backY(-MK + 20)); g.lineTo(-MK + 20, 0); g.stroke();
  const tex = new THREE.CanvasTexture(c); tex.flipY = false; tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.min(Q.aniso, renderer.capabilities.getMaxAnisotropy()); tex.generateMipmaps = true; tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.onUpdate = () => { c.width = c.height = 1; };   // once on the GPU, let the painted canvas go
  return tex;
}


/* ---------- 遠景 (まえ: 背景を入れて): a sky dome and one painted skyline wrapped round the course — two meshes, no fog ---------- */
const FAR = {
  sky: { day: ['#5f9fd6', '#b9d8ea', '#dfe9e6'], evening: ['#3d4e86', '#e48a5c', '#f6c08a'], night: ['#02040c', '#0a1430', '#18203a'] },
  // [colour far, colour near] of the silhouettes, the haze at their foot
  ink: { day: ['#9db3c3', '#6f8496', '#c9dbe2'], evening: ['#8a6f86', '#4d3f55', '#e2a07c'], night: ['#151b2e', '#0b0f1c', '#141b33'] },
};
// d303 季節の空 (まえ): the day sky by season — 春 hazy, 夏 deep blue, 秋 clear and high, 冬 pale
const SKY_SEASON = { spring: ['#6aa3d4', '#c4dbe8', '#e9ede4'], summer: ['#3a7fcf', '#a9d0ec', '#dde9ea'], autumn: ['#4a8fd8', '#b3d6ee', '#e0ebee'], winter: ['#7fa9cf', '#c6d9e6', '#e4e9ea'] };
function skyDome(t) {
  const [top, mid, low] = (t === 'day' && SKY_SEASON[skySeason]) || FAR.sky[t] || FAR.sky.day, geo = new THREE.SphereGeometry(1200, 24, 16), pos = geo.attributes.position, col = [];
  const cT = new THREE.Color(top), cM = new THREE.Color(mid), cL = new THREE.Color(low), c = new THREE.Color();
  // d422 夕焼け (まえ: 夕陽を特に綺麗に): the evening sky glows round the sun's azimuth — gold at the horizon under the sun, a wide
  // orange band, rose and violet above and on the far side (EVE3.glow), instead of one colour all round
  const eve = t === 'evening', saz = Math.atan2(SUN_OFF.z, SUN_OFF.x), cG = new THREE.Color(EVE3.gold), cO = new THREE.Color(EVE3.orange), cR = new THREE.Color(EVE3.rose), cV = new THREE.Color(EVE3.violet), cA = new THREE.Color(EVE3.anti);
  for (let i = 0; i < pos.count; i++) { const h = pos.getY(i) / 1200; if (h < 0) c.copy(cL); else if (h < .18) c.lerpColors(cL, cM, h / .18); else c.lerpColors(cM, cT, Math.min(1, (h - .18) / .6));
    if (eve) { const k = (Math.cos(Math.atan2(pos.getZ(i), pos.getX(i)) - saz) + 1) / 2, hh = Math.max(0, h);   // 1 toward the sun, 0 away
      const band = Math.exp(-hh * hh / (.012 + .05 * k * k)), sunGlow = Math.pow(k, 6) * Math.exp(-hh / .09);
      c.lerp(cV, Math.min(1, hh * 1.6) * .55).lerp(k > .5 ? cO : cA, band * (k > .5 ? .55 + .45 * k : .45)).lerp(cR, band * (1 - band) * .6 * k).lerp(cG, sunGlow * .9); }
    col.push(c.r, c.g, c.b); }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false, depthWrite: false }));
  m.renderOrder = -2; return m;
}
function skylineTexture(t, venue) {
  const W = Q.sky, H = Q.sky / 8, c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d'), [far, near, haze] = FAR.ink[t] || FAR.ink.day, k = H / 512;
  let sd = venue === 'suminoe' ? 777 : 4242; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  const base = H * .86;   // the ground line
  if (venue === 'suminoe') {
    // 街: two rows of blocks and towers, the far row paler; lit windows at night / dusk
    for (const [row, col, hMin, hMax, wMin, wMax] of [[0, far, 40, 190, 18, 70], [1, near, 20, 110, 24, 90]]) {
      let x = 0;
      while (x < W) {
        const w = (wMin + rnd() * (wMax - wMin)) * k, h = (hMin + Math.pow(rnd(), 2.2) * (hMax - hMin)) * k;
        g.fillStyle = col; g.fillRect(x, base - h, w, h + 2);
        if (rnd() < .12) g.fillRect(x + w * .4, base - h - 18 * k, 2 * k, 18 * k);   // antenna
        if (t !== 'day') { g.fillStyle = t === 'night' ? 'rgba(255,214,140,.75)' : 'rgba(255,220,170,.35)';
          for (let wy = base - h + 6 * k; wy < base - 6 * k; wy += 7 * k) for (let wx = x + 3 * k; wx < x + w - 3 * k; wx += 6 * k) if (rnd() < (row ? .22 : .14)) g.fillRect(wx, wy, 2.4 * k, 2.6 * k); }
        x += w + (rnd() < .3 ? rnd() * 20 * k : 0);
      }
    }
  } else {
    // 練習コース: hills far off, a line of trees nearer
    for (const [col, amp, y0, f] of [[far, 120, 60, .004], [near, 60, 25, .011]]) {
      g.fillStyle = col; g.beginPath(); g.moveTo(0, base);
      const ph = rnd() * 9, ph2 = rnd() * 9;
      for (let x = 0; x <= W; x += 4) { const u = x / W * Math.PI * 2;   // periodic, so the ends meet
        const y = base - (y0 + amp * k * (.5 + .3 * Math.sin(u * Math.round(W * f / 6) + ph) + .2 * Math.sin(u * Math.round(W * f / 2.3) + ph2))) * k; g.lineTo(x, y); }
      g.lineTo(W, base); g.closePath(); g.fill();
    }
    g.fillStyle = near; for (let x = 0; x < W; x += 3 * k) { const h = (8 + rnd() * 14) * k; g.beginPath(); g.ellipse(x, base - h / 2, 5 * k, h / 2 + 2, 0, 0, Math.PI * 2); g.fill(); }
  }
  // haze at the foot, so the silhouettes sit in the distance
  const hz = g.createLinearGradient(0, base - 60 * k, 0, H); hz.addColorStop(0, 'rgba(0,0,0,0)'); hz.addColorStop(.55, haze); hz.addColorStop(1, haze);
  g.fillStyle = hz; g.fillRect(0, base - 60 * k, W, H - base + 60 * k);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.wrapS = THREE.RepeatWrapping; tex.repeat.set(2, 1);
  tex.onUpdate = () => { c.width = c.height = 1; };
  return tex;
}
function skyline(t, venue) {
  const R = 820, Hm = 170, geo = new THREE.CylinderGeometry(R, R, Hm, 96, 1, true);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: skylineTexture(t, venue), transparent: true, side: THREE.BackSide, fog: false, depthWrite: false }));
  m.position.set((COURSE.xMin + COURSE.xMax) / 2, Hm / 2 - Hm * .14 - 4, (COURSE.yMin + COURSE.yMax) / 2); m.renderOrder = -1; return m;
}

const TOD = {
  day: { sky: 0x9fc9e6, fog: 0xb4d3e4, hemi: [0xdfefff, 0x2a4a58, 1.5], sun: [0xffffff, 2.2], water: 0xffffff, ground: 0x7d8a7a },
  evening: { sky: 0xe7a46f, fog: 0xd9946e, hemi: [0xffc8a0, 0x3a3048, 1.1], sun: [0xff9c58, 2.0], water: 0xe8b898, ground: 0x6c625a },   // d422 a touch warmer, the sun redder
  night: { sky: 0x070b1c, fog: 0x0a1026, hemi: [0x8090c0, 0x101420, 0.55], sun: [0xfff2d6, 0.9], water: 0x6d7f9a, ground: 0x23262e },
};

const NIGHT3 = { waterGlow: .55, halo: .55, haloM: 16 };
const TOP3 = { fov: 4, ring: [1.7, 2.25], ringY: .06 };   // d283 上空（テスト）: a lane-colour ring under each boat (from above every hull looks white)
const topRings = new Map();
function topRing(no) {
  let r = topRings.get(no); if (r) return r;
  r = new THREE.Mesh(new THREE.RingGeometry(TOP3.ring[0], TOP3.ring[1], 32), new THREE.MeshBasicMaterial({ color: LANE_COLORS[(no - 1) % 6] || '#fff', transparent: true, opacity: .9, depthWrite: false, fog: false }));
  r.rotation.x = -Math.PI / 2; r.renderOrder = 3; scene.add(r); topRings.set(no, r); return r;
}
let fogKeep = null;
let haloT = null;
function haloTex() {
  if (haloT) return haloT;
  const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.18, 'rgba(255,255,255,.55)'); gr.addColorStop(.5, 'rgba(255,255,255,.12)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64); haloT = new THREE.CanvasTexture(c); return haloT;
}

/* ---------- d279 反射水面 (PC): the scene mirrored in the water plane, drawn half size into a texture each frame and laid on
   the shaded water with a little ripple distortion and more of it at a glancing angle (as three's Reflector does) ---------- */
let refl = null;
function reflectOn(water) {
  const m = water.material;
  if (!refl || !refl.rt) refl = { rt: new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType }), cam: new THREE.PerspectiveCamera(), tm: new THREE.Matrix4() };
  refl.mesh = water;
  m.onBeforeCompile = sh => {
    sh.uniforms.tRefl = { value: refl.rt.texture }; sh.uniforms.reflTm = { value: refl.tm }; sh.uniforms.reflK = { value: GFX.refl.k }; sh.uniforms.reflD = { value: GFX.refl.distort };
    sh.vertexShader = 'uniform mat4 reflTm; varying vec4 vReflUv;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vReflUv = reflTm * vec4(position, 1.0);');
    sh.fragmentShader = 'uniform sampler2D tRefl; uniform float reflK; uniform float reflD; varying vec4 vReflUv;\n' + sh.fragmentShader.replace('#include <opaque_fragment>',
      '#include <opaque_fragment>\n { vec2 ruv = vReflUv.xy / vReflUv.w + normal.xy * reflD; vec3 rc = texture2D(tRefl, ruv).rgb;\n' +
      '   float fr = reflK * (0.18 + 0.82 * pow(1.0 - clamp(abs(dot(normalize(vViewPosition), normal)), 0.0, 1.0), 3.0));\n' +
      '   gl_FragColor.rgb = mix(gl_FragColor.rgb, rc, fr); }');
  };
  m.customProgramCacheKey = () => 'hfgp-refl';
  m.needsUpdate = true;
}
const _rv = { n: new THREE.Vector3(0, 1, 0), cp: new THREE.Vector3(), view: new THREE.Vector3(), look: new THREE.Vector3(), tgt: new THREE.Vector3(), rot: new THREE.Matrix4(), plane: new THREE.Plane(), clip: new THREE.Vector4(), q: new THREE.Vector4() };
function renderReflection(w, h) {
  if (!refl || !refl.mesh || !refl.mesh.parent) return;
  const R = refl, V = _rv, c = camera, vc = R.cam;
  const W = Math.max(4, Math.round(w * GFX.refl.scale)), H = Math.max(4, Math.round(h * GFX.refl.scale));
  if (R.rt.width !== W || R.rt.height !== H) R.rt.setSize(W, H);
  V.cp.setFromMatrixPosition(c.matrixWorld);
  if (V.cp.y <= 0.05) return;
  V.view.copy(V.cp).negate().reflect(V.n).negate();   // camera mirrored in the plane y = 0
  V.rot.extractRotation(c.matrixWorld);
  V.look.set(0, 0, -1).applyMatrix4(V.rot).add(V.cp);
  V.tgt.copy(V.look).negate().reflect(V.n).negate();
  vc.position.copy(V.view); vc.up.set(0, 1, 0).applyMatrix4(V.rot).reflect(V.n); vc.lookAt(V.tgt);
  vc.far = c.far; vc.updateMatrixWorld(); vc.projectionMatrix.copy(c.projectionMatrix);
  R.tm.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1); R.tm.multiply(vc.projectionMatrix).multiply(vc.matrixWorldInverse);
  // oblique near plane: nothing below the water gets into the mirror
  V.plane.setFromNormalAndCoplanarPoint(V.n, new THREE.Vector3()).applyMatrix4(vc.matrixWorldInverse);
  V.clip.set(V.plane.normal.x, V.plane.normal.y, V.plane.normal.z, V.plane.constant);
  const P = vc.projectionMatrix.elements;
  V.q.set((Math.sign(V.clip.x) + P[8]) / P[0], (Math.sign(V.clip.y) + P[9]) / P[5], -1, (1 + P[10]) / P[14]);
  V.clip.multiplyScalar(2 / V.clip.dot(V.q));
  P[2] = V.clip.x; P[6] = V.clip.y; P[10] = V.clip.z + 1 - .003; P[14] = V.clip.w;
  const hide = [R.mesh, wakeMesh, wrMesh, swellFx.mesh, WX3.rain, spray3 && spray3.pts, wallMesh, glare.path, sky3.path, swell.mesh, ...(world ? world.noRefl : [])].filter(Boolean), was = hide.map(o => o.visible);
  hide.forEach(o => { o.visible = false; });
  const sh = renderer.shadowMap.autoUpdate; renderer.shadowMap.autoUpdate = false;
  renderer.setRenderTarget(R.rt); renderer.clear(); renderer.render(scene, vc); renderer.setRenderTarget(null);
  renderer.shadowMap.autoUpdate = sh;
  hide.forEach((o, i) => { o.visible = was[i]; });
}
/* ---------- course: water, banks, stand, marks, booms, the aerial wires ---------- */
function shapeXY(pts) { const s = new THREE.Shape(); pts.forEach(([x, y], i) => i ? s.lineTo(x, y) : s.moveTo(x, y)); s.closePath(); return s; }
const flat = (geo, h) => { geo.rotateX(Math.PI / 2); geo.translate(0, h, 0); return geo; };   // shape (x, y) → world (x, h, y)
// d422 the quay strip round the water: the outline pushed out w m along its own normals (mitre clamped)
function quayRing(pts, w) {
  const n = pts.length, ccw = pts.reduce((a, [x, y], i) => { const [x2, y2] = pts[(i + 1) % n]; return a + x * y2 - x2 * y; }, 0) > 0 ? 1 : -1;
  return pts.map(([x, y], i) => { const [xa, ya] = pts[(i + n - 1) % n], [xb, yb] = pts[(i + 1) % n];
    const n1 = [ (y - ya), -(x - xa) ], n2 = [ (yb - y), -(xb - x) ], l1 = Math.hypot(...n1) || 1, l2 = Math.hypot(...n2) || 1;
    let nx = n1[0] / l1 + n2[0] / l2, ny = n1[1] / l1 + n2[1] / l2; const l = Math.hypot(nx, ny) || 1; nx /= l; ny /= l;
    const k = Math.min(2, 1 / Math.max(.5, (nx * n1[0] + ny * n1[1]) / l1));
    return [x + ccw * nx * w * k, y + ccw * ny * w * k]; });
}
// d422 地図データ © OpenStreetMap contributors (ODbL): a small line at the corner while the real-map town is on screen
let creditEl = null, creditTxt = '';
function osmCredit(t) { creditTxt = t || ''; if (!creditEl) { creditEl = document.createElement('div'); creditEl.id = 'osmCredit';
  creditEl.style.cssText = 'position:fixed;left:6px;bottom:4px;z-index:5;font:10px/1.2 sans-serif;color:rgba(255,255,255,.75);text-shadow:0 0 2px #000;pointer-events:none;display:none'; document.body.appendChild(creditEl); }
  creditEl.textContent = creditTxt; syncCredit(); }
function syncCredit() { if (!creditEl) return; const on = !!creditTxt && canvas && canvas.style.display === 'block' ? '' : 'none'; if (creditEl.style.display !== on) creditEl.style.display = on; }
function buildWorld() {
  if (!SUN_OFF.hold) Object.assign(SUN_OFF, SUN_BY_VENUE[VENUE.id] || SUN_DEF);   // d422 (hold: a check shot keeps its own)
  if (world) { scene.remove(world.g); world.g.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) [].concat(o.material).forEach(m => { if (m.map) m.map.dispose(); m.dispose(); }); }); }
  const g = new THREE.Group(), T = TOD[tod] || TOD.day, out = VENUE_OUTLINE.slice();
  // water
  const wGeo = flat(new THREE.ShapeGeometry(shapeXY(out)), 0), pos = wGeo.attributes.position, uv = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) { uv[i * 2] = (pos.getX(i) - COURSE.xMin) / (COURSE.xMax - COURSE.xMin); uv[i * 2 + 1] = (pos.getZ(i) - COURSE.yMin) / (COURSE.yMax - COURSE.yMin); }
  wGeo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  const wMode = waterNow(), HQ = wMode !== 'simple';
  const water = new THREE.Mesh(wGeo, HQ
    ? new THREE.MeshStandardMaterial({ map: waterTexture(tod), color: new THREE.Color(T.water).multiplyScalar(.62), roughness: .5, metalness: 0, normalMap: rippleNormals(), normalScale: new THREE.Vector2(.22, .22), envMapIntensity: tod === 'night' ? .2 : .42, side: THREE.DoubleSide })
    : new THREE.MeshBasicMaterial({ map: waterTexture(tod), color: T.water, side: THREE.DoubleSide }));
  // d275 (まえ: PCの夜は水面が真っ黒): HQ water is lit only by the weak night lights → give it the floodlit glow of the
  // phone (lite) water as its own light, so 夜 looks the same on PC and phone
  if (HQ && tod === 'night') { water.material.emissive = new THREE.Color(T.water); water.material.emissiveMap = water.material.map; water.material.emissiveIntensity = NIGHT3.waterGlow; }
  water.receiveShadow = HQ && Q.shadow > 0;
  if (wMode === 'reflect') reflectOn(water); else refl = null;
  g.add(water);
  // ground around the water, with the water cut out; the bank top is 1 m up
  // d422 海辺の場 (大村): the sea all round (2 m down) and only a quay strip of ground — the land is the real map (venue3d.js)
  const BANK = 1.0, scen = venueScenery(VENUE.id), sea = scen === 'seaside' && Q.venue > 0, R = sea ? 1500 : 900, ground = new THREE.Shape([new THREE.Vector2(-R, -R), new THREE.Vector2(R, -R), new THREE.Vector2(R, R), new THREE.Vector2(-R, R)]);
  ground.holes.push(new THREE.Path(out.map(([x, y]) => new THREE.Vector2(x, y))));
  if (sea) {
    g.add(new THREE.Mesh(flat(new THREE.ShapeGeometry(ground), -.15), new THREE.MeshLambertMaterial({ color: CITY3D.sea[tod] || CITY3D.sea.day, side: THREE.DoubleSide })));
    const qs = new THREE.Shape(quayRing(out, VENUE.water ? 7 : 45).map(([x, y]) => new THREE.Vector2(x, y))); qs.holes.push(new THREE.Path(out.map(([x, y]) => new THREE.Vector2(x, y))));
    g.add(new THREE.Mesh(flat(new THREE.ShapeGeometry(qs), BANK), new THREE.MeshLambertMaterial({ color: T.ground, side: THREE.DoubleSide })));
  } else g.add(new THREE.Mesh(flat(new THREE.ShapeGeometry(ground), BANK), new THREE.MeshLambertMaterial({ color: T.ground, side: THREE.DoubleSide })));
  // the bank walls
  const wp = [];
  for (let i = 0; i < out.length; i++) {
    const [x1, y1] = out[i], [x2, y2] = out[(i + 1) % out.length];
    wp.push(x1, -.4, y1, x2, -.4, y2, x2, BANK, y2, x1, -.4, y1, x2, BANK, y2, x1, BANK, y1);
  }
  const wallGeo = new THREE.BufferGeometry(); wallGeo.setAttribute('position', new THREE.Float32BufferAttribute(wp, 3)); wallGeo.computeVertexNormals();
  g.add(new THREE.Mesh(wallGeo, new THREE.MeshLambertMaterial({ color: tod === 'night' ? 0x3a3d44 : 0xc9c4b6, side: THREE.DoubleSide })));
  // a plain stand building behind the stand-side bank (x −130…110, as the replay app has it)
  // d280: スマホリッチ / PC get the replay's venue (js/venue3d.js) instead of this box stand
  const V3d = Q.venue > 0 && venueReady() ? buildVenue3d({ level: Q.venue, tod, urban: scen === 'urban', scenery: scen, venueId: VENUE.id, crowd: crowdNow, rebuild: () => { tod = ''; }, bank: BANK, standY, backY, course: COURSE, slitK: VENUE.slitK || 0, outline: out, poles: NIGHT_POLES }) : null;
  if (V3d) g.add(V3d.g);
  vision.mesh = V3d && V3d.screen; vision.key = ''; vision.at = 0;
  osmCredit(V3d && sea ? cityCredit(VENUE.id) : '');
  const stand = new THREE.Group(), sm = new THREE.MeshLambertMaterial({ color: tod === 'night' ? 0x4a4e5a : 0xd8d6cf }), glass = new THREE.MeshBasicMaterial({ color: tod === 'night' ? 0xffe3a0 : 0x5a7f96 });
  for (let x = -130; x < 110; x += 30) {
    const y = standY(x + 15) + 14, b = new THREE.Mesh(new THREE.BoxGeometry(30, 14, 18), sm); b.position.set(x + 15, BANK + 7, y + 9); stand.add(b);
    const w = new THREE.Mesh(new THREE.PlaneGeometry(27, 4), glass); w.position.set(x + 15, BANK + 9, y - .05); w.rotation.y = Math.PI; stand.add(w);
  }
  if (!V3d) g.add(stand);
  // 大時計: a dial on a post at the middle of the stand side
  const clk = new THREE.Group(), cy = standY(0) + 6;
  const post = new THREE.Mesh(new THREE.CylinderGeometry(.4, .4, 12, 8), new THREE.MeshLambertMaterial({ color: 0x777777 })); post.position.set(0, BANK + 6, cy); clk.add(post);
  // d291 (まえ: 大時計の針を実際のカウントに合わせて — 雰囲気): a painted face (12 marks, the green first second) and a hand that turns
  // with the start count like the HUD clock (one turn = CLOCK s, waiting at the top until the count starts)
  const face = document.createElement('canvas'); face.width = face.height = 256; { const f = face.getContext('2d'), R = 128;
    f.fillStyle = '#f4f4f0'; f.beginPath(); f.arc(R, R, R, 0, Math.PI * 2); f.fill();
    f.strokeStyle = '#2bb673'; f.lineWidth = 22; f.beginPath(); f.arc(R, R, R - 22, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 / CLOCK); f.stroke();
    f.strokeStyle = '#1b1b1b'; f.lineCap = 'round';
    for (let i = 0; i < 60; i++) { const a = i / 60 * Math.PI * 2, big = i % 5 === 0, r0 = R - (big ? 34 : 20), r1 = R - 8; f.lineWidth = big ? 7 : 2.5;
      f.beginPath(); f.moveTo(R + Math.sin(a) * r0, R - Math.cos(a) * r0); f.lineTo(R + Math.sin(a) * r1, R - Math.cos(a) * r1); f.stroke(); } }
  const faceTex = new THREE.CanvasTexture(face); faceTex.colorSpace = THREE.SRGBColorSpace;
  const dial = new THREE.Mesh(new THREE.CircleGeometry(4, 48), new THREE.MeshBasicMaterial({ map: faceTex })); dial.position.set(0, BANK + 14, cy - .5); dial.rotation.y = Math.PI; clk.add(dial);
  const hand = new THREE.Group(); hand.position.set(0, BANK + 14, cy - .62); hand.rotation.y = Math.PI;
  const hm = new THREE.MeshBasicMaterial({ color: 0xd92b2b });
  const bar = new THREE.Mesh(new THREE.PlaneGeometry(.26, 4.2), hm); bar.position.y = 1.5; hand.add(bar);
  const hub = new THREE.Mesh(new THREE.CircleGeometry(.36, 16), new THREE.MeshBasicMaterial({ color: 0x1b1b1b })); hub.position.z = .01; hand.add(hub);
  clk.add(hand);
  const ring = new THREE.Mesh(new THREE.RingGeometry(4, 4.5, 32), new THREE.MeshBasicMaterial({ color: 0x222222, side: THREE.DoubleSide })); ring.position.copy(dial.position); ring.rotation.y = Math.PI; clk.add(ring);
  g.add(clk);
  // turn marks (orange) and the float booms toward the centre
  world_marks.length = 0; const markMat = new THREE.MeshLambertMaterial({ vertexColors: true, emissive: tod === 'night' ? 0x2a1414 : 0x000000 });
  const bm = new THREE.MeshLambertMaterial({ color: 0xe8e2c8 });
  for (const o of OBSTACLES) {
    if (o.kind === 'mark') {   // d307 (まえ: 回る紅白うんこ): the real ターンマーク, 3 段のねじれ紅白, 径 1.1 m・高さ 0.95 m
      const m = new THREE.Mesh(markGeo(), markMat); m.position.set(o.x1, MARK3.base, o.y1); m.rotation.y = Math.random() * 6.28; g.add(m);
      world_marks.push({ m, x: o.x1, y: o.y1, w: -MARK3.idle, pil: markPillar(g, o.x1, o.y1), mo: typeof MARKMO !== 'undefined' ? MARKMO.st.find(s => s.id === (o.x1 >= 0 ? '1M' : '2M')) : null });
    } else if (o.kind === 'boom') {
      const L = Math.hypot(o.x2 - o.x1, o.y2 - o.y1), b = new THREE.Mesh(new THREE.CylinderGeometry(o.r, o.r, L, 8), bm);
      b.rotation.z = Math.PI / 2; b.position.set((o.x1 + o.x2) / 2, .12, (o.y1 + o.y2) / 2); g.add(b);
    }
  }
  boomLights(g);   // d338
  startLight(g);   // d567
  // 空中線 (distance marks): a wire over the home straight with flags, square to the stand like the start line
  const dm = new THREE.Group(); dm.name = 'dist';
  for (const [d, col] of DIST_MARKS) {
    const yTop = distTopY(-d) - 1, X = y => slitXAt(y) - d, H = 6, cm = new THREE.MeshBasicMaterial({ color: col, side: THREE.DoubleSide });
    for (const y of [2.2, yTop]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(.25, .25, H, 6), cm); p.position.set(X(y), H / 2, y); dm.add(p); }
    const wire = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(X(2.2), H, 2.2), new THREE.Vector3(X(yTop), H, yTop)]);
    dm.add(new THREE.Line(wire, new THREE.LineBasicMaterial({ color: 0xdddddd })));
    const fg = new THREE.BufferGeometry(); fg.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, -.45, 0, -1.1, 0, 0, 0, .45], 3));
    for (let y = 5; y < yTop - 1; y += 4.5) { const f = new THREE.Mesh(fg, cm); f.position.set(X(y), H, y); dm.add(f); }
  }
  g.add(dm);
  // night lights: bright poles round the course
  if (tod === 'night') {
    const pm = new THREE.MeshBasicMaterial({ color: 0xfff2d6 });
    // d279: a soft halo round each lamp (one additive sprite each, every 画質) — the lights glow instead of being dots
    const hm = new THREE.SpriteMaterial({ map: haloTex(), color: 0xffe6b8, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: NIGHT3.halo, fog: false });
    const lh = V3d && V3d.lampH || 18;   // d280: on the floodlight masts' lamps when the venue has them
    for (const [x, y] of NIGHT_POLES) { if (!V3d || !V3d.lampH) { const p = new THREE.Mesh(new THREE.SphereGeometry(1.2, 8, 6), pm); p.position.set(x, 18, y); g.add(p); }
      const h = new THREE.Sprite(hm); h.scale.setScalar(NIGHT3.haloM); h.position.set(x, lh, y); h.renderOrder = 4; g.add(h); }
  }
  scene.add(g);
  const dome = skyDome(tod), sky2 = skyline(tod, VENUE.id); g.add(dome); g.add(sky2);
  if (Q !== GFX.tiers.lite || HQ) {   // the sky (and skyline) reflected in the water and on the boats
    const envScene = new THREE.Scene(); envScene.add(skyDome(tod)); envScene.add(skyline(tod, VENUE.id));
    // d384 (replay side: 映えるのは映り込み — 夜は照明塔が船体に帯で映る): the floodlights as bright HDR points in the reflections
    if (tod === 'night') { const lm = new THREE.MeshBasicMaterial({ color: new THREE.Color(1, .93, .8).multiplyScalar(ENV_LAMP.k) }), lh = V3d && V3d.lampH || 18;
      for (const [x, y] of NIGHT_POLES) { const p = new THREE.Mesh(new THREE.SphereGeometry(ENV_LAMP.r, 10, 8), lm); p.position.set(x, lh, y); envScene.add(p); } }
    const pm = new THREE.PMREMGenerator(renderer), rt = pm.fromScene(envScene, 0.02, .1, 2500);
    if (scene.environment) scene.environment.dispose(); scene.environment = rt.texture; pm.dispose();
  }
  const deco = topDeco(tod); g.add(deco);   // d286
  world_clockHand = hand;   // d291
  world = { g, dist: dm, water, dome, sky2, deco, noRefl: V3d ? V3d.noRefl : [] }; WX3.key = '';
  swellBuild(water, g);   // d300
  scene.background = new THREE.Color(T.sky); scene.fog = new THREE.Fog(T.fog, 120, 520);
  hemi.color.set(T.hemi[0]); hemi.groundColor.set(T.hemi[1]); hemi.intensity = T.hemi[2]; sun.color.set(T.sun[0]); sun.intensity = T.sun[1];
}


/* ---------- 天気 (d271, まえ: 3D視点に天気の状態を反映、2Dみたいに): the same waterEnv the 2D view reads (6艇レースだけ) —
   雨: grey sky and fog drawn in, the light dimmed, rain streaks slanting with the wind; 風・波: the ripples drift downwind
   and stand up with the wind and the wave height ---------- */
const WX3 = { key: '', rain: null, wv: 0, ux: 0, uy: 0, wave: 0, n: 0, box: 36, top: 26, len: .9, fall: 9 };
function wxNow() { return fleet && waterEnv ? waterEnv : null; }
function wxApply() {
  const e = wxNow(), T = TOD[tod] || TOD.day, rain = !!(e && e.rain), key = e ? [e.rain ? 1 : 0, e.wx, e.wy, e.wave].join() : '-';
  WX3.wv = e ? Math.hypot(e.wx, e.wy) : 0; WX3.ux = WX3.wv > .3 ? e.wx / WX3.wv : 0; WX3.uy = WX3.wv > .3 ? e.wy / WX3.wv : 0; WX3.wave = e ? e.wave || 0 : 0;
  if (key === WX3.key) return; WX3.key = key;
  const g = rain ? (tod === 'night' ? .3 : .5) : 0, cloud = new THREE.Color(tod === 'night' ? 0x0e1216 : tod === 'evening' ? 0x8a7f7a : 0x8c969c);
  scene.background = new THREE.Color(T.sky).lerp(cloud, g);
  scene.fog = new THREE.Fog(new THREE.Color(T.fog).lerp(cloud, g), rain ? 50 : 120, rain ? 290 : 520);
  hemi.intensity = T.hemi[2] * (rain ? .78 : 1); sun.intensity = T.sun[1] * (rain ? .3 : 1);
  for (const m of [world.dome, world.sky2]) if (m && m.material) m.material.color.setScalar(rain ? (tod === 'night' ? .7 : .62) : 1);
  const wm = world.water && world.water.material;
  if (wm && wm.normalScale) { const k = .22 * (1 + Math.min(WX3.wv, 8) * .12 + Math.min(WX3.wave, 15) * .035); wm.normalScale.set(k, k); }
  if (rain && !WX3.rain) makeRain();
  if (WX3.rain) WX3.rain.visible = rain;
}
function makeRain() {
  const n = WX3.n = Q.rain, pos = new Float32Array(n * 6), seed = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { const h = k => { const v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); }; seed[i * 3] = h(1); seed[i * 3 + 1] = h(2); seed[i * 3 + 2] = h(3); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const m = new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ color: tod === 'night' ? 0x9aa8b8 : 0xd6e4ec, transparent: true, opacity: Q === GFX.tiers.lite ? .45 : .38, depthWrite: false }));
  m.frustumCulled = false; m.userData.seed = seed; scene.add(m); WX3.rain = m;
}
function stepRain() {   // streaks in a box round the camera, falling and blown with the wind (no dice: the race is untouched)
  const m = WX3.rain; if (!m || !m.visible) return;
  const p = m.geometry.attributes.position.array, sd = m.userData.seed, B = WX3.box, t = performance.now() / 1000, c = camera.position;
  const wx = WX3.ux * WX3.wv * .5, wz = WX3.uy * WX3.wv * .5, L = WX3.len;
  for (let i = 0; i < WX3.n; i++) {
    const sp = WX3.fall * (.85 + .3 * sd[i * 3 + 2]), y = WX3.top - ((sd[i * 3 + 1] * WX3.top + t * sp) % WX3.top);
    const fallT = (WX3.top - y) / sp;
    const W2 = 2 * B, x = c.x + ((sd[i * 3] * W2 + wx * fallT) % W2 + W2) % W2 - B, z = c.z + (((sd[(i * 7 % WX3.n) * 3 + 1]) * W2 + wz * fallT) % W2 + W2) % W2 - B;
    const j = i * 6, k = L / sp; p[j] = x; p[j + 1] = y; p[j + 2] = z; p[j + 3] = x + wx * k; p[j + 4] = y - L; p[j + 5] = z + wz * k;
  }
  m.geometry.attributes.position.needsUpdate = true;
}

/* ---------- PC: さざ波 (a tiling normal map that drifts) ---------- */
let rippleTex = null;
function rippleNormals() {
  if (rippleTex) return rippleTex;
  const N = 256, h = new Float32Array(N * N), c = document.createElement('canvas'); c.width = c.height = N;
  let sd = 99; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  const waves = []; for (let i = 0; i < 26; i++) { const kx = Math.round((rnd() - .5) * 24), ky = Math.round((rnd() - .5) * 14) || 1; waves.push([kx, ky, rnd() * 6.28, 1 / Math.hypot(kx, ky)]); }
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { let v = 0; for (const [kx, ky, ph, a] of waves) v += a * Math.sin((kx * x + ky * y) / N * 6.2832 + ph); h[y * N + x] = v; }
  const g = c.getContext('2d'), img = g.createImageData(N, N), H = (x, y) => h[((y + N) % N) * N + ((x + N) % N)];
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const dx = (H(x + 1, y) - H(x - 1, y)) * 2.2, dy = (H(x, y + 1) - H(x, y - 1)) * 2.2, l = Math.hypot(dx, dy, 1), o = (y * N + x) * 4;
    img.data[o] = (-dx / l * .5 + .5) * 255; img.data[o + 1] = (-dy / l * .5 + .5) * 255; img.data[o + 2] = (1 / l * .5 + .5) * 255; img.data[o + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  rippleTex = new THREE.CanvasTexture(c); rippleTex.wrapS = rippleTex.wrapT = THREE.RepeatWrapping;
  rippleTex.repeat.set((COURSE.xMax - COURSE.xMin) / 4.5, (COURSE.yMax - COURSE.yMin) / 4.5);   // one tile ≈ 4.5 m
  rippleTex.anisotropy = 8;
  return rippleTex;
}

/* ---------- PC: 飛沫 — particles thrown by the hull, from the same values the 2D game draws its spray from ----------
   ターンの外側 (splashK: flat hull = a tall wall, deep bank = a thin low sheet), 横すべり (slip), 艇尾 (rooster tail at speed),
   舳先 (bow wash), 着水 (landing slap). Looks only. */
const SPRAY = { max: 7000, g: 9.8, drag: 1.6 };   // (max: set from the 画質 when made)
/* d287 3D飛沫「派手」(まえ: 見た目は派手に、飛沫の中を突き抜けるくらいの水の壁、レーサー視点では浴びた跡): looks only. The rules stay
   those of the 標準 spray (flat hull = tall wall, deep bank = low thin sheet), only bigger: more and larger drops, a curtain of water
   (one strip per boat) off the outside of a turn, and on the レーサー view drops on the lens and a white-out through a wall. */
const FX = { key: 'honorGP.spray3d', on: false, pool: 2.5, n: 2.2, size: 1.5, up: 1.35,
  turn: { n: 2.4, up: 1.5, life: 1.6, out: .55 },   // d292 (まえ: ターン時はもっと高く多く、後続が被るくらい): the turn spray on top of n / up — it hangs over the line the boat turned on
  wall: { life: 1.5, h: 5.8, out: 1.5, lean: 2.6, minGap: .22, max: 1400, alpha: .62 },
  lens: { near: 1.3, max: 140, hitDrops: 7, slapDrops: 26, fog: .55,
    // d295 (まえ: 上から下でなく横へ、速さに応じて、ターンでは外側へ): the wind of the run pushes the drops out to the sides
    flow: { vRef: 22, side: 1.1, turn: .8, down: .10, resp: 5, small: .45, curve: 1.5, gain: 1.3 } } };   // d296 (まえ: もう少し速く、速度に合わせて勢いがつく)
try { FX.on = localStorage.getItem(FX.key) === 'big'; } catch (e) {}
const sprayMax = () => Q.spray * (FX.on ? FX.pool : 1);
// d307 ターンマーク: 実物は「赤と白のトンガリ帽子のようなブイ、3段、横幅110cm・高さ95cm」(boatrace.jp)。下の段は少し水に沈む。
// 紅白のねじれ縞 (8 本) が見えるので、回っているのが分かる。ゆっくり回り、艇が近くを通ると少し勢いがつく (見た目だけ)
const MARK3 = { R: .55, H: .95, base: -.18, stripes: 8, twist: 2.4, lobe: .07, tiers: [[0, .42, 1, .80], [.42, .72, .80, .55], [.72, 1, .55, 0]],
  idle: .5, kickR: 6, kick: .9, maxW: 3, damp: .35 };
const world_marks = [];
let markGeoCache = null;
function markGeo() {
  if (markGeoCache) return markGeoCache;
  const { R, H, stripes, twist, lobe, tiers } = MARK3, NS = 112, NH = 72, pos = [], col = [], idx = [];
  const red = new THREE.Color(0xd8202a).convertSRGBToLinear(), white = new THREE.Color(0xf6f4f0).convertSRGBToLinear(), c = new THREE.Color();
  const prof = u => {   // radius share at height share u: each 段 bulges out, the top one ends in a point
    for (const [u0, u1, r0, r1] of tiers) if (u <= u1 + 1e-9) {
      const k = (u - u0) / (u1 - u0), top = r1 === 0;
      return top ? r0 * Math.pow(1 - k, .9) * (1 + .25 * Math.sin(Math.PI * Math.min(1, k * 1.3))) : (r0 + (r1 - r0) * k) * (1 + .16 * Math.sin(Math.PI * k)) - .05 * Math.pow(k, 6);
    }
    return 0; };
  for (let j = 0; j <= NH; j++) {
    const u = j / NH, rr = R * prof(u);
    for (let i = 0; i <= NS; i++) {
      const th = i / NS * Math.PI * 2, tw = th + twist * u, ph = tw * stripes / 2;
      const r = rr * (1 + lobe * Math.cos(ph * 2) * Math.min(1, u * 6));
      pos.push(Math.cos(th) * r, H * u, Math.sin(th) * r);
      const s = Math.cos(ph); c.copy(red).lerp(white, Math.min(1, Math.max(0, .5 + s * 6)));
      col.push(c.r, c.g, c.b);
    }
  }
  let mx = 0; for (let i = 0; i < pos.length; i += 3) mx = Math.max(mx, Math.hypot(pos[i], pos[i + 2]));
  for (let i = 0; i < pos.length; i += 3) { pos[i] *= R / mx; pos[i + 2] *= R / mx; }   // the widest bulge is the 1.1 m (= the 当たり判定)
  for (let j = 0; j < NH; j++) for (let i = 0; i < NS; i++) { const a = j * (NS + 1) + i, b = a + NS + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx); g.computeVertexNormals(); return markGeoCache = g;
}
/* d337 (まえ: ターンマークがどこかわかりにくい、薄い光の柱みたいなので。夜だと小さくてどこか全然わからん、とくにタイムアタック):
   a faint column of light over each turn mark (設定 ターンマークの光の柱, あり by default), brighter at dusk and at night,
   fading upward, never thinner than a few pixels however far; and a soft glow on the water round its foot */
const PILLAR = { key: 'honorGP.markPillar', on: true, H: 45, R: .6, minK: .011, col: 0xffa060, colDay: 0xff7a30, op: { day: .34, evening: .5, night: .8 }, foot: 6 };   // (by day: plain see-through orange — added light vanishes in a bright sky)
try { PILLAR.on = localStorage.getItem(PILLAR.key) !== 'off'; } catch (e) {}
let pillarGeo = null, pillarMat = null;
function markPillar(g, x, y) {
  if (!pillarGeo) { pillarGeo = new THREE.CylinderGeometry(1, 1, 1, 20, 1, true); pillarGeo.translate(0, .5, 0); }
  if (!pillarMat) pillarMat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false,
    uniforms: { H: { value: PILLAR.H }, R: { value: PILLAR.R }, minK: { value: PILLAR.minK }, op: { value: .3 }, add: { value: 1 }, col: { value: new THREE.Color(PILLAR.col) } },
    vertexShader: `uniform float H, R, minK; varying float vH, vF;
      void main(){ vec4 c = modelMatrix * vec4(0., 0., 0., 1.); float d = distance(cameraPosition.xz, c.xz), r = max(R, d * minK);
        vec3 p = c.xyz + vec3(position.x * r, position.y * H, position.z * r); vH = position.y;
        vec2 n = normalize(position.xz), v = normalize(cameraPosition.xz - p.xz + 1e-4); vF = abs(dot(n, v));
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,
    fragmentShader: `uniform float op, add; uniform vec3 col; varying float vH, vF;
      void main(){ float a = op * pow(1. - vH, 1.7) * (.35 + .65 * vF * vF) * smoothstep(0., .03, vH); gl_FragColor = add > .5 ? vec4(col * a, a) : vec4(col, a); }` });
  const m = new THREE.Mesh(pillarGeo, pillarMat); m.position.set(x, 0, y); m.frustumCulled = false; m.renderOrder = 3; g.add(m);
  const f = new THREE.Mesh(new THREE.PlaneGeometry(PILLAR.foot, PILLAR.foot), new THREE.MeshBasicMaterial({ map: haloTex(), color: PILLAR.col, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: .3, fog: false }));
  f.rotation.x = -Math.PI / 2; f.position.set(x, .06, y); f.renderOrder = 2; g.add(f);
  return { m, f };
}
/* d338 (まえ: 消波装置も点滅してればガイドコースに。夜は暗めでコースを見失う): a lamp every 3 m on each 消波装置, at dusk and
   at night a light running along them toward the mark (like a runway's approach lights) over a dim steady glow; off by day;
   with the 光の柱 setting */
const BOOML = { step: 3, h: .75, size: 1.1, minPx: 3, col: 0xffd27a, speed: .8 };
let boomPts = null;
function boomLights(g) {
  const pos = [], kk = [];
  for (const o of OBSTACLES) if (o.kind === 'boom') {
    const L = Math.hypot(o.x2 - o.x1, o.y2 - o.y1), n = Math.max(2, Math.round(L / BOOML.step));
    for (let i = 0; i <= n; i++) { const f = i / n; pos.push(o.x1 + (o.x2 - o.x1) * f, BOOML.h, o.y1 + (o.y2 - o.y1) * f); kk.push(f); }   // (x1 is the mark end: k 0 at the mark)
  }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('k', new THREE.Float32BufferAttribute(kk, 1));
  const mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
    uniforms: { t: { value: 0 }, op: { value: 1 }, size: { value: BOOML.size }, minPx: { value: BOOML.minPx }, scale: { value: 400 }, col: { value: new THREE.Color(BOOML.col) } },
    vertexShader: `attribute float k; uniform float t, size, minPx, scale; varying float vI;
      void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * mv;
        float p = fract(k + t); vI = .3 + .9 * exp(-p * 9.);   // (the flash runs from the outer end to the mark)
        gl_PointSize = max(minPx, size * scale / -mv.z) * (.8 + .4 * vI); }`,
    fragmentShader: `uniform float op; uniform vec3 col; varying float vI;
      void main(){ vec2 d = gl_PointCoord - .5; float r = dot(d, d) * 4.; if (r > 1.) discard; float a = op * vI * (1. - r) * (1. - r); gl_FragColor = vec4(col * a, a); }` });
  boomPts = new THREE.Points(geo, mat); boomPts.frustumCulled = false; boomPts.renderOrder = 3; g.add(boomPts);
}
/* d567 (まえ 2026-12-30: ターンマークみたいに、はっきりとスタートラインが見えるように): a see-through curtain of light on the start
   line with a column at each end and a bright strip on the water, until the player's boat has crossed it (view.js
   startLineLit, 設定 スタートラインの光). It thins out right in front of the camera, so passing through it doesn't flash */
const STLIGHT = { H: 9, W: .6, R: .45, minK: .009, col: 0xff5ad8, colDay: 0xff1fb4, op: { day: .85, evening: .85, night: .8 } };   // (pink: no buoy, distance flag or lamp has it)
let stLight = null;
function startLight(g) {
  const y0 = 2.2, y1 = standY(0), grp = new THREE.Group(); grp.name = 'stlight';
  const U = { op: { value: .5 }, add: { value: 1 }, col: { value: new THREE.Color(STLIGHT.col) }, H: { value: STLIGHT.H } };
  const mk = frag => new THREE.ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: false, blending: THREE.AdditiveBlending,
    vertexShader: 'varying vec3 vP; varying vec2 vU; void main(){ vec4 p = modelMatrix * vec4(position, 1.); vP = p.xyz; vU = uv; gl_Position = projectionMatrix * viewMatrix * p; }',
    fragmentShader: `uniform float op, add, H; uniform vec3 col; varying vec3 vP; varying vec2 vU;
      void main(){ float d = distance(cameraPosition, vP), near = smoothstep(2., 14., d), h = vU.y * H, a; ${frag} a = clamp(a * op * near, 0., 1.); gl_FragColor = add > .5 ? vec4(col * a, a) : vec4(col, a); }` });
  const quad = (a, b, c, d, m, ro) => { const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute([...a, ...b, ...c, ...d], 3)); q.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 1], 2));
    q.setIndex([0, 1, 2, 0, 2, 3]); const me = new THREE.Mesh(q, m); me.frustumCulled = false; me.renderOrder = ro; grp.add(me); return me; };
  const up = [];   // (standing parts: not in the 上空 view, where the water only mirrors them)
  const xa = slitXAt(y0), xb = slitXAt(y1), w = STLIGHT.W, H = STLIGHT.H;
  const wall = mk('float t = max(.5, d * .009); a = .34 * pow(1. - vU.y, 1.1) * smoothstep(5., 32., d) + .66 * (1. - smoothstep(t * .6, t * 1.4, h));'), strip = mk('a = 1.5 * smoothstep(0., .25, vU.y) * smoothstep(1., .75, vU.y);');
  up.push(quad([xa, .05, y0], [xb, .05, y1], [xb, H, y1], [xa, H, y0], wall, 3));
  quad([xa - w, .07, y0], [xb - w, .07, y1], [xb + w, .07, y1], [xa + w, .07, y0], strip, 2);
  const pm = pillarMat.clone(); pm.uniforms.R.value = STLIGHT.R; pm.uniforms.minK.value = STLIGHT.minK; pm.uniforms.H.value = 30;
  for (const [x, y] of [[xa, y0], [xb, y1 - .6]]) { const m = new THREE.Mesh(pillarGeo, pm); m.position.set(x, 0, y); m.frustumCulled = false; m.renderOrder = 3; grp.add(m); up.push(m); }
  grp.visible = false; g.add(grp); stLight = { grp, up, U, mats: [wall, strip, pm], pm, day: null };
}
function startLightStep() {
  const L = stLight; if (!L) return;
  L.grp.visible = typeof startLineLit === 'function' && startLineLit(); if (!L.grp.visible) return;
  for (const m of L.up) m.visible = mode !== 'top';
  const day = tod !== 'night', op = STLIGHT.op[tod] || STLIGHT.op.day; L.U.op.value = op; L.pm.uniforms.op.value = op;
  if (L.day !== day) { L.day = day; const c = day ? STLIGHT.colDay : STLIGHT.col; for (const u of [L.U, L.pm.uniforms]) { u.add.value = day ? 0 : 1; u.col.value.set(c); }
    for (const m of L.mats) { m.blending = day ? THREE.NormalBlending : THREE.AdditiveBlending; m.needsUpdate = true; } }
}
function markStep(dt, rows) {
  startLightStep();
  if (boomPts) { const dark = tod === 'night' || tod === 'evening'; boomPts.visible = PILLAR.on && dark;
    if (dark) { const U = boomPts.material.uniforms; U.t.value = -time * BOOML.speed; U.op.value = tod === 'night' ? 1 : .7; U.scale.value = renderer ? renderer.getSize(new THREE.Vector2()).y * renderer.getPixelRatio() / 2 / Math.tan(camera.fov * Math.PI / 360) : 400; } }
  if (pillarMat) { const day = tod !== 'night' && tod !== 'evening', U = pillarMat.uniforms; U.op.value = PILLAR.op[tod] || PILLAR.op.day;
    if (U.add.value !== (day ? 0 : 1)) { U.add.value = day ? 0 : 1; U.col.value.set(day ? PILLAR.colDay : PILLAR.col); pillarMat.blending = day ? THREE.NormalBlending : THREE.AdditiveBlending; pillarMat.needsUpdate = true; } }
  for (const k of world_marks) {
    if (k.pil) { k.pil.m.visible = PILLAR.on; k.pil.f.visible = PILLAR.on; k.pil.f.material.opacity = (PILLAR.op[tod] || PILLAR.op.day) * .9; }
    // d372: the pose comes from the race (race.js MARKMO, the same numbers the video log records); log frame (x, y, z up) → three (x, up, y):
    // a mirror, so the quaternion's vector part flips sign; spin +x→+y is −Y here
    // in the in-game replay: the log's pose (rpvMarkPose → null for an old log without it: the old look-only spin below)
    const rp = typeof rpvMarkPose === 'function' ? rpvMarkPose(k.x >= 0 ? '1M' : '2M') : undefined, q = rp !== undefined ? rp : k.mo ? markPose(k.mo) : null;
    if (q) { k.m.position.set(k.x + q[0], MARK3.base + q[2], k.y + q[1]); k.m.quaternion.set(-q[3], -q[5], -q[4], q[6]); k.m.rotateY(-q[7]); continue; }
    k.m.position.set(k.x, MARK3.base, k.y); k.m.rotation.x = 0; k.m.rotation.z = 0;
    let push = 0;
    for (const row of rows) { const b = row.b, d = Math.hypot(b.x - k.x, b.y - k.y); if (d < MARK3.kickR) { const cr = (b.x - k.x) * Math.sin(b.a || 0) - (b.y - k.y) * Math.cos(b.a || 0); push += MARK3.kick * (1 - d / MARK3.kickR) * Math.min(1, (b.v || 0) / 20) * (cr > 0 ? 1 : -1); } }
    k.w = Math.max(-MARK3.maxW, Math.min(MARK3.maxW, k.w + push * dt * 2)); k.w += (-MARK3.idle - k.w) * Math.min(1, dt * MARK3.damp);   // d392 signed (as race.js MARKMO.dir)
    k.m.rotation.y -= k.w * dt;   // (spin +x→+y is −Y here)
  }
}
let world_clockHand = null;   // d291 the 大時計's hand (rebuilt with the world)
let spray3 = null; const landSeen = new WeakMap(); let lastGameT = null;
function makeSpray() {
  const n = SPRAY.max = sprayMax(), geo = new THREE.BufferGeometry();
  const P = new Float32Array(n * 3), S = new Float32Array(n), A = new Float32Array(n);
  geo.setAttribute('position', new THREE.BufferAttribute(P, 3).setUsage(THREE.DynamicDrawUsage));
  geo.setAttribute('size', new THREE.BufferAttribute(S, 1).setUsage(THREE.DynamicDrawUsage));
  geo.setAttribute('alpha', new THREE.BufferAttribute(A, 1).setUsage(THREE.DynamicDrawUsage));
  const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.45, 'rgba(255,255,255,.75)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  const mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false,
    uniforms: { map: { value: new THREE.CanvasTexture(c) }, scale: { value: 400 }, tint: { value: new THREE.Color(1, 1, 1) } },
    vertexShader: 'attribute float size; attribute float alpha; varying float vA; uniform float scale; void main(){ vA = alpha; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_PointSize = size * scale / -mv.z; gl_Position = projectionMatrix * mv; }',
    fragmentShader: 'uniform sampler2D map; uniform vec3 tint; varying float vA; void main(){ vec4 t = texture2D(map, gl_PointCoord); if (t.a * vA < 0.01) discard; gl_FragColor = vec4(tint, t.a * vA); }' });
  const pts = new THREE.Points(geo, mat); pts.frustumCulled = false; pts.renderOrder = 2; scene.add(pts);
  spray3 = { pts, P, S, A, who: new Uint8Array(n), vx: new Float32Array(n), vy: new Float32Array(n), vz: new Float32Array(n), life: new Float32Array(n), age: new Float32Array(n), size0: new Float32Array(n), a0: new Float32Array(n), n: 0, acc: new WeakMap() };
}
const boatIds = new WeakMap(); let boatIdN = 0; const boatId = b => { let k = boatIds.get(b); if (k === undefined) { k = boatIdN = boatIdN % 250 + 1; boatIds.set(b, k); } return k; };   // d287: whose drop (the lens ignores its own boat's)
let sd3 = 7; const r3 = () => (sd3 = (sd3 * 16807) % 2147483647) / 2147483647;
// one drop at the hull's local (lx forward, ly to the right), thrown with local velocity (vx forward, vy right, up)
const hullA = b => b.a + (typeof driftView3 === 'function' ? driftView3(b) || 0 : 0);   // d568 尻の流れ: the angle the hull is drawn at (view.js DRIFT_VIEW), looks only
function drop(b, lx, ly, vx, vy, up, size, life, alpha) {
  const S3 = spray3; if (S3.n >= SPRAY.max) return;
  const i = S3.n++; S3.who[i] = boatId(b); const ha = hullA(b), c = Math.cos(ha), s = Math.sin(ha), bvx = (b.v || 0) * c - (b.vl || 0) * s * 0, bvz = (b.v || 0) * s;
  S3.P[i * 3] = b.x + lx * c - ly * s; S3.P[i * 3 + 1] = .15 + fin(b.hop); S3.P[i * 3 + 2] = b.y + lx * s + ly * c;
  const U = FX.on ? FX.up : 1, Z = FX.on ? FX.size : 1;
  S3.vx[i] = (vx * c - vy * s) * U + bvx * .35; S3.vz[i] = (vx * s + vy * c) * U + bvz * .35; S3.vy[i] = up * U;
  S3.life[i] = life * (FX.on ? 1.15 : 1); S3.age[i] = 0; S3.size0[i] = size * Z; S3.a0[i] = Math.min(1, alpha * (FX.on ? 1.15 : 1));
}
// d418 事故モーション (まえ: 原因ごとに分けなくていいから事故モーションを。今はいきなり船底が見えてる) — looks only.
// 転覆: the hull digs in and rolls on over the way it was leaning (≈0.8 s), the rider goes in with it, then it floats
// upside down, low in the water. 落水: the rider is thrown off the outside, the boat rocks and runs on empty.
// Timed from the moment the 3D view first sees the boat gone; a jump (replay seek, view switched on later) lands on the end state.
const ACC3 = { rollT: .8, riderT: .32, hop: .35, nose: .28, sink: -.12, fallT: .3, fallHide: .25, rock: .3 };   // fallHide: the thrown rider goes out of sight before reaching the water — never drawn floating (まえ 2026-12-01: 実際の事故を思い起こさせてはいけない)
const accS = new WeakMap(), accSeen = new WeakMap();
const smooth01 = x => (x = lim(x, 0, 1), x * x * x * (x * (x * 6 - 15) + 10));
function accBurst(b, n, lx, side, up, off = 0) {
  if (!spray3) return;
  for (let i = 0; i < n; i++) { const sd = side || (i % 2 ? 1 : -1); drop(b, lx + (r3() - .5) * 2.4, sd * (off + .4 + r3() * .5), (r3() - .5) * 2, sd * (1 + r3() * 4), up * (.6 + r3()), .18 + r3() * .25, .5 + r3() * .5, .75); }
}
function accMotion(b, capsized, gone) {
  const last = accSeen.get(b); accSeen.set(b, time);
  if (!gone) { accS.delete(b); return null; }
  let st = accS.get(b);
  if (!st || time < st.t0 - .05) {
    const b0 = lim(fin(b.bank), -.65, .65) * V3.bank, side = Math.sign(b0) || Math.sign(fin(b.yaw)) || 1;
    const jumped = last == null || time - last > .3 || time < last - .05;
    const yw = Math.sign(fin(b.yaw)) || -side, ca = Math.cos(b.a), sa = Math.sin(b.a);   // 落水: off the outside of the turn
    st = { t0: jumped ? time - 30 : time, b0, side, fall: !!b.fallen, burst: jumped ? 3 : 0, ox: yw * sa, oy: -yw * ca, ly: -yw }; accS.set(b, st);
  }
  const u = time - st.t0;
  if (st.fall !== !!b.fallen) st.fall = !!b.fallen;
  if (!st.fall) {   // 転覆
    const k = smooth01(u / ACC3.rollT), lift = u < .55 ? Math.sin(Math.PI * u / .55) : 0;
    if (st.burst < 1 && u > .12) { st.burst = 1; accBurst(b, 50, .6, 0, 3.5); }
    if (st.burst < 2 && u > ACC3.rollT * .75) { st.burst = 2; accBurst(b, 70, 0, st.side, 2.5); }
    const settle = lim((u - ACC3.rollT) / 1.2, 0, 1);
    return { bank: st.b0 + (st.side * Math.PI - st.b0) * k + settle * .05 * Math.sin(time * 1.3), nose: ACC3.nose * lift - .05 * settle,
      hop: ACC3.hop * lift + settle * (ACC3.sink + .04 * Math.sin(time * 1.7)), roll: st.side, rider: u < ACC3.riderT };
  }
  // 落水: thrown off the outside of the lean
  const out = -st.side, e = Math.exp(-u * 1.6);
  if (st.burst < 1 && u > ACC3.fallHide) { st.burst = 1; accBurst(b, 45, -.6, st.ly, 2.2, 2.4); }
  const k = lim(u / ACC3.fallT, 0, 1);
  return { bank: st.b0 * Math.exp(-u * 3) + out * ACC3.rock * e * Math.sin(u * 7), nose: .1 * e * Math.sin(u * 5), hop: .03 * Math.sin(time * 1.9), roll: out, rider: u < ACC3.fallHide,
    throw: u < ACC3.fallHide ? [st.ox * 2.4 * k, .7 * Math.sin(Math.PI * k) - .5 * k * k, st.oy * 2.4 * k] : null };
}
// the rider flung off (落水): moved in world space from where the seat puts it; put back once the boat is not in an accident
const accV = new THREE.Vector3();
function accRider(a, cm) {
  for (const lv of a.levels) { const r = lv.racer; if (!r) continue;
    if (!r.userData.seat) r.userData.seat = r.position.clone();
    if (!(cm && cm.throw) || lv !== a.levels[a.lod]) { if (r.userData.thrown) { r.position.copy(r.userData.seat); r.userData.thrown = false; } continue; }
    r.position.copy(r.userData.seat); a.root.updateMatrixWorld(true); r.getWorldPosition(accV);
    accV.x += cm.throw[0]; accV.y += cm.throw[1]; accV.z += cm.throw[2]; r.parent.worldToLocal(accV); r.position.copy(accV); r.userData.thrown = true; }
}
const SPRAY_SW = { full: .25, n: .8, up: .6, bow: 2.5, bowUp: 1.8 };   // d311: at wakeBump ≥ full — turn spray ×1.8 drops, ×1.6 high; bow slap ×3.5, ×2.8 high
function emitFor(b, dt) {
  if (fin(b.cap) > 0 || b.fallen) return;
  const S3 = spray3; let acc = S3.acc.get(b) || 0;
  const v = fin(b.v), sk = lim((b.splashK || 0) / 1.2, 0, 1.4), yaw = fin(b.yaw), sl = lim((Math.abs(b.slip || 0) - .05) / .25, 0, 1);
  // d311 (まえ: 飛沫の高さ・強さにもうねりの影響): crossing wake or the left-over swell (both end up in wakeBump, logged for replays)
  // throws the turn spray higher and harder and slaps up more off the bow
  const rr = lim(fin(b.wakeBump) / SPRAY_SW.full, 0, 1), rUp = 1 + SPRAY_SW.up * rr;
  // how many drops this frame (per kind), carried over so a slow frame doesn't lose them
  const want = { turn: sk > .12 && v > 7 && Math.abs(yaw) > .2 ? 380 * sk * (FX.on ? FX.turn.n : 1) * (1 + SPRAY_SW.n * rr) : 0, slide: sl > 0 && v > 6 ? 260 * sl : 0,
    tail: v > 6 ? 120 * lim((v - 6) / 14, 0, 1) : 0, bow: v > 5 ? 70 * lim(v / 23, 0, 1) * (1 + SPRAY_SW.bow * rr) : 0 };
  acc += (want.turn + want.slide + want.tail + want.bow) * dt * (FX.on ? FX.n : 1);
  let n = Math.floor(acc); acc -= n; S3.acc.set(b, acc);
  const tot = want.turn + want.slide + want.tail + want.bow || 1;
  for (let k = 0; k < n; k++) {
    const pick = r3() * tot;
    if (pick < want.turn) {   // the outside of the turn: flat hull → a tall heavy wall, banked deep → a low thin sheet
      const side = -Math.sign(yaw), hgt = sk * sk, u = r3();
      const T = FX.on ? FX.turn : null;
      drop(b, .6 - u * 2.2, side * (.6 + r3() * .2), -1 - r3() * 2, side * (2 + 4.5 * sk * r3()) * (T ? T.out : 1) * (1 + .3 * rr), ((1 + 5.5 * hgt * (.5 + r3())) * (T ? T.up : 1) + (T ? 2.5 * sk * r3() : 0)) * rUp, .16 + .3 * sk * r3(), (.5 + .7 * hgt * r3()) * (T ? T.life : 1), .5 + .4 * Math.min(1, sk));
    } else if (pick < want.turn + want.slide) {   // skating sideways: a sheet off the side it slides toward
      const side = Math.sign(b.vl) || 1;
      drop(b, .9 - r3() * 2.4, side * .62, -r3(), side * (2 + 3 * sl * r3()), .8 + 2.4 * sl * r3(), .14 + .2 * sl * r3(), .45 + .4 * r3(), .55 * sl + .2);
    } else if (pick < want.turn + want.slide + want.tail) {   // rooster tail off the prop
      drop(b, -1.75, (r3() - .5) * .25, -1.5 - r3() * 2.5, (r3() - .5) * .8, 2.2 + r3() * 2.2 * lim(v / 20, 0, 1), .12 + r3() * .2, .55 + r3() * .35, .5);
    } else {   // bow wash, both sides
      const side = r3() < .5 ? -1 : 1;
      drop(b, .9 + r3() * .3, side * .45, -.5, side * (1 + r3() * 1.8) * (1 + .5 * rr), (.6 + r3() * 1.2) * (1 + SPRAY_SW.bowUp * rr), .08 + r3() * (.12 + .1 * rr), .3 + r3() * .25, .45);
    }
  }
  // 着水: the slap as it lands from a hop
  const la = fin(b.landAge, 9); if (la < .05 && fin(b.landV) > 1) {
    const key = Math.round((time - la) * 100); if (landSeen.get(b) !== key) { landSeen.set(b, key);
      const sp = lim(b.landV / 4, 0, 1); for (let i = 0; i < 70 * sp + 10; i++) { const side = i % 2 ? 1 : -1; drop(b, 1 - r3() * 3, side * .6, -r3(), side * (1.5 + r3() * 3.5 * sp), 1 + r3() * 2.5 * sp, .14 + r3() * .2, .4 + r3() * .4, .7); } }
  }
}
function stepSpray(rows, dt) {
  const S3 = spray3;
  for (const row of rows) emitFor(row.b, dt);
  let j = 0;
  for (let i = 0; i < S3.n; i++) {
    const age = S3.age[i] + dt; if (age >= S3.life[i]) continue;
    const dr = Math.exp(-SPRAY.drag * dt);
    const vx = S3.vx[i] * dr, vz = S3.vz[i] * dr, vy = S3.vy[i] - SPRAY.g * dt;
    let y = S3.P[i * 3 + 1] + vy * dt; if (y < 0) continue;   // back in the water
    const k = age / S3.life[i];
    if (j !== i) { S3.who[j] = S3.who[i]; S3.vx[j] = vx; S3.vz[j] = vz; S3.vy[j] = vy; S3.life[j] = S3.life[i]; S3.size0[j] = S3.size0[i]; S3.a0[j] = S3.a0[i]; }
    else { S3.vx[j] = vx; S3.vz[j] = vz; S3.vy[j] = vy; }
    S3.P[j * 3] = S3.P[i * 3] + vx * dt; S3.P[j * 3 + 1] = y; S3.P[j * 3 + 2] = S3.P[i * 3 + 2] + vz * dt;
    S3.age[j] = age; S3.S[j] = S3.size0[j] * (1 + 1.6 * k); S3.A[j] = S3.a0[j] * (1 - k) * (1 - k * .3);
    j++;
  }
  S3.n = j;
  const geo = S3.pts.geometry; geo.setDrawRange(0, j);
  for (const nm of ['position', 'size', 'alpha']) geo.attributes[nm].needsUpdate = true;
}

/* d287 水の壁 (派手): a curtain thrown off the outside of a turn — one strip per boat, from where the hull was over the last
   FX.wall.life s. It flies outward and up, then falls back; flat hull (splashK) = tall and thick, deep bank = low and thin. */
const wallS = new WeakMap(); let wallMesh = null;
function wallTexture() {
  const c = document.createElement('canvas'); c.width = 128; c.height = 128; const g = c.getContext('2d');
  let sd = 99; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 260; i++) {   // vertical streaks of water, thinning out toward the top
    const x = rnd() * 128, w = 1 + rnd() * 4, top = rnd() * 70, a = .25 + rnd() * .55;
    const gr = g.createLinearGradient(0, 128, 0, top); gr.addColorStop(0, `rgba(255,255,255,${a})`); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(x, top, w, 128 - top); g.fillRect(x - 128, top, w, 128 - top);
  }
  for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(255,255,255,${.3 + rnd() * .5})`; g.beginPath(); g.arc(rnd() * 128, rnd() * 60, .8 + rnd() * 2.2, 0, Math.PI * 2); g.fill(); }   // flung drops at the crest
  const t = new THREE.CanvasTexture(c); t.wrapS = THREE.RepeatWrapping; t.wrapT = THREE.ClampToEdgeWrapping; return t;
}
function makeWall() {
  const n = FX.wall.max, geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 6 * 3), 3).setUsage(THREE.DynamicDrawUsage));
  geo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 6 * 2), 2).setUsage(THREE.DynamicDrawUsage));
  geo.setAttribute('alpha', new THREE.BufferAttribute(new Float32Array(n * 6), 1).setUsage(THREE.DynamicDrawUsage));
  const mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide,
    uniforms: { map: { value: wallTexture() }, tint: { value: new THREE.Color(1, 1, 1) } },
    vertexShader: 'attribute float alpha; varying float vA; varying vec2 vUv; void main(){ vA = alpha; vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: 'uniform sampler2D map; uniform vec3 tint; varying float vA; varying vec2 vUv; void main(){ float a = texture2D(map, vUv).a * vA; if (a < .01) discard; gl_FragColor = vec4(tint, a); }' });
  wallMesh = new THREE.Mesh(geo, mat); wallMesh.frustumCulled = false; wallMesh.renderOrder = 2; scene.add(wallMesh);
}
// the strip's samples for one boat: where the outside of the hull was, how hard it was throwing water, which way
function wallFeed(b) {
  let L = wallS.get(b); if (!L) { L = []; wallS.set(b, L); }
  while (L.length && time - L[0].t > FX.wall.life) L.shift();
  if (L.length && L[L.length - 1].t > time + .02) L.length = 0;   // d452 (まえ: リプレイを巻き戻すと水の壁): samples from the future after a seek back — their negative age blew the curtain up into a giant wall
  if (fin(b.cap) > 0 || b.fallen) return L;
  const v = fin(b.v), sk = lim((b.splashK || 0) / 1.2, 0, 1.4), yaw = fin(b.yaw), sl = lim((Math.abs(b.slip || 0) - .05) / .25, 0, 1);
  // d311 (まえ: 飛沫の高さ・強さにもうねりの影響): crossing wake or the left-over swell (both end up in wakeBump, logged for replays)
  // throws the turn spray higher and harder and slaps up more off the bow
  const rr = lim(fin(b.wakeBump) / SPRAY_SW.full, 0, 1), rUp = 1 + SPRAY_SW.up * rr;
  const turn = sk > .12 && v > 7 && Math.abs(yaw) > .2 ? Math.min(1.3, sk * 1.5) * lim((v - 7) / 8, 0, 1) : 0, slide = sl > 0 && v > 6 ? sl * .5 : 0;
  const k = Math.max(turn, slide); if (k <= .02) { if (L.length && !L[L.length - 1].end) L.push({ ...L[L.length - 1], t: time, k: 0, end: true }); return L; }
  const side = turn >= slide ? -Math.sign(yaw) || 1 : Math.sign(b.vl) || 1, ha = hullA(b), c = Math.cos(ha), s = Math.sin(ha);
  const x = b.x - .3 * c - side * .7 * s, y = b.y - .3 * s + side * .7 * c, last = L[L.length - 1];
  if (last && !last.end && Math.hypot(x - last.x, y - last.y) < FX.wall.minGap) return L;
  L.push({ x, y, ox: -side * s, oy: side * c, k: Math.min(1.3, k), t: time, d: (last && !last.end ? last.d + Math.hypot(x - last.x, y - last.y) : 0) });
  return L;
}
function drawWalls(rows) {
  const W = FX.wall, P = wallMesh.geometry.attributes.position.array, UV = wallMesh.geometry.attributes.uv.array, A = wallMesh.geometry.attributes.alpha.array;
  let n = 0;
  const col = (q) => {   // the bottom and top of the curtain at one sample, now
    const age = Math.max(0, time - q.t), u = age / W.life, rise = Math.min(1, age / .12), out = W.out * age * (.6 + q.k * .6);
    const h = W.h * q.k * rise * (1 - u * u), lean = W.lean * q.k * rise;
    return { bx: q.x + q.ox * out, by: q.y + q.oy * out, tx: q.x + q.ox * (out + lean), ty: q.y + q.oy * (out + lean), h, a: W.alpha * (1 - u) * Math.min(1, q.k * 1.4) };
  };
  for (const row of rows) {
    const L = wallFeed(row.b);
    for (let i = 1; i < L.length && n < W.max; i++) {
      const p = L[i - 1], q = L[i]; if (p.end) continue;
      const a = col(p), c = col(q), o = n * 18, uo = n * 12, ao = n * 6;
      const V = [[a.bx, .05, a.by, p.d / 3, 0, a.a], [c.bx, .05, c.by, q.d / 3, 0, c.a], [c.tx, c.h, c.ty, q.d / 3, 1, c.a], [a.tx, a.h, a.ty, p.d / 3, 1, a.a]];
      const idx = [0, 1, 2, 0, 2, 3];
      for (let k2 = 0; k2 < 6; k2++) { const v = V[idx[k2]]; P[o + k2 * 3] = v[0]; P[o + k2 * 3 + 1] = v[1]; P[o + k2 * 3 + 2] = v[2]; UV[uo + k2 * 2] = v[3]; UV[uo + k2 * 2 + 1] = v[4]; A[ao + k2] = v[5]; }
      n++;
    }
  }
  const geo = wallMesh.geometry; geo.setDrawRange(0, n * 6);
  for (const nm of ['position', 'uv', 'alpha']) geo.attributes[nm].needsUpdate = true;
}
// is the camera inside a curtain right now? (the レーサー view runs through the one thrown by the boat ahead)
function wallAtCam(rows, cx, cy, cz) {
  let hit = 0;
  for (const row of rows) { const L = wallS.get(row.b); if (!L) continue;
    for (const q of L) { if (q.end) continue; const age = Math.max(0, time - q.t), u = age / FX.wall.life, out = FX.wall.out * age * (.6 + q.k * .6);
      const px = q.x + q.ox * (out + .5), py = q.y + q.oy * (out + .5), h = FX.wall.h * q.k * Math.min(1, age / .12) * (1 - u * u);
      const d = Math.hypot(cx - px, cz - py); if (d < 1.4 && cy < h + .3) hit = Math.max(hit, q.k * (1 - u) * (1 - d / 1.4)); } }
  return hit;
}

/* d287 レンズの水滴 (派手, レーサー view): drops land on the lens when it runs through spray, slide down and dry off; a thick wall
   gives a moment of white. A 2D canvas over the 3D one, drawn only while there is something on it. */
const lens = { cv: null, g: null, drops: [], fog: 0, w: 0, h: 0, slap: new WeakMap() };
function lensStep(dt, rows, me) {
  const on = FX.on && mode === 'racer' && !!spray3;
  if (!lens.cv) { lens.cv = document.createElement('canvas'); lens.cv.id = 'lens3d'; lens.cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;display:none'; canvas.after(lens.cv); lens.g = lens.cv.getContext('2d'); }
  if (!on) { if (lens.drops.length || lens.fog) { lens.drops.length = 0; lens.fog = 0; lens.g.clearRect(0, 0, lens.w, lens.h); } lens.cv.style.display = 'none'; return; }
  const w = innerWidth, h = innerHeight; if (lens.w !== w || lens.h !== h) { lens.cv.width = lens.w = w; lens.cv.height = lens.h = h; }
  const D = FX.lens, add = (n, x0, x1, y0, y1, big) => { for (let i = 0; i < n && lens.drops.length < D.max; i++) lens.drops.push({ x: w * (x0 + Math.random() * (x1 - x0)), y: h * (y0 + Math.random() * (y1 - y0)), r: (4 + Math.random() * (big ? 16 : 9)) * Math.min(w, h) / 700, age: 0, life: 1.6 + Math.random() * 2.2, vy: 0, vx: 0 }); };
  if (dt > 0) {
    // drops thrown near the lens
    const S3 = spray3, cp = camera.position, mine = boatId(me); let near = 0, side = 0;
    for (let i = 0; i < S3.n; i++) { if (S3.who[i] === mine) continue; const dx = S3.P[i * 3] - cp.x, dy = S3.P[i * 3 + 1] - cp.y, dz = S3.P[i * 3 + 2] - cp.z; if (dx * dx + dy * dy + dz * dz < D.near * D.near) { near++; side += dx * Math.cos(-me.a) - dz * Math.sin(-me.a) > 0 ? 1 : -1; } }
    if (near) { const cx = .5 + lim(side / near, -1, 1) * .25; add(Math.min(4, Math.ceil(near * dt * 6)), cx - .35, cx + .35, .05, .85, false); }
    // through a curtain: lots of drops and a moment of white
    const wall = wallAtCam(rows, cp.x, cp.y, cp.z);
    if (wall > .05) { add(Math.ceil(D.hitDrops * wall * dt * 60), 0, 1, 0, 1, true); lens.fog = Math.max(lens.fog, D.fog * Math.min(1, wall * 1.5)); }
    // own landing slap
    const la = fin(me.landAge, 9); if (la < .06 && fin(me.landV) > 1.5) { const key = Math.round((time - la) * 100); if (lens.slap.get(me) !== key) { lens.slap.set(me, key); add(Math.round(D.slapDrops * lim(me.landV / 4, 0, 1)), .1, .9, .45, 1, true); } }
    // d295: running forward the wind blows each drop out from the middle to its side, faster the faster the boat goes;
    // in a turn they all go to the outside of it; only near a stop do they run down. Big drops move more than small ones.
    const F = D.flow, spd = lim(fin(me.v) / F.vRef, 0, 1.4), da = lens.lastA == null ? 0 : ((me.a - lens.lastA + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
    lens.lastA = me.a; const yaw = lim(da / dt, -1.5, 1.5), u0 = Math.min(w, h) / 700;
    for (const d of lens.drops) {
      d.age += dt;
      const cx = (d.x - w / 2) / (w / 2), stick = d.r / u0 > 6 ? 1 : F.small;
      // d296: the push grows faster than the speed (curve), and a drop picks up pace the longer the wind has it (gain per s)
      const push = Math.pow(spd, F.curve) * (1 + d.age * F.gain);
      const tx = w * (Math.sign(cx || (Math.random() - .5)) * (.15 + .6 * Math.abs(cx)) * F.side - yaw * F.turn) * push * stick;   // turning right (a grows) → out to the left
      const ty = h * F.down * Math.max(0, 1 - spd * 2.5) * stick + (d.r / u0 > 6 ? (d.r / u0 - 6) * 2 * (1 - Math.min(1, spd * 2.5)) : 0);
      const k = Math.min(1, dt * F.resp); d.vx += (tx - d.vx) * k; d.vy += (ty - d.vy) * k;
      d.x += d.vx * dt; d.y += d.vy * dt;
    }
    lens.drops = lens.drops.filter(d => d.age < d.life && d.y < h + 40 && d.x > -40 && d.x < w + 40);
    lens.fog = Math.max(0, lens.fog - dt * 1.4);
  }
  const g = lens.g; g.clearRect(0, 0, w, h);
  if (!lens.drops.length && lens.fog <= 0) { lens.cv.style.display = 'none'; return; }
  lens.cv.style.display = 'block';
  if (lens.fog > 0) { g.fillStyle = `rgba(235,244,248,${lens.fog})`; g.fillRect(0, 0, w, h); }
  for (const d of lens.drops) {   // a clear drop: dark rim, a bright fleck where the light catches it
    const a = 1 - d.age / d.life, r = d.r;
    g.globalAlpha = Math.min(1, a * 1.4);
    const gr = g.createRadialGradient(d.x, d.y, r * .2, d.x, d.y, r);
    gr.addColorStop(0, 'rgba(255,255,255,.06)'); gr.addColorStop(.75, 'rgba(210,230,240,.16)'); gr.addColorStop(1, 'rgba(30,50,60,.35)');
    const sp = Math.hypot(d.vx, d.vy), st = Math.min(.9, sp / Math.max(1, lens.w) * 1.2);   // d295: drawn out along the way it runs
    g.fillStyle = gr; g.beginPath(); g.ellipse(d.x, d.y, r * (1 + st), r * .9 / (1 + st * .3), sp > 1 ? Math.atan2(d.vy, d.vx) : Math.PI / 2, 0, Math.PI * 2); g.fill();
    g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.arc(d.x - r * .35, d.y - r * .35, r * .18, 0, Math.PI * 2); g.fill();
  }
  g.globalAlpha = 1;
}

/* ---------- wakes: one dynamic mesh of quads (the core and the two spreading wave lines) ---------- */
let WMAX = 0;   // quads (from the 画質)
function makeWake() {
  WMAX = Q.wake;
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(WMAX * 6 * 3), 3).setUsage(THREE.DynamicDrawUsage));
  geo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(WMAX * 6 * 4), 4).setUsage(THREE.DynamicDrawUsage));
  wakeMesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, side: THREE.DoubleSide }));
  wakeMesh.frustumCulled = false; wakeMesh.renderOrder = 1; scene.add(wakeMesh);
}
function drawWakes(arrs) {
  const P = wakeMesh.geometry.attributes.position.array, C = wakeMesh.geometry.attributes.color.array;
  let n = 0;
  const quad = (ax, ay, bx, by, wa, wb, r, gg, bb, al1, al2) => {
    if (n >= WMAX) return;
    const dx = bx - ax, dy = by - ay, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
    const v = [ax + nx * wa, ay + ny * wa, ax - nx * wa, ay - ny * wa, bx - nx * wb, by - ny * wb, bx + nx * wb, by + ny * wb];
    const o = n * 18, c = n * 24, idx = [0, 1, 2, 0, 2, 3], al = [al1, al1, al2, al2];
    for (let k = 0; k < 6; k++) { const j = idx[k]; P[o + k * 3] = v[j * 2]; P[o + k * 3 + 1] = .04; P[o + k * 3 + 2] = v[j * 2 + 1]; C[c + k * 4] = r; C[c + k * 4 + 1] = gg; C[c + k * 4 + 2] = bb; C[c + k * 4 + 3] = al[j]; }
    n++;
  };
  for (const arr of arrs) {
    for (let i = 1; i < arr.length; i++) {
      const p = arr[i - 1], q = arr[i], ap = time - p.t, aq = time - q.t;
      if (ap < -.02 || aq < -.02) continue;   // d452: trail points from the future after a replay seek back
      if (aq > 3 || ap > 3.1) continue;
      const vf = Math.min(1, q.v / 10), A = x => Math.max(0, 1 - x / 3) * vf;
      quad(p.x, p.y, q.x, q.y, .3 + ap * .3, .3 + aq * .3, .85, .95, .95, .26 * A(ap), .26 * A(aq));   // white core
      for (const side of [-1, 1]) {
        const sp = ap * (1.4 + p.v * .12), sq = aq * (1.4 + q.v * .12);
        quad(p.x - Math.sin(p.a) * side * sp, p.y + Math.cos(p.a) * side * sp, q.x - Math.sin(q.a) * side * sq, q.y + Math.cos(q.a) * side * sq,
          .14 + ap * .12, .14 + aq * .12, .9, .97, .97, .38 * A(ap), .38 * A(aq));
      }
    }
  }
  wakeMesh.geometry.setDrawRange(0, n * 6);
  wakeMesh.geometry.attributes.position.needsUpdate = true; wakeMesh.geometry.attributes.color.needsUpdate = true;
}

/* ---------- d334 (まえ: 航跡をリアルに・選択式。引き波の影響が見た目でわかるように、今は白線): 3D航跡 リアル ----------
   The wake drawn from the same numbers the race uses (race.js wakeAt): the trough right behind the boat (WAKE.width) and the two
   wave lines spreading at age × (1.4 + v × 0.12), each as a ridge — a light outer face, a foamy crest, a dark back — as strong
   as the hit a boat would take there now (turn wakes big and lasting, straight ones low; なにわ 2M longer). Behind the boat the
   prop wash: broken white foam that dies in ~1.5 s. And the left-over うねり the race keeps (race.js swellG: wakes over 8 s old,
   ~10 s on the straights, ~28 s at the marks) shows as choppy, glinting water where it still slows a boat. Looks only. Not スマホ軽量. */
const WREAL = { key: 'honorGP.wake3d', on: false, foamLife: 1.6, swellA: .55, swellEvery: .25 };
try { WREAL.on = localStorage.getItem(WREAL.key) === 'real'; } catch (e) {}
const wrealOn = () => WREAL.on && tierNow !== 'lite';
function wakeK(pt, age) {   // = race.js wakeAt's k for this trail point at this age (0 once it no longer hits)
  if (typeof WAKE === 'undefined' || typeof WAKE_TURN === 'undefined') return Math.max(0, 1 - age / 3) * Math.min(1, pt.v / 15);
  const RZ = typeof roughOf === 'function' ? roughOf() : null, zk = RZ && RZ.wakeLife > 1 && typeof roughAt === 'function' ? roughAt(pt.x, pt.y) : 0;
  const ps = pt.s ?? 1, tk = lim((ps - WAKE_TURN.straight) / (1 - WAKE_TURN.straight), 0, 1);
  const life = WAKE.life * (1 + (WAKE_TURN.lifeK - 1) * tk) * (zk ? 1 + (RZ.wakeLife - 1) * zk : 1);
  if (age >= life) return 0;
  const fd = (WAKE.fade + ((WAKE_TURN.fadeTurn ?? WAKE.fade) - WAKE.fade) * tk) * (zk ? 1 - (1 - RZ.wakeFade) * zk : 1);
  return Math.pow(1 - age / life, fd) * Math.min(1, pt.v / 15) * ps * (zk && RZ.wakeHit ? 1 + (RZ.wakeHit - 1) * zk : 1);
}
const hash01 = t => { const x = Math.sin(t * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
// its own mesh: every strip carries across (−1…1, soft edges) and how foamy it is; the shader breaks foam up by world position
let wrMesh = null, WRMAX = 0;
function makeWakeReal() {
  WRMAX = Math.round(Q.wake * 1.2);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(WRMAX * 6 * 3), 3).setUsage(THREE.DynamicDrawUsage));
  geo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(WRMAX * 6 * 4), 4).setUsage(THREE.DynamicDrawUsage));
  geo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(WRMAX * 6 * 2), 2).setUsage(THREE.DynamicDrawUsage));
  const mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { t: { value: 0 } },
    vertexShader: 'attribute vec4 color; varying vec4 vC; varying vec2 vU; varying vec2 wp; void main(){ vC = color; vU = uv; vec4 w = modelMatrix * vec4(position, 1.0); wp = w.xz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `uniform float t; varying vec4 vC; varying vec2 vU; varying vec2 wp;
      float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
        return mix(mix(h2(i), h2(i + vec2(1., 0.)), f.x), mix(h2(i + vec2(0., 1.)), h2(i + vec2(1., 1.)), f.x), f.y); }
      void main(){ float e = abs(vU.x), prof = 1. - smoothstep(.15, 1., e);
        float n = vn(wp * 2.3) * .6 + vn(wp * 6.1 + 3.7) * .4, foam = smoothstep(.38, .72, n - .25 * e);
        float a = vC.a * prof * mix(1., foam, vU.y); if (a < .004) discard; gl_FragColor = vec4(vC.rgb, a); }` });
  wrMesh = new THREE.Mesh(geo, mat); wrMesh.frustumCulled = false; wrMesh.renderOrder = 1; scene.add(wrMesh);
}
function drawWakesReal(arrs) {
  if (!wrMesh || WRMAX !== Math.round(Q.wake * 1.2)) { if (wrMesh) { scene.remove(wrMesh); wrMesh.geometry.dispose(); wrMesh.material.dispose(); } makeWakeReal(); }
  wrMesh.visible = true; if (wakeMesh) wakeMesh.visible = false;
  const G = wrMesh.geometry.attributes, P = G.position.array, C = G.color.array, UV = G.uv.array;
  const lum = tod === 'night' ? .42 : tod === 'evening' ? .8 : 1;
  let n = 0;
  // a strip along p→q, its centre moved off the trail by op / oq (to the left of the heading when > 0); fz = how foamy (0 smooth … 1 broken foam)
  const strip = (p, q, op, oq, wa, wb, r, gg, bb, al1, al2, fz = 0) => {
    if (n >= WRMAX || (al1 < .004 && al2 < .004)) return;
    // (each point's own sideways from its heading, so neighbouring pieces share their edges — no overlaps or gaps in a turn)
    const pnx = -Math.sin(p.a), pny = Math.cos(p.a), qnx = -Math.sin(q.a), qny = Math.cos(q.a);
    const ax = p.x + pnx * op, ay = p.y + pny * op, bx = q.x + qnx * oq, by = q.y + qny * oq;
    const v = [ax + pnx * wa, ay + pny * wa, ax - pnx * wa, ay - pny * wa, bx - qnx * wb, by - qny * wb, bx + qnx * wb, by + qny * wb];
    const o = n * 18, c = n * 24, u = n * 12, idx = [0, 1, 2, 0, 2, 3], al = [al1, al1, al2, al2], ac = [1, -1, -1, 1];
    for (let k = 0; k < 6; k++) { const j = idx[k]; P[o + k * 3] = v[j * 2]; P[o + k * 3 + 1] = .04; P[o + k * 3 + 2] = v[j * 2 + 1];
      C[c + k * 4] = r * lum; C[c + k * 4 + 1] = gg * lum; C[c + k * 4 + 2] = bb * lum; C[c + k * 4 + 3] = al[j]; UV[u + k * 2] = ac[j]; UV[u + k * 2 + 1] = fz; }
    n++;
  };
  const HW = typeof WAKE !== 'undefined' ? WAKE.width : 1.4;
  for (const arr of arrs) {
    for (let i = 1; i < arr.length; i++) {
      const p = arr[i - 1], q = arr[i], ap = time - p.t, aq = time - q.t;
      if (ap < -.02 || aq < -.02) continue;   // d452: trail points from the future after a replay seek back
      if (Math.hypot(q.x - p.x, q.y - p.y) > 4) continue;   // (a jump: a restart, a replay seek)
      const kp = wakeK(p, ap), kq = wakeK(q, aq), vf = Math.min(1, q.v / 12);
      const fo = a => Math.pow(Math.max(0, 1 - a / WREAL.foamLife), 1.3) * vf;
      if (fo(ap) <= 0 && kp <= 0 && kq <= 0) continue;
      // the trough the hull dug, then the prop wash: a broken white core with stray streaks either side
      const A = a => Math.min(1, .3 * vf * Math.max(0, 1 - a / 4) + 1.1 * Math.max(kp, kq));
      strip(p, q, 0, 0, HW * 1.1, HW * 1.1, .03, .09, .12, .26 * A(ap) * (kp > 0 ? 1 : .5), .26 * A(aq) * (kq > 0 ? 1 : .5));
      const cw = a => Math.min(1.6, .5 + a * .6);
      strip(p, q, 0, 0, cw(ap), cw(aq), .93, .97, .96, .95 * fo(ap), .95 * fo(aq), .55 + .45 * Math.min(1, ap));
      for (const side of [-1, 1]) { const off = (pt, a) => side * (.55 + .25 * Math.sin(pt.t * 2.3 + side)) * Math.min(1.6, .6 + a * .7);
        strip(p, q, off(p, ap), off(q, aq), .3 + ap * .2, .3 + aq * .2, .9, .96, .96, .6 * fo(ap), .6 * fo(aq), 1); }
      // the two wave lines, each a ridge as wide as the hit (WAKE.width): light outer face, foamy crest, dark back
      for (const side of [-1, 1]) {
        const sp = ap * (1.4 + p.v * .12), sq = aq * (1.4 + q.v * .12);
        if (sq < .3) continue;
        const fi = x => lim((x - .3) / 1.2, 0, 1);   // (grows out of the wash, no hard start)
        const ep = fi(sp) * Math.min(1, kp * 1.1 + .3 * vf * Math.max(0, 1 - ap / 3)), eq = fi(sq) * Math.min(1, kq * 1.1 + .3 * vf * Math.max(0, 1 - aq / 3));
        const w = a => HW * (.45 + .25 * Math.min(1, a / 2));
        strip(p, q, side * (sp + w(ap) * .9), side * (sq + w(aq) * .9), w(ap), w(aq), .72, .84, .88, .38 * ep, .38 * eq);   // face (catches the sky)
        const crest = a => .5 * Math.max(.25, Math.min(1, 1.4 - a / 2.5));
        strip(p, q, side * sp, side * sq, .25 + ep * .3, .25 + eq * .3, .95, .98, .98, 1.3 * crest(ap) * ep, 1.3 * crest(aq) * eq, .45);   // crest (white where it still breaks)
        strip(p, q, side * (sp - w(ap) * .9), side * (sq - w(aq) * .9), w(ap), w(aq), .02, .07, .1, .42 * ep, .42 * eq);   // back (in its own shade)
      }
    }
  }
  wrMesh.geometry.setDrawRange(0, n * 6);
  G.position.needsUpdate = true; G.color.needsUpdate = true; G.uv.needsUpdate = true;
}
/* d396 三角波 (まえ: 交差点で波の線が盛り上がって尖る、そこに小さなしぶき): at each crossing (view.js wakeCrossings) a low pointed heap
   of water — four faces rising to a peak along both wave lines, lit on the sun side, white at the tip — that bobs; and a few
   drops thrown up from it (spray3, no boat). Looks only. Not スマホ軽量. */
const XPEAK = { max: 70, h: .55, base: 1.6, spray: 26 };
let xpMesh = null; const xpAcc = { v: 0 };
function drawCrossPeaks(arrs, sdt) {
  const on = tierNow !== 'lite' && typeof wakeCrossings === 'function';
  if (!on) { if (xpMesh) xpMesh.visible = false; return; }
  if (!xpMesh) {
    const geo = new THREE.BufferGeometry(), n = XPEAK.max * 8 * 3;
    geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3).setUsage(THREE.DynamicDrawUsage));
    geo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(n * 4), 4).setUsage(THREE.DynamicDrawUsage));
    xpMesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, side: THREE.DoubleSide }));
    xpMesh.frustumCulled = false; xpMesh.renderOrder = 1; scene.add(xpMesh);
  }
  xpMesh.visible = true;
  const L = wakeCrossings(arrs), P = xpMesh.geometry.attributes.position.array, C = xpMesh.geometry.attributes.color.array;
  const lum = tod === 'night' ? .42 : tod === 'evening' ? .8 : 1, sun = .6;   // (light from one fixed side: one face bright, the other in shade)
  let n = 0;
  const vtx = (x, y, z, r, g, b, a) => { const o = n * 3, c = n * 4; P[o] = x; P[o + 1] = y; P[o + 2] = z; C[c] = r * lum; C[c + 1] = g * lum; C[c + 2] = b * lum; C[c + 3] = a; n++; };
  for (const c of L.slice(0, XPEAK.max)) {
    const al = Math.min(1, c.k * 3), bob = .75 + .25 * Math.sin(time * 7 + c.seed * .37), H = XPEAK.h * al * bob, R = .6 + XPEAK.base * al;
    const dirs = [c.a1, c.a1 + Math.PI, c.a2, c.a2 + Math.PI].sort((p, q) => ((p % 6.283) + 6.283) % 6.283 - ((q % 6.283) + 6.283) % 6.283);
    const rim = []; dirs.forEach((a, i) => { const a2 = a + (dirs[(i + 1) % 4] - a + 6.283 * 2) % 6.283 / 2;
      rim.push([c.x + Math.cos(a) * R, c.y + Math.sin(a) * R]); rim.push([c.x + Math.cos(a2) * R * .35, c.y + Math.sin(a2) * R * .35]); });
    for (let i = 0; i < 8; i++) { const p = rim[i], q = rim[(i + 1) % 8], mx = (p[0] + q[0]) / 2 - c.x, my = (p[1] + q[1]) / 2 - c.y;
      const lit = .55 + .45 * Math.max(0, (mx * Math.cos(sun) + my * Math.sin(sun)) / (Math.hypot(mx, my) || 1));
      vtx(p[0], .03, p[1], .35 * lit, .55 * lit, .6 * lit, .3 * al);
      vtx(q[0], .03, q[1], .35 * lit, .55 * lit, .6 * lit, .3 * al);
      vtx(c.x, .03 + H, c.y, .97, .99, .99, .85 * al); }
    // a few drops off the tip
    if (spray3 && sdt > 0) { xpAcc.v += XPEAK.spray * al * sdt;
      while (xpAcc.v >= 1 && spray3.n < SPRAY.max) { xpAcc.v -= 1; const S3 = spray3, i = S3.n++, a = r3() * 6.283, sp = .4 + r3() * 1.6;
        S3.who[i] = 0; S3.P[i * 3] = c.x + (r3() - .5) * .6; S3.P[i * 3 + 1] = .05 + H; S3.P[i * 3 + 2] = c.y + (r3() - .5) * .6;
        S3.vx[i] = Math.cos(a) * sp; S3.vz[i] = Math.sin(a) * sp; S3.vy[i] = (1.2 + r3() * 2.4) * (.6 + .6 * al);
        S3.life[i] = .35 + r3() * .4; S3.age[i] = 0; S3.size0[i] = .08 + r3() * .14; S3.a0[i] = .5 + .4 * al; } }
  }
  xpAcc.v = Math.min(xpAcc.v, 3);
  xpMesh.geometry.setDrawRange(0, n);
  xpMesh.geometry.attributes.position.needsUpdate = true; xpMesh.geometry.attributes.color.needsUpdate = true;
}
// the left-over うねり (race.js swellG cells, 3 m) as a texture over the water: choppy crossing ripples, light tips and dark troughs
const swellFx = { mesh: null, tex: null, data: null, G: null, t: -1 };
function swellFxStep() {
  const G = typeof swellG !== 'undefined' ? swellG : null, on = wrealOn() && G && !(fleet && fleet.replay);   // d339: solo runs keep their own swell too
  if (!on) { if (swellFx.mesh) swellFx.mesh.visible = false; return; }
  if (swellFx.G !== G || !swellFx.mesh) {
    if (swellFx.mesh) { scene.remove(swellFx.mesh); swellFx.mesh.geometry.dispose(); swellFx.mesh.material.dispose(); swellFx.tex.dispose(); }
    const c = 3, W = G.nx * c, H = G.ny * c;
    swellFx.data = new Uint8Array(G.nx * G.ny * 4); swellFx.tex = new THREE.DataTexture(swellFx.data, G.nx, G.ny, THREE.RGBAFormat);
    swellFx.tex.magFilter = swellFx.tex.minFilter = THREE.LinearFilter; swellFx.tex.needsUpdate = true;
    const geo = new THREE.PlaneGeometry(W, H, 1, 1); geo.rotateX(-Math.PI / 2); geo.translate(G.x0 + W / 2, .035, G.y0 + H / 2);
    const mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false,
      uniforms: { map: { value: swellFx.tex }, o: { value: new THREE.Vector2(G.x0, G.y0) }, sz: { value: new THREE.Vector2(W, H) }, t: { value: 0 }, a: { value: WREAL.swellA }, lum: { value: 1 } },
      vertexShader: 'varying vec2 wp; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); wp = w.xz; gl_Position = projectionMatrix * viewMatrix * w; }',
      fragmentShader: `uniform sampler2D map; uniform vec2 o, sz; uniform float t, a, lum; varying vec2 wp;
        void main(){ float s = texture2D(map, (wp - o) / sz).r; if (s < .02) discard;
          float n = sin(dot(wp, vec2(1.7, .6)) * 1.6 + t * 2.3) * sin(dot(wp, vec2(-.5, 1.3)) * 2.1 - t * 1.7) + .55 * sin(dot(wp, vec2(.9, -1.1)) * 3.4 + t * 3.1);
          float hi = smoothstep(.45, 1.1, n), lo = smoothstep(-.35, -1.0, n);
          vec3 col = mix(vec3(.02, .07, .1), vec3(.85, .93, .95), hi / max(.001, hi + lo));
          float al = s * a * (.18 + .55 * hi + .35 * lo); gl_FragColor = vec4(col * lum, al); }` });
    swellFx.mesh = new THREE.Mesh(geo, mat); swellFx.mesh.renderOrder = 1; swellFx.mesh.frustumCulled = false; scene.add(swellFx.mesh); swellFx.G = G; swellFx.t = -1;
  }
  swellFx.mesh.visible = true;
  const U = swellFx.mesh.material.uniforms; U.t.value = time; U.lum.value = tod === 'night' ? .42 : tod === 'evening' ? .8 : 1;
  if (Math.abs(time - swellFx.t) < WREAL.swellEvery) return;
  swellFx.t = time;
  const D = swellFx.data, N = G.nx * G.ny;
  for (let k = 0; k < N; k++) { const v = G.v[k] > 0 ? G.v[k] * Math.exp(-(time - G.tl[k]) / G.tau[k]) : 0; D[k * 4] = v > 0 ? Math.min(255, Math.pow((1 - Math.exp(-v)) / .22, .7) * 255) | 0 : 0; }   // (typical cells .03–.2: shown up to full at .22)
  swellFx.tex.needsUpdate = true;
}

/* ---------- boats ---------- */
function actorFor(row) {
  const body = row.body || {}, sex = body.sex === 'f' ? 'f' : 'm', lane = lim(Math.round(row.no || 1), 1, 6), key = lane + '|' + sex;
  let a = actors.get(key);
  if (!a) { a = set.create({ lane, sex, heightCm: 165 }); scene.add(a.root); actors.set(key, a); }
  if (a.setSuit) a.setSuit(row.racerId || row.name || row.no);   // d369: the inner suit's colours follow the racer (as in the replay)
  if (a.setLivery) a.setLivery(boatLiveryOf(row), row.name);   // d384: the chosen / fixed paint (core.js LIVERY); d376: the venue's paint sheet (hfgp3d/liveries, same files as the replay), surname mark from the name
  a.heightCm = lim(body.height || (sex === 'f' ? 157 : 165), 140, 200);
  a.low = a.heightCm <= SETSU.body.small.max ? 1 : 0;   // d403 (まえ): 羽美 lies right down behind the cowl; d406: by height (小柄), not by name
  if (a.setHelmet) a.setHelmet(helmetIdOf(row));   // d411 (まえ: 羽美がレースに出る時は自動で羽美のヘルメット): official design by the rider (data.js NAMED helmet), others white
  return a;
}
// d358 足合わせ: flat see-through rings on the water round 羽美 (ashi.js ashiZones), darker the higher the score rate
let ashiZ = null;
function ashiZones3() {
  const z = typeof ashiZones === 'function' ? ashiZones() : null;
  if (!z) { if (ashiZ) ashiZ.visible = false; return; }
  if (!ashiZ) { ashiZ = new THREE.Group(); ashiZ.userData.half = [];
    // d361: two halves per ring — geometry angles 0..π = her inside half once the group is turned by −heading
    for (const inner of [true, false]) z.r.forEach((r, i) => { const m = new THREE.Mesh(new THREE.RingGeometry(i ? z.r[i - 1] : 0, r, 32, 1, inner ? 0 : Math.PI, Math.PI), new THREE.MeshBasicMaterial({ color: 0xffd65a, transparent: true, depthWrite: false, side: THREE.DoubleSide }));
      m.rotation.x = -Math.PI / 2; m.renderOrder = 2; m.userData.inner = inner; m.userData.i = i; ashiZ.add(m); });
    scene.add(ashiZ); }
  ashiZ.visible = true; ashiZ.position.set(z.x, 0.06, z.y); ashiZ.rotation.y = -z.h;
  for (const m of ashiZ.children) { const ok = m.userData.inner === z.vin; m.material.color.setHex(ok ? 0xffd65a : 0x8ca0b4); m.material.opacity = ok ? z.a[m.userData.i] : z.b[m.userData.i]; }
}
const ghostActors = new Map(), GHOST_TINT = { best: '#9fe8d4', rival: '#ffb3d9', umi: '#3fbf7f' };
function ghostActor(kind) {
  let a = ghostActors.get(kind);
  if (!a) {
    a = set.create({ lane: 1, sex: 'm', heightCm: 165 });
    for (const m of a.materials) { m.transparent = true; m.opacity = kind === 'umi' ? .5 : kind === 'rival' ? .45 : .38; m.depthWrite = false;
      const n = m.name.split('.')[0]; if (n === 'BoatPaint' || n === 'RacerPaint' || n === 'BoatLivery' || n === 'RacerReal' || n === 'HullSide' || n === 'HullMain' || n === 'HullTrim' || n === 'HullLivery' || n === 'HullLip' || n === 'HullInner') m.color.set(GHOST_TINT[kind]); }
    if (kind === 'umi') { a.low = 1; a.heightCm = 145; }   // d403
    a.setLivery = null;   // d374: keep the ghost tint (actorFor never recolours a ghost)
    a.root.traverse(o => { if (o.isMesh) o.renderOrder = 3; });
    scene.add(a.root); ghostActors.set(kind, a);
  }
  return a;
}
/* d301 舳先の旗 (まえ: 速度・進行方向に合わせてはためかせて): a small pennant on a short pole at the bow, in the boat's colour.
   It streams with the apparent wind (the day's wind minus the boat's own run), hangs when there is none, and flutters
   faster and harder the stronger that wind; a few vertices per boat each frame. Looks only; not on スマホ軽量. */
const FLAG = { back: .16, up: .03, pole: .40, len: .26, h: .16, seg: 6, k: 8, kPer: .8, w0: 4, wPer: 1.6, a0: .065, aPer: .0026, aMin: .012, droop: 1.15, calm: 5, turnK: 8 };
const FLAG_COL = ['#eeeeee', '#20242a', '#d73533', '#2867bd', '#e6c128', '#20844f'];
function flagFor(a, lv, lane) {
  if (lv.flag !== undefined) return lv.flag;
  const tip = lv.boat.getObjectByName('BowTip'); if (!tip) return (lv.flag = null);
  lv.boat.updateMatrixWorld(true); const p = lv.boat.worldToLocal(tip.getWorldPosition(new THREE.Vector3()));
  const g = new THREE.Group(); g.position.set(p.x, p.y + FLAG.up, p.z + FLAG.back);
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(.008, .011, FLAG.pole, 5), new THREE.MeshLambertMaterial({ color: 0xc8ccd0 }));
  pole.position.y = FLAG.pole / 2; g.add(pole);
  const n = FLAG.seg + 1, pos = new Float32Array(n * 2 * 3), idx = [];
  for (let i = 0; i < FLAG.seg; i++) { const a0 = i * 2, b0 = a0 + 2; idx.push(a0, b0, a0 + 1, a0 + 1, b0, b0 + 1); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setIndex(idx);
  const cloth = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ color: FLAG_COL[lane - 1] || '#eeeeee', side: THREE.DoubleSide }));
  cloth.position.y = FLAG.pole - .01; cloth.frustumCulled = false; g.add(cloth);
  for (const o of [pole, cloth]) o.castShadow = Q === GFX.tiers.pc;
  lv.boat.add(g); return (lv.flag = { g, cloth, pos, yaw: null, droop: FLAG.droop, ph: Math.random() * 6 });
}
function flagStep(a, row, dt) {
  const b = row.b, lane = lim(Math.round(row.no || 1), 1, 6);
  for (let l = 0; l < a.levels.length; l++) { const f = a.levels[l].flag; if (f) f.g.visible = false; }
  if (Q === GFX.tiers.lite || mode === 'top' || a.lod > 1) return;
  const f = flagFor(a, a.levels[a.lod], lane); if (!f) return; f.g.visible = true;
  // apparent wind in the boat's own frame (game coords: heading b.a; model: forward −Z, right +X)
  const ha = hullA(b), ca = Math.cos(ha), sa = Math.sin(ha), wx = WX3.ux * WX3.wv - fin(b.v) * ca, wy = WX3.uy * WX3.wv - fin(b.v) * sa;
  const fw = wx * ca + wy * sa, rt = -wx * sa + wy * ca, s = Math.hypot(fw, rt);
  const yaw = Math.atan2(rt, -fw);   // the cloth runs out along local +Z turned by yaw: downwind (right +X, back +Z)
  const k = Math.min(1, dt * FLAG.turnK);
  if (f.yaw == null) f.yaw = yaw; else { let d = yaw - f.yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); f.yaw += d * k; }
  f.droop += (FLAG.droop * Math.max(0, 1 - s / FLAG.calm) - f.droop) * k;
  f.cloth.rotation.set(0, f.yaw, 0); f.cloth.rotateX(f.droop);
  if (!paused) f.ph += dt * (FLAG.w0 + s * FLAG.wPer);
  // d302 (まえ: 速いほど細かく振動、風にもっていかれそう): stronger wind → faster, shorter, smaller ripples (taut); light wind → slow lazy swing
  const amp = Math.max(FLAG.aMin, FLAG.a0 - s * FLAG.aPer), kk = FLAG.k + s * FLAG.kPer, P = f.pos;
  for (let i = 0; i <= FLAG.seg; i++) {
    const u = i / FLAG.seg, z = u * FLAG.len, x = amp * u * Math.sin(kk * z - f.ph), sag = .02 * u * u * (1 - Math.min(1, s / 12));
    const j = i * 6; P[j] = x; P[j + 1] = -sag; P[j + 2] = z; P[j + 3] = x * 1.08; P[j + 4] = -FLAG.h + -sag * 1.3; P[j + 5] = z * .96;
  }
  f.cloth.geometry.attributes.position.needsUpdate = true; f.cloth.geometry.computeVertexNormals();
}
function rowsNow() { return fleet ? fleet.boats.filter(r => !r.gone) : [{ b: B, inp: input, no: 1 }, ...(typeof ashiRows === 'function' ? ashiRows() : [])]; }   // d355 足合わせの羽美
function targetRow() { if (!fleet) return { b: B }; return focusRow() || fleet.boats[0]; }

/* ---------- the camera ---------- */
/* 振り返り (まえ: アクセルと逆のトリガーで後ろを見る): the other trigger turns the view round. The angle follows how far the
   trigger is in (pull slowly → turns slowly, snap it → looks back at once, hold it part way → the view stays there);
   let go → back to the front. First pull looks over the inside shoulder (port: the turns are to the left); pull, let go
   and pull again quickly → over the outside shoulder. Controller only, 3D only; the race never sees it. */
const LOOK = { max: Math.PI * 0.95, rate: 9, back: 7, tap: 0.35, on: 0.06 };
const look = { cur: 0, side: -1, held: false, upAt: -9, downAt: -9 };
function lookTrigger() {
  try { if (typeof currentPad !== 'function' || typeof pad === 'undefined') return 0; const g = currentPad(); if (!g) return 0;
    const b = g.buttons[pad.useRT ? 6 : 7]; return b ? b.value || (b.pressed ? 1 : 0) : 0; } catch (e) { return 0; }
}
// d381 (まえ: 押すたびに切り替え、向いたまま回れる): LB steps the view left, RB right — 1 press: to the side, 2: back over
// that shoulder, 3: front again. The other button steps one back toward the front (LB then RB = left, then front).
const SHLOOK = { ang: [0, Math.PI / 2, Math.PI * 0.75] }, shl = { k: 0, l: false, r: false };
function shoulderLook(dt) {
  let l = false, r = false;
  try { if (typeof currentPad === 'function') { const g = currentPad(); if (g) { l = !!(g.buttons[4] && g.buttons[4].pressed); r = !!(g.buttons[5] && g.buttons[5].pressed); } } } catch (e) {}
  if (typeof keys !== 'undefined') { l = l || keys.has('KeyQ'); r = r || keys.has('KeyE'); }   // d382 (まえ): Q / E on the keyboard, the same steps
  if (fleet && fleet.replay || !running) { shl.k = 0; shl.l = l; shl.r = r; return null; }   // the replay keeps LB/RB for its speed
  const step = d => { shl.k = shl.k * d < 0 ? shl.k + d : Math.abs(shl.k) >= 2 ? 0 : shl.k + d; };
  if (l && !shl.l) step(-1);
  if (r && !shl.r) step(1);
  shl.l = l; shl.r = r;
  return shl.k ? Math.sign(shl.k) * SHLOOK.ang[Math.abs(shl.k)] : null;
}
function lookBack(dt) {
  const v = lookTrigger(), now = performance.now() / 1000;
  if (!look.held && v > LOOK.on) { look.held = true; look.side = now - look.upAt < LOOK.tap && look.upAt - look.downAt < LOOK.tap ? 1 : -1; look.downAt = now; }
  else if (look.held && v <= LOOK.on) { look.held = false; look.upAt = now; }
  let target = look.held ? look.side * LOOK.max * Math.min(1, (v - LOOK.on) / (1 - LOOK.on)) : 0;
  if (!look.held && fleet && window.phoneLook) target = lim(window.phoneLook, -1, 1) * LOOK.max;   // d298: スマホを左右に動かして振り返る (input.js)
  // d380/d381 (まえ: コントローラーで両側の振り返りがやりにくい): LB/RB step the view (shoulderLook); the trigger, while held, wins
  const sh = shoulderLook(dt);
  if (sh !== null && !look.held) target = sh;
  look.cur += (target - look.cur) * (1 - Math.exp(-dt * (look.held || sh !== null ? LOOK.rate : LOOK.back)));
  return look.cur;
}
/* d295 頭の視点: where the racer model's head is (after its pose this frame), a little forward of the head bone (the eyes).
   Smoothed lightly so the engine's shake doesn't jitter the view (まえ: 伏せる・起こす・体の傾きに追従). */
const HEADCAM = { fwd: .14, up: .06, k: 22, look: 1.0, bankK: .35, leanK: .45 };
const headS = { x: 0, y: 0, z: 0, lean: 0, init: false, b: null };
function headEye(t, dt) {
  try {
    const row = targetRow(), a = actorFor(row), lv = a && a.levels[a.lod]; if (!lv || !lv.racer) return null;
    const head = lv.racer.userData.head || (lv.racer.userData.head = lv.racer.getObjectByName('Head')); if (!head) return null;
    head.updateWorldMatrix(true, false);
    const e = head.matrixWorld.elements, hx = e[12], hy = e[13], hz = e[14];
    const ta = hullA(t), ca = Math.cos(ta), sa = Math.sin(ta);
    const x = hx + ca * HEADCAM.fwd, z = hz + sa * HEADCAM.fwd, y = hy + HEADCAM.up;
    // how far the head is out to the side of the hull's centre line, against its height over the hull: the body's lean
    const lat = -(hx - t.x) * sa + (hz - t.y) * ca, rise = Math.max(.3, hy - fin(t.hop));
    const lean = Math.atan2(lat, rise);
    if (!headS.init || headS.b !== t || !(dt > 0)) Object.assign(headS, { x, y, z, lean, init: true, b: t });
    else { const k = 1 - Math.exp(-dt * HEADCAM.k); headS.x += (x - headS.x) * k; headS.y += (y - headS.y) * k; headS.z += (z - headS.z) * k; headS.lean += (lean - headS.lean) * k; }
    // follow the boat itself without lag (only the head's motion on it is smoothed)
    return { x, y: headS.y, z, lean: headS.lean, rawY: y, lat };
  } catch (err) { return null; }
}
/* d412 (まえ: 待機中に6人のアップ（ヘルメット姿）を順次): one racer's helmet close up — from ahead and to one side (shot.side), a
   little above the eyes so the cowl doesn't hide a crouched rider, with a slow push in over the cut. Looks only. */
const HELMCAM = { d: 2.7, push: .4, side: 1.2, up: .32, fov: 26 };
function helmetCam(shot) {
  try {
    const row = targetRow(), t = row.b, a = actorFor(row), lv = a && a.levels[a.lod]; if (!lv || !lv.racer) return false;
    const head = lv.racer.userData.head || (lv.racer.userData.head = lv.racer.getObjectByName('Head')); if (!head) return false;
    head.updateWorldMatrix(true, false); const e = head.matrixWorld.elements, hx = e[12], hy = e[13], hz = e[14];
    const ta = hullA(t), ca = Math.cos(ta), sa = Math.sin(ta), u = lim((performance.now() - shot.t0) / 1000, 0, 1.2) / 1.2, d = HELMCAM.d - HELMCAM.push * u, sd = shot.side * HELMCAM.side;
    camera.up.set(0, 1, 0); camera.near = .05; camera.far = 1500; camera.fov = HELMCAM.fov;
    camera.position.set(hx + ca * d - sa * sd, hy + HELMCAM.up, hz + sa * d + ca * sd);
    camera.lookAt(hx, hy - .02, hz);
    return true;
  } catch (err) { return false; }
}
function placeCamera(dt) {
  const shot = window.View3D && window.View3D.shot;   // d412: a special camera of the replay recording's 自動 (rec.js recDirect)
  if (shot && shot.kind === 'helmet' && mode === 'chase' && helmetCam(shot)) { camera.updateProjectionMatrix(); return; }
  if (shot && shot.kind === 'free' && mode === 'chase' && shot.pos && shot.look) {   // d417: the replay app's cameras (rec.js PORT_CAM): game (x, y, height) + lens mm
    camera.up.set(0, 1, 0); camera.near = .05; camera.far = 1500;
    camera.position.set(shot.pos[0], shot.pos[2], shot.pos[1]); camera.lookAt(shot.look[0], shot.look[2], shot.look[1]);
    camera.fov = 2 * Math.atan(Math.tan(Math.atan(18 / (shot.lens || 35))) / (camera.aspect || 16 / 9)) / D2R; camera.updateProjectionMatrix(); return;
  }
  const t = targetRow().b, k = 1 - Math.exp(-dt * (mode === 'racer' ? 14 : 4));
  if (!camS.init) { camS.x = t.x; camS.y = t.y; camS.a = t.a; camS.init = true; }
  // the heading the camera looks along follows the hull (smoothed, so a drift shows as the boat turning against the view)
  let da = ((t.a - camS.a + Math.PI * 3) % (Math.PI * 2)) - Math.PI; camS.a += da * k;
  camS.x = t.x; camS.y = t.y;
  const off = lookBack(dt), c = Math.cos(camS.a + off), s = Math.sin(camS.a + off), hop = fin(t.hop) + (typeof rideBob === 'function' ? rideBob(t).h : 0);
  camera.up.set(0, 1, 0); camera.near = .1; camera.far = 1500;
  if (mode === 'top') {
    /* d283 上空（テスト）(まえの提案書: 2D俯瞰を3Dの上空・正投影で置き換えられるか検証): straight down from high up through a
       4° lens — near enough to orthographic — framing exactly what the 2D view shows (its camera centre cam.x/y and
       scale cam.S px/m, kept by view.js draw() for every 2D カメラ: 追いかけ・拡大・自動ズーム). Screen up = −y as in 2D. */
    const S = cam.S || Math.min(innerWidth, innerHeight) / 29, vh = innerHeight / S, alt = vh / 2 / Math.tan(TOP3.fov * Math.PI / 360);
    camera.fov = TOP3.fov; camera.up.set(0, 0, -1); camera.position.set(cam.x, alt, cam.y); camera.lookAt(cam.x, 0, cam.y);
    camera.near = Math.max(1, alt - 160); camera.far = alt + 60;
  } else if (mode === 'chase') {
    camera.fov = 60; camera.position.set(camS.x - c * 11, 4.2 + hop * .5, camS.y - s * 11);
    camera.lookAt(camS.x + c * 14, .6, camS.y + s * 14);
  } else {
    // the racer's eyes: a little behind the boat's pivot, crouched; the bow is in view
    camera.fov = 72;
    const eye = headEye(t, dt);
    if (eye) {
      // d295 (まえ: レーサーの頭の位置で視点が動く): the eyes ride on the racer model's head — down when crouched, up when sat
      // up, out over the side with the body in a turn (off the boat's centre line), and the view leans with the head
      camera.position.set(eye.x, eye.y, eye.z);
      camera.lookAt(eye.x + c * 30, eye.y - HEADCAM.look, eye.z + s * 30);
      camera.rotateZ(-(lim(t.bank, -.65, .65) * HEADCAM.bankK + eye.lean * HEADCAM.leanK));
      if (window.View3D) window.View3D.eye = { ...eye, bank: t.bank, roll: -(lim(t.bank, -.65, .65) * HEADCAM.bankK + eye.lean * HEADCAM.leanK) };   // (for checks)
    } else {
      const ex = t.x - Math.cos(t.a) * .55, ey = t.y - Math.sin(t.a) * .55;
      camera.position.set(ex, 1.25 + hop, ey);
      camera.lookAt(ex + c * 30, .2 + hop * .5, ey + s * 30);
      const bank = lim(t.bank, -.65, .65) * .5; camera.rotateZ(-bank);
    }
  }
  if (mode === 'racer' || mode === 'chase') camShake(t);
  camera.updateProjectionMatrix();
}
/* d299 (まえ: グラフィック効果 3 カメラの振動・衝撃, 標準・スマホ軽量は無し): the engine's buzz through the hull (finer and
   stronger with speed) and the thump of landing after a hop (by how hard it came down). Looks only. */
const SHAKE = { vib: .0035, vibRoll: .0018, land: .07, landPitch: .035, landT: .32, chase: .4 };
function camShake(t) {
  if (Q === GFX.tiers.lite) return;
  const k = mode === 'chase' ? SHAKE.chase : 1, sp = lim(fin(t.v) / 22, 0, 1.3), tt = performance.now() / 1000;
  const f = 38 + sp * 30, vy = (Math.sin(tt * f) + Math.sin(tt * f * 1.37 + 1.1) * .6) * SHAKE.vib * sp * k;
  camera.position.y += vy; camera.rotateZ((Math.sin(tt * f * .83 + 2) ) * SHAKE.vibRoll * sp * k);
  const la = fin(t.landAge, 9);
  if (la < SHAKE.landT) {
    const hard = lim(fin(t.landV) / 3, 0, 1.3), env = Math.exp(-la * 11) * Math.cos(la * 34) * hard * k;
    camera.position.y -= SHAKE.land * env; camera.rotateX(-SHAKE.landPitch * env);
  }
}

/* d299 (まえ: グラフィック効果 2 太陽のきらめき, 標準・スマホ軽量は無し): a low sun in the sky the light comes from, a path
   of glints on the water between the eye and the sun, and a lens flare when the sun is in view. Day and evening only (not in
   rain); looks only. */
const SUN_OFF = { x: -95, z: -55 };
// d422 the sun's side by venue (replay 0.64 sunset.py: 大村 in winter sets over the bay past the 2M, blender (−0.99, +0.12) → game (−0.99, −0.12))
const SUN_BY_VENUE = { omura: { x: -108, z: -13 } }, SUN_DEF = { x: -95, z: -55 };
// d422 夕焼けの空の色 (skyDome) と夕陽 (glare): gold under the sun, the orange band, rose between, violet overhead, dusk blue opposite
const EVE3 = { gold: 0xffd27a, orange: 0xff8a3c, rose: 0xe86a7a, violet: 0x4a3f7a, anti: 0x8a6f9a, halo: 220, disc: 0xff9548 };   // d299: where the light comes from (was −60/−80): lower along the course, so the sun shows looking up the straights
const GLARE = { el: { day: 17, evening: 3.5 }, dist: 1000, disc: { day: 120, evening: 150 }, path: { len: 700, w0: 8, w1: 160, w1Eve: 230, a: 1.5, aEve: 2.1 },   // d422 夕陽: lower, bigger, a wider and brighter golden path
  flare: [[0, 1.0, .30], [.35, .18, .13], [.55, .08, .2], [.8, .12, .1], [1.15, .26, .09], [1.45, .1, .15]] };   // [along, size × min(w,h), alpha]
const glare = { g: null, disc: null, path: null, cv: null, ctx: null, dir: null, on: false };
function glareTex(r, stops) { const c = document.createElement('canvas'); c.width = c.height = r * 2; const g = c.getContext('2d'), gr = g.createRadialGradient(r, r, 0, r, r, r);
  for (const [o, col] of stops) gr.addColorStop(o, col); g.fillStyle = gr; g.fillRect(0, 0, r * 2, r * 2); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
// the glint path: a long strip lying on the water from the eye toward the sun (d303: or the moon), sparkling (hash noise in the shader)
function glintPath() {
  const geo = new THREE.PlaneGeometry(1, 1, 1, 1); geo.rotateX(-Math.PI / 2); geo.translate(.5, 0, 0);
  const m = new THREE.Mesh(geo, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
    uniforms: { t: { value: 0 }, a: { value: 1 }, col: { value: new THREE.Color(1, .97, .9) }, w0: { value: GLARE.path.w0 }, w1: { value: GLARE.path.w1 }, len: { value: GLARE.path.len } },
    vertexShader: 'varying vec2 vU; varying vec3 vW; void main(){ vU = uv; vec4 w = modelMatrix * vec4(position,1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `uniform float t,a,w0,w1,len; uniform vec3 col; varying vec2 vU; varying vec3 vW;
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
      void main(){ float u = vU.x, v = (vU.y - .5) * 2.;
        float wid = mix(w0, w1, u) / w1; float across = exp(-v*v/(wid*wid*.18));
        vec2 cell = floor(vW.xz * vec2(1.6, 3.2) + vec2(t*1.3, t*.7)); float r = h(cell), tw = .5 + .5*sin(t*9. + r*40.);
        float spark = smoothstep(.83, 1., r) * tw;
        float near = smoothstep(.0, .06, u), far = 1. - smoothstep(.75, 1., u);
        float glow = .13 * across;
        gl_FragColor = vec4(col * (spark * 1.6 * across + glow) * near * far * a, 1.); }` }));
  m.renderOrder = 2; m.frustumCulled = false; return m;
}
function glareBuild() {
  glare.g = new THREE.Group(); scene.add(glare.g);
  glare.disc = new THREE.Sprite(new THREE.SpriteMaterial({ map: glareTex(64, [[0, 'rgba(255,255,250,1)'], [.25, 'rgba(255,250,225,.95)'], [.5, 'rgba(255,230,170,.35)'], [1, 'rgba(255,210,140,0)']]),
    blending: THREE.AdditiveBlending, depthWrite: false, fog: false, transparent: true }));
  glare.disc.renderOrder = -1; glare.g.add(glare.disc);
  glare.halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glareTex(64, [[0, 'rgba(255,200,130,.55)'], [.3, 'rgba(255,150,80,.25)'], [.65, 'rgba(255,110,70,.08)'], [1, 'rgba(255,90,60,0)']]),
    blending: THREE.AdditiveBlending, depthWrite: false, fog: false, transparent: true }));   // d422 the evening sun's wide warm haze
  glare.halo.renderOrder = -1; glare.g.add(glare.halo);
  glare.path = glintPath(); glare.g.add(glare.path);
  glare.cv = document.createElement('canvas'); glare.cv.id = 'flare3d'; glare.cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;display:none';
  canvas.after(glare.cv); glare.ctx = glare.cv.getContext('2d');
}
function glareStep(t) {
  const wx = typeof waterEnv !== 'undefined' && waterEnv && waterEnv.rain;
  const on = Q !== GFX.tiers.lite && (t === 'day' || t === 'evening') && !wx && (mode === 'racer' || mode === 'chase');
  if (!glare.g) { if (!on) return; glareBuild(); }
  glare.g.visible = on; if (!on) { if (glare.cv.style.display !== 'none') glare.cv.style.display = 'none'; return; }
  const el = GLARE.el[t] * Math.PI / 180, az = Math.atan2(SUN_OFF.z, SUN_OFF.x), cp = camera.position;
  const dx = Math.cos(az) * Math.cos(el), dz = Math.sin(az) * Math.cos(el), dy = Math.sin(el);
  glare.disc.position.set(cp.x + dx * GLARE.dist, cp.y + dy * GLARE.dist, cp.z + dz * GLARE.dist);
  const ds = GLARE.disc[t]; glare.disc.scale.set(ds, ds, 1);
  glare.disc.material.color.set(t === 'evening' ? EVE3.disc : 0xffffff);
  glare.halo.visible = t === 'evening'; glare.halo.position.copy(glare.disc.position); glare.halo.scale.set(EVE3.halo * 3, EVE3.halo * 1.6, 1);
  // the path runs from under the eye toward the sun's azimuth
  glare.path.position.set(cp.x, .04, cp.z); glare.path.rotation.y = -az; glare.path.scale.set(GLARE.path.len, 1, t === 'evening' ? GLARE.path.w1Eve : GLARE.path.w1);
  const U = glare.path.material.uniforms; U.t.value = performance.now() / 1000; U.a.value = t === 'evening' ? GLARE.path.aEve : GLARE.path.a;
  U.col.value.set(t === 'evening' ? 0xffa850 : 0xfff6e6);
  // lens flare: from the sun on screen through the centre
  const w = innerWidth, h = innerHeight; if (glare.cv.width !== w || glare.cv.height !== h) { glare.cv.width = w; glare.cv.height = h; }
  camera.updateMatrixWorld(); const v = glare.disc.position.clone().project(camera), g = glare.ctx; g.clearRect(0, 0, w, h);
  const inView = v.z < 1 && Math.abs(v.x) < 1.15 && Math.abs(v.y) < 1.15;
  if (!inView) { glare.cv.style.display = 'none'; return; }
  glare.cv.style.display = 'block';
  const sx = (v.x + 1) / 2 * w, sy = (1 - v.y) / 2 * h, cx = w / 2, cy = h / 2, m = Math.min(w, h);
  const fade = (1 - Math.max(Math.abs(v.x), Math.abs(v.y)) / 1.15) * (t === 'evening' ? .8 : 1);
  g.globalCompositeOperation = 'lighter';
  for (const [k, sz, al] of GLARE.flare) {
    const x = sx + (cx - sx) * k * 2, y = sy + (cy - sy) * k * 2, r = sz * m * .5;
    const gr = g.createRadialGradient(x, y, 0, x, y, r);
    const c0 = t === 'evening' ? '255,190,130' : '255,245,220';
    gr.addColorStop(0, `rgba(${c0},${al * fade})`); gr.addColorStop(.6, `rgba(${c0},${al * fade * .35})`); gr.addColorStop(1, `rgba(${c0},0)`);
    g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
  }
  g.globalCompositeOperation = 'source-over';
}


/* d303 季節の空・月 (まえ: 空の季節表現、雲とか／夜は月のパターン、水面に映る): a band of painted clouds round the sky by season
   (春 霞とぼんやりした雲, 夏 入道雲, 秋 うろこ雲・すじ雲, 冬 低く平たい雲; 雨は一面の雲), drifting slowly with the wind; at night a
   moon by its phase (節間: moves on day by day; otherwise today's real moon), placed and lit from the sun's side, with its narrow
   path of light on the water. The season: the 節's, otherwise the month. One mesh + one sprite — light; looks only.
   スマホ軽量: clouds and the moon, no light path. */
const SKY3 = { r: 1150, elTop: 55, elBot: -2, drift: .0007, driftPer: .00035, moonDist: 1000, moonSize: 70, haloSize: 300, moonFrom: .06, moonTo: .72,
  tint: { day: 0xffffff, evening: 0xffa88e, night: 0x2a3142 }, rainTint: { day: 0xa8aeb4, evening: 0x9a8e88, night: 0x1c2029 },
  path: { w0: 4, w1: 60, a: 1.7, len: 650 }, synodic: 29.530589, newMoon: Date.UTC(2000, 0, 6, 18, 14) };
const sky3 = { mesh: null, key: '', tex: new Map(), moon: null, halo: null, path: null, moonKey: '', azOff: 0 };   // (azOff: for checks only)
function seasonNow() {
  const S = typeof setsu !== 'undefined' && setsu; if (S && fleet && fleet.setsu && S.season) return S.season;
  const m = new Date().getMonth() + 1; return m >= 3 && m <= 5 ? 'spring' : m >= 6 && m <= 8 ? 'summer' : m >= 9 && m <= 11 ? 'autumn' : 'winter';
}
function moonPhase() {   // 0 new → .5 full → 1
  const S = typeof setsu !== 'undefined' && setsu;
  if (S && fleet && fleet.setsu) { if (S.moon == null) S.moon = Math.random(); return (S.moon + (S.day || 0) / SKY3.synodic) % 1; }
  return (((Date.now() - SKY3.newMoon) / 864e5 / SKY3.synodic) % 1 + 1) % 1;
}
function cloudTex(style) {
  const W = Q === GFX.tiers.lite ? 1024 : 2048, tk = style + W; if (sky3.tex.has(tk)) return sky3.tex.get(tk);
  const H = W / 4, c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d'), k = W / 2048; let sd = { spring: 11, summer: 23, autumn: 37, winter: 51, rain: 77 }[style] || 5;
  const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647, R = (a, b) => a + (b - a) * rnd();
  const yOf = el => H * (1 - (el - SKY3.elBot) / (SKY3.elTop - SKY3.elBot));
  const puff = (x, y, r, a, col = '255,255,255', sx = 1) => { for (const dx of [0, -W, W]) { if (x + dx + r * sx < 0 || x + dx - r * sx > W) continue;
    g.save(); g.translate(x + dx, y); g.scale(sx, 1); const gr = g.createRadialGradient(0, 0, 0, 0, 0, r);
    gr.addColorStop(0, `rgba(${col},${a})`); gr.addColorStop(.55, `rgba(${col},${a * .55})`); gr.addColorStop(1, `rgba(${col},0)`);
    g.fillStyle = gr; g.beginPath(); g.arc(0, 0, r, 0, Math.PI * 2); g.fill(); g.restore(); } };
  const haze = (el, a) => { const gr = g.createLinearGradient(0, H, 0, yOf(el)); gr.addColorStop(0, `rgba(255,255,255,${a})`); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, yOf(el), W, H - yOf(el)); };
  // a heaped cloud: grey belly first, white tops over it
  const heap = (x, el, w, h, n, a, belly = '170,178,190') => { const y0 = yOf(el);
    for (let i = 0; i < n; i++) { const u = rnd(), px = x + (u - .5) * w, py = y0 - rnd() * h * (1 - Math.abs(u - .5) * 1.2), r = R(.18, .32) * Math.min(w, h * 2.2);
      puff(px, py + r * .35, r * 1.05, a * .55, belly); }
    for (let i = 0; i < n; i++) { const u = rnd(), px = x + (u - .5) * w * .92, py = y0 - h * .25 - rnd() * h * .8 * (1 - Math.abs(u - .5) * 1.2), r = R(.16, .28) * Math.min(w, h * 2.2); puff(px, py, r, a); } };
  if (style === 'spring') {
    haze(14, .55);
    for (let i = 0; i < 30; i++) heap(R(0, W), R(4, 26), R(140, 360) * k, R(26, 60) * k, 10, R(.32, .5), '200,208,220');
  } else if (style === 'summer') {
    haze(6, .35);
    for (let i = 0; i < 6; i++) {   // 入道雲: towers standing on the horizon
      const x = R(0, W), w = R(150, 300) * k, h = R(260, 420) * k, base = yOf(R(-1, 3));
      for (let j = 0; j < 46; j++) { const t = rnd(), py = base - t * h, ww = w * (.55 + .45 * Math.sin(t * Math.PI * .8)) + (t > .8 ? w * .6 * (t - .8) * 5 : 0);
        const px = x + (rnd() - .5) * ww, r = R(.16, .26) * w; puff(px, py + r * .3, r * 1.05, .5 * (1 - t * .6), '150,160,178'); puff(px - r * .1, py - r * .15, r * .95, .95 * (.55 + t * .45)); }
    }
    for (let i = 0; i < 14; i++) heap(R(0, W), R(10, 34), R(70, 150) * k, R(26, 48) * k, 8, R(.6, .85));
  } else if (style === 'autumn') {
    haze(5, .2);
    for (let p = 0; p < 9; p++) {   // うろこ雲: patches of small flecks in rows, high up
      const cx = R(0, W), cy = yOf(R(16, 42)), w = R(220, 420) * k, h = R(50, 90) * k, rot = R(-.3, .3);
      for (let i = 0; i < 260 * k + 120; i++) { const u = rnd() - .5, v = rnd() - .5; if (u * u * 4 + v * v * 4 > 1) continue;
        const x = cx + u * w * Math.cos(rot) - v * h * Math.sin(rot), y = cy + u * w * Math.sin(rot) * .3 + v * h, rr = R(4, 9) * k;
        puff(x, y + Math.sin(u * 40) * 3 * k, rr * 1.3, R(.75, 1), '255,255,255', 1.6); }
    }
    g.lineCap = 'round';
    for (let i = 0; i < 12; i++) {   // すじ雲: long thin streaks
      const x = R(0, W), y = yOf(R(30, 52)), L = R(260, 520) * k, bend = R(-40, 40) * k;
      for (let j = 0; j < 4; j++) { g.strokeStyle = `rgba(255,255,255,${R(.08, .16)})`; g.lineWidth = R(3, 9) * k;
        for (const dx of [0, -W, W]) { g.beginPath(); g.moveTo(x + dx, y + j * 3 * k); g.quadraticCurveTo(x + dx + L / 2, y + bend + j * 4 * k, x + dx + L, y + bend * .4 + j * 2 * k); g.stroke(); } }
    }
  } else if (style === 'winter') {
    haze(8, .3);
    for (let i = 0; i < 90; i++) { const x = R(0, W), el = R(3, 24), r = R(40, 90) * k * (1 - el / 40);   // 層積雲: low flat rolls, grey bellies
      puff(x, yOf(el) + r * .25, r, R(.35, .5), '158,166,178', 3.2); puff(x, yOf(el) - r * .1, r * .8, R(.4, .6), '236,240,244', 3.2); }
  } else {   // rain: one grey lid with darker lumps
    g.fillStyle = 'rgba(200,204,210,.9)'; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 120; i++) puff(R(0, W), R(0, H), R(40, 120) * k, R(.25, .45), '120,126,136', 2.5);
  }
  // fade out at the top edge of the band
  g.globalCompositeOperation = 'destination-out'; const gt = g.createLinearGradient(0, 0, 0, H * .18); gt.addColorStop(0, 'rgba(0,0,0,1)'); gt.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gt; g.fillRect(0, 0, W, H * .18);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; t.anisotropy = 4; sky3.tex.set(tk, t); return t;
}
function moonTex(f) {   // f: lit fraction 0…1, the lit side to +x
  const S = 128, c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d'), r = S * .46, o = S / 2;
  g.fillStyle = 'rgba(70,80,105,.55)'; g.beginPath(); g.arc(o, o, r, 0, Math.PI * 2); g.fill();   // earthshine
  g.save(); g.beginPath(); g.arc(o, o, r, 0, Math.PI * 2); g.clip();
  const lit = '#f4f1e4', ex = r * Math.abs(1 - 2 * f);
  g.fillStyle = lit; g.beginPath(); g.arc(o, o, r, -Math.PI / 2, Math.PI / 2); g.fill();   // the sun-side half
  if (f < .5) { g.globalCompositeOperation = 'destination-out'; g.beginPath(); g.ellipse(o, o, ex, r, 0, 0, Math.PI * 2); g.fill(); g.globalCompositeOperation = 'source-over';
    g.fillStyle = 'rgba(70,80,105,.55)'; g.beginPath(); g.ellipse(o, o, ex, r, 0, 0, Math.PI * 2); g.fill(); }
  else { g.beginPath(); g.ellipse(o, o, ex, r, 0, 0, Math.PI * 2); g.fill(); }
  g.fillStyle = 'rgba(150,150,140,.22)';   // a few 海
  for (const [x, y, rr] of [[.18, -.2, .22], [.32, .15, .16], [-.1, -.3, .14], [-.2, .2, .2], [.05, .38, .1]]) { g.beginPath(); g.arc(o + x * r, o + y * r, rr * r, 0, Math.PI * 2); g.fill(); }
  g.restore();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
/* d338 (まえ: ナイトレースの夜空に星を): one Points cloud on the sky dome — about 1500 stars (600 on スマホ軽量), fewer and
   dimmer over the city (なにわ), fading toward the horizon, a slow twinkle; clear nights only. One draw call */
const STARS = { n: 1500, nLite: 600, r: 1100, elMin: 4, city: .45 };
// d422 海辺の夜空 (まえ: 月と星もなにわと比べ物にならないくらいはっきり、海辺なのだから、反射も美しく): scenery 'seaside' (大村) —
// more and brighter stars and a faint Milky Way band, a bigger, clearer moon with a wider halo, a wider and brighter moon path on the water
const SEA3 = { stars: 1.55, n: 2600, nLite: 1100, size: 1.3, milky: 1800, milkyLite: 700, moon: 1.2, halo: 1.35, haloOp: 1.25, path: 1.9, pathW: 1.6 };
const seaSky = () => venueScenery(VENUE.id) === 'seaside';
// (まえ: 季節で星座を入れ替えて、簡易的なのでいい) the bright figures of the season, by eye not by the clock: [az°, el°, stars [dx°, dy°, bright 0…1, red?]]
// — one group ahead toward the 1M (+x), one toward the 2M, both on the side away from the stand; shapes as seen, not star charts
const CONST3 = {
  winter: [[-14, 20, [[-4, 7, 1, 1], [4, 6, .8], [-1.4, 0, .8], [0, .4, .8], [1.4, .8, .8], [-3, -6, .7], [4.5, -7, 1], [-1, 3.5, .4], [-.6, -2.5, .4]]],   // オリオン
           [194, 22, [[0, 0, 1], [-14, 13, .9], [14, 15, .7, 1]]]],   // 冬の大三角 (シリウス・プロキオン・ベテルギウス側)
  spring: [[-14, 22, [[-15, 2, .8], [-10, 4, .8], [-6, 4, .8], [-2, 3, .7], [4, 6, .9], [4, 0, .8], [-2, -1, .7]]],   // 北斗七星
           [194, 30, [[0, 0, 1, 1], [10, -14, .9], [-12, -6, .7]]]],   // 春の大三角 (アークトゥルス・スピカ・デネボラ)
  summer: [[-14, 22, [[0, 10, 1], [12, 14, .9], [5, -9, .95]]],   // 夏の大三角
           [194, 16, [[-8, 6, .6], [-5, 3, .7], [-2, 1, 1, 1], [0, -2, .7], [1, -5, .6], [3, -8, .6], [6, -9, .7], [9, -7, .7], [10, -4, .6]]]],   // さそり座
  autumn: [[-14, 15, [[0, 0, .8], [13, 0, .8], [13, 12, .8], [0, 12, .8], [-7, 15, .7], [-13, 18, .8]]],   // ペガスス四辺形とアンドロメダ
           [194, 24, [[-8, 0, .8], [-4, 4, .8], [0, 0, .8], [4, 4, .8], [8, 2, .8]]]] };   // カシオペヤ
let stars3 = null;
function makeStars() {
  const sea = seaSky(), lite = Q === GFX.tiers.lite, n = sea ? (lite ? SEA3.nLite : SEA3.n) : lite ? STARS.nLite : STARS.n, pos = [], mag = [], ph = [], red = [];
  let a = 12345; const rnd = () => { a = (a * 1103515245 + 12345) & 0x7fffffff; return a / 0x7fffffff; };
  for (let i = 0; i < n; i++) {
    const el = Math.asin(Math.sin(STARS.elMin * Math.PI / 180) + rnd() * (1 - Math.sin(STARS.elMin * Math.PI / 180))), az = rnd() * Math.PI * 2;
    pos.push(Math.cos(el) * Math.cos(az) * STARS.r, Math.sin(el) * STARS.r, Math.cos(el) * Math.sin(az) * STARS.r);
    mag.push(Math.pow(rnd(), 3) * .8); ph.push(rnd() * 6.28); red.push(0);
  }
  if (sea) {   // 天の川: faint stars thick along a great circle tilted across the sky, thinning off it
    const m = lite ? SEA3.milkyLite : SEA3.milky, tilt = .9, rot = 2.1;
    for (let i = 0; i < m; i++) {
      const u = rnd() * Math.PI * 2, off = (rnd() + rnd() + rnd() - 1.5) * .16;
      let x = Math.cos(u), y = off, z = Math.sin(u);
      const y2 = y * Math.cos(tilt) - z * Math.sin(tilt), z2 = y * Math.sin(tilt) + z * Math.cos(tilt), x3 = x * Math.cos(rot) - z2 * Math.sin(rot), z3 = x * Math.sin(rot) + z2 * Math.cos(rot);
      const L = Math.hypot(x3, y2, z3); if (y2 / L < Math.sin(STARS.elMin * Math.PI / 180)) continue;
      pos.push(x3 / L * STARS.r, y2 / L * STARS.r, z3 / L * STARS.r); mag.push(Math.pow(rnd(), 4) * .35); ph.push(rnd() * 6.28); red.push(0);
    }
  }
  for (const [az0, el0, pts] of CONST3[skySeason] || CONST3.autumn) for (const [dx, dy, b, r] of pts) {
    const el = (el0 + dy) * Math.PI / 180, az = (az0 + dx / Math.max(.3, Math.cos(el))) * Math.PI / 180;
    pos.push(Math.cos(el) * Math.cos(az) * STARS.r, Math.sin(el) * STARS.r, Math.cos(el) * Math.sin(az) * STARS.r); mag.push(.85 + .35 * b); ph.push(rnd() * 6.28); red.push(r ? 1 : 0);
  }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('mag', new THREE.Float32BufferAttribute(mag, 1)); geo.setAttribute('ph', new THREE.Float32BufferAttribute(ph, 1)); geo.setAttribute('red', new THREE.Float32BufferAttribute(red, 1));
  const mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
    uniforms: { t: { value: 0 }, k: { value: 1 }, dpr: { value: 1 }, sz: { value: sea ? SEA3.size : 1 } },
    vertexShader: `attribute float mag, ph, red; uniform float t, k, dpr, sz; varying float vA, vR;
      void main(){ vR = red; float h = normalize(position).y; vA = k * (.4 + .8 * mag) * smoothstep(.05, .35, h) * (.8 + .2 * sin(t * (1.5 + ph) + ph * 7.));
        gl_PointSize = (1. + 2. * mag) * dpr * sz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
    fragmentShader: `varying float vA, vR; void main(){ vec2 d = gl_PointCoord - .5; float r = dot(d, d) * 4.; if (r > 1.) discard; float a = min(1., vA) * (1. - r); gl_FragColor = vec4(mix(vec3(.92, .95, 1.), vec3(1., .62, .45), vR) * a, a); }` });
  stars3 = new THREE.Points(geo, mat); stars3.frustumCulled = false; stars3.renderOrder = -1.45;   // (over the night sky band, which would otherwise veil them)
  stars3.lite = lite; stars3.season = skySeason; stars3.sea = sea; scene.add(stars3);
}
function starsStep(rain) {
  const on = tod === 'night' && !rain && mode !== 'top';
  if (!stars3 && !on) return;
  if (!stars3 || stars3.lite !== (Q === GFX.tiers.lite) || stars3.season !== skySeason || stars3.sea !== seaSky()) { if (stars3) { scene.remove(stars3); stars3.geometry.dispose(); stars3.material.dispose(); } makeStars(); }
  stars3.visible = on; if (!on) return;
  stars3.position.copy(camera.position).setY(0);
  const U = stars3.material.uniforms; U.t.value = performance.now() / 1000; U.k.value = { urban: STARS.city, seaside: SEA3.stars }[venueScenery(VENUE.id)] || 1;   // d422: was 'not standard' = city, so 大村 got the city's dim sky U.dpr.value = renderer ? renderer.getPixelRatio() : 1;
}
/* d422 大型ビジョン (まえ: 重いのはリプレイ側、ゲームは軽いのを — 選手6人の情報を横に並べて): one canvas on the big screen's face,
   redrawn only when something on it changes (the order, the lap, an out boat) — six columns by lane: the lane colour and number,
   the name (or class), class, course; once the race is on, each column also shows its running place, the leader's column lit. */
// (まえ: 将来は広告も入れられるように、選手紹介と切り替え): the screen shows SLIDES in turn, each for `sec` s. 'card' = the six
// racers; 'venue' = the venue's name and the race; 'ad' = one picture from VISION.ads in turn (skipped while there are none). To put ads
// in later: VISION.ads.push({ src: 'ads/xxx.webp' }) (any wide picture, drawn to fill the screen); no other change needed.
const VISION = { h: 256, bg: '#05080f', ink: '#e8eef6', dim: '#8796a8', lit: '#ffd25a',
  slides: [{ id: 'card', sec: 12 }, { id: 'ad', sec: 6 }], ads: [{ draw: 'gp' }] };   // d422 (まえ: 会場名は出さず、本物のGPの宣伝を): no venue slide
// the real GRAND PRIX's dates, drawn by us (text only — not the official emblem or banner art)
const VISION_GP = { top: '41st グランプリ', title: 'THE GRAND PRIX', year: '2026.', days: [['12/15', 'TUE'], ['16', 'WED'], ['17', 'THU'], ['18', 'FRI'], ['19', 'SAT'], ['20', 'SUN']], col: '#ffe81a' };
const vision = { mesh: null, cv: null, tex: null, key: '', t: 0, i: 0, at: 0, ad: 0, img: new Map() };
function visionAd() {   // the current ad's picture once it has loaded (null until then / when there are none)
  const A = VISION.ads; if (!A.length) return null; const a = A[vision.ad % A.length]; if (!a) return null; if (a.draw) return a; if (!a.src) return null;
  let im = vision.img.get(a.src); if (!im) { im = new Image(); im.onload = () => { vision.key = ''; }; im.src = a.src; vision.img.set(a.src, im); }
  return im.complete && im.naturalWidth ? im : null;
}
function visionStep() {
  const M = vision.mesh; if (!M || !M.parent || typeof fleet === 'undefined' || !fleet) return;
  const now = performance.now(); if (now - vision.t < 300) return; vision.t = now;
  // the slide: on to the next once this one's time is up (an ad slide with nothing to show is passed over)
  const S = VISION.slides; if (!vision.at) vision.at = now;
  if (now - vision.at > (S[vision.i % S.length].sec || 8) * 1000) { const was = S[vision.i % S.length].id; vision.i++; vision.at = now; if (was === 'ad') vision.ad++; }
  for (let k = 0; k < S.length && S[vision.i % S.length].id === 'ad' && !visionAd(); k++) vision.i++;
  const slide = S[vision.i % S.length].id;
  const on = fleet.boats.some(r => r.st != null), rank = fleet.rank || fleet.boats;
  const key = slide + vision.ad + (on ? 'r' : 'c') + rank.map(r => r.no + (r.out || r.flying || r.dq ? 'x' : '') + (r.fin != null ? 'f' : '')).join('') + '|' + fleet.boats.map(r => r.trait ? r.trait.course : 0).join('') + tod;
  if (key === vision.key) return; vision.key = key;
  const H = VISION.h, W = Math.round(H * (M.userData.aspect || 7)); if (!vision.cv) { vision.cv = document.createElement('canvas'); }
  const cv = vision.cv; if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; if (vision.tex) { vision.tex.dispose(); vision.tex = null; } }
  const g = cv.getContext('2d'); g.fillStyle = VISION.bg; g.fillRect(0, 0, W, H);
  const cw = W / 6, font = s => `bold ${s}px "Zen Kaku Gothic New", "Hiragino Sans", sans-serif`;
  if (slide === 'ad' && visionAd() && visionAd().draw === 'gp') {
    const G = VISION_GP; g.fillStyle = '#000'; g.fillRect(0, 0, W, H); g.fillStyle = G.col; g.textBaseline = 'alphabetic'; g.textAlign = 'left';
    const it = (txt, x, y, px) => { g.save(); g.translate(x, y); g.transform(1, 0, -.18, 1, 0, 0); g.font = `900 ${px}px "Arial Black", "Helvetica Neue", "Zen Kaku Gothic New", sans-serif`; g.fillText(txt, 0, 0); const w = g.measureText(txt).width; g.restore(); return w; };
    g.save(); g.font = `900 ${H * .5}px "Arial Black", sans-serif`; const tw = g.measureText(G.title).width; g.restore();
    const k = Math.min(1, (W * .9) / (tw * 1.05)), x0 = Math.max(W * .03, (W - tw * k) / 2);   // the block centred
    it(G.top, x0 + H * .1, H * .2, H * .15); it(G.title, x0, H * .63, H * .5 * k);
    let x = x0 + H * .05; x += it(G.year, x, H * .93, H * .13) + H * .03;
    for (const [d, w] of G.days) { x += it(d, x, H * .96, H * .3) + H * .02; g.font = `bold ${H * .07}px sans-serif`; w.split('').forEach((c, j) => g.fillText(c, x, H * .74 + j * H * .08)); x += H * .1; if (x > W * .97) break; }
  } else if (slide === 'ad') { const im = visionAd(); if (im) { const k = Math.max(W / im.naturalWidth, H / im.naturalHeight), iw = im.naturalWidth * k, ih = im.naturalHeight * k; g.drawImage(im, (W - iw) / 2, (H - ih) / 2, iw, ih); } }
  else if (slide === 'venue') {
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = VISION.ink; g.font = font(H * .42); g.fillText(VENUE.name || '', W / 2, H * .42);
    g.fillStyle = VISION.lit; g.font = font(H * .16); g.fillText('Honor for GP', W / 2, H * .8);
  } else fleet.boats.forEach((r, i) => {
    const x = i * cw, col = r.col || LANE_COL[i], place = rank.indexOf(r) + 1, out = r.out || r.flying || r.dq, lead = on && place === 1 && !out;
    g.fillStyle = lead ? '#1a1608' : i % 2 ? '#0a1018' : '#070b13'; g.fillRect(x + 2, 0, cw - 4, H);
    g.fillStyle = col[0]; g.fillRect(x + 8, 10, H * .42, H * .42); g.fillStyle = col[1]; g.font = font(H * .34); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(r.no, x + 8 + H * .21, 10 + H * .22);
    g.textAlign = 'left'; g.fillStyle = VISION.ink; g.font = font(H * .17);
    const nm = r.name || (r.player ? 'あなた' : `${r.no}号艇`); g.fillText(nm.length > 7 ? nm.slice(0, 7) : nm, x + 16 + H * .42, 10 + H * .12);
    g.fillStyle = VISION.dim; g.font = font(H * .13);
    const cls = typeof profJa === 'function' ? profJa(r.prof) : (r.prof && r.prof.name) || ''; g.fillText(String(cls).slice(0, 10), x + 16 + H * .42, 10 + H * .32);
    g.fillText(r.trait && r.trait.course ? `${r.trait.course}コース` : '進入前', x + 12, H * .66);
    if (on) { g.textAlign = 'right'; g.fillStyle = out ? '#c0392b' : lead ? VISION.lit : VISION.ink; g.font = font(H * .36);
      g.fillText(out ? (r.flying ? 'F' : '欠') : r.fin != null ? `${place}着` : `${place}`, x + cw - 14, H * .74); }
  });
  if (!vision.tex) { vision.tex = new THREE.CanvasTexture(cv); vision.tex.colorSpace = THREE.SRGBColorSpace; vision.tex.anisotropy = 4; }
  else vision.tex.needsUpdate = true;
  const m = M.material; if (m.emissiveMap !== vision.tex) { m.map = vision.tex; m.emissiveMap = vision.tex; m.color.set(0xffffff); m.emissive.set(0xffffff); m.emissiveIntensity = tod === 'night' ? .9 : tod === 'evening' ? .75 : .6; m.needsUpdate = true; }
}
function skyStep(dt) {
  const e = typeof waterEnv !== 'undefined' && fleet && waterEnv, rain = !!(e && e.rain), style = rain ? 'rain' : skySeason || 'autumn';
  const show = mode !== 'top';
  if (!sky3.mesh) {
    const el0 = SKY3.elBot * Math.PI / 180, el1 = SKY3.elTop * Math.PI / 180;
    const geo = new THREE.SphereGeometry(SKY3.r, 48, 8, 0, Math.PI * 2, Math.PI / 2 - el1, el1 - el0);
    sky3.mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ transparent: true, side: THREE.BackSide, fog: false, depthWrite: false }));
    sky3.mesh.renderOrder = -1.5; scene.add(sky3.mesh);
  }
  const key = style + '|' + tod + '|' + (Q === GFX.tiers.lite ? 'l' : 'h');
  if (key !== sky3.key) { sky3.key = key; const m = sky3.mesh.material; m.map = cloudTex(style); m.color.set((rain ? SKY3.rainTint : SKY3.tint)[tod] || 0xffffff); m.opacity = tod === 'night' && !rain ? .8 : 1; m.needsUpdate = true; }
  sky3.mesh.visible = show; sky3.mesh.position.copy(camera.position).setY(0);
  if (!paused) sky3.mesh.rotation.y += dt * (SKY3.drift + Math.min(WX3.wv, 8) * SKY3.driftPer);
  starsStep(rain);   // d338
  // the moon
  const ph = moonPhase(), on = show && tod === 'night' && !rain && ph > SKY3.moonFrom && ph < SKY3.moonTo;
  if (!sky3.moon) {
    sky3.moon = new THREE.Sprite(new THREE.SpriteMaterial({ depthWrite: false, fog: false, transparent: true })); sky3.moon.renderOrder = -1; scene.add(sky3.moon);
    sky3.halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glareTex(64, [[0, 'rgba(220,230,255,.55)'], [.3, 'rgba(190,205,240,.16)'], [1, 'rgba(160,180,230,0)']]), blending: THREE.AdditiveBlending, depthWrite: false, fog: false, transparent: true }));
    sky3.halo.renderOrder = -1.2; scene.add(sky3.halo);
  }
  if (!sky3.path && Q !== GFX.tiers.lite) { sky3.path = glintPath(); const U = sky3.path.material.uniforms; U.w0.value = SKY3.path.w0; U.w1.value = SKY3.path.w1; U.col.value.set(0xc8d6ff); scene.add(sky3.path); }
  sky3.moon.visible = sky3.halo.visible = on; if (sky3.path) sky3.path.visible = on && Q !== GFX.tiers.lite && (mode === 'racer' || mode === 'chase');
  if (!on) return;
  const f = (1 - Math.cos(ph * Math.PI * 2)) / 2, fk = Math.round(f * 40);
  if (sky3.moonKey !== fk) { sky3.moonKey = fk; if (sky3.moon.material.map) sky3.moon.material.map.dispose(); sky3.moon.material.map = moonTex(fk / 40); sky3.moon.material.needsUpdate = true; }
  // in the evening the moon stands its phase × 360° east of the (just set) sun: 三日月 low in the west, 上弦 high in the south, 満月 rising in the east
  const sunAz = Math.atan2(SUN_OFF.z, SUN_OFF.x), az = sunAz + ph * Math.PI * 2 + sky3.azOff, el = (ph <= .5 ? 6 + 9 * Math.pow(Math.max(0, Math.sin(ph * Math.PI * 2)), 1.5) : Math.max(4, 6 - (ph - .5) * 12)) * Math.PI / 180;   // kept low (6–15°) so it shows from the boat
  const cp = camera.position, dx = Math.cos(az) * Math.cos(el), dz = Math.sin(az) * Math.cos(el), dy = Math.sin(el), D = SKY3.moonDist;
  const sea = seaSky();
  sky3.moon.position.set(cp.x + dx * D, cp.y + dy * D, cp.z + dz * D); sky3.moon.scale.setScalar(SKY3.moonSize * (sea ? SEA3.moon : 1));
  sky3.halo.position.copy(sky3.moon.position); sky3.halo.scale.setScalar(SKY3.haloSize * (.45 + .55 * f) * (sea ? SEA3.halo : 1)); sky3.halo.material.opacity = Math.min(1, (.5 + .5 * f) * (sea ? SEA3.haloOp : 1));
  // turn the lit side toward the sun (below the horizon) on screen
  camera.updateMatrixWorld(); const E = camera.matrixWorld.elements;   // camera right = column 0, up = column 1
  const tx = Math.cos(sunAz) * .98 - dx, ty = -.2 - dy, tz = Math.sin(sunAz) * .98 - dz;   // moon → sun (just under the horizon), in the sky
  sky3.moon.material.rotation = Math.atan2(tx * E[4] + ty * E[5] + tz * E[6], tx * E[0] + ty * E[1] + tz * E[2]);
  if (sky3.path && sky3.path.visible) {
    sky3.path.position.set(cp.x, .05, cp.z); sky3.path.rotation.y = -az; sky3.path.scale.set(SKY3.path.len, 1, SKY3.path.w1 * (sea ? SEA3.pathW : 1));
    const U = sky3.path.material.uniforms; U.t.value = performance.now() / 1000; U.a.value = SKY3.path.a * (.25 + .75 * f) * (1.1 - el / 1.2) * (sea ? SEA3.path : 1);
  }
}

/* d300 (まえ: グラフィック効果 1 見た目の波（うねり）, 設定で選ぶ・スマホ軽量は無し): a dense grid of water that follows the eye and
   swells with the day's 波高 and wind (three long crossing waves along the wind); the flat water is dropped a little under it.
   Boats ride it (hull heave and nose only). Looks only: the race still sees one course-wide wave number. */
const SWELL = { key: 'honorGP.swell3d', on: false, size: 360, seg: 144, base: .05, perCm: .006, max: .42, under: -.5, edge: .82,
  waves: [[0, 17, .55, 1], [.45, 11, .3, 1.35], [-.6, 7, .15, 1.8]] };   // [angle off the wind, length m, share of height, speed ×]
try { SWELL.on = localStorage.getItem(SWELL.key) === 'on'; } catch (e) {}
const swell = { mesh: null, amp: 0, ux: 1, uy: 0, t: 0, U: null };
function swellAmp() { return Math.min(SWELL.max, SWELL.base + fin(WX3.wave) * SWELL.perCm); }
function swellDir() { return WX3.wv > .3 ? [WX3.ux, WX3.uy] : [.94, .34]; }
function swellH(x, y) {   // the same sum as the shader, for the boats
  if (!swell.mesh || !swell.mesh.visible) return 0;
  const [ux, uy] = [swell.ux, swell.uy]; let h = 0;
  for (const [ang, L, k, sp] of SWELL.waves) {
    const c = Math.cos(ang), s2 = Math.sin(ang), dx = ux * c - uy * s2, dy = ux * s2 + uy * c, w = Math.PI * 2 / L;
    h += Math.sin((x * dx + y * dy) * w - swell.t * Math.sqrt(9.8 * w) * sp * .5) * k;
  }
  return h * swell.amp;
}
function swellBuild(water, g) {
  swell.mesh = null;
  if (Q === GFX.tiers.lite) return;
  const geo = new THREE.PlaneGeometry(SWELL.size, SWELL.size, SWELL.seg, SWELL.seg); geo.rotateX(-Math.PI / 2);
  const m = water.material.clone(), reflect = waterNow() === 'reflect' && refl;
  const U = swell.U = { swT: { value: 0 }, swA: { value: 0 }, swD: { value: new THREE.Vector2(1, 0) }, swMin: { value: new THREE.Vector2(COURSE.xMin, COURSE.yMin) },
    swSize: { value: new THREE.Vector2(COURSE.xMax - COURSE.xMin, COURSE.yMax - COURSE.yMin) }, swHalf: { value: SWELL.size / 2 }, swC: { value: new THREE.Vector2() } };
  const W = SWELL.waves.map(([a, L, k, sp]) => `vec4(${a.toFixed(3)}, ${L.toFixed(3)}, ${k.toFixed(3)}, ${sp.toFixed(3)})`).join(',');
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, U);
    if (reflect) Object.assign(sh.uniforms, { tRefl: { value: refl.rt.texture }, reflTm: { value: refl.tm }, reflK: { value: GFX.refl.k }, reflD: { value: GFX.refl.distort } });
    sh.vertexShader = `uniform float swT, swA, swHalf; uniform vec2 swD, swMin, swSize, swC; ${reflect ? 'uniform mat4 reflTm; varying vec4 vReflUv;' : ''}
      const vec4 SWW[3] = vec4[3](${W});
      vec3 swell(vec2 p){ float h = 0.; vec2 gr = vec2(0.);
        for (int i = 0; i < 3; i++) { vec4 q = SWW[i]; float c = cos(q.x), s = sin(q.x); vec2 d = vec2(swD.x*c - swD.y*s, swD.x*s + swD.y*c);
          float w = 6.2831853 / q.y, ph = dot(p, d) * w - swT * sqrt(9.8 * w) * q.w * .5; h += sin(ph) * q.z; gr += d * (w * cos(ph) * q.z); }
        return vec3(h, gr) * swA; }
      float swFade(vec2 p){ vec2 r = abs(p - swC) / swHalf; return 1. - smoothstep(${SWELL.edge.toFixed(2)}, 1., max(r.x, r.y)); }
      ` + sh.vertexShader
      .replace('#include <beginnormal_vertex>', `vec4 swWp = modelMatrix * vec4(position, 1.); vec3 swS = swell(swWp.xz); float swF = swFade(swWp.xz);
        vec3 objectNormal = normalize(vec3(-swS.y * swF, 1., -swS.z * swF));
        #ifdef USE_TANGENT
          vec3 objectTangent = vec3( tangent.xyz );
        #endif`)
      .replace('#include <begin_vertex>', `vec3 transformed = vec3(position); { vec2 swP = (modelMatrix * vec4(position, 1.)).xz; float swG = swFade(swP);
        transformed.y += swell(swP).x * swG + ${SWELL.under.toFixed(2)} * (1. - swG) * .9; }
        ${reflect ? 'vReflUv = reflTm * vec4((modelMatrix * vec4(transformed, 1.)).xyz, 1.0);' : ''}`)
      .replace('#include <uv_vertex>', `#include <uv_vertex>
        { vec2 wuv = ((modelMatrix * vec4(position, 1.)).xz - swMin) / swSize;
        #ifdef USE_MAP
          vMapUv = ( mapTransform * vec3( wuv, 1 ) ).xy;
        #endif
        #ifdef USE_NORMALMAP
          vNormalMapUv = ( normalMapTransform * vec3( wuv, 1 ) ).xy;
        #endif
        #ifdef USE_EMISSIVEMAP
          vEmissiveMapUv = ( emissiveMapTransform * vec3( wuv, 1 ) ).xy;
        #endif
        }`);
    if (reflect) sh.fragmentShader = 'uniform sampler2D tRefl; uniform float reflK; uniform float reflD; varying vec4 vReflUv;\n' + sh.fragmentShader.replace('#include <opaque_fragment>',
      '#include <opaque_fragment>\n { vec2 ruv = vReflUv.xy / vReflUv.w + normal.xy * reflD; vec3 rc = texture2D(tRefl, ruv).rgb;\n' +
      '   float fr = reflK * (0.18 + 0.82 * pow(1.0 - clamp(abs(dot(normalize(vViewPosition), normal)), 0.0, 1.0), 3.0));\n' +
      '   gl_FragColor.rgb = mix(gl_FragColor.rgb, rc, fr); }');
  };
  m.customProgramCacheKey = () => 'hfgp-swell' + (reflect ? '-r' : '');
  const mesh = new THREE.Mesh(geo, m); mesh.receiveShadow = water.receiveShadow; mesh.frustumCulled = false; mesh.visible = false;
  g.add(mesh); swell.mesh = mesh;
}
function swellStep(dt) {
  const on = SWELL.on && swell.mesh && world && (mode === 'racer' || mode === 'chase');
  if (!swell.mesh) return;
  swell.mesh.visible = !!on; world.water.position.y = on ? SWELL.under : 0;
  if (!on) return;
  swell.amp = swellAmp(); [swell.ux, swell.uy] = swellDir(); swell.t = time;
  const cp = camera.position, cell = SWELL.size / SWELL.seg;
  swell.mesh.position.set(Math.round(cp.x / cell) * cell, 0, Math.round(cp.z / cell) * cell);
  const U = swell.U; U.swT.value = swell.t; U.swA.value = swell.amp; U.swD.value.set(swell.ux, swell.uy); U.swC.value.set(swell.mesh.position.x, swell.mesh.position.z);
}

/* ---------- frame ---------- */
const PWR = { key: 'honorGP.fps3dCap', cap: 0, idleFps: 5, next: 0 };
try { PWR.cap = +localStorage.getItem(PWR.key) || 0; } catch (e) {}
const OVL = [...document.querySelectorAll('.overlay')].filter(o => o.id !== 'start');
{ const el = $('fpsCap3d'); if (el) { el.value = String(PWR.cap || 0); el.addEventListener('change', e => {
  PWR.cap = +e.target.value || 0; try { localStorage.setItem(PWR.key, String(PWR.cap)); } catch (x) {} }); } }
let last = 0, lost = false, draws3d = 0, ms3d = 0;
function render(now) {
  requestAnimationFrame(render);
  if (typeof TM !== 'undefined' && TM.run) return;   // d491 テストモード「まとめて測る」: no drawing behind it
  pillText();   // d286: the 視点 pill follows the 2D カメラ too (cheap: only writes on a change)
  if (mode === '2d' || !set || lost) { if (canvas.style.display !== 'none') { canvas.style.display = 'none'; light2d(false); syncCredit(); } if (lens.cv) lens.cv.style.display = 'none'; if (glare.cv) glare.cv.style.display = 'none'; return; }
  // d336 (まえ: 電池消費が激しい → 省電力): 3Dのfps上限 (設定 なし／45／30) and, behind a menu / 結果 / 設定 or while paused,
  // only 5 pictures a second (the race keeps its own 1/120 s steps; only the 3D picture is drawn less often)
  const idle = paused || !running || OVL.some(o => !o.hidden);
  const capFps = Math.min(Q.fps || 999, PWR.cap || 999), FRAME_MS = idle ? 1000 / PWR.idleFps : capFps < 999 ? 1000 / capFps : 0;   // (スマホ軽量: 30 fps)
  if (FRAME_MS) { if (now < PWR.next - 2) return; PWR.next = Math.max(PWR.next + FRAME_MS, now - FRAME_MS); } else PWR.next = now;   // (45 on a 60 Hz screen: 3 frames of 4)
  if (!idle) slowWatch(now, capFps < 999 ? 1000 / capFps : 0); else slowW.t = 0;
  if (canvas.style.display !== 'block') { canvas.style.display = 'block'; light2d(true); syncCredit(); }
  draws3d++;   // d282 性能ログ: the 3D frames actually drawn (スマホ軽量 draws every other one)
  const t3 = performance.now();
  try { frame3d(now); } catch (e) { console.warn('3D視点:', e); if (!render.warned) { render.warned = true; } }
  ms3d = performance.now() - t3;   // d283 性能ログ: CPU time of one 3D frame (the GPU runs on after it)
}
// while the 3D view is up, the 2D course underneath is drawn to a 1×1 canvas (next to nothing), and the light-3D boat
// sprites (another WebGL canvas) are not rendered; the 2D HUD, mini map and controls stay
const _prep = window.Boat3D && Boat3D.prepare;
function light2d(on) {
  const cv = document.getElementById('cv');
  if (window.Boat3D && _prep) Boat3D.prepare = on ? () => false : _prep;
  window.SKIP2D = on;   // d284: view.js draw() skips the course altogether
  if (on) { cv.width = 1; cv.height = 1; } else if (typeof resize === 'function') resize();
}
function frame3d(now) {
  const cv = document.getElementById('cv'); if (cv.width !== 1) { cv.width = 1; cv.height = 1; }
  const dt = Math.min(.1, (now - (last || now)) / 1000); last = now;
  // d328 (まえ: リプレイ録画を縦持ち画面に): View3D.frameAspect (w/h) narrows the 3D picture to that shape, centred — the 9:16 video
  let w = innerWidth; const h = innerHeight, fa = window.View3D.frameAspect, dpr = fa && window.View3D.frameH ? Math.min(3, Math.max(dprFor(w, h), window.View3D.frameH / h)) : dprFor(w, h);   // (the narrow picture drawn sharp enough for the video's height)
  if (fa && w / h > fa) w = Math.round(h * fa);
  { const cw = fa ? w + 'px' : '100%', cl = fa ? Math.round((innerWidth - w) / 2) + 'px' : '0px'; if (canvas.style.width !== cw) canvas.style.width = cw; if (canvas.style.left !== cl) canvas.style.left = cl; }
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) { renderer.setPixelRatio(dpr); renderer.setSize(w, h, false); camera.aspect = w / h; }
  const t = todNow();
  const ssn = seasonNow();   // d303
  const cw = typeof crowdFull === 'function' && crowdFull() ? 'full' : '';   // d463 GP期間の満員
  if (t !== tod || VENUE.id !== venueId || ssn !== skySeason || cw !== crowdNow) { tod = t; venueId = VENUE.id; skySeason = ssn; crowdNow = cw; buildWorld(); }
  world.dist.visible = !!fleet; world.deco.visible = mode === 'top'; wxApply();
  if (world_clockHand && typeof SS !== 'undefined') {   // d291: the same hand as the HUD clock (view.js): at the top while waiting, one turn per CLOCK s
    const live = SS.phase !== 'off' && SS.phase !== 'entry';
    world_clockHand.rotation.z = live ? -Math.max(0, time - SS.t0) / CLOCK * Math.PI * 2 : 0;
  }
  for (const a of actors.values()) a.root.visible = false;
  for (const r of topRings.values()) r.visible = false;
  const rows = rowsNow(), me = targetRow().b, focal = h / 2 / Math.tan(camera.fov * Math.PI / 360);
  // d343 (まえ: 3Dのモデルは2Dの新モデルより粗い): the LOD was picked by CSS pixels — a phone (411 px tall) showed its own boat
  // in 追尾 on the middle model. Now by the real pixels drawn (× pixel ratio), and the phone tiers lean finer (Q.lod)
  const lodK = Q.lod * (renderer.getPixelRatio() || 1);
  for (const row of rows) {
    const b = row.b, inp = row.inp || {}, a = actorFor(row);
    const capsized = fin(b.cap) > 0 && !b.fallen, gone = fin(b.cap) > 0 || b.fallen, cm = accMotion(b, capsized, gone);
    const nose = cm ? cm.nose : lim((typeof willieMotion === 'function' ? willieMotion(b).nose : (b.wil || 0) * .30) + (b.trim || 0) * .14 + (b.porp || 0) * .045 * Math.sin(time * 18) + (b.hv || 0) * .025, -.12, .75);
    const rb = typeof rideBob === 'function' ? rideBob(b) : { h: 0, nose: 0 };   // d266 走りの揺れ (looks only)
    const sw = swellH(b.x, b.y), swN = sw ? (swellH(b.x + Math.cos(b.a) * 1.5, b.y + Math.sin(b.a) * 1.5) - swellH(b.x - Math.cos(b.a) * 1.5, b.y - Math.sin(b.a) * 1.5)) / 3 : 0;   // d300 riding the swell
    a.setGameTransform({ x: b.x, y: b.y, hop: cm ? cm.hop + sw : fin(b.hop) + rb.h + sw + (typeof willieMotion === 'function' ? willieMotion(b).h * .5 : 0), modelYaw: -Math.PI / 2 - (cm ? b.a : hullA(b)), modelBank: cm ? cm.bank : lim(b.bank, -.65, .65) * V3.bank, nose: cm ? cm.nose : nose + rb.nose + swN + (typeof tiltNoseDeg === 'function' ? tiltNoseDeg(b, inp.thr) * D2R : 0) });   // d420 チルトの浮き
    const dist = Math.hypot(b.x - camera.position.x, b.y - camera.position.z) || 1;
    a.chooseLOD((mode === 'top' ? 3.3 * (cam.S || 20) : 3.3 * focal / dist) * lodK);
    // d280 (まえ: モンキーターンやウィリーターンの姿勢): the replay's 0.28 turn poses — 体重移動 smoothed over ~0.2 s, モンキー
    // from how far it is leaned (and only at speed), ウィリー from wil, the right hand on the wheel rim (as render_replay.py)
    const ps = poseS.get(b) || { roll: 0 }; ps.roll += (lim(inp.roll, -1, 1) - ps.roll) * Math.min(1, dt / .1); poseS.set(b, ps);
    let tu = lim((Math.abs(ps.roll) - .25) / .55, 0, 1); tu = tu * tu * (3 - 2 * tu) * lim((fin(b.v) - 3) / 4, 0, 1);
    a.updatePose({ pitch: lim((b.wil || 0) > .3 && !(fin(b.cap) > 0) ? Math.min(inp.pitch || 0, -.7) : inp.pitch, -1, 1),   /* d272: ウィリー中は体を後ろへ */ roll: cm ? cm.roll : lim(ps.roll, -1, 1), steer: -lim(inp.steer, -1, 1) * .30, propAngle: time * (12 + lim(b.v / 23, 0, 1) * 90),
      turn: gone ? 0 : tu, willie: capsized ? 0 : lim(fin(b.wil) / .6, 0, 1), wheel: lim(inp.steer, -1, 1) });
    const lv = a.levels[a.lod]; if (lv && lv.racer) lv.racer.visible = (!gone || (cm && cm.rider)) && !(mode === 'racer' && b === me);
    a.root.visible = true; flagStep(a, row, dt); accRider(a, cm);
    if (mode === 'top' && !gone) { const tr = topRing(row.no || 1); tr.position.set(b.x, TOP3.ringY, b.y); tr.visible = true; }
  }
  markStep(dt, rows);
  // タイムアタックのゴースト (自己ベスト・相手): the same poses the 2D game draws, see-through
  ashiZones3();   // d358 足合わせの得点の輪
  for (const gh of ghostActors.values()) gh.root.visible = false;
  if (typeof taGhostsNow === 'function') for (const { b, kind } of taGhostsNow()) {
    const a = ghostActor(kind);
    a.setGameTransform({ x: b.x, y: b.y, hop: 0, modelYaw: -Math.PI / 2 - hullA(b), modelBank: 0, nose: 0 });
    a.chooseLOD((mode === 'top' ? 3.3 * (cam.S || 20) : 3.3 * focal / (Math.hypot(b.x - camera.position.x, b.y - camera.position.z) || 1)) * lodK);
    a.updatePose({ pitch: .8, propAngle: time * 60 }); a.root.visible = true;   // d403: ghosts ride 伏せ (pitch 0 is now the upright 正座)
  }
  { const ws = fleet ? fleet.boats.filter(r => !r.gone).map(r => r.wake) : [wake]; if (wrealOn()) drawWakesReal(ws); else { if (wrMesh) wrMesh.visible = false; if (wakeMesh) wakeMesh.visible = true; drawWakes(ws); } drawCrossPeaks(ws, lastGameT == null ? 0 : lim(time - lastGameT, 0, .1)); }   // d334; d396 三角波
  swellFxStep();
  if (spray3 || rippleTex) {
    const sdt = lastGameT == null ? 0 : lim(time - lastGameT, 0, .1); lastGameT = time;   // the race clock (a demo can run fast)
    if (spray3) { stepSpray(sdt > 0 ? rows : [], sdt); spray3.pts.material.uniforms.scale.value = h / 2 / Math.tan(camera.fov * Math.PI / 360);
      spray3.pts.material.uniforms.tint.value.set(tod === 'night' ? 0x9fb2c8 : tod === 'evening' ? 0xffe2c8 : 0xffffff); }
    if (spray3 && FX.on) { if (!wallMesh) makeWall(); wallMesh.visible = true; drawWalls(rows); wallMesh.material.uniforms.tint.value.copy(spray3.pts.material.uniforms.tint.value); }   // d287
    else if (wallMesh) wallMesh.visible = false;
    if (rippleTex && !paused) { const d = WX3.wv > .3 ? (.4 + WX3.wv * .35) / 4.5 : 0; rippleTex.offset.x += dt * (.018 - WX3.ux * d); rippleTex.offset.y += dt * (.011 - WX3.uy * d); }   // d271: downwind like the 2D ripples
  }
  placeCamera(dt); stepRain();
  { const sdt2 = paused ? 0 : dt; lensStep(sdt2, rows, me); }   // d287 (after the camera: the lens is where it is now)
  // 上空: no fog over the 600–900 m to the water (the weather's fog object is kept and put back on the way out)
  if (mode === 'top') { const f = scene.fog; if (f && (!fogKeep || fogKeep.f !== f)) fogKeep = { f, near: f.near, far: f.far }; if (f) { f.near = 1e6; f.far = 1e6 + 1; } }
  else if (fogKeep) { if (scene.fog === fogKeep.f) { scene.fog.near = fogKeep.near; scene.fog.far = fogKeep.far; } fogKeep = null; }
  sun.position.set(me.x + SUN_OFF.x, 120, me.y + SUN_OFF.z); sun.target.position.set(me.x, 0, me.y);
  glareStep(tod);   // d299
  skyStep(dt);   // d303
  visionStep();   // d422
  swellStep(dt);   // d300
  if (sun.castShadow) sun.shadow.camera.updateProjectionMatrix();
  camera.updateMatrixWorld(); if (refl && mode !== 'top' && !window.View3D.draw) renderReflection(w * dpr, h * dpr);   // 上空: the mirror would only show the sky
  if (window.View3D.draw) window.View3D.draw({ THREE, renderer, scene, camera, actors, me, w, h, mode });   // d512: another picture of the same boats in place of this one
  else renderer.render(scene, camera);
  if (window.recAfter3D) window.recAfter3D();   // d304 簡易リプレイ動画 (rec.js): copy this frame while it is fresh
}

/* ---------- the switch: a pill in the top bar and the V key ---------- */
function setMode(m, keep = true) {
  mode = m; if (keep) try { localStorage.setItem(V3.key, m); if (m !== '2d') localStorage.setItem(V3.lastKey, m); } catch (e) {}
  pillText(); camS.init = false;
  document.body.classList.toggle('v3d', m !== '2d');   // d274: the 姿勢 pad sits over the boat in 3D → fainter (index.html)
  if (m !== '2d') boot();
  // d312: one WebGL context at a time on a phone — the 2D boat renderers give theirs up while the 3D view shows
  for (const R of [window.Boat3DX, window.Boat3D]) if (R && R.sleep) try { m !== '2d' ? R.sleep() : R.wake(); } catch (e) {}
}
// d286: two pills — 表示 (2D ⇄ 3D) and 視点 (the views of that 表示, input.js viewCycle); V = 視点, Shift+V = 表示
function lastMode() { let m = null; try { m = localStorage.getItem(V3.lastKey); } catch (e) {} return V3.modes.includes(m) && m !== '2d' ? m : 'top'; }
// d321 (まえ: Chromeも2Dから始まって3Dを選べない、リロードすると組み立て中になる): when the phone's browser won't give a new
// WebGL context (after the GPU was taken back too often) or loading failed, nothing could bring 3D back but a reload —
// now the 表示 button does that reload itself (3D kept as the choice), and a failed context no longer breaks the module
let glBlocked = false;
const stuck3d = () => glBlocked || (lost && lostTries >= LOST.tries);
// d323 (まえ: 再読み込みするのがよくないような): no reload any more — a page load with 3D chosen builds everything at once again.
// A press tries once more in place: a fresh renderer if none could be made, or the lost one rebuilt now
function retry3d() {
  if (glBlocked) { glBlocked = false; setMode(mode !== '2d' ? mode : lastMode()); return; }
  if (lost) { lostTries = 0; lostBg = true; lostRetry(); return; }
}
function toggleDisp() { if (glBlocked || (lost && lostTries >= LOST.tries)) { retry3d(); return; } if (window.View3D.error) return; lostTries = 0; setMode(mode === '2d' ? lastMode() : '2d'); }
function viewName() { const c = V3.cams[typeof camMode !== 'undefined' ? camMode : ''] || ''; return mode === '2d' || mode === 'top' ? c : V3.names[mode]; }
function pillText() {
  const err = window.View3D && window.View3D.error, stk = mode !== '2d' && stuck3d(), t = stk ? (glBlocked ? '視点：3D停止（ブラウザを完全に終了して開き直す）' : '視点：3D停止（表示でもう一度）') : err ? '視点：3D読み込み失敗' : lost ? '視点：2D（3D停止）' : mode !== '2d' && !set ? '視点：' + loadText() : `視点：${mode === '2d' ? '' : mode === 'top' ? '上空・' : ''}${viewName()}`;
  const pcT = mode !== '2d' && set && LOADP.pcStage ? (LOADP.pcStage === 'dl' ? `（PC画質 ${LOADP.pcTotal ? Math.min(99, Math.round(LOADP.pcGot / LOADP.pcTotal * 100)) + '%' : '準備中'}）` : '（PC画質 組み立て中）') : '';
  const t2 = t + pcT;
  if (btn.textContent !== t2) btn.textContent = t2;
  const d = mode === '2d' || err || lost || glBlocked ? '2D' : '3D'; if (dbtn.textContent !== '表示：' + d) dbtn.textContent = '表示：' + d;
  const sel = document.getElementById('dispMode'); if (sel && sel.value !== d.toLowerCase()) sel.value = d.toLowerCase();
}
const btn = document.createElement('button'); btn.className = 'pill'; btn.id = 'view3dBtn';
btn.addEventListener('click', e => { e.stopPropagation(); if (typeof viewCycle === 'function') viewCycle(1); pillText(); btn.blur(); });
// d384: ボートの塗装 (settings) — official sheets only (core.js LIVERY); the trial fixes it per version (LIVERY.fix, no row)
{ const ls = document.getElementById('liverySel');
  if (ls && !venueAllowed('omura')) for (const o of [...ls.options]) if (/^omura_/.test(o.value)) o.remove();   // d488
  if (ls) { ls.value = LIVERY.list[LIVERY.pick] ? LIVERY.pick : '';
    ls.addEventListener('change', () => { LIVERY.pick = ls.value; try { localStorage.setItem(LIVERY.key, ls.value); } catch (e) {}
      for (const a of actors.values()) if (a.setLivery && a.livery && a.livery !== 'lane') a.setLivery(liveryId(), a.livName || ''); }); } }
const dbtn = document.createElement('button'); dbtn.className = 'pill'; dbtn.id = 'dispBtn';
dbtn.addEventListener('click', e => { e.stopPropagation(); toggleDisp(); dbtn.blur(); });
document.querySelector('.pills').prepend(btn); document.querySelector('.pills').prepend(dbtn);
setInterval(pillText, 300);   // (in 2D the 3D loop may never have started; the 2D カメラ can change from 設定 / 十字キー)
{ const sel = document.getElementById('dispMode'); if (sel) sel.addEventListener('change', () => { if ((sel.value === '3d') !== (mode !== '2d')) toggleDisp(); }); }
addEventListener('keydown', e => { if ((e.key === 'v' || e.key === 'V') && !e.repeat && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement && document.activeElement.tagName)) (e.shiftKey ? dbtn : btn).click(); });

/* d344 (まえ: Chromeは最初に100秒ほどかけて3Dにするが、何も出ないので不安。3Dにできないときはメニューで準備が終わるまで
   待たせる、2Dで遊ぶも選べる): while 3D is chosen and not ready yet, the menu card is covered by a box with the progress
   (読み込み % / 組み立ての段階 / 秒) and 「2Dで遊ぶ」 (this time only: 3D stays the saved choice and keeps loading — 表示 switches
   to it once it is ready). The box goes away by itself when 3D is ready. */
const PREP = { el: null };
/* d476 (まえ 2026-12-15: 初回読み込みが終わらずにレースに行くと不安定、最初のレースは読み込みが終わってから、待ち時間メーター): the box
   now stays until everything the first race would otherwise build mid-race is in — the 3D set, the course's buildings, the PC
   画質 models (PC, or a phone set to PC) and the seaside town — and is gone for good once it has been (FIRST.done). A part that
   fails is not waited for (the 視点 pill says so as before). 「2Dで遊ぶ」 still skips the wait. */
const FIRST = { done: false, venueFail: false, city: false };
function firstPending() {
  if (FIRST.done) return '';
  if (!window.View3D.ready) return 'base';
  if (Q.venue > 0 && !venueReady() && !FIRST.venueFail) return 'venue';
  if (PC_LATE.tier || modelsBusy || LOADP.pcStage) return 'pc';
  const sea = Object.keys(VENUES_GEO).filter(id => venueScenery(id) === 'seaside' && venueAllowed(id));
  if (!FIRST.city) { FIRST.city = true; for (const id of sea) cityData(id, () => { tod = ''; }); }
  if (!sea.every(cityIn)) return 'city';
  FIRST.done = true; return '';
}
function prepK() {
  const pd = firstPending();
  if (pd === 'venue') return .62;
  if (pd === 'pc') return LOADP.pcStage === 'dl' ? .66 + .26 * Math.min(.99, LOADP.pcGot / (LOADP.pcTotal || LOAD_MB['hfgp3d-glb-pc.js'])) : LOADP.pcStage === 'build' ? .94 : .65;
  if (pd === 'city') return .97;
  if (LOADP.stage === 'dl') return .3 * (LOADP.total ? Math.min(.99, LOADP.got / LOADP.total) : 0);
  const st = LOADP.step;
  return .3 + .3 * (st === 'tex' ? .7 + .3 * LOADP.tex / 12 : st === 'model' ? .2 + .5 * LOADP.glb / 9 : st === 'rig' ? .1 : 0);
}
function prepText() {
  const pd = firstPending(), sec = ((performance.now() - LOADP.t0) / 1000).toFixed(0) + '秒';
  if (pd === 'base') return LOADP.t0 ? loadText() : '3Dを読み込み中…';
  if (pd === 'venue') return `競艇場の建物を組み立て中 ${sec}`;
  if (pd === 'pc') { if (LOADP.pcStage === 'dl') { const tot = LOADP.pcTotal || LOAD_MB['hfgp3d-glb-pc.js']; return `PC画質のデータ ${Math.min(99, Math.round(LOADP.pcGot / tot * 100))}%（${LOADP.pcGot.toFixed(1)} / ${tot.toFixed(1)} MB） ${sec}`; }
    return `${LOADP.pcStage === 'build' ? 'PC画質を組み立て中' : '高画質の準備中'} ${sec}`; }
  if (pd === 'city') return `町並みを読み込み中 ${sec}`;
  return '';
}
function prepUi() {
  const pm = document.getElementById('pmenu'), card = pm && pm.querySelector('.menu-card'); if (!card) return;
  const want = mode !== '2d' && !running && !!firstPending() && !window.View3D.error && !stuck3d();   // (only before the first run: in a run the 視点 pill keeps the count; d476 until all is in)
  if (!PREP.el) {
    if (!want) return;
    const d = document.createElement('div'); d.id = 'prep3d';
    d.style.cssText = 'position:absolute;inset:0;z-index:5;display:flex;align-items:center;justify-content:center;background:rgba(8,20,32,.94);border-radius:inherit;color:#fff;padding:16px';
    d.innerHTML = '<div style="width:min(360px,100%);text-align:center"><b style="font-size:17px">3Dを準備しています</b>'
      + '<div style="margin:12px 0 6px;height:10px;border-radius:5px;background:rgba(255,255,255,.15);overflow:hidden"><i id="prep3dBar" style="display:block;height:100%;width:0;background:#ffc21a;transition:width .25s"></i></div>'
      + '<div id="prep3dN" style="font-size:13px;opacity:.9;min-height:1.4em"></div>'
      + '<p style="font-size:12px;opacity:.75;margin:10px 0 12px;line-height:1.5">読み込みの途中でレースに出ると動きが不安定になるので、終わるまでお待ちください。初めてのときは少し時間がかかります。終わるとメニューに戻ります。</p>'
      + '<button class="btn ghost" id="prep3dGo2d">2Dで遊ぶ</button></div>';
    if (getComputedStyle(card).position === 'static') card.style.position = 'relative';
    d.hidden = true; d.style.display = 'none'; card.appendChild(d); PREP.el = d;
    d.querySelector('#prep3dGo2d').addEventListener('click', e => { e.stopPropagation(); setMode('2d', false); prepUi(); });
  }
  if (PREP.el.hidden === want) { PREP.el.hidden = !want; PREP.el.style.display = want ? 'flex' : 'none'; for (const c of card.children) if (c !== PREP.el) c.inert = want; if (want && !pm.hidden) { const b = PREP.el.querySelector('#prep3dGo2d'); const a = document.activeElement; if (!a || !PREP.el.contains(a)) setTimeout(() => b.focus(), 0); } }
  if (!want) return;
  PREP.el.querySelector('#prep3dBar').style.width = (prepK() * 100).toFixed(1) + '%';
  const n = PREP.el.querySelector('#prep3dN'), t = prepText(); if (n.textContent !== t) n.textContent = t;
}
setInterval(prepUi, 250);

/* ---------- d279 画質の切り替え (settings, or 自動 stepping down) ---------- */
const SHADOW = { r: 34, bias: -.0004, nBias: .03 };
let modelsBusy = null;
async function loadModels(tier) {
  if (set && set.tier === tier) return;
  if (modelsBusy) { await modelsBusy; if (set && set.tier === tier) return; }
  modelsBusy = (async () => {
    if (tier === 'mobile' && !window.View3D.ready) LOADP.stage = 'build';   // d320: (already in from the 2D 新モデル → straight to 組み立て)
    if (!window.HFGP3D_GLB) await loadScriptP(new URL('./hfgp3d-glb.js', import.meta.url).href, false);
    if (tier === 'pc1080ti' && !window.HFGP3D_GLB['pc1080ti/boat_lod0.glb']) {
      LOADP.pcStage = 'dl'; LOADP.pcTotal = 0; const u = new URL('./hfgp3d-glb-pc.js', import.meta.url).href;
      // d341 (まえ: スマホでPCを選んだときにダウンロード、経過の分かるメッセージ): chosen by hand → a box with the progress (counted
      // download); chosen by 自動 on a PC → as before, a plain <script> in the background
      if (PCDL.want) { PCDL.want = false; pcDlShow(); await loadScriptP(u, true); } else if (!FIRST.done) await loadScriptP(u, true); else await loadScript(u);   // d476: counted while the first race waits for it
    }   // (in the background while 3D runs: a plain <script> — a progress count read on the busy main thread could crawl)
    if (tier === 'pc1080ti') LOADP.pcStage = 'build';
    if (tier === 'mobile' && LOADP.stage === 'build') loadStep('rig');
    const s = await loadAssetSet(new URL('../hfgp3d/', import.meta.url).href, tier);
    // d376: the venue's paint sheet is ready before the boats show (else they'd start in the plain lane colour); the other venue's in the background
    if (s.livery) { const mine = liveryId(); try { await s.livery(mine); } catch (e) {} for (const v of Object.keys(LIVERY.def)) if (liveryId(v) !== mine) s.livery(liveryId(v)).catch(() => {}); }   // d384: the other venue's sheet ready too
    for (const a of actors.values()) a.dispose(); actors.clear();
    for (const a of ghostActors.values()) a.dispose(); ghostActors.clear();
    set = s;
  })();
  try { await modelsBusy; } catch (e) { console.warn('3D視点（モデル）:', e); PCDL.fail = tier !== 'mobile'; if (tier !== 'mobile' && !set) await loadModels('mobile'); } finally { modelsBusy = null; if (tier !== 'mobile') { LOADP.pcStage = ''; PCDL.done = true; } }
}
/* d341 PC画質のダウンロード: a small box over the screen while the PC models (3.8 MB) come in — % and MB, then 組み立て中, then
   gone; 「裏で続ける」 hides it and the 視点 pill keeps the count */
const PCDL = { want: false, el: null, tm: 0, done: false, fail: false };
function pcDlShow() {
  if (!PCDL.el) {
    const d = document.createElement('div'); d.id = 'pcDlBox';
    d.style.cssText = 'position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:60;width:min(340px,86vw);background:rgba(8,20,32,.96);color:#fff;border:1px solid rgba(255,255,255,.35);border-radius:14px;padding:16px 18px;box-shadow:0 10px 30px rgba(0,0,0,.5);font-size:14px;line-height:1.5';
    d.innerHTML = '<b id="pcDlT" style="font-size:16px">PC画質のデータをダウンロード中</b><div style="margin:10px 0 6px;height:10px;border-radius:5px;background:rgba(255,255,255,.15);overflow:hidden"><i id="pcDlBar" style="display:block;height:100%;width:0;background:#ffc21a;transition:width .2s"></i></div><div id="pcDlN" style="font-variant-numeric:tabular-nums">0%</div><small style="opacity:.75">終わるとPC画質に切り替わります（一度ダウンロードすれば次からは不要）</small><div style="text-align:right;margin-top:8px"><button class="btn ghost" id="pcDlHide">裏で続ける</button></div>';
    document.body.appendChild(d); PCDL.el = d;
    d.querySelector('#pcDlHide').addEventListener('click', () => { d.hidden = true; clearInterval(PCDL.tm); });
  }
  PCDL.done = PCDL.fail = false; PCDL.el.hidden = false; clearInterval(PCDL.tm);
  const T = PCDL.el.querySelector('#pcDlT'), bar = PCDL.el.querySelector('#pcDlBar'), n = PCDL.el.querySelector('#pcDlN');
  PCDL.tm = setInterval(() => {
    if (PCDL.done) {
      clearInterval(PCDL.tm);
      if (PCDL.fail) { T.textContent = 'ダウンロードできませんでした'; n.textContent = '通信を確かめて、もう一度PC画質を選んでください'; bar.style.width = '0'; setTimeout(() => { PCDL.el.hidden = true; }, 4000); }
      else { T.textContent = 'PC画質に切り替えました'; bar.style.width = '100%'; n.textContent = ''; setTimeout(() => { PCDL.el.hidden = true; }, 900); }
      return;
    }
    if (LOADP.pcStage === 'dl') {
      const tot = LOADP.pcTotal || LOAD_MB['hfgp3d-glb-pc.js'], k = Math.min(.99, LOADP.pcGot / tot);
      T.textContent = 'PC画質のデータをダウンロード中'; bar.style.width = (k * 100).toFixed(1) + '%'; n.textContent = `${Math.round(k * 100)}%（${LOADP.pcGot.toFixed(1)} / ${tot.toFixed(1)} MB）`;
    } else if (LOADP.pcStage === 'build') { T.textContent = 'PC画質を組み立て中'; bar.style.width = '100%'; n.textContent = '少しお待ちください'; }
  }, 200);
}
function applyTier(first) {
  Q = GFX.tiers[tierNow];
  gfxUi();
  if (!renderer) return;
  renderer.toneMapping = Q === GFX.tiers.lite && waterNow() === 'simple' ? THREE.NoToneMapping : THREE.ACESFilmicToneMapping;
  const shadow = Q.shadow > 0 && waterNow() !== 'simple';
  renderer.shadowMap.enabled = shadow; sun.castShadow = shadow;
  if (shadow) { sun.shadow.mapSize.set(Q.shadow, Q.shadow); if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; } }
  if (wakeMesh && WMAX !== Q.wake) { scene.remove(wakeMesh); wakeMesh.geometry.dispose(); wakeMesh.material.dispose(); wakeMesh = null; }
  if (!wakeMesh) makeWake();
  if (spray3 && SPRAY.max !== sprayMax()) { scene.remove(spray3.pts); spray3.pts.geometry.dispose(); spray3.pts.material.dispose(); spray3 = null; }
  if (!spray3 && Q.spray > 0) makeSpray();
  if (WX3.rain && WX3.n !== Q.rain) { scene.remove(WX3.rain); WX3.rain.geometry.dispose(); WX3.rain.material.dispose(); WX3.rain = null; WX3.key = ''; }
  if (refl && refl.rt && waterNow() !== 'reflect') { refl.rt.dispose(); refl = null; }
  if (Q.venue > 0 && !venueReady()) Promise.resolve().then(() => booting).then(() => loadVenueModels())   // d319: after the phone models (it took half the line while 3D waited)
   .then(() => { tod = ''; }).catch(e => { FIRST.venueFail = true; console.warn('3D視点（会場）:', e); });
  if (!first) { tod = ''; scene.traverse(o => { if (o.material) [].concat(o.material).forEach(m => { m.needsUpdate = true; }); }); loadModels(Q.models).then(() => { tod = ''; }); }
}
// d331 (まえ: スマホでPCを選ぶときは不具合の注意、PCでは不要): a line under 3D画質 while a phone has PC chosen
const PC_WARN = 'スマホの PC画質・最高（フルHD）は一部の高性能な機種向けです。3Dが止まることがあります。ブラウザによっては、そのあとブラウザを完全に終了するまで3D（2Dの新モデルも）が使えなくなります。止まったらスマホリッチに戻してください。';
function gfxUi() {
  const n = $('gfx3dNow'); if (n) n.textContent = gfxSet === 'auto' ? `（いま：${Q.label}）` : '';
  const a0 = $('gfx3d'); if (PHONE && a0) { let w = $('gfx3dWarn');
    if (!w) { w = document.createElement('small'); w.id = 'gfx3dWarn'; w.style.cssText = 'display:block;color:#e8a04a;margin-top:4px;line-height:1.4'; w.textContent = PC_WARN; (a0.closest('label') || a0).after(w); }
    w.style.display = gfxSet === 'pc' || gfxSet === 'fhd' ? 'block' : 'none'; }
  const a = $('gfx3d'), b = $('water3d'); if (a && a.value !== gfxSet) a.value = gfxSet; if (b && b.value !== waterSet) b.value = waterSet;
}
{ const el = $('swell3d'); if (el) { el.value = SWELL.on ? 'on' : 'off'; el.addEventListener('change', e => {   // d300 3D波（うねり）
  SWELL.on = e.target.value === 'on'; try { localStorage.setItem(SWELL.key, e.target.value); } catch (x) {} }); } }
{ const el = $('markPillar'); if (el) { el.value = PILLAR.on ? 'on' : 'off'; el.addEventListener('change', e => {   // d337
  PILLAR.on = e.target.value !== 'off'; try { localStorage.setItem(PILLAR.key, e.target.value); } catch (x) {} }); } }
{ const el = $('wake3d'); if (el) { el.value = WREAL.on ? 'real' : 'std'; el.addEventListener('change', e => {   // d334 3D航跡 標準／リアル
  WREAL.on = e.target.value === 'real'; try { localStorage.setItem(WREAL.key, e.target.value); } catch (x) {} }); } }
{ const el = $('spray3d'); if (el) { el.value = FX.on ? 'big' : 'std'; el.addEventListener('change', e => {   // d287 3D飛沫 標準／派手
  FX.on = e.target.value === 'big'; try { localStorage.setItem(FX.key, e.target.value); } catch (x) {}
  if (spray3 && SPRAY.max !== sprayMax()) { scene.remove(spray3.pts); spray3.pts.geometry.dispose(); spray3.pts.material.dispose(); spray3 = null; }
  if (!spray3 && renderer && Q.spray > 0) makeSpray();
}); } }
for (const [id, key] of [['gfx3d', GFX.key], ['water3d', GFX.wKey]]) { const el = $(id); if (el) el.addEventListener('change', e => {
  const v = e.target.value; try { localStorage.setItem(key, v); } catch (x) {}
  if (id === 'gfx3d') { PC_LATE.tier = ''; gfxSet = v; tierNow = v !== 'auto' ? v : autoTier(); PCDL.want = GFX.tiers[tierNow].models === 'pc1080ti' && !(window.HFGP3D_GLB && window.HFGP3D_GLB['pc1080ti/boat_lod0.glb']); } else waterSet = v;
  slowW.n = 0; applyTier(false);
}); }
// 自動: a few seconds of slow frames → one step down (this visit only; the setting stays 自動)
const slowW = { prev: 0, n: 0, t: 0 };
function slowWatch(now, cap) {
  const ft = now - (slowW.prev || now); slowW.prev = now;
  if (gfxSet !== 'auto' || paused || document.hidden || ft > 400 || ft <= 0) { slowW.t = 0; return; }
  const lim2 = cap ? cap * GFX.slow.msCap : GFX.slow.ms;
  if (ft > lim2) slowW.t += ft / 1000; else slowW.t = Math.max(0, slowW.t - ft / 2000);
  const i = GFX.order.indexOf(tierNow);
  if (slowW.t > GFX.slow.secs && i > 0) { slowW.t = 0; tierNow = GFX.order[i - 1]; applyTier(false); }
}
gfxUi();

let booting = null, lostTimer = 0;
// d314 (まえ: また3Dにならなくなった、温度関係ある？): a hot phone takes the GPU back (webglcontextlost) and doesn't always give
// it back. Restored → carry on one tier lighter (自動); not back within LOST.wait s → a fresh canvas and renderer (the scene and
// the models are kept; the GPU copies are made again), also one tier lighter, up to LOST.tries times
const LOST = { wait: 2.5, tries: 3 };
let lostTries = 0;
// d318 (まえ: phone goes back to 2D every time, reload fixes it): a phone drops WebGL when the app/screen goes to the background.
// Rebuilding while hidden failed and used up the tries → 3D stayed off. Now: wait until the page shows again, don't count it, no tier drop.
let lostBg = false;
function lostRetry() {
  clearTimeout(lostTimer); if (document.hidden) return;
  lostTimer = setTimeout(() => { if (!lost || document.hidden || lostTries >= LOST.tries) return; if (!lostBg) lostTries++; try { renderer.dispose(); } catch (x) {} refl = null; if (!lostBg) tierDown(); lostBg = false; try { makeRenderer(); } catch (x) { return; } lost = false; tod = ''; applyTier(false); setMode(mode); }, LOST.wait * 1000);
}
document.addEventListener('visibilitychange', () => { if (document.hidden) { clearTimeout(lostTimer); if (lost) lostBg = true; return; } if (lost) { lostBg = true; lostRetry(); } });
function tierDown() { if (gfxSet !== 'auto' && !(PHONE && tierNow !== 'rich' && tierNow !== 'lite')) return;   // d342: a phone on a chosen PC/最高 that lost the GPU → スマホリッチ for this visit (the setting stays)
  const i = GFX.order.indexOf(tierNow); if (i > 0) tierNow = GFX.order[i - 1]; }
function makeRenderer() {
  const old = canvas;
  canvas = document.createElement('canvas'); canvas.id = 'cv3d';
  canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;display:none;pointer-events:none';
  if (old) { old.replaceWith(canvas); } else document.getElementById('cv').after(canvas);
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: Q.aa, powerPreference: PHONE ? 'default' : 'high-performance' }); glBlocked = false; }
  catch (e) { glBlocked = true; capBelow(tierNow); console.warn('3D視点（WebGL）:', e); throw e; }
  // if the phone takes the GPU back, fall back to 2D instead of freezing the screen — and try to come back (d314)
  const cv = canvas;   // d318: events of an old (replaced) canvas are ignored
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); if (cv !== canvas) return; lost = true; lostBg = document.hidden; if (!lostBg) capBelow(tierNow); btn.textContent = '視点：2D（3D停止）'; lostRetry(); });
  cv.addEventListener('webglcontextrestored', () => { if (cv !== canvas) return; clearTimeout(lostTimer); lost = false; tod = ''; refl = null; if (!lostBg) tierDown(); lostBg = false; applyTier(false); setMode(mode); });   // d312: came back → one tier lighter (自動); d318: not after a background loss
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  if (old) { const w = innerWidth, h = innerHeight, dpr = dprFor(w, h); renderer.setPixelRatio(dpr); renderer.setSize(w, h, false); }
}
function boot() {
  if (booting) return booting;
  try { makeRenderer(); } catch (e) { return null; }   // d321: no WebGL → stay 2D, the 表示 button offers a reload
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, .1, 1500);
  hemi = new THREE.HemisphereLight(0xdfefff, 0x2a4a58, 1.5); scene.add(hemi);
  sun = new THREE.DirectionalLight(0xffffff, 2.2); scene.add(sun); scene.add(sun.target);
  const sc = sun.shadow.camera; sc.left = -SHADOW.r; sc.right = SHADOW.r; sc.top = SHADOW.r; sc.bottom = -SHADOW.r; sc.near = 10; sc.far = 300; sun.shadow.bias = SHADOW.bias; sun.shadow.normalBias = SHADOW.nBias;
  applyTier(true);
  booting = (async () => {
    // d316 (まえ: 3Dにならない、アセットの読み込みに時間がかかってる？): the PC models are 3.8 MB more on top of the 1.8 MB phone set
    // and nothing showed until both were in. Show 3D as soon as the phone set is in; the PC set follows and swaps in when ready
    LOADP.t0 = performance.now();
    await loadModels('mobile');
    window.View3D.ready = true; loadStep('done'); LOADP.stage = ''; window.View3D.loadLog = LOADP.log; window.View3D.loadSec = (performance.now() - LOADP.t0) / 1000;
    if (PC_LATE.tier) { const up = () => { if (!PC_LATE.tier) return; if (document.hidden || lost) { setTimeout(up, 2000); return; }
        const t = PC_LATE.tier; PC_LATE.tier = ''; if (gfxSet !== t) return;   // (changed by hand meanwhile)
        tierNow = t; PCDL.want = !(window.HFGP3D_GLB && window.HFGP3D_GLB['pc1080ti/boat_lod0.glb']); slowW.n = 0; applyTier(false); };
      setTimeout(up, PC_LATE.wait * 1000); }
    if (Q.models !== 'mobile') loadModels(Q.models).then(() => { tod = ''; LOADP.pcStage = ''; window.View3D.loadPcSec = (performance.now() - LOADP.t0) / 1000; }).catch(() => { LOADP.pcStage = ''; });
  })().catch(e => { console.warn('3D視点:', e); btn.textContent = '視点：3D読み込み失敗'; window.View3D.error = String(e); });
  requestAnimationFrame(render);
  return booting;
}
window.View3D = { ready: false, get firstWait() { return mode !== '2d' && !running && !!firstPending() && !window.View3D.error && !stuck3d(); }, sunOff: SUN_OFF, vision: { VISION, vision }, get cam() { return camera ? camera.position.toArray().map(v => +v.toFixed(2)) : null; }, setMode, toggle: toggleDisp, get last() { return lastMode(); }, get mode() { return mode; }, look, lens, sky: sky3, get draws() { return draws3d; }, get ms() { return ms3d; }, get info() { return { tier: tierNow, label: Q.label, water: waterNow(), tris: renderer ? renderer.info.render.triangles : 0, calls: renderer ? renderer.info.render.calls : 0, geo: renderer ? renderer.info.memory.geometries : 0, tex: renderer ? renderer.info.memory.textures : 0, prog: renderer && renderer.info.programs ? renderer.info.programs.length : 0, lods: [...actors.values()].map(a => a.lod).join("") }; } };
setMode(mode);
