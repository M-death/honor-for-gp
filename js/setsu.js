//⁠​‌​​‌​​​​‌‌​‌‌‌‌​‌‌​‌‌‌​​‌‌​‌‌‌‌​‌‌‌​​‌​​​‌​​​​​​‌‌​​‌‌​​‌‌​‌‌‌‌​‌‌‌​​‌​​​‌​​​​​​‌​​​‌‌‌​‌​‌​​​​​​‌​​​​​‌‌‌​​‌‌​‌​‌‌​​‌‌‌​‌​​​‌​‌‌‌​​​‌‌‌​​​​​​‌‌​‌​‌‌‌​‌‌‌​​‌​‌‌​​‌​​​​‌​​‌​​​‌‌‌‌​​​‌‌‌​​​​​​‌‌​​‌​​‌‌‌‌‌​​​‌‌‌​​​​​​‌‌​​​​‌‌​‌‌‌​​​‌‌‌​​​​​​‌‌​‌​‌​‌‌​​‌​​​​​​​‌​‌‌‌‌​​‌​​​​​​​‌​‌​​​​‌‌​​​‌‌​​‌​‌​​‌​​‌​​​​​​​‌‌​​‌​​​‌‌​​​​​​‌‌​​‌​​​‌‌​‌‌​​​‌​​​​​‌‌‌​​​‌‌‌​​​​​‌​‌​‌​‌​​​‌‌‌​​​‌‌‌​​​​​‌‌‌​‌​​​​​‌‌‌​​​‌‌‌​​​​​‌‌‌​​​​‌‌‌‌‌‌​​​‌‌‌​​​​​‌​‌​‌‌‌​​‌​​‌​​​​​​​‌​‌​​​​‌​​‌‌​‌​​‌​‌‌​‌​‌​​​‌​​​‌‌​​‌​‌​‌‌​​​​‌​‌‌‌​‌​​​‌‌​‌​​​​​‌​‌​​‌​​‌​​​​​​​‌​‌‌‌‌​​‌​​​​​​‌‌​‌‌‌‌​‌‌‌​​‌​​‌‌​‌​​‌​‌‌​​‌‌‌​‌‌​‌​​‌​‌‌​‌‌‌​​‌‌​​​​‌​‌‌​‌‌​​​​‌​​​​​​‌‌​​​‌‌​‌‌​‌‌‌‌​‌‌​​‌​​​‌‌​​‌​‌​​‌​‌‌​​​​‌​​​​​​‌‌​​​​‌​‌‌​‌‌​​​‌‌​‌‌​​​​‌​​​​​​‌‌‌​​‌​​‌‌​‌​​‌​‌‌​​‌‌‌​‌‌​‌​​​​‌‌‌​‌​​​‌‌‌​​‌‌​​‌​​​​​​‌‌‌​​‌​​‌‌​​‌​‌​‌‌‌​​‌‌​‌‌​​‌​‌​‌‌‌​​‌​​‌‌‌​‌‌​​‌‌​​‌​‌​‌‌​​‌​​​​‌​​​​​​​‌​‌‌‌‌​​‌​​​​​​‌​​‌​​​​‌​​​‌‌​​‌​​​‌‌‌​‌​‌​​​​​​‌​‌‌​‌​‌​‌​​‌‌​‌​​‌​​‌​‌​​​‌‌‌​​‌​‌‌​‌​​‌‌​​​‌⁠ Honor for GP — 節間モード（前検・予選・優勝戦・モーター抽選・整備）
let askCb = null;
function askConfirm(msg, yes, no) { $('askMsg').textContent = msg; askCb = { yes, no }; $('askBox').hidden = false; }
function askClose(ok) { $('askBox').hidden = true; const c = askCb; askCb = null; if (orient.full && !document.fullscreenElement) lockLandscape(); if (c) (ok ? c.yes : c.no)?.(); }
if (typeof document !== 'undefined' && document.getElementById('askBox')) { $('askYes').addEventListener('click', () => askClose(true)); $('askNo').addEventListener('click', () => askClose(false)); }
let setsu = null;

