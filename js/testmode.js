/*⁠​‌​​‌​​​​‌‌​‌‌‌‌​‌‌​‌‌‌​​‌‌​‌‌‌‌​‌‌‌​​‌​​​‌​​​​​​‌‌​​‌‌​​‌‌​‌‌‌‌​‌‌‌​​‌​​​‌​​​​​​‌​​​‌‌‌​‌​‌​​​​​​‌​​​​​‌‌‌​​‌‌​‌​‌‌​​‌‌‌​‌​​​‌​‌‌‌​​​‌‌‌​​​​​​‌‌​‌​‌‌‌​‌‌‌​​‌​‌‌​​‌​​​​‌​​‌​​​‌‌‌‌​​​‌‌‌​​​​​​‌‌​​‌​​‌‌‌‌‌​​​‌‌‌​​​​​​‌‌​​​​‌‌​‌‌‌​​​‌‌‌​​​​​​‌‌​‌​‌​‌‌​​‌​​​​​​​‌​‌‌‌‌​​‌​​​​​​​‌​‌​​​​‌‌​​​‌‌​​‌​‌​​‌​​‌​​​​​​​‌‌​​‌​​​‌‌​​​​​​‌‌​​‌​​​‌‌​‌‌​​​‌​​​​​‌‌‌​​​‌‌‌​​​​​‌​‌​‌​‌​​​‌‌‌​​​‌‌‌​​​​​‌‌‌​‌​​​​​‌‌‌​​​‌‌‌​​​​​‌‌‌​​​​‌‌‌‌‌‌​​​‌‌‌​​​​​‌​‌​‌‌‌​​‌​​‌​​​​​​​‌​‌​​​​‌​​‌‌​‌​​‌​‌‌​‌​‌​​​‌​​​‌‌​​‌​‌​‌‌​​​​‌​‌‌‌​‌​​​‌‌​‌​​​​​‌​‌​​‌​​‌​​​​​​​‌​‌‌‌‌​​‌​​​​​​‌‌​‌‌‌‌​‌‌‌​​‌​​‌‌​‌​​‌​‌‌​​‌‌‌​‌‌​‌​​‌​‌‌​‌‌‌​​‌‌​​​​‌​‌‌​‌‌​​​​‌​​​​​​‌‌​​​‌‌​‌‌​‌‌‌‌​‌‌​​‌​​​‌‌​​‌​‌​​‌​‌‌​​​​‌​​​​​​‌‌​​​​‌​‌‌​‌‌​​​‌‌​‌‌​​​​‌​​​​​​‌‌‌​​‌​​‌‌​‌​​‌​‌‌​​‌‌‌​‌‌​‌​​​​‌‌‌​‌​​​‌‌‌​​‌‌​​‌​​​​​​‌‌‌​​‌​​‌‌​​‌​‌​‌‌‌​​‌‌​‌‌​​‌​‌​‌‌‌​​‌​​‌‌‌​‌‌​​‌‌​​‌​‌​‌‌​​‌​​​​‌​​​​​​​‌​‌‌‌‌​​‌​​​​​​‌​​‌​​​​‌​​​‌‌​​‌​​​‌‌‌​‌​‌​​​​​​‌​‌‌​‌​‌​‌​​‌‌​‌​​‌​​‌​‌​​​‌‌‌​​‌​‌‌​‌​​‌‌​​​‌⁠
   d491 テストモード（開発用, まえ 2026-12-26: 出走メンバーを好きに選べる・ネームドで走れる・CPUだけでも走る・各種ログ・瑞月も選べる）
   Development copy only (venueDevOn): the trial build leaves this file out (tools/build_trial.py).
   The six are put together with the 女王決定戦 rows (setsu.js setsuRows: QC profiles, 整備, ペラ, bodies), on a throw-away 節 that
   is never saved, and raced as an ordinary race. One race is ridden or watched; まとめて測る runs many out of sight.
   Every race — ridden, watched or measured — adds six lines to the same table (TM.log). */
