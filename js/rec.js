/*⁠​‌​​‌​​​​‌‌​‌‌‌‌​‌‌​‌‌‌​​‌‌​‌‌‌‌​‌‌‌​​‌​​​‌​​​​​​‌‌​​‌‌​​‌‌​‌‌‌‌​‌‌‌​​‌​​​‌​​​​​​‌​​​‌‌‌​‌​‌​​​​​​‌​​​​​‌‌‌​​‌‌​‌​‌‌​​‌‌‌​‌​​​‌​‌‌‌​​​‌‌‌​​​​​​‌‌​‌​‌‌‌​‌‌‌​​‌​‌‌​​‌​​​​‌​​‌​​​‌‌‌‌​​​‌‌‌​​​​​​‌‌​​‌​​‌‌‌‌‌​​​‌‌‌​​​​​​‌‌​​​​‌‌​‌‌‌​​​‌‌‌​​​​​​‌‌​‌​‌​‌‌​​‌​​​​​​​‌​‌‌‌‌​​‌​​​​​​​‌​‌​​​​‌‌​​​‌‌​​‌​‌​​‌​​‌​​​​​​​‌‌​​‌​​​‌‌​​​​​​‌‌​​‌​​​‌‌​‌‌​​​‌​​​​​‌‌‌​​​‌‌‌​​​​​‌​‌​‌​‌​​​‌‌‌​​​‌‌‌​​​​​‌‌‌​‌​​​​​‌‌‌​​​‌‌‌​​​​​‌‌‌​​​​‌‌‌‌‌‌​​​‌‌‌​​​​​‌​‌​‌‌‌​​‌​​‌​​​​​​​‌​‌​​​​‌​​‌‌​‌​​‌​‌‌​‌​‌​​​‌​​​‌‌​​‌​‌​‌‌​​​​‌​‌‌‌​‌​​​‌‌​‌​​​​​‌​‌​​‌​​‌​​​​​​​‌​‌‌‌‌​​‌​​​​​​‌‌​‌‌‌‌​‌‌‌​​‌​​‌‌​‌​​‌​‌‌​​‌‌‌​‌‌​‌​​‌​‌‌​‌‌‌​​‌‌​​​​‌​‌‌​‌‌​​​​‌​​​​​​‌‌​​​‌‌​‌‌​‌‌‌‌​‌‌​​‌​​​‌‌​​‌​‌​​‌​‌‌​​​​‌​​​​​​‌‌​​​​‌​‌‌​‌‌​​​‌‌​‌‌​​​​‌​​​​​​‌‌‌​​‌​​‌‌​‌​​‌​‌‌​​‌‌‌​‌‌​‌​​​​‌‌‌​‌​​​‌‌‌​​‌‌​​‌​​​​​​‌‌‌​​‌​​‌‌​​‌​‌​‌‌‌​​‌‌​‌‌​​‌​‌​‌‌‌​​‌​​‌‌‌​‌‌​​‌‌​​‌​‌​‌‌​​‌​​​​‌​​​​​​​‌​‌‌‌‌​​‌​​​​​​‌​​‌​​​​‌​​​‌‌​​‌​​​‌‌‌​‌​‌​​​​​​‌​‌‌​‌​‌​‌​​‌‌​‌​​‌​​‌​‌​​​‌‌‌​​‌​‌‌​‌​​‌‌​​​‌⁠ ---------- 簡易リプレイ動画 (d304, まえ: ゲームプレイの視点そのもので、音はゲーム中のものをそのまま、視点は作成時に選んだものだけ;
   スタート20秒前から結果画面が出るまで) ----------
   From the race result: pick one view and the boat to follow, then the race's own 60 fps log is played back once at real
   speed in the game's replay (replay.js — nothing simulated again) while the screen and the game's sound are recorded in
   the browser (MediaRecorder: MP4 where the browser can, otherwise WebM). The picture is the game's own canvas (3D, its
   lens drops and sun flare, or 2D) cropped to 16:9, with a small HUD drawn on it (clock, order, the boat's speed, 実況, the
   result). The sound: the same engines / water / clock pips, and the race BGM and goal fanfare when the player raced.
   It takes as long as the race: start −20 s to the end of the log (5 s after the race is decided ≈ when the result shows). */