const setsuRand = n => Math.floor(Math.random() * n);
function setsuShuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = setsuRand(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const setsuMe = () => setsu && setsu.racers.find(q => q.player);
// motor (0–100, 50 = average). 素性 (cap) is fixed when the motor is delivered — the casting decides it, no rider can
// change it; 整備 only draws it out. cur = what the last riders left it at. stab (0–100) = how evenly it runs race to race.
// Nobody sees these numbers: only 2連率 (rider skill mixed in) and the papers' rough 各足評価.
const setsuU = (a, b) => a + Math.random() * (b - a);
function setsuMotorDraw() {
  const base = clamp(50 + gauss() * 15, 3, 97);
  // 出足型 ↔ 伸び型. The really good ones are good everywhere: the lean and the spread shrink toward the top
  const even = 1 - 0.75 * clamp((base - 60) / 25, 0, 1), lean = gauss() * 6 * even;
  const cap = { low: base + lean + gauss() * 6 * even, mid: base + gauss() * 6 * even, top: base - lean + gauss() * 6 * even };
  for (const k in cap) cap[k] = clamp(base > 65 ? Math.max(cap[k], base - 6) : cap[k], 0, 100);
  const left = setsuU(3, 13);                                                  // how far below its 素性 the last riders left it
  const cur = { low: cap.low - left - setsuU(0, 3), mid: cap.mid - left - setsuU(0, 3), top: cap.top - left - setsuU(0, 3) };
  const stab = clamp(50 + gauss() * 20, 0, 100), dur = pickW([['hi', 3], ['mid', 5], ['lo', 2]]);
  const lvl = (cur.low + cur.mid + cur.top) / 3;
  const m2 = Math.round(clamp(33 + (lvl - 42) * 0.5 + (stab - 50) * 0.05 + gauss() * 5, 8, 62));   // the riders it had are in here too
  // the papers: what they make of each 足, from watching it — roughly right
  const ev = {}; for (const k of ['low', 'mid', 'top']) ev[k] = cur[k] + gauss() * 8 + (m2 - 33) * 0.3;
  // ペラ: it comes with the motor, hammered by whoever had it last (0–100 points added to each 足)
  const pl = gauss() * 3, prop = { low: clamp(pl + gauss() * 2.5, -8, 8), mid: clamp(gauss() * 2.5, -8, 8), top: clamp(-pl + gauss() * 2.5, -8, 8) };
  return { cap, cur, stab, dur, cond: 1, m2, ev, prop };
}
const setsuEv = (q, k) => q.motor.ev[k] + (((q.motor.prop || {})[k] || 0) - ((q.motor.prop0 || {})[k] || 0)) * 0.7 + (k === 'mid' && q.boat && !q.motor.real ? (q.boat.turn - 50) * 0.15 : 0);   // d443: a real motor's marks are the published ones (they already include its ペラ); only my own ペラ work moves them
const setsuEvMark = x => x >= 58 ? "◎" : x >= 47 ? "○" : x >= 35 ? "－" : x >= 25 ? "△" : "×";
// boat: ターンのかかり (grip), 乗り心地 (how it rides waves), 水面抵抗 — fixed, only the tilt is ours to change
// boat (0–100, hidden): ターンのかかり, 乗り心地, 水面抵抗. Nothing to adjust but the tilt; 2連率 only hints at it
function setsuBoatDraw() {
  const h = () => clamp(50 + gauss() * 16, 0, 100), turn = h(), ride = h(), drag = h();
  return { turn, ride, drag, m2: Math.round(clamp(33 + (turn - 50) * 0.18 + (drag - 50) * 0.08 + (ride - 50) * 0.04 + gauss() * 5, 12, 55)) };
}
// below the minimum you ride with the orange vest + weights (vest 0.5 kg, weights in 0.5 kg)
// 個人パラメータ (仮): start / turn / judge around the class anchor, one overall talent, and a 0–100 affinity per course.
// イン志向 riders like the inside, アウト志向 the outside (that's what makes an イン屋 / アウト屋); others have one pet course now and then
function setsuSkillDraw(cls, pref, player) {
  const a = (SKILL_ANCHOR.find(x => x[0] === cls) || ['B1', 42])[1];
  if (player) return { start: a, turn: a, judge: a, course: [50, 50, 50, 50, 50, 50] };
  const o = gauss() * 5, v = () => clamp(a + o + gauss() * 8, 5, 98);
  const course = [0, 1, 2, 3, 4, 5].map(() => clamp(50 + gauss() * 12, 5, 95));
  if (pref === 'in') { course[0] += 25; course[1] += 15; course[4] -= 15; course[5] -= 20; }
  else if (pref === 'out') { course[5] += 25; course[4] += 15; course[0] -= 20; course[1] -= 10; }
  else if (Math.random() < 0.35) course[setsuRand(6)] += 20;
  return { start: v(), turn: v(), judge: v(), course: course.map(x => Math.round(clamp(x, 5, 98))) };
}
const setsuBestCourse = q => { const c = q.skill && q.skill.course; if (!c) return null; const m = Math.max(...c); return m >= 66 ? c.indexOf(m) + 1 : null; };
const setsuSkillScore = (q, waku) => { const k = q.skill; if (!k) return SETSU.skill[q.cls] ?? 0; const ov = k.start * 0.3 + k.turn * 0.45 + k.judge * 0.25; return skillLerp(ov, c => SETSU.skill[c]) + (waku != null ? (k.course[waku] - 50) * 0.008 : 0); };
const setsuEffWt = q => Math.max(q.weight, SETSU.minWt[q.sex] || 52);
const setsuAdjWt = q => q.weight < (SETSU.minWt[q.sex] || 52) ? Math.ceil(((SETSU.minWt[q.sex] || 52) - q.weight) * 2) / 2 : 0;
function setsuNew(name, cls, grade = 'ippan', opt = {}) {
  if (grade === 'gp') return setsuNewGP(name, opt);   // d426 GPモード
  if (grade === 'gps') return setsuNewGP(name, { ...opt, series: true });
  if (grade === 'qc') return setsuNewQC(name, opt);   // d478 女子賞金王決定戦
  if (grade === 'qcs') return setsuNewQC(name, { ...opt, series: true });
  // d442 (まえ 2026-12-13): 節間の GPシリーズ = GPモードと同じ番組をシリーズ側で走る
  const sg = grade === 'sg';
  const racers = [], used = new Set(NAMED.map(n => n.name));   // d441: ネームド（羽美など）の名前は一般の選手に使わない
  const nm = sex => { const fi = SETSU_MEI.indexOf('美咲'), pool = sex === 'f' ? SETSU_MEI.slice(fi) : SETSU_MEI.slice(0, fi); for (;;) { const s = SETSU_SEI[setsuRand(SETSU_SEI.length)] + ' ' + pool[setsuRand(pool.length)]; if (!used.has(s)) { used.add(s); return s; } } };
  const add = (c, player) => { const sex = player ? (opt.sex || 'm') : Math.random() < 0.13 ? 'f' : 'm'; racers.push({ id: racers.length, name: player ? (name || 'あなた') : nm(sex), cls: c, player: !!player,
    sex, height: player && opt.height ? clamp(Math.round(+opt.height), 145, 185) : heightDraw(sex),
    temper: player ? 'normal' : pickW([['calm', 3], ['normal', 5], ['aggr', 2]]), pref: player ? 'waku' : pickW([['waku', 9], ['in', 0.6], ['out', 0.6]]),
    runs: [], excl: false, tilt: -0.5, prop: 'bal' }); const q = racers[racers.length - 1]; q.weight = player && opt.weight ? clamp(+opt.weight, 44, 62) : weightDraw(sex, q.height); q.skill = setsuSkillDraw(c, q.pref, player); };
  add(cls, true);
  // SG: the best in the country — all A1, with a handful of トップクラス
  for (const [c, n] of Object.entries(sg ? SETSU.clsSG : SETSU.cls)) for (let i = 0; i < n - (c === cls ? 1 : 0); i++) add(c, false);
  while (racers.length < 48) add(sg ? 'A1' : 'B1', false);
  // 前検: motor and boat lottery
  const nos = setsuShuffle([...Array(60).keys()].map(i => i + 11));
  const bnos = setsuShuffle([...Array(60).keys()].map(i => i + 11));
  // the venue's 60 motors; 2連率 order over the whole pool (★ = エース機, top 6 = 上位機)
  const pool = [...Array(60)].map(() => setsuMotorDraw());
  pool.map((m, i) => i).sort((a, b) => pool[b].m2 - pool[a].m2).forEach((i, r) => pool[i].rank = r + 1);
  racers.forEach((q, i) => { q.motorNo = nos[i]; q.motor = pool[nos[i] - 11]; q.boatNo = bnos[i]; q.boat = setsuBoatDraw(); });
  const season = opt.season || pickW([['spring', 1], ['summer', 1], ['autumn', 1], ['winter', 1]]);
  setsu = { v: 5, day: 0, grade, season, venue: 'standard', night: opt.night === 'mid' || opt.night === 'morning' ? opt.night : !!opt.night, envs: {}, racers, races: [], champ: null, log: [], watchAll: false };   // d288 night: ナイター開催
  if (sg) setsuPrelimsSG(); else setsuPrelims();
  setsuSave();
  return setsu;
}
// how many times each rider has had each 枠 so far, and an assignment of 6 riders to 枠 that spreads them
function setsuSeat(ids) {
  const cnt = id => setsu.racers[id].wakuCnt || (setsu.racers[id].wakuCnt = [0, 0, 0, 0, 0, 0]);
  let best = null, bestC = Infinity;
  const perm = (arr, k) => {
    if (k === arr.length) { const c = arr.reduce((s, id, w) => s + cnt(id)[w] * 10 + Math.random(), 0); if (c < bestC) { bestC = c; best = arr.slice(); } return; }
    for (let i = k; i < arr.length; i++) { [arr[k], arr[i]] = [arr[i], arr[k]]; perm(arr, k + 1); [arr[k], arr[i]] = [arr[i], arr[k]]; }
  };
  perm(ids.slice(), 0);
  best.forEach((id, w) => cnt(id)[w]++);
  return best;
}
function setsuRace(day, R, kind, ids, seat = true) { return { day, R, kind, entries: seat ? setsuSeat(ids) : ids, result: null, watch: false }; }
// fill races [r0..r1] (1-based) with the riders: first-half rides then second-half rides, 6 per race
function setsuFill(day, first, second, rFirst, rSecond, kind) {
  const out = [];
  const chunk = (ids, from) => { ids = setsuShuffle(ids); for (let i = 0; i < ids.length; i += 6) out.push(setsuRace(day, from + i / 6, kind(from + i / 6), ids.slice(i, i + 6))); };
  chunk(first, rFirst); chunk(second, rSecond);
  return out;
}
function setsuPrelims() {
  const ids = setsuShuffle(setsu.racers.map(q => q.id)), A = ids.slice(0, 24), Bg = ids.slice(24);
  for (let d = 1; d <= 4; d++) {
    const dbl = d % 2 ? A : Bg, sgl = setsuShuffle(d % 2 ? Bg : A);
    setsu.races.push(...setsuFill(d, [...dbl, ...sgl.slice(0, 12)], [...dbl, ...sgl.slice(12)], 1, 7, () => '予選'));
  }
}
// SG: day 1 ends with the ドリーム戦 (12R) — the six biggest names, 枠 by standing. It counts as a 予選 race.
// The dream riders ride only that on day 1; everyone still gets 6 予選 rides over the 4 days.
function setsuPrelimsSG() {
  const tops = setsu.racers.filter(q => q.cls === 'TOP'), dreamIds = setsuShuffle(tops.length >= 6 ? tops : setsu.racers.filter(q => q.cls === 'TOP' || q.cls === 'A1')).slice(0, 6).map(q => q.id);
  const rest = setsuShuffle(setsu.racers.map(q => q.id).filter(id => !dreamIds.includes(id)));   // 42
  const d1dbl = rest.slice(0, 24), d1sgl = rest.slice(24);                                      // 24 ride twice on day 1, 18 once
  setsu.races.push(...setsuFill(1, [...d1dbl, ...d1sgl.slice(0, 12)], [...d1dbl, ...d1sgl.slice(12)], 1, 7, () => '予選'));
  setsu.races.push(setsuRace(1, 12, 'ドリーム戦', dreamIds, false));
  // days 2–4: the day-1 doubles need 4 more rides (one double day), everyone else 5 (two double days)
  const four = setsuShuffle(d1dbl), five = setsuShuffle([...d1sgl, ...dreamIds]);
  for (let d = 2; d <= 4; d++) {
    const k = d - 2;
    const dbl = [...four.slice(k * 8, k * 8 + 8), ...five.filter((_, i) => i % 3 !== k)];       // 8 + 16 = 24 double riders
    const sgl = setsuShuffle(setsu.racers.map(q => q.id).filter(id => !dbl.includes(id)));      // 24
    setsu.races.push(...setsuFill(d, [...dbl, ...sgl.slice(0, 12)], [...dbl, ...sgl.slice(12)], 1, 7, () => '予選'));
  }
}
const setsuQualPts = q => q.runs.filter(x => x.kind === '予選' || x.kind === 'ドリーム戦');
function setsuRate(q) { const r = setsuQualPts(q); return r.length ? r.reduce((s, x) => s + x.pts, 0) / r.length : 0; }
function setsuStandings() {
  return setsu.racers.slice().sort((a, b) => (a.excl - b.excl) || (setsuRate(b) - setsuRate(a)) || (b.runs.filter(x => x.place === 1).length - a.runs.filter(x => x.place === 1).length) || (a.id - b.id));
}
function setsuBuildDay(d) {
  if (setsuIsQC()) return setsuBuildDayQC(d);
  if (setsuIsGP()) return setsuBuildDayGP(d);
  if (setsu.races.some(r => r.day === d)) return;
  if (d === 5) {
    const st = setsuStandings(), q18 = st.filter(q => !q.excl).slice(0, 18), rest = setsu.racers.filter(q => !q18.includes(q)).map(q => q.id);
    for (const [R, k] of [[12, 0], [11, 1], [10, 2]]) setsu.races.push(setsuRace(5, R, '準優勝戦', [0, 1, 2, 3, 4, 5].map(i => q18[i * 3 + k] && q18[i * 3 + k].id).filter(x => x != null), false));
    const two = setsuShuffle(rest).slice(0, 24);
    setsu.races.push(...setsuFill(5, rest, two, 1, 6, R => R >= 8 ? '特別選抜' : '一般戦'));
  } else if (d === 6) {
    const semis = setsu.races.filter(r => r.day === 5 && r.kind === '準優勝戦');
    const ok = id => !(setsu.racers[id].runs.find(x => x.day === 5 && x.kind === '準優勝戦' && (x.mark === 'F' || x.mark === 'L' || x.furyo)));   // d167: 不良航法 in the 準優 also keeps you out of the 優勝戦
    const firsts = [], seconds = [], thirds = [];
    for (const r of semis) { const o = (r.result ? r.result.order : []).filter(ok); if (o[0] != null) firsts.push(o[0]); if (o[1] != null) seconds.push(o[1]); if (o[2] != null) thirds.push(o[2]); }
    const byRate = a => a.sort((x, y) => setsuRate(setsu.racers[y]) - setsuRate(setsu.racers[x]));
    let fin = [...byRate(firsts), ...byRate(seconds)];
    for (const id of byRate(thirds)) if (fin.length < 6) fin.push(id);
    const restAll = setsu.racers.map(q => q.id).filter(id => !fin.includes(id));
    while (fin.length < 6) fin.push(restAll.pop());
    setsu.races.push(setsuRace(6, 12, '優勝戦', fin, false));
    const rest = setsu.racers.map(q => q.id).filter(id => !fin.includes(id));
    setsu.races.push(...setsuFill(6, rest, setsuShuffle(rest).slice(0, 24), 1, 8, R => R >= 10 ? '特別選抜' : '一般戦'));
  }
  setsu.races.sort((a, b) => a.day - b.day || a.R - b.R);
}
const setsuToday = () => setsu.races.filter(r => r.day === setsu.day).sort((a, b) => a.R - b.R);
const setsuHasMe = r => r.entries.includes(setsuMe().id);
// 各足 = motor + the prop on it (+ my own 仮 re-hammering toward 出足型/伸び型)
function setsuFeet(q) {
  const mo = q.motor, c = mo.cur, pr = mo.prop || { low: 0, mid: 0, top: 0 }, my = q.player ? (SETSU.props[q.prop] || SETSU.props.bal) : { low: 0, mid: 0, top: 0 };
  const ue = q.named === 'ueda' && typeof setsuIsQC === 'function' && setsuIsQC() ? QC_UEDA.prop : { low: 0, mid: 0, top: 0 };   // d483 上田のペラ
  return { low: c.low + pr.low + my.low + ue.low, mid: c.mid + pr.mid + my.mid + ue.mid, top: c.top + pr.top + my.top + ue.top };
}
// the machine as the engine sees it. noisy: this race's spread (安定性); env: today's water/air
function setsuMotor(q, env, noisy) {
  const mo = q.motor, bt = q.boat || { turn: 50, ride: 50, drag: 50 }, f = setsuFeet(q);
  const min = SETSU.minWt[q.sex] || 52, w = q.named === 'ueda' ? QC_UEDA_BODY.weight : q.named === 'kai' ? QC_KAI_BODY.weight : setsuEffWt(q);
  const T = env ? env.temp : 20;
  return { deashi: motorMul(f.low, 'low'), mid: motorMul(f.mid, 'mid'), nobi: motorMul(f.top, 'top'),
           powerK: mo.cond * (noisy ? 1 + gauss() * (0.002 + (100 - mo.stab) / 100 * 0.008) : 1),
           ...tempFeet(env),   // d400: by air density (physics.js TEMP); the race takes it from the day's water itself
           hullGrip: hullMul(bt.turn, 'turn'), hullRide: hullMul(bt.ride, 'ride'), hullDrag: hullMul(bt.drag, 'drag'),
           weightK: 1 - (w - min) * 0.003, weightGrip: 1 + (w - min) * 0.005 };
}
// ---- the water: per day (strong-wind days, three wind shifts) and per race (tide every 2 races, temperature by the clock)
// the setsu's water: the venue's weather model, one day at a time (cached so a reload shows the same day)
function setsuDayEnv(d) { const E = setsu.envs || (setsu.envs = {}); return E[d] || (E[d] = envDay(venueOf(setsu.venue), setsu.season, E[d - 1])); }
function setsuRaceEnv(race) { const e = race.env || (race.env = envRace(venueOf(setsu.venue), setsuDayEnv(race.day), race.R)); e.time = hourTxt(raceHourOf(venueOf(setsu.venue), race.R)); return e; }   // d258: the time follows the ナイター setting now
const setsuWaterEnv = e => envPhysics(venueOf(setsu && setsu.venue), e);
const setsuEnvTxt = e => envText(e);
// 登録番号 (d175, for the replay log): fixed for a rider through the 節 — made from the rider (a hash, no dice), unique in the 節
function setsuRegNos() {
  if (setsu.racers.every(q => q.regNo)) return;
  const used = new Set(setsu.racers.filter(q => q.regNo).map(q => q.regNo));
  for (const q of setsu.racers) {
    if (q.regNo) continue;
    let n = 3001 + strHash(`${q.name}|${q.sex}|${q.height}|${q.cls}`) % 2300;
    while (used.has(n)) n = n >= 5300 ? 3001 : n + 1;
    used.add(n); q.regNo = n;
  }
}
// what the replay log tells about a rider (d175, racer-profile-v1). Things the game doesn't have yet stay null
function setsuProfile(id) {
  setsuRegNos();
  const q = setsu.racers[id];
  return { racerId: q.regNo, name: q.name, nameKana: racerKana(q.name), branch: null, term: null, age: null,
           stats: { winRate: null, localWinRate: null, top2Rate: null, avgST: null, flying: null, late: null },
           motorNo: q.motorNo ?? null, boatNo: q.boatNo ?? null, motorTop2Rate: q.motor ? q.motor.m2 : null, boatTop2Rate: q.boat ? q.boat.m2 : null,
           series: q.runs.map(x => ({ day: x.day, R: x.R, kind: x.kind, waku: x.waku, place: x.place ?? null, mark: x.mark || null, st: x.st != null ? Math.round(x.st * 1000) / 1000 : null })) };
}
// 出走表 → the rows the race engine takes
function setsuRows(race, ride = false) {
  return race.entries.map((id, i) => {
    const q = setsu.racers[id];
    if (q.kikyo) return null;   // d446: 即日帰郷 — the lane stays empty
    return { no: i + 1, sid: id, name: q.name, prof: setsuProf(q), skill: q.player ? null : q.skill, pref: q.player ? 'waku' : q.pref,
             key: i + 1 + (q.pref === 'in' && !q.player ? -2.6 : q.pref === 'out' && !q.player ? 2.6 : 0) + Math.random() * 0.1,
             temper: q.temper, motor: setsuMotor(q, setsuRaceEnv(race), true), col: LANE_COL[i],
             body: { sex: q.sex, height: q.height || SETSU.body.ref, weight: q.weight, rideWt: setsuEffWt(q) },
             helmet: q.named && (GP.helmet[q.named] || (NAMED_BY(q.named) || {}).helmet) || null,
             boatLivery: setsuIsQC() ? 'naniwa_qc' : setsuIsGP() ? (q.gp ? 'omura_gp_gold' : 'omura_gp_silver') : null };   // d478: 女王決定戦はまえ作の naniwa_qc   // d452 (まえ 2026-12-14): GP組（賞金18位まで）は金、シリーズ組は銀   // d444 (まえ: 速水は専用ヘルメット): official helmet by the named rider
  }).map(r => { const q = r && setsu.racers[r.sid]; if (r && setsuIsQC()) r.holdV = true; if (q && q.named === 'umi' && NAMED_BY('umi') && !(ride && q.player)) namedRow(r, setsuIsQC() ? { ...NAMED_BY('umi'), prof: qcUmiProf(), ...(QC_UMI.on && QC_UMI.lowK != null ? { motorLowK: QC_UMI.lowK } : null) } : NAMED_BY('umi'), false); if (r && r.holdV && q && q.named === 'umi' && !q.player && QC_UMI.on) r.tiltLowK = QC_UMI.tiltLow; if (r && q && setsuIsQC()) r.prof = { ...r.prof, tag: qcRankJa(q) }; return r; }).filter(Boolean);   // d478: QCの羽美は本人の走り（引いてダッシュ）
}
// instant result: Plackett–Luce on course × skill × machine, with the odd フライング and 転覆
function setsuQuick(race, omakase) {
  const res = { order: [], marks: {}, st: {}, fouls: {}, quick: true };
  const pool = [], env = setsuRaceEnv(race), we = setsuWaterEnv(env);
  race.entries.forEach((id, i) => {
    const q = setsu.racers[id];
    if (q.kikyo) { res.marks[id] = '欠'; return; }   // d446: 即日帰郷 — not on the water
    const safe = q.player && omakase, m = setsuMotor(q, env, true);
    const prof = setsuProf(q);
    let st = Math.max(0.01, (safe ? 0.2 : prof.st + 0.04) + (Math.random() + Math.random() - 1) * (safe ? 0.05 : prof.stJit * 2 + 0.03));
    if (!safe && Math.random() < (SETSU.fly[q.cls] || 0.004)) { res.marks[id] = 'F'; res.st[id] = -(0.01 + Math.random() * 0.04); return; }
    res.st[id] = st;
    if (Math.random() < SETSU.acc * (safe ? 0.3 : 1) * (1 + env.wave / 5) * (env.stab ? 0.8 : 1) * (m.hullRide || 1)) { res.marks[id] = Math.random() < 0.5 ? '転' : '落'; return; }
    const dash = i >= 3, tn = dash ? 0.45 : 0.25;
    const mach = (m.deashi - 1) * (0.75 - tn) * 0.5 + (m.mid - 1) * (0.75 - tn) * 0.5 + (m.nobi - 1) * tn + (m.powerK - 1) * 0.6 + (m.weightK - 1) * 0.5 + (m.hullGrip - 1) * 0.25 + (m.weightGrip - 1) * 0.15;
    // wind: 向かい風 helps the dash (the in boat drifts), 追い風 the in
    const wind = we.wx * (i === 0 ? 0.035 : dash ? -0.03 : 0);
    const tl = q.player ? (q.tilt || 0) : 0;   // my tilt (CPU tilts are set on the water)
    const tilt = tl * (TILT.nobi * tn - TILT.deashi * (0.75 - tn)) - TILT.grip * Math.max(0, tl) * 0.25 - (tl >= 2 ? 0.006 * (tl - 1.5) * (1 + env.wave / 4) : 0);
    const s = setsuSkillScore(q, i) + (safe ? SETSU.omakase : 0) + SETSU.motorK * 1.6 * (mach + tilt) + wind - (st - 0.15) * 2;
    pool.push({ id, w: SETSU.courseW[i] * Math.exp(SETSU.skillK * s) });
  });
  while (pool.length) {
    let r = Math.random() * pool.reduce((a, p) => a + p.w, 0), k = 0;
    for (; k < pool.length - 1; k++) if ((r -= pool[k].w) < 0) break;
    res.order.push(pool[k].id); pool.splice(k, 1);
  }
  return res;
}
function setsuRecord(race, res) {
  race.result = res;
  race.entries.forEach((id, i) => {
    const q = setsu.racers[id], idx = res.order.indexOf(id), mark = res.marks[id] || null;
    const place = idx >= 0 ? idx + 1 : null;
    let pts = place ? ((setsuIsGP() && GP.pts[race.kind]) || SETSU.pts)[place - 1] : 0;   // d436: the GP トライアル have their own points
    const nm = !!(res.nm && res.nm[id] && (mark === '転' || mark === '落'));
    if (nm && setsuIsGP() && GP.nmPts[race.kind] != null) pts = GP.nmPts[race.kind];   // d440 (まえ 2026-12-12: 今回から選手責任外の事故は点数がつく): トライアル 1st 6点・2nd 3点
    if (res.fouls && res.fouls[id]) pts += SETSU.foulPts * res.fouls[id];
    const fr = res.furyo && res.furyo[id] || 0;
    if (fr) { pts += SETSU.furyoPts * fr; q.furyo = (q.furyo || 0) + fr; }
    if (mark === '失') pts += SETSU.dqPts;   // d167: 妨害失格 −15
    // d478 (まえ 2026-12-25 公式「クイーンズクライマックスのルール」の得点・減点表): トライアルの減点 — 待機行動違反 −3、選手責任の失格・欠場（転覆・落水）−2、
    // 責任外 +3、不良航法 −7、妨害失格・F・L −10（着順点のかわり）。除外の扱いは GP と同じ
    if (setsuIsQC() && race.kind === QC.trialKind) {
      pts = place ? GP.pts[race.kind][place - 1] : 0;
      if (nm) pts = GP.nmPts[race.kind];
      else if (mark === '転' || mark === '落' || mark === '欠' || mark === 'S') pts = -2;
      if (mark === '失' || mark === 'F' || mark === 'L') pts = -10;
      if (res.fouls && res.fouls[id]) pts += -3 * res.fouls[id];
      if (fr) pts += -7 * fr;
    }
    q.runs.push({ day: race.day, R: race.R, kind: race.kind, waku: i + 1, place, mark, nm: nm || undefined, pts, st: res.st[id], furyo: fr || 0, self: !!(q.player && res.self) });
    if (mark === 'F' || mark === 'L' || mark === '失' || (q.furyo || 0) >= 2) q.excl = true;
    // d446 (まえ 2026-12-14): the 2nd スタート事故 (F・出遅れ) of the 節 = 即日帰郷 — 欠場 for the rest of the 節
    if (mark === 'F' || mark === 'L') { q.stAcc = (q.stAcc || 0) + 1; if (q.stAcc >= 2) q.kikyo = true; }
    if (q.motor && q.motor.cond != null) q.motor.cond = Math.max(0.93, q.motor.cond - (SETSU.wear[q.motor.dur] || 0.004) - (mark === '転' || mark === '落' ? 0.015 : 0));
  });
  if ((race.kind === '優勝戦' || race.kind === (setsuIsGPS() ? 'シリーズ優勝戦' : gpFinalKind())) && res.order.length) setsu.champ = res.order[0];   // d442: GPシリーズ = the シリーズ優勝戦
  if (CHAMP_KINDS.includes(race.kind) && res.order.length) (setsu.titles || (setsu.titles = [])).push({ kind: race.kind, day: race.day, R: race.R, id: res.order[0], shown: false });
}
function setsuMyToast(race) {
  const me = setsuMe(), x = me.runs.find(r => r.day === race.day && r.R === race.R); if (!x) return;
  toast(`${race.R}R ${race.kind}`, x.mark ? `あなた ${x.mark}${x.nm ? `（選手責任外 ${x.pts}点）` : ''}` : `あなた ${x.place}着（${x.pts}点）`, x.place === 1 ? 'good' : x.mark ? 'bad' : 'info');
}
function setsuSave() { if (typeof CHAMP_SCREEN !== 'undefined' && CHAMP_SCREEN.preview) return; try { localStorage.setItem(SETSU.key, JSON.stringify(setsu)); } catch (e) {} }
function setsuLoad() { try { const s = JSON.parse(localStorage.getItem(SETSU.key) || 'null'); return s && s.v === 5 ? s : null; } catch (e) { return null; } }
function setsuClear() { try { localStorage.removeItem(SETSU.key); } catch (e) {} }

/* ---- 優勝画面 (d441, まえ 2026-12-13: 優勝画面は何か作るから出せる仕組みにしといて) ----
   優勝戦が終わると setsu.titles に積み、次に節間の画面を描く時に CHAMP_SCREEN.show(ctx, done) を1回だけ呼ぶ。
   本物の画面は別ファイル（例 js/champ.js を setsu.js の後に読む）で CHAMP_SCREEN.show を差し替える。終わったら done() を呼ぶ。
   ctx = { grade 'gp'|'sg'|'ippan', kind '優勝戦'|'グランプリ優勝戦'|'シリーズ優勝戦', isGP, day, R, venueId, venueName, season, night,
           champ: { name, cls, sex, height, weight, named, helmet, isPlayer, gpRank, motorNo, boatNo, lane, st },
           order: [{ name, lane, place, isPlayer, named }...], marks, me: { name, place, mark } }
   onlyPlayer: true = プレイヤーが優勝した時だけ出す（false にすると誰が勝っても出す）。 */
const CHAMP_KINDS = ['優勝戦', 'グランプリ優勝戦', 'シリーズ優勝戦', '女王決定戦'];
const CHAMP_SCREEN = { onlyPlayer: true, show: null };
function champCtx(t) {
  const race = setsu.races.find(r => r.day === t.day && r.R === t.R && r.kind === t.kind), res = race && race.result || { order: [], marks: {}, st: {} };
  const c = setsu.racers[t.id], me = setsuMe(), mr = me.runs.find(x => x.day === t.day && x.R === t.R);
  const nd = c.named ? (typeof NAMED_BY === 'function' && NAMED_BY(c.named)) : null;
  const lane = race ? race.entries.indexOf(c.id) + 1 : null;
  return { grade: setsu.grade, kind: t.kind, isGP: setsuIsGP(), day: t.day, R: t.R, venueId: setsu.venue, venueName: venueOf(setsu.venue).name, season: setsu.season, night: setsu.night,
    champ: { name: c.name, cls: c.cls, sex: c.sex, height: c.height, weight: c.weight, named: c.named || null, helmet: nd && nd.helmet || (c.named && GP.helmet[c.named]) || null,
      isPlayer: !!c.player, gpRank: c.gpRank || null, motorNo: c.motorNo, boatNo: c.boatNo, lane, st: res.st[c.id] },
    order: race ? race.entries.map((id, i) => { const q = setsu.racers[id], k = res.order.indexOf(id); return { name: q.name, lane: i + 1, place: k >= 0 ? k + 1 : null, mark: res.marks[id] || null, isPlayer: !!q.player, named: q.named || null }; }) : [],
    me: { name: me.name, place: mr ? mr.place : null, mark: mr ? mr.mark : null },
    runs: c.runs.map(x => ({ day: setsuDayJa(x.day).replace(/（.*$/, ''), kind: x.kind, waku: x.waku, st: x.st, place: x.place, mark: x.mark })) };   // d448: the 節 card
}
// d461 (まえ 2026-12-14: 自分が優勝しなくてもセレモニーに入ろう、スタッフロールは自分が優勝した時): in the GPモード the グランプリ優勝戦's
// ceremony comes whoever wins it; the end roll after it only for my own title (champEndRoll in champGP's finish)
const champAll = x => setsu && (setsu.grade === 'gp' || setsu.grade === 'qc') && !!CHAMP_SCREEN.art[x.kind];
const champWants = x => !CHAMP_SCREEN.onlyPlayer || CHAMP_SCREEN.preview || setsu.racers[x.id].player || champAll(x);
function champCheck() {
  const t = setsu && setsu.titles && setsu.titles.find(x => !x.shown && champWants(x));
  if (setsu && setsu.titles) for (const x of setsu.titles) if (!x.shown && x !== t && !champWants(x)) x.shown = true;
  if (!t || $('champScr')) return;
  t.shown = true; setsuSave();
  const ctx = champCtx(t), done = () => { const e = $('champScr'); if (e) e.remove(); if (CHAMP_SCREEN.preview) return champPreviewEnd(); setsuRender(); };
  if (typeof CHAMP_SCREEN.show === 'function') { try { CHAMP_SCREEN.show(ctx, done); return; } catch (e) { console.warn('champ screen', e); } }
  champPlaceholder(ctx, done);
}
// d447 (まえ 2026-12-14): the グランプリ優勝 screen — まえ's art (assets/champ_gp_2026.webp, phones the 1024 copy), the
// winner's name on the left under 「2026」. BGM: CHAMP_SCREEN.bgm (a bgm.json scene name) when the track exists
CHAMP_SCREEN.art = { 'グランプリ優勝戦': { pc: 'assets/champ_gp_2026.webp', phone: 'assets/champ_gp_2026_s.webp' },
  '女王決定戦': { pc: 'assets/champ_qc_queens.webp', phone: 'assets/champ_qc_queens_s.webp', win: { l: .212, t: .738, w: .228 }, veil: true } };   // d540 (まえ 2026-12-29: セレモニーは歴代女王の実名が並ぶので大会名も本当の名前で、ティアラを出す)。絵はまえの作（d561）。win = リプレイの窓（ブイと引き波を隠さない）、veil = 名前の後ろを暗くする。前の絵は tools/champ_qc
CHAMP_SCREEN.bgm = 'champ';
// d448 (まえ 2026-12-14: 3分近い曲ができた、間を持たせる → 歴代GP優勝者（本当の名前、敬意として）が縦に流れて最後に 2026 ユーザー名):
// the ceremony — ① the art + name ② my 節 card ③ the roll of every Grand Prix champion since 1986 (Star Wars style crawl)
// ④ 「TODAY <name>」 (まえ 2026-12-14: 2026年の本当の覇者が決まる頃なので 2026 は強調しない) ⑤ back to the art, OK. A (or a click) moves on at any point. My GP titles are kept (CHAMP_HALL) and join the roll.
// Roll checked 2026-12-14 against macour.jp/grandprix and daily.co.jp boatrace record/king (1990 = 高山秀則 per macour)
const GP_ROLL = [[1986, '彦坂 郁雄'], [1987, '安岐 真人'], [1988, '野中 和夫'], [1989, '福永 達夫'], [1990, '高山 秀則'], [1991, '松田 雅文'],
  [1992, '野中 和夫'], [1993, '野中 和夫'], [1994, '中道 善博'], [1995, '植木 通彦'], [1996, '植木 通彦'], [1997, '服部 幸男'], [1998, '太田 和美'],
  [1999, '松井 繁'], [2000, '市川 哲也'], [2001, '田中 信一郎'], [2002, '植木 通彦'], [2003, '田中 信一郎'], [2004, '田中 信一郎'], [2005, '辻 栄蔵'],
  [2006, '松井 繁'], [2007, '吉川 元浩'], [2008, '井口 佳典'], [2009, '松井 繁'], [2010, '中島 孝平'], [2011, '池田 浩二'], [2012, '山崎 智也'],
  [2013, '池田 浩二'], [2014, '茅原 悠紀'], [2015, '山崎 智也'], [2016, '瓜生 正義'], [2017, '桐生 順平'], [2018, '峰 竜太'], [2019, '石野 貴之'],
  [2020, '峰 竜太'], [2021, '瓜生 正義'], [2022, '白井 英治'], [2023, '石野 貴之'], [2024, '毒島 誠'], [2025, '桐生 順平']];
// d478 女子賞金王決定戦の歴代女王（本当の名前、敬意として）: 2026-12-25 boatrace-sp.jp 第15回QC特設「クイーンズクライマックスとは？」と kcbn.jp で照合
const QC_ROLL = [[2012, '三浦 永理'], [2013, '平山 智加'], [2014, '日高 逸子'], [2015, '川野 芽唯'], [2016, '松本 晶恵'], [2017, '遠藤 エミ'], [2018, '松本 晶恵'],
  [2019, '今井 美亜'], [2020, '平高 奈菜'], [2021, '田口 節子'], [2022, '田口 節子'], [2023, '浜田 亜理沙'], [2024, '遠藤 エミ'], [2025, '鎌倉 涼']];
// the ceremony's words per final: the roll, its heading, where my titles are kept
const CHAMP_EV = { 'グランプリ優勝戦': { roll: GP_ROLL, rollT: 'GRAND PRIX　歴代王者', hall: 'honorGP.gpChamps', rp: 'グランプリ優勝戦　リプレイ' },
  '女王決定戦': { roll: QC_ROLL, rollT: 'クイーンズクライマックス　歴代女王', hall: 'honorGP.qcChamps', rp: 'クイーンズクライマックス優勝戦　リプレイ' } };
const champEv = k => CHAMP_EV[k] || CHAMP_EV['グランプリ優勝戦'];
const CHAMP_HALL = { key: 'honorGP.gpChamps', year: 2026,
  load() { try { return JSON.parse(localStorage.getItem(this.key) || '[]'); } catch (e) { return []; } },
  add(name) { const a = this.load(); a.push({ y: this.year, name, at: Date.now() }); try { localStorage.setItem(this.key, JSON.stringify(a)); } catch (e) {} return a; } };
// d449 (まえ 2026-12-14): the ceremony is timed to まえ's track 「Champagne on the Podium」 (bgm/champ.mp3, 2:59): fanfare 0–14 s,
// quiet 14–26, build 26–54, full band 54–131, breakdown 131–161, last climax 161–173. Stages start at these seconds; A / a tap jumps
// to the next stage and the music jumps with it (the track follows the ceremony clock, CHAMP_SCREEN.music → input.js bgmWant)
CHAMP_SCREEN.time = { art: 14, card: 12, roll: 105, me: 30, end: 179 };   // ① art ② card ③ roll ④ TODAY ⑤ art + OK until end, then the replay
CHAMP_SCREEN.bgmRp = 'champRp';   // the end roll's track (bgm/champ_roll.mp3 「The Final Mark」)
// d449 (まえ 2026-12-14: リプレイは金メット画面の横に窓画面で流れる、歴代覇者や成績が流れる後ろで写される、モノクロで動く写真風):
// the 優勝戦's own log (vlog VR, kept past the result board for this, CHAMP_SCREEN.vr) plays all through the ceremony — a window
// on the art (①⑤), the whole screen behind the card, the roll and TODAY (②③④) — looping 1M → back straight → goal, in
// monochrome with grain, flicker and a vignette. Then (まえ: 祝福画面のあとに丸まるリプレイ、飛ばせる、優勝者を中心に) the whole
// race in colour with the 自動（中継風） camera on the winner (REC.hero). No log (recording off) = the ceremony alone
CHAMP_SCREEN.cuts = [['第1ターンマーク', -1.5, 4], ['バックストレート', 4, 13], ['ゴール', -5, 3]];   // [label, from, to]: 1M/back = s from the leader's 1M turn, ゴール = around the finish
CHAMP_SCREEN.win = { l: .045, t: .705, w: .27 };   // the window on the art, as parts of the art's box (lower left, under the name)
CHAMP_SCREEN.vr = null; CHAMP_SCREEN.clock = null;
// what the music should do now: undefined = no ceremony, null = silence, { key, pos }
CHAMP_SCREEN.music = () => {
  const C = CHAMP_SCREEN;
  if (C.rpPlay) return C.rpPlay.key ? { key: C.rpPlay.key, pos: C.rpPlay.pos() } : null;
  if (C.clock) return { key: C.bgm, pos: C.clock() };
  return undefined;
};
function champCuts(P) {
  const I = P.I; let tTurn = null, best = -1e9;
  for (const f of P.fr) { const t = f[0]; if (t <= 0) continue; if (t > 32) break;
    for (const v of f.slice(1)) if (v && v[I.x] > best) { best = v[I.x]; tTurn = t; } }   // the leader's deepest point at the 1st 1M = the turn
  if (tTurn == null) return [];
  const C = CHAMP_SCREEN.cuts, dec = P.decided != null ? P.decided : P.t1 - 3, out = [];
  out.push([C[0][0], Math.max(P.t0, C[0][1]), tTurn + C[0][2]]);
  out.push([C[1][0], tTurn + C[1][1], Math.min(tTurn + C[1][2], dec - 6)]);
  out.push([C[2][0], Math.max(dec + C[2][1], tTurn + 14), Math.min(P.t1, dec + C[2][2])]);
  return out.filter(c => c[2] - c[1] > 1.5);
}
// the replay under the ceremony: open(hero) → ctl { mode('win'|'full'), play(done) (the whole race in colour), close() } or null
async function champRpOpen(hero, box) {
  let f = null; try { f = CHAMP_SCREEN.vr ? await CHAMP_SCREEN.vr : null; } catch (e) {}
  if (!f || !f.blob || typeof rpvParse !== 'function') return null;
  let d; try { d = await rpvParse(f.blob); } catch (e) { return null; }
  const cuts = champCuts(rpvPrep(d)); if (!cuts.length) return null;
  if (!$('champRpCss')) { const s = document.createElement('style'); s.id = 'champRpCss';
    s.textContent = `body.champRp #cv,body.champRp #cv3d,body.champRp #lens3d,body.champRp #flare3d{transform:var(--crp,none)!important;transform-origin:0 0;z-index:var(--crpz,59)!important;opacity:var(--crpo,1);pointer-events:none!important;transition:transform 1.4s cubic-bezier(.3,.7,.2,1),opacity .9s}
      body.champRp.mono #cv,body.champRp.mono #cv3d,body.champRp.mono #lens3d,body.champRp.mono #flare3d{filter:grayscale(1) sepia(.22) contrast(1.15) brightness(1.08)}
      body.champRp.nt #cv,body.champRp.nt #cv3d,body.champRp.nt #lens3d,body.champRp.nt #flare3d,body.champRp.nt #champRpUi{transition:none!important}
      body.champRp #mini{display:none!important}
      #champRpUi{position:fixed;z-index:var(--crpz,59);pointer-events:none;overflow:hidden;opacity:var(--crpo,1);transition:left 1.4s cubic-bezier(.3,.7,.2,1),top 1.4s cubic-bezier(.3,.7,.2,1),width 1.4s cubic-bezier(.3,.7,.2,1),height 1.4s cubic-bezier(.3,.7,.2,1),opacity .9s,border-color 1s}
      #champRpUi>i{position:absolute;inset:0;display:block}
      #champRpUi .lab{position:absolute;left:3%;top:4%;color:#f3e6c4;font:700 13px/1.3 'Hiragino Mincho ProN','Yu Mincho',serif;letter-spacing:.25em;text-shadow:0 1px 3px #000;opacity:.9}
      #champScr.rp #cs2{background:radial-gradient(ellipse at 50% 40%,rgba(27,34,53,.5),rgba(5,7,13,.82) 72%)!important}
      #champScr.rp #cs3{background:rgba(0,0,0,.42)!important}
      #champScr.rp #cs4{background:radial-gradient(ellipse at 50% 50%,rgba(42,33,11,.45),rgba(0,0,0,.8) 65%)!important}`;
    document.head.appendChild(s); }
  // grain: a few frames of noise made once, swapped and shifted ~14 times a second
  const grain = []; for (let k = 0; k < 4; k++) { const c = document.createElement('canvas'); c.width = c.height = 160; const g = c.getContext('2d'), im = g.createImageData(160, 160);
    for (let i = 0; i < im.data.length; i += 4) { const v = Math.random() * 255 | 0; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255; } g.putImageData(im, 0, 0); grain.push(c.toDataURL()); }
  const ui = document.createElement('div'); ui.id = 'champRpUi';
  ui.innerHTML = `<i class="gr" style="mix-blend-mode:overlay;opacity:.32;background-size:160px 160px"></i><i class="fl" style="background:#000;opacity:0"></i>
    <i style="background:radial-gradient(ellipse at 50% 50%,transparent 52%,rgba(0,0,0,.62) 100%)"></i><i class="fr" style="border:2px solid rgba(255,215,120,.85);box-shadow:inset 0 0 18px rgba(0,0,0,.7)"></i><div class="lab"></div>`;
  document.body.appendChild(ui);
  const gr = ui.querySelector('.gr'), fl = ui.querySelector('.fl'), fr = ui.querySelector('.fr'), lab = ui.querySelector('.lab'), B = document.body, st = B.style;
  st.setProperty('--crpo', '0'); B.classList.add('rpvrec', 'champRp', 'mono');
  REC.hero = hero || null; rpvStart(d);
  const has3 = window.View3D && !View3D.error;
  if (has3) { rpvDisp(true); rpvCamSet('v3:direct'); } else { if (hero) fleet.focus = hero; rpvCamSet('follow'); }
  let k = -1, mode = null, closed = false, zT = 0, play = null;
  const cut = () => { k = (k + 1) % cuts.length; RPV.t = cuts[k][1]; RPV.rate = 1; REC.dir = null; lab.textContent = cuts[k][0]; };
  const rect = () => { const r = box.getBoundingClientRect(), W = (CHAMP_SCREEN.art[CHAMP_SCREEN.kind] || {}).win || CHAMP_SCREEN.win, w = r.width * W.w, s = w / innerWidth;
    return { x: r.left + r.width * W.l, y: r.top + r.height * W.t, w, h: innerHeight * s, s }; };
  let gi = 0, last = 0;
  const tick = now => { if (closed) return; if (!RPV.on) return ctl.close();
    if (now - last > 70) { last = now; gr.style.backgroundImage = `url(${grain[gi++ % grain.length]})`; gr.style.backgroundPosition = `${Math.random() * 160 | 0}px ${Math.random() * 160 | 0}px`;
      if (!play) fl.style.opacity = (Math.random() < .12 ? .1 + Math.random() * .12 : Math.random() * .05).toFixed(3); }
    try { const g = [...(navigator.getGamepads() || [])].find(x => x && x.connected); if (g) RPV.padPrev = g.buttons.map(b => b.pressed); } catch (e) {}   // the replay's own pad keys stay quiet
    if (play) { if (RPV.t >= play.t1 - .02) { if (play.from != null) { RPV.t = play.from; REC.dir = null; } else { RPV.t = play.t1 - .02; RPV.play = false; } } else RPV.play = true; }   // the end: hold the last frame
    else { RPV.play = true; if (k < 0 || RPV.t >= cuts[k][2]) cut(); }
    requestAnimationFrame(tick); };
  const ctl = {
    mode(m) {
      if (closed || m === mode) return; const was = mode; mode = m; clearTimeout(zT);
      if (m === 'win') { const r = rect();
        gr.style.opacity = '.2'; lab.style.opacity = '.9';
        st.setProperty('--crp', `translate(${r.x}px,${r.y}px) scale(${r.s})`); Object.assign(ui.style, { left: r.x + 'px', top: r.y + 'px', width: r.w + 'px', height: r.h + 'px' }); fr.style.borderColor = 'rgba(255,215,120,.85)';
        if (was === 'full') zT = setTimeout(() => st.setProperty('--crpz', '61'), 1400); else st.setProperty('--crpz', '61'); }
      else { gr.style.opacity = '.3'; lab.style.opacity = '0'; st.setProperty('--crpz', '59'); st.setProperty('--crp', 'none'); Object.assign(ui.style, { left: '0px', top: '0px', width: innerWidth + 'px', height: innerHeight + 'px' }); fr.style.borderColor = 'transparent'; }
      if (!was) { B.classList.add('nt'); requestAnimationFrame(() => requestAnimationFrame(() => { B.classList.remove('nt'); st.setProperty('--crpo', '1'); })); }   // the first place: no slide
    },
    get mode_() { return mode; },
    // after the ceremony: the whole race in colour under the end roll, the camera on the winner; holds the last frame
    play(loop) {   // loop (d542): start again from just before the slit instead of holding the last frame
      if (closed) return;
      B.classList.remove('mono'); st.setProperty('--crp', 'none'); st.setProperty('--crpz', '59'); clearTimeout(zT);
      Object.assign(ui.style, { transition: 'none', left: '0px', top: '0px', width: innerWidth + 'px', height: innerHeight + 'px' });
      for (const e of ui.querySelectorAll('i')) e.style.display = 'none';
      lab.style.cssText = "left:3%;top:4%;font-size:min(1.8vw,3vh);color:#ffe3a0;opacity:.85";
      lab.textContent = champEv(CHAMP_SCREEN.kind).rp;
      const P = RPV.P; RPV.t = P.t0; RPV.rate = 1; REC.dir = null; if (!has3 && hero) fleet.focus = hero;
      play = { t1: P.t1, from: loop ? Math.max(P.t0, -1.5) : null };
    },
    close() {
      if (closed) return; closed = true; clearTimeout(zT);
      play = null;
      ui.remove(); if (RPV.on) rpvClose(); REC.hero = null;
      B.classList.remove('rpvrec', 'champRp', 'mono', 'nt'); for (const v of ['--crp', '--crpz', '--crpo']) st.removeProperty(v);
    } };
  requestAnimationFrame(tick);
  return ctl;
}
// d449 (まえ 2026-12-14: セレモニー後はスタッフロール（リプレイ付き）、スタッフがいないので制作履歴、最後に「鋭意開発中！」、曲は The Final Mark):
// the credits crawl up the right side over the colour replay, timed to bgm/champ_roll.mp3 (2:32: soft intro to ~30 s, full to ~144 s,
// fade at ~150 s). Lines are [kind, text, (date)]: h = heading, n = name, d = a date in the history, s = a gap. Edit freely
CHAMP_SCREEN.roll = { dur: 152, from: 3, crawl: 133, last: 139 };   // s on the track: the crawl starts, takes, 「鋭意開発中！」 comes up, the end
const CHAMP_CREDITS = [   // まえ 2026-12-14: 役割ごとに、使ったAIの名前も正直に
  ['t', 'HONOR FOR GP'], ['n', '波の向こうに'], ['s'],
  ['h', '企画・ゲームデザイン'], ['n', 'エムデス'],
  ['h', 'キャラクター・イラスト'], ['n', 'ChatGPT'],
  ['h', '操作説明マンガ'], ['n', '原案　エムデス'], ['n', '作画　ChatGPT'],
  ['h', '優勝画面イラスト'], ['n', 'ChatGPT'],
  ['h', '音楽'], ['n', 'Gemini'],
  ['h', '3Dモデル'], ['n', 'Tripo'], ['n', 'ChatGPT'], ['n', 'Claude'],
  ['h', 'ヘルメットデザイン'], ['n', '原型　ChatGPT'], ['n', 'デザイン　Claude'], ['n', '監修　エムデス'],
  ['h', 'プログラム'], ['n', 'Claude'],
  ['h', 'テストプレイ'], ['n', '遊んでくれた全国のレーサー'], ['n', 'エムデス'], ['n', 'Claude'], ['s'],
  ['h', '総監修'], ['n', 'エムデス'], ['s'],
  ['h', '制作履歴'],
  ['d', '10.17', '実況・荒天・決まり手・レース結果'], ['d', '10.18', '引き波と2番手以降の競り'], ['d', '10.24', 'レーサーの体格（身長・体重）'],
  ['d', '11.05', '練習コースと「なにわ競艇場」'], ['d', '11.11', '3D表示'], ['d', '11.16', 'タイムアタックとランキング'],
  ['d', '11.20', '新しいボートとレーサーのモデル'], ['d', '11.23', '体験版 公開'], ['d', '11.27', '瀬戸内 羽美'], ['d', '11.28', 'ヘルメットデザイン'],
  ['d', '11.29', '中継風リプレイカメラ'], ['d', '12.02', '王村競艇場'], ['d', '12.08', 'GRAND PRIX モード・枠番抽選'], ['d', '12.12', '宇城 速水'],
  ['d', '12.14', '優勝セレモニー'], ['s'],
  ['h', 'SPECIAL THANKS'], ['n', '全国のボートレーサーの皆さん'], ['n', 'そして、あなた']];
function champEndRoll(withRp, done) {
  const R = CHAMP_SCREEN.roll, esc = setsuEsc, t0 = performance.now(), el = () => (performance.now() - t0) / 1000;
  const gold = "color:#ffe3a0;text-shadow:0 0 10px rgba(255,190,60,.45),0 2px 4px #000;font-family:'Hiragino Mincho ProN','Yu Mincho',serif";
  const e = document.createElement('div'); e.id = 'champEnd';
  e.style.cssText = `position:fixed;inset:0;z-index:62;overflow:hidden;cursor:pointer;${withRp ? '' : 'background:#000;'}`;
  const line = ([k, a, b]) => k === 's' ? '<div style="height:3.2em"></div>' : k === 't' ? `<div style="font-size:1.9em;letter-spacing:.25em;font-weight:700">${esc(a)}</div>`
    : k === 'h' ? `<div style="font-size:.78em;letter-spacing:.3em;opacity:.7;margin-top:1.6em">${esc(a)}</div>` : k === 'n' ? `<div style="font-size:1.15em;letter-spacing:.12em">${esc(a)}</div>`
    : `<div style="font-size:.95em;margin-top:.35em"><span style="opacity:.65;margin-right:1em;font-variant-numeric:tabular-nums">2026.${esc(a)}</span>${esc(b)}</div>`;
  e.innerHTML = `<div style="position:absolute;top:0;bottom:0;right:0;width:46%;background:linear-gradient(to right,transparent,rgba(0,0,0,.6) 32%)">
      <div style="position:absolute;inset:0;overflow:hidden;-webkit-mask-image:linear-gradient(to bottom,transparent,#000 12%,#000 88%,transparent);mask-image:linear-gradient(to bottom,transparent,#000 12%,#000 88%,transparent)">
        <div id="ceCrawl" style="position:absolute;left:0;right:0;top:100%;text-align:center;${gold};font-size:min(2.1vw,3.7vh);line-height:1.55">${CHAMP_CREDITS.map(line).join('')}</div></div></div>
    <div id="ceLast" style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;background:rgba(0,0,0,.55);opacity:0;transition:opacity 2s;${gold}">
      <div style="font-size:min(2vw,3.4vh);letter-spacing:.3em;opacity:.8">HONOR FOR GP　波の向こうに</div>
      <div style="font-size:min(7vw,12vh);font-weight:700;letter-spacing:.15em;margin-top:.3em">鋭意開発中！</div></div>
    <div style="position:absolute;right:2%;bottom:3%;color:#fff;opacity:.5;font:600 12px/1 system-ui,sans-serif;text-shadow:0 1px 3px #000">Ⓐ／タップでスキップ</div>`;
  document.body.appendChild(e);
  const crawl = e.querySelector('#ceCrawl'), last = e.querySelector('#ceLast');
  CHAMP_SCREEN.rpPlay = { key: CHAMP_SCREEN.bgmRp, pos: el };
  let over = false, padPrev = true, lastOn = false;
  const end = () => { if (over) return; over = true; CHAMP_SCREEN.rpPlay = null; e.style.transition = 'opacity .8s'; e.style.opacity = 0; setTimeout(() => { e.remove(); done(); }, withRp ? 50 : 800); };
  e.addEventListener('click', end);
  const tick = () => { if (over) return; const t = el();
    const H = crawl.offsetHeight, vh = crawl.parentNode.offsetHeight, k = Math.min(1, Math.max(0, (t - R.from) / R.crawl));
    crawl.style.transform = `translateY(${-k * (H + vh)}px)`;   // from below the screen to off the top
    if (!lastOn && t >= R.last) { lastOn = true; last.style.opacity = 1; }
    if (t >= R.dur) return end();
    try { const g = [...(navigator.getGamepads() || [])].find(x => x && x.connected), a = !!(g && g.buttons[0] && g.buttons[0].pressed); if (a && !padPrev) return end(); padPrev = a; } catch (x) {}
    requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
}
// d449 (まえ 2026-12-14: 優勝しなくても見れないかな？): 開発版だけの「優勝セレモニー試写」 — a throwaway GP (nothing saved, the real
// save is left alone) run straight to the グランプリ優勝戦, the final raced by CPUs at full speed, then whoever won gets the ceremony
// and the end roll as if it were the player. Then back to the menu
function champPreview(who) {   // who (d542): a key of QC_ENDING.rank = the QG ending as her
  if (CHAMP_SCREEN.preview || typeof setsuNew !== 'function') return;
  if (fleet) quitFleet();
  const qc = typeof who === 'string', fk = qc ? '女王決定戦' : 'グランプリ優勝戦'; CHAMP_SCREEN.preview = qc ? { who } : true; initAudio();
  $('pmenu').hidden = true; paused = true;
  toast('優勝セレモニー試写', fk + 'を走らせています…', 'info');
  setTimeout(() => {
    try {
      const sv = setsuLoad(), svMe = sv && sv.racers && sv.racers.find(q => q.player);   // d450 (まえ: 試写ってなに？): the player's own name, not 「試写」
      const nm = (svMe && svMe.name) || ($('setsuName') && $('setsuName').value.trim().slice(0, 12)) || 'YOU'; let f = null;
      for (let k = 0; k < (qc ? 40 : 1); k++) {   // QG: until she is in the final
        if (qc) setsuNew(nm, 'TOP', 'qc', { gpRank: QC_ENDING.rank[who], sex: 'f' }); else setsuNew(nm, 'TOP', 'gp', { gpRank: 1 });
        while (setsu.day < setsuDays()) { if (setsu.day > 0) for (const r of setsuToday()) if (!r.result) setsuRecord(r, setsuQuick(r, false)); setsuNextDay(); }
        f = setsuToday().find(r => r.kind === fk); if (f && setsuHasMe(f)) break;
      }
      for (const r of setsuToday()) if (!r.result && r.kind !== fk) setsuRecord(r, setsuQuick(r, false));
      for (const e of document.querySelectorAll('#gpDraw3d')) e.remove();
      if (!f) throw new Error('no final');
      setsuRun(f, false); paused = true;
      const step = () => {   // the race, faster than real time, a slice per frame (the picture keeps moving)
        if (!CHAMP_SCREEN.preview) return;
        for (let k = 0; k < 240 && fleet && fleet.setsu && !fleet.resShown; k++) fleetStep(1 / 120);
        if (fleet && fleet.setsu && !fleet.resShown) return requestAnimationFrame(step);
        if (typeof resNext === 'function' && !$('resBox').hidden) resNext(); else if (fleet && fleet.setsu) setsuRaceDone();
      };
      requestAnimationFrame(step);
    } catch (e) { console.warn('champ preview', e); champPreviewEnd(); }
  }, 50);
}
function champPreviewEnd() {
  CHAMP_SCREEN.preview = false; champRpDrop();
  if (fleet) { fleet = null; waterEnv = null; refreshFleetUi(); }
  setsu = null; setsuHide(); $('resBox').hidden = true; $('pmenu').hidden = false; paused = true;
}
// drop the kept 優勝戦 log
function champRpDrop() { if (CHAMP_SCREEN.vr) { CHAMP_SCREEN.vr = null; try { VR.discard(); } catch (e) {} } }
CHAMP_SCREEN.show = (ctx, done) => {
  const art = CHAMP_SCREEN.art[ctx.kind]; if (!art) { if (!(setsu.titles || []).some(x => !x.shown && CHAMP_SCREEN.art[x.kind])) champRpDrop(); return champPlaceholder(ctx, done); }
  const EV = champEv(ctx.kind); CHAMP_SCREEN.kind = ctx.kind; CHAMP_HALL.key = EV.hall;
  const T = CHAMP_SCREEN.time, small = typeof isPhone === 'function' ? isPhone() : innerWidth < 900, esc = setsuEsc;
  const hall = ctx.champ.isPlayer ? CHAMP_HALL.add(ctx.champ.name) : CHAMP_HALL.load(), mine = hall.filter(h => h.name === ctx.champ.name).length;
  const gold = 'color:#ffe3a0;text-shadow:0 0 12px rgba(255,190,60,.5),0 2px 4px #000;font-family:&quot;Hiragino Mincho ProN&quot;,&quot;Yu Mincho&quot;,serif';
  const d = document.createElement('div'); d.id = 'champScr';
  d.style.cssText = 'position:fixed;inset:0;z-index:60;background:#000;overflow:hidden;cursor:pointer;transition:opacity .6s';
  d.innerHTML = `<style>#champScr .st{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;opacity:0;transition:opacity 1s;pointer-events:none}
    #champScr .st.on{opacity:1}#champScr table{border-collapse:collapse;margin:0 auto}#champScr td,#champScr th{padding:.25em .9em;border-bottom:1px solid rgba(255,215,120,.25)}
    #champScr #cs2{background:radial-gradient(ellipse at 50% 40%,#1b2235,#05070d 70%)}#champScr #cs3{background:#000}#champScr #cs4{background:radial-gradient(ellipse at 50% 50%,#2a210b,#000 65%)}
    @keyframes champRoll{from{transform:translateY(0)}to{transform:translateY(-100%)}}</style>
    <div class="st on" id="cs1"><div id="champBox" style="position:relative;width:min(100vw,177.7vh);aspect-ratio:1672/941;transform:scale(1.06);transition:transform 3s cubic-bezier(.2,.7,.2,1)">
      <img src="${small ? art.phone : art.pc}" alt="" style="position:absolute;inset:0;width:100%;height:100%;display:block">
      <div id="champName" style="position:absolute;left:6%;width:42%;top:${art.veil ? 51.5 : 53}%;${art.veil ? 'padding:1.2% 0;background:radial-gradient(ellipse 50% 58% at 50% 50%,rgba(0,4,20,.8) 35%,rgba(0,4,20,.45) 70%,transparent);' : ''}text-align:center;opacity:0;transform:translateY(12px);transition:opacity .9s,transform .9s;${gold}">
        <div style="font-size:min(4.6vw,8.2vh);font-weight:700;letter-spacing:.12em">${esc(ctx.champ.name)}</div>
        <div style="font-size:min(1.6vw,2.8vh);margin-top:.6em;letter-spacing:.2em;opacity:.85">${esc(ctx.venueName)}　${ctx.champ.lane ? ctx.champ.lane + '号艇' : ''}${mine > 1 ? `　${mine}度目の戴冠` : ''}</div></div></div></div>
    <div class="st" id="cs2"><div style="${gold};text-align:center;font-size:min(2.8vw,4.6vh)">
      <div style="font-size:1.5em;letter-spacing:.3em;margin-bottom:.8em">${esc(ctx.champ.name)}　栄光への道</div>
      <div style="font-size:.8em;opacity:.8;margin-bottom:.8em">${setsu && setsu.realFinal ? "第41回グランプリ優勝戦（実際の出走メンバーで再現）" : `賞金${ctx.champ.gpRank || "—"}位から出場`}</div>
      <table><thead><tr><th></th><th>レース</th><th>枠</th><th>ST</th><th>着</th></tr></thead><tbody>${(ctx.runs || []).map(x => `<tr><td>${esc(x.day)}</td><td>${esc(x.kind)}</td><td>${x.waku}</td><td>${x.st == null ? '' : x.st < 0 ? 'F' : x.st.toFixed(2).replace(/^0/, '')}</td><td style="font-weight:700;${x.place === 1 ? 'color:#ffd34d' : ''}">${x.mark || x.place || ''}</td></tr>`).join('')}</tbody></table></div></div>
    <div class="st" id="cs3" style="perspective:min(90vh,800px)">
      <div style="position:absolute;top:6%;left:0;right:0;text-align:center;${gold};font-size:min(2.6vw,4.4vh);letter-spacing:${EV.rollT.length > 16 ? '.18em' : '.4em'};z-index:2">${EV.rollT}</div>
      <div style="position:absolute;left:50%;bottom:0;width:min(84vw,1100px);height:130%;transform:translateX(-50%) rotateX(24deg);transform-origin:50% 100%;overflow:hidden;-webkit-mask-image:linear-gradient(to top,#000 55%,transparent 92%);mask-image:linear-gradient(to top,#000 55%,transparent 92%)">
        <div id="champRoll" style="position:absolute;left:0;right:0;top:100%;text-align:center;${gold};font-size:min(7.5vw,12vh);line-height:1.9">
          <div style="display:inline-grid;grid-template-columns:auto auto;column-gap:1.2em;text-align:left">${EV.roll.map(([y, n]) => `<span style="opacity:.75">${y}</span><span>${esc(n)}</span>`).join('')}
          <div style="grid-column:1/3;text-align:center;color:#fff6d6;font-weight:700"><span style="opacity:.75;margin-right:1.2em">TONIGHT</span>${esc(ctx.champ.name)}</div></div></div></div></div>
    <div class="st" id="cs4"><div style="text-align:center;${gold}">
      <div style="font-size:min(5vw,9vh);letter-spacing:.3em;opacity:.85">TONIGHT</div><div style="font-size:min(8vw,14vh);font-weight:700;letter-spacing:.15em">${esc(ctx.champ.name)}</div></div></div>
    <button class="btn" id="champOk" disabled style="position:absolute;left:50%;bottom:4%;transform:translateX(-50%);opacity:0;transition:opacity .6s;z-index:5">OK</button>`;
  document.body.appendChild(d);
  const $s = k => d.querySelector('#cs' + k), ok = d.querySelector('#champOk'), roll = d.querySelector('#champRoll'), box = d.querySelector('#champBox');
  // the ceremony clock (s): the stages start at fixed seconds of the track; a skip moves the clock (and the music) to the next one
  const at0 = [0, T.art, T.art + T.card, T.art + T.card + T.roll, T.art + T.card + T.roll + T.me];
  let t0 = performance.now(), stage = 0, over = false, rp = null;
  const clock = () => (performance.now() - t0) / 1000;
  CHAMP_SCREEN.clock = clock;
  const show = k => { for (let i = 1; i <= 4; i++) $s(i).classList.toggle('on', i === (k === 5 ? 1 : k)); };
  const rpMode = () => { if (!rp) return; const full = stage >= 2 && stage <= 4; rp.mode(full ? 'full' : 'win');
    d.classList.add('rp'); if (full) d.style.background = 'transparent'; else setTimeout(() => { if (!over && !(stage >= 2 && stage <= 4)) d.style.background = '#000'; }, 1400); };
  const okOn = () => { ok.disabled = false; ok.style.opacity = 1; if (typeof padMenuMark === 'function') padMenuMark(ok); };
  const enter = k => {
    stage = k; show(k);
    if (k === 3) { roll.style.animation = 'none'; void roll.offsetWidth; roll.style.top = '100%'; roll.style.animation = `champRoll ${T.roll}s linear forwards`; }
    if (k === 5) okOn();
    rpMode();
  };
  const skip = () => { if (over) return; if (stage >= 5) return finish(); t0 = performance.now() - at0[stage] * 1000; };   // → the start of the next stage
  // ⑤ then the whole replay (OK, A, or the end of the track)
  const finish = () => {
    if (over) return; over = true; CHAMP_SCREEN.clock = null;
    d.style.opacity = 0;
    const end = () => { if (rp) rp.close(); champRpDrop(); setTimeout(() => { d.remove(); done(); }, 50); };
    setTimeout(() => { d.style.display = 'none'; if (!(ctx.champ.isPlayer || CHAMP_SCREEN.preview)) { if (ctx.champ.named === 'mitsuki' && ctx.kind === '女王決定戦' && typeof oniScreen === 'function') { if (rp) { rp.close(); rp = null; } const oni = () => oniScreen(ctx, end); return typeof qcMitsukiOn === 'function' && qcMitsukiOn(ctx) ? qcMitsukiRoll(oni) : oni(); } return end(); }   // d461: someone else's title — no end roll
      const qe = ctx.kind === '女王決定戦' && typeof qcEndRoll === 'function'; if (rp) rp.play(qe); (qe ? qcEndRoll(ctx, !!rp, end) : champEndRoll(!!rp, end)); }, 600);   // d542: QG は漫画つき（ending.js）
  };
  d.addEventListener('click', e => { if (e.target === ok) return; if (stage < 5) skip(); });
  ok.addEventListener('click', finish);
  let padPrev = true;
  const tick = () => { if (over || !d.isConnected) return;
    const c = clock(); let k = 1; while (k < 5 && c >= at0[k]) k++;
    if (k !== stage) enter(k);
    if (stage === 5 && c >= T.end) return finish();
    try { const g = [...(navigator.getGamepads() || [])].find(x => x && x.connected), a = !!(g && g.buttons[0] && g.buttons[0].pressed); if (a && !padPrev && stage < 5) skip(); padPrev = a; } catch (e) {}
    requestAnimationFrame(tick); };
  const nm = d.querySelector('#champName'), im = box.querySelector('img');
  const go = () => requestAnimationFrame(() => { box.style.transform = 'scale(1)'; });
  if (im.decode) im.decode().then(go, go); else go();
  setTimeout(() => { nm.style.opacity = 1; nm.style.transform = 'none'; }, 1500);
  try { if (typeof bgmLoad === 'function') bgmLoad(CHAMP_SCREEN.bgm); } catch (e) {}
  if (ctx.kind === '女王決定戦' && (ctx.champ.isPlayer || CHAMP_SCREEN.preview) && typeof qcEndPreload === 'function') qcEndPreload(ctx);
  if (typeof qcMitsukiOn === 'function' && !CHAMP_SCREEN.preview && qcMitsukiOn(ctx)) qcMitsukiPreload();
  enter(1); requestAnimationFrame(tick);
  // the replay comes up when its file is ready (a second or two); the window waits for the art to settle
  champRpOpen(ctx.champ.lane, box).then(c => { if (!c) return; if (over) return c.close(); setTimeout(() => { if (over) return c.close(); rp = c; rpMode(); }, Math.max(0, 3000 - clock() * 1000)); });
};
// 仮の優勝画面（本物ができるまで）
function champPlaceholder(ctx, done) {
  const d = document.createElement('div'); d.id = 'champScr';
  d.style.cssText = 'position:fixed;inset:0;z-index:60;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;background:rgba(5,10,25,.92);color:#fff;text-align:center';
  d.innerHTML = `<div style="font-size:15px;opacity:.75">${setsuEsc(ctx.venueName)} ・ ${ctx.kind}</div><div style="font-size:42px;font-weight:800;color:#ffcf4a">優勝</div>` +
    `<div style="font-size:26px">${setsuEsc(ctx.champ.name)}</div><div style="font-size:13px;opacity:.6">（仮の優勝画面）</div><button class="btn" id="champOk">OK</button>`;
  document.body.appendChild(d); const b = $('champOk'); b.onclick = done; b.focus();
}

/* ---- flow ---- */
let setsuTab = 'ban', setsuPre = null;   // setsuPre: the race of mine waiting to start (pre-race panel)
function setsuOpen() { paused = true; $('setsu').hidden = false; setsuRender(); }
function setsuHide() { $('setsu').hidden = true; }
// run the day forward until a race that needs me (mine, or one marked to watch).
// d551 (まえ 2026-12-29: 瑞月がやたら弱くなってる、自分が走らないのもちゃんとシミュレートして): the races I don't ride were drawn by lot
// (setsuQuick: 級 × course × motor — it knows nothing of a named rider's own racing). Now every one is run on the water, out of
// sight, by the same engine as a watched race. setsuQuick is left for the 試写, 「残りは抽選」 and as the net if a race breaks.
async function setsuAdvance(mode = 'step') {
  if (!setsu || setsuSkip) return;
  if (setsu.day === 0 && mode !== 'setsu') { setsuNextDay(); return; }
  const S = setsu, bg = setsuBgOpen(mode); let watch = null;
  try {
    for (;;) {
      for (const race of setsuToday()) {
        if (race.result) continue;
        const mine = setsuHasMe(race) && !setsuMe().kikyo;   // d446: 即日帰郷 — my races go on without me
        if (mine && mode === 'step') { setsuPre = race; return; }
        if (!mine && race.watch && mode === 'step') { watch = race; return; }
        const res = bg.lots ? setsuQuick(race, mine) : await setsuBgRace(race, mine, bg);
        if (setsu !== S || !res) return;   // 止める: this race hasn't been run
        setsuRecord(race, res); bg.n++;
        if (!bg.lots) setsuSave();
      }
      if (mode !== 'setsu' || setsu.day >= setsuDays()) return;
      setsuNextDay();
    }
  } finally {
    bg.close();
    if (setsu === S) { setsuSave(); if (watch) setsuRun(watch, false); else setsuRender(); }
  }
}
// おまかせ（安全運転） for the race on the screen
async function setsuAuto(race) {
  if (!race || race.result || setsuSkip) return;
  const S = setsu, bg = setsuBgOpen('mine'); let res = null;
  try { res = await setsuBgRace(race, true, bg); } finally { bg.close(); }
  if (setsu !== S) return;
  if (res) { setsuPre = null; setsuRecord(race, res); setsuSave(); setsuMyToast(race); }
  setsuRender();
}
// the wait screen: which race, how far, 止める / 残りは抽選 (the latter only when several are left)
function setsuBgOpen(mode) {
  const bg = { n: 0, stop: false, lots: false, tot: 0, close: () => {} };
  if (mode === 'mine') bg.tot = 1;
  else for (const r of setsuToday()) { if (r.result) continue; if (mode === 'step' && (r.watch || setsuHasMe(r) && !setsuMe().kikyo)) break; bg.tot++; }
  if (!bg.tot && mode !== 'setsu') return bg;
  if (fleet) { quitFleet(); paused = true; }
  setsuSkip = bg;   // the page's own loop waits (main.js tick), setsuRender too
  const cv = document.createElement('div'); cv.id = 'skipWait'; cv.setAttribute('role', 'status');
  cv.style.cssText = 'position:fixed;inset:0;z-index:70;background:rgba(5,8,14,.88);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.5em;color:#fff;font:600 18px/1.5 system-ui,sans-serif;text-align:center;padding:12px';
  cv.innerHTML = `<div id="skipRace"></div><div id="skipMsg" style="font-size:14px;opacity:.75;min-height:1.5em"></div><div style="width:min(260px,70vw);height:4px;border-radius:2px;background:rgba(255,255,255,.18);overflow:hidden"><div id="skipBar" style="height:100%;width:0;background:#fff"></div></div><div class="row" style="justify-content:center;margin-top:10px"><button class="btn ghost" id="skipStop">止める</button><button class="btn ghost" id="skipLots"${mode === 'setsu' || bg.tot >= 3 ? '' : ' hidden'}>残りは抽選ですぐ決める</button></div>`;
  document.body.appendChild(cv);
  const box = $('setsu'); box.inert = true;
  $('skipStop').addEventListener('click', () => { bg.stop = true; });
  $('skipLots').addEventListener('click', () => { bg.lots = true; });
  bg.show = (race, F, msg) => {
    $('skipRace').textContent = `${setsuDayJa(setsu.day)} ${race.R}R ${race.kind} を走らせています`;
    $('skipMsg').textContent = msg + (mode === 'setsu' || bg.tot < 2 ? '' : `　（${bg.n + 1} / ${bg.tot}）`);
    const lead = F ? Math.max(0, ...F.boats.map(r => r.laps || 0)) : 0, k = !F ? 0 : F.order.length ? 0.95 : F.raceStart && time >= F.raceStart ? 0.35 + 0.6 * lead / (waterEnv && waterEnv.laps || 3) : 0.1;
    $('skipBar').style.width = Math.round(100 * (mode === 'setsu' ? k : (bg.n + k) / bg.tot)) + '%';
  };
  bg.close = () => { setsuSkip = null; cv.remove(); box.inert = false; last = performance.now(); };
  return bg;
}
// one race out of sight, a slice at a time → its result, null when stopped. mine = おまかせ（安全運転）: my boat aims its start late
// and picks no fights; a run where it still had an accident or an F is run again (the screen says it has none)
async function setsuBgRace(race, mine, bg) {
  const me = setsuMe(), vl0 = vlOn;
  const quiet = fn => { const real = { toast, jkSay, resultShow, sfxHit, sfxCapsize, sfxWillie }; toast = jkSay = resultShow = sfxHit = sfxCapsize = sfxWillie = () => {}; try { return fn(); } finally { ({ toast, jkSay, resultShow, sfxHit, sfxCapsize, sfxWillie } = real); } };
  const rec = vl0 && setsuIsGP() && !!CHAMP_SCREEN.art[race.kind];   // the big final is recorded: its ceremony plays it
  const drop = () => { try { if (VR && !CHAMP_SCREEN.vr) VR.discard(); } catch (e) {} };
  const away = () => { fleet = null; waterEnv = null; wake.length = 0; spray.length = 0; jk.q.length = 0; $('jk').hidden = true; $('clock').hidden = true; $('order').hidden = true; refreshFleetUi(); };
  bg.show(race, null, '準備中');
  await new Promise(r => setTimeout(r, 30));
  try {
    for (let k = 0; k < 3; k++) {
      const rows = setsuRows(race, false), env = setsuWaterEnv(setsuRaceEnv(race)); let left = 120 * 500;
      if (mine) { const r = rows.find(r => r.sid === me.id); r.temper = 'calm'; r.prof = { ...r.prof, stCls: { shift: 0.08, sd: 0.02, dent: 0 }, flyRisk: 0, ...(me.tilt != null && r.prof.tilt == null ? { tilt: me.tilt } : null) }; }
      quiet(() => { vlOn = rec; try { if (setsuPitSkip()) startFixedRace(rows, null, { setsu: { race }, env }); else startEntry(null, 'race', { rows, setsu: { race }, env }); } finally { vlOn = vl0; } if (!rec) drop(); });
      const F = fleet; let wEnv = waterEnv; away();
      while (!F.resShown && left > 0) {
        if (bg.stop || bg.lots) { if (rec) drop(); return bg.stop ? null : setsuQuick(race, mine); }
        const until = performance.now() + 45; fleet = F; waterEnv = wEnv;
        quiet(() => { while (!F.resShown && left-- > 0 && performance.now() < until) fleetStep(1 / 120); });
        wEnv = waterEnv;
        bg.show(race, F, !F.raceStart || time < F.raceStart ? 'スタート前' : F.order.length ? 'ゴール' : `先頭 ${Math.min(waterEnv && waterEnv.laps || 3, Math.max(...F.boats.map(r => r.laps || 0)) + 1)}周目`);
        fleet = null; waterEnv = null;
        await new Promise(r => setTimeout(r, 0));
      }
      if (!F.resShown) break;
      fleet = F; waterEnv = wEnv;
      const res = setsuReadFleet(F, race, false);
      if (mine && res.marks[me.id]) { if (rec) drop(); away(); continue; }
      if (rec && VR && VR.has()) { VR.refreshResults(); setsuKeepLog(race, res, false); }
      away(); return res;
    }
  } catch (e) { console.warn('setsu race', e); }
  vlOn = vl0; away(); if (rec) drop();
  return setsuQuick(race, mine);
}
function setsuNextDay() {
  if (setsu.day >= setsuDays()) return;
  setsu.day++; setsuBuildDay(setsu.day);
  for (const q of setsu.racers) if (q.motor && q.motor.cond != null) q.motor.cond += (1 - q.motor.cond) * SETSU.recover;
  { const me = setsuMe(); if (me) me.form = Math.round(clamp(me.form == null ? 50 + gauss() * 18 : me.form * 0.5 + 25 + gauss() * 16, 5, 95)); }   // 調子（仮）: drifts day to day
  // 整備 overnight (AP later)
  for (const q of setsu.racers) if (q.named && GP.seibi[q.named]) gpSeibi(q, GP.seibi[q.named]);
  if (setsuIsQC()) for (const q of setsu.racers) qcSeibi(q, setsu.day);
  setsuPre = null; setsuTab = 'ban'; setsuSave(); setsuRender();   // d182: these had slipped into the comment above, so 翌日へ moved the day without redrawing or saving it
}
// d455 (まえ 2026-12-14: グランプリもピット離れを省略するモード、非公開開発版のみ): GP・GPシリーズのレースを
// ピット離れ〜待機行動を飛ばして、大時計の20秒前の並び（6艇レースの「枠なり」と同じ始まり方）から走る。
// コースは選手の志向（イン・アウト）で決まる。venueDevOn() の時だけ、設定は localStorage に残す
const SETSU_PITSKIP_KEY = 'honorGP.dev.gpPitSkip';
function setsuPitSkipOn() { try { return localStorage.getItem(SETSU_PITSKIP_KEY) === '1'; } catch (e) { return false; } }
// d469 (まえ 2026-12-15: 公開版にも。時短になるが前付けで不利になることが多い＝リスクとして丁度いい): no longer dev-only
// d470 (まえ: 通常の節間も。やりたい人はやる、ただしやらないと不利): every 節
const setsuPitSkip = () => !!setsu && setsuPitSkipOn();
function setsuPitSkipHtml() {
  if (!setsu) return '';
  // d475 (まえ 2026-12-15: チェックを入れた時に注意を吹き出しで): the warning pops out of the box when it is ticked
  return `<p class="pskip"><label><input type="checkbox" id="sPitSkip"${setsuPitSkipOn() ? ' checked' : ''}> ピット離れを省略（時短）— 大時計の20秒前の並びから</label><span class="pskip-tip" id="sPitTip" role="status" hidden>注意：前付けに対抗できずコースが変わることがあります</span></p>`;
}
function setsuPitTip(on) {
  const t = $('sPitTip'); if (!t) return;
  clearTimeout(setsuPitTip.tm); t.classList.remove('show'); t.hidden = !on;
  if (!on) return;
  void t.offsetWidth; t.classList.add('show');
  setsuPitTip.tm = setTimeout(() => { t.classList.remove('show'); t.hidden = true; }, 5000);
}
// on the water: my race (I ride) or a race I watch
function setsuRun(race, ride) {
  const rows = setsuRows(race, ride), me = setsuMe();
  const myNo = ride ? race.entries.indexOf(me.id) + 1 : null;
  if (ride) { playerTilt = me.tilt; const ts = $('tiltSel'); if (ts) ts.value = String(me.tilt); }
  setsuHide(); setsuPre = null; paused = false; last = performance.now(); initAudio();
  if (!$('slitPhoto').hidden) $('slitPhoto').hidden = true;
  const env = setsuRaceEnv(race);
  if (setsuPitSkip()) startFixedRace(rows, myNo, { setsu: { race }, env: setsuWaterEnv(env) });   // d455 開発用: 待機行動の並びから
  else startEntry(myNo, 'race', { rows, setsu: { race }, env: setsuWaterEnv(env) });
  toast(`${setsuDayJa(setsu.day)} ${race.R}R ${race.kind}`, (ride ? `${myNo}号艇で出走` : '観戦中（「結果へ」で飛ばせます）') + ' ・ ' + setsuEnvTxt(env), 'info');
}
// the race on the water is over: read the result off the fleet
function setsuRaceDone(abandon) {
  const f = fleet, race = f.setsu.race;
  const res = setsuReadFleet(f, race, abandon);
  if (runLog) runLogEnd('節間');
  const keep = setsuKeepLog(race, res, abandon);
  fleet = null; waterEnv = null; $('order').hidden = true; refreshFleetUi();
  setsuRecord(race, res); setsuSave();
  if (CHAMP_SCREEN.preview) for (const x of setsu.titles || []) { if (!CHAMP_SCREEN.art[x.kind]) x.shown = true; }   // 試写: the GP final's ceremony only
  else if (keep && !(setsu.titles || []).some(x => !x.shown && champWants(x))) champRpDrop();   // no ceremony for it
  if (res.self) setsuMyToast(race);
  setsuOpen();
}
// the result of a race that was really run, read off its boats
function setsuReadFleet(f, race, abandon) {
  const res = { order: [], marks: {}, st: {}, fouls: {}, self: !!f.playerNo };
  for (const r of f.rank) {
    res.st[r.sid] = r.st;
    if (r.entryViol && r.entryViol.length) res.fouls[r.sid] = r.entryViol.length;
    if (r.fouls) (res.furyo || (res.furyo = {}))[r.sid] = r.fouls;
    if (r.late || r.st != null && r.st > 1) res.marks[r.sid] = 'L';
    else if (r.flying) res.marks[r.sid] = 'F';
    else if (r.out) res.marks[r.sid] = r.out === '落水' ? '落' : '転';
    // d468: this chain was cut in two at d440, so a flying (or late) boat — also dq — fell through to '失' (妨害失格 −15)
    else if (abandon && r.player) res.marks[r.sid] = '欠';
    else if (r.dq) res.marks[r.sid] = '失';
    else if (r.fin != null || r.skipped) res.order.push(r.sid);
  }
  for (const r of f.rank) if (r.out && r.notMine && !r.flying) (res.nm || (res.nm = {}))[r.sid] = true;   // d440: put over by a boat that was 妨害失格 for it — 選手責任外
  // still out on the course (cut short): in their running order
  for (const r of f.rank) if (!res.marks[r.sid] && !res.order.includes(r.sid)) res.order.push(r.sid);
  for (const id of race.entries) if (setsu.racers[id].kikyo) res.marks[id] = '欠';   // d446: 即日帰郷, the lane was empty
  return res;
}
// a final's log for its ceremony (made while its fleet is still here)
function setsuKeepLog(race, res, abandon) {
  // d449: my ride in a final with a ceremony — keep its log for the ceremony's replay (made now, while the fleet is still here)
  const keep = (res.self || CHAMP_SCREEN.preview || setsu.grade === 'gp' || setsu.grade === 'qc') && !abandon && CHAMP_SCREEN.art[race.kind] && typeof VR !== 'undefined' && VR.has && VR.has();
  if (keep) { try { const R = VR.rec; if (R.state === 'RECORDING') { if (R.endT == null) VR.finish('partial', time, '優勝戦'); VR.coast(); } CHAMP_SCREEN.vr = VR.file(null); if (typeof bgmLoad === 'function') bgmLoad(CHAMP_SCREEN.bgm); } catch (e) { CHAMP_SCREEN.vr = null; } }
  return keep;
}
// 「結果へ」(観戦中). d550 (まえ 2026-12-29「それまでのレース展開関係なしにテキトーな順位にいれかわってる」): it used to throw this race away and
// draw a fresh result (setsuQuick). Now the very same race is run on to its end out of sight, as fast as the machine goes
// (the frame loop stands still meanwhile, main.js tick), and its own result board comes up
let setsuSkip = null;
function setsuSkipWatch() {
  if (setsuSkip || !fleet || !fleet.setsu || fleet.resShown) return;
  const F = setsuSkip = fleet, real = { toast, jkSay, resultShow, sfxHit, sfxCapsize, sfxWillie };
  const quiet = fn => { toast = jkSay = resultShow = sfxHit = sfxCapsize = sfxWillie = () => {}; try { return fn(); } finally { ({ toast, jkSay, resultShow, sfxHit, sfxCapsize, sfxWillie } = real); } };
  paused = true; updateAudioAll(); hapticsStop();   // engines and music off
  const cv = document.createElement('div'); cv.id = 'skipWait'; cv.setAttribute('role', 'status');
  cv.style.cssText = 'position:fixed;inset:0;z-index:70;background:rgba(5,8,14,.82);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.5em;color:#fff;font:600 18px/1.5 system-ui,sans-serif;text-align:center';
  cv.innerHTML = '<div>続きを早送りしています</div><div id="skipMsg" style="font-size:14px;opacity:.75;min-height:1.5em"></div>'; document.body.appendChild(cv);
  let left = 120 * 500;
  const end = () => {
    setsuSkip = null; cv.remove(); if (fleet !== F) return;
    jk.q.length = 0; $('jk').hidden = true; $('clock').hidden = true; paused = false; last = performance.now();
    F.resShown = true; resultShow(() => setsuRaceDone());
  };
  const step = () => {
    if (fleet !== F) return end();
    try { const until = performance.now() + 45; quiet(() => { while (!F.resShown && left-- > 0 && performance.now() < until) fleetStep(1 / 120); }); }
    catch (e) { console.warn('skip watch', e); left = 0; }
    if (F.resShown || left <= 0) return end();
    const m = $('skipMsg'); if (m) m.textContent = SS.phase === 'entry' || !F.raceStart || time < F.raceStart ? 'スタート前' : F.order.length ? 'ゴール' : `先頭 ${Math.min(waterEnv && waterEnv.laps || 3, Math.max(...F.boats.map(r => r.laps || 0)) + 1)}周目`;
    setTimeout(step, 0);
  };
  setTimeout(step, 30);
}

/* ---- screen ---- */
const setsuClsJa = c => c === 'TOP' ? 'A1★' : c;
const qcRankJa = q => q.rankTag || `賞金${q.gpRank}位`;   // d506 (まえ 2026-12-26: カテゴリーは表示しない、かわりにランキング)
const setsuTagJa = q => setsuIsQC() ? qcRankJa(q) : setsuClsJa(q.cls);
const setsuEsc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const setsuMotorTag = q => q.motor.rank === 1 ? `<b style="color:#ffb02e">★${q.motorNo}</b>` : q.motor.rank <= 6 ? `<b style="color:#ffb02e">${q.motorNo}</b>` : String(q.motorNo);
const setsuMark = (x) => x.mark ? x.mark : x.place ? String(x.place) : '-';
function setsuChip(i) { const c = LANE_COL[i]; return `<i class="sw" style="background:${c[0]};color:${c[1]}">${i + 1}</i>`; }
function setsuRaceTable(race) {
  const res = race.result;
  const rows = race.entries.map((id, i) => {
    const q = setsu.racers[id];
    const run = res ? q.runs.find(x => x.day === race.day && x.R === race.R) : null;
    const st = res && res.st[id] != null ? (res.st[id] < 0 ? 'F' + (-res.st[id]).toFixed(2).slice(1) : res.st[id].toFixed(2).replace(/^0/, '')) : '';
    return `<tr class="${q.player ? 'me' : ''}"><td>${setsuChip(i)}</td><td class="nm">${setsuEsc(q.name)}<small> ${q.sex === 'f' ? '♀' : ''}${q.height ? q.height + 'cm ' : ''}${setsuEffWt(q)}kg${setsuBestCourse(q) ? ` 得意${setsuBestCourse(q)}c` : ''}</small></td><td${setsuIsQC() ? ' style="white-space:nowrap"' : ''}>${setsuIsQC() ? q.gpRank + '位' : setsuClsJa(q.cls)}</td><td class="num">${setsuIsQC() ? setsuRateFor(q, race) : setsuRateFor(q, race).toFixed(2)}</td><td class="num">${setsuMotorTag(q)}<small>(${q.motor.m2}%)</small> <small>${['low', 'mid', 'top'].map(k => setsuEvMark(setsuEv(q, k))).join('')}</small></td><td class="num pl">${run ? setsuMark(run) : ''}</td><td class="num">${st}</td></tr>`;
  }).join('');
  return `<table class="race st"><thead><tr><th>枠</th><th>選手</th><th>${setsuIsQC() ? '賞金' : '級'}</th><th>${setsuIsQC() ? '得点' : '得点率'}</th><th>モーター<small>(2連率) 出回伸</small></th><th>着</th><th>ST</th></tr></thead><tbody>${rows}</tbody></table>`;
}
function setsuRender() {
  if (!setsu || setsuSkip) return;   // d551: races are being run behind the screen — drawn when they are done
  champCheck();
  const me = setsuMe(), st = setsuStandings(), myRank = st.indexOf(me) + 1;
  const d = setsu.day;
  $('setsuTitle').innerHTML = `<small>${setsu.grade === 'qcs' ? `クイーンズグランプリシリーズ（賞金${me.gpRank}位）` : setsuIsQC() ? `クイーンズグランプリ（賞金${me.gpRank}位）` : setsuIsGPS() ? `GPシリーズ（賞金${me.gpRank}位）` : setsuIsGP() ? `グランプリ（賞金${me.gpRank}位）` : setsu.grade === 'sg' ? 'SG競走' : '一般戦'} ・ ${setsuEsc(me.name)}${setsuIsQC() ? '' : `（${setsuClsJa(me.cls)}）`}</small>${setsuDayJa(d)}`;
  $('setsuMeLine').textContent = d === 0 ? `モーター ${me.motorNo}号機（2連率 ${me.motor.m2}%）・ボート ${me.boatNo}号艇`
    : (setsuIsGP() ? gpMeLine(me) : `得点率 ${setsuRate(me).toFixed(2)}（${me.excl ? '賞典除外' : myRank + '位/48'}）  `) + me.runs.map(setsuMark).join(' ');
  for (const b of document.querySelectorAll('#setsuTabs button')) b.classList.toggle('on', b.dataset.t === setsuTab && !setsuPre);
  const body = $('setsuBody'); let h = '';
  const done = d > 0 && setsuToday().every(r => r.result);
  if (setsuPre) {
    h += `<p class="setsu-h">${setsuPre.R}R ${setsuPre.kind} — あなたは${setsuPre.entries.indexOf(me.id) + 1}号艇</p><p>${setsuEnvTxt(setsuRaceEnv(setsuPre))}</p><p>今日の調子（仮）：${me.form ?? 50}　— 高いほどスタートの「イケるっ」が出やすく当たりやすい。低いと弱気の「早いっ」に騙されやすく、高すぎると浮ついた「イケるっ」が混じる</p>`;
    h += `<div class="row"><button class="btn" id="sRide">自分で走る</button><button class="btn ghost" id="sAuto">おまかせ（安全運転）</button><button class="btn ghost" id="sBack">戻る</button></div>`;
    h += setsuPitSkipHtml();
    h += setsuRaceTable(setsuPre) + setsuSeibi() + `<p>おまかせは無理をしない走りで、フライングや事故は起きませんが、着順は自分で走るより落ちやすくなります。</p>`;
  } else if (setsuTab === 'ban') {
    h += setsuPitSkipHtml();
    if (gpDrawRace()) h += gpDrawHtml();
    else if (d === 0 && setsuIsGP() && me.gp) h += gpGaraHtml() + (setsuIsQC() ? qcCastHtml(setsu.racers) : '');
    else if (d === 0) h += `<p class="setsu-h">前検日：モーター・ボートの抽選</p><p>あなたは <b>${me.motorNo}号機</b>（2連率 ${me.motor.m2}%）、<b>${me.boatNo}号艇</b>を引きました。「整備」でチルトとペラを決めて、初日へ進みます。</p>` + setsuMotorLine(me) + `<p>上位機の行き先：${setsu.racers.filter(q => q.motor.rank <= 6).sort((x, y) => x.motor.rank - y.motor.rank).map(q => `${setsuMotorTag(q)}(${q.motor.m2}%) ${setsuEsc(q.name)}`).join('、') || 'なし'}</p>` + `<p>開催：${(SETSU.season[setsu.season] || SETSU.season.spring).ja}${({ mid: '・ミッドナイト', morning: '・モーニング' })[setsu.night] || (setsu.night ? '・ナイター' : '')}・${venueOf(setsu.venue).name}・水質 ${venueOf(setsu.venue).water}${venueOf(setsu.venue).tide.amp > 0 ? '（潮の満ち引きあり）' : ''}。風は日によって強弱があり、1日に何度か向きが変わります。</p>`;
    else for (const race of setsuToday()) {
      const mine = setsuHasMe(race);
      const watch = !race.result && !mine ? `<label class="wt"><input type="checkbox" data-w="${race.R}" ${race.watch ? 'checked' : ''}>観戦</label>` : '';
      h += `<div class="setsu-r ${mine ? 'mine' : ''} ${race.result ? 'done' : ''}"><div class="setsu-rh"><b>${race.R}R</b> ${race.kind}${mine ? ' <span class="tag">出走</span>' : ''}${watch}<br><small>${setsuEnvTxt(setsuRaceEnv(race))}</small></div>${setsuRaceTable(race)}</div>`;
    }
    if (d === setsuDays() && done) {
      const c = setsu.racers[setsu.champ];
      h = `<p class="setsu-h">優勝 ${c ? setsuEsc(c.name) + '（' + setsuTagJa(c) + '）' : '—'}${c && c.player ? ' — おめでとう！' : ''}</p>` + setsuSummary() + (() => { const f = setsu.races.find(r => r.kind === '優勝戦' || r.kind === (setsuIsGPS() ? 'シリーズ優勝戦' : gpFinalKind())); return f ? `<div class="setsu-r mine"><div class="setsu-rh"><b>${f.R}R</b> ${f.kind}</div>${setsuRaceTable(f)}</div>` : ''; })() + h;
    }
  } else if (setsuTab === 'rank' && setsuIsGP()) {
    h += setsuIsQC() ? qcStandHtml() : gpStandHtml();
  } else if (setsuTab === 'rank') {
    h += `<table class="race st"><thead><tr><th>順</th><th>選手</th><th>級</th><th>得点率</th><th>成績</th></tr></thead><tbody>` +
      st.map((q, i) => `<tr class="${q.player ? 'me' : ''}"><td class="num">${q.excl ? '除' : i + 1}</td><td class="nm">${setsuEsc(q.name)}</td><td>${setsuClsJa(q.cls)}</td><td class="num">${setsuRate(q).toFixed(2)}</td><td class="num runs">${q.runs.map(setsuMark).join(' ')}</td></tr>`).join('') + `</tbody></table><p>予選は 1着10・2着8・3着6・4着4・5着2・6着1点の平均（得点率）。不良航法は${SETSU.furyoPts}点（2回で賞典除外、準優勝戦なら優勝戦に乗れません）。妨害失格は${SETSU.dqPts}点で賞典除外。フライング・出遅れは賞典除外（準優・優勝戦に乗れません）。上位18人が5日目の準優勝戦へ、準優の1・2着が優勝戦へ。</p>`;
  } else if (setsuTab === 'seibi') {
    h += setsuMotorLine(me) + setsuSeibi();
  }
  body.innerHTML = h;
  const cd = $('setsu').querySelector('.card'); if (cd) cd.scrollTop = 0;
  const nx = $('setsuNext');
  nx.hidden = !!setsuPre || (setsuIsGP() && me.gp && d === 0 && !me.gara) || !!gpDrawRace();   // d426: the ガラガラ first
  nx.textContent = d === 0 ? (setsuIsQC() ? '3日目へ' : '初日へ') : done ? (d < setsuDays() ? '翌日へ' : '節を終える') : '次のレースへ';
  $('setsuDay').hidden = !!setsuPre || d === 0 || done || !!gpDrawRace();
  $('setsuAll').hidden = !!setsuPre || (d === setsuDays() && done);
  wireSetsuBody();
}
function setsuMotorLine(q) {
  const mo = q.motor, bt = q.boat || {}, adj = setsuAdjWt(q);
  const rk = mo.qc ? `QG使用モーター12機中 ${mo.rank}位` : mo.real ? `${mo.gpRk ? `${mo.rank <= 18 ? 'GP' : 'シリーズ'}使用モーター ${mo.rank}位・ランク${mo.gpRk}` : `2連率 場内${mo.rank}位/${OMURA_MOTORS.length}`}（場内評価 ${mo.evRank}位・${mo.pts}点・調子${({ u: '↗', f: '→', d: '↘' })[mo.trend]}）` : mo.rank === 1 ? '★エース機（2連率 場内1位）' : mo.rank <= 6 ? `上位機（2連率 場内${mo.rank}位）` : `2連率 場内${mo.rank}位/60`;
  return `<p>モーター ${q.motorNo}号機 2連率 ${mo.real ? mo.m2x.toFixed(mo.gpRk ? 2 : 1) : mo.m2}% ・ ${rk}<br>`
    + `記者評価：出足 ${setsuEvMark(setsuEv(q, 'low'))} ・ 回り足 ${setsuEvMark(setsuEv(q, 'mid'))} ・ 伸び ${setsuEvMark(setsuEv(q, 'top'))}（◎上位 ○やや上 －並 △やや下 ×下位。あくまで外からの見立て）<br>`
    + `ボート ${q.boatNo}号艇 2連率 ${bt.m2 ?? '—'}%<br>`
    + `${q.height ? `身長 ${q.height}cm${q.height > SETSU.body.hMax ? '（デビュー後に伸びた）' : ''}　` : ''}体重 ${q.weight.toFixed(1)}kg${adj ? `（最低${SETSU.minWt[q.sex]}kg：ベスト＋重り ${adj.toFixed(1)}kg）` : ''}</p>`;
}
function setsuSeibi() {
  const me = setsuMe();
  const tl = SETSU.tilts.map(t => `<option value="${t}" ${t === me.tilt ? 'selected' : ''}>${t > 0 ? '+' : t < 0 ? '−' : ''}${Math.abs(t).toFixed(1)}</option>`).join('');
  const pr = Object.entries(SETSU.props).map(([k, p]) => `<option value="${k}" ${k === me.prop ? 'selected' : ''}>${p.ja}</option>`).join('');
  return `<div class="row setsu-seibi"><label>チルト <select id="sTilt">${tl}</select></label><label>ペラ <select id="sProp">${pr}</select></label></div><p>チルトを上げると伸びが出る代わりに出足とターンが甘くなります。+2.0以上は艇首が浮いて跳ねやすく（波・引き波・ターンで特に）、直線番長向き。ペラはモーターに付いてきた前の選手の形のままか、出足型・伸び型に叩き直すか（仮。おまかせのときも反映）。</p>`;
}
function setsuSummary() {
  if (setsuIsQC()) return qcSummary();
  if (setsuIsGP()) return gpSummary();
  const me = setsuMe(), runs = me.runs;
  const wins = runs.filter(x => x.place === 1).length, n = runs.length;
  const fin = runs.find(x => x.kind === '優勝戦'), semi = runs.find(x => x.kind === '準優勝戦');
  return `<p>あなたの節：${n}走 ${wins}勝 ・ 予選得点率 ${setsuRate(me).toFixed(2)}${me.excl ? '（賞典除外）' : ''} ・ ${fin ? '優勝戦 ' + setsuMark(fin) + '着' : semi ? '準優 ' + setsuMark(semi) + '着' : '予選敗退'}</p>`;
}
function wireSetsuBody() {
  const gb = $('sGara'); if (gb) gb.addEventListener('click', gpGaraSpin);
  gpDrawWire();
  for (const cb of document.querySelectorAll('#setsuBody input[data-w]')) cb.addEventListener('change', e => { const r = setsuToday().find(x => x.R === +e.target.dataset.w); if (r) { r.watch = e.target.checked; setsuSave(); } });
  const me = setsuMe();
  const t = $('sTilt'); if (t) t.addEventListener('change', e => { me.tilt = +e.target.value; setsuSave(); });
  const p = $('sProp'); if (p) p.addEventListener('change', e => { me.prop = e.target.value; setsuSave(); setsuRender(); });
  { const ps = $('sPitSkip'); if (ps) ps.addEventListener('change', () => { try { localStorage.setItem(SETSU_PITSKIP_KEY, ps.checked ? '1' : '0'); } catch (e) {} setsuPitTip(ps.checked); }); }
  const ride = $('sRide'); if (ride) ride.addEventListener('click', () => setsuRun(setsuPre, true));
  const auto = $('sAuto'); if (auto) auto.addEventListener('click', () => { setsuAuto(setsuPre); });
  const back = $('sBack'); if (back) back.addEventListener('click', () => { setsuPre = null; setsuRender(); });
}
// d433 (まえ: GPモードは節間から独立、メニューの一番上に GRAND PRIX): the same 節 machinery, its own entry and start box
let setsuMode = 'setsu';
// d478: the 賞金順位 list — GP 1〜17位, QC the fictional slots (1・6・7・9・12位 are fixed riders)
let qcRankSaved = null;
const qcWho = rk => QC.named[rk] || QC.cast.find(c => c.rank === rk);
function qcRankOpts(qc) {
  const sel = $('setsuGpRank'); if (!sel) return;
  if (qcRankSaved == null) qcRankSaved = sel.innerHTML;
  const want = qc ? 'qc' : 'gp'; if (sel.dataset.mode === want) return; sel.dataset.mode = want;
  if (!qc) { sel.innerHTML = qcRankSaved; return; }
  const at = r => `トライアル初日 ${QC.p1[0].includes(r) ? '11R' : '12R'} ${(QC.p1[0].includes(r) ? QC.p1[0] : QC.p1[1]).indexOf(r) + 1}号艇`;
  // d507 (まえ 2026-12-26): the ranking is the character select — all twelve in order, 瑞月 shown but not to be picked
  sel.innerHTML = Array.from({ length: QC.total }, (_, i) => i + 1).map(r => r === 1 ? `<option disabled>1位 ${QC.named[1].name}（選べません）</option>` : `<option value="${r}">${r}位 ${qcWho(r).name}（${at(r)}）</option>`).join('');
  sel.value = '';
}
// d559 (まえ 2026-12-29 17:51「キャラを選ぶ項目を一番目立たせて。いまのままだとそのまま北条でやりそう」): the twelve as cards at the top of the box,
// nobody chosen at first — 出場 opens once a card is pressed. The (hidden) list above stays the value the rest reads
const QC_HELM_SVG = '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 14C27 14 14 31 14 53c0 14 4 25 10 31 4 4 12 5 26 5s22-1 26-5c6-6 10-17 10-31 0-22-13-39-36-39z" fill="#8fa3ad"/><path d="M50 14C27 14 14 31 14 53c0 4 0 7 1 10 6-19 18-33 40-48-2-1-3-1-5-1z" fill="#b9c8cf"/><path d="M20 47c10-5 50-5 60 0 3 8 2 17-2 23-12 5-44 5-56 0-4-6-5-15-2-23z" fill="#14242c"/><path d="M26 50c8-3 20-4 28-4L38 70c-5 0-9-1-12-2-3-5-3-12 0-18z" fill="#2f4650"/></svg>';
function qcPickUi(qc) {
  const card = $('setsuNewBox').querySelector('.card'); let b = $('setsuPick'); card.classList.toggle('qcpick', qc);
  if (!b) { if (!qc) return; b = document.createElement('div'); b.id = 'setsuPick'; $('setsuNewH').after(b);
    b.innerHTML = `<h2 id="setsuPickH">選手を選ぶ</h2><div class="g" role="radiogroup" aria-labelledby="setsuPickH">${Array.from({ length: QC.total }, (_, i) => { const r = i + 1, c = qcWho(r), al = QC.alias[r], no = r === 1;
      return `<button type="button" role="radio" aria-checked="false" data-r="${r}"${al ? ' class="nd"' : ''}${no ? ' disabled' : ''}><i>${c.named ? `<img src="assets/helm_${c.named}.webp" alt="" loading="lazy">` : QC_HELM_SVG}</i><small>賞金${r}位</small><b>${c.name}</b><span>${no ? `${al}<br>（選べません）` : al || c.style}</span></button>`; }).join('')}</div>`;
    b.addEventListener('click', e => { const t = e.target.closest('button[data-r]'); if (!t || t.disabled) return; $('setsuGpRank').value = t.dataset.r; setsuSync(); $('setsuGo').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); if (typeof padNav !== 'undefined' && padNav.el === t) padMenuMark($('setsuGo')); }); }
  b.hidden = !qc; if (!qc) return;
  const v = $('setsuGpRank').value; b.classList.toggle('none', !v); $('setsuPickH').textContent = v ? '選手を選ぶ' : 'まず、選手を選んでください';
  for (const t of b.querySelectorAll('button')) t.setAttribute('aria-checked', String(t.dataset.r === v));
}
function setsuSync() {
  if (typeof document === 'undefined' || !$('setsuGpRankL')) return;
  const qc = setsuMode === 'qc', gp = setsuMode === 'gp' || qc, gps = !gp && $('setsuGrade').value === 'gps';
  qcRankOpts(qc);   // d442 GPシリーズ: 大村・冬・ナイター、全員 A1★ で固定
  $('setsuGpRankL').hidden = !gp; $('setsuCls').parentElement.hidden = gp || gps; $('setsuSeason').parentElement.hidden = $('setsuNight').parentElement.hidden = gp || gps;
  // d431 (まえ: GPは男子しか選べない。女子初のGPは本編の大目標): the 女子 option is off for the GP
  const sx = $('setsuSex'), fo = sx.querySelector('option[value="f"]'), mo = sx.querySelector('option[value="m"]'); fo.disabled = gp && !qc; if (mo) mo.disabled = qc;
  if (gp && !qc && sx.value === 'f') { sx.value = 'm'; $('setsuWt').value = '53'; }
  if (qc && sx.value !== 'f') { sx.value = 'f'; $('setsuWt').value = '48'; }   // d478 女子賞金王決定戦は女子だけ
  // d489: riding as a named rider — her name and body are hers, so those boxes go; a line says what she brings
  // d507: the other seven too are characters to ride as; their name (only) can be changed in the next box
  const rk = qc ? +$('setsuGpRank').value : 0, nd = qc ? QC.named[rk] : null, who = qc ? qcWho(rk) : null, L = $('setsuGpRankL'), nmI = $('setsuName');
  for (const [l, off] of [[nmI.closest('label'), !!nd], [sx.parentElement, qc]]) { l.hidden = off; l.style.display = off ? 'none' : ''; }
  if (who && !nd && (!nmI.value.trim() || nmI.value === nmI.dataset.auto || nmI.dataset.auto == null)) nmI.value = nmI.dataset.auto = who.name;   // a name typed by hand stays
  qcPickUi(qc); if (qc && !who) { const l = nmI.closest('label'); l.hidden = true; l.style.display = 'none'; }
  L.style.order = qc ? -2 : ''; L.firstChild.nodeValue = qc ? '出場する選手 ' : '賞金順位 ';
  { const u = $('setsuGpRank').nextSibling; if (u && u.nodeType === 3) { if (L.dataset.u == null) L.dataset.u = u.nodeValue; u.nodeValue = qc ? '' : L.dataset.u; } }
  let n = $('setsuAsNote'); if (!n) { n = document.createElement('small'); n.id = 'setsuAsNote'; n.style.cssText = 'display:block;color:#ffd1e6;font-size:13px;margin-top:4px'; L.appendChild(n); }
  n.hidden = !who; if (qc && who) { const at = QC.p1[0].includes(rk) ? 0 : 1; n.dataset.at = `トライアル初日は ${11 + at}R ${QC.p1[at].indexOf(rk) + 1}号艇`; } n.textContent = nd ? `${QC.alias[rk] ? `「${QC.alias[rk]}」 ` : ''}${nd.height}cm・${nd.weight}kg。${QC.asNamed[rk]}` : who ? `${who.height}cm。${who.style}。${who.nature}${who.me ? '。' + who.me : ''}` : '';
  { let c = $('setsuCast'); if (!c) { c = document.createElement('div'); c.id = 'setsuCast'; $('setsuNewP').parentElement.appendChild(c); } if (qc && !c.firstChild) c.innerHTML = qcCastHtml(); c.hidden = !qc; }   // d506
  if (qc && who) n.textContent += `。${n.dataset.at}`;
  $('setsuGo').disabled = qc && !who; if (qc) $('setsuGo').textContent = who ? `${nd ? nd.name : nmI.value.trim() || who.name}で出場する` : '選手を選ぶと出場できます';
}
// d466 (まえ 2026-12-14: グランプリ開始時に名前を入れてもらいやすく、どうしても入らなかったら YOU): for the GP the name box comes
// first, filled in for you (the last name you raced under, else the player profile), lit up gold with a note that the name is
// what the ceremony shows; on PC (no touch) it has the cursor. Left empty, a first press of 出場 asks once (the box flashes),
// a second goes in as YOU
const SETSU_NAME_KEY = 'honorGP.setsuName';
let setsuNameAsked = false;
function setsuNameUi(gp) {
  const inp = $('setsuName'), lb = inp && inp.closest('label'); if (!inp) return;
  setsuNameAsked = false;
  let last = ''; try { last = localStorage.getItem(SETSU_NAME_KEY) || ''; } catch (e) {}
  const prof = typeof players !== 'undefined' && players.cur ? players.cur : '';
  if (setsuMode !== 'qc' && inp.dataset.auto && inp.value === inp.dataset.auto) inp.value = '';   // d559: a QG rider's name does not stay for the other modes
  if (setsuMode === 'qc') { delete inp.dataset.auto; inp.placeholder = '名前を入力'; }   // d507: the character's own name is put in by setsuSync
  else if (gp) { if (!inp.value.trim() || inp.value === 'あなた') inp.value = (last || prof).slice(0, 12); inp.placeholder = '名前を入力（空欄なら YOU）'; }
  else { inp.placeholder = ''; if (!inp.value.trim()) inp.value = last || 'あなた'; }
  if (lb) { lb.style.cssText = gp ? 'font-size:16px;font-weight:700;color:#ffd34d;order:-1' : '';
    let n = $('setsuNameNote'); if (!n) { n = document.createElement('small'); n.id = 'setsuNameNote'; n.style.cssText = 'display:block;font-weight:400;font-size:12px;opacity:.85;margin-top:2px'; lb.appendChild(n); }
    n.textContent = setsuMode === 'qc' ? '名前は変えられます。優勝したらセレモニーに表示されます' : gp ? 'この名前で出場します。優勝したらセレモニーに表示されます' : ''; n.hidden = !gp; }
  inp.style.cssText = gp ? 'font-size:18px;padding:6px 10px;border:2px solid #ffd34d;width:14em;max-width:100%' : '';
}
function setsuStart(mode = 'setsu') {
  setsuMode = mode; const qc = mode === 'qc', gp = mode === 'gp' || qc;
  const sv = setsuLoad(), saved = sv && (gp ? sv.grade === mode : !['gp', 'qc'].includes(sv.grade)) && !(sv.grade === 'gps' && !venueAllowed('omura')) ? sv : null;   // d488: GPシリーズ is closed with 王村
  $('setsuResume').hidden = !saved;
  $('setsuNewH').innerHTML = qc ? '<small>期間限定</small>クイーンズグランプリ' : gp ? '<small>期間限定</small>GRAND PRIX' : '<small>節間モード</small>6日間の開催に参加';
  $('setsuNewP').textContent = qc ? '開催3日目から。女子賞金上位12人が3日間のトライアル（3〜5日目、毎日 11R・12R の2レース、1日1走）で得点を競い、上位6人が最終日12Rの女王決定戦へ。会場はなにわ競艇場のナイター。' : gp ? '賞金上位18人によるトライアル1st・2nd、そしてグランプリ優勝戦へ。賞金順位を選んで出場します（18位は宇城 速水）。シリーズ戦も同時開催。' : '前検日（モーター抽選・整備）→ 予選4日（1日1〜2走・計6走）→ 5日目 準優勝戦 → 最終日 優勝戦。48人の中で得点率を競います。';
  $('setsuGradeL').hidden = gp; if (qc) { qcRankOpts(true); $('setsuGpRank').value = ''; } setsuSync();
  $('setsuGo').textContent = qc ? 'クイーンズグランプリに出場する' : gp ? 'グランプリに出場する' : '新しい節を始める';
  setsuNameUi(gp); if (qc) setsuSync();
  if (saved) $('setsuResumeTxt').textContent = `続き：${saved.grade === 'qc' ? 'クイーンズグランプリ' : saved.grade === 'gp' ? 'グランプリ' : saved.grade === 'gps' ? 'GPシリーズ' : saved.grade === 'sg' ? 'SG' : '一般戦'}・${saved.racers.find(q => q.player).name}・${(saved.grade === 'qc' ? QC.dayJa : saved.grade === 'gp' ? GP.dayJa : saved.grade === 'gps' ? GP.dayJaS : SETSU.dayJa)[saved.day]}`;
  $('pmenu').hidden = true; paused = true; $('setsuNewBox').hidden = false;
  // d467: focus in the same tap that opened the box, so phones open the keyboard at once (a delayed focus gets no keyboard)
  if (gp && !qc && !$('setsuName').closest('label').hidden) { const inp = $('setsuName'); try { inp.focus({ preventScroll: true }); inp.select(); inp.scrollIntoView({ block: 'center' }); } catch (e) {} }
}
if (typeof document !== 'undefined' && document.getElementById('setsu')) {
  $('pmSetsu').addEventListener('click', () => { if (fleet) quitFleet(); setsuStart('setsu'); });
  $('pmReplay').addEventListener('click', () => { rpWasPaused = true; rpFromMenu = true; $('pmenu').hidden = true; rpOpen(0); });
  $('setsuGpRank').addEventListener('change', setsuSync); $('setsuName').addEventListener('input', () => { if (setsuMode === 'qc') $('setsuGo').textContent = `${$('setsuName').value.trim() || qcWho(+$('setsuGpRank').value).name}で出場する`; });
  $('setsuGo').addEventListener('click', () => {
    const asNd = setsuMode === 'qc' && QC.named[+$('setsuGpRank').value];   // d489
    const nm0 = asNd ? asNd.name : $('setsuName').value.trim().slice(0, 12) || (setsuMode === 'qc' ? qcWho(+$('setsuGpRank').value).name : '');
    if ((setsuMode === 'gp' || setsuMode === 'qc') && !nm0 && !setsuNameAsked) {   // d466: one reminder, then YOU
      setsuNameAsked = true; const inp = $('setsuName'); inp.animate([{ boxShadow: '0 0 0 0 #ffd34d' }, { boxShadow: '0 0 0 6px #ffd34d00' }], { duration: 500, iterations: 3 });
      toast('選手名', '名前が空です。このまま「出場」でYOUとして出場します', 'warn'); try { inp.focus(); } catch (e) {} return; }
    const nm = nm0 || (setsuMode === 'gp' || setsuMode === 'qc' ? 'YOU' : 'あなた');
    if (nm0 && setsuMode !== 'qc') try { localStorage.setItem(SETSU_NAME_KEY, nm0); } catch (e) {}
    $('setsuNewBox').hidden = true; setsuNew(nm, $('setsuCls').value, setsuMode === 'gp' || setsuMode === 'qc' ? setsuMode : $('setsuGrade').value, { sex: $('setsuSex').value, weight: +$('setsuWt').value || 0, height: +$('setsuHt').value || 0, season: $('setsuSeason').value, gpRank: $('setsuGpRank') ? +$('setsuGpRank').value : 10, night: $('setsuNight') && ({ '1': true, mid: 'mid', morning: 'morning' })[$('setsuNight').value] || false }); setsuTab = 'ban'; setsuPre = null; setsuOpen(); });
  $('setsuResume').addEventListener('click', () => { $('setsuNewBox').hidden = true; setsu = setsuLoad(); setsuTab = 'ban'; setsuPre = null; setsuOpen(); });
  $('setsuSex').addEventListener('change', e => { $('setsuWt').value = e.target.value === 'f' ? '48' : '53'; });
  // d426 GPモード: 賞金順位 is asked only for it; the mode needs 大村, so it is there only where the venue is (dev for now, the pre-GP release later)
  $('pmGP').hidden = !(typeof venueAllowed === 'function' && venueAllowed('omura'));
  $('pmGP').addEventListener('click', () => { if (fleet) quitFleet(); setsuStart('gp'); });
  if ($('pmQC')) $('pmQC').addEventListener('click', () => { if (fleet) quitFleet(); setsuStart('qc'); });   // d478 女子賞金王決定戦
  if ($('pmChampPv')) { $('pmChampPv').hidden = !(typeof venueDevOn === 'function' && venueDevOn() && venueAllowed('omura')); $('pmChampPv').addEventListener('click', () => champPreview()); }
  if ($('pmQcPv')) { $('pmQcPv').hidden = !(typeof venueDevOn === 'function' && venueDevOn()); $('pmQcPv').addEventListener('click', () => qcEndPreview()); }   // d542 開発版だけ   // d449 開発版だけ
  if ($('pmRealGP')) { $('pmRealGP').hidden = !(typeof venueDevOn === 'function' && venueDevOn() && venueAllowed('omura')); $('pmRealGP').addEventListener('click', gpRealFinalWatch); }   // d477 開発版だけ
  { const o = $('setsuGrade').querySelector('option[value="gps"]'); if (o) o.hidden = o.disabled = !(typeof venueAllowed === 'function' && venueAllowed('omura')); }   // d442: GPシリーズ needs 大村 (like the GP button)
  $('setsuGrade').addEventListener('change', setsuSync); setsuSync();
  $('setsuNewClose').addEventListener('click', () => { $('setsuNewBox').hidden = true; paused = false; last = performance.now(); });
  // a tap is a user gesture: if full screen was lost somewhere, take it back
  for (const id of ['setsuNext', 'setsuDay', 'setsuAll', 'setsuQuit', 'setsuGo', 'setsuResume']) $(id).addEventListener('click', () => { if (orient.full && !document.fullscreenElement) lockLandscape(); });
  $('setsuNext').addEventListener('click', () => {
    const done = setsu.day > 0 && setsuToday().every(r => r.result);
    if (setsu.day === 0 || (done && setsu.day < setsuDays())) setsuNextDay();
    else if (done) { setsuClear(); setsu = null; setsuHide(); paused = false; last = performance.now(); toast('節間モード', '節が終わりました', 'good'); }
    else setsuAdvance('step');
  });
  $('setsuDay').addEventListener('click', () => setsuAdvance('day'));
  $('setsuAll').addEventListener('click', () => askConfirm('節の最後までおまかせで進めますか？（自分のレースもおまかせ）', () => setsuAdvance('setsu')));
  $('setsuQuit').addEventListener('click', () => { setsuSave(); setsuHide(); paused = false; last = performance.now(); toast('節間モード', '中断しました。メニューの「節間モード」から続きができます', 'info'); });
  for (const b of document.querySelectorAll('#setsuTabs button')) b.addEventListener('click', () => { setsuPre = null; setsuTab = b.dataset.t; setsuRender(); });
}


/* ---- GPモード (d426, まえ 2026-12-04/08): the year-end グランプリ at 大村, programmed like the real one (大村's 2026 勝ち上がりチャート).
   60 riders by 獲得賞金: 1–6 start in トライアル2nd (day 3), 7–18 in トライアル1st (days 1–2, 11R/12R), 19–60 the シリーズ戦 (1–10R).
   1st: day 1 枠 fixed by 賞金順位, day 2 A組 (前日11Rの1・3・5着＋12Rの2・4・6着) / B組, 枠 by lot; 得点率 1–6 → 2nd, 7–12 → シリーズ予選 from day 3.
   2nd: day 3 1–3号艇 = 賞金上位組, 4–6号艇 = 1st の得点率順; days 4–5 A/B 組 again; 得点率 1–6 → 最終日12R グランプリ優勝戦 (枠 = 得点率順),
   7–12 → 最終日10R 順位決定戦. The GP 18 are a GPクラス (a cut above the 記念 CPU) on the venue's top 18 motors only. 羽美 never rides here. */
const GP = { trial: 18, total: 60, p1: [[8, 9, 12, 13, 16, 17], [7, 10, 11, 14, 15, 18]], p2: [[[2, 3, 6], [1, 4, 5]], [[1, 4, 5], [2, 3, 6]]],
  // d432 (まえ: 16人は架空の固定メンバー。GPモード専用、本編では作り直す): 賞金順にこの順で並ぶ（プレイヤーの位置は飛ばす）。hair = 抽選3Dの髪色 0黒 1こげ茶 2茶 3明るい茶 4アッシュ
  cast: [
    { name: '天城 剛志', branch: '福岡', age: 38, height: 168, hair: 0, style: '何でもできる絶対王者' },
    { name: '黒瀬 隼人', branch: '大阪', age: 34, height: 165, hair: 0, style: '鋭いスタートからのまくり' },
    { name: '鳴海 大河', branch: '静岡', age: 41, height: 170, hair: 1, style: 'イン戦が鉄板' },
    { name: '一ノ瀬 蓮司', branch: '群馬', age: 29, height: 163, hair: 2, style: '差しの名手' },
    { name: '九条 迅', branch: '兵庫', age: 36, height: 166, hair: 0, style: '全速ターン' },
    { name: '真柴 陽平', branch: '愛知', age: 45, height: 162, hair: 4, style: '整備巧者のベテラン' },
    { name: '霧島 直哉', branch: '佐賀', age: 31, height: 167, hair: 0, style: 'まくり差し' },
    { name: '榊原 圭吾', branch: '東京', age: 39, height: 164, hair: 1, style: '道中の競りに強い' },
    { name: '東雲 航平', branch: '広島', age: 27, height: 169, hair: 3, style: '伸び型の若手' },
    { name: '葛城 豪', branch: '香川', age: 43, height: 161, hair: 0, style: '前付けもするイン屋', pref: "in" },
    { name: '氷室 拓真', branch: '埼玉', age: 30, height: 166, hair: 0, style: '冷静なさばき' },
    { name: '朝比奈 悠', branch: '滋賀', age: 26, height: 160, hair: 2, style: '初出場の新鋭' },
    { name: '伊吹 慎吾', branch: '岡山', age: 37, height: 165, hair: 1, style: 'スタート一撃' },
    { name: '獅堂 光太郎', branch: '山口', age: 48, height: 163, hair: 4, style: '最年長、経験で勝負' },
    { name: '柊 和真', branch: '三重', age: 33, height: 168, hair: 0, style: '外からの全速戦' },
    { name: '早瀬 誠也', branch: '長崎', age: 35, height: 164, hair: 3, style: '地元の水面に強い' }
  ],
  // d436 (まえ: GPの点数は高い、平均でなく点数で順位): the トライアル points (macour 2025, after the 6着 −1 change) and the order by the total
  pts: { 'トライアル1st': [14, 12, 11, 9, 8, 7], 'トライアル2nd': [10, 9, 7, 6, 5, 4] },
  // d440 (まえ 2026-12-12): from this GP an accident that was not the rider's doing (選手責任外) still scores — in the game, put over by a boat that was 妨害失格 for it
  nmPts: { 'トライアル1st': 6, 'トライアル2nd': 3 },
  // d437 (まえ: 速水は差し屋、差しに効く回り足・出足が整備で強化される): each night his motor's 回り足/出足 climb toward
  // (and a little past) what the motor has in it; the papers' marks follow. 伸び is left alone
  seibi: { hayami: { feet: { low: 0.35, mid: 0.5 }, over: { low: 4, mid: 8 } } },
  skillUp: 5, named: { 18: { name: '宇城 速水', sex: 'm', named: 'hayami', height: 168, weight: 52, age: 28, branch: '福岡' } },   // d472 (まえ 2026-12-15 設定画: 28歳・福岡・普段56kg、レースは52まで落としている、身長は168くらい)
  helmet: { hayami: 'hayami_shoki', natsu: 'natsu_seiran', mitsuki: 'mitsuki_lime', kai: 'kai_fenrir', ueda: 'ueda_crow' },   // d444: hfgp3d/helmets/<ID> = replay 09_designs/helmets/<ID>
  dayJaS: ['前検日', '初日（シリーズ予選）', '2日目（シリーズ予選）', '3日目（トライアル1st組が合流）', '4日目（シリーズ予選）', '5日目（シリーズ準優勝戦）', '最終日（シリーズ優勝戦）'],
  dayJa: ['前検日', '初日（トライアル1st）', '2日目（トライアル1st）', '3日目（トライアル2nd）', '4日目（トライアル2nd）', '5日目（トライアル2nd・シリーズ準優）', '最終日（グランプリ優勝戦）'] };
const setsuIsGP = () => !!setsu && ['gp', 'gps', 'qc', 'qcs'].includes(setsu.grade);   // the GP program (GPモード and the 節間 GPシリーズ)
const setsuIsGPS = () => !!setsu && (setsu.grade === 'gps' || setsu.grade === 'qcs');
// d463 (まえ 2026-12-14: GP期間は観客が大満員、歓声が凄い): a GP / GPシリーズ race on the water, or a replay of one (log race.crowd 'full')
const crowdFull = () => {
  if (typeof RPV !== 'undefined' && RPV.on && RPV.P) { const h = RPV.P.d && RPV.P.d.header; return !!(h && h.race && h.race.crowd === 'full'); }
  return !!(fleet && fleet.setsu && setsuIsGP());
};
const setsuDayJa = d => (setsuIsGPS() ? gpEv().dayJaS : setsuIsGP() ? gpEv().dayJa : SETSU.dayJa)[d] || '';
// the GPクラス: the 記念 CPU (race.js KINEN) sharpened a notch — surer start, tighter to the buoy, quicker to read
function gpProf() { const k = DRIVERS.find(d => d.kinen); return { ...k, gp: true, gap: 2.6, grip: 1.06, react: 11, stCls: { shift: -0.012, sd: 0.022, dent: 0.02 } }; }
// d478 (まえ 2026-12-25: 女子の強さは 記念クラスと A1★トップの混合): 賞金1〜6位と固定メンバー（瑞月・甲斐・上田・夏水）は記念クラス、他の架空（8・10・11位）は A1★トップ
// d479 (まえ 2026-12-25 瑞月＝現・最強クイーン): 圧倒的な整備力 — 素性の良し悪しに関係なく日ごとに調子を上げ（3日目 40%・4日目 65%・5日目 85% まで素性との差を詰める）、
// 最終日は素性を完全に引き出したうえで限界を超えた +10（0〜100 の尺度で1割）。走りは GPクラス＋攻撃的（ぶつけてでも割って入る、ツケマイ・まくり差しも多彩）
const QC_MITSUKI = { frac: [0, 0.4, 0.65, 0.85], over: 10, pushMul: 2.1, tsuke: 0.35 };
function qcMitsukiSeibi(q, d) {
  const m = q.motor; if (!m || !m.cur || !m.cap) return;
  for (const k of ['low', 'mid', 'top']) {
    const goal = d >= setsuDays() ? m.cap[k] + QC_MITSUKI.over : m.cur[k] + (m.cap[k] - m.cur[k]) * (QC_MITSUKI.frac[d] || 0);
    if (goal > m.cur[k]) { if (m.ev) m.ev[k] += (goal - m.cur[k]) * 0.8; m.cur[k] = goal; }
  }
}
// the night's 整備 of the 女王決定戦: 瑞月 her own way, 水城 part of the way to what the motor has in it
function qcSeibi(q, d) {
  if (q.named === 'mitsuki') return qcMitsukiSeibi(q, d);
  const c = qcCast(q), m = q.motor; if (!c || !c.seibi || !m || !m.cur || !m.cap) return;
  for (const k of ['low', 'mid', 'top']) { const up = (m.cap[k] - m.cur[k]) * (c.seibi[d] || 0); if (up > 0) { m.cur[k] += up; if (m.ev) m.ev[k] += up * 0.8; } }
}
// d480 (まえ 2026-12-25 夏水: オーソドックス、可もなく不可もなく、差しは得意): d494 (まえ「夏水は弱くしないとな」) 記念クラス → A1★トップ＋1周1Mで差しを選びやすい（race.js NATSU_SASHI）
// d482 (まえ 2026-12-25 甲斐: ターン速度重視、アクロバティックな身体さばきで鋭角ターンを全速に近いスピードで、事故も多い、前付けする):
// 記念クラス＋旋回の握り・ライン・ターン中のレバーを上げる、事故の当たり（hazMul）は B1 並み、志向は イン（前付け）
const QC_KAI = { grip: 1.085, line: 14.6, turnThr: 1.04, lean: 1.06, hazMul: 1.0 };
// d483 (まえ 2026-12-25 上田: 分析力で勝つ — 全艇の位置を俯瞰して動きを読み切る、スタートはどんな状況でも一定で誤差が驚くほど少ない、
// ペラ調整が上手い（瑞月とは違う形で引き出す）、理論派で立ち上がりが速い、長身を生かしたダイナミックなターン):
// 記念＋反応（読み）・先読み距離・ふらつき小、ST の誤差はコースで広がらず小さい（stFlat）、立ち上がり（up）、傾け（lean）、ペラは前検日から 出足+6・回り足+5・伸び+2
const QC_UEDA = { react: 12.5, look0: 23, lookK: 1.05, wobble: 0.004, up: 1.06, lean: 1.05, stCls: { shift: -0.015, sd: 0.008, dent: 0.004 }, stFlat: true, prop: { low: 6, mid: 5, top: 2 } };
// d493 (まえ 2026-12-26): 引き波耐性の選手値。ボート・ペラ・チルト・体重の分は race.js wakeResParts が足し引きする（羽美の 40 は data.js NAMED、ほかの選手は 25）
const QC_WAKE = { mitsuki: 60, kai: 75, ueda: 40, natsu: 30 };
// d509 (まえ 2026-12-27): ぶつかり耐性の選手値（race.js HIT_RES、ほかの選手は 25）。上田＝甲斐の壁になる人、瑞月＝ぶつけに行く側、羽美＝小柄（これまでの当たり負けと同じ大きさ）
const QC_HIT = { ueda: 60, mitsuki: 45, kai: 40, natsu: 25, umi: 10 };
// d511 (まえ 2026-12-27): 上田は 173cm・52kg（表示・見た目・ログ）。「男子と同じはいいが不利になる気はない」→ 走りの計算は、力関係を決めた時の 168cm・50kg のまま
// d521 (まえ 2026-12-28): 甲斐 165→158cm, 夏水 158→157cm — shown / 3D / log only; the race keeps the old heights (rideBody in qcProfOf), like 上田
const QC_UEDA_BODY = { height: 168, weight: 50 };
const QC_KAI_BODY = { height: 165, weight: 48 };   // d522 (まえ 2026-12-28): 甲斐 is shown at 158cm / 47kg (race-day weight); the race keeps 165 / 48
const qcProf = q => { const p = qcProfOf(q); p.holdV = true; if (QC_WAKE[q.named] != null) p.wakeRes = QC_WAKE[q.named]; if (QC_HIT[q.named] != null) p.hitRes = QC_HIT[q.named]; return p; };
const qcCast = q => q ? QC.cast.find(c => q.castId ? c.id === q.castId : !q.player && c.name === q.name) || null : null;   // d506: one of the seven, by name (a 節 begun before d506 knows them too)
const qcProfOf = q => q.named === 'ueda' ? (({ prop, ...p }) => ({ ...DRIVERS.find(d => d.kinen), ...p, ueda: true, rideBody: QC_UEDA_BODY }))(QC_UEDA) : q.named === 'kai' ? { ...DRIVERS.find(d => d.kinen), ...QC_KAI, kai: true, rideBody: QC_KAI_BODY } : q.named === 'mitsuki' ? { ...gpProf(), mitsuki: true } : q.named === 'natsu' ? { ...profFor('TOP', q.skill), natsu: true, rideBody: { height: 158 } } : qcCast(q) ? { ...(qcCast(q).rank <= 6 ? DRIVERS.find(d => d.kinen) : profFor('TOP', q.skill)), ...qcCast(q).prof } : q.gpRank <= 6 || q.qcNamed ? { ...DRIVERS.find(d => d.kinen) } : profFor('TOP', q.skill);
// d495/d496 羽美 (まえ 2026-12-26 羽美の強化): 女王決定戦だけ、1マークまでに内の艇をもっと強く叩きに行き、荒れた水面でも転びにくい。lowK: モーターの弱い所を2倍にしない（失速から滑走に戻るのに平均22秒かかっていた）。ほかのレースの羽美はそのまま
const QC_UMI = { on: true, tataki: { clear: 0, sMax: 0.2, ks: 0.12 }, hazMul: 0.1, lowK: 1, tiltLow: 0.5, mak1M: 11,
  early: { from: 50, gap: 4, mkK: 0.2, slack: 1.5, wake: 0.03, ahead: 25, not1M: false } };   // d499 離れた所から回り始めてマークの横を抜ける (m before the mark it may start; m off the buoy; more per m the boats inside sit out; wake = the most of others' wake it will cross that way)
const qcUmiProf = () => { const p = NAMED_BY('umi').prof; return QC_UMI.on ? { ...p, hitRes: QC_HIT.umi, holdV: true, hazMul: QC_UMI.hazMul, mak1M: QC_UMI.mak1M, sweep: { ...p.sweep, early: QC_UMI.early && { ...p.sweep, ...QC_UMI.early } }, tataki: { ...p.tataki, ...QC_UMI.tataki } } : p; };
const setsuProf = q => q.named === 'umi' && NAMED_BY('umi') ? (setsuIsQC() ? (q.player ? { ...NAMED_BY('umi').prof, hitRes: QC_HIT.umi } : qcUmiProf()) : NAMED_BY('umi').prof) : q.gp && (!q.player || q.named || q.castId) && setsuIsQC() ? qcProf(q) : q.gp && !q.player ? (q.named === 'hayami' ? { ...gpProf(), hayami: true } : q.real ? gpRealProf(q) : gpProf()) : profFor(q.cls, q.player ? null : q.skill);
// d477: a real rider of the GP final — the GPクラス with his own start (his average ST against the GP's ~.12)
function gpRealProf(q) { const p = gpProf(); return { ...p, stCls: { ...p.stCls, shift: p.stCls.shift + (q.real.st - 0.12) } }; }
// d435 (まえ: シリーズ行きの得点計算): the six who go out in トライアル1st take their 1st points into the シリーズ予選 (as the real
// GP does) and ride the 3日目 10R シリーズ復活戦, which counts for 予選 too
function gpSeibi(q, S) {
  const m = q.motor; if (!m || !m.cur || !m.cap) return;
  for (const k in S.feet) { const goal = m.cap[k] + S.over[k], d = (goal - m.cur[k]) * S.feet[k];
    if (d > 0) { m.cur[k] += d; if (m.ev) m.ev[k] += d * 0.8; } }
}
const gpRunsOf = (q, kind) => q.runs.filter(x => x.kind === kind || (kind === '予選' && (x.kind === 'シリーズ復活戦' || (q.gpOut === '1st' && x.kind === 'トライアル1st'))));
const gpRate = (q, kind) => { const r = gpRunsOf(q, kind), t = r.reduce((s, x) => s + x.pts, 0); return GP.pts[kind] ? t : r.length ? t / r.length : 0; };   // トライアル = 合計点, シリーズ予選 = 得点率
// 得点率順 (除外 last; ties: more 1着, then the higher 賞金順位)
// d471 (まえ 2026-12-15 実際と合ってる？; 東スポ 2020GP: 同率・同着順は選考順位＝チャレンジカップ終了時の賞金順位で決まった):
// tie on points → the better placings (more 1着, then more 2着 … 6着) → 賞金順位
const gpPlaceCmp = (a, b, kind) => { const ra = gpRunsOf(a, kind), rb = gpRunsOf(b, kind); for (let k = 1; k <= 6; k++) { const d = rb.filter(x => x.place === k).length - ra.filter(x => x.place === k).length; if (d) return d; } return 0; };
const gpRank = (qs, kind) => qs.slice().sort((a, b) => (a.excl - b.excl) || (gpRate(b, kind) - gpRate(a, kind)) || gpPlaceCmp(a, b, kind) || (a.gpRank - b.gpRank));
const gpByRank = n => setsu.racers.find(q => q.gpRank === n);
// d446 (まえ 2026-12-14, 2022年大村GPの例): a rider 賞典除外 in the トライアル takes no part in the 枠番抽選 and rides 6号艇 (two: 5・6)
const gpExclOut = ids => [...ids.filter(i => !setsu.racers[i].excl), ...ids.filter(i => setsu.racers[i].excl)];
function setsuNewGP(name, opt = {}) {
  // d442 GPシリーズ (まえ 2026-12-13: 節間の選択の一つ、A1トップ以上、3日目からトライアル組が合流): the player is one of the シリーズ 42 (賞金19〜60位, drawn)
  const P = opt.series ? GP.trial + 1 + setsuRand(GP.total - GP.trial) : clamp(Math.round(+opt.gpRank || 10), 1, GP.trial - 1);
  const racers = [], used = new Set([...Object.values(GP.named).map(n => n.name), ...NAMED.map(n => n.name)]);   // d441 (まえ 2026-12-13: GPには羽美は出ない、シリーズにも): 羽美の名前も使わない。ネームドで入るのは GP.named（速水）だけ
  const nm = sex => { const fi = SETSU_MEI.indexOf('美咲'), pool = sex === 'f' ? SETSU_MEI.slice(fi) : SETSU_MEI.slice(0, fi); for (;;) { const s = SETSU_SEI[setsuRand(SETSU_SEI.length)] + ' ' + pool[setsuRand(pool.length)]; if (!used.has(s)) { used.add(s); return s; } } };
  GP.cast.forEach(c => used.add(c.name)); let ci = 0;
  for (let rk = 1; rk <= GP.total; rk++) {
    const player = rk === P, nd = GP.named[rk], gp = rk <= GP.trial, cls = 'TOP';   // d442 (まえ: シリーズは A1トップ以上): all 60 are A1★ (was 31位〜 A1)
    const fx = gp && !player && !nd ? GP.cast[ci++] : null;
    const sex = player ? (opt.series && opt.sex === 'f' ? 'f' : 'm') : nd ? nd.sex : !gp && Math.random() < 0.06 ? 'f' : 'm';   // d430 (まえ: GPは女子選手いない): the 18 are men, the シリーズ戦 keeps a few women
    const q = { id: racers.length, name: player ? (name || 'あなた') : nd ? nd.name : fx ? fx.name : nm(sex), cls, player, gp, gpRank: rk, named: nd ? nd.named : null,
      sex, height: player && opt.height ? clamp(Math.round(+opt.height), 145, 185) : fx ? fx.height : nd && nd.height ? nd.height : heightDraw(sex), hair: fx ? fx.hair : undefined, branch: fx ? fx.branch : nd ? nd.branch : undefined, age: fx ? fx.age : nd ? nd.age : undefined, style: fx ? fx.style : undefined,
      temper: player ? 'normal' : pickW([['calm', 3], ['normal', 5], ['aggr', 2]]), pref: player ? 'waku' : fx && fx.pref ? fx.pref : pickW([['waku', 9], ['in', 0.6], ['out', 0.6]]),
      runs: [], excl: false, tilt: -0.5, prop: 'bal' };
    q.weight = player && opt.weight ? clamp(+opt.weight, 44, 62) : nd && nd.weight ? nd.weight : weightDraw(sex, q.height);
    q.skill = setsuSkillDraw(cls, q.pref, player);
    if (gp && !player) for (const k of ['start', 'turn', 'judge']) q.skill[k] = Math.round(clamp(q.skill[k] + GP.skillUp, 5, 98));
    racers.push(q);
  }
  // 前検 (まえ 2026-12-08): the venue's 60 motors; the top 18 by 2連率 go to the GP 18 — 賞金1〜6位 draw from motors 1〜6,
  // 7〜18位 from motors 7〜18 (a plain lottery each). The player turns the ガラガラ on 前検日 to see theirs (gpGara)
  // d443 (まえ 2026-12-14): at 大村 the motors are the real 場内評価 list (OMURA_MOTORS, real numbers); the order is its 評価順位
  const real = typeof OMURA_MOTORS !== 'undefined' && OMURA_MOTORS.length >= GP.total;
  const pool = real ? OMURA_MOTORS.map(gpRealMotor) : [...Array(60)].map(() => setsuMotorDraw());
  // real: the published 使用モーター — the GP 18 then the シリーズ 42 (2連率 順); the 10 left out are not used
  const order = real ? [...OMURA_GP18.map(n => OMURA_MOTORS.findIndex(r => r[0] === n)), ...OMURA_SERIES.map(n => OMURA_MOTORS.findIndex(r => r[0] === n)), ...pool.map((m, i) => i).filter(i => !OMURA_GP18.includes(OMURA_MOTORS[i][0]) && !OMURA_SERIES.includes(OMURA_MOTORS[i][0])).sort((a, b) => pool[b].m2x - pool[a].m2x)] : pool.map((m, i) => i).sort((a, b) => pool[b].m2 - pool[a].m2); order.forEach((i, r) => pool[i].rank = r + 1);
  const no = i => real ? OMURA_MOTORS[i][0] : i + 11;
  const hi = setsuShuffle(order.slice(0, 6)), mid = setsuShuffle(order.slice(6, GP.trial)), rest = setsuShuffle(order.slice(GP.trial, GP.total));
  for (const q of racers.filter(x => x.gp)) { const m = (q.gpRank <= 6 ? hi : mid).pop(); q.motorNo = no(m); q.motor = pool[m]; }
  racers.filter(x => !x.gp).forEach((q, i) => { q.motorNo = no(rest[i]); q.motor = pool[rest[i]]; });
  const bnos = setsuShuffle([...Array(60).keys()].map(i => i + 11));
  racers.forEach((q, i) => { q.boatNo = bnos[i]; q.boat = setsuBoatDraw(); });
  setsu = { v: 5, day: 0, grade: opt.series ? 'gps' : 'gp', season: 'winter', venue: VENUES_GEO.omura ? 'omura' : 'standard', night: true, envs: {}, racers, races: [], champ: null, log: [], watchAll: false };
  setsuSave();
  return setsu;
}
// d443: one motor of the real 大村 list → the game's motor. 出足/伸び from the marks (☆◎○△), 回り足 from the 7点評価,
// the 評価 pulls the 出足/伸び a little too; 調子 ↗ leaves more to gain by 整備, ↘ less. 2連率 is the real one
const GP_MARK = { S: 72, A: 61, B: 50, N: 45, C: 36, X: 24 }, GP_EVAL = [0, 22, 34, 43, 51, 58, 65, 72];
function gpRealMotor([no, m2, pt, tr, lo, hi, mi, gr]) {
  const e = GP_EVAL[pt] || 50, j = () => gauss() * 2.5, me = mi ? GP_MARK[mi] * 0.7 + e * 0.3 : e;   // 回り足: the published mark for the GP 18, else the 評価
  const cur = { low: GP_MARK[lo] * 0.7 + e * 0.3 + j(), mid: me + j(), top: GP_MARK[hi] * 0.7 + e * 0.3 + j() };
  const room = tr === 'u' ? 9 : tr === 'd' ? 3 : 6, cap = {}; for (const k in cur) cap[k] = clamp(cur[k] + room + setsuU(0, 3), 0, 100);
  const ev = { low: GP_MARK[lo], mid: mi ? GP_MARK[mi] : e + gauss() * 4, top: GP_MARK[hi] };   // the papers = the published marks
  const pl = gauss() * 3, prop = { low: clamp(pl + gauss() * 2.5, -8, 8), mid: clamp(gauss() * 2.5, -8, 8), top: clamp(-pl + gauss() * 2.5, -8, 8) };
  return { cap, cur, stab: 50, dur: pickW([['hi', 3], ['mid', 5], ['lo', 2]]), cond: 1, m2: Math.round(m2), m2x: m2, pts: pt, trend: tr, gpRk: gr || null, evRank: OMURA_MOTORS.findIndex(r => r[0] === no) + 1, ev, prop, prop0: { ...prop }, real: true };
}
// d504: the 12 machines of the 女王決定戦 (data.js SUMINOE_QC_MOTORS) → [{ no, motor }], rank = 2連率 順
const qcMotorPool = () => SUMINOE_QC_MOTORS.map((r, i) => ({ no: r[0], motor: { ...gpRealMotor(r), qc: true, evRank: null, rank: i + 1 } }));
// the finishers in order, then the boats with a mark (F / 転 / 失 …) in 枠 order — for the A/B 組 split
const gpFinish = race => [...race.result.order, ...race.entries.filter(id => !race.result.order.includes(id))];
function gpSplitAB(day, kind) {
  const r11 = setsu.races.find(r => r.day === day && r.R === 11 && r.kind === kind), r12 = setsu.races.find(r => r.day === day && r.R === 12 && r.kind === kind);
  const f11 = gpFinish(r11), f12 = gpFinish(r12), odd = (f, k) => f.filter((_, i) => i % 2 === k);
  return [[...odd(f11, 0), ...odd(f12, 1)], [...odd(f11, 1), ...odd(f12, 0)]];
}
// シリーズ戦: fill races R0..R1 with these riders, everyone once, the ones with the fewest rides so far twice
function gpSeries(day, ids, R0, R1, kind) {
  const seats = (R1 - R0 + 1) * 6, extra = seats - ids.length;
  const rides = id => setsu.racers[id].runs.filter(x => x.day < day).length + Math.random() * 0.9;
  const dbl = ids.slice().sort((a, b) => rides(a) - rides(b)).slice(0, Math.max(0, extra));
  const sgl = setsuShuffle(ids.filter(id => !dbl.includes(id))), half = (R1 - R0 + 1) >> 1, n1 = half * 6 - dbl.length;
  const out = [], chunk = (list, from) => { list = setsuShuffle(list); for (let i = 0; i + 6 <= list.length; i += 6) out.push(setsuRace(day, from + i / 6, kind(from + i / 6), list.slice(i, i + 6))); };
  chunk([...dbl, ...sgl.slice(0, n1)], R0); chunk([...dbl, ...sgl.slice(n1)], R0 + half);
  return out;
}
const gpSeriesIds = () => setsu.racers.filter(q => (!q.gp || q.gpOut === '1st') && !q.kikyo).map(q => q.id);   // d446: 帰郷 riders are off the シリーズ program
function setsuBuildDayGP(d) {
  if (setsu.races.some(r => r.day === d)) return;
  const R = setsu.races, id = n => gpByRank(n).id, T1 = 'トライアル1st', T2 = 'トライアル2nd';
  if (d === 1) GP.p1.forEach((ranks, k) => R.push(setsuRace(1, 11 + k, T1, ranks.map(id), false)));
  if (d === 2) gpSplitAB(1, T1).forEach((ids, k) => R.push(setsuRace(2, 11 + k, T1, gpExclOut(setsuShuffle(ids)), false)));
  if (d === 3) {
    const t1 = gpRank(setsu.racers.filter(q => q.gpRank >= 7 && q.gpRank <= GP.trial), T1);
    t1.forEach((q, i) => { q.t1Rank = i + 1; if (i >= 6) q.gpOut = '1st'; });
    GP.p2.forEach(([seed, up], k) => R.push(setsuRace(3, 11 + k, T2, [...seed.map(id), ...up.map(n => t1[n - 1].id)], false)));
  }
  if (d === 4 || d === 5) gpSplitAB(d - 1, T2).forEach((ids, k) => R.push(setsuRace(d, 11 + k, T2, gpExclOut(setsuShuffle(ids)), false)));
  if (d === 3) {   // 1st 敗退の6人は 10R シリーズ復活戦（枠は1stの順位順）、シリーズの42人は 1〜9R
    const out = setsu.racers.filter(q => q.gpOut === '1st').sort((a, b) => a.t1Rank - b.t1Rank).map(q => q.id);
    R.push(...gpSeries(3, gpSeriesIds().filter(i => !out.includes(i)), 1, 9, () => '予選'), setsuRace(3, 10, 'シリーズ復活戦', out, false));
  } else if (d <= 4) R.push(...gpSeries(d, gpSeriesIds(), 1, 10, () => '予選'));
  if (d === 5) {
    const st = gpRank(setsu.racers.filter(q => gpSeriesIds().includes(q.id)), '予選'), q18 = st.filter(q => !q.excl).slice(0, 18);
    for (const [r, k] of [[10, 0], [9, 1], [8, 2]]) R.push(setsuRace(5, r, '準優勝戦', [0, 1, 2, 3, 4, 5].map(i => q18[i * 3 + k] && q18[i * 3 + k].id).filter(x => x != null), false));
    R.push(...gpSeries(5, st.filter(q => !q18.includes(q)).map(q => q.id), 1, 7, r => r >= 6 ? '特別選抜' : '一般戦'));
  }
  if (d === 6) {
    const t2 = gpRank(setsu.racers.filter(q => q.gp && q.gpOut !== '1st'), T2);
    t2.forEach((q, i) => { q.t2Rank = i + 1; if (i >= 6) q.gpOut = '2nd'; });
    R.push(setsuRace(6, 12, 'グランプリ優勝戦', t2.slice(0, 6).map(q => q.id), false));
    R.push(setsuRace(6, 10, '順位決定戦', t2.slice(6, 12).filter(q => !q.excl).map(q => q.id), false));   // d446: 賞典除外 riders do not ride it
    // シリーズ優勝戦: 準優 1・2着 (3着で埋める), 枠 by the 予選 得点率
    const semis = R.filter(r => r.day === 5 && r.kind === '準優勝戦');
    const ok = i => !(setsu.racers[i].runs.find(x => x.day === 5 && x.kind === '準優勝戦' && (x.mark === 'F' || x.mark === 'L' || x.furyo)));
    const pick = k => semis.map(r => (r.result ? r.result.order : []).filter(ok)[k]).filter(x => x != null);
    const byRate = a => a.sort((x, y) => gpRate(setsu.racers[y], '予選') - gpRate(setsu.racers[x], '予選'));
    const fin = [...byRate(pick(0)), ...byRate(pick(1))]; for (const i of byRate(pick(2))) if (fin.length < 6) fin.push(i);
    const pool = gpSeriesIds().filter(i => !fin.includes(i)); while (fin.length < 6) fin.push(pool.pop());
    R.push(setsuRace(6, 11, 'シリーズ優勝戦', fin, false));
    R.push(...gpSeries(6, gpSeriesIds().filter(i => !fin.includes(i)), 1, 9, r => r >= 8 ? '特別選抜' : '一般戦'));
  }
  R.sort((a, b) => a.day - b.day || a.R - b.R);
}
// the standings the player sees: the GP 18 by where they stand in the トライアル, the シリーズ by its 予選 得点率
function gpStandHtml() {
  const tbl = (title, qs, kind, note) => `<p class="setsu-h">${title}</p><table class="race st"><thead><tr><th>順</th><th>選手</th><th>賞金</th><th>${GP.pts[kind] ? '得点' : '得点率'}</th><th>成績</th></tr></thead><tbody>` +
    qs.map((q, i) => `<tr class="${q.player ? 'me' : ''}"><td class="num">${q.excl ? '除' : i + 1}</td><td class="nm">${setsuEsc(q.name)}</td><td class="num">${q.gpRank}位</td><td class="num">${gpRunsOf(q, kind).length ? (GP.pts[kind] ? gpRate(q, kind) + '点' : gpRate(q, kind).toFixed(2)) : '—'}</td><td class="num runs">${gpRunsOf(q, kind).map(setsuMark).join(' ')}</td></tr>`).join('') + `</tbody></table>${note ? `<p>${note}</p>` : ''}`;
  const d = setsu.day, gp = setsu.racers.filter(q => q.gp);
  let h = '';
  if (d >= 3) h += tbl('トライアル2nd', gpRank(gp.filter(q => q.gpOut !== '1st'), 'トライアル2nd'), 'トライアル2nd', '得点（3走の合計）の上位6人がグランプリ優勝戦（枠は得点順）、7〜12位は最終日10Rの順位決定戦。配点 1着10・2着9・3着7・4着6・5着5・6着4。');
  h += tbl('トライアル1st', gpRank(gp.filter(q => q.gpRank >= 7), 'トライアル1st'), 'トライアル1st', '得点（2走の合計）の上位6人がトライアル2ndへ。配点 1着14・2着12・3着11・4着9・5着8・6着7。7〜12位はシリーズ戦に合流（1stの得点を持ち越し、3日目10Rのシリーズ復活戦から）。賞金1〜6位は3日目のトライアル2ndから出場。');
  h += tbl('シリーズ戦 予選', gpRank(setsu.racers.filter(q => gpSeriesIds().includes(q.id)), '予選'), '予選', '予選得点率の上位18人が5日目の準優勝戦へ、準優の上位がシリーズ優勝戦へ。トライアル1st 敗退組は1stの得点とシリーズ復活戦を含めた得点率。');
  return h;
}
function gpSummary() {
  const me = setsuMe(), wins = me.runs.filter(x => x.place === 1).length;
  const fin = me.runs.find(x => x.kind === 'グランプリ優勝戦'), pos = me.runs.find(x => x.kind === '順位決定戦'), sf = me.runs.find(x => x.kind === 'シリーズ優勝戦');
  const where = fin ? `グランプリ優勝戦 ${setsuMark(fin)}着` : pos ? `順位決定戦 ${setsuMark(pos)}着（トライアル2nd 敗退）` : sf ? `シリーズ優勝戦 ${setsuMark(sf)}着（トライアル1st 敗退）` : me.gpOut === '1st' ? 'トライアル1st 敗退' : '—';
  if (!me.gp) { const semi = me.runs.find(x => x.kind === '準優勝戦');   // d442 GPシリーズ
    return `<p>あなたのGPシリーズ：賞金${me.gpRank}位 ・ ${me.runs.length}走 ${wins}勝 ・ シリーズ予選得点率 ${gpRate(me, '予選').toFixed(2)}${me.excl ? '（賞典除外）' : ''} ・ ${sf ? 'シリーズ優勝戦 ' + setsuMark(sf) + '着' : semi ? '準優 ' + setsuMark(semi) + '着' : '予選敗退'}</p>`; }
  return `<p>あなたのグランプリ：賞金${me.gpRank}位で出場 ・ ${me.runs.length}走 ${wins}勝 ・ ${where}</p>`;
}

// 前検日のモーター抽選 (まえ 2026-12-08: ガラガラ回すだけのミニゲーム)
function gpGaraHtml() {
  const me = setsuMe(), from = setsuIsQC() ? '2連率上位の12機' : me.gpRank <= 6 ? 'GP使用モーター1〜6位の6機' : 'GP使用モーター7〜18位の12機';
  const drum = `<svg id="garaDrum" viewBox="-60 -60 120 120" width="150" height="150" style="display:block;margin:6px auto;transition:transform 1.7s cubic-bezier(.3,.1,.2,1)">
    <polygon points="0,-50 35,-35 50,0 35,35 0,50 -35,35 -50,0 -35,-35" fill="#c8102e" stroke="#ffd34d" stroke-width="4"/>
    <polygon points="0,-30 21,-21 30,0 21,21 0,30 -21,21 -30,0 -21,-21" fill="none" stroke="#ffd34d" stroke-width="2" opacity=".7"/>
    <circle r="6" fill="#ffd34d"/><line x1="0" y1="0" x2="0" y2="-50" stroke="#ffd34d" stroke-width="2"/></svg>`;
  if (!me.gara) return `<p class="setsu-h">前検日：モーター抽選</p><p>${setsuIsQC() ? '' : `賞金${me.gpRank}位の`}あなたは<b>${from}</b>から引きます。ガラガラを回してください。</p>${drum}
    <div id="garaBall" style="text-align:center;min-height:40px;font-size:22px;font-weight:700"></div><div class="row" style="justify-content:center"><button class="btn" id="sGara">ガラガラを回す</button></div>`;
  return `<p class="setsu-h">前検日：モーター・ボートの抽選</p><p>あなたは <b>${me.motorNo}号機</b>（2連率 ${me.motor.real ? me.motor.m2x.toFixed(me.motor.gpRk ? 2 : 1) : me.motor.m2}%・${me.motor.qc ? `12機中${me.motor.rank}位` : me.motor.real && me.motor.gpRk ? `${me.motor.rank <= 18 ? 'GP' : 'シリーズ'}使用モーター${me.motor.rank}位・ランク${me.motor.gpRk}` : `場内${me.motor.rank}位`}）、<b>${me.boatNo}号艇</b>を引きました。「整備」でチルトとペラを決めて、${setsuIsQC() ? '3日目' : '初日'}へ進みます。</p>` + setsuMotorLine(me)
    + (setsuIsQC() ? `<p>2連率上位の12機だけを、12人で抽選します（賞金順位による差はありません）。</p>` : `<p>グランプリの18人は2連率上位の18機（GP使用モーター）だけを使います（賞金1〜6位は上位6機から、7〜18位は残りの12機から抽選）。シリーズ戦はシリーズ使用モーター42機から抽選。</p>`);
}
function gpGaraSpin() {
  const me = setsuMe(), d = $('garaDrum'), b = $('sGara'), ball = $('garaBall'); if (!d || me.gara) return;
  b.disabled = true; d.style.transform = 'rotate(1440deg)';
  setTimeout(() => {
    const gold = me.motor.rank <= 6;
    ball.innerHTML = `<span style="display:inline-block;width:46px;height:46px;line-height:46px;border-radius:50%;background:${gold ? '#ffd34d' : '#fff'};color:#111;transform:scale(0);transition:transform .35s">${me.motorNo}</span>`;
    requestAnimationFrame(() => { const s = ball.firstChild; if (s) s.style.transform = 'scale(1)'; });
    me.gara = true; setsuSave();
    setTimeout(setsuRender, 1300);
  }, 1750);
}

// トライアルの枠番抽選 (まえ 2026-12-08: 赤い封筒、中に艇番色の札。ドラフトみたいな封筒を引く。箱からではなく並んだ封筒を選ぶ。6人並んで一斉に開封して掲げる)
// on the days the 枠 go by lot (1st 2日目, 2nd 4・5日目): six envelopes in a row, the six riders take one each in turn
// (得点率の高い順, ties like the standings), then all open together and hold up their 枠番. The lot decides my race's lanes.
function gpDrawRace() {
  if (!setsuIsGP() || setsuTab !== 'ban' || setsuPre || !(setsuIsQC() ? [2, 3] : [2, 4, 5]).includes(setsu.day)) return null;
  const me = setsuMe(); if (me.excl) return null;   // d446: excluded = no draw, 6号艇
  return setsuToday().find(r => /^トライアル/.test(r.kind) && r.entries.includes(me.id) && !r.drawn && !r.result) || null;
}
function gpLot(r) {
  if (!r.lot) { const dr = r.entries.filter(id => !setsu.racers[id].excl);   // d446: the excluded keep the last lanes
    r.lot = { order: gpRank(dr.map(id => setsu.racers[id]), r.kind).map(q => q.id), env: setsuShuffle([...Array(dr.length).keys()]), out: r.entries.filter(id => setsu.racers[id].excl), pick: {}, open: false }; setsuSave(); }
  return r.lot;
}
const gpLotNext = lot => lot.order.find(id => !(id in lot.pick));   // undefined when all have one — an id can be 0 (the player): test with == null, never !next
const gpLotTaken = (lot, s) => Object.keys(lot.pick).find(id => lot.pick[id] === s);
let gpLotTimer = 0, gpLot3d = false, gpLotWait = 0;
function gpDrawHtml() { return `<div id="gpDrawBox">${gpDrawInner()}</div>`; }
// a rider: before the opening, the envelope held at the chest; after, the 枠番 card held up over the head
function gpFigure(q, lane, up) {
  const c = up ? LANE_COL[lane] : null, me = q.player;
  const card = up ? `<rect x="15" y="2" width="40" height="34" rx="3" fill="${c[0]}" stroke="#ffd34d" stroke-width="1.5"/><text x="35" y="29" text-anchor="middle" font-size="26" font-weight="700" fill="${c[1]}">${lane + 1}</text>`
    : `<rect x="23" y="70" width="24" height="17" rx="2" fill="#c8261f" stroke="#7d1010"/><text x="35" y="82" text-anchor="middle" font-size="8" fill="#fff">枠番</text>`;
  const arms = up ? `<path d="M22 62 L16 34 M48 62 L54 34" stroke="${me ? '#c43a2e' : '#26364a'}" stroke-width="6" stroke-linecap="round"/>`
    : `<path d="M22 62 L25 78 M48 62 L45 78" stroke="${me ? '#c43a2e' : '#26364a'}" stroke-width="6" stroke-linecap="round"/>`;
  return `<svg viewBox="0 0 70 120" width="62" height="106" class="${up ? 'gp-up' : ''}" style="transition:transform .5s;${up ? 'transform:translateY(14px)' : ''}">
    <circle cx="35" cy="48" r="9" fill="#e9c9a8"/><path d="M26 44 Q35 32 44 44 Z" fill="${me ? '#c43a2e' : '#26364a'}"/>
    <rect x="21" y="58" width="28" height="36" rx="7" fill="${me ? '#c43a2e' : '#26364a'}"/><rect x="24" y="94" width="9" height="22" fill="#1d2633"/><rect x="37" y="94" width="9" height="22" fill="#1d2633"/>${arms}${card}</svg>`;
}
function gpDrawInner() {
  const r = gpDrawRace(); if (!r) return '';
  const lot = gpLot(r), me = setsuMe(), next = gpLotNext(lot), Q = id => setsu.racers[id];
  let h = `<p class="setsu-h">${r.R}R ${r.kind}：枠番抽選</p><p>封筒を引く順番は${r.kind}の得点率の高い順です（同点は1着の数、次に賞金順位）。</p>`;
  h += `<p style="font-size:13px">${lot.order.map((id, i) => { const on = id === next && !lot.open; return `<span style="display:inline-block;margin:2px 4px;padding:1px 6px;border-radius:4px;${on ? 'background:#ffd34d;color:#222;font-weight:700;' : ''}${Q(id).player ? 'text-decoration:underline;' : ''}">${i + 1}. ${setsuEsc(Q(id).name)} <small>${gpRate(Q(id), r.kind).toFixed(2)}</small></span>`; }).join('')}</p>`;
  if (next != null) {   // d462: the player's id is 0 — `if (next)` took my turn for 'all drawn' and opened the 3D stage without my envelope
    const mine = next === me.id;
    h += `<div style="display:flex;flex-wrap:wrap;justify-content:center">${lot.env.map((_, s) => s).map(s => { const t = gpLotTaken(lot, s);
      return `<div style="text-align:center;margin:4px;width:66px"><button class="gp-env" data-env="${s}" ${t || !mine ? 'disabled' : ''} style="width:62px;height:84px;border:2px solid ${t ? '#777' : '#ffd34d'};border-radius:6px;background:linear-gradient(160deg,#e0453c,#a61e1e);color:#fff;font-weight:700;font-size:13px;opacity:${t ? .35 : 1};cursor:${mine && !t ? 'pointer' : 'default'};transition:transform .3s">枠番</button><div style="font-size:11px;min-height:15px">${t ? setsuEsc(Q(t).name) : ''}</div></div>`; }).join('')}</div>`;
    h += `<p style="text-align:center;font-size:16px">${mine ? '<b>あなたの番です。封筒を1つ選んでください。</b>' : `${setsuEsc(Q(next).name)} が選んでいます…`}</p>`;
  } else {
    // everyone has one: the six stand in a row (in the order they drew) and open together
    h += `<div style="display:flex;justify-content:center;flex-wrap:wrap">${lot.order.map(id => `<div style="text-align:center;width:70px"><div style="height:110px">${gpFigure(Q(id), lot.env[lot.pick[id]], lot.open)}</div><div style="font-size:11px;${Q(id).player ? 'color:#ffd34d;font-weight:700' : ''}">${setsuEsc(Q(id).name)}</div></div>`).join('')}</div>`;
    h += lot.open ? `<p style="text-align:center;font-size:18px">あなたは <b>${lot.env[lot.pick[me.id]] + 1}号艇</b> です</p><div class="row" style="justify-content:center"><button class="btn" id="gpLotDone">番組を見る</button></div>`
      : `<div class="row" style="justify-content:center"><button class="btn" id="gpLotOpen" ${gpLot3d && performance.now() < gpLotWait ? 'disabled' : ''}>${gpLot3d && performance.now() < gpLotWait ? '準備しています…' : '一斉に開封'}</button></div>`;
  }
  return h;
}
function gpDrawPaint() {
  const box = $('gpDrawBox'); if (!box) return;
  box.innerHTML = gpDrawInner(); gpDrawWire();
}
function gpDrawWire() {
  if (CHAMP_SCREEN.preview) return;   // d449 試写: no 枠番抽選 on the way
  const r = gpDrawRace(); if (!r) return;
  const lot = gpLot(r), me = setsuMe(), next = gpLotNext(lot);
  for (const e of document.querySelectorAll('#gpDrawBox [data-env]')) e.addEventListener('click', () => gpDrawPick(e));
  const open2d = () => {
    lot.open = true; const ent = []; for (const id of lot.order) ent[lot.env[lot.pick[id]]] = id; ent.push(...(lot.out || [])); r.entries = ent; setsuSave();
    gpDrawPaint(); requestAnimationFrame(() => requestAnimationFrame(() => { for (const s of document.querySelectorAll('#gpDrawBox svg.gp-up')) s.style.transform = 'translateY(0)'; }));
  };
  const kind = id => { const q = setsu.racers[id]; return { model: q.named || null, f: q.sex === 'f' }; };
  if (!lot.open && !lot.pre) { Object.defineProperty(lot, 'pre', { value: 1 }); import('./gpdraw3d.js').then(() => window.GPDraw3D.prepare(lot.order.map(kind))).catch(() => {}); }   // d539: fetch the figures while the envelopes are drawn (not saved with the 節)
  const start3d = next == null && !lot.open && !gpLot3d;
  if (start3d) { gpLot3d = true; gpLotWait = performance.now() + 8000; $('gpDrawBox').innerHTML = gpDrawInner(); setTimeout(() => { if (gpLot3d && gpDrawRace() === r && !lot.open) gpDrawPaint(); }, 8100); }   // the button waits for the stage; a slow line gets the flat one after 8 s
  const op = $('gpLotOpen'); if (op) op.addEventListener('click', open2d);
  // d429 (まえ: 選んだらこの画面に): once all six hold one, the 3D stage — they line up, the call, open together, hold up the 枠番
  if (start3d) {
    const ent = []; for (const id of lot.order) ent[lot.env[lot.pick[id]]] = id; ent.push(...(lot.out || []));
    const hash = t => [...String(t)].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
    const list = lot.order.map(id => { const q = setsu.racers[id]; return { name: q.name, lane: lot.env[lot.pick[id]], height: q.height, hair: q.hair != null ? q.hair : hash(q.regNo || q.name), me: !!q.player, ...kind(id) }; });
    import('./gpdraw3d.js').then(() => window.GPDraw3D.prepare(list)).then(() => gpDrawRace() !== r || lot.open ? void (gpLot3d = false) : window.GPDraw3D.play({ racers: list, onDone: () => { gpLot3d = false; r.entries = ent; r.drawn = true; delete r.lot; setsuSave(); setsuRender(); } }))
      .catch(e => { console.warn('gpdraw3d', e); gpLot3d = false; open2d(); });
  }
  const dn = $('gpLotDone'); if (dn) dn.addEventListener('click', () => { r.drawn = true; delete r.lot; setsuSave(); setsuRender(); });
  // the CPU riders take theirs one after another
  clearTimeout(gpLotTimer);
  if (next != null && next !== me.id) gpLotTimer = setTimeout(() => {
    if (gpDrawRace() !== r || gpLotNext(lot) !== next) return;
    const free = lot.env.map((_, s) => s).filter(s => !gpLotTaken(lot, s));
    lot.pick[next] = free[setsuRand(free.length)]; setsuSave(); gpDrawPaint();
  }, 900);
}
function gpDrawPick(el) {
  const r = gpDrawRace(); if (!r) return;
  const lot = gpLot(r), me = setsuMe(), s = +el.dataset.env;
  if (gpLotNext(lot) !== me.id || gpLotTaken(lot, s)) return;
  el.style.transform = 'translateY(-10px) scale(1.1)';
  lot.pick[me.id] = s; setsuSave();
  setTimeout(gpDrawPaint, 500);
}

// the 得点率 a race card shows: the GP's トライアル / シリーズ予選 rate for its own group, else the 節's 予選 rate
function setsuRateFor(q, race) {
  if (!setsuIsGP()) return setsuRate(q);
  if (q.gp && setsuIsQC()) return gpRate(q, QC.trialKind);
  if (q.gp && (/トライアル|グランプリ|順位決定/.test(race.kind))) return gpRate(q, q.gpOut === '1st' || (q.gpRank >= 7 && race.day <= 2) ? 'トライアル1st' : 'トライアル2nd');
  return gpRate(q, '予選');
}
function gpMeLine(me) {
  if (setsuIsQC()) { const k = me.gp ? QC.trialKind : '予選'; return `${k === '予選' ? 'シリーズ予選 得点率 ' + gpRate(me, k).toFixed(2) : 'トライアル 得点 ' + gpRate(me, k) + '点'}${me.excl ? '（賞典除外）' : ''}  `; }
  const k = !me.gp || me.gpOut === '1st' ? '予選' : setsu.day >= 3 || me.gpRank <= 6 ? 'トライアル2nd' : 'トライアル1st';
  return `${k === '予選' ? 'シリーズ予選 得点率 ' + gpRate(me, k).toFixed(2) : k + ' 得点 ' + gpRate(me, k) + '点'}${me.excl ? '（賞典除外）' : ''}  `;
}
// d477 (まえ 2026-12-20, 開発版だけ): 実際の第41回グランプリ優勝戦（2026-12-20 大村12R）のメンバーで、全員CPUの特殊モード。
// 出走表（omurakyotei.jp）: 枠・名前・支部・年齢・体重、モーター番号と当日の評価（出・伸・回、7点評価）、ST は 全国のコース別平均ST と
// 枠番別過去10走の平均ST の間。当日の気象: 曇り・向かい風（北）2m・波1cm、ナイター
const GP_REAL_FINAL = {
  date: '2026-12-20', R: 12, kind: 'グランプリ優勝戦', env: { dir: '向かい風', wind: 2, wave: 1, rain: false },
  // [名前, 支部, 年齢, 体重, モーター番号, 7点評価, 出, 伸, 回, ST]
  riders: [['山田 康二', '佐賀', 38, 52.0, 41, 7, 'A', 'A', 'B', .115], ['宮地 元輝', '佐賀', 40, 52.0, 29, 7, 'A', 'A', 'A', .11],
           ['池田 浩二', '愛知', 48, 51.5, 20, 5, 'B', 'B', 'A', .10], ['丸野 一樹', '滋賀', 35, 52.2, 45, 6, 'A', 'B', 'A', .11],
           ['山口 剛', '広島', 44, 52.0, 38, 6, 'A', 'A', 'B', .15], ['西山 貴浩', '福岡', 39, 52.0, 59, 5, 'B', 'B', 'A', .155]] };
// a fresh GP (nothing saved) whose 最終日12R is the real final: six of the 18 become the real riders, the race is made by hand
function gpRealFinalSetup() {
  setsuNew('YOU', 'TOP', 'gp', { gpRank: 17 });
  const ids = [];
  GP_REAL_FINAL.riders.forEach(([name, branch, age, wt, mno, pt, lo, hi, mi, st], i) => {
    const q = setsu.racers.find(x => x.gp && !x.player && !x.named && !ids.includes(x.id));
    const row = (typeof OMURA_MOTORS !== 'undefined' && OMURA_MOTORS.find(r => r[0] === mno)) || [mno, 40, pt, 'f', lo, hi, mi];
    Object.assign(q, { name, branch, age, weight: wt, height: 165, hair: undefined, style: undefined, temper: 'normal', pref: 'waku', real: { st },
      motorNo: mno, motor: gpRealMotor([mno, row[1], pt, 'f', lo, hi, mi, row[7]]) });
    q.motor.cur = { ...q.motor.cur }; ids.push(q.id);
  });
  setsu.day = 6; setsu.races = setsu.races.filter(r => r.day !== 6);
  const race = setsuRace(6, GP_REAL_FINAL.R, GP_REAL_FINAL.kind, ids, false);
  const V = venueOf(setsu.venue), e = envRace(V, setsuDayEnv(6), GP_REAL_FINAL.R);
  race.env = { ...e, ...GP_REAL_FINAL.env, stab: false, laps: 3 };
  setsu.races.push(race); setsu.realFinal = true;
  return race;
}
// d477 特殊モード（開発版だけ）: the real final with all six on CPU — raced out of sight first, then shown from its log at real speed
// with the replay's broadcast cameras (自動（中継風）), then the ceremony for the winner and the end roll
function gpRealFinalWatch() {
  if (CHAMP_SCREEN.preview || typeof setsuNew !== 'function') return;
  if (fleet) quitFleet();
  CHAMP_SCREEN.preview = true; CHAMP_SCREEN.real = true; initAudio();
  $('pmenu').hidden = true; paused = true;
  const cv = document.createElement('div'); cv.id = 'rfWait';
  cv.style.cssText = 'position:fixed;inset:0;z-index:70;background:#05070d;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#ffe3a0;font-family:"Hiragino Mincho ProN","Yu Mincho",serif;text-align:center;transition:opacity 1.2s';
  cv.innerHTML = `<div style="font-size:min(2.4vw,4vh);letter-spacing:.3em;opacity:.8">第41回 グランプリ</div><div style="font-size:min(6vw,10vh);font-weight:700;letter-spacing:.2em;margin:.2em 0">優勝戦</div>
    <div style="font-size:min(1.8vw,3vh);opacity:.85;line-height:1.9">${GP_REAL_FINAL.riders.map((r, i) => `${i + 1}号艇　${setsuEsc(r[0])}（${setsuEsc(r[1])}）`).join('<br>')}</div>
    <div id="rfMsg" style="margin-top:1.4em;font:600 14px/1.4 system-ui,sans-serif;color:#cdd6e6;opacity:.75">レースを準備しています…</div>`;
  document.body.appendChild(cv);
  const fail = e => { console.warn('real final', e); cv.remove(); CHAMP_SCREEN.real = false; champPreviewEnd(); };
  setTimeout(() => {
    try {
      for (const e of document.querySelectorAll('#gpDraw3d')) e.remove();
      const race = gpRealFinalSetup(); setsuRun(race, false); paused = true;
      const step = () => {
        if (!CHAMP_SCREEN.preview) return;
        for (let k = 0; k < 240 && fleet && fleet.setsu && !fleet.resShown; k++) fleetStep(1 / 120);
        if (fleet && fleet.setsu && !fleet.resShown) return requestAnimationFrame(step);
        gpRealFinalShow(cv).catch(fail);
      };
      requestAnimationFrame(step);
    } catch (e) { fail(e); }
  }, 60);
}
async function gpRealFinalShow(cv) {
  $('resBox').hidden = true;
  const after = () => { CHAMP_SCREEN.real = false; paused = true; $('resBox').hidden = true; if (fleet && fleet.setsu) setsuRaceDone(); };
  let d = null;
  try { const R = VR.rec; if (R && R.state === 'RECORDING') { if (R.endT == null) VR.finish('partial', time, '優勝戦'); VR.coast(); }
    const f = await VR.file(null); if (f && f.blob) d = await rpvParse(f.blob); } catch (e) { d = null; }
  if (!d || !(window.View3D && !View3D.error)) { cv.remove(); return after(); }
  rpvStart(d); rpvDisp(true); rpvCamSet('v3:direct'); RPV.rate = 1; RPV.play = true;
  document.body.classList.add('rpvrec');   // the replay's own buttons out of the way, as in the recording view
  const tag = document.createElement('div'); tag.id = 'rfTag';
  tag.style.cssText = 'position:fixed;left:2%;top:3%;z-index:61;color:#fff;font:700 15px/1.4 system-ui,sans-serif;text-shadow:0 1px 4px #000;pointer-events:none;letter-spacing:.08em';
  tag.innerHTML = '第41回グランプリ　優勝戦<br><span style="font-weight:500;font-size:12px;opacity:.8">実際の出走メンバーで再現（全員CPU・ゲーム内のシミュレーション）</span>';
  document.body.appendChild(tag);
  const skip = document.createElement('button'); skip.className = 'btn ghost'; skip.textContent = 'セレモニーへ';
  skip.style.cssText = 'position:fixed;right:2%;bottom:3%;z-index:61'; document.body.appendChild(skip);
  cv.style.opacity = 0; setTimeout(() => cv.remove(), 1300);
  let over = false;
  const end = () => { if (over) return; over = true; tag.remove(); skip.remove(); document.body.classList.remove('rpvrec'); try { rpvClose(); } catch (e) {} after(); };
  skip.addEventListener('click', end);
  const t1 = RPV.P.t1;
  const tick = () => { if (over) return; if (!RPV.on) return end(); if (RPV.t >= t1 - .05) { RPV.play = false; return setTimeout(end, 2500); } RPV.play = true; requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
}
// d478 (まえ 2026-12-25: 体験版の女子賞金王バージョン、クイーンズクライマックス通りの参加条件とトライアル): the GP machinery with the
// real QC program — 女子賞金上位12人のトライアル（3日目〜5日目に 6人×2R、1日1走）、配点 10-9-7-6-5-4（責任外3点）、合計上位6人が
// 最終日12R 女王決定戦（得点1位が1号艇）、7〜12位は10R 順位決定戦。13〜54位の42人はシリーズ戦（初日〜4日目 予選、初日12R
// シリーズドリーム戦、5日目 準優、最終日11R シリーズ優勝戦）。会場は住之江＝なにわ競艇場、冬のナイター
// トライアル初日の組は賞金順で2組（1位・2位が1号艇）、2・3戦目は前日の着順の奇偶で入れ替え・枠は抽選（正確な組分けは未確認、仮）
// d505: 大会の名前＝クイーンズグランプリ（QG）、最終日12R の名前＝女王決定戦
const QC = { trial: 12, total: 12, final: '女王決定戦', trialKind: 'トライアル',
  p1: [[2, 3, 6, 7, 10, 11], [1, 4, 5, 8, 9, 12]],   // 11R / 12R, 枠 = 賞金順
  // まえ 2026-12-25: 1・6・7・9・12位は固定のネームド、他は個性なしの架空（プレイヤーはこの7人の枠から選んで代わりに出る）
  named: { 1: { name: '湖上 瑞月', named: 'mitsuki', height: 165, weight: 47, branch: '群馬' }, 6: { name: '甲斐 クリス', named: 'kai', height: 158, weight: 47 },
           7: { name: '上田 勝子', named: 'ueda', height: 173, weight: 52 }, 9: { name: '瀬戸内 羽美', named: 'umi', height: 145, weight: 41, branch: '岡山' },
           12: { name: '宇城 夏水', named: 'natsu', height: 157, weight: 46, branch: '福岡' } },
  // d506 (まえ 2026-12-26: 12位までの女性に名前と、適当に能力と性格を): rank = 賞金順位, skill = 0–100（A1★トップの基準が82）,
  // prof = その人だけの走り（2〜5位は記念クラス、8・10・11位は A1★トップが土台。画面にクラスは出さない）
  cast: [
    { id: 'ayano', rank: 2, name: '北条 綾乃', branch: '静岡', age: 34, height: 160, temper: 'calm', skill: { start: 86, turn: 86, judge: 92, course: [84, 66, 50, 48, 42, 38] }, prof: { react: 11.5 },
      style: 'インから手堅く逃げる', nature: '冷静沈着。表情を変えず、勝っても一礼だけ' },
    { id: 'saki', rank: 3, name: '真壁 紗季', branch: '福岡', age: 31, height: 157, temper: 'aggr', skill: { start: 92, turn: 86, judge: 79, course: [50, 45, 78, 78, 55, 46] }, prof: { stCls: { shift: -0.02, sd: 0.022, dent: 0.02 } },
      style: 'センターから握ってまくる', nature: '負けず嫌い。負けた日は誰より遅くまで残る' },
    { id: 'haruka', rank: 4, name: '神崎 遥', branch: '大阪', age: 29, height: 159, temper: 'normal', skill: { start: 83, turn: 89, judge: 86, course: [50, 80, 64, 50, 50, 46] }, prof: { sashiP: 0.6, up: 1.02 },
      style: '相手が空けた所を差す', nature: 'おしゃべりなムードメーカー。水の上では別人' },
    { id: 'chihiro', rank: 5, name: '水城 千尋', branch: '香川', age: 36, height: 156, temper: 'calm', skill: { start: 82, turn: 84, judge: 90, course: [58, 56, 55, 54, 52, 50] }, prof: { wakeRes: 35 }, seibi: [0, 0.25, 0.4, 0.55, 0.7],
      me: 'あなたが乗っても、日ごとにモーターが良くなる', style: '日ごとに機を仕上げてくる', nature: '面倒見のいい職人肌。工具の貸し借りで友達が増える' },
    { id: 'rin', rank: 8, name: '早乙女 凛', branch: '埼玉', age: 27, height: 161, temper: 'aggr', skill: { start: 85, turn: 87, judge: 78, course: [42, 45, 56, 68, 78, 74] }, prof: {},
      style: '外から全速で勝負する', nature: '怖いもの知らず。瑞月に正面から勝つと公言している' },
    { id: 'natsumi', rank: 10, name: '朝比奈 菜摘', branch: '愛知', age: 33, height: 155, temper: 'calm', skill: { start: 81, turn: 84, judge: 88, course: [55, 55, 55, 55, 55, 55] }, prof: { wakeRes: 45 },
      me: 'あなたが乗っても、引き波に強い', style: '荒れた水面でも着を拾う', nature: 'のんびり屋。粘り強く、最後まであきらめない' },
    { id: 'aoi', rank: 11, name: '藤堂 葵', branch: '岡山', age: 30, height: 158, temper: 'normal', skill: { start: 92, turn: 82, judge: 79, course: [55, 50, 62, 66, 52, 48] }, prof: { stCls: { shift: -0.028, sd: 0.034, dent: 0.05 } },
      style: '当たれば速いスタート一撃', nature: '気分屋。乗っている日は手がつけられない' }],
  // 5人の紹介（出場選手の一覧に出す）
  alias: { 1: '絶対女王', 6: '白銀の獣', 7: '漆黒の鴉', 9: '最速中学生', 12: '今日も元気です' },   // d513 異名（まえ 2026-12-27）
  about: { 1: ['現・最強クイーン', '詳しいことは、誰も知らない'], 6: ['前付けから、鋭角ターンを全速に近い速さで', '身体能力は随一。そのぶん転覆も多い'],
           7: ['全艇の動きを読み切る。ペラ調整も得意', '理論派。甲斐のためなら壁になる'], 9: ['チルト3.0で大外から全速まくり', '小柄なダッシュ屋。整備は苦手'], 12: ['クセのない正攻法。差しが得意', '可もなく不可もなく、が持ち味'] },
  dayJa: ['前検日', '3日目（トライアル第1戦）', '4日目（トライアル第2戦）', '5日目（トライアル第3戦）', '最終日（女王決定戦）'],
  dayJaS: ['前検日', '3日目（トライアル第1戦）', '4日目（トライアル第2戦）', '5日目（トライアル第3戦）', '最終日（女王決定戦）'],
  days: 4,   // まえ 2026-12-25: シリーズ無し、トライアル3日（1日 11R・12R の2レース）＋最終日
  ranks: [2, 3, 4, 5, 8, 10, 11],
  // d489 (まえ 2026-12-26: 女王決定戦でネームドを選べるように): what the player gets riding as her (the start and the line are the player's own)
  // 瑞月 is not in it (まえ 2026-12-26: 瑞月だけは使えないように) — always the CPU to beat
  asNamed: { 6: '旋回の食いつきが良く、引き波にも強い。そのぶん転覆しやすい', 7: 'ペラ調整で出足・回り足がいつも一段上。引き波にもやや強い', 9: '小柄で伸びる。チルト3.0でも流れずに回れるが、引き波には弱い', 12: 'クセのないオーソドックスな乗り味' } };
GP.pts['トライアル'] = [10, 9, 7, 6, 5, 4]; GP.nmPts['トライアル'] = 3;
const setsuIsQC = () => !!setsu && (setsu.grade === 'qc' || setsu.grade === 'qcs');
const gpFinalKind = () => setsuIsQC() ? QC.final : 'グランプリ優勝戦';
const gpEv = () => setsuIsQC() ? QC : GP;
const setsuDays = () => setsuIsQC() ? QC.days : SETSU.days;
function setsuNewQC(name, opt = {}) {
  const P = QC.ranks.includes(+opt.gpRank) || QC.asNamed[+opt.gpRank] ? +opt.gpRank : QC.ranks[0];   // d489: a named rider's 順位 = ride as her
  const racers = [], used = new Set([...Object.values(QC.named).map(n => n.name), ...QC.cast.map(c => c.name), ...NAMED.map(n => n.name)]);
  const nm = () => { const fi = SETSU_MEI.indexOf('美咲'), pool = SETSU_MEI.slice(fi); for (;;) { const s = SETSU_SEI[setsuRand(SETSU_SEI.length)] + ' ' + pool[setsuRand(pool.length)]; if (!used.has(s)) { used.add(s); return s; } } };
  let ci = 0;
  for (let rk = 1; rk <= QC.total; rk++) {
    const player = rk === P, nd = QC.named[rk], gp = rk <= QC.trial, fx = gp && !nd ? QC.cast[ci++] : null;
    const q = { id: racers.length, name: nd ? nd.name : player ? (name || 'あなた') : fx ? fx.name : nm(), cls: 'TOP', player, gp, gpRank: rk, named: nd ? nd.named || null : null, qcNamed: !!nd,
      sex: 'f', castId: fx ? fx.id : null, height: nd ? nd.height : fx ? fx.height : heightDraw('f'), branch: nd ? nd.branch : fx ? fx.branch : undefined, age: fx ? fx.age : undefined,
      temper: player ? 'normal' : fx ? fx.temper : nd && nd.named === 'mitsuki' ? 'aggr' : nd && nd.named === 'ueda' ? 'calm' : pickW([['calm', 3], ['normal', 5], ['aggr', 2]]), pref: nd && nd.named === 'kai' && !player ? 'in' : 'waku', runs: [], excl: false, tilt: player && nd && nd.named === 'umi' ? 3 : -0.5, prop: 'bal' };
    q.weight = nd && nd.weight ? nd.weight : weightDraw('f', q.height);
    q.skill = setsuSkillDraw('TOP', q.pref, player && !nd);
    if (fx && !player) q.skill = JSON.parse(JSON.stringify(fx.skill));
    else if (gp && (!player || nd)) for (const k of ['start', 'turn', 'judge']) q.skill[k] = Math.round(clamp(q.skill[k] + 3, 5, 98));
    racers.push(q);
  }
  // モーター: 全機の抽選（前検日にガラガラ）
  const pool = setsuShuffle(qcMotorPool()); racers.forEach((q, i) => { q.motorNo = pool[i].no; q.motor = pool[i].motor; });   // d504: 上位12機を12人で抽選（賞金順位による差なし）
  const bnos = setsuShuffle([...Array(QC.total)].map((_, i) => i + 11)); racers.forEach((q, i) => { q.boatNo = bnos[i]; q.boat = setsuBoatDraw(); });
  setsu = { v: 5, day: 0, grade: 'qc', season: 'winter', venue: VENUES_GEO.suminoe ? 'suminoe' : 'standard', night: true, envs: {}, racers, races: [], champ: null, log: [], watchAll: false };
  setsuSave();
  return setsu;
}
const qcSeriesIds = () => setsu.racers.filter(q => !q.gp && !q.kikyo).map(q => q.id);
function setsuBuildDayQC(d) {
  if (setsu.races.some(r => r.day === d)) return;
  const R = setsu.races, id = n => gpByRank(n).id, T = QC.trialKind;
  if (d === 1) QC.p1.forEach((ranks, k) => R.push(setsuRace(1, 11 + k, T, ranks.map(id), false)));
  if (d === 2 || d === 3) gpSplitAB(d - 1, T).forEach((ids, k) => R.push(setsuRace(d, 11 + k, T, gpExclOut(setsuShuffle(ids)), false)));
  if (d === 4) {
    const t = gpRank(setsu.racers.filter(q => q.gp), T);
    t.forEach((q, i) => { q.t2Rank = i + 1; if (i >= 6) q.gpOut = 'trial'; });
    R.push(setsuRace(4, 10, '順位決定戦', t.slice(6, 12).filter(q => !q.excl && !q.kikyo).map(q => q.id), false));
    R.push(setsuRace(4, 12, QC.final, t.slice(0, 6).map(q => q.id), false));
  }
  R.sort((a, b) => a.day - b.day || a.R - b.R);
}
// d506: 出場選手の一覧（賞金順位・名前・走り・人柄）。racers = the 節's own twelve, or none before it starts
function qcCastHtml(racers) {
  const row = rk => { const q = racers && racers.find(x => x.gpRank === rk), nd = QC.named[rk], c = nd || QC.cast.find(x => x.rank === rk), own = q && q.player && !nd, t = nd ? QC.about[rk] : [c.style, c.nature];   // own: riding as one of the seven, under a name of her own
    return `<tr class="${q && q.player ? 'me' : ''}"><td class="num" style="white-space:nowrap">${rk}位</td><td class="nm">${setsuEsc(own ? q.name : c.name)}<br><small>${(own ? 'あなた・' : '') + ([c.branch, c.age && c.age + '歳', c.height + 'cm'].filter(Boolean).join('・'))}</small></td><td style="white-space:normal;text-align:left">${nd && QC.alias[rk] ? `<b style="color:#ffd34d">${QC.alias[rk]}</b><br>` : ''}${t[0]}<br><small>${t[1]}</small></td></tr>`; };
  return `<details class="qc-cast" style="margin:8px 0;text-align:left"><summary style="cursor:pointer;font-weight:700">出場選手12人（賞金ランキング順）</summary><div class="tablewrap"><table class="race st"><thead><tr><th>賞金</th><th>選手</th><th>走りと人柄</th></tr></thead><tbody>${Array.from({ length: QC.total }, (_, i) => row(i + 1)).join('')}</tbody></table></div></details>`;
}
function qcStandHtml() {
  const tbl = (title, qs, kind, note) => `<p class="setsu-h">${title}</p><table class="race st"><thead><tr><th>順</th><th>選手</th><th>賞金</th><th>${GP.pts[kind] ? '得点' : '得点率'}</th><th>成績</th></tr></thead><tbody>` +
    qs.map((q, i) => `<tr class="${q.player ? 'me' : ''}"><td class="num">${q.excl ? '除' : i + 1}</td><td class="nm">${setsuEsc(q.name)}</td><td class="num">${q.gpRank}位</td><td class="num">${gpRunsOf(q, kind).length ? (GP.pts[kind] ? gpRate(q, kind) + '点' : gpRate(q, kind).toFixed(2)) : '—'}</td><td class="num runs">${gpRunsOf(q, kind).map(setsuMark).join(' ')}</td></tr>`).join('') + `</tbody></table><p style="font-size:12px;opacity:.8;line-height:1.6;margin:8px 0 0">${note}</p>`;
  return tbl('トライアル', gpRank(setsu.racers.filter(q => q.gp), QC.trialKind), QC.trialKind, '3走の合計点の上位6人が最終日12Rの女王決定戦（枠は得点順）、7〜12位は10Rの順位決定戦。配点 1着10・2着9・3着7・4着6・5着5・6着4。減点：待機行動違反 −3、転覆・落水など選手責任の失格・欠場 −2（責任外は＋3）、不良航法 −7、妨害失格・F・L −10。')
;
}
function qcSummary() {
  const me = setsuMe(), wins = me.runs.filter(x => x.place === 1).length;
  const fin = me.runs.find(x => x.kind === QC.final), pos = me.runs.find(x => x.kind === '順位決定戦'), sf = me.runs.find(x => x.kind === 'シリーズ優勝戦'), semi = me.runs.find(x => x.kind === '準優勝戦');
  if (false) return `<p>あなたのシリーズ戦：賞金${me.gpRank}位 ・ ${me.runs.length}走 ${wins}勝 ・ 予選得点率 ${gpRate(me, '予選').toFixed(2)}${me.excl ? '（賞典除外）' : ''} ・ ${sf ? 'シリーズ優勝戦 ' + setsuMark(sf) + '着' : semi ? '準優 ' + setsuMark(semi) + '着' : '予選敗退'}</p>`;
  return `<p>あなたのクイーンズグランプリ：賞金${me.gpRank}位で出場 ・ ${me.runs.length}走 ${wins}勝 ・ ${fin ? QC.final + ' ' + setsuMark(fin) + '着' : pos ? '順位決定戦 ' + setsuMark(pos) + '着（トライアル敗退）' : '—'}</p>`;
}
