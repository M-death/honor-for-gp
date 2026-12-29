//⁠​‌​​‌​​​​‌‌​‌‌‌‌​‌‌​‌‌‌​​‌‌​‌‌‌‌​‌‌‌​​‌​​​‌​​​​​​‌‌​​‌‌​​‌‌​‌‌‌‌​‌‌‌​​‌​​​‌​​​​​​‌​​​‌‌‌​‌​‌​​​​​​‌​​​​​‌‌‌​​‌‌​‌​‌‌​​‌‌‌​‌​​​‌​‌‌‌​​​‌‌‌​​​​​​‌‌​‌​‌‌‌​‌‌‌​​‌​‌‌​​‌​​​​‌​​‌​​​‌‌‌‌​​​‌‌‌​​​​​​‌‌​​‌​​‌‌‌‌‌​​​‌‌‌​​​​​​‌‌​​​​‌‌​‌‌‌​​​‌‌‌​​​​​​‌‌​‌​‌​‌‌​​‌​​​​​​​‌​‌‌‌‌​​‌​​​​​​​‌​‌​​​​‌‌​​​‌‌​​‌​‌​​‌​​‌​​​​​​​‌‌​​‌​​​‌‌​​​​​​‌‌​​‌​​​‌‌​‌‌​​​‌​​​​​‌‌‌​​​‌‌‌​​​​​‌​‌​‌​‌​​​‌‌‌​​​‌‌‌​​​​​‌‌‌​‌​​​​​‌‌‌​​​‌‌‌​​​​​‌‌‌​​​​‌‌‌‌‌‌​​​‌‌‌​​​​​‌​‌​‌‌‌​​‌​​‌​​​​​​​‌​‌​​​​‌​​‌‌​‌​​‌​‌‌​‌​‌​​​‌​​​‌‌​​‌​‌​‌‌​​​​‌​‌‌‌​‌​​​‌‌​‌​​​​​‌​‌​​‌​​‌​​​​​​​‌​‌‌‌‌​​‌​​​​​​‌‌​‌‌‌‌​‌‌‌​​‌​​‌‌​‌​​‌​‌‌​​‌‌‌​‌‌​‌​​‌​‌‌​‌‌‌​​‌‌​​​​‌​‌‌​‌‌​​​​‌​​​​​​‌‌​​​‌‌​‌‌​‌‌‌‌​‌‌​​‌​​​‌‌​​‌​‌​​‌​‌‌​​​​‌​​​​​​‌‌​​​​‌​‌‌​‌‌​​​‌‌​‌‌​​​​‌​​​​​​‌‌‌​​‌​​‌‌​‌​​‌​‌‌​​‌‌‌​‌‌​‌​​​​‌‌‌​‌​​​‌‌‌​​‌‌​​‌​​​​​​‌‌‌​​‌​​‌‌​​‌​‌​‌‌‌​​‌‌​‌‌​​‌​‌​‌‌‌​​‌​​‌‌‌​‌‌​​‌‌​​‌​‌​‌‌​​‌​​​​‌​​​​​​​‌​‌‌‌‌​​‌​​​​​​‌​​‌​​​​‌​​​‌‌​​‌​​​‌‌‌​‌​‌​​​​​​‌​‌‌​‌​‌​‌​​‌‌​‌​​‌​​‌​‌​​​‌‌‌​​‌​‌‌​‌​​‌‌​​​‌⁠ Honor for GP — 操作（傾き・タッチ・パッド）・音・振動・練習メニュー・計測
// d283 2D解像度 (まえの計測: 倍率3.18の画面で 2D は窓を広げるほど遅い — Canvas 2D は画素数で重くなる): the 2D canvas's pixel
// ratio cap. 標準 2 (as before), 1.5 (= the 3D PC tier), 1
let DPR2D = 2; try { DPR2D = +localStorage.getItem('honorGP.dpr2d') || 2; } catch (e) {}
if (![2, 1.5, 1].includes(DPR2D)) DPR2D = 2;
function resize() {
  DPR = Math.min(DPR2D, window.devicePixelRatio || 1);
  W = window.innerWidth; H = window.innerHeight;
  if(lab.active){ if(W>760)W-=360;else H=Math.floor(H*.57); }
  cv.style.width=W+'px';cv.style.height=H+'px';
  cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
  const r = mini.getBoundingClientRect();
  mini.width = Math.round(r.width * DPR); mini.height = Math.round(r.height * DPR);
  $('rotate').hidden = lab.active || !(H > W && !portraitOk);
}
addEventListener('resize', resize);
if ($('dpr2d')) { $('dpr2d').value = String(DPR2D); $('dpr2d').addEventListener('change', e => { DPR2D = +e.target.value || 2; try { localStorage.setItem('honorGP.dpr2d', String(DPR2D)); } catch (x) {} resize(); }); }

/* ---------- tilt sensor ---------- */
function screenAngle() {
  const o = screen.orientation;
  const a = (o && typeof o.angle === 'number') ? o.angle : (typeof window.orientation === 'number' ? window.orientation : 0);
  return a * D2R;
}
// Gravity "up" in device axes, rotated into screen axes, then read as lean (roll) and fore-aft (pitch)
function fromUp(ux, uy, uz) {
  const a = screenAngle();
  const sx = ux * Math.cos(a) - uy * Math.sin(a);
  const sy = ux * Math.sin(a) + uy * Math.cos(a);
  return [Math.atan2(-sx, Math.hypot(sy, uz)) / D2R, Math.atan2(sy, uz) / D2R];
}
function readAngles(beta, gamma) {
  const b = beta * D2R, g = gamma * D2R;
  return fromUp(-Math.sin(g) * Math.cos(b), Math.sin(b), Math.cos(g) * Math.cos(b));
}
// DeviceOrientation uses intrinsic Z-X-Y rotations (W3C). Extract screen-normal twist
// relative to the calibrated holding pose; clockwise as seen by the player is positive steering.
function quatMul(a,b){return[a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];}
function orientationQuat(alpha,beta,gamma){
 const a=alpha*D2R/2,b=beta*D2R/2,g=gamma*D2R/2;
 return quatMul(quatMul([Math.cos(a),0,0,Math.sin(a)],[Math.cos(b),Math.sin(b),0,0]),[Math.cos(g),0,Math.sin(g),0]);
}
function resetPhoneWheel(){phoneWheel.base=phoneWheel.last!=null?(Array.isArray(phoneWheel.last)?phoneWheel.last.slice():phoneWheel.last):null;phoneWheel.deg=phoneWheel.value=0;input.steer=input.steerT=0;}
function recordPhoneWheel(sample,kind){
 if(controlMode!=='wheel')return;
 if(phoneWheel.kind!==kind){phoneWheel.kind=kind;phoneWheel.base=null;}
 phoneWheel.last=sample;if(phoneWheel.base==null)phoneWheel.base=Array.isArray(sample)?sample.slice():sample;
 let degrees;
 if(kind==='quat'){
  const a=phoneWheel.base,q=quatMul([a[0],-a[1],-a[2],-a[3]],sample);
  degrees=Math.hypot(q[0],q[3])<1e-5?0:wrap(-2*Math.atan2(q[3],q[0])/D2R);
 }else degrees=wrap(sample-phoneWheel.base);
 sensor.got=true;$('note').hidden=true;phoneWheel.deg=degrees*(phoneWheel.invert?-1:1);
 phoneWheel.value=clamp(Math.sign(phoneWheel.deg)*Math.max(0,Math.abs(phoneWheel.deg)-2)/(phoneWheel.range-2));
 if(calib.open){$('calDot').style.transform=`translate(${phoneWheel.value*60}px,0px)`;$('calTxt').textContent=`舵 ${phoneWheel.deg.toFixed(1)}°（OKでここが中央）`;}
}
function wheelFromGravity(ux,uy){
 const a=screenAngle(),sx=ux*Math.cos(a)-uy*Math.sin(a),sy=ux*Math.sin(a)+uy*Math.cos(a);
 if(Math.hypot(sx,sy)<.15){phoneWheel.value=phoneWheel.deg=0;return;}
 recordPhoneWheel(Math.atan2(-sx,sy)/D2R,'gravity');
}
function applyAngles(ang) {
  if(virtualPosture.enabled)return;
  if (!sensor.got) { sensor.got = true; $('note').hidden = true; }
  sensor.last = ang;
  // zeroing: for a short moment after "start", the mean of the readings becomes the level posture
  const z = sensor.zeroing;
  if (z) {
    if (!z.first) z.first = ang.slice();
    z.n++; z.r += wrap(ang[0] - z.first[0]); z.p += wrap(ang[1] - z.first[1]);
    sensor.calib = [z.first[0] + z.r / z.n, z.first[1] + z.p / z.n];
    if (performance.now() > z.until && z.n >= 4) sensor.zeroing = null;
  }
  if (!sensor.calib) sensor.calib = ang.slice();
  let dr = wrap(ang[0] - sensor.calib[0]);
  let dp = -wrap(ang[1] - sensor.calib[1]);
  if (sensor.invR) dr = -dr;
  if (sensor.invP) dp = -dp;
  sensor.deg = [dr, dp];
  if (calib.open) showCalib(ang);
  raw.roll = dz(clamp(dr / sensor.range));
  raw.pitch = dz(clamp(dp / sensor.range));
}
function onOri(e) {
  if(noSensor())return;
  diag.ori++;
  if (e.beta == null || e.gamma == null) { diag.oriNull++; return; }
  sensor.src = 'ori';
  if(controlMode==='wheel'){
    if(Number.isFinite(e.alpha)&&Number.isFinite(e.beta)&&Number.isFinite(e.gamma))recordPhoneWheel(orientationQuat(e.alpha,e.beta,e.gamma),'quat');
    else {const b=e.beta*D2R,g=e.gamma*D2R;wheelFromGravity(-Math.sin(g)*Math.cos(b),Math.sin(b));}
    return;
  }
  applyAngles(readAngles(e.beta, e.gamma));
}
// d298 (まえ: スマホを左右に動かして横・後ろを振り返る、元の位置に戻せば正面): a sideways move of the phone, read from the
// accelerometer without gravity. Where the phone is can't be tracked (it drifts), so each move is taken as one event: its
// direction from the speed it builds up (leaky sum of the acceleration along the screen, less the sensor's slow offset),
// its size from the top speed (a short move: to the side, a long quick one: right round). From the front: a move looks that way (a short one to the side, a long one right round); a move back the
// other way faces front again; a second move the same way turns right round.
// d379 (まえ: スマホの横移動で視界を回すのはものすごくやりにくい → やめる): off for good, the setting is gone (code kept)
const SHIFT = { key: 'honorGP.phoneLook', on: false, tau: .7, vOn: .22, vOff: .05, hold: .6, far: .85, side: .55, bias: 1.5 };   // far: peak m/s for a long move; bias: s to learn the sensor's offset
const shiftS = { v: 0, pk: 0, t: 0, ev: 0, look: 0, amt: 0, last: 0, ab: 0 };
window.phoneLook = 0;
function screenRightAccel(a) {   // the device's acceleration along the screen's right, however the phone is turned
  const so = screen.orientation && Number.isFinite(screen.orientation.angle) ? screen.orientation.angle : Number.isFinite(window.orientation) ? window.orientation : 0;
  const ang = ((so % 360) + 360) % 360;
  let x = a.x, y = a.y; if (IOS) { x = -x; y = -y; }
  return ang === 90 ? -y : ang === 270 ? y : ang === 180 ? -x : x;
}
function shiftStep(e) {
  if (!SHIFT.on) { shiftS.look = 0; window.phoneLook = 0; return; }
  const a = e.acceleration; if (!a || a.x == null || a.y == null) return;
  const now = performance.now() / 1000, dt = Math.min(.1, now - (shiftS.last || now)); shiftS.last = now; if (dt <= 0) return;
  const a0 = screenRightAccel(a); if (!shiftS.ev) shiftS.ab += (a0 - shiftS.ab) * Math.min(1, dt / SHIFT.bias);
  shiftS.v = (shiftS.v + (a0 - shiftS.ab) * dt) * Math.exp(-dt / SHIFT.tau);
  if (!shiftS.ev && Math.abs(shiftS.v) > SHIFT.vOn && now > shiftS.t) { shiftS.ev = Math.sign(shiftS.v); shiftS.pk = 0; }
  if (shiftS.ev) {
    shiftS.pk = Math.max(shiftS.pk, Math.abs(shiftS.v));
    if (shiftS.ev * shiftS.v < SHIFT.vOff) {   // the move is over
      const dir = shiftS.ev; shiftS.ev = 0; shiftS.t = now + SHIFT.hold;
      if (!shiftS.look) { shiftS.look = dir; shiftS.amt = shiftS.pk > SHIFT.far ? 1 : SHIFT.side; }
      else if (dir === -shiftS.look) shiftS.look = 0;
      else shiftS.amt = 1;
    }
  }
  window.phoneLook = shiftS.look * shiftS.amt;
}
function phoneLookReset() { shiftS.look = 0; shiftS.ev = 0; shiftS.v = 0; window.phoneLook = 0; }
// fallback: gravity from the accelerometer when orientation events are empty
const gs = { x: 0, y: 0, z: 0, init: false };
function onMot(e) {
  if(noSensor())return;
  diag.mot++;
  shiftStep(e);   // d298
  if (sensor.src === 'ori') return;
  const g = e.accelerationIncludingGravity;
  if (!g || g.x == null || g.y == null || g.z == null) return;
  let x = g.x, y = g.y, z = g.z;
  if (IOS) { x = -x; y = -y; z = -z; }
  if (!gs.init) { gs.x = x; gs.y = y; gs.z = z; gs.init = true; }
  gs.x += (x - gs.x) * 0.25; gs.y += (y - gs.y) * 0.25; gs.z += (z - gs.z) * 0.25;
  const n = Math.hypot(gs.x, gs.y, gs.z) || 1;
  sensor.src = 'mot';
  if(controlMode==='wheel'){wheelFromGravity(gs.x/n,gs.y/n);return;}
  applyAngles(fromUp(gs.x / n, gs.y / n, gs.z / n));
}
// 傾きの基準: after "start" the player holds the phone the way they'll play, checks the tilt responds,
// and presses OK; that posture becomes level (傾き0) and stays fixed until they set it again.
const calib = { open: false, ref: null, then: null };
function openCalib(then) {
  if(noSensor()){if(then)then();return;}
  try { const ae = document.activeElement; if (ae && ae.blur && ae !== document.body) ae.blur(); } catch (e) {}   // d467: no keyboard over the 持ち方 screen
  $('calUsePad').hidden=controlMode!=='wheel';
  if(controlMode==='wheel')resetPhoneWheel();
  $('calTitle').textContent=controlMode==='wheel'?'スマホ舵の中央を合わせる':'姿勢の基準を合わせる';
  $('calMsg').textContent=controlMode==='wheel'?'スマホをハンドルのように構え、左右に回して反応を確かめてください。まっすぐ進む持ち方に戻してOKを押します。':'遊ぶときの持ち方で構え、少し傾けて反応を確かめてください。OKを押した姿勢が傾き0になります。';
  calib.open = true; calib.ref = sensor.last ? sensor.last.slice() : null; calib.then = then;
  paused = true; $('calib').hidden = false;
  $('calTxt').textContent = controlMode==='wheel'?'左右に回して舵を確認…':sensor.got ? '左右 0°　前後 0°' : '傾きを確認中…';
  setTimeout(() => { if (calib.open && !sensor.got) $('calTxt').textContent = controlMode==='wheel'?'スマホ舵を取得できません。センサーの許可を確認するか、モード2へ切り替えてください。':'傾きセンサーが見つかりません（PC・コントローラならそのままOK）'; }, 1200);
}
function showCalib(ang) {
  if (!calib.ref) calib.ref = ang.slice();
  let r = wrap(ang[0] - calib.ref[0]), p = -wrap(ang[1] - calib.ref[1]);
  if (sensor.invR) r = -r; if (sensor.invP) p = -p;
  const k = 60 / sensor.range;
  $('calDot').style.transform = `translate(${clamp(r * k, -62, 62)}px, ${clamp(-p * k, -62, 62)}px)`;
  const f = v => (v >= 0 ? '+' : '−') + Math.abs(Math.round(v));
  $('calTxt').textContent = `左右 ${f(r)}°　前後 ${f(p)}°（OKでここが0）`;
}
function closeCalib() {
  if (!calib.open) return;
  calib.open = false; $('calib').hidden = true;
  zeroTilt(); try { localStorage.setItem('honorGP.calibOk.' + controlMode, '1'); } catch (e) {}
  paused = !$('pmenu').hidden; last = performance.now();
  const then = calib.then; calib.then = null;
  if (then) then();
}
$('calOk').addEventListener('click', closeCalib);
$('calUsePad').addEventListener('click',()=>{setControlMode('pad');closeCalib();});
// the posture the phone is held in when OK is pressed counts as level (傾き0)
function zeroTilt() { if(noSensor())return;if(controlMode==='wheel'){resetPhoneWheel();return;}sensor.zeroing = { n: 0, r: 0, p: 0, first: null, until: performance.now() + 350 }; }
function recalibrate(msg) {
  sensor.calib = sensor.last ? sensor.last.slice() : null;
  if (msg) toast('基準リセット', msg, 'info');
}
const onTurnScreen = () => { resetVirtualPosture();if(noSensor())return;if(controlMode==='wheel'){phoneWheel.last=null;resetPhoneWheel();return;} sensor.calib = null; if (running) setTimeout(() => toast('基準リセット', '画面の向きが変わったので、今の持ち方を基準にしました', 'info'), 300); };
if (screen.orientation && screen.orientation.addEventListener) screen.orientation.addEventListener('change', onTurnScreen);
else addEventListener('orientationchange', onTurnScreen);