const TM = {
  key: 'honorGP.tm.cfg', logKey: 'honorGP.tm.log', maxRaces: 400, maxReplays: 30,
  members: [
    ['mitsuki', '湖上 瑞月', 1], ['ayano', '北条 綾乃', 2], ['saki', '真壁 紗季', 3], ['haruka', '神崎 遥', 4], ['chihiro', '水城 千尋', 5], ['kai', '甲斐 クリス', 6], ['ueda', '上田 勝子', 7],
    ['rin', '早乙女 凛', 8], ['umi', '瀬戸内 羽美', 9], ['natsumi', '朝比奈 菜摘', 10], ['aoi', '藤堂 葵', 11], ['natsu', '宇城 夏水', 12], ['hayami', '宇城 速水']],
  // not on the screen (d506, まえ: カテゴリーは表示しない) — only the measuring scripts use these: 'c:<class>'
  plain: [['c:gp', 'GPクラス'], ['c:kinen', 'A1★記念'], ['c:TOP', 'A1★トップ'], ['c:A1', 'A1'], ['c:A2', 'A2'], ['c:B1', 'B1'], ['c:B2', 'B2']],
  cfg: { who: ['mitsuki', 'kai', 'ueda', 'umi', 'natsu', 'ayano'], me: 0, venue: 'suminoe', start: 'pit', wx: 'auto', motor: 'qc', day: 1, tilt: 'auto', n: 20, shuffle: true, keep: false },
  log: [], files: new Map(), run: null, race: 0 };
const tmOn = () => typeof venueDevOn === 'function' && venueDevOn();
const tmName = id => ([...TM.members, ...TM.plain].find(m => m[0] === id) || ['', id])[1];