const REC = { on: false, mr: null, chunks: [], cv: null, g: null, dest: null, W: 1280, H: 720, pre: 20, warm: 1.2, tall: false, mime: '', url: null, ext: 'webm', ui: null, ind: null, view: '', no: 0, jk: null, jkI: 0, P: null, cancel: false };
const REC_VIEWS = [['auto', '自動（中継風）'], ['3d:chase', '3D 追尾'], ['3d:racer', '3D レーサー'], ['3d:top', '3D 上空'], ['2d:follow', '2D 追いかけ'], ['2d:auto', '2D 全艇']];   // d412: 自動 = recDirect below (3D only)
function recMime() {
  if (typeof MediaRecorder === 'undefined') return null;
  for (const m of ['video/mp4;codecs=avc1.42E01E,mp4a.40.2', 'video/mp4;codecs=avc1,mp4a', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm'])
    if (MediaRecorder.isTypeSupported(m)) return m;
  return '';
}
const recCan = () => !!(document.createElement('canvas').captureStream) && recMime() !== null;
const rec3dOk = () => { const V = window.View3D; return !!V && !V.error; };

// the panel under the result: 視点 / 艇 / 録画開始, then the save link
function recPanel(host, msgEl) {
  try { clearTimeout(resTimer); resTimer = 0; clearInterval(resCountT); resCountT = 0; } catch (e) {}   // (6艇デモ: stay on this result)
  if (msgEl && /^次へ進むと/.test(msgEl.textContent)) msgEl.hidden = true;   // the demo's countdown is stopped now
  let p = REC.ui;
  if (!p) {
    p = REC.ui = document.createElement('div'); p.id = 'recBox';
    p.style.cssText = 'margin:8px 0 0;padding:8px 10px;border:1px solid var(--hud-line,#355);border-radius:8px;font-size:13px;display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center';
    p.innerHTML = '<b style="width:100%">リプレイ動画を作る（スタート20秒前〜結果まで・等速で録画）</b>' +
      '<label>視点 <select id="recView"></select></label><label>追う艇 <select id="recNo"></select></label>' +
      '<label>向き <select id="recShape"><option value="wide">横（16:9）</option><option value="tall">縦（9:16・スマホ向け）</option></select></label>' +
      '<button class="btn" id="recGo">録画開始</button><span id="recMsg" style="width:100%;font-size:12px;color:var(--muted,#9bb)"></span><a id="recSave" class="btn" hidden>動画を保存</a><button class="btn ghost" id="recShare" hidden>共有</button>';
  }
  host.after(p); p.hidden = false; p.dataset.msg = msgEl ? msgEl.id : '';
  const vs = p.querySelector('#recView'); if (!vs.options.length || vs.dataset.v3 !== String(rec3dOk())) {
    vs.textContent = ''; vs.dataset.v3 = String(rec3dOk());
    for (const [v, t] of REC_VIEWS) if (v.startsWith('2d') || rec3dOk()) { const o = document.createElement('option'); o.value = v; o.textContent = t; vs.appendChild(o); }
    let last = ''; try { last = localStorage.getItem('honorGP.recView') || ''; } catch (e) {}
    const V = window.View3D, now = V && !V.error ? (V.mode === 'chase' || V.mode === 'racer' || V.mode === 'top' ? '3d:' + V.mode : '2d:follow') : '2d:follow';
    vs.value = [...vs.options].some(o => o.value === last) ? last : now; if (vs.selectedIndex < 0) vs.selectedIndex = 0;
  }
  const ns = p.querySelector('#recNo'); ns.textContent = '';
  const rows = fleet && fleet.boats ? fleet.boats : [], me = fleet && fleet.playerNo;
  for (const r of rows) { const o = document.createElement('option'); o.value = r.no; o.textContent = `${r.no}号艇${r.no === me ? '（自分）' : ''}`; ns.appendChild(o); }
  if (!rows.length) { const o = document.createElement('option'); o.value = 1; o.textContent = '1号艇'; ns.appendChild(o); }
  ns.value = String(me || (fleet && fleet.focus) || 1); ns.parentElement.hidden = rows.length < 2;
  // d328 (まえ: 縦持ち画面に対応できる？): a 9:16 video — the 3D picture is drawn 9:16 while recording (nothing cut off), 2D is cut from the middle
  const sh = p.querySelector('#recShape'); { let l = ''; try { l = localStorage.getItem('honorGP.recShape') || ''; } catch (e) {} if (l) sh.value = l; }
  p.querySelector('#recGo').onclick = () => { REC.tall = sh.value === 'tall'; try { localStorage.setItem('honorGP.recShape', sh.value); } catch (e) {} recStart(vs.value, +ns.value, msgEl); };
  if (!REC.url) { p.querySelector('#recSave').hidden = true; p.querySelector('#recShare').hidden = true; p.querySelector('#recMsg').textContent = recCan() ? '' : 'このブラウザは画面の録画ができません'; }
  p.querySelector('#recGo').disabled = !recCan();
}

async function recStart(view, no, msgEl) {
  if (REC.on) return;
  const msg = t => { const m = REC.ui && REC.ui.querySelector('#recMsg'); if (m) m.textContent = t; };
  try { localStorage.setItem('honorGP.recView', view); } catch (e) {}
  if (REC.url) { URL.revokeObjectURL(REC.url); REC.url = null; }
  initAudio();
  msg('準備中…');
  REC.on = true; REC.cancel = false; REC.view = view; REC.no = no; REC.epi = null;
  await rpvFromRecorder(msgEl);
  if (!RPV.on) { REC.on = false; msg('このレースのリプレイは用意できませんでした'); return; }
  const P = REC.P = RPV.P;
  // the view picked, and nothing else
  const V = window.View3D, [d, v] = view.split(':');
  REC.dir = null; if (V) V.shot = null;
  if (d === 'auto' && V && !V.error) { rpvDisp(true); recDirect(Math.max(P.t0, -REC.pre)); }
  else if (d === 'auto') { $('rpvCam').value = 'auto'; rpvCamSet('auto'); REC.view = '2d:auto'; }   // (no 3D: the 2D 全艇 camera)
  else if (d === '3d' && V && !V.error) { if (v === 'top') { rpvDisp(true); $('rpvCam').value = 'follow'; rpvCamSet('follow'); } else { $('rpvCam').value = 'v3:' + v; rpvCamSet('v3:' + v); } }
  else { if (V && !V.error && V.mode !== '2d') V.setMode('2d'); $('rpvCam').value = v || 'follow'; rpvCamSet(v || 'follow'); }
  if (P.rows.some(r => r.no === no)) fleet.focus = no;
  // the player's boat drives the race BGM / fanfare (replay.js keeps BGM off otherwise)
  for (const r of P.rows) r.player = r.no === P.playerNo;
  bgm.goalKey = null; bgm.goal = null;
  // from 20 s before the start, held still for a moment so the 3D view has drawn the place
  window.REC_TALL = REC.tall;
  if (REC.tall && window.View3D) { View3D.frameAspect = 9 / 16; View3D.frameH = Math.max(innerWidth, innerHeight) * Math.min(2, devicePixelRatio || 1) >= 1800 ? 1920 : 1280; }   // d328: the 3D view drawn in the video's shape
  RPV.play = false; rpvSeekTo(Math.max(P.t0, -REC.pre));
  document.body.classList.add('rpvrec');
  recIndicator(true);
  REC.jk = (P.d.events || []).filter(e => e.type === 'jikkyo' && e.payload && e.payload.text); REC.jkI = 0;
  { const t0 = performance.now(); await new Promise(res => setTimeout(res, REC.warm * 1000));   // 3D models may still be loading the first time
    while (d === '3d' && window.View3D && !window.View3D.ready && !window.View3D.error && performance.now() - t0 < 10000) await new Promise(res => setTimeout(res, 200)); }
  if (REC.cancel || !RPV.on) return recEnd(true);
  // the canvas that is recorded, 16:9
  if (!REC.cv) { REC.cv = document.createElement('canvas'); REC.g = REC.cv.getContext('2d'); }
  const big = Math.max(innerWidth, innerHeight) * Math.min(2, devicePixelRatio || 1) >= 1800;
  if (REC.tall) { REC.W = big ? 1080 : 720; REC.H = REC.W * 16 / 9; } else { REC.W = big ? 1920 : 1280; REC.H = REC.W * 9 / 16; }
  REC.cv.width = REC.W; REC.cv.height = REC.H;
  recCompose();
  const vs = REC.cv.captureStream(60), tracks = [...vs.getVideoTracks()];
  try {
    const c = snd.ctx; if (c) {
      if (!REC.dest) REC.dest = c.createMediaStreamDestination();
      recTapAudio(true);
      tracks.push(...REC.dest.stream.getAudioTracks());
    }
  } catch (e) {}
  REC.mime = recMime(); REC.ext = /mp4/.test(REC.mime) ? 'mp4' : 'webm';
  try { REC.mr = new MediaRecorder(new MediaStream(tracks), Object.assign({ videoBitsPerSecond: REC.W > 1280 ? 12e6 : 8e6, audioBitsPerSecond: 160e3 }, REC.mime ? { mimeType: REC.mime } : {})); }
  catch (e) { msg('録画を始められませんでした：' + e.message); return recEnd(true); }
  REC.chunks = [];
  REC.mr.ondataavailable = e => { if (e.data && e.data.size) REC.chunks.push(e.data); };
  REC.mr.onstop = () => recDone();
  REC.mr.start(1000);
  // d413: the same clock as the replay app's full render (−20 s … the last log frame): a log that starts later holds its first frame until then
  const hold = Math.max(0, P.t0 + REC.pre);
  RPV.rate = 1; $('rpvRate').value = '1';
  if (hold > 0) { REC.holding = true; setTimeout(() => { REC.holding = false; if (REC.on) RPV.play = true; }, hold * 1000); } else RPV.play = true;
}
// the game's sound into the recording too (the speakers keep it)
function recTapAudio(on) {
  const c = snd.ctx; if (!c || !REC.dest) return;
  const outs = []; if (snd.comp || snd.master) outs.push(snd.comp || snd.master); if (bgm.out) outs.push(bgm.out);
  for (const n of outs) { try { if (on) n.connect(REC.dest); else n.disconnect(REC.dest); } catch (e) {} }
}
function recIndicator(on) {
  if (!REC.ind) {
    const d = REC.ind = document.createElement('div');
    d.style.cssText = 'position:fixed;right:calc(12px + var(--sr,0px));bottom:calc(12px + var(--sb,0px));z-index:30;background:rgba(10,14,20,.82);color:#fff;border-radius:20px;padding:6px 8px 6px 14px;font-size:13px;display:flex;gap:10px;align-items:center';
    d.innerHTML = '<span style="color:#ff4d4d">●</span><span id="recT">録画の準備</span><button class="btn ghost" id="recStop" style="padding:4px 10px">中止</button>';
    document.body.appendChild(d); d.querySelector('#recStop').onclick = () => { REC.cancel = true; if (REC.mr && REC.mr.state !== 'inactive') REC.mr.stop(); else recEnd(true); };
  }
  REC.ind.hidden = !on; REC.ind.style.display = on ? 'flex' : 'none';
}
// every frame: copy the screen in and draw the HUD (called after the 2D draw / the 3D render)
function recCompose() {
  if (!REC.on || !REC.cv || !RPV.on || REC.epi) return;
  const g = REC.g, W = REC.W, H = REC.H, V = window.View3D, three = V && !V.error && V.mode !== '2d';
  const src = three ? [$('cv3d'), $('lens3d'), $('flare3d')] : [$('cv')];
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  for (const c of src) {
    if (!c || !c.width || c.style.display === 'none') continue;
    const sw = c.width, sh = c.height, k = Math.max(W / sw, H / sh), dw = sw * k, dh = sh * k;   // cover, centred
    try { g.drawImage(c, (W - dw) / 2, (H - dh) / 2, dw, dh); } catch (e) {}
  }
  recHud(g, W, H);
  if (REC.mr && REC.mr.state === 'recording') {
    const P = REC.P, el = $('recT'); if (el) el.textContent = `録画中 ${fmtClock(RPV.t - Math.max(P.t0, -REC.pre))} / ${fmtClock(P.t1 - Math.max(P.t0, -REC.pre))}`;
    if (RPV.t >= P.t1 - 1e-6) setTimeout(recEpiStart, 1000 / 60);   // d474: one more frame, then the result card (and 審判からのお知らせ) before it stops
    else if (!RPV.play && !REC.holding) setTimeout(() => { if (REC.mr && REC.mr.state === 'recording') REC.mr.stop(); }, 1000 / 60);   // d413
  }
}
/* d474 (まえ 2026-12-15: 結果画面と審判の告知も動画に、勝ったと思ったら減点がわらえる): after the last log frame the picture
   holds and darkens, the result card comes up, and when the log's results carry 審判からのお知らせ (results.judge) the red
   notice slams in a moment later with a buzzer. Then the recording stops. */
const REC_EPI = { fade: .45, card: .25, judgeAt: 1.9, judgeHold: 3.8, plain: 3.4, buzz: { f: 150, dur: .38, gain: .22 } };
function recEpiStart() {
  if (REC.epi || !REC.mr || REC.mr.state !== 'recording') return;
  const sn = document.createElement('canvas'); sn.width = REC.W; sn.height = REC.H; sn.getContext('2d').drawImage(REC.cv, 0, 0);
  const res = (REC.P && REC.P.d && REC.P.d.results) || {}, J = !REC.P.solo && Array.isArray(res.judge) ? res.judge : [];
  REC.epi = { t0: performance.now(), snap: sn, J, dur: REC.P.solo ? 0 : J.length ? REC_EPI.judgeAt + REC_EPI.judgeHold : REC_EPI.plain, buzzed: false };
  RPV.play = false;
  if (!REC.epi.dur) { REC.mr.stop(); return; }
  const tick = () => {
    if (!REC.epi || !REC.mr || REC.mr.state !== 'recording') return;
    recEpiDraw();
    if ((performance.now() - REC.epi.t0) / 1000 >= REC.epi.dur) { REC.mr.stop(); return; }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
function recBuzz() {
  const c = snd.ctx, out = snd.comp || snd.master; if (!c || !out) return;
  try { const B = REC_EPI.buzz, o = c.createOscillator(), g = c.createGain(), t = c.currentTime; o.type = 'square'; o.frequency.value = B.f;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(B.gain, t + .01); g.gain.setValueAtTime(B.gain, t + B.dur - .05); g.gain.linearRampToValueAtTime(0, t + B.dur);
    o.connect(g); g.connect(out); o.start(t); o.stop(t + B.dur + .02); } catch (e) {}
}
function recEpiDraw() {
  const E = REC.epi, g = REC.g, W = REC.W, H = REC.H, u = Math.min(W, H) / 720, e = (performance.now() - E.t0) / 1000;
  const P = REC.P, d = P.d, Hh = d.header || {}, race = Hh.race || {}, res = d.results || {}, cl = (v, a, b) => Math.max(a, Math.min(b, v));
  g.globalAlpha = 1; g.drawImage(E.snap, 0, 0);
  g.fillStyle = `rgba(4,10,16,${.74 * cl(e / REC_EPI.fade, 0, 1)})`; g.fillRect(0, 0, W, H);
  const a = cl((e - REC_EPI.card) / .35, 0, 1); if (a <= 0) return;
  const rr = (x, y, w, h, r) => { g.beginPath(); g.roundRect ? g.roundRect(x, y, w, h, r) : g.rect(x, y, w, h); };
  const order = (res.order || []).slice(0, 6), J = E.J, rowH = 34 * u, cw = Math.min(W - 40 * u, 720 * u);
  const jH = J.length ? 46 * u + J.length * 36 * u : 0, ch = 104 * u + order.length * rowH + (jH ? jH + 14 * u : 0) + 14 * u;
  const cx = (W - cw) / 2, cy = (H - ch) / 2 + (1 - a) * 18 * u;
  g.globalAlpha = a; g.fillStyle = 'rgba(10,20,30,.94)'; rr(cx, cy, cw, ch, 14 * u); g.fill(); g.strokeStyle = 'rgba(120,160,180,.35)'; g.lineWidth = 1.5 * u; g.stroke();
  g.textBaseline = 'middle'; g.textAlign = 'left';
  const title = Hh.mode === 'setsu' || Hh.setsu ? `${race.dayLabel || ''} ${race.raceNo ? race.raceNo + 'R' : ''} ${race.title || ''}`.replace(/\s+/g, ' ').trim() || '節間' : race.title || (Hh.mode === 'demo' ? '6艇デモ' : '6艇レース');
  g.fillStyle = '#ffb02e'; g.font = `700 ${14 * u}px system-ui,sans-serif`; g.fillText('レース結果', cx + 22 * u, cy + 24 * u);
  g.fillStyle = '#fff'; g.font = `800 ${26 * u}px system-ui,sans-serif`; g.fillText(title, cx + 22 * u, cy + 52 * u);
  g.fillStyle = '#cfe3ea'; g.font = `500 ${15 * u}px system-ui,sans-serif`;
  g.fillText(`${res.kimarite ? '決まり手：' + res.kimarite : ''}${res.winnerTime != null ? '　1着タイム ' + fmtRT(res.winnerTime) : ''}`, cx + 22 * u, cy + 82 * u);
  let y = cy + 104 * u;
  order.forEach((o, i) => {
    const r = P.rows.find(q => q.no === o.no) || {}, me = o.no === P.playerNo, yy = y + i * rowH;
    if (me) { g.fillStyle = 'rgba(255,200,80,.14)'; g.fillRect(cx + 12 * u, yy, cw - 24 * u, rowH - 2 * u); }
    g.fillStyle = '#fff'; g.font = `800 ${19 * u}px system-ui,sans-serif`; g.textAlign = 'center'; g.fillText(o.place, cx + 40 * u, yy + rowH / 2);
    const col = r.col || ['#888', '#fff']; g.fillStyle = col[0]; g.fillRect(cx + 62 * u, yy + 4 * u, 30 * u, rowH - 10 * u);
    g.fillStyle = col[1]; g.font = `800 ${17 * u}px system-ui,sans-serif`; g.fillText(o.no, cx + 77 * u, yy + rowH / 2 - u); g.textAlign = 'left';
    g.fillStyle = '#fff'; g.font = `${me ? 800 : 600} ${17 * u}px system-ui,sans-serif`; g.fillText(`${me ? '★' : ''}${r.name || o.no + '号艇'}`, cx + 106 * u, yy + rowH / 2);
    g.textAlign = 'right'; g.fillStyle = '#cfe3ea'; g.font = `600 ${16 * u}px system-ui,sans-serif`; g.fillText(o.finishT != null ? fmtRT(o.finishT) : '', cx + cw - 24 * u, yy + rowH / 2); g.textAlign = 'left';
  });
  if (J.length && e >= REC_EPI.judgeAt) {
    if (!E.buzzed) { E.buzzed = true; recBuzz(); }
    const k = e - REC_EPI.judgeAt, sc = 1 + .55 * Math.max(0, 1 - k / .16), sh = k < .4 ? Math.sin(k * 90) * (1 - k / .4) * 7 * u : 0;
    const jx = cx + 14 * u, jy = y + order.length * rowH + 10 * u, jw = cw - 28 * u;
    g.save(); g.translate(jx + jw / 2 + sh, jy + jH / 2); g.scale(sc, sc); g.translate(-(jx + jw / 2), -(jy + jH / 2));
    g.globalAlpha = a * cl(k / .08, 0, 1);
    g.fillStyle = 'rgba(120,0,0,.88)'; rr(jx, jy, jw, jH, 10 * u); g.fill(); g.strokeStyle = '#ff5a5a'; g.lineWidth = 3 * u; g.stroke();
    g.fillStyle = '#ff8080'; g.font = `800 ${17 * u}px system-ui,sans-serif`; g.fillText('審判からのお知らせ', jx + 16 * u, jy + 24 * u);
    J.forEach((j, i) => {
      const yy = jy + 46 * u + i * 36 * u + 14 * u, r = P.rows.find(q => q.no === j.no) || {}, col = r.col || ['#888', '#fff'];
      g.fillStyle = '#ff6b6b'; g.font = `800 ${18 * u}px system-ui,sans-serif`; g.fillText(j.kind, jx + 16 * u, yy); let x = jx + 16 * u + g.measureText(j.kind).width + 12 * u;
      g.fillStyle = col[0]; g.fillRect(x, yy - 13 * u, 24 * u, 26 * u); g.fillStyle = col[1]; g.textAlign = 'center'; g.font = `800 ${16 * u}px system-ui,sans-serif`; g.fillText(j.no, x + 12 * u, yy); g.textAlign = 'left'; x += 34 * u;
      const pts = j.pts || ''; g.font = `800 ${20 * u}px system-ui,sans-serif`; const pw = g.measureText(pts).width;
      g.fillStyle = '#fff'; let txt = `${j.name || ''}　${j.why || ''}`, f = 17; g.font = `700 ${f * u}px system-ui,sans-serif`;
      while (f > 11 && g.measureText(txt).width > jx + jw - 24 * u - pw - x) { f--; g.font = `700 ${f * u}px system-ui,sans-serif`; }
      g.fillText(txt, x, yy);
      if (pts) { g.textAlign = 'right'; g.fillStyle = '#ffd24a'; g.font = `800 ${20 * u}px system-ui,sans-serif`; g.fillText(pts, jx + jw - 16 * u, yy); g.textAlign = 'left'; }
    });
    g.restore();
  }
  g.globalAlpha = 1;
}
const fmtClock = s => { s = Math.max(0, s); return `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`; };
function recHud(g, W, H) {
  const P = REC.P, T = RPV.t, u = Math.min(W, H) / 720, d = P.d, Hh = d.header || {}, race = Hh.race || {};
  const box = (x, y, w, h, a = .62) => { g.fillStyle = `rgba(6,14,22,${a})`; g.beginPath(); g.roundRect ? g.roundRect(x, y, w, h, 10 * u) : g.rect(x, y, w, h); g.fill(); };
  g.textBaseline = 'middle'; g.textAlign = 'left';
  // top left: what race, the clock
  const title = P.solo ? 'タイムアタック' : Hh.mode === 'setsu' || Hh.setsu ? `節間 ${race.dayLabel || ''} ${race.raceNo ? race.raceNo + 'R' : ''}`.trim() : Hh.mode === 'demo' ? '6艇デモ' : '6艇レース';
  const venue = Hh.venue && (Hh.venue.name || Hh.venue.displayName) || '';
  box(16 * u, 14 * u, 300 * u, 70 * u);
  g.fillStyle = '#cfe3ea'; g.font = `600 ${15 * u}px system-ui,sans-serif`; g.fillText(`${title}${venue ? '　' + venue : ''}`, 28 * u, 32 * u);
  g.fillStyle = '#fff'; g.font = `700 ${26 * u}px system-ui,sans-serif`; g.fillText(T < 0 ? `スタートまで ${(-T).toFixed(1)}` : fmtRT(T), 28 * u, 62 * u);
  // the order (after the start), the boat followed and its speed
  const rows = P.rows;
  if (rows.length > 1 && T >= 0) {
    const ord = fleet.rank || rows, s = 34 * u; box(16 * u, 92 * u, (ord.length * (s + 6 * u)) + 18 * u, s + 16 * u);
    ord.forEach((q, i) => { const x = 25 * u + i * (s + 6 * u), y = 100 * u; g.globalAlpha = q.gone || q.out ? .4 : 1; g.fillStyle = q.col[0]; g.fillRect(x, y, s, s);
      g.fillStyle = q.col[1]; g.font = `800 ${20 * u}px system-ui,sans-serif`; g.textAlign = 'center'; g.fillText(q.no, x + s / 2, y + s / 2 + u); g.textAlign = 'left'; g.globalAlpha = 1; });
  }
  const r = rows.find(q => q.no === fleet.focus) || rows[0], shot = window.View3D && window.View3D.shot;
  if (r && shot && shot.kind === 'helmet') recIntro(g, W, H, u, box, r);   // d412: the helmet close-ups name the racer instead
  else if (r) {
    box(16 * u, H - 74 * u, 260 * u, 58 * u);
    g.fillStyle = r.col[0]; g.fillRect(26 * u, H - 64 * u, 38 * u, 38 * u); g.fillStyle = r.col[1]; g.textAlign = 'center'; g.font = `800 ${22 * u}px system-ui,sans-serif`; g.fillText(r.no, 45 * u, H - 44 * u);
    g.textAlign = 'left'; g.fillStyle = '#fff'; g.font = `700 ${30 * u}px system-ui,sans-serif`; const sv = `${Math.round(r.b.v * 3.6)}`; g.fillText(sv, 76 * u, H - 44 * u); const sx = 76 * u + g.measureText(sv).width + 8 * u;
    g.font = `500 ${14 * u}px system-ui,sans-serif`; g.fillStyle = '#cfe3ea'; g.fillText('km/h' + (r.name ? '　' + r.name : ''), sx, H - 44 * u);
  }
  // 実況: the line the game showed, for 4 s
  const J = REC.jk; while (REC.jkI < J.length && J[REC.jkI].t <= T - 4) REC.jkI++;
  const j = J.slice(REC.jkI).find(e => e.t <= T && e.t > T - 4);
  const fit = (px, wt, txt) => { let f = px; g.font = `${wt} ${f * u}px system-ui,sans-serif`; while (f > 12 && g.measureText(txt).width > W - 72 * u) { f -= 1; g.font = `${wt} ${f * u}px system-ui,sans-serif`; } };   // d328: long lines fit the narrow video
  if (j) { fit(22, 700, j.payload.text); const tw = g.measureText(j.payload.text).width + 40 * u; box((W - tw) / 2, 18 * u, tw, 44 * u, .7); g.fillStyle = '#ffe9a8'; g.textAlign = 'center'; g.fillText(j.payload.text, W / 2, 41 * u); g.textAlign = 'left'; }
  // the result once decided
  const res = d.results;
  if (res && P.decided != null && T >= P.decided) {
    const t = P.solo ? (res.time != null ? `タイム ${fmtRT(res.time)}${res.rank ? '（' + res.rank + '）' : ''}` : '記録なし') : (res.order || []).slice(0, 6).map(o => `${o.place}着 ${o.no}`).join('　') + (res.kimarite ? `　決まり手 ${res.kimarite}` : '');
    fit(28, 800, t); const tw = g.measureText(t).width + 50 * u; box((W - tw) / 2, H / 2 - 34 * u, tw, 68 * u, .78);
    g.fillStyle = '#fff'; g.textAlign = 'center'; g.fillText(t, W / 2, H / 2); g.textAlign = 'left';
  }
}
function recDone() {
  const ok = !REC.cancel && REC.chunks.length;
  if (ok) {
    const blob = new Blob(REC.chunks, { type: (REC.mime || 'video/webm').split(';')[0] }); REC.url = URL.createObjectURL(blob); REC.blob = blob;
    const dt = new Date(), p2 = n => String(n).padStart(2, '0'), name = `hfgp_replay_${dt.getFullYear()}${p2(dt.getMonth() + 1)}${p2(dt.getDate())}_${p2(dt.getHours())}${p2(dt.getMinutes())}.${REC.ext}`;
    const a = REC.ui.querySelector('#recSave'); a.href = REC.url; a.download = name; a.hidden = false;
    const sh = REC.ui.querySelector('#recShare'), file = new File([blob], name, { type: blob.type });
    sh.hidden = !(navigator.canShare && navigator.canShare({ files: [file] }));
    sh.onclick = () => navigator.share({ files: [file] }).catch(() => {});
    REC.ui.querySelector('#recMsg').textContent = `できました（${REC.ext.toUpperCase()}・${(blob.size / 1048576).toFixed(1)} MB）`;
  } else if (REC.ui) REC.ui.querySelector('#recMsg').textContent = REC.cancel ? '録画を中止しました' : '録画できませんでした';
  recEnd(false);
}
function recEnd(early) {
  recTapAudio(false); window.REC_TALL = false; if (window.View3D) { View3D.frameAspect = null; View3D.frameH = 0; View3D.shot = null; } REC.dir = null;
  REC.on = false; REC.mr = null; REC.chunks = []; REC.P = null; REC.holding = false; REC.epi = null;
  document.body.classList.remove('rpvrec'); recIndicator(false);
  if (RPV.on) { for (const r of RPV.P.rows) r.player = false; rpvClose(); }
  if (early && REC.ui) { const m = REC.ui.querySelector('#recMsg'); if (m && /準備/.test(m.textContent)) m.textContent = REC.cancel ? '録画を中止しました' : ''; }
}
{ // the hooks: compose after each 2D frame of the replay; 3D calls View3D.afterRender (play3d.js)
  // while recording the race runs on the wall clock (not the game's 0.05 s cap): a slow frame drops pictures instead of
  // slowing the race, so the picture keeps in time with the sound
  let wall = 0;
  const _f = rpvFrame; rpvFrame = dt => { const n = performance.now(); if (REC.mr && REC.mr.state === 'recording') dt = Math.min(.5, wall ? (n - wall) / 1000 : dt); wall = n; _f(dt); const V = window.View3D; if (REC.on && !(V && !V.error && V.mode !== '2d')) recCompose(); };
  window.recAfter3D = () => { if (REC.on) recCompose(); };
  // BGM while recording: the race track in time with the start, the goal fanfare when the player finishes (as in the race)
  const _w = bgmWant; bgmWant = () => {
    if (!(REC.on && RPV.on && REC.mr)) return _w();
    if (!BGM.enabled || !bgm.on || !snd.on || !snd.ctx) return null;
    const P = REC.P, pr = P && P.rows.find(r => r.no === P.playerNo); if (!pr) return null;
    if (bgm.goalKey !== P && pr.fin != null) { bgm.goalKey = P; bgm.goal = 'start'; }
    if (bgm.goal === 'start' || bgm.goal === 'play') return { key: 'goal' };
    if (bgm.goalKey === P || !RPV.play) return null;
    const key = P.pit ? 'race' : 'race2', tr = BGM.tr[key]; if (!tr) return null;
    bgmLoad(key); bgmLoad('goal');
    const pos = tr.startAt + RPV.t;
    return pos < (tr.from || 0) ? { key: 'wait:' + key } : { key, pos };
  };
}
for (const [btn, msg] of [['resRec', 'resVidMsg'], ['taRec', 'taVidMsg']]) { const b = $(btn); if (b) b.addEventListener('click', () => recPanel(b.parentElement, $(msg))); }

/* ---------- d412 自動（中継風）(まえ 2026-11-29: リプレイ録画を自動カメラアングルに。待機中に6人のヘルメット姿のアップを1人1秒で
   テンポよく、特殊カメラを一つと定番の切り替えで一度作る) ----------
   Picks the view and the boat followed from what the replay shows at that moment (the log's own positions and order; nothing
   simulated). Cuts: the six racers' helmets close up (1 s each, 1→6, from −20 s) → 上空 over the whole field through the
   起こし and the slit → 追尾 on the leader → 上空 for the 1M → then turns of 追尾 (leader) / 上空 / 追尾 (the 2nd-place fight,
   or the leader when nobody is close) / レーサー (leader) → the last seconds on the leader → 上空 after the race is decided.
   A cut holds at least DIRECT.cut seconds so the picture doesn't flicker. Special cameras (play3d.js View3D.shot) are added here. */
const DIRECT = { from: -20, helmet: 1.0, top0: 2, chase0: 8, top1M: 15, cut: 6, battle: 20, last: 8, cycle: ['chase:lead', 'top', 'chase:battle', 'racer:lead'] };
function recShot(kind, no) {
  const D = REC.dir, V = window.View3D, key = kind === 'top' ? 'top' : kind.startsWith('free:') ? kind : kind + ':' + (no || 0);
  if (D.key === key) return; D.key = key;
  if (no) fleet.focus = no;
  const free = kind.startsWith('free:');
  if (V) V.shot = kind === 'helmet' ? { kind, no, t0: performance.now(), side: no % 2 ? 1 : -1 } : free ? { kind: 'free', no } : null;
  if (free) kind = 'chase';
  RPV.inShot = true;
  try { if (kind === 'top') { if (!RPV.direct) $('rpvCam').value = 'auto'; rpvCamSet('auto'); }
        else rpvCamSet('v3:' + (kind === 'helmet' ? 'chase' : kind)); }
  finally { RPV.inShot = false; }
}
function recDirect(T) {
  const P = REC.P || RPV.P, V = window.View3D; if (!P || !V || V.error) return;
  let D = REC.dir || (REC.dir = { key: '', until: -1e9, i: 0, lastT: T });
  if (Math.abs(T - (D.lastT ?? T)) > 1) { const k = D.key; D = REC.dir = { key: k, until: -1e9, i: 0, lastT: T }; }   // d416: a jump (the replay's seek bar) — plan again from here
  D.lastT = T;
  const live = P.rows.filter(r => !r.gone && !r.out), rank = (fleet.rank || live).filter(r => !r.gone && !r.out);
  let lead = rank[0] || live[0] || P.rows[0];
  if (REC.hero) { const h = live.find(r => r.no === REC.hero); if (h) lead = h; }   // d449: the 優勝 replay — every shot that follows the leader follows the winner
  if (!lead) return;
  // the six helmets, 1 s each from −20 s (only while they wait; a log that starts later just shows fewer)
  const order = P.rows.slice().sort((a, b) => a.no - b.no), hi = Math.floor((T - DIRECT.from) / DIRECT.helmet);
  if (order.length > 1 && T >= DIRECT.from && hi < order.length) return recShot('helmet', order[hi].no);
  // d417: the replay app's cameras (start / mark / bow overlap / flyby / finish) at the times planned from the log
  const sp = P.rows.length > 1 && !(P.decided != null && T >= P.decided + .5) ? portShot(P, T) : null;
  if (sp) { recShot('free:' + sp.id, sp.no); const c = PORT_CAM[sp.kind](P, sp, T); if (V.shot && c) { V.shot.pos = c[0]; V.shot.look = c[1]; V.shot.lens = c[2]; } return; }
  if (T < DIRECT.top0) return recShot('top', lead.no);
  if (T < DIRECT.chase0) { if (D.key.startsWith('chase:') && T < D.until) return; D.until = DIRECT.chase0; return recShot('chase', lead.no); }
  if (T < DIRECT.top1M && !(D.key.startsWith('free:') && DIRECT.top1M - T < 2)) return recShot('top', lead.no);   // (d417: no short overhead between a special camera and the cycle)
  const dec = P.decided;
  if (dec != null && T >= dec + 0.5) return recShot('top', lead.no);
  if (dec != null && T >= dec - DIRECT.last) { if (D.key === 'chase:' + lead.no || D.key === 'racer:' + lead.no || (D.fin && T < dec + 0.5)) { D.fin = true; return; } D.fin = true; return recShot('chase', lead.no); }
  if (T < D.until) return;
  { const nx = P.rows.length > 1 ? portPlan(P).find(x => x.t0 > T) : null; if (nx && nx.t0 - T < 2.5 && D.key && !D.key.startsWith('free:')) return; }   // d417: hold the shot when a special camera comes within 2.5 s
  const kind = DIRECT.cycle[D.i++ % DIRECT.cycle.length], [view, who] = kind.split(':');
  let no = lead.no;
  if (who === 'battle' && !REC.hero && rank.length > 2) { const a = rank[1].b, b = rank[2].b; if (Math.hypot(a.x - b.x, a.y - b.y) < DIRECT.battle) no = rank[1].no; }
  D.until = T + DIRECT.cut; D.key = ''; recShot(view, no);
}
// the name card of the helmet close-ups: lane colour, number, name, class
function recIntro(g, W, H, u, box, r) {
  const w = 420 * u, h = 84 * u, x = 24 * u, y = H - h - 26 * u;
  box(x, y, w, h, .72);
  g.fillStyle = r.col[0]; g.fillRect(x + 12 * u, y + 12 * u, 60 * u, 60 * u); g.fillStyle = r.col[1]; g.textAlign = 'center'; g.font = `800 ${38 * u}px system-ui,sans-serif`; g.fillText(r.no, x + 42 * u, y + 43 * u);
  g.textAlign = 'left'; g.fillStyle = '#fff'; g.font = `800 ${30 * u}px system-ui,sans-serif`; g.fillText(r.name || `${r.no}号艇`, x + 88 * u, y + 32 * u);
  g.fillStyle = '#cfe3ea'; g.font = `600 ${16 * u}px system-ui,sans-serif`; g.fillText(`${r.no}号艇${r.cls ? '　' + r.cls : ''}`, x + 88 * u, y + 62 * u);
}
{ const _g = rpvFrame; rpvFrame = dt => { if ((REC.on && REC.view === 'auto' && REC.P) || (RPV.direct && RPV.on && !REC.on)) recDirect(RPV.t); _g(dt); }; }
// d416 (まえ: 録画でないリプレイもオートカメラを選べるように): the replay's 視点 list gets 自動（中継風） (v3:direct, shown in 3D only like the other 3D views)
{ const s = $('rpvCam');
  if (s && ![...s.options].some(o => o.value === 'v3:direct')) { const o = document.createElement('option'); o.value = 'v3:direct'; o.textContent = '自動（中継風）'; s.insertBefore(o, s.firstChild); }
  const _set = rpvCamSet;
  rpvCamSet = v => {
    if (!RPV.inShot) {
      const V = window.View3D;
      if (v === 'v3:direct') {
        if (V && !V.error && RPV.on) { if (!RPV.direct) { RPV.direct = true; REC.dir = null; } $('rpvCam').value = 'v3:direct'; recDirect(RPV.t); return; }
        v = 'follow'; $('rpvCam').value = v;
      }
      if (RPV.direct && !REC.on) { RPV.direct = false; REC.dir = null; if (V) V.shot = null; }
    }
    _set(v);
  };
  const _close = rpvClose;
  rpvClose = () => { if (RPV.direct && !REC.on) { RPV.direct = false; REC.dir = null; if (window.View3D) View3D.shot = null; } _close(); };
}

/* ---------- d417 (まえ 2026-11-30: リプレイ作成アプリのカメラを本体へ、重くないものを使う時機ごと) ----------
   From the replay app's director (v0.55, replay_v055/camera_port/CAMERA_PORT_FOR_GAME_JA.md): cameras that only place the
   three.js camera (nothing drawn extra). The times come from the log alone (frames + events), planned once per replay:
   start (slit telephoto or high above the big clock, from the first 起こし to the slit +2 s), markcam (a boat within 1.8 m of
   a mark), abreast (bow_overlap events), flyby (on the straights), finish line (the winner's last 3 s). Game coordinates
   (x, y, height); the director's y is the log's y negated, so its sides are mirrored here. Lens = mm on 36 mm film. */
const PORT = { mark: { gap: 1.8, pre: 1.3, post: 2.3, count: 2, spacing: 15, clear: 1.6, dist: 3.8, h: 1.5, width: 4.2, aimZ: .5, side: .35 },
  ovl: { pre: 1, post: 1.2, min: 3, max: 5, minSec: .4, count: 3, spacing: 12, azim: 38, d0: 13, d1: 10, h0: 2.8, h1: 2.2, margin: 1.8, clear: 3, turnS: .9 },
  fly: { before: 2, after: 1.1, offset: 1.3, h: .32, spacing: 22, max: 3, minV: 12, turn: 12, xLim: 115, clear: 2 },
  start: { thr: .5, end: 2, slit0: -5 }, clock: { x0: 24, x1: 34, h: 16, margin: 6, lensMin: 16, lensMax: 170 }, finish: { pre: 3, post: .4 },
  gap: 12, from: 3, beam: 1.3 };
const lensFor = (w, d) => clamp(36 * d / Math.max(w, 1e-3), 14, 220);
function portAt(P, k, T) {   // one boat's logged pose at T (nearest frame)
  const i = clamp(Math.round((T - P.t0) * P.hz), 0, P.n - 1), A = P.fr[i][1 + k], I = P.I; if (!A) return null;
  const g = n => I[n] < 0 ? null : A[I[n]];
  return { x: g('x'), y: g('y'), a: g('heading') || 0, v: g('v') || 0, thr: g('thr') || 0, rank: g('rank') || 9 };
}
function portHullDist(q, x, y) { const fx = Math.cos(q.a), fy = Math.sin(q.a), dx = x - q.x, dy = y - q.y, u = clamp(dx * fx + dy * fy, -(HULL_STERN + .5), BOW_TIP); return Math.max(0, Math.hypot(dx - u * fx, dy - u * fy) - PORT.beam / 2); }
const portInWater = (x, y, m) => x > COURSE.xMin + m && x < COURSE.xMax - m && y > backY(x) + m && y < standY(x) - m;
function portPlan(P) {
  if (P._port) return P._port;
  const ev = (P.d && P.d.events) || [], rows = P.rows, shots = [], H = (P.d && P.d.header) || {};
  const alive = (k, T) => { const q = portAt(P, k, T); return q && Number.isFinite(q.x); };
  // the winner's finish → the finish-line camera
  const win = ev.find(e => e.type === 'finish' && e.payload && e.payload.place === 1);
  const tW = win ? win.t : (P.decided ?? P.t1);
  // (no finish event = the order was locked after an accident and the race skipped to the result: no finish-line camera)
  // start: the first boat to open the lever before the slit
  let tk = null;
  for (let i = 0; i < P.n && P.fr[i][0] <= 0; i++) { const t = P.fr[i][0]; if (t < DIRECT.from + rows.length * DIRECT.helmet) continue; if (rows.some(r => { const q = portAt(P, r.k, t); return q && q.thr > PORT.start.thr; })) { tk = t; break; } }
  if (tk == null) tk = -8;
  const seed = (H.effectSeed ?? 104729) >>> 0, rnd = (() => { let a = seed * 7919 + 17 | 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; })();
  const sk = rnd < .5 ? 'clock' : 'slit';   // (the slit telephoto only shows the line: the boats come into it in the last few seconds → from −5 s, the overhead before)
  shots.push({ id: 'start', kind: sk, t0: Math.max(tk, DIRECT.from + rows.length * DIRECT.helmet, sk === 'slit' ? PORT.start.slit0 : -1e9), t1: PORT.start.end, no: null });
  if (win) shots.push({ id: 'finish', kind: 'finish', t0: tW - PORT.finish.pre, t1: tW + PORT.finish.post, no: win.no });
  // interrupts between the start and the last seconds: markcam > abreast > flyby, at most one every PORT.gap s
  const cands = [], tEnd = tW - DIRECT.last, M = PORT.mark, O = PORT.ovl, F = PORT.fly;
  for (const e of ev) {   // markcam: the closest pass by a mark
    if (e.type !== 'mark' || !e.payload) continue;
    const r = rows.find(q => q.no === e.no), mk = COURSE.marks.find(m => m.name === e.payload.mark); if (!r || !mk) continue;
    let best = null; for (let j = -30; j <= 150; j++) { const t = e.t + j / 30, q = portAt(P, r.k, t); if (!q || !Number.isFinite(q.x)) continue; const g = portHullDist(q, mk.x, mk.y); if (!best || g < best.g) best = { g, t, q }; }
    if (!best || best.g > M.gap) continue;
    const a = best.t - M.pre, b = best.t + M.post; if (a < PORT.from || b > tEnd) continue;
    const q = best.q, L = Math.hypot(mk.x - q.x, mk.y - q.y) || 1, ux = (mk.x - q.x) / L, uy = (mk.y - q.y) / L, fx = Math.cos(q.a), fy = Math.sin(q.a);
    let cx = ux - M.side * fx, cy = uy - M.side * fy; const cl = Math.hypot(cx, cy) || 1; cx /= cl; cy /= cl;
    const cam = [mk.x + cx * M.dist, mk.y + cy * M.dist, M.h];
    if (!portInWater(cam[0], cam[1], .5)) continue;
    let clear = true; for (let t = a; t <= b && clear; t += .1) for (const o of rows) { const p = portAt(P, o.k, t); if (p && Number.isFinite(p.x) && portHullDist(p, cam[0], cam[1]) < M.clear) { clear = false; break; } }
    if (!clear) continue;
    cands.push({ pri: 3, score: (M.gap - best.g) * 3 + (q.rank <= 2 ? 2 : q.rank <= 3 ? 1 : 0), kind: 'mark', t0: a, t1: b, no: e.no, cam, mk: [mk.x, mk.y] });
  }
  for (const e of ev) {   // abreast: two boats with a bow overlapped
    const pl = e.payload || {}; if (e.type !== 'bow_overlap') continue;
    const ri = rows.find(q => q.no === e.no), ro = rows.find(q => q.no === pl.other); if (!ri || !ro || ri === ro) continue;
    const sec = +pl.sec || 0; if (sec < O.minSec) continue;
    const a = e.t - O.pre, b = clamp(e.t + Math.min(sec, O.max) + O.post, a + O.min, a + O.max); if (a < PORT.from || b > tEnd) continue;
    let ok = true; for (let t = a; t <= b; t += .2) { const p = portAt(P, ri.k, t), q = portAt(P, ro.k, t); if (!p || !q || !Number.isFinite(p.x) || !Number.isFinite(q.x) || p.v < 5) { ok = false; break; } }
    if (!ok) continue;
    const pi = portAt(P, ri.k, e.t), po = portAt(P, ro.k, e.t), fx = Math.cos(po.a), fy = Math.sin(po.a);
    const ahead = ((pi.x - po.x) * fx + (pi.y - po.y) * fy) > 0, lead = ahead ? ri : ro, trail = ahead ? ro : ri;
    const pl0 = portAt(P, lead.k, e.t), pt0 = portAt(P, trail.k, e.t), lat = -(pt0.x - pl0.x) * Math.sin(pl0.a) + (pt0.y - pl0.y) * Math.cos(pl0.a);
    const sp = { pri: 2, score: (pl.level === 'cockpit' ? 3 : 0) + 2 * Math.min(sec, 3) + (Math.min(pi.rank, po.rank) <= 2 ? 6 : Math.min(pi.rank, po.rank) <= 3 ? 3 : 0) + .3 * (+pl.depthM || 0),
      kind: 'abreast', t0: a, t1: b, no: lead.no, lead: lead.k, trail: trail.k, tside: lat > 0 ? 1 : -1 };
    let clear = true; for (let t = a; t <= b && clear; t += .1) { const c = PORT_CAM.abreast(P, sp, t); for (const o of rows) { const p = portAt(P, o.k, t); if (p && Number.isFinite(p.x) && portHullDist(p, c[0][0], c[0][1]) < O.clear) { clear = false; break; } } }
    if (clear) cands.push(sp);
  }
  for (let tp = Math.max(17, PORT.from + F.before); tp <= tEnd - F.after; tp += .5) {   // flyby on the straights
    const lr = rows.find(r => { const q = portAt(P, r.k, tp); return q && q.rank === 1; }); if (!lr) continue;
    const q = portAt(P, lr.k, tp); if (!Number.isFinite(q.x) || Math.abs(q.x) > F.xLim) continue;
    const fx = Math.cos(q.a), fy = Math.sin(q.a); let ok = true;
    for (let t = tp - F.before; t <= tp + F.after; t += .1) { const p = portAt(P, lr.k, t); if (!p || !Number.isFinite(p.x) || p.v < F.minV || Math.cos(p.a) * fx + Math.sin(p.a) * fy < Math.cos(F.turn * D2R)) { ok = false; break; } }
    if (!ok) continue;
    let best = null;
    for (const sg of [1, -1]) {
      const loc = [q.x - fy * sg * F.offset, q.y + fx * sg * F.offset, F.h + .6 * Math.max(0, ((H.conditions && H.conditions.wave) || 0) / 100)];
      if (!(loc[1] > backY(loc[0]) + 2 && loc[1] < standY(loc[0]))) continue;
      let good = true, near = 0;
      for (const o of rows) { if (o === lr) continue; let dmin = 1e9; for (let t = tp - F.before; t <= tp + F.after; t += .1) { const p = portAt(P, o.k, t); if (p && Number.isFinite(p.x)) dmin = Math.min(dmin, Math.hypot(p.x - loc[0], p.y - loc[1])); } if (dmin < F.clear) { good = false; break; } if (dmin < 9) near++; }
      if (good && (!best || near > best.near)) best = { near, loc };
    }
    if (best) cands.push({ pri: 1, score: best.near, kind: 'fly', t0: tp - F.before, t1: tp + F.after, no: lr.no, k: lr.k, loc: best.loc, tp });
  }
  const per = { mark: [M.count, M.spacing], abreast: [O.count, O.spacing], fly: [F.max, F.spacing] }, picked = [];
  for (const c of cands.sort((a, b) => b.pri - a.pri || b.score - a.score || a.t0 - b.t0)) {
    const same = picked.filter(x => x.kind === c.kind);
    if (same.length >= per[c.kind][0] || same.some(x => Math.abs(x.t0 - c.t0) < per[c.kind][1])) continue;
    if (picked.some(x => c.t0 < x.t1 + PORT.gap && x.t0 < c.t1 + PORT.gap)) continue;
    if (c.kind === 'fly' && c.t0 < DIRECT.top1M) continue;   // (the flyby only after 1周1M)
    picked.push(c);
  }
  picked.forEach((c, i) => { c.id = c.kind + i; shots.push(c); });
  return (P._port = shots.sort((a, b) => a.t0 - b.t0));
}
function portShot(P, T) { for (const s of portPlan(P)) if (T >= s.t0 && T < s.t1) return s; return null; }
const PORT_CAM = {
  slit(P, s, T) {
    const xs = P.rows.filter(r => !r.gone && Number.isFinite(r.b.x)).map(r => r.b.x), tx = clamp((xs.length ? Math.max(...xs) : 0) - 4, -60, 40);
    const cy = -Math.min(52, -backY(0) - 3), cam = [VENUE.slitK * cy, cy, 7.5], ty = (LANE.ys[0] + LANE.ys[LANE.ys.length - 1]) / 2;
    return [cam, [tx, ty, .5], lensFor(34, Math.hypot(tx - cam[0], ty - cam[1], .5 - cam[2]))];
  },
  clock(P, s, T) {
    const C = PORT.clock, u = clamp((T - s.t0) / Math.max(s.t1 - s.t0, 1e-6), 0, 1), x = C.x0 + (C.x1 - C.x0) * u, loc = [x, standY(x) - 3, C.h];
    const pts = P.rows.filter(r => !r.gone && Number.isFinite(r.b.x)).map(r => [r.b.x, r.b.y, .6]); if (!pts.length) return null;
    const dirs = pts.map(p => { const d = [p[0] - loc[0], p[1] - loc[1], p[2] - loc[2]], L = Math.hypot(...d) || 1; return d.map(v => v / L); });
    let f = [0, 1, 2].map(k => dirs.reduce((a, d) => a + d[k], 0)); const fl = Math.hypot(...f) || 1; f = f.map(v => v / fl);
    let r = [f[1], -f[0], 0]; const rl = Math.hypot(r[0], r[1]) || 1; r = [r[0] / rl, r[1] / rl, 0];
    const up = [r[1] * f[2] - r[2] * f[1], r[2] * f[0] - r[0] * f[2], r[0] * f[1] - r[1] * f[0]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    let hm = 0, vm = 0; for (const d of dirs) { const z = dot(d, f); if (z <= .05) continue; hm = Math.max(hm, Math.abs(dot(d, r) / z)); vm = Math.max(vm, Math.abs(dot(d, up) / z)); }
    const m = Math.tan(C.margin * D2R), aspect = REC.tall && REC.on ? 9 / 16 : 16 / 9, need = Math.max(hm + m, (vm + m) * aspect);
    return [loc, [loc[0] + f[0] * 40, loc[1] + f[1] * 40, loc[2] + f[2] * 40], clamp(18 / Math.max(need, 1e-3), C.lensMin, C.lensMax)];
  },
  mark(P, s) { const t = [s.mk[0], s.mk[1], PORT.mark.aimZ]; return [s.cam, t, lensFor(PORT.mark.width, Math.hypot(t[0] - s.cam[0], t[1] - s.cam[1], t[2] - s.cam[2]))]; },
  abreast(P, s, T) {
    const O = PORT.ovl, u = clamp((T - s.t0) / Math.max(s.t1 - s.t0, 1e-6), 0, 1), e = u * u * (3 - 2 * u);
    let fx = 0, fy = 0; for (let t = T - O.turnS; t <= T + O.turnS + 1e-6; t += .1) for (const k of [s.lead, s.trail]) { const q = portAt(P, k, t); if (q) { fx += Math.cos(q.a); fy += Math.sin(q.a); } }
    const L = Math.hypot(fx, fy) || 1; fx /= L; fy /= L;
    const lx = -fy * s.tside, ly = fx * s.tside, az = O.azim * D2R, dx = fx * Math.cos(az) + lx * Math.sin(az), dy = fy * Math.cos(az) + ly * Math.sin(az);
    const ps = [s.lead, s.trail].map(k => portAt(P, k, T)), pts = [];
    let bow = null; for (const q of ps) { const b = [q.x + Math.cos(q.a) * BOW_TIP, q.y + Math.sin(q.a) * BOW_TIP]; if (!bow || b[0] * fx + b[1] * fy > bow[0] * fx + bow[1] * fy) bow = b; pts.push(b, [q.x - Math.cos(q.a) * HULL_STERN, q.y - Math.sin(q.a) * HULL_STERN]); }
    const d = O.d0 + (O.d1 - O.d0) * e, loc = [bow[0] + dx * d, bow[1] + dy * d, O.h0 + (O.h1 - O.h0) * e];
    const cx = pts.reduce((a, p) => a + p[0], 0) / pts.length, cy = pts.reduce((a, p) => a + p[1], 0) / pts.length, R = Math.max(...pts.map(p => Math.hypot(p[0] - cx, p[1] - cy)));
    return [loc, [cx, cy, .6], lensFor(2 * (R + O.margin), Math.hypot(cx - loc[0], cy - loc[1], .6 - loc[2]))];
  },
  fly(P, s, T) { const q = portAt(P, s.k, T), F = PORT.fly, dd = Math.max(0, Math.hypot(q.x - s.loc[0], q.y - s.loc[1]) - 6); return [s.loc, [q.x, q.y, .55], 20 + 40 * (1 - Math.exp(-dd / 20))]; },
  finish(P, s, T) {
    const r = P.rows.find(q => q.no === s.no); if (!r) return null; const p = r.b;
    const cy = -Math.min(50, -backY(0) - 3), cam = [VENUE.slitK * cy, cy, 7], tx = clamp(p.x, -70, 70);
    return [cam, [tx, p.y, .6], lensFor(20, Math.hypot(tx - cam[0], p.y - cam[1], .6 - cam[2]))];
  },
};