function showNote(text) { const n = $('note'); n.textContent = text; n.hidden = false; }

/* ---------- sound (Web Audio, all synthesised — no audio files) ----------
   エンジン   one voice per boat: a buzzy two-stroke note whose pitch and brightness follow the lever
              and the boat's speed; it dies when the boat goes over. The followed/own boat is up front,
              the others fade with distance and sit left/right by where they are on screen.
   水切り     a water hiss under the followed boat that rises with speed
   スプラッシュ spray noise when the hull slides or turns hard
   引き波     a dull slap each time the followed boat slams over a wave line
   接触・転覆  a knock, or a long crashing splash; the big clock pips at 3, 2, 1 and chimes at 0 */
const snd = { ctx: null, on: true, vol: 0.7, master: null, noise: null, engines: new Map(), hiss: null, spl: null, lastBump: 0, lastSec: null };
function initAudio() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  if (snd.ctx) { if (snd.ctx.state === 'suspended') snd.ctx.resume().catch(() => {}); return; }
  try { snd.ctx = new AC(); } catch (e) { return; }
  const c = snd.ctx;
  const comp = c.createDynamicsCompressor();
  comp.threshold.value = -14; comp.ratio.value = 6;
  snd.master = c.createGain(); snd.master.gain.value = 0;
  snd.master.connect(comp); comp.connect(c.destination); snd.comp = comp;   // (d304: the recorder taps it)
  const len = c.sampleRate * 2, buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  snd.noise = buf;
  snd.hiss = noiseBed('lowpass', 900, 0.7);
  snd.spl = noiseBed('bandpass', 1800, 0.9);
}
function noiseBed(type, freq, q) {
  const c = snd.ctx, src = c.createBufferSource(); src.buffer = snd.noise; src.loop = true;
  const f = c.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
  const g = c.createGain(); g.gain.value = 0;
  src.connect(f); f.connect(g); g.connect(snd.master); src.start();
  return { f, g };
}
const DRIVE_CURVE = (() => { const n = 1024, a = new Float32Array(n); for (let i = 0; i < n; i++) { const x = i / (n - 1) * 2 - 1; a[i] = Math.tanh(2.2 * x); } return a; })();
function makeEngine() {
  const c = snd.ctx;
  const osc = c.createOscillator(); osc.type = 'sawtooth';
  const sub = c.createOscillator(); sub.type = 'square';
  const whine = c.createOscillator(); whine.type = 'triangle';
  const lfo = c.createOscillator(); lfo.frequency.value = 17 + Math.random() * 8;   // the rough burble of a two-stroke
  const lfoG = c.createGain(); lfoG.gain.value = 4;
  lfo.connect(lfoG); lfoG.connect(osc.frequency);
  const mix = c.createGain(); mix.gain.value = 0.5;
  const subG = c.createGain(); subG.gain.value = 0.35;
  const whG = c.createGain(); whG.gain.value = 0.12;
  osc.connect(mix); sub.connect(subG); subG.connect(mix); whine.connect(whG); whG.connect(mix);
  const sh = c.createWaveShaper(); sh.curve = DRIVE_CURVE;
  const f = c.createBiquadFilter(); f.type = 'lowpass'; f.Q.value = 3;
  const g = c.createGain(); g.gain.value = 0;
  mix.connect(sh); sh.connect(f); f.connect(g);
  let out = g;
  const pan = c.createStereoPanner ? c.createStereoPanner() : null;
  if (pan) { g.connect(pan); out = pan; }
  out.connect(snd.master);
  const t = c.currentTime;
  osc.start(t); sub.start(t); whine.start(t); lfo.start(t);
  return { osc, sub, whine, f, g, pan, stop() { try { osc.stop(); sub.stop(); whine.stop(); lfo.stop(); } catch (e) {} g.disconnect(); } };
}
function oneShot(dur, f0, f1, vol, type = 'bandpass', q = 1) {
  if (!snd.ctx || !snd.on) return;
  const c = snd.ctx, t = c.currentTime;
  const src = c.createBufferSource(); src.buffer = snd.noise;
  const f = c.createBiquadFilter(); f.type = type; f.Q.value = q;
  f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(Math.max(40, f1), t + dur);
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(f); f.connect(g); g.connect(snd.master);
  src.start(t, Math.random()); src.stop(t + dur + 0.05);
}
function pip(freq, dur, vol) {
  if (!snd.ctx || !snd.on) return;
  const c = snd.ctx, t = c.currentTime, o = c.createOscillator(), g = c.createGain();
  o.type = 'sine'; o.frequency.value = freq;
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(snd.master); o.start(t); o.stop(t + dur + 0.05);
}
// how loud something at (x, y) is from where the camera is looking
const earGain = (x, y) => clamp(1 - Math.hypot(x - cam.x, y - cam.y) / 140, 0, 1);
function sfxHit(x, y, strength) { const e = earGain(x, y); if (e > 0.05) oneShot(0.25, 900, 180, 0.5 * e * clamp(strength / 6, 0.3, 1), 'lowpass', 2); }
function sfxCapsize(x, y) { const e = earGain(x, y); if (e > 0.05) { oneShot(1.4, 3000, 200, 0.7 * e, 'bandpass', 0.6); oneShot(0.5, 300, 60, 0.6 * e, 'lowpass', 1); } }
// ウィリー (d210): the engine flares as the prop bites with the bow up, and the tail kicks the water
function sfxWillie(x, y) {
  if (!snd.ctx || !snd.on) return;
  const e = fleet ? earGain(x, y) : 1; if (e < 0.05) return;
  const c = snd.ctx, t = c.currentTime, o = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain();
  o.type = 'sawtooth'; o.frequency.setValueAtTime(170, t); o.frequency.exponentialRampToValueAtTime(330, t + 0.18); o.frequency.exponentialRampToValueAtTime(240, t + 0.6);
  f.type = 'lowpass'; f.frequency.setValueAtTime(900, t); f.frequency.linearRampToValueAtTime(2600, t + 0.15); f.frequency.linearRampToValueAtTime(1200, t + 0.6);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.16 * e, t + 0.05); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.65);
  o.connect(f); f.connect(g); g.connect(snd.master); o.start(t); o.stop(t + 0.7);
  oneShot(0.45, 2400, 500, 0.4 * e, 'bandpass', 0.8);   // the rooster tail
  oneShot(0.2, 380, 90, 0.35 * e, 'lowpass', 1.5);      // the stern digging in
}
/* d463 (まえ 2026-12-14: GP期間は観客が大満員、歓声が凄い): the crowd of a GP / GPシリーズ race (crowdFull, setsu.js). まえ's
   cheering (sfx/cheer_{long,mid,short}.mp3, 48k, loaded the first time a GP race is on): the long one loops all race as the stand's
   bed — low and muffled while they wait, swelling with the race — and on top a cheer at the start, a short one as the leaders
   reach the 1st turn mark, one at an accident (a stir), and the long one again, loudest, when the winner crosses the line.
   Looks at the race only (works in the in-game replay too: the marks reset when the clock goes back). Before the files are in
   (or if they fail) a noise bed stands in. */
const CROWD = { files: { long: 'sfx/cheer_long.mp3', mid: 'sfx/cheer_mid.mp3', short: 'sfx/cheer_short.mp3' }, loop: [2.5, 21.5],
  bed: .07, bedHype: .3, lpLo: 900, lpHi: 5000, tau: 3.2, tauWin: 7,
  start: { k: 'mid', v: .32, h: .7 }, mark: { k: 'short', v: .3, h: .6 }, acc: { k: 'short', v: .22, h: .4 }, win: { k: 'long', v: .42, h: 1.1 }, hold: .2 };