// a member not in the six yet (a different one for each i)
const tmSpare = (who, i) => TM.members.filter(m => m[2] && !who.includes(m[0]))[i % 6][0];
// ---- the six riders → the rows the race engine takes
function tmRacer(who, i, player, cfg) {
  const nd = Object.values(QC.named).find(n => n.named === who) || (who === 'hayami' ? Object.values(GP.named).find(n => n.named === 'hayami') : null);
  const fx = QC.cast.find(c => c.id === who), rank = (TM.members.find(m => m[0] === who) || [])[2];
  const cls = who.startsWith('c:') ? who.slice(2) : 'TOP', base = ['gp', 'kinen'].includes(cls) ? 'TOP' : cls, sex = nd && nd.sex || 'f';
  const q = { id: i, name: nd ? nd.name : fx ? fx.name : player ? 'あなた' : tmName(who), cls: base, player, gp: !!nd || !!fx, gpRank: rank || 7, castId: fx ? fx.id : null, rankTag: rank || who.startsWith('c:') ? null : 'ゲスト', named: nd ? nd.named : null, qcNamed: !!nd, sex,
    height: nd ? nd.height : fx ? fx.height : player ? 160 : heightDraw(sex), temper: player ? 'normal' : fx ? fx.temper : who === 'mitsuki' ? 'aggr' : who === 'ueda' ? 'calm' : pickW([['calm', 3], ['normal', 5], ['aggr', 2]]),
    pref: who === 'kai' && !player ? 'in' : 'waku', runs: [], tilt: cfg.tilt === 'auto' ? (who === 'umi' ? 3 : -0.5) : +cfg.tilt, prop: 'bal' };
  q.weight = nd && nd.weight || (player ? SETSU.minWt[sex] : weightDraw(sex, q.height));
  q.skill = fx && !player ? JSON.parse(JSON.stringify(fx.skill)) : setsuSkillDraw(base, q.pref, player && !nd);
  q.motor = setsuMotorDraw(); q.boat = setsuBoatDraw();
  if (cfg.motor === 'qc') { const m = TM.deck.pop(); q.motorNo = m.no; q.motor = m.motor; }   // d504: one of the 12 machines of the 女王決定戦, never the same one twice in a race
  if (cfg.motor === 'even') {   // the same machine under all six: only the riders differ
    q.motor.cap = { low: 60, mid: 60, top: 60 }; q.motor.cur = { low: 50, mid: 50, top: 50 }; q.motor.ev = { low: 50, mid: 50, top: 50 }; q.motor.prop = { low: 0, mid: 0, top: 0 }; q.motor.stab = 100;
    q.boat = { turn: 50, ride: 50, drag: 50, m2: 33 }; q.motor.wake = 0; }
  for (let d = 1; d <= cfg.day; d++) qcSeibi(q, d);
  return q;
}
function tmEnv(cfg) {
  const V = venueOf(VENUE.id);
  if (cfg.wx === 'storm') return randomWaterEnv('storm');
  const e = envRace(V, envDay(V, 'winter', null), 11 + setsuRand(2));
  if (cfg.wx === 'calm') Object.assign(e, { wind: 0, wave: 0, rain: false, stab: false, laps: 3, flow: 0 });
  return envPhysics(V, e);
}
function tmRows(cfg, who, me) {
  TM.deck = setsuShuffle(qcMotorPool());
  const keep = setsu, racers = who.map((w, i) => tmRacer(w, i, me === i + 1, cfg));
  let rows;
  try {
    setsu = { v: 5, day: cfg.day, grade: 'qc', season: 'winter', venue: VENUE.id, night: true, envs: {}, racers, races: [], log: [] };
    rows = setsuRows(setsuRace(cfg.day, 12, 'テスト', racers.map(q => q.id), false), !!me);
  } finally { setsu = keep; }
  for (const r of rows) {
    const w = who[r.no - 1], q = racers[r.no - 1]; r.tmWho = w; r.player = r.no === me; delete r.sid;
    if (w === 'c:kinen' || (r.player && w.startsWith('c:') && w !== 'c:gp')) r.prof = w === 'c:kinen' ? { ...DRIVERS.find(d => d.kinen) } : profFor(q.cls, null);
    if (w === 'c:gp') r.prof = gpProf(); if (w === 'hayami') r.prof = { ...gpProf(), hayami: true, tag: 'ゲスト' };
    if (cfg.motor === 'even') { r.motor.wake = 0; r.propWake = 0; }
    if (VENUE.id !== 'suminoe') r.boatLivery = null;
  }
  return rows;
}
function tmStart(cfg, batch) {
  cfg = JSON.parse(JSON.stringify(cfg));
  if (cfg.venue !== VENUE.id && venueAllowed(cfg.venue)) setVenue(cfg.venue, false);
  const me = batch ? 0 : cfg.me, who = batch && cfg.shuffle ? setsuShuffle(cfg.who) : cfg.who.slice();
  if (me) { playerTilt = cfg.tilt === 'auto' ? (who[me - 1] === 'umi' ? 3 : -0.5) : +cfg.tilt; if ($('tiltSel')) $('tiltSel').value = String(playerTilt); }
  const rows = tmRows(cfg, who, me), env = tmEnv(cfg);
  if (cfg.start === 'pit') startEntry(me || null, 'race', { rows, env }); else startFixedRace(rows, me || null, { env });
  fleet.boats.forEach(r => { r.tmWho = who[r.no - 1]; });
  fleet.tm = { cfg, no: ++TM.race, s: {}, batch: !!batch, done: false };
  fleet.raceCfg = { tm: true, cfg };   // the result board's 保存する・次へ and やり直し go through this (race.js)
  refreshFleetUi();
}
// ---- every physics step (race.js fleetStep): what the table wants to know about the first turn
function tmTick() {
  const T = fleet.tm; if (!T || fleet.entry) return;
  for (const r of fleet.boats) {
    const s = T.s[r.no] || (T.s[r.no] = { slit: null, t0: null, min: null, max: 0, wake: 0, p1: null }), b = r.b, v = b.v * 3.6;
    if (r.st == null || r.out) continue;
    if (s.t0 == null) { s.t0 = time; s.slit = v; }
    const t = time - s.t0; if (v > s.max) s.max = v;
    if (t > 4 && t < 16) { if (s.min == null || v < s.min) s.min = v; s.wake = Math.max(s.wake, b.wakeBump || 0); }
    if (s.p1 == null && t >= 15) s.p1 = 1 + fleet.boats.filter(q => q !== r && !q.out && (q.prog || 0) > (r.prog || 0)).length;
  }
}
// ---- the race is decided (race.js resultShow, or the batch): six lines into the table
function tmCollect() {
  const f = fleet, T = f && f.tm; if (!T || T.done) return; T.done = true;
  const n1 = (x, d = 1) => x == null || !Number.isFinite(x) ? null : +x.toFixed(d), w = f.order[0], km = w ? kimarite() : '', e = waterEnv || {};
  let place = 0; const at = new Date().toISOString().slice(0, 19);
  for (const r of f.rank) {
    const s = T.s[r.no] || {}, mark = r.late || r.st != null && r.st > 1 ? 'L' : r.flying ? 'F' : r.out ? (r.out === '落水' ? '落' : '転') : r.dq ? '失' : '', wr = wakeResParts(r);
    TM.log.push({ race: T.no, at, ver: GAME_VER, venue: VENUE.id, waku: r.no, who: r.tmWho, name: tmName(r.tmWho), me: r.player ? 1 : 0, course: r.trait ? r.trait.course : null, st: n1(r.st, 3), slit: n1(s.slit), p1: s.p1,
      place: mark ? null : ++place, mark, km: r === w ? km : '', time: r.fin != null && !r.skipped && !r.dq ? n1(r.fin - f.raceStart, 2) : null, min1m: n1(s.min), vmax: n1(s.max), wake1m: n1(s.wake, 2), foul: r.fouls || 0,
      tilt: r.b.tilt, deashi: n1(r.motor.deashi, 3), nobi: n1(r.motor.nobi, 3), mawari: n1(r.motor.mid ?? r.motor.mawari, 3), wt: r.body ? r.body.weight : null, wakeRes: n1(wr.total), wind: e.wind ?? null, dir: e.dir || '', wave: e.wave ?? null, start: T.cfg.start, motor: T.cfg.motor, day: T.cfg.day });
  }
  const races = [...new Set(TM.log.map(x => x.race))];
  if (races.length > TM.maxRaces) { const cut = new Set(races.slice(0, races.length - TM.maxRaces)); TM.log = TM.log.filter(x => !cut.has(x.race)); for (const k of cut) TM.files.delete(k); }
  tmSave();
}
function tmSave() { try { localStorage.setItem(TM.key, JSON.stringify(TM.cfg)); } catch (e) {} try { localStorage.setItem(TM.logKey, JSON.stringify(TM.log)); } catch (e) {} }