const crowdBuf = {};
function crowdLoad() {
  for (const k in CROWD.files) if (!(k in crowdBuf)) { crowdBuf[k] = null;
    fetch(CROWD.files[k]).then(r => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); })
      .then(ab => new Promise((ok, ng) => { const p = snd.ctx.decodeAudioData(ab, ok, ng); if (p && p.then) p.then(ok, ng); }))
      .then(b => { crowdBuf[k] = b; }).catch(() => {}); }
}
function crowdShot(e) {
  const b = crowdBuf[e.k]; if (!b) return;
  const c = snd.ctx, src = c.createBufferSource(), g = c.createGain(); src.buffer = b; g.gain.value = e.v;
  src.connect(g); g.connect(snd.master); src.start();
}
function crowdBed() {   // the stand: the long cheer looped through a low-pass that opens as the crowd gets going
  const c = snd.ctx, f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = CROWD.lpLo; f.Q.value = .5;
  const g = c.createGain(); g.gain.value = 0; f.connect(g); g.connect(snd.master);
  return { f, g, src: null, hype: 0, lastT: -1e9, flags: {}, fl: null, lastH: 0 };
}
function crowdAudio() {
  const on = typeof crowdFull === 'function' && crowdFull() && fleet && !lab.active;
  if (!on && !snd.crowd) return;
  if (!snd.crowd) { snd.crowd = crowdBed(); crowdLoad(); }
  const C = snd.crowd, t = snd.ctx.currentTime;
  if (!on) { C.g.gain.setTargetAtTime(0, t, .5); C.hype = 0; return; }
  const bed = crowdBuf.long || null;
  if (!C.src && (bed || snd.noise)) {   // the noise stands in until the cheer is decoded, then gives way to it
    const src = snd.ctx.createBufferSource(); src.buffer = bed || snd.noise; src.loop = true;
    if (bed) { src.loopStart = CROWD.loop[0]; src.loopEnd = Math.min(CROWD.loop[1], bed.duration); }
    src.connect(C.f); src.start(t, bed ? CROWD.loop[0] : 0); C.src = src; C.real = !!bed;
  } else if (C.src && !C.real && bed) { try { C.src.stop(); } catch (e) {} C.src = null; }
  if (C.fl !== fleet || time < C.lastT - .5) { C.fl = fleet; C.flags = {}; C.hype = 0; C.acc = fleet.accidents || 0; }   // a new race, or the replay went back
  const dt = Math.max(0, Math.min(.25, time - C.lastT)); C.lastT = time;
  const rt = SS.t0 != null ? time - (SS.t0 + CLOCK) : -1e9, F = C.flags;
  const fire = (k, e) => { if (F[k]) return; F[k] = 1; C.hype += e.h; crowdShot(e); };
  if (rt >= -.3 && rt < 3) fire('start', CROWD.start); else if (rt >= 3) F.start = 1;
  if (rt > 2 && fleet.boats.some(r => r.b && !r.out && r.b.x > MK - 18)) fire('mark', CROWD.mark);
  if ((fleet.accidents || 0) > (C.acc || 0)) { C.acc = fleet.accidents; C.hype += CROWD.acc.h; crowdShot(CROWD.acc); }
  if ((fleet.finOrder && fleet.finOrder.length) || fleet.boats.some(r => r.fin != null)) fire('win', CROWD.win);
  C.hype *= Math.exp(-dt / (F.win ? CROWD.tauWin : CROWD.tau));
  const h = Math.min(1.2, Math.max(C.hype, rt > 0 && !F.win ? CROWD.hold : 0)), k = Math.min(1, h);
  C.g.gain.setTargetAtTime((C.real ? 1 : .35) * (CROWD.bed + CROWD.bedHype * k), t, h > C.lastH ? .2 : .7); C.lastH = h;
  C.f.frequency.setTargetAtTime(CROWD.lpLo + (CROWD.lpHi - CROWD.lpLo) * k, t, .3);   // a louder crowd is a brighter one
}
// エンジンの音の高さ (0–1.15): one formula for the sound and the video log, so the log has it with the sound off too
const EAR3D = { range: 90, fall: 1.3, vol: 0.6, behind: 1.2, panM: 12, aheadTone: 0.75 };   // d277 3D: audible to 90 m, full left/right at 12 m beside
const engineRpm = (b, thr) => clamp(0.15 + 0.55 * (IDLE + (1 - IDLE) * thr) + 0.35 * b.v / 23 - 0.1 * (b.turnLoadV || 0), 0, 1.15);
function updateAudio() {
  if (!snd.ctx) return;
  const c = snd.ctx, t = c.currentTime;
  const live = snd.on && running && !paused && !document.hidden;
  snd.master.gain.setTargetAtTime(live ? snd.vol : 0, t, 0.08);
  if (!live) return;
  try { crowdAudio(); } catch (e) {}   // d463
  const fr = fleet ? focusRow() : null;
  const list = fleet ? fleet.boats.map(r => ({ id: r.no, b: r.b, inp: r.inp, focus: r === fr })) : [{ id: 0, b: B, inp: input, focus: true }];
  const seen = new Set();
  // d277 (まえ: 3Dでは後続艇のエンジン音を左右・距離で聞き分けたい): in a 3D view the other engines are placed around the boat we
  // ride, not around the 2D camera — left/right by where they are beside our heading, loudness by distance, a boat behind a
  // little brighter than one ahead (its bow is coming at us). Only the existing gain / pan / filter values move: no new nodes.
  const ride = fleet && fr && window.View3D && View3D.mode && View3D.mode !== '2d' ? fr.b : null;
  for (const e of list) {
    seen.add(e.id);
    let v = snd.engines.get(e.id);
    if (!v) { v = makeEngine(); snd.engines.set(e.id, v); }
    const b = e.b, thr = IDLE + (1 - IDLE) * (e.inp ? e.inp.thr : 0);
    const rpm = engineRpm(b, e.inp ? e.inp.thr : 0);
    const f0 = 58 + 150 * rpm + (e.id % 6) * 1.7;   // each engine a hair apart so six don't merge into one
    v.osc.frequency.setTargetAtTime(f0, t, 0.05);
    v.sub.frequency.setTargetAtTime(f0 / 2, t, 0.05);
    v.whine.frequency.setTargetAtTime(f0 * 4.02, t, 0.05);
    const dead = b.cap > 0;
    let vol, pan, tone = 1;
    if (ride && !e.focus) {
      const dx = b.x - ride.x, dy = b.y - ride.y, d = Math.hypot(dx, dy), ca = Math.cos(ride.a), sa = Math.sin(ride.a);
      const lat = -dx * sa + dy * ca, fwd = dx * ca + dy * sa, near = clamp(1 - d / EAR3D.range, 0, 1);
      vol = 0.2 * EAR3D.vol * near ** EAR3D.fall * (fwd < 0 ? EAR3D.behind : 1);
      pan = clamp(lat / EAR3D.panM, -0.95, 0.95);
      tone = (fwd < 0 ? 1 : EAR3D.aheadTone) * (0.55 + 0.45 * near);   // far and ahead: duller
    } else {
      vol = e.focus ? 0.2 : 0.2 * 0.5 * earGain(b.x, b.y) ** 1.5;
      pan = e.focus ? 0 : clamp((b.x - cam.x) / 70, -0.9, 0.9);
    }
    v.f.frequency.setTargetAtTime((350 + 2800 * thr * (0.6 + 0.4 * b.v / 23)) * tone, t, 0.05);
    v.g.gain.setTargetAtTime(dead ? 0 : vol, t, dead ? 0.3 : 0.06);
    if (v.pan) v.pan.pan.setTargetAtTime(pan, t, 0.1);
  }
  for (const [id, v] of snd.engines) if (!seen.has(id)) { v.stop(); snd.engines.delete(id); }
  // water hiss and spray under the boat we're with
  const me = list.find(e => e.focus);
  if (me) {
    const b = me.b, alive = b.cap <= 0;
    snd.hiss.g.gain.setTargetAtTime(alive ? 0.07 * clamp(b.v / 22, 0, 1) : 0, t, 0.1);
    snd.hiss.f.frequency.setTargetAtTime(500 + 1500 * clamp(b.v / 22, 0, 1), t, 0.1);
    const spray = alive ? clamp(Math.max(Math.abs(b.vl) / 4, (Math.abs(b.yaw) > 0.35 ? Math.abs(b.yaw) * b.v / 14 : 0)), 0, 1) : 0;
    snd.spl.g.gain.setTargetAtTime(0.22 * spray, t, 0.06);
    const bump = b.wakeBump || 0;
    if (alive && bump > 0.3 && snd.lastBump <= 0.3) oneShot(0.18, 420, 120, 0.35 * bump, 'lowpass', 1.5);
    snd.lastBump = bump;
  }
  // the big clock: pips at 3, 2, 1 and a chime at zero
  if (SS.phase === 'count') {
    const rem = SS.t0 + CLOCK - time, sec = Math.ceil(rem);
    if (sec !== snd.lastSec) { if (sec >= 1 && sec <= 3) pip(880, 0.12, 0.25); else if (sec === 0) pip(1320, 0.5, 0.3); snd.lastSec = sec; }
  } else snd.lastSec = null;
}
function updateAudioAll() { updateAudio(); try { updateBgm(); } catch (e) {} }
/* ---------- BGM (d208, まえ's own tracks, see game/bgm/specs) ----------
   Each track is decoded into a Web Audio buffer so loops are gapless and a jump lands exactly where it should.
   race   ピット離れから: the pit signal is 0 s, the start (slit) is always 100 s later — the track is kept on the game's clock
   race2  枠なり (no 待機行動): the race begins 20 s before the start; the file's first 2.7 s are silent and skipped,
          so the start is at 22.7 s in the file
   menu   title / menus / race setup / results after the fanfare (loops)
   ta     タイムアタック and 展示航走 (loops, plays on across retries)
   goal   the fanfare: once, the moment the player finishes (or, if out of the race, when it's over), or a タイムアタック ends
   A track that runs out loops its [loopA, loopB] (bar-aligned, chosen by ear-free analysis of the files). */
const BGM = { sync: 0.3, fade: 1.0, goalFade: 0.25,
  enabled: false, tr: {}, free: false,   // d209: everything about the tracks lives in bgm/bgm.json (enabled, file, loop, startAt, from) — swap music there, see bgm/BGM.md
  keep: ['menu', 'goal'] };   // buffers kept decoded; the long ones are dropped when not in use (a 3-minute track is ~70 MB decoded)
function bgmConfig() {
  const show = on => { for (const id of ['bgmOn', 'bgmVol']) { const el = $(id); if (el && el.closest('label')) el.closest('label').hidden = !on; } };
  show(false);
  try { fetch('bgm/bgm.json', { cache: 'no-store' }).then(r => r.ok ? r.json() : null).then(j => {
    if (!j || !j.tracks) return;
    const tr = {};
    for (const k of ['title', 'menu', 'race', 'race2', 'ta', 'tut', 'goal', 'champ', 'champRp', 'gpDay', 'gpEve', 'gpNight', 'qcFinal', ...Object.keys(j.tracks).filter(k => /^qcRace\d+$/.test(k))]) { const t = j.tracks[k]; if (t && t.file) tr[k] = { file: 'bgm/' + t.file, loop: Array.isArray(t.loop) && t.loop[1] > t.loop[0] ? t.loop : null, startAt: +t.startAt || 0, from: +t.from || 0, once: k === 'goal' || k === 'champ' || k === 'champRp' }; }
    BGM.tr = tr; BGM.enabled = !!j.enabled; BGM.free = !!j.free; show(BGM.enabled);
  }).catch(() => {}); } catch (e) {}
}
const bgm = { on: true, vol: 0.6, buf: {}, loading: {}, cur: null, out: null, goal: null, goalKey: null, mem: {} };
try { const v = localStorage.getItem('honorGP.bgm'); if (v === '0') bgm.on = false; const w = localStorage.getItem('honorGP.bgmVol'); if (w != null && isFinite(+w)) bgm.vol = clamp(+w / 100, 0, 1); } catch (e) {}
function bgmLoad(key) {
  if (!snd.ctx || !BGM.tr[key] || bgm.buf[key] || bgm.loading[key]) return;
  bgm.loading[key] = fetch(BGM.tr[key].file).then(r => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); })
    .then(ab => new Promise((ok, ng) => { const p = snd.ctx.decodeAudioData(ab, ok, ng); if (p && p.then) p.then(ok, ng); }))
    .then(b => { const L = BGM.tr[key] && BGM.tr[key].loop; if (L && L[1] > b.duration) L[1] = b.duration; bgm.buf[key] = b; })   // loop [0, 9999] = the whole file
    .catch(() => {}).finally(() => { bgm.loading[key] = null; });   // d449: this line had slipped into the comment above, so a dropped track never loaded again
}
function bgmPos(c) {   // where the playing track is now (seconds into the file)
  let p = c.off + (snd.ctx.currentTime - c.t0) * (c.rate || 1);
  const L = BGM.tr[c.key].loop;
  if (L && p >= L[1]) p = L[0] + (p - L[0]) % (L[1] - L[0]);
  return p;
}
function bgmStop(c, fade) {
  if (!c) return;
  const t = snd.ctx.currentTime;
  try { c.g.gain.cancelScheduledValues(t); c.g.gain.setValueAtTime(c.g.gain.value, t); c.g.gain.linearRampToValueAtTime(0, t + fade); c.src.stop(t + fade + 0.05); } catch (e) {}
  if (!BGM.tr[c.key].once) bgm.mem[c.key] = bgmPos(c);
}
function bgmStart(key, pos, fade) {
  const b = bgm.buf[key]; if (!b || !BGM.tr[key]) return false;
  const c = snd.ctx, tr = BGM.tr[key], L = tr.loop;
  if (L && pos >= L[1]) pos = L[0] + (pos - L[0]) % (L[1] - L[0]);
  if (pos >= b.duration - 0.05) { if (tr.once) return false; pos = 0; }
  if (!bgm.out) { bgm.out = c.createGain(); bgm.out.connect(c.destination); }
  const src = c.createBufferSource(); src.buffer = b;
  if (L) { src.loop = true; src.loopStart = L[0]; src.loopEnd = Math.min(L[1], b.duration); }
  const g = c.createGain(), t = c.currentTime;
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + fade);
  src.connect(g); g.connect(bgm.out); src.start(t, Math.max(0, pos));
  const cur = { key, src, g, t0: t, off: Math.max(0, pos), ended: false };
  src.onended = () => { cur.ended = true; };
  bgmStop(bgm.cur, fade); bgm.cur = cur;
  return true;
}
const BGM_MENU = ['start', 'pmenu', 'setsu', 'setsuNewBox', 'waku', 'manualBox', 'raceSetup', 'settings'];
const bgmShown = id => $(id) && !$(id).hidden;
// d457 (まえ 2026-12-14: GPのレース中の曲、まず夕方から。GPシリーズにも): a GP / GPシリーズ race on the water (my own or watched) has
// its own track by the time of day (gpDay / gpEve / gpNight in bgm.json), even where the game's BGM is off. It starts at the pit
// signal (at the start of the race when the ピット離れ is skipped), then runs on by itself and starts over at its end; it stops
// with the results. undefined = not this case (a time of day without its track falls back to the usual BGM)
const BGM_GP_TOD = { day: 'gpDay', evening: 'gpEve', night: 'gpNight' };
function bgmGP() {
  if (!fleet || !fleet.setsu || typeof setsuIsGP !== 'function' || !setsuIsGP() || lab.active) return undefined;
  const rc = fleet.setsu.race, qc = typeof setsuIsQC === 'function' && setsuIsQC() && rc, qcF = BGM.tr.qcFinal && qc && rc.kind === QC.final;   // d549 (まえ 2026-12-29: 瑞月の曲を優勝戦のBGMに): 女王決定戦は時間帯によらず専用の曲
  // d563 (まえ 2026-12-29 18:26: 優勝戦以外のレースはこの曲からランダムで): one of qcRace1, qcRace2 … drawn once per race
  if (qc && rc.kind !== QC.final && fleet.bgmPick === undefined) { const c = Object.keys(BGM.tr).filter(k => /^qcRace\d+$/.test(k)); fleet.bgmPick = c.length ? c[Math.floor(Math.random() * c.length)] : null; }
  const key = qcF ? 'qcFinal' : qc && fleet.bgmPick ? fleet.bgmPick : BGM_GP_TOD[typeof todNow === 'function' ? todNow() : 'day'];
  if (!key || !BGM.tr[key]) return undefined;
  if (fleet.resShown || bgmShown('resBox')) return null;
  const cur = bgm.cur;
  if (cur && cur.key === key && !cur.ended && bgm.gpFleet === fleet) return { key };   // playing: left to run (pauses and fast spectating don't make it jump)
  if (fleet.bgm0 == null) {
    if (SS.phase === 'entry') { if (!(fleet.entry && fleet.entry.go != null && time >= fleet.entry.go)) return { key: 'wait:' + key }; fleet.bgm0 = fleet.entry.go; }
    else fleet.bgm0 = time;
  }
  if (!running || paused) return null;
  bgm.gpFleet = fleet;
  return { key, pos: Math.max(0, time - fleet.bgm0) };
}
// what should be playing now: { key, pos (synced tracks only) } or null
function bgmWant() {
  if (!bgm.on || !snd.on || !snd.ctx || document.hidden) return null;
  { const cm = typeof CHAMP_SCREEN !== 'undefined' && CHAMP_SCREEN.music ? CHAMP_SCREEN.music() : undefined;   // d449: the 優勝 ceremony has its own tracks (even where the game's BGM is off)
    if (cm !== undefined) return cm && BGM.tr[cm.key] ? cm : null; }
  { const gp = bgmGP(); if (gp !== undefined) return gp; }   // d457
  if (!BGM.enabled) return null;
  // d366 (体験版 BGM, まえ): title screen, then 羽美's tutorial + 足合わせ (incl. her show lap) have their own tracks
  if (BGM.tr.title && bgmShown('titleScr')) return { key: 'title' };
  if (BGM.tr.tut && ((typeof TUT !== 'undefined' && TUT.on) || (typeof ASHI !== 'undefined' && ASHI.on))) return { key: 'tut' };
  const pr = typeof playerRow === 'function' && fleet ? playerRow() : null;
  // the fanfare: latched once per race / per タイムアタック run
  if (fleet && pr && !lab.active) {
    const done = fleet.order && fleet.order.length && fleet.order.length >= fleet.boats.filter(r => !r.out && !r.flying).length;
    if (bgm.goalKey !== fleet && (pr.fin != null || ((pr.out || pr.flying) && done))) { bgm.goalKey = fleet; bgm.goal = 'start'; }
  } else if (BGM.tr.goal && soloKind === 'ta' && ta.done && bgm.goalKey !== ta.zero) { bgm.goalKey = ta.zero; bgm.goal = 'start'; }
  // no fanfare track (まえ: ゴールの時は無し): the race music fades out at the goal, the menu music comes back with the results
  if ((bgm.goal === 'start' || bgm.goal === 'play') && !BGM.tr.goal) bgm.goal = 'quiet';
  if (bgm.goal === 'quiet' && bgm.goalKey === fleet && !BGM_MENU.some(bgmShown) && !bgmShown('resBox')) return null;
  if (bgm.goal === 'start' || bgm.goal === 'play') return { key: 'goal' };
  // d367 (まえ: 途中でメニューを出した時はメニュー曲にかえない、モードを終えてメニューに行ったらメニュー曲): the pause menu and what opens
  // from it (設定・操作説明・ランキング) keep the music of a race / TA still going; after the goal / a finished TA run it's the menu music
  if (['pmenu', 'settings', 'manualBox', 'rankBox'].some(bgmShown) && bgm.cur && !bgm.cur.ended) {
    const k = bgm.cur.key;
    if (((k === 'race' || k === 'race2') && fleet && pr && !lab.active && !(bgm.goal && bgm.goalKey === fleet))
      || (k === 'ta' && !fleet && ((soloKind === 'ta' && !ta.done) || soloKind === 'tenji'))) return { key: k };
  }
  if (!BGM.tr.goal && soloKind === 'ta' && !fleet && bgmShown('taBox')) return { key: 'ta' };   // TA music plays on through the finish card and retries
  const afterGoal = (bgm.goal === 'done' || bgm.goal === 'quiet') && (bgm.goalKey === fleet || bgm.goalKey === ta.zero);
  if (afterGoal || BGM_MENU.some(bgmShown) || bgmShown('resBox') || bgmShown('taBox')) {
    if (bgmShown('raceSetup')) bgmLoad(raceCfg.start === 'pit' ? 'race' : 'race2');   // decode the race track while the player picks
    return { key: 'menu' };
  }
  if (!running || paused) return null;
  if (fleet && pr && !lab.active) {
    const key = fleet.autoIdle ? 'race2' : 'race', tr = BGM.tr[key];
    if (!tr) return null;
    bgmLoad('goal');
    let pos = null;
    if (SS.phase === 'entry') { if (fleet.entry && fleet.entry.go != null && time >= fleet.entry.go) pos = time - fleet.entry.go; else bgmLoad(key); }
    else if (SS.t0 != null) pos = tr.startAt + (time - (SS.t0 + CLOCK));
    if (pos == null || pos < (tr.from || 0)) return pos == null ? null : { key: 'wait:' + key };
    if (BGM.free && bgm.cur && bgm.cur.key === key && !bgm.cur.ended) return { key };   // d367: started on the clock, then left to run (no jump after the pause menu)
    return { key, pos };
  }
  if (!fleet && (soloKind === 'ta' || soloKind === 'tenji')) { bgmLoad('goal'); return { key: 'ta' }; }
  return null;
}
function updateBgm() {
  if (!snd.ctx) return;
  if (bgm.out) bgm.out.gain.setTargetAtTime(bgm.vol, snd.ctx.currentTime, 0.05);
  if (fleet !== bgm.fleetSeen) { bgm.fleetSeen = fleet; if (bgm.goal && bgm.goalKey !== fleet && bgm.goalKey !== ta.zero) bgm.goal = null; }
  const w = bgmWant(), cur = bgm.cur;
  // drop the big buffers nobody needs now
  for (const k in bgm.buf) {
    if (!bgm.buf[k] || BGM.keep.includes(k)) continue;
    const need = (w && (w.key === k || w.key === 'wait:' + k)) || (cur && cur.key === k) || (bgmShown('raceSetup') && k === (raceCfg.start === 'pit' ? 'race' : 'race2'))
      || (fleet && playerRow() && !bgm.goal && k === (fleet.autoIdle ? 'race2' : 'race')) || (!fleet && k === 'ta' && (soloKind === 'ta' || soloKind === 'tenji')) || (k === 'tut' && ((typeof TUT !== 'undefined' && TUT.on) || (typeof ASHI !== 'undefined' && ASHI.on)));   // kept through a pause
    if (!need) bgm.buf[k] = null;
  }
  if (!w || w.key.startsWith('wait:')) { if (w) bgmLoad(w.key.slice(5)); if (cur) { bgmStop(cur, BGM.fade * 0.5); bgm.cur = null; } return; }
  bgmLoad(w.key);
  if (w.key === 'goal') {
    if (bgm.goal === 'start') { if (bgmStart('goal', 0, BGM.goalFade)) bgm.goal = 'play'; return; }
    if (!cur || cur.key !== 'goal' || cur.ended || bgmPos(cur) >= bgm.buf.goal.duration - 0.02) { bgm.goal = 'done'; }
    return;
  }
  if (w.pos == null) {   // free-running loop (menu, タイムアタック)
    if (!cur || cur.key !== w.key) bgmStart(w.key, bgm.mem[w.key] || 0, BGM.fade);
    return;
  }
  // kept on the game's clock; when spectating faster than real time only big slips are put right
  const thr = (fleet && playerActive()) || simSpeed === 1 ? BGM.sync : 3;
  if (!cur || cur.key !== w.key) bgmStart(w.key, w.pos, cur && cur.key === 'goal' ? 0.05 : 0.3);
  else if (Math.abs(bgmPos(cur) - (BGM.tr[w.key].loop && w.pos >= BGM.tr[w.key].loop[1] ? BGM.tr[w.key].loop[0] + (w.pos - BGM.tr[w.key].loop[0]) % (BGM.tr[w.key].loop[1] - BGM.tr[w.key].loop[0]) : w.pos)) > thr) bgmStart(w.key, w.pos, 0.08);
}
// browsers only allow sound after the viewer interacts: wake it up on any tap, click or key
for (const ev of ['pointerdown', 'keydown']) addEventListener(ev, () => { if (!snd.ctx && BGM.enabled) initAudio(); if (snd.ctx && snd.ctx.state === 'suspended') snd.ctx.resume().catch(() => {}); }, true);

// Stop the phone's auto-rotate from flipping the screen mid-race: go full screen and lock the
// orientation the phone is in now (Android Chrome etc.; iPhone browsers don't allow either, so it's skipped).
function lockLandscape() {
  try {
    const el = document.documentElement, o = screen.orientation;
    if (!o || typeof o.lock !== 'function') return;
    const lock = () => {
      // keep whichever way the phone is held now (縦のまま試す stays portrait)
      const t = o.type || (portraitOk ? 'portrait' : 'landscape');
      o.lock(t).then(() => { orient.locked = true; }).catch(() => {});
    };
    if (document.fullscreenElement) { orient.full = true; lock(); return; }
    if (isPC() && screenMode === 'window') return;   // d198 (まえ): on a PC full screen or a window is a setting (phones always go full screen)
    if (el.requestFullscreen) el.requestFullscreen({ navigationUI: 'hide' }).then(() => { orient.full = true; lock(); }).catch(() => {});
  } catch (e) {}
}
const orient = { locked: false, full: false };   // full: the player had full screen (taken back on the next tap if lost)
// on a PC (mouse, no touch), leaving full screen (Esc etc.) is the player's choice: don't go back into it
// d263 (まえ: PCで画面設定に「ウィンドウで開く」が欲しい — the setting was hidden): a PC is anything with a mouse — a touch-capable
// laptop or a browser that reports touch points still counts (phones and tablets have no fine pointer)
const isPC = () => { try { return matchMedia('(any-hover: hover) and (any-pointer: fine)').matches; } catch (e) { return false; } };
// leaving full screen on a PC (Esc etc.) sets the setting to ウィンドウ
let screenMode = 'full';
try { screenMode = localStorage.getItem('honorGP.screen') === 'window' ? 'window' : 'full'; } catch (e) {}
function setScreenMode(m) { screenMode = m; try { localStorage.setItem('honorGP.screen', m); } catch (e) {} if ($('screenMode')) $('screenMode').value = m; }
document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && orient.full && isPC()) { orient.full = false; setScreenMode('window'); } });
if ($('screenMode')) {
  $('screenMode').value = screenMode;
  if (!isPC()) $('screenModeRow').hidden = true;
  $('screenMode').addEventListener('change', e => {
    setScreenMode(e.target.value);
    try { if (screenMode === 'full' && !document.fullscreenElement) document.documentElement.requestFullscreen({ navigationUI: 'hide' }).then(() => { orient.full = true; }).catch(() => {}); else if (screenMode === 'window' && document.fullscreenElement) { orient.full = false; document.exitFullscreen().catch(() => {}); } } catch (x) {}
  });
}
async function enableTiltInput(){
  let ok = true;
  // both requests fire inside the same tap so iOS still counts it as a user gesture
  const reqs = [];
  try { if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') reqs.push(DeviceOrientationEvent.requestPermission()); } catch (e) { ok = false; }
  try { if (typeof DeviceMotionEvent !== 'undefined' && typeof DeviceMotionEvent.requestPermission === 'function') reqs.push(DeviceMotionEvent.requestPermission()); } catch (e) { ok = false; }
  try { const res = await Promise.all(reqs.map(p => p.catch(() => 'error'))); if (res.length && !res.includes('granted')) ok = false; } catch (e) { ok = false; }
  if(noSensor())return false;
  if (!start.listening) { start.listening = true; addEventListener('deviceorientation', onOri); addEventListener('devicemotion', onMot); }
  return ok;
}
function disableTiltInput(){
 removeEventListener('deviceorientation',onOri);removeEventListener('devicemotion',onMot);start.listening=false;
 sensor.zeroing=null;raw.roll=raw.pitch=0;
}
async function start(after) {
  initAudio();
  lockLandscape();          // must start inside the tap
  const ok=noSensor()?true:await enableTiltInput();
  $('start').hidden = true;
  try { if (navigator.wakeLock) navigator.wakeLock.request('screen').catch(() => {}); } catch (e) {}
  // check the tilt and fix 傾き0, then the game begins
  const go = () => { running = true; last = performance.now(); if (after) after(); else beginStart(); afterStartCheck(ok); };
  // d227 (まえ: fewer taps): the 持ち方 OK screen only the first time for each 操作モード (and never on PC); after that the
  // posture at the tap is 傾き0 (合わせ直しは設定の「今の持ち方を基準にする」)
  if (noSensor() || !TOUCH_UI || calibSeen()) { zeroTilt(); go(); if (TOUCH_UI && !noSensor()) setTimeout(() => toast('持ち方', '今の持ち方を基準にしました（設定で合わせ直せます）', 'info'), 400); }
  else openCalib(go);
}
const TOUCH_UI = (() => { try { return matchMedia('(pointer: coarse)').matches || navigator.maxTouchPoints > 0; } catch (e) { return false; } })();
function calibSeen() { try { return localStorage.getItem('honorGP.calibOk.' + controlMode) === '1'; } catch (e) { return false; } }
function afterStartCheck(ok) {
  setTimeout(() => {
    if (noSensor() || sensor.got || fleet || !TOUCH_UI) return;
    const d = `診断：向き ${diag.ori}回（値なし ${diag.oriNull}）／加速度 ${diag.mot}回／${diag.framed ? '埋め込み表示' : '単独表示'}／${window.isSecureContext ? 'HTTPS' : '非HTTPS'}${ok ? '' : '／許可なし'}`;
    showNote((diag.framed
      ? '傾きが検知できていません。アプリ内の埋め込み表示ではセンサーが止められている可能性が高いです。単独のページとして開くと動くはずです。'
      : '傾きが検知できていません。ブラウザの設定で「モーションと画面の向き」へのアクセスを許可してください。') + '\n' + d + '\n（タップで閉じる）');
  }, 1800);
}
// d227: the menu is the first screen; its mode buttons call start() through menu.js on the first tap
$('goDemo').addEventListener('click', () => { closeMenu(); entryMode ? startEntry(null) : startFleet(); });
$('stayPortrait').addEventListener('click', () => { portraitOk = true; $('rotate').hidden = true; });

/* ---------- settings ---------- */
$('gear').addEventListener('click', () => { resetVirtualPosture();paused = true; $('settings').hidden = false; });
$('close').addEventListener('click', () => { paused = !$('pmenu').hidden; last = performance.now(); $('settings').hidden = true; });
$('zero').addEventListener('click', () => { $('settings').hidden = true; openCalib(() => toast('基準リセット', 'OKを押した持ち方が傾き0になりました', 'info')); });
$('padRT').addEventListener('change', e => { pad.useRT = e.target.checked; try { localStorage.setItem('honorGP.padRT', pad.useRT ? '1' : '0'); } catch (_) {} });
$('sndOn').addEventListener('change', e => { snd.on = e.target.checked; initAudio(); });
bgmConfig();
if ($('bgmOn')) {
  $('bgmOn').checked = bgm.on; $('bgmVol').value = Math.round(bgm.vol * 100); $('bgmVolOut').textContent = $('bgmVol').value;
  $('bgmOn').addEventListener('change', e => { bgm.on = e.target.checked; initAudio(); try { localStorage.setItem('honorGP.bgm', bgm.on ? '1' : '0'); } catch (_) {} });
  $('bgmVol').addEventListener('input', e => { bgm.vol = e.target.value / 100; $('bgmVolOut').textContent = e.target.value; try { localStorage.setItem('honorGP.bgmVol', e.target.value); } catch (_) {} });
}
$('sndVol').addEventListener('input', e => { snd.vol = e.target.value / 100; $('sndVolOut').textContent = e.target.value; });
$('hapOn').addEventListener('change', e => { hap.on = e.target.checked; if (!hap.on) { hap.active = true; hapticsStop(); } });
$('hapTest').addEventListener('click', () => {
  const g = currentPad();
  if (g && g.vibrationActuator && g.vibrationActuator.playEffect) g.vibrationActuator.playEffect('dual-rumble', { startDelay: 0, duration: 400, strongMagnitude: 1, weakMagnitude: 1 }).catch(() => {});
  else if (navigator.vibrate) { try { navigator.vibrate([120, 60, 240]); } catch (e) {} }
  else toast('振動できません', 'この端末・ブラウザは振動に対応していません（iPhoneは非対応）', 'warn');
  if (padBlocked) toast('コントローラ使用不可', 'この画面ではコントローラが禁止されています。ファイルを単独のページとして開いてください', 'warn');
});
$('invR').addEventListener('change', e => { sensor.invR = e.target.checked; });
$('invP').addEventListener('change', e => { sensor.invP = e.target.checked; });
$('sens').addEventListener('input', e => { sensor.range = +e.target.value; $('sensOut').textContent = e.target.value + '°'; });
$('reset').addEventListener('click', () => { $('settings').hidden = true; paused = false; last = performance.now(); restartPractice(); });
$('again').addEventListener('click', () => { if (!running || paused) return; paused = true; $('pmenu').hidden = false; });
// d387 (まえ: どのモードでもXボタンはやり直しと画面に出しといて。タッチならそこを触ればやり直し、間違って触らない上のほうに):
// a やり直し pill in the top-right row (Ⓧ on a controller, R on the keyboard, tap it on touch); hidden where nothing can be redone
const canRetry = () => running && !(fleet && (fleet.setsu || fleet.replay || (!fleet.playerNo && !fleet.raceCfg)));
function retryPill() {
  const b = $('retryBtn'); if (!b) return;
  const show = canRetry(), t = controlMode === 'ctrl' ? 'Ⓧ やり直し' : controlMode === 'key' ? 'R やり直し' : 'やり直し';
  if (b.hidden === show) b.hidden = !show; if (b.textContent !== t) b.textContent = t;
}
setInterval(retryPill, 400);
$('retryBtn').addEventListener('click', e => { e.currentTarget.blur(); if (canRetry() && $('settings').hidden && $('card').hidden) restartPractice(); });
addEventListener('keydown', e => { if (e.code !== 'KeyR' || e.repeat || typingIn(e) || lab.active) return; if (canRetry() && $('settings').hidden && $('card').hidden && !paused) restartPractice(); });
// 練習の種類: 'p6' 6艇スタート練習 / 'race' レース練習（3周）; solo: 'tenji' 展示航走 / 'clock' 大時計スタート
let practiceKind = 'race', soloKind = 'clock';
const WAKU_NOTE = {
  p6: 'ランプの数字が消えて「ピット離れ」でアクセル。舵は自動で、アクセルだけで待機位置まで運びます（前付けなし）。2マークを回る前でも後でも、正対する前なら「引く」でダッシュ（引いた順に外のコース）。大時計が回り始めたらスタート。スリットを越えたら自動で1マークを回り、スリット写真で終了します。',
  race: 'ランプの数字が消えて「ピット離れ」でアクセル。「主張」ボタン（コントローラはA）を押すたびに一つ内のコースを狙います（押さない限りコースは取りにいきません。主張中は白く点滅）。内の艇より2艇身前に出れば入れ替わり、内の艇は抵抗して前に出させまいとすることがあります。主張できるのはスタンド側の150m線まで（正対したらそこで決まり）。正対するまでに「引く」（コントローラはB）でダッシュ。待機中の舵は自動。スタート後は舵・体重移動・アクセルすべて自分で操作して3周（ゴールしたら自動で流します）。'
};
function closeMenu() { $('pmenu').hidden = true; paused = false; last = performance.now(); }
function openWaku(kind) { practiceKind = kind; $('wakuNote').textContent = WAKU_NOTE[kind]; $('pmenu').hidden = true; paused = true; $('waku').hidden = false; }
function soloRestart() { soloKind === 'tenji' ? beginTenji() : soloKind === 'ta' ? beginTA() : beginStart(); }
// 練習をやり直す (settings / controller X): start the practice in progress again from the beginning
// d474: the pop-ups of the last run (トースト・実況・イケるっ) go when a run is redone or another mode starts
function popsClear() { for (const [id, c] of [['toast', 'show'], ['cutin', 'show']]) { const el = $(id); if (el) el.classList.remove(c); }
  for (const el of document.querySelectorAll('.jk.run')) { el.classList.remove('run'); el.hidden = true; }
  if (typeof jk !== 'undefined' && jk) { jk.q.length = 0; jk.t = 0; } }
function modeCleanup() {
  try { if (typeof TUT !== 'undefined' && TUT.on) tutQuit(true); else if (typeof ASHI !== 'undefined' && ASHI.on) ashiEnd(); } catch (e) {}
  popsClear();
}
function restartPractice() {
  popsClear();
  for (const id of ['meas', 'pmenu', 'waku', 'taBox']) $(id).hidden = true;
  if (!$('slitPhoto').hidden) $('slitPhoto').hidden = true;
  paused = false; last = performance.now();
  if (fleet && fleet.setsu) { toast('節間モード', '本番のレースはやり直せません', 'warn'); return; }
  if (fleet && fleet.raceCfg) startRaceMode(fleet.raceCfg);
  else if (fleet && fleet.playerNo) startEntry(fleet.playerNo, fleet.practice6 ? 'p6' : 'race');
  else if (fleet) nextRace();
  else soloRestart();
}
$('pm6').addEventListener('click', () => openWaku('p6'));
$('pmRace').addEventListener('click', () => openWaku('race'));
$('pmRaceMode').addEventListener('click', () => openRaceSetup());
$('pmTenji').addEventListener('click', () => { closeMenu(); if (fleet) quitFleet(); beginTenji(); });
$('pmClock').addEventListener('click', () => { closeMenu(); if (fleet) quitFleet(); beginStart(); });
$('pmClose').addEventListener('click', closeMenu);
// 操作説明書 (d200, まえ): manual.html in an overlay. Loaded as srcdoc where the page can fetch its own files (the hosted
// build), else straight by src (opened as a local file)
let manualWasPaused = false;
async function openManual() {
  const fr = $('manualFrame');
  if (!fr.dataset.loaded) {
    fr.dataset.loaded = '1';
    try { const r = await fetch('manual.html'); if (!r.ok) throw 0; fr.srcdoc = await r.text(); } catch (e) { fr.src = 'manual.html'; }
  }
  manualWasPaused = paused; paused = true; $('manualBox').hidden = false;
}
$('pmManual').addEventListener('click', openManual);
$('setManual').addEventListener('click', openManual);
$('manualClose').addEventListener('click', () => { $('manualBox').hidden = true; paused = manualWasPaused; last = performance.now(); });
$('note').addEventListener('click', () => { $('note').hidden = true; });

/* ---------- オリジナル展示タイム style measurement (スタート練習, 2 laps) ----------
   (d146, まえ's reference drawings of the real measuring points)
   展示タイム   back straight, 150 m ending 25 m before the 2M line (伸び; d377 — was start-line extension → 2M line)
   直線タイム   back straight, 120 m from the 1M line to the start-line extension (行き足)
   まわり足     from 22 m before 1M on the home side, round 1M, to 23 m out on the back side (回り足)
   一周タイム   one full lap, gate on the start-line extension of the back straight */
// d254 (まえ: 競艇場ごとにオリジナル展示の区間が違う): the gates come from the venue (VENUE_MEAS). A section the venue
// does not measure (なにわ: 直線) is left out — not measured, not shown.
const VENUE_MEAS = {
  standard: { gates: {   // 練習コース: the sections as before
      // d377 (まえ: この一周タイムでこの展示は遅すぎる): 150 m ending 25 m before 2M — the line itself caught the turn-in of a full-speed turn
      tenji: { from: { x: 25, side: -1 }, to: { x: -MK + 25, side: -1 } },
      choku: { from: { x: 120, side: -1 }, to: { x: 0, side: -1 } },
      mawari: { from: { x: MK - 22, side: 1 }, to: { x: MK - 23, side: -1 } } },
    lap: { x: 0, side: -1 },
    note: '展示＝バックの2マーク手前175mから25mまで150m（伸び）／直線＝1マークからスタートライン延長まで120m（行き足）／まわり足＝1マーク手前22mから回って出口23mまで／一周＝バックのスタートライン延長から次の周の同じ所まで',
    ticks: [['choku', 'to', '直線 終／一周'], ['tenji', 'from', '展示 始'], ['tenji', 'to', '展示 終'], ['choku', 'from', '直線 始'], ['mawari', 'from', 'まわり足 始'], ['mawari', 'to', 'まわり足 終', -2.6]] },
  // なにわ (the real water's 展示: 1マークを回って75m地点から150m, auto-timed — acceleration shows; オリジナル展示 is 一周 and
  // まわり足 only. まわり足 runs from the home straight before 1M round to the start of the 展示 section: from まえ's figure
  // and the 11.68 s average, worked back with the CPU's line → 95 m before 1M)
  suminoe: { gates: {
      // d378 (まえ: こっそり練習場と同じ区間に): 展示 = the same 150 m as 練習コース (ending 25 m before 2M); まわり足 still ends 75 m after 1M
      tenji: { from: { x: 25, side: -1 }, to: { x: -MK + 25, side: -1 } },
      mawari: { from: { x: MK - 95, side: 1 }, to: { x: MK - 75, side: -1 } } },
    lap: { x: MK - 95, side: 1 },
    note: '展示＝バックの2マーク手前175mから25mまで150m（伸び）／まわり足＝1マーク手前95mから回って1マーク後75mまで／一周＝1マーク手前95mから次の周の同じ所まで（なにわ競艇場の区間。直線は測りません）',
    ticks: [['mawari', 'to', 'まわり足 終'], ['tenji', 'from', '展示 始'], ['tenji', 'to', '展示 終'], ['mawari', 'from', 'まわり足 始／一周']] },
  // d423 大村 (まえ 2026-12-03 公式「オリジナル展示タイムの計測区間変更」: ナイター開催で 5 m ずつ計 10 m 伸びた後). Distances are not
  // published (only the figure), so the line was fitted to the real times (boatbank 2026: 70 motors, 真ん中 まわり足 6.49 / 直線 7.47 /
  // 一周 37.89 / 展示 6.95): one line 35 m before 1M — まわり足 = from it on the home side round 1M to it on the back side; 直線 = from
  // there to 30 m past the centre line (CPU A1/B1: まわり足 6.34/6.73, 直線 ≈7.5). 一周 = the home-side line, lap to lap (CPU ≈35.6–36.5:
  // the real 37.9 is the 展示航走's gentler turns).
  omura: { gates: {
      // 展示 (まえ 2026-12-03: 大村は自動計測、普通は2マークのスリット裏から2マークまでの150mだが、大村は1マーク寄りから — 徳山・福岡と同じ、
      // 加速が出る): 150 m on the back straight from 75 m past 1M (as なにわ's real one; the exact start isn't published)
      tenji: { from: { x: 30, side: -1 }, to: { x: -120, side: -1 } },   // まえ 2026-12-03: センター手前30mから150m（2マークの30m手前まで）
      choku: { from: { x: 115, side: -1 }, to: { x: -30, side: -1 } },
      mawari: { from: { x: 115, side: 1 }, to: { x: 115, side: -1 } } },
    lap: { x: 115, side: 1 },
    note: '展示＝バックのセンターライン手前30mから150m（2マークの30m手前まで、1マーク寄り）／まわり足＝1マーク手前35mの線から回ってバックの同じ線まで／直線＝そこからセンターラインを30m過ぎるまで／一周＝スタンド側の同じ線から次の周の同じ所まで（大村の区間。公式は距離を出していないので、実際のタイムに合わせた位置）',
    ticks: [['choku', 'to', '直線 終'], ['tenji', 'from', '展示 始'], ['tenji', 'to', '展示 終'], ['mawari', 'to', 'まわり足 終／直線 始', -2.6], ['mawari', 'from', 'まわり足 始／一周']] },
};
const GATES = {}, LAP_GATE = { x: 0, side: -1 };
let MEAS_NOTE = '';
function measVenue() {
  const M = VENUE_MEAS[VENUE.id] || VENUE_MEAS.standard;
  for (const k of Object.keys(GATES)) delete GATES[k];
  Object.assign(GATES, M.gates); Object.assign(LAP_GATE, M.lap); MEAS_NOTE = M.note;
}
measVenue(); venueHooks.push(measVenue);
const measTicks = () => (VENUE_MEAS[VENUE.id] || VENUE_MEAS.standard).ticks;
const MEAS_SECTIONS = ['tenji', 'choku', 'mawari'];
const measKeys = () => MEAS_SECTIONS.filter(k => GATES[k]);   // the sections this venue measures
const MEAS_LAPS = 2;
const measLaps = () => soloKind === 'ta' ? TA.laps : MEAS_LAPS;   // タイムアタックは3周すべて計測
const MEAS_JA = { tenji: '展示タイム', choku: '直線タイム', mawari: 'まわり足タイム', isshu: '一周タイム' };
const meas = { on: false, t: {}, open: {}, lapGateAt: null, startAt: 0, st: null };
function measReset() { Object.assign(meas, { on: false, t: { tenji: [], choku: [], mawari: [], isshu: [] }, open: {}, lapGateAt: null, startAt: 0, st: null }); }
measReset();
// All exhibition, straight, turning and one-lap gates use bow crossings.
function measStep(previous,current) {
  if (!meas.on) return;
  const lapNo = lap.n + 1;
  for (const k in GATES) {
    const g = GATES[k],from=gateCrossing(g.from,previous,current),to=gateCrossing(g.to,previous,current);
    if(from!=null)meas.open[k]=from;
    if(meas.open[k]!=null && to!=null && to>=meas.open[k]){
      const v=to-meas.open[k];meas.open[k]=null;
      if(lapNo<=measLaps()){meas.t[k][lapNo-1]=v;toast(MEAS_JA[k],`${lapNo}周目 ${v.toFixed(2)}秒`,'info');}
    }
  }
  const at=gateCrossing(LAP_GATE,previous,current);
  if(at!=null){
    if(meas.lapGateAt!=null && meas.t.isshu.length<measLaps()){const v=at-meas.lapGateAt;meas.t.isshu.push(v);toast(MEAS_JA.isshu,`${v.toFixed(2)}秒`,'info');}
    meas.lapGateAt=at;
  }
}
function measFinish(total) {
  meas.on = false;
  slitArchive(practiceSlit, [{no:1,st:meas.st}], 'スタート練習');
  $('measSlit').hidden=!(practiceSlit && practiceSlit.archived);
  const tb = $('measBody'); tb.textContent = '';
  const row = (name, a, best) => {
    const tr = document.createElement('tr');
    [name, ...a].forEach((v, i) => { const td = document.createElement('td'); td.textContent = v; if (i && best != null && i - 1 === best) td.className = 'best'; tr.appendChild(td); });
    tb.appendChild(tr);
  };
  for (const k of measKeys()) {
    const a = [0, 1].map(i => meas.t[k][i] != null ? meas.t[k][i].toFixed(2) : '—');
    const vals = meas.t[k].filter(v => v != null);
    row(MEAS_JA[k], a, vals.length === 2 ? (meas.t[k][0] <= meas.t[k][1] ? 0 : 1) : null);
  }
  row(MEAS_JA.isshu, [meas.t.isshu[0] != null ? meas.t.isshu[0].toFixed(2) : '—', ''], null);
  row('ST', [meas.st == null ? '—' : meas.st < 0 ? 'F ' + fmtST(-meas.st) : fmtST(meas.st), ''], null);
  row('2周タイム', [fmtRT(total), ''], null);
  $('measNote').textContent = MEAS_NOTE + '。緑は2周のうち良い方。';
  paused = true; $('meas').hidden = false;
}
$('measAgain').addEventListener('click', () => { $('meas').hidden = true; paused = false; last = performance.now(); soloRestart(); });
$('measClose').addEventListener('click', () => { $('meas').hidden = true; paused = false; last = performance.now(); });

function resetBoat() {
  if (VR && VR.rec && VR.rec.solo) VR.discard();
  resetVirtualPosture();
  if (typeof swellReset === 'function') swellReset();   // d339 ひとり走りのうねりもやり直しで消す
  Object.assign(B, { x: START.x, y: START.y, a: START.a, v: 4, vl: 0, yaw: 0, porp: 0, cap: 0, zig: null, zigTold: false, ...SOLO_MOTOR, tilt: playerTilt, logged: false });
  if (runLog) runLogEnd('途中でやり直し');
  input.thr = 0; wake.length = 0; spray.length = 0; T.on = false;
  cam.x = B.x; cam.y = B.y;
  lap.n = 0; lap.start = time; lap.visR = lap.visL = false; lap.prevY = B.y;
  measReset();
}
// 展示航走: one boat, from the back straight round 2M; the timing starts when it crosses the slit, then 2 laps
function beginTenji() {
  soloKind = 'tenji';
  resetBoat();
  Object.assign(B, { x: 70, y: -24, a: Math.PI, v: 14 });
  cam.x = B.x; cam.y = B.y; lap.prevY = B.y;
  SS.phase = 'tenji'; SS.hideAt = 0; practiceSlit = null;
  $('measSlit').hidden = true; $('clock').hidden = true;
  toast('展示航走', '2マークを回ってスリットを越えたら計測開始（2周）', 'info');
}
function beginStart() {
  soloKind = 'clock';
  resetBoat();
  SS.phase = 'count'; SS.t0 = time; SS.hideAt = 0;
  practiceSlit=slitCreate('スタート練習');
  $('measSlit').hidden=true;
  $('clock').hidden = false;
  toast('大時計スタート', '針が0を指してから1秒以内にスタートラインを越える', 'info');
}
const fmtRT = t => { const m = Math.floor(t / 60), s = t - m * 60; return `${m}'${String(Math.floor(s)).padStart(2, '0')}"${Math.floor((s % 1) * 10)}`; };
const fmtST = v => v >= 1 ? v.toFixed(2) : '.' + String(Math.round(v * 100)).padStart(2, '0');
function judgeStart(st,at=time) {
  SS.phase = 'done'; SS.hideAt = time + 2.5;
  lap.start = at;
  meas.on = true; meas.startAt = at; meas.st = st;
  if (st < 0) toast('フライング', `F ${fmtST(-st)}　針が0になる前に越えた`, 'bad');
  else if (st <= 0.15) toast('好スタート', `ST ${fmtST(st)}`, 'good');
  else if (st <= 0.3) toast('スタート', `ST ${fmtST(st)}`, 'warn');
  else toast('遅れ気味', `ST ${fmtST(st)}`, 'bad');
  if (soloKind === 'ta') taStart(st);
}

/* ---------- keyboard ---------- */
// d353 (まえ: 名前入力でキーボード判定されない？): typing in a text box (名前・合言葉, IME included) never counts as a driving key
const typingIn = e => { const t = e.target; return e.isComposing || e.keyCode === 229 || (t && (t.isContentEditable || t.tagName === 'TEXTAREA' || (t.tagName === 'INPUT' && /^(text|search|email|password|url|tel|number)$/.test(t.type || 'text')))); };
addEventListener('keydown', e => { if(lab.active || !$('labSetup').hidden || !$('slitPhoto').hidden || typingIn(e))return; keys.add(e.code); if (e.code.startsWith('Arrow') || e.code === 'Space') e.preventDefault(); if (e.code === 'Space' && !e.repeat && fleet && fleet.entry && fleet.playerNo) playerDash(); });
addEventListener('keyup', e => keys.delete(e.code));
addEventListener('blur', () => keys.clear());

/* ---------- touch: left half = throttle lever, right half = rudder ---------- */
/* d345 (まえ: 操作2はアクセルと姿勢パッドが隣で誤作動しそう、握ったらほぼアクセルは触らない — アクセルの位置を左・右・真ん中から
   選べるように): 設定 タッチのアクセル (#touchThr, modes 1 and 2). 左 = the left half as before; 右 = a strip just right of the
   middle (THR_ZONE.right), the rudder on the rest of the right half; 真ん中 = a strip in the middle, rudder to its right. Outside
   the strip on the left only the 姿勢パッド answers. The lever stays where it was left when the finger lifts (as before). */
const THR_ZONE = { right: [.5, .68], center: [.41, .59], key: 'honorGP.touchThr', pos: 'left' };
try { const v = localStorage.getItem(THR_ZONE.key); if (v === 'right' || v === 'center') THR_ZONE.pos = v; } catch (e) {}
const thrPosNow = () => controlMode === 'tilt' || controlMode === 'pad' ? THR_ZONE.pos : 'left';
function touchSide(x) {
  if (controlMode === 'ctrl' || controlMode === 'key') return null;   // d351/d352: 5．コントローラー・6．キーボード — no driving by touch
  if (controlMode === 'wheel') return x < W * .5 ? null : 'thr';
  const pos = thrPosNow(); if (pos === 'left') return x < W * .5 ? 'thr' : 'steer';
  const [a, b] = THR_ZONE[pos]; return x < W * a ? null : x < W * b ? 'thr' : 'steer';
}
function thrPosUi() { const pos = thrPosNow(); document.body.classList.toggle('thr-right', pos === 'right'); document.body.classList.toggle('thr-center', pos === 'center');
  const el = $('touchThr'); if (el && el.value !== THR_ZONE.pos) el.value = THR_ZONE.pos; }
if ($('touchThr')) $('touchThr').addEventListener('change', e => { THR_ZONE.pos = ['right', 'center'].includes(e.target.value) ? e.target.value : 'left';
  try { localStorage.setItem(THR_ZONE.key, THR_ZONE.pos); } catch (x) {} thrPosUi(); });
const ptrs = new Map();
let steerTouch = false;
const leverSpan = () => $('track').getBoundingClientRect().height || 200;
function sideOn(side) { $(side === 'thr' ? 'lever' : 'wheel').classList.toggle('on', [...ptrs.values()].some(p => p.side === side)); }
cv.addEventListener('pointerdown', e => {
  if (!running || paused || (fleet && !playerActive())) return;
  e.preventDefault();
  const side = touchSide(e.clientX); if (!side) return;
  ptrs.set(e.pointerId, { side, x0: e.clientX, y0: e.clientY, v0: input.thr });
  if (side === 'steer' && controlMode === 'fuse') FUSE.pitch = 0;
  try { cv.setPointerCapture(e.pointerId); } catch (_) {}
  if (side === 'steer') { steerTouch = true; input.steerT = 0; }
  sideOn(side);
});
// d335 (まえ: タッチが操作範囲外に出る・枠の外側を触りすぎてブラウザ操作になる): past full the start point follows the finger,
// so coming back answers at once and the finger never has to travel far from where it landed (no creeping toward the screen edge)
cv.addEventListener('pointermove', e => {
  const p = ptrs.get(e.pointerId); if (!p) return;
  if (p.side === 'thr') { const L = leverSpan(), raw = p.v0 + (p.y0 - e.clientY) / L;
    if (raw > 1) p.y0 -= (raw - 1) * L; else if (raw < 0) p.y0 -= raw * L;
    input.thr = clamp(p.v0 + (p.y0 - e.clientY) / L, 0, 1); }
  else { const sx = Math.min(W, H) * 0.2, rx = (e.clientX - p.x0) / sx;
    if (rx > 1) p.x0 += (rx - 1) * sx; else if (rx < -1) p.x0 += (rx + 1) * sx;
    input.steerT = clamp((e.clientX - p.x0) / sx);
    if (controlMode === 'fuse') { const sy = Math.min(W, H) * FUSE.span, ry = (p.y0 - e.clientY) / sy;
      if (ry > 1) p.y0 -= (ry - 1) * sy; else if (ry < -1) p.y0 -= (ry + 1) * sy;
      FUSE.pitch = clamp((p.y0 - e.clientY) / sy); } }
});
cv.addEventListener('contextmenu', e => e.preventDefault());   // (a long press never opens the browser's menu)
function endPtr(e) {
  const p = ptrs.get(e.pointerId); if (!p) return;
  ptrs.delete(e.pointerId);
  if (p.side === 'steer') { steerTouch = [...ptrs.values()].some(q => q.side === 'steer'); if (!steerTouch) { input.steerT = 0; FUSE.pitch = 0; } }
  sideOn(p.side);
}
cv.addEventListener('pointerup', endPtr);
cv.addEventListener('pointercancel', endPtr);

/* ---------- optional left-hand virtual posture stick ---------- */
function resetVirtualPosture(){
 const id=virtualPosture.pointer;virtualPosture.pointer=null;virtualPosture.roll=virtualPosture.pitch=0;
 const zone=$('postureZone');zone.classList.remove('active');$('postureThumb').style.transform='translate(0px,0px)';
 if(id!=null)try{zone.releasePointerCapture(id);}catch(_){}
}
/* d329 4．融合パッド (まえ: 縦持ちでも気軽に — 左指でアクセル、右指で傾き（姿勢）と舵の融合パッド。横持ちでも): the right-hand drag
   is the rudder left/right and the posture up/down (上 = 伏せる, 下 = 起こす・後ろ重心, so ウィリー / 後ろ重心 still work); the
   lean follows the rudder by itself — a little late and not all the way (FUSE.max), so leaning in by hand
   (modes 1–3) stays the faster way. FUSE.k: rudder share at which the lean is full; tau: its lag (s) */
const noSensor = () => controlMode === 'pad' || controlMode === 'fuse' || controlMode === 'ctrl' || controlMode === 'key';   // modes that never read the tilt sensor
const FUSE = { k: 2.2, max: .88, tau: .22, span: .2, pitch: 0, roll: 0 };
function fuseLean(steer, dt) {
  const tgt = Math.sign(steer) * Math.min(FUSE.max, Math.abs(steer) * FUSE.k * FUSE.max);
  FUSE.roll += (tgt - FUSE.roll) * (1 - Math.exp(-dt / FUSE.tau)); return FUSE.roll;
}
async function setControlMode(mode,persist=true){
 if(!['tilt','pad','wheel','fuse','ctrl','key'].includes(mode))mode='tilt';
 controlMode=mode;virtualPosture.enabled=mode==='pad'||mode==='wheel';resetVirtualPosture();FUSE.pitch=FUSE.roll=0;
 for(const id of ptrs.keys())try{cv.releasePointerCapture(id);}catch(_){}ptrs.clear();steerTouch=false;keys.clear();sideOn('thr');sideOn('steer');
 raw.roll=raw.pitch=input.roll=input.pitch=input.steer=input.steerT=0;
 phoneWheel.base=phoneWheel.last=null;phoneWheel.kind=null;phoneWheel.value=phoneWheel.deg=0;
 $('controlMode').value=mode;if($('pmModeSel'))$('pmModeSel').value=mode;for(const e of document.querySelectorAll('[name="startControlMode"]'))e.checked=e.value===mode;
 $('postureStick').hidden=!virtualPosture.enabled;$('phoneSteerReadout').hidden=mode!=='wheel';$('wheelSettings').hidden=mode!=='wheel';
 document.body.classList.toggle('virtual-pad',virtualPosture.enabled);document.body.classList.toggle('phone-wheel',mode==='wheel');document.body.classList.toggle('ctrl-mode',mode==='ctrl');thrPosUi();
 const help={tilt:'左手でアクセル、右手で舵。スマホの左右・前後の傾きで姿勢を操作します。',pad:'左手側にアクセルと姿勢パッド、右手側に舵。傾きセンサーは停止します。',fuse:'左手でアクセル、右手は融合パッド：左右で舵（体の傾きは舵に合わせて自動）、上で伏せる・下で起こす。縦持ちでも遊べます。傾きセンサーは停止します。',wheel:'左手は姿勢パッド、右手はアクセル。スマホをハンドルのように時計回りで右舵、反時計回りで左舵。センサーは舵だけに使います。',ctrl:'ボートの操作はコントローラーだけ（トリガー＝スロットル、右スティック＝舵、左スティック＝体重移動）。メニューや設定はマウス・タッチでも操作できます。タイムアタックのランキングはコントローラーの部で集計します。',key:'ボートの操作はキーボードだけ（W・S＝レバー、A・D＝舵、矢印＝体重移動）。メニューや設定はマウスでも操作できます。タイムアタックのランキングはキーボードの部で集計します。'};
 $('controlHelp').textContent=$('postureModeNote').textContent=help[mode];
 $('zero').disabled=mode==='pad'||mode==='fuse'||mode==='ctrl'||mode==='key';$('zero').textContent=mode==='wheel'?'今の持ち方を舵の中央にする':'今の持ち方を姿勢の基準にする';
 for(const id of ['invR','invP','sens'])$(id).disabled=mode!=='tilt';
 if(persist)try{localStorage.setItem('honorGP.controlMode',mode);}catch(_){}
 disableTiltInput();sensor.got=false;sensor.calib=null;sensor.last=null;sensor.src=null;gs.init=false;
 if(typeof taKeyUpdate==='function')taKeyUpdate();
 if(mode==='pad'||mode==='fuse'||mode==='ctrl'||mode==='key')$('note').hidden=true;
 else if(running){const ok=await enableTiltInput();if(controlMode===mode)afterStartCheck(ok);}
}
function moveVirtualPosture(e){
 const r=$('postureZone').getBoundingClientRect(),radius=Math.max(1,r.width/2-18);
 let x=(e.clientX-r.left-r.width/2)/radius,y=(e.clientY-r.top-r.height/2)/radius;
 const len=Math.hypot(x,y);if(len>1){x/=len;y/=len;}
 const dead=.08,mag=Math.hypot(x,y),scale=mag>dead?(mag-dead)/((1-dead)*mag):0;
 virtualPosture.roll=x*scale;virtualPosture.pitch=-y*scale;
 $('postureThumb').style.transform=`translate(${x*radius}px,${y*radius}px)`;
}
$('postureZone').addEventListener('pointerdown',e=>{
 e.preventDefault();e.stopPropagation();
 if(!virtualPosture.enabled||!running||paused||lab.active||(fleet&&!playerActive())||virtualPosture.pointer!=null)return;
 virtualPosture.pointer=e.pointerId;try{e.currentTarget.setPointerCapture(e.pointerId);}catch(_){}
 e.currentTarget.classList.add('active');moveVirtualPosture(e);
});
$('postureZone').addEventListener('pointermove',e=>{if(e.pointerId!==virtualPosture.pointer)return;e.preventDefault();e.stopPropagation();moveVirtualPosture(e);});
for(const name of ['pointerup','pointercancel','lostpointercapture'])$('postureZone').addEventListener(name,e=>{if(e.pointerId===virtualPosture.pointer)resetVirtualPosture();});
for(const e of document.querySelectorAll('[name="startControlMode"]'))e.addEventListener('change',()=>{if(e.checked)setControlMode(e.value);});
$('controlMode').addEventListener('change',e=>setControlMode(e.target.value));
$('wheelRange').addEventListener('input',e=>{phoneWheel.range=+e.target.value;$('wheelRangeOut').textContent=e.target.value+'°';});
$('wheelInvert').addEventListener('change',e=>{phoneWheel.invert=e.target.checked;resetPhoneWheel();});
addEventListener('blur',resetVirtualPosture);
document.addEventListener('visibilitychange',()=>{if(document.hidden)resetVirtualPosture();});
/* ---------- game controller (Gamepad API, standard layout) ----------
   LT = throttle lever (left hand, like the real boat; RT can be chosen in settings)
   right stick ←→ = rudder,  left stick ←→ = lean,  left stick ↑ = 伏せる / ↓ = 体を起こす
   A = start / OK / もう一度 / コース主張,  X = 練習をやり直す,  B = 引く（待機行動中。画面が開いていれば閉じる）,  Y = 引く,  Menu = settings */
// スロットルは右トリガーが標準（まえ d197）。設定で左に変えたらブラウザに覚える
const pad = { idx: -1, seenAt: -1, useRT: (() => { try { return localStorage.getItem('honorGP.padRT') !== '0'; } catch (_) { return true; } })(), prev: [] };
if ($('padRT')) $('padRT').checked = pad.useRT;
const padDz = v => Math.abs(v) < 0.12 ? 0 : (v - Math.sign(v) * 0.12) / 0.88;
// Embedded views (like the in-app preview) can forbid controller access outright; then getGamepads
// throws. Treat that as "no controller" for the rest of the session instead of letting it stop the game.
let padBlocked = false;
function currentPad() {
  if (padBlocked || !navigator.getGamepads) return null;
  let list;
  try { list = navigator.getGamepads(); } catch (e) { padBlocked = true; return null; }
  for (const g of list || []) if (g && g.connected) return g;
  return null;
}
/* ---- コントローラでメニュー操作: 十字キー／左スティックで選び、A＝決定、B＝キャンセル ----
   Works on whichever menu is on top (overlays, the lab screens, the replay chip). */
const PAD_MENU = { repeat0: 0.38, repeat: 0.14, stick: 0.55, scroll: 700 };
const padNav = { surf: null, el: null, held: 0, t: 0 };
function padMenuSurface() {
  let best = null, bz = -1;
  for (const el of document.querySelectorAll('.overlay, #labSetup, #labRun, #rpChip, #gpDraw3d, #champScr, #galScr, #galView, #galNew, #helView')) {
    if (el.hidden || el.offsetParent === null && getComputedStyle(el).position !== 'fixed') continue;
    const z = +getComputedStyle(el).zIndex || 0;
    if (z >= bz) { bz = z; best = el; }
  }
  return best;
}
function padMenuItems(surf) {
  return [...surf.querySelectorAll('button, select, input, textarea, summary, [tabindex="0"]')].filter(e => !e.disabled && e.offsetParent !== null && !e.closest('[inert]') && !e.closest('[hidden]') && !(e.tagName !== 'SUMMARY' && e.closest('details:not([open])')) && !(e.tagName === 'INPUT' && e.type === 'hidden') && !(e.tagName === 'TEXTAREA' && e.readOnly));
}
function padMenuMark(el) {
  if (padNav.el && padNav.el !== el) padNav.el.classList.remove('padfocus');
  padNav.el = el;
  if (!el) return;
  el.classList.add('padfocus');
  try { el.focus({ preventScroll: true }); } catch (e) {}
  try { el.scrollIntoView({ block: 'nearest' }); } catch (e) {}
}
function padMenuCancel(surf) {
  const items = [...surf.querySelectorAll('button')].filter(e => !e.disabled && e.offsetParent !== null && !e.closest('[inert]'));
  const c = items.find(e => /(Close|close|No|Skip|Cancel)$/.test(e.id) || /^(やめる|閉じる|キャンセル|いいえ|残さない)/.test(e.textContent.trim()));
  if (c) { c.click(); return true; }
  return false;
}
// true while a menu is open (the controller is driving the menu, not the boat)
function padMenu(g, down, edge, dt) {
  const surf = padMenuSurface();
  if (!surf) { if (padNav.el) padMenuMark(null); padNav.surf = null; return false; }
  const items = padMenuItems(surf);
  if (padNav.surf !== surf || !items.includes(padNav.el)) {
    padNav.surf = surf;
    // start on the menu's main button (the first .btn that isn't a ghost), else the first item
    padMenuMark(items.find(e => e.classList.contains('btn') && !e.classList.contains('ghost')) || items[0] || null);
  }
  let ay = g.axes[1] || 0, ax = g.axes[0] || 0;
  // d313 (まえ: バックボタンの出走表、スクロールしないと読めない時は左スティックで動かす): on the 出走表 the left stick scrolls
  // the card (up/down) and the wide table (left/right) instead of moving between buttons (十字キー still does)
  if (surf.id === 'card') {
    const lx = padDz(ax), ly = padDz(ay), c = surf.querySelector('.card'), tw = surf.querySelector('.tablewrap');
    if (ly && c) c.scrollTop += ly * dt * PAD_MENU.scroll; if (lx && tw) tw.scrollLeft += lx * dt * PAD_MENU.scroll;
    ax = ay = 0;
  }
  const dir = down(12) || ay < -PAD_MENU.stick ? -1 : down(13) || ay > PAD_MENU.stick ? 1 : 0;
  const side = down(14) || ax < -PAD_MENU.stick ? -1 : down(15) || ax > PAD_MENU.stick ? 1 : 0;
  const any = dir || side;
  let step = false;
  if (!any) padNav.held = 0;
  else if (padNav.held === 0) { step = true; padNav.held = 1; padNav.t = PAD_MENU.repeat0; }
  else { padNav.t -= dt; if (padNav.t <= 0) { step = true; padNav.t = PAD_MENU.repeat; } }
  const el = padNav.el;
  // d255 右スティック上下: scroll a long panel (操作説明, ランキング, 設定…)
  { const sy = padDz(g.axes[3] || 0); if (sy) { let sc = el && el.parentElement; while (sc && sc !== surf.parentElement && !(sc.scrollHeight > sc.clientHeight + 2 && /(auto|scroll)/.test(getComputedStyle(sc).overflowY))) sc = sc.parentElement;
      if (!sc || sc === surf.parentElement) sc = [surf, ...surf.querySelectorAll('*')].find(e => e.scrollHeight > e.clientHeight + 2 && /(auto|scroll)/.test(getComputedStyle(e).overflowY)) || null;
      if (sc) sc.scrollTop += sy * dt * 900; } }
  // d255 文字入力 (KBD): B = 1文字消す, Start = 決定
  if (surf.id === 'kbd') { if (edge(1)) { kbdBack(); return 2; } if (edge(9)) { kbdDone(true); return 2; } }
  const cols = +surf.dataset.cols || 0;   // a grid (the keyboard): up/down jump a row
  if (step && el && cols && items.includes(el)) {
    const i = items.indexOf(el), j = dir ? clamp(i + dir * cols, 0, items.length - 1) : clamp(i + side, 0, items.length - 1);
    padMenuMark(items[j]);
  } else if (step && dir && el && el.closest('#setsuPick .g')) {   // d559: the rider cards — up/down go to the card above or below, then out of the grid
    const gr = el.closest('.g'), R = e => e.getBoundingClientRect(), a = R(el), c = items.filter(e => gr.contains(e) && (R(e).top - a.top) * dir > 8).sort((p, q) => Math.abs(R(p).top - a.top) - Math.abs(R(q).top - a.top) || Math.abs(R(p).left - a.left) - Math.abs(R(q).left - a.left));
    const out = items.filter(e => !gr.contains(e) && !!(gr.compareDocumentPosition(e) & 4) === dir > 0); padMenuMark(c[0] || (dir > 0 ? out[0] : out[out.length - 1]) || el);
  } else if (step && el) {
    const adjust = side && !dir && (el.tagName === 'SELECT' || el.tagName === 'INPUT' && el.type === 'range');
    if (adjust) {
      if (el.tagName === 'SELECT') { const i = clamp(el.selectedIndex + side, 0, el.options.length - 1); if (i !== el.selectedIndex) { el.selectedIndex = i; el.dispatchEvent(new Event('change', { bubbles: true })); } }
      else { if (side > 0) el.stepUp(); else el.stepDown(); el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); }
    } else if (items.length) {
      const i = items.indexOf(el), d = dir || side;
      padMenuMark(items[(i + d + items.length) % items.length]);
    }
  }
  if (edge(0) && padNav.el) {
    const e = padNav.el;
    if (e.tagName === 'SELECT') { const i = (e.selectedIndex + 1) % e.options.length; e.selectedIndex = i; e.dispatchEvent(new Event('change', { bubbles: true })); }
    else if (e.tagName === 'INPUT' && (e.type === 'text' || e.type === '' || !e.type)) { padTextInput(e); }   // d255: a text box opens the on-screen keyboard
    else if (e.tagName === 'INPUT' && e.type === 'number') { try { e.focus(); } catch (x) {} }
    else e.click();
  }
  if (edge(1)) padMenuCancel(surf);
  return true;
}
const R3_HOLD = 0.35;
function pollPadButtons(dt = 0) {
  const g = currentPad();
  $('padTag').hidden = !g;
  if (!g) return;
  const down = i => !!(g.buttons[i] && g.buttons[i].pressed);
  const edge = i => down(i) && !pad.prev[i];
  // a menu is open: the controller works the menu (Start still opens/closes 設定)
  { const pm = padMenu(g, down, edge, dt); if (pm === 2 || pm && !edge(9)) { pad.prev = g.buttons.map(b => b.pressed); return; } }
  if (edge(0) && running && !paused && fleet && fleet.entry && $('start').hidden && !calib.open) playerClaim();   // A = コース主張
  else if (edge(0) && !$('start').hidden) start();
  else if (edge(0) && calib.open) closeCalib();
  else if (edge(0) && !$('rotate').hidden) { portraitOk = true; $('rotate').hidden = true; }
  else if (edge(0) && !$('meas').hidden) $('measAgain').click();   // 計測結果: A = もう一度
  else if (edge(0) && !$('taBox').hidden) $('taAgain').click();   // タイムアタック結果: A = もう一度
  // d255 Start: during a run it opens the menu (走行に戻る / モードを選び直す / 設定); again = back to the run. Menu open, not running: 設定
  if (edge(9)) {
    if (!$('settings').hidden) $('close').click();
    else if (!$('pmenu').hidden) { if (running) $('pmClose').click(); else $('pmSet').click(); }
    else if (running && !paused) $('again').click();
  }
  // d255 Back (Select): 出走表 in a 6艇レース
  if (edge(8) && running && !paused && fleet && $('card').hidden) $('cardBtn').click();
  if (edge(1)) {
    if (!$('settings').hidden) $('close').click();
    else if (!$('card').hidden) { paused = false; last = performance.now(); $('card').hidden = true; }
    else if (!$('meas').hidden) $('measClose').click();
    else if (!$('taBox').hidden) $('taClose').click();
    else if (running && !paused && fleet && fleet.entry && fleet.playerNo) playerDash();   // 待機行動中: B = 引く（ダッシュ）
  }
  // d269 (まえ): 十字キー 上／下 = 視点を順に切り替え（d286: 選んでいる表示 2D／3D の中で）
  if ((edge(12) || edge(13)) && $('settings').hidden && $('card').hidden) viewCycle(edge(13) ? 1 : -1);
  // d286: 右スティック押し込み = 表示 2D ⇄ 3D. d315 (まえ: コントローラーをつなぐと3Dにならない／2Dに戻る): only a deliberate press —
  // held R3_HOLD s, on a standard-mapped pad, once per press — so a twitchy or oddly mapped button 11 can't flip it
  if (down(11) && g.mapping === 'standard') { pad.r3 = (pad.r3 || 0) + dt; if (pad.r3 >= R3_HOLD && !pad.r3Done && $('settings').hidden && $('card').hidden && window.View3D && View3D.toggle) { pad.r3Done = true; View3D.toggle(); } }
  else { pad.r3 = 0; pad.r3Done = false; }
  if (edge(2) && canRetry() && $('settings').hidden && $('card').hidden) restartPractice();   // X = 練習をやり直す (d387: not where the pill is hidden)
  if (edge(3) && running && !paused && fleet && fleet.entry && fleet.playerNo) playerDash();
  pad.prev = g.buttons.map(b => b.pressed);
}
// d269: one list of every view, 2D cameras then the 3D views; 自動ズーム only in a 6艇 run (alone it is the same as 追いかけ)
function viewCycle(dir) {   // d286 (まえ): the views of the chosen 表示 only — 2D: 追いかけ・拡大・全艇 / 3D: 上空（追いかけ・拡大・全艇）・追尾・レーサー
  const V = window.View3D, three = V && !V.error && V.mode !== '2d';
  const cams = fleet ? ['follow', 'close', 'auto'] : ['follow', 'close'];
  const list = three ? cams.map(c => ['top', c]).concat([['chase'], ['racer']]) : cams.map(c => ['2d', c]);
  const m = V ? V.mode : '2d';
  let i = list.findIndex(v => v[0] === m && (!v[1] || v[1] === camMode));
  if (i < 0) i = dir > 0 ? -1 : 0;
  const [nm, cm] = list[(i + dir + list.length) % list.length];
  if (cm) { camMode = cm; cam.s = 0; try { localStorage.setItem('honorGP.camera', cm); } catch (e) {} if ($('camMode')) $('camMode').value = cm; }
  if (V && V.mode !== nm) V.setMode(nm);
}
/* ---- d255 文字入力 (コントローラ用の画面キーボード): 名前・合言葉. かな／カナ／英数, B = 消す, Start = 決定 ---- */
const KBD = { cols: 10, cb: null, max: 12, mode: 'hira', val: '', modes: ['hira', 'kata', 'abc'] };
const KBD_ROWS = {
  hira: ['あいうえおかきくけこ', 'さしすせそたちつてと', 'なにぬねのはひふへほ', 'まみむめもやゆよらり', 'るれろわをんーっ・ゔ', 'がぎぐげござじずぜぞ', 'だぢづでどばびぶべぼ', 'ぱぴぷぺぽゃゅょぁぃ', 'ぅぇぉゎ！？'],
  abc: ['ABCDEFGHIJ', 'KLMNOPQRST', 'UVWXYZ-_.!', 'abcdefghij', 'klmnopqrst', 'uvwxyz?&#*', '1234567890'] };