// ---- まとめて測る: the races run out of sight, a slice at a time; between slices the page has no fleet, so nothing is drawn
async function tmBatch() {
  if (TM.run) return;
  const R = TM.run = { i: 0, n: clamp(Math.round(TM.cfg.n) || 1, 1, 200), stop: false, bad: 0 }, cfg = JSON.parse(JSON.stringify(TM.cfg)), keepLog = cfg.keep;
  if (fleet) quitFleet(); paused = true; tmDraw();
  const real = { toast, jkSay, resultShow, sfxHit, sfxCapsize, sfxWillie }, vl0 = vlOn, venue0 = VENUE.id;
  // the race's own screens and sounds are off only while a slice runs
  const quiet = fn => { toast = jkSay = resultShow = sfxHit = sfxCapsize = sfxWillie = () => {}; try { return fn(); } finally { ({ toast, jkSay, resultShow, sfxHit, sfxCapsize, sfxWillie } = real); } };
  const rest = () => new Promise(res => setTimeout(res, 0));
  try {
    for (; R.i < R.n && !R.stop; R.i++) {
      let F = null, left = 120 * 500, wEnv = null; const rec = keepLog && TM.files.size < TM.maxReplays;
      quiet(() => { vlOn = rec; tmStart(cfg, true); vlOn = vl0; if (!rec && VR) VR.discard(); });
      F = fleet; wEnv = waterEnv; fleet = null; $('clock').hidden = true;
      while (!F.resShown && left > 0 && !R.stop) {
        const until = performance.now() + 45; fleet = F; waterEnv = wEnv;
        quiet(() => { while (!F.resShown && left-- > 0 && performance.now() < until) fleetStep(1 / 120); });
        wEnv = waterEnv; fleet = null; tmProgress(); await rest();
      }
      if (R.stop) { if (VR) VR.discard(); break; }
      if (!F.resShown) { R.bad++; if (VR) VR.discard(); continue; }
      fleet = F; waterEnv = wEnv; tmCollect();
      if (rec && VR && VR.has()) { VR.refreshResults(); const file = await VR.file(null); if (file) TM.files.set(F.tm.no, file); }
      if (VR) VR.discard(); fleet = null; tmProgress(); if (R.i % 5 === 4) tmTable();
    }
  } catch (e) { console.warn('test batch', e); TM.msg = 'エラーで止まりました：' + e.message; }
  finally { ({ toast, jkSay, resultShow, sfxHit, sfxCapsize, sfxWillie } = real); vlOn = vl0; fleet = null; waterEnv = null; wake.length = 0; spray.length = 0; if (VENUE.id !== venue0) setVenue(venue0, false);
    if (!TM.msg) TM.msg = `${R.i}走 測りました${R.bad ? `（決着しなかった ${R.bad}走は除く）` : ''}`; TM.run = null; soloRestart(); paused = true; tmDraw(); }
}
function tmProgress() { const R = TM.run, e = $('tmMsg'); if (R && e) e.textContent = `測定中… ${R.i} / ${R.n}走`; }