const kbdKata = s => s.replace(/[ぁ-ゖ]/g, c => String.fromCharCode(c.charCodeAt(0) + 0x60));
function kbdBuild() {
  let box = $('kbd');
  if (!box) {
    box = document.createElement('div'); box.className = 'overlay'; box.id = 'kbd'; box.hidden = true; box.style.zIndex = 12; box.dataset.cols = KBD.cols;
    box.innerHTML = '<div class="card" style="max-width:560px"><p id="kbdTitle" style="color:var(--fg);font-size:14px;margin:0 0 6px"></p>'
      + '<div id="kbdVal" style="font-size:22px;min-height:30px;padding:4px 8px;border:1px solid var(--hud-line);border-radius:8px;color:var(--fg);letter-spacing:.04em"></div>'
      + '<div id="kbdKeys" style="display:grid;grid-template-columns:repeat(10,1fr);gap:4px;margin-top:8px"></div>'
      + '<p style="font-size:11px;color:var(--muted);margin:6px 0 0">十字キーで選んでA／B＝1文字消す／Start＝決定</p></div>';
    document.body.appendChild(box);
  }
  const keys = box.querySelector('#kbdKeys'); keys.textContent = '';
  const add = (label, fn, wide) => { const b = document.createElement('button'); b.className = 'btn ghost'; b.style.cssText = 'padding:6px 0;min-width:0;font-size:16px' + (wide ? ';grid-column:span 2;font-size:13px' : ''); b.textContent = label; b.addEventListener('click', fn); keys.appendChild(b); };
  const rows = KBD.mode === 'abc' ? KBD_ROWS.abc : KBD_ROWS.hira.map(r => KBD.mode === 'kata' ? kbdKata(r) : r);
  for (const r of rows) for (const c of r) add(c, () => kbdType(c));
  add('かな', () => kbdMode('hira'), 1); add('カナ', () => kbdMode('kata'), 1); add('英数', () => kbdMode('abc'), 1); add('消す', kbdBack, 1); add('決定', () => kbdDone(true), 1);
  add('やめる', () => kbdDone(false), 1);
  kbdShow();
  return box;
}
function kbdShow() { const v = $('kbdVal'); if (v) v.textContent = KBD.val + '｜'; }
function kbdType(c) { if ([...KBD.val].length < KBD.max) { KBD.val += c; kbdShow(); } }
function kbdBack() { KBD.val = [...KBD.val].slice(0, -1).join(''); kbdShow(); }
function kbdMode(m) { KBD.mode = m; const box = kbdBuild(); padNav.surf = null; }
function kbdDone(ok) { const box = $('kbd'); if (box) box.hidden = true; const cb = KBD.cb; KBD.cb = null; padNav.surf = null; if (cb) cb(ok ? KBD.val : null); }
// open the keyboard; cb(text) on 決定, cb(null) on やめる
function padKeyboard({ title = '', value = '', max = 12, mode = 'hira' } = {}, cb) {
  Object.assign(KBD, { cb, max, mode, val: String(value || '').slice(0, max) });
  const box = kbdBuild(); $('kbdTitle').textContent = title; box.hidden = false; padNav.surf = null;
}
// a text box picked with A: type into it, then (the name box) add the player
function padTextInput(el) {
  const label = el.getAttribute('aria-label') || el.placeholder || '文字を入力';
  padKeyboard({ title: label, value: el.value, max: +el.maxLength > 0 ? +el.maxLength : 12, mode: el.dataset.kbd || 'hira' }, v => {
    if (v == null) return;
    el.value = v; el.dispatchEvent(new Event('input', { bubbles: true }));
    if (el.id === 'plName' && v.trim() && typeof playerAdd === 'function') playerAdd();
  });
}
// returns the controller's four channels, or null when no controller is in use
function readPad() {
  const g = currentPad();
  if (!g) return null;
  const trig = i => (g.buttons[i] ? g.buttons[i].value : 0);
  const thr = trig(pad.useRT ? 7 : 6);
  const steer = padDz(g.axes[2] || 0), roll = padDz(g.axes[0] || 0), pitch = -padDz(g.axes[1] || 0);
  if (thr > 0.02 || steer || roll || pitch) pad.seenAt = performance.now();
  // d351 (まえ: 操作モードにコントローラーを入れる。ボート操作はコントローラー、それ以外はマウスやタッチでも): in 5．コントローラー
  // the pad always drives; in the other modes it never drives the boat (menus・視点 buttons still work) — the first stick/trigger
  // in a run switches the mode to コントローラー (ranking: its own board)
  if (controlMode === 'ctrl') return { thr, steer, roll, pitch };
  if (!(thr > 0.02 || steer || roll || pitch)) return null;   // only a stick/trigger actually in use now switches
  if (running && !paused && !(fleet && fleet.replay)) { setControlMode('ctrl'); toast('操作モード', '5．コントローラーにしました', 'info'); return { thr, steer, roll, pitch }; }
  return null;
}
addEventListener('gamepadconnected', e => toast('コントローラ接続', `${pad.useRT ? '右' : '左'}トリガー＝スロットル／右スティック＝舵／左スティック＝体重移動`, 'info'));
addEventListener('gamepaddisconnected', () => toast('コントローラ切断', 'タッチ・キーボード操作に戻りました', 'info'));

/* ---------- haptics (controller rumble / Android vibration) ----------
   Four layers, each with its own feel:
     コーナー    a light, steady hum on the high-frequency motor that grows with how hard the boat is turning
     引き波      a short heavy knock each time the hull slams over a wave line
     安定度      a heartbeat — ドクン、ドクン — that quickens and hardens as the boat nears the danger line
     危険ライン超え  both motors flat out and ragged
   Plus one-shots for a hit or a capsize. Phones only get on/off buzzes, so strength becomes pulse length. */
// d271 走りの振動: 引き波の中 (b.inWake 0–1) と宙に浮いている間 (b.hop m) の続く震え、着水 (b.landV m/s) の一発
const HAP_RIDE = { wakeMin: 0.05, wakeWeak: 0.45, bumpWeak: 0.3, wakeStrong: 0.25, airWeak: 0.15, airWeakK: 0.25, hopRef: 0.3,
  landMin: 0.6, landRef: 3.0, land0: 0.25, land: 0.75, landT0: 0.06, landT: 0.14 };
const hap = { prevLand: 9, on: true, beat: -1, beatT: 0, beatMag: 0, knock: 0, lastBump: 0, shot: 0, shotMag: 0, sendT: 0, phoneBusy: 0, phonePri: 0, humT: 0, active: false };
function hapticShot(dur, mag) { hap.shot = Math.max(hap.shot, dur); hap.shotMag = Math.max(hap.shotMag, mag); }
function phoneBuzz(pattern, pri, busyMs) {
  if (!navigator.vibrate) return;
  const now = performance.now();
  if (now < hap.phoneBusy && pri <= hap.phonePri) return;
  try { navigator.vibrate(pattern); } catch (e) {}
  hap.phoneBusy = now + busyMs; hap.phonePri = pri;
}
function hapticsStop() {
  if (!hap.active) return;
  hap.active = false;
  const g = currentPad();
  if (g && g.vibrationActuator && g.vibrationActuator.reset) g.vibrationActuator.reset().catch(() => {});
  try { navigator.vibrate && navigator.vibrate(0); } catch (e) {}
}
function hapticsFrame(dt, b) {
  if (!hap.on || !running || paused || (fleet && !playerRacing(playerRow()))) { hapticsStop(); return; }
  hap.active = true;
  const load = b.cap > 0 ? 0 : (b.load || 0), turn = b.cap > 0 ? 0 : (b.turnLoadV || 0), bump = b.wakeBump || 0;
  let strong = 0, weak = 0, phone = null;
  // コーナー: steady hum
  const hum = clamp((turn - 0.3) / 0.55, 0, 1);
  weak = Math.max(weak, hum * 0.35);
  // 引き波: a knock on each new wave line
  if (bump > 0.25 && hap.lastBump <= 0.25) { hap.knock = 0.09; phone = { p: 30, pri: 2, ms: 60 }; }
  hap.lastBump = bump;
  if (hap.knock > 0) { hap.knock -= dt; strong = Math.max(strong, 0.35 + 0.6 * bump); }
  // d271 (まえ): 引き波の中にいる間は強さに応じて弱く震え続け、跳ねている間（宙に浮いている間）も軽く続く。
  // 着水は落ちてきた速さで一発 — 引き波を越えて大きく跳ねたほど強い
  if (b.cap <= 0) {
    const inW = clamp(b.inWake || 0, 0, 1);
    if (inW > HAP_RIDE.wakeMin) { weak = Math.max(weak, HAP_RIDE.wakeWeak * inW + HAP_RIDE.bumpWeak * bump); strong = Math.max(strong, HAP_RIDE.wakeStrong * inW * inW); }
    const air = b.hop || 0;
    if (air > 0.02) { const k = clamp(air / HAP_RIDE.hopRef, 0, 1); weak = Math.max(weak, HAP_RIDE.airWeak + HAP_RIDE.airWeakK * k); }
    if ((b.landAge ?? 9) < hap.prevLand && (b.landV || 0) > HAP_RIDE.landMin) {
      const sev = clamp(b.landV / HAP_RIDE.landRef, 0, 1);
      hapticShot(HAP_RIDE.landT0 + HAP_RIDE.landT * sev, HAP_RIDE.land0 + HAP_RIDE.land * sev);
    }
    hap.prevLand = b.landAge ?? 9;
  }
  // 安定度: heartbeat from 0.6 up to the line
  if (load > 0.6 && load < 1) {
    const x = (load - 0.6) / 0.4;
    hap.beatT -= dt;
    if (hap.beatT <= 0) {
      hap.beatT = 0.9 - 0.65 * x; hap.beat = 0; hap.beatMag = 0.3 + 0.55 * x;
      phone = { p: [Math.round(20 + 25 * x), 60, Math.round(15 + 20 * x)], pri: 2, ms: 160 };
    }
  } else hap.beatT = 0;
  if (hap.beat >= 0) {
    hap.beat += dt;
    const ph = hap.beat;
    if (ph < 0.07 || (ph > 0.14 && ph < 0.2)) { strong = Math.max(strong, hap.beatMag); weak = Math.max(weak, hap.beatMag * 0.4); }
    if (ph > 0.2) hap.beat = -1;
  }
  // 危険ライン超え: violent and ragged
  if (load >= 1) {
    strong = 0.85 + 0.15 * simRandom(); weak = 0.7 + 0.3 * simRandom();
    phone = { p: [90, 25, 70, 25, 110], pri: 3, ms: 300 };
  }
  // one-shots
  if (hap.shot > 0) { hap.shot -= dt; strong = Math.max(strong, hap.shotMag); weak = Math.max(weak, hap.shotMag); phone = { p: Math.round(hap.shotMag * 300), pri: 4, ms: 320 }; if (hap.shot <= 0) hap.shotMag = 0; }
  // controller: refresh the rumble every 50 ms with an overlapping 90 ms effect so it reads as continuous
  const now = performance.now(), g = currentPad();
  if (g && now - hap.sendT > 50) {
    hap.sendT = now;
    const va = g.vibrationActuator;
    if (va && va.playEffect) va.playEffect('dual-rumble', { startDelay: 0, duration: 90, strongMagnitude: clamp(strong, 0, 1), weakMagnitude: clamp(weak, 0, 1) }).catch(() => {});
    else if (g.hapticActuators && g.hapticActuators[0]) { try { g.hapticActuators[0].pulse(Math.max(strong, weak), 90); } catch (e) {} }
  }
  // phone (no controller in use): priority buzzes, and a faint tick for the corner hum
  if (!g || pad.seenAt < 0) {
    if (phone) phoneBuzz(phone.p, phone.pri, phone.ms);
    else if (hum > 0.2) { hap.humT -= dt; if (hap.humT <= 0) { hap.humT = 0.12; phoneBuzz(Math.round(4 + 10 * hum), 1, 40); } }
  }
}