// ---- the table
function tmStats(log) {
  const g = new Map(), pct = (a, b) => b ? Math.round(a / b * 100) + '%' : '—', avg = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : null;
  for (const x of log) { const k = x.name + (x.me ? '（自分）' : ''); if (!g.has(k)) g.set(k, []); g.get(k).push(x); }
  const by = [...g].map(([name, a]) => { const pl = a.map(x => x.place).filter(p => p != null), st = a.map(x => x.st).filter(s => s != null && Math.abs(s) < 1), f = n => pl.filter(p => p <= n).length, km = {};
    for (const x of a) if (x.km) km[x.km] = (km[x.km] || 0) + 1;
    return { name, n: a.length, w: f(1), win: pct(f(1), a.length), r2: pct(f(2), a.length), r3: pct(f(3), a.length), avg: avg(pl), st: avg(st), acc: a.filter(x => x.mark).length, km: Object.entries(km).sort((p, q) => q[1] - p[1]).map(p => p.join('')).join(' ') }; }).sort((a, b) => b.w / b.n - a.w / a.n || a.avg - b.avg);
  const co = [1, 2, 3, 4, 5, 6].map(c => { const a = log.filter(x => x.course === c); return pct(a.filter(x => x.place === 1).length, a.length); });
  return { by, co };
}
function tmTable() {
  const el = $('tmOut'); if (!el) return; const S = tmStats(TM.log), races = [...new Set(TM.log.map(x => x.race))].reverse();
  if (!races.length) { el.innerHTML = '<p style="font-size:13px;opacity:.8">まだ記録がありません。走る・観る・まとめて測るのどれでも、ここに貯まります。</p>'; return; }
  const f = (x, d) => x == null ? '—' : x.toFixed(d);
  el.innerHTML = `<p class="setsu-h">選手ごと（${races.length}走）</p><div class="tablewrap"><table class="race"><thead><tr><th>選手</th><th>走</th><th>1着</th><th>2連</th><th>3連</th><th>平均着</th><th>平均ST</th><th>事故</th><th>決まり手</th></tr></thead><tbody>`
    + S.by.map(b => `<tr><td>${setsuEscR(b.name)}</td><td>${b.n}</td><td>${b.win}</td><td>${b.r2}</td><td>${b.r3}</td><td>${f(b.avg, 2)}</td><td>${f(b.st, 3)}</td><td>${b.acc}</td><td>${b.km}</td></tr>`).join('') + '</tbody></table></div>'
    + `<p style="font-size:13px;opacity:.8">コース別1着率：${S.co.map((p, i) => `${i + 1}コース ${p}`).join('　')}。30走くらいだと1着率は±10%以上ぶれます。</p>`
    + `<p class="setsu-h">レースごと（新しい順${races.length > 30 ? '、30走まで表示' : ''}）</p><div class="tablewrap"><table class="race"><thead><tr><th>No.</th><th>着順（枠・選手・コース・ST）</th><th>決まり手</th><th>リプレイ</th></tr></thead><tbody>`
    + races.slice(0, 30).map(no => { const a = TM.log.filter(x => x.race === no), w = a.find(x => x.km); return `<tr><td>${no}</td><td style="white-space:normal">${a.map(x => `<b>${x.mark || x.place}</b> ${x.waku}${setsuEscR(x.name.split(' ').pop())}<small>(${x.course}c ${x.st == null ? '—' : x.st < 0 ? 'F' : '.' + String(Math.round(x.st * 100)).padStart(2, '0')})</small>`).join('　')}</td><td>${w ? w.km : '—'}</td><td>${TM.files.has(no) ? `<button class="btn ghost" data-play-race="${no}">再生</button> <button class="btn ghost" data-save-race="${no}">保存</button>` : '—'}</td></tr>`; }).join('') + '</tbody></table></div>';
}
const TM_COLS = [['race', 'レース'], ['at', '日時(UTC)'], ['ver', '版'], ['venue', '会場'], ['waku', '枠'], ['name', '選手'], ['me', '自分'], ['course', 'コース'], ['st', 'ST'], ['slit', 'スリット速度'], ['p1', '1M後の順位'], ['place', '着'], ['mark', '事故'], ['km', '決まり手'], ['time', 'タイム秒'],
  ['min1m', '1M最低速度'], ['vmax', '最高速度'], ['wake1m', '1M引き波の衝撃'], ['foul', '不良航法'], ['tilt', 'チルト'], ['deashi', '出足'], ['nobi', '伸び'], ['mawari', '回り足'], ['wt', '体重'], ['wakeRes', '引き波耐性'], ['wind', '風速'], ['dir', '風向'], ['wave', '波cm'], ['start', 'スタート'], ['motor', 'モーター'], ['day', '整備の日']];