/* ウィリーターン (d156, まえ): weight back twice, quickly (タタン), and the lever squeezed in with it. A tap = the posture
   input pulled back past `back` from at least `rel`; two within `gap` s arm it for `win` s, and the lever reaching `thr`
   in that window fires it (input.willie, read once by the physics). WILLIE_IN.needDrop: the lever must also have been
   let go (below `drop`) within `dropWin` s before — off for now. */
const WILLIE_IN = { back: -0.55, rel: -0.25, gap: 0.35, win: 0.4, thr: 0.95, needDrop: false, drop: 0.6, dropWin: 1.0 };
const willieIn = { t: 0, down: false, tap1: -9, armed: -9, dropAt: -9, prevThr: 0, fwdAt: -9, snapDown: false };
/* 後ろ重心 (d173, まえ): the posture thrown back hard — from level or forward to well back within `within` s — lifts the bow
   (input.trimSnap, read once by the physics). A slow lean back is just sitting up. */
const TRIM_IN = { from: 0, back: -0.55, rel: -0.25, within: 0.18 };
function willieDetect(tp, dt) {
  const w = willieIn, P = WILLIE_IN; w.t += dt;
  if (tp >= TRIM_IN.from) w.fwdAt = w.t;
  if (!w.snapDown && tp < TRIM_IN.back) { w.snapDown = true; if (w.t - w.fwdAt < TRIM_IN.within) input.trimSnap = true; }
  else if (w.snapDown && tp > TRIM_IN.rel) w.snapDown = false;
  if (input.thr < P.drop) w.dropAt = w.t;
  if (!w.down && tp < P.back) { w.down = true; if (w.t - w.tap1 < P.gap) { w.armed = w.t; w.tap1 = -9; } else w.tap1 = w.t; }
  else if (w.down && tp > P.rel) w.down = false;
  const squeezed = input.thr >= P.thr && (w.prevThr < P.thr || w.t - w.armed < dt * 1.5);
  if (w.t - w.armed < P.win && squeezed && (!P.needDrop || w.t - w.dropAt < P.dropWin)) { input.willie = true; w.armed = -9; }
  w.prevThr = input.thr;
}
const DRIVE_KEYS = ['KeyW', 'KeyS', 'KeyA', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'];
function updateInput(dt) {
  const k = 1 - Math.exp(-dt * 10);
  const gp = readPad();
  if (gp) {
    // the controller is driving: it sets all four channels
    input.thr += (gp.thr - input.thr) * (1 - Math.exp(-dt * 14));
    input.steer += ((controlMode==='wheel'?phoneWheel.value:gp.steer) - input.steer) * (1 - Math.exp(-dt * 12));
    // left stick = posture; the on-screen posture pad only takes over while a finger is actually on it
    const vp = virtualPosture.enabled && virtualPosture.pointer != null;
    input.roll += ((controlMode === 'fuse' ? fuseLean(input.steer, dt) : vp ? virtualPosture.roll : gp.roll) - input.roll) * k;
    input.pitch += ((vp ? virtualPosture.pitch : gp.pitch) - input.pitch) * k;
    willieDetect(vp ? virtualPosture.pitch : gp.pitch, dt);
    return;
  }
  if (controlMode === 'ctrl') {   // d351: no controller (yet / unplugged): the lever closes, rudder and body centre — keys and touch don't drive
    input.thr += (0 - input.thr) * k; input.steer += (0 - input.steer) * k; input.roll += (0 - input.roll) * k; input.pitch += (0 - input.pitch) * k;
    willieDetect(input.pitch, dt); return;
  }
  // d352 (まえ: キーボードも6に): 6．キーボード drives by keys only; in 1〜4 the keys never drive — the first driving key in a run
  // switches the mode to 6 (ranking: its own board), like the controller
  if (controlMode !== 'key' && running && !paused && !(fleet && fleet.replay) && DRIVE_KEYS.some(c => keys.has(c))) {
    const held = [...keys]; setControlMode('key'); for (const c of held) keys.add(c); toast('操作モード', '6．キーボードにしました', 'info');
  }
  const KEYM = controlMode === 'key';
  if (KEYM && keys.has('KeyW')) input.thr = Math.min(1, input.thr + dt * 1.2);
  if (KEYM && keys.has('KeyS')) input.thr = Math.max(0, input.thr - dt * 1.2);
  const ks = KEYM ? (keys.has('KeyD') ? 1 : 0) - (keys.has('KeyA') ? 1 : 0) : 0;
  const st = controlMode==='wheel'?phoneWheel.value:steerTouch ? input.steerT : ks;
  input.steer += (st - input.steer) * (1 - Math.exp(-dt * 9));
  const kr = KEYM ? (keys.has('ArrowRight') ? 1 : 0) - (keys.has('ArrowLeft') ? 1 : 0) : 0;
  const kp = KEYM ? (keys.has('ArrowUp') ? 1 : 0) - (keys.has('ArrowDown') ? 1 : 0) : 0;
  let tr = raw.roll, tp = raw.pitch;
  if (KEYM) { tr = kr; tp = kp; }
  else if(controlMode==='fuse'){tr=fuseLean(input.steer,dt);tp=steerTouch?FUSE.pitch:0;}
  else if(virtualPosture.enabled){tr=virtualPosture.roll;tp=virtualPosture.pitch;}
  else if (!sensor.got) { tr = 0; tp = 0; }
  input.roll += (tr - input.roll) * k;
  input.pitch += (tp - input.pitch) * k;
  willieDetect(tp, dt);
}

/* ---------- boat physics (metres, seconds) ----------
   Shared by the player and any CPU boat.
   inp = { thr 0..1 lever, steer -1..1 rudder (right +), roll -1..1 lean (right +), pitch -1..1 (forward lean +) }
   Returns null, or an event: 'cap:<reason>', 'buoy', 'wall'. */

// d298: 振り返り（スマホ） setting
{ const el = document.getElementById('phoneLook'); if (el) { el.value = SHIFT.on ? 'on' : 'off';
  el.addEventListener('change', () => { SHIFT.on = el.value === 'on'; try { localStorage.setItem(SHIFT.key, el.value); } catch (e) {} phoneLookReset(); }); } }