const tmCsv = sep => [TM_COLS.map(c => c[1]).join(sep), ...TM.log.map(x => TM_COLS.map(c => x[c[0]] ?? '').join(sep))].join('\r\n');
function tmDownload(blob, name) { const u = URL.createObjectURL(blob), a = document.createElement('a'); a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000); tmSay(`保存しました：${name}`); }
const tmStamp = () => new Date().toISOString().replace(/[-:]/g, '').replace('T', '_').slice(0, 15);
function tmSay(t) { TM.msg = t; const e = $('tmMsg'); if (e) e.textContent = t; }

// ---- the screen
function tmDraw() {
  const c = TM.cfg, busy = !!TM.run;
  for (const s of document.querySelectorAll('#tmWho select')) s.value = c.who[+s.dataset.i];
  for (const [id, k] of [['tmMe', 'me'], ['tmVenue', 'venue'], ['tmStart', 'start'], ['tmWx', 'wx'], ['tmMotor', 'motor'], ['tmDay', 'day'], ['tmTilt', 'tilt'], ['tmN', 'n']]) $(id).value = String(c[k]);
  $('tmShuffle').checked = c.shuffle; $('tmKeep').checked = c.keep;
  $('tmGo').textContent = c.me ? `${c.me}号艇・${c.who[c.me - 1].startsWith('c:') ? '自分の選手（' + tmName(c.who[c.me - 1]) + '）' : tmName(c.who[c.me - 1])}で走る` : 'CPUだけで1レース観る';
  $('tmBatch').textContent = busy ? '止める' : `CPUだけで${c.n}走 まとめて測る`;
  for (const e of document.querySelectorAll('#tmBox select,#tmBox input,#tmGo,#tmClose,#tmBox [data-log]')) e.disabled = busy;
  $('tmTiltL').hidden = !c.me; $('tmMsg').textContent = TM.msg || ''; tmTable();
}
function tmOpen() { TM.msg = ''; for (const id of ['pmenu', 'raceSetup']) $(id).hidden = true; paused = true; $('tmBox').hidden = false; tmDraw(); }
function tmClose() { $('tmBox').hidden = true; TM.msg = ''; if (fleet) quitFleet(); soloRestart(); paused = true; menuRefresh(); $('pmenu').hidden = false; }
async function tmReplay(no) {
  const f = TM.files.get(no); if (!f) return;
  try { initAudio(); rpvStart(await rpvParse(f.blob)); } catch (e) { tmSay('再生できませんでした：' + e.message); }   // closing the replay brings this screen back (rpvClose)
}
if (typeof document !== 'undefined' && tmOn() && $('pmenu')) {
  try { const c = JSON.parse(localStorage.getItem(TM.key) || 'null'); if (c && Array.isArray(c.who) && c.who.length === 6 && c.who.every(w => [...TM.members, ...TM.plain].some(m => m[0] === w))) { c.who = c.who.map((w, i) => w.startsWith('c:') ? tmSpare(c.who, i) : w); Object.assign(TM.cfg, c); } } catch (e) {}
  if (!venueAllowed(TM.cfg.venue)) TM.cfg.venue = 'suminoe';
  try { const l = JSON.parse(localStorage.getItem(TM.logKey) || 'null'); if (Array.isArray(l)) { TM.log = l; TM.race = l.reduce((m, x) => Math.max(m, x.race || 0), 0); } } catch (e) {}
  const op = a => a.map(([v, t]) => `<option value="${v}">${t}</option>`).join(''), box = document.createElement('div');
  box.className = 'overlay'; box.id = 'tmBox'; box.hidden = true;
  box.innerHTML = `<div class="card" style="max-width:860px"><h1 style="font-size:22px"><small>開発用</small>テストモード</h1>
    <p style="margin:2px 0 8px;font-size:13px;opacity:.8">6艇を好きに組んで走る・観る・まとめて測る。特徴はクイーンズグランプリ（QG）と同じものが効きます。ここの結果は節間やランキングには残りません。</p>
    <div id="tmWho" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:6px">${[0, 1, 2, 3, 4, 5].map(i => `<label style="display:flex;align-items:center;gap:6px;min-width:0"><b style="background:${LANE_COL[i][0]};color:${LANE_COL[i][1]};border-radius:4px;padding:0 7px">${i + 1}</b><select data-i="${i}" aria-label="${i + 1}号艇" style="flex:1;min-width:0">${op(TM.members.map(m => [m[0], m[2] ? `${m[2]}位 ${m[1]}` : m[1]]))}</select></label>`).join('')}</div>
    <div id="tmOpt" style="display:flex;flex-wrap:wrap;gap:6px 14px;margin:10px 0">
      <label>自分が乗る枠 <select id="tmMe">${op([[0, 'なし（CPUだけ）'], ...[1, 2, 3, 4, 5, 6].map(n => [n, n + '号艇'])])}</select></label>
      <label id="tmTiltL">自分のチルト <select id="tmTilt">${op([['auto', '選手の標準'], ...SETSU.tilts.map(t => [t, t])])}</select></label>
      <label>会場 <select id="tmVenue">${op(VENUE_LIST.filter(venueAllowed).map(v => [v, VENUES_GEO[v].name]))}</select></label>
      <label>スタート <select id="tmStart">${op([['pit', 'ピット離れから'], ['fixed', 'ピット離れ省略・20秒前から']])}</select></label>
      <label>水面 <select id="tmWx">${op([['auto', 'おまかせ（冬）'], ['calm', '静水・無風'], ['storm', '荒天']])}</select></label>
      <label>モーター <select id="tmMotor">${op([['qc', 'QGの12機から抽選'], ['draw', '毎走 抽選（普通の開催）'], ['even', '全員同じ']])}</select></label>
      <label>何日目（整備の進み） <select id="tmDay">${op([[1, '3日目'], [2, '4日目'], [3, '5日目'], [4, '最終日']])}</select></label></div>
    <div class="row"><button class="btn" id="tmGo"></button></div>
    <div style="display:flex;flex-wrap:wrap;gap:6px 14px;align-items:center;margin:12px 0 4px"><label>測る回数 <select id="tmN">${op([5, 10, 20, 50, 100, 200].map(n => [n, n + '走']))}</select></label>
      <label><input type="checkbox" id="tmShuffle"> 毎走 枠をくじ引き</label><label><input type="checkbox" id="tmKeep"> リプレイも残す（${TM.maxReplays}走まで）</label><button class="btn alt" id="tmBatch"></button></div>
    <p id="tmMsg" role="status" style="min-height:1.4em;margin:4px 0;color:#ffd34d"></p>
    <div id="tmOut"></div>
    <div class="row" style="flex-wrap:wrap"><button class="btn ghost" data-log="csv">結果をCSV保存</button><button class="btn ghost" data-log="copy">結果をコピー</button><button class="btn ghost" data-log="clear">記録を消す</button><button class="btn ghost" id="tmClose">メニューへ戻る</button></div></div>`;
  document.body.appendChild(box);
  const bt = document.createElement('button'); bt.className = 'btn'; bt.id = 'pmTest'; bt.dataset.play = ''; bt.textContent = 'テストモード（開発用）'; $('pmRealGP').after(bt);
  bt.addEventListener('click', () => { if (fleet) quitFleet(); tmOpen(); });
  $('tmWho').addEventListener('change', e => { const i = +e.target.dataset.i, v = e.target.value;
    if (!v.startsWith('c:')) TM.cfg.who.forEach((w, j) => { if (j !== i && w === v) TM.cfg.who[j] = TM.cfg.who[i]; });   // one of each named rider: picked twice, the two 枠 swap
    TM.cfg.who[i] = v; if (new Set(TM.cfg.who.filter(w => !w.startsWith('c:'))).size !== TM.cfg.who.filter(w => !w.startsWith('c:')).length) TM.cfg.who = TM.cfg.who.map((w, j, a) => !w.startsWith('c:') && a.indexOf(w) !== j ? tmSpare(a, j) : w);
    tmSave(); tmDraw(); });
  for (const [id, k, num] of [['tmMe', 'me', 1], ['tmVenue', 'venue'], ['tmStart', 'start'], ['tmWx', 'wx'], ['tmMotor', 'motor'], ['tmDay', 'day', 1], ['tmTilt', 'tilt'], ['tmN', 'n', 1]]) $(id).addEventListener('change', e => { TM.cfg[k] = num ? +e.target.value : e.target.value; tmSave(); tmDraw(); });
  for (const [id, k] of [['tmShuffle', 'shuffle'], ['tmKeep', 'keep']]) $(id).addEventListener('change', e => { TM.cfg[k] = e.target.checked; tmSave(); });
  $('tmGo').addEventListener('click', () => { $('tmBox').hidden = true; paused = false; last = performance.now(); initAudio(); tmStart(TM.cfg); });
  $('tmBatch').addEventListener('click', () => { if (TM.run) TM.run.stop = true; else { TM.msg = ''; tmBatch(); } });
  $('tmClose').addEventListener('click', tmClose);
  box.addEventListener('click', async e => {
    const b = e.target.closest('button'); if (!b || TM.run) return; const d = b.dataset;
    if (d.playRace) tmReplay(+d.playRace);
    else if (d.saveRace) { const f = TM.files.get(+d.saveRace); if (f) tmDownload(f.blob, f.name); }
    else if (d.log === 'csv') TM.log.length ? tmDownload(new Blob(['\ufeff' + tmCsv(',')], { type: 'text/csv' }), `hfgp_test_${GAME_VER}_${tmStamp()}.csv`) : tmSay('まだ記録がありません');
    else if (d.log === 'copy') { try { await navigator.clipboard.writeText(tmCsv('\t')); tmSay('コピーしました（表計算に貼り付けられます）'); } catch (x) { tmSay('コピーできませんでした。CSV保存を使ってください'); } }
    else if (d.log === 'clear') askConfirm('テストモードの記録とリプレイを全部消しますか？', () => { TM.log = []; TM.files.clear(); TM.race = 0; tmSave(); tmDraw(); });
  });
}
