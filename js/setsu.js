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
const setsuEv = (q, k) => q.motor.ev[k] + ((q.motor.prop || {})[k] || 0) * 0.7 + (k === 'mid' && q.boat ? (q.boat.turn - 50) * 0.15 : 0);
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
  const sg = grade === 'sg';
  const racers = [], used = new Set();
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
  return { low: c.low + pr.low + my.low, mid: c.mid + pr.mid + my.mid, top: c.top + pr.top + my.top };
}
// the machine as the engine sees it. noisy: this race's spread (安定性); env: today's water/air
function setsuMotor(q, env, noisy) {
  const mo = q.motor, bt = q.boat || { turn: 50, ride: 50, drag: 50 }, f = setsuFeet(q);
  const min = SETSU.minWt[q.sex] || 52, w = setsuEffWt(q);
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
function setsuRows(race) {
  return race.entries.map((id, i) => {
    const q = setsu.racers[id];
    return { no: i + 1, sid: id, name: q.name, prof: setsuProf(q), skill: q.player ? null : q.skill, pref: q.player ? 'waku' : q.pref,
             key: i + 1 + (q.pref === 'in' && !q.player ? -2.6 : q.pref === 'out' && !q.player ? 2.6 : 0) + Math.random() * 0.1,
             temper: q.temper, motor: setsuMotor(q, setsuRaceEnv(race), true), col: LANE_COL[i],
             body: { sex: q.sex, height: q.height || SETSU.body.ref, weight: q.weight, rideWt: setsuEffWt(q) } };
  });
}
// instant result: Plackett–Luce on course × skill × machine, with the odd フライング and 転覆
function setsuQuick(race, omakase) {
  const res = { order: [], marks: {}, st: {}, fouls: {}, quick: true };
  const pool = [], env = setsuRaceEnv(race), we = setsuWaterEnv(env);
  race.entries.forEach((id, i) => {
    const q = setsu.racers[id], safe = q.player && omakase, m = setsuMotor(q, env, true);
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
    if (res.fouls && res.fouls[id]) pts += SETSU.foulPts * res.fouls[id];
    const fr = res.furyo && res.furyo[id] || 0;
    if (fr) { pts += SETSU.furyoPts * fr; q.furyo = (q.furyo || 0) + fr; }
    if (mark === '失') pts += SETSU.dqPts;   // d167: 妨害失格 −15
    q.runs.push({ day: race.day, R: race.R, kind: race.kind, waku: i + 1, place, mark, pts, st: res.st[id], furyo: fr || 0, self: !!(q.player && res.self) });
    if (mark === 'F' || mark === 'L' || mark === '失' || (q.furyo || 0) >= 2) q.excl = true;
    if (q.motor && q.motor.cond != null) q.motor.cond = Math.max(0.93, q.motor.cond - (SETSU.wear[q.motor.dur] || 0.004) - (mark === '転' || mark === '落' ? 0.015 : 0));
  });
  if ((race.kind === '優勝戦' || race.kind === 'グランプリ優勝戦') && res.order.length) setsu.champ = res.order[0];
}
function setsuMyToast(race) {
  const me = setsuMe(), x = me.runs.find(r => r.day === race.day && r.R === race.R); if (!x) return;
  toast(`${race.R}R ${race.kind}`, x.mark ? `あなた ${x.mark}` : `あなた ${x.place}着（${x.pts}点）`, x.place === 1 ? 'good' : x.mark ? 'bad' : 'info');
}
function setsuSave() { try { localStorage.setItem(SETSU.key, JSON.stringify(setsu)); } catch (e) {} }
function setsuLoad() { try { const s = JSON.parse(localStorage.getItem(SETSU.key) || 'null'); return s && s.v === 5 ? s : null; } catch (e) { return null; } }
function setsuClear() { try { localStorage.removeItem(SETSU.key); } catch (e) {} }

/* ---- flow ---- */
let setsuTab = 'ban', setsuPre = null;   // setsuPre: the race of mine waiting to start (pre-race panel)
function setsuOpen() { paused = true; $('setsu').hidden = false; setsuRender(); }
function setsuHide() { $('setsu').hidden = true; }
// run the day forward: instant results until a race that needs me (mine, or one marked to watch)
function setsuAdvance(mode = 'step') {
  if (!setsu) return;
  if (setsu.day === 0) { setsuNextDay(); if (mode !== 'setsu') return; }
  for (const race of setsuToday()) {
    if (race.result) continue;
    const mine = setsuHasMe(race);
    if (mine && mode === 'step') { setsuPre = race; setsuRender(); return; }
    if (!mine && race.watch && mode === 'step') { setsuRun(race, false); return; }
    setsuRecord(race, setsuQuick(race, mine));
  }
  setsuSave();
  if (mode === 'setsu' && setsu.day < SETSU.days) { setsuNextDay(); setsuAdvance('setsu'); return; }
  setsuRender();
}
function setsuNextDay() {
  if (setsu.day >= SETSU.days) return;
  setsu.day++; setsuBuildDay(setsu.day);
  for (const q of setsu.racers) if (q.motor && q.motor.cond != null) q.motor.cond += (1 - q.motor.cond) * SETSU.recover;
  { const me = setsuMe(); if (me) me.form = Math.round(clamp(me.form == null ? 50 + gauss() * 18 : me.form * 0.5 + 25 + gauss() * 16, 5, 95)); }   // 調子（仮）: drifts day to day
  // 整備 overnight (AP later)
  for (const q of setsu.racers) if (q.named && GP.seibi[q.named]) gpSeibi(q, GP.seibi[q.named]);
  setsuPre = null; setsuTab = 'ban'; setsuSave(); setsuRender();   // d182: these had slipped into the comment above, so 翌日へ moved the day without redrawing or saving it
}
// on the water: my race (I ride) or a race I watch
function setsuRun(race, ride) {
  const rows = setsuRows(race), me = setsuMe();
  const myNo = ride ? race.entries.indexOf(me.id) + 1 : null;
  if (ride) { playerTilt = me.tilt; const ts = $('tiltSel'); if (ts) ts.value = String(me.tilt); }
  setsuHide(); setsuPre = null; paused = false; last = performance.now(); initAudio();
  if (!$('slitPhoto').hidden) $('slitPhoto').hidden = true;
  const env = setsuRaceEnv(race);
  startEntry(myNo, 'race', { rows, setsu: { race }, env: setsuWaterEnv(env) });
  toast(`${setsuDayJa(setsu.day)} ${race.R}R ${race.kind}`, (ride ? `${myNo}号艇で出走` : '観戦中（「結果へ」で飛ばせます）') + ' ・ ' + setsuEnvTxt(env), 'info');
}
// the race on the water is over: read the result off the fleet
function setsuRaceDone(abandon) {
  const f = fleet, race = f.setsu.race;
  const res = { order: [], marks: {}, st: {}, fouls: {}, self: !!f.playerNo };
  for (const r of f.rank) {
    res.st[r.sid] = r.st;
    if (r.entryViol && r.entryViol.length) res.fouls[r.sid] = r.entryViol.length;
    if (r.fouls) (res.furyo || (res.furyo = {}))[r.sid] = r.fouls;
    if (r.flying) res.marks[r.sid] = 'F';
    else if (r.st != null && r.st > 1) res.marks[r.sid] = 'L';
    else if (r.out) res.marks[r.sid] = r.out === '落水' ? '落' : '転';
    else if (abandon && r.player) res.marks[r.sid] = '欠';
    else if (r.dq) res.marks[r.sid] = '失';
    else if (r.fin != null || r.skipped) res.order.push(r.sid);
  }
  // still out on the course (cut short): in their running order
  for (const r of f.rank) if (!res.marks[r.sid] && !res.order.includes(r.sid)) res.order.push(r.sid);
  if (runLog) runLogEnd('節間');
  fleet = null; waterEnv = null; $('order').hidden = true; refreshFleetUi();
  setsuRecord(race, res); setsuSave();
  if (res.self) setsuMyToast(race);
  setsuOpen();
}
// 観戦をやめる: the rest of this race is worked out instantly
function setsuSkipWatch() {
  const race = fleet.setsu.race;
  fleet = null; waterEnv = null; $('order').hidden = true; refreshFleetUi();
  setsuRecord(race, setsuQuick(race, false)); setsuSave(); setsuOpen();
}

/* ---- screen ---- */
const setsuClsJa = c => c === 'TOP' ? 'A1★' : c;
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
    return `<tr class="${q.player ? 'me' : ''}"><td>${setsuChip(i)}</td><td class="nm">${setsuEsc(q.name)}<small> ${q.sex === 'f' ? '♀' : ''}${q.height ? q.height + 'cm ' : ''}${setsuEffWt(q)}kg${setsuBestCourse(q) ? ` 得意${setsuBestCourse(q)}c` : ''}</small></td><td>${setsuClsJa(q.cls)}</td><td class="num">${setsuRateFor(q, race).toFixed(2)}</td><td class="num">${setsuMotorTag(q)}<small>(${q.motor.m2}%)</small> <small>${['low', 'mid', 'top'].map(k => setsuEvMark(setsuEv(q, k))).join('')}</small></td><td class="num pl">${run ? setsuMark(run) : ''}</td><td class="num">${st}</td></tr>`;
  }).join('');
  return `<table class="race st"><thead><tr><th>枠</th><th>選手</th><th>級</th><th>得点率</th><th>モーター<small>(2連率) 出回伸</small></th><th>着</th><th>ST</th></tr></thead><tbody>${rows}</tbody></table>`;
}
function setsuRender() {
  if (!setsu) return;
  const me = setsuMe(), st = setsuStandings(), myRank = st.indexOf(me) + 1;
  const d = setsu.day;
  $('setsuTitle').innerHTML = `<small>${setsuIsGP() ? `グランプリ（賞金${me.gpRank}位）` : setsu.grade === 'sg' ? 'SG競走' : '一般戦'} ・ ${setsuEsc(me.name)}（${setsuClsJa(me.cls)}）</small>${setsuDayJa(d)}`;
  $('setsuMeLine').textContent = d === 0 ? `モーター ${me.motorNo}号機（2連率 ${me.motor.m2}%）・ボート ${me.boatNo}号艇`
    : (setsuIsGP() ? gpMeLine(me) : `得点率 ${setsuRate(me).toFixed(2)}（${me.excl ? '賞典除外' : myRank + '位/48'}）  `) + me.runs.map(setsuMark).join(' ');
  for (const b of document.querySelectorAll('#setsuTabs button')) b.classList.toggle('on', b.dataset.t === setsuTab && !setsuPre);
  const body = $('setsuBody'); let h = '';
  const done = d > 0 && setsuToday().every(r => r.result);
  if (setsuPre) {
    h += `<p class="setsu-h">${setsuPre.R}R ${setsuPre.kind} — あなたは${setsuPre.entries.indexOf(me.id) + 1}号艇</p><p>${setsuEnvTxt(setsuRaceEnv(setsuPre))}</p><p>今日の調子（仮）：${me.form ?? 50}　— 高いほどスタートの「イケるっ」が出やすく当たりやすい。低いと弱気の「早いっ」に騙されやすく、高すぎると浮ついた「イケるっ」が混じる</p>`;
    h += `<div class="row"><button class="btn" id="sRide">自分で走る</button><button class="btn ghost" id="sAuto">おまかせ（安全運転）</button><button class="btn ghost" id="sBack">戻る</button></div>`;
    h += setsuRaceTable(setsuPre) + setsuSeibi() + `<p>おまかせは無理をしない走りで、フライングや事故は起きませんが、着順は自分で走るより落ちやすくなります。</p>`;
  } else if (setsuTab === 'ban') {
    if (gpDrawRace()) h += gpDrawHtml();
    else if (d === 0 && setsuIsGP()) h += gpGaraHtml();
    else if (d === 0) h += `<p class="setsu-h">前検日：モーター・ボートの抽選</p><p>あなたは <b>${me.motorNo}号機</b>（2連率 ${me.motor.m2}%）、<b>${me.boatNo}号艇</b>を引きました。「整備」でチルトとペラを決めて、初日へ進みます。</p>` + setsuMotorLine(me) + `<p>上位機の行き先：${setsu.racers.filter(q => q.motor.rank <= 6).sort((x, y) => x.motor.rank - y.motor.rank).map(q => `${setsuMotorTag(q)}(${q.motor.m2}%) ${setsuEsc(q.name)}`).join('、') || 'なし'}</p>` + `<p>開催：${(SETSU.season[setsu.season] || SETSU.season.spring).ja}${({ mid: '・ミッドナイト', morning: '・モーニング' })[setsu.night] || (setsu.night ? '・ナイター' : '')}・${venueOf(setsu.venue).name}・水質 ${venueOf(setsu.venue).water}${venueOf(setsu.venue).tide.amp > 0 ? '（潮の満ち引きあり）' : ''}。風は日によって強弱があり、1日に何度か向きが変わります。</p>`;
    else for (const race of setsuToday()) {
      const mine = setsuHasMe(race);
      const watch = !race.result && !mine ? `<label class="wt"><input type="checkbox" data-w="${race.R}" ${race.watch ? 'checked' : ''}>観戦</label>` : '';
      h += `<div class="setsu-r ${mine ? 'mine' : ''} ${race.result ? 'done' : ''}"><div class="setsu-rh"><b>${race.R}R</b> ${race.kind}${mine ? ' <span class="tag">出走</span>' : ''}${watch}<br><small>${setsuEnvTxt(setsuRaceEnv(race))}</small></div>${setsuRaceTable(race)}</div>`;
    }
    if (d === SETSU.days && done) {
      const c = setsu.racers[setsu.champ];
      h = `<p class="setsu-h">優勝 ${c ? setsuEsc(c.name) + '（' + setsuClsJa(c.cls) + '）' : '—'}${c && c.player ? ' — おめでとう！' : ''}</p>` + setsuSummary() + (() => { const f = setsu.races.find(r => r.kind === '優勝戦' || r.kind === 'グランプリ優勝戦'); return f ? `<div class="setsu-r mine"><div class="setsu-rh"><b>12R</b> ${f.kind}</div>${setsuRaceTable(f)}</div>` : ''; })() + h;
    }
  } else if (setsuTab === 'rank' && setsuIsGP()) {
    h += gpStandHtml();
  } else if (setsuTab === 'rank') {
    h += `<table class="race st"><thead><tr><th>順</th><th>選手</th><th>級</th><th>得点率</th><th>成績</th></tr></thead><tbody>` +
      st.map((q, i) => `<tr class="${q.player ? 'me' : ''}"><td class="num">${q.excl ? '除' : i + 1}</td><td class="nm">${setsuEsc(q.name)}</td><td>${setsuClsJa(q.cls)}</td><td class="num">${setsuRate(q).toFixed(2)}</td><td class="num runs">${q.runs.map(setsuMark).join(' ')}</td></tr>`).join('') + `</tbody></table><p>予選は 1着10・2着8・3着6・4着4・5着2・6着1点の平均（得点率）。不良航法は${SETSU.furyoPts}点（2回で賞典除外、準優勝戦なら優勝戦に乗れません）。妨害失格は${SETSU.dqPts}点で賞典除外。フライング・出遅れは賞典除外（準優・優勝戦に乗れません）。上位18人が5日目の準優勝戦へ、準優の1・2着が優勝戦へ。</p>`;
  } else if (setsuTab === 'seibi') {
    h += setsuMotorLine(me) + setsuSeibi();
  }
  body.innerHTML = h;
  const cd = $('setsu').querySelector('.card'); if (cd) cd.scrollTop = 0;
  const nx = $('setsuNext');
  nx.hidden = !!setsuPre || (setsuIsGP() && d === 0 && !me.gara) || !!gpDrawRace();   // d426: the ガラガラ first
  nx.textContent = d === 0 ? '初日へ' : done ? (d < SETSU.days ? '翌日へ' : '節を終える') : '次のレースへ';
  $('setsuDay').hidden = !!setsuPre || d === 0 || done || !!gpDrawRace();
  $('setsuAll').hidden = !!setsuPre || (d === SETSU.days && done);
  wireSetsuBody();
}
function setsuMotorLine(q) {
  const mo = q.motor, bt = q.boat || {}, adj = setsuAdjWt(q);
  const rk = mo.rank === 1 ? '★エース機（2連率 場内1位）' : mo.rank <= 6 ? `上位機（2連率 場内${mo.rank}位）` : `2連率 場内${mo.rank}位/60`;
  return `<p>モーター ${q.motorNo}号機 2連率 ${mo.m2}% ・ ${rk}<br>`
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
  const ride = $('sRide'); if (ride) ride.addEventListener('click', () => setsuRun(setsuPre, true));
  const auto = $('sAuto'); if (auto) auto.addEventListener('click', () => { const r = setsuPre; setsuPre = null; setsuRecord(r, setsuQuick(r, true)); setsuSave(); setsuMyToast(r); setsuRender(); });
  const back = $('sBack'); if (back) back.addEventListener('click', () => { setsuPre = null; setsuRender(); });
}
// d433 (まえ: GPモードは節間から独立、メニューの一番上に GRAND PRIX): the same 節 machinery, its own entry and start box
let setsuMode = 'setsu';
function setsuSync() {
  if (typeof document === 'undefined' || !$('setsuGpRankL')) return;
  const gp = setsuMode === 'gp';
  $('setsuGpRankL').hidden = !gp; $('setsuCls').parentElement.hidden = gp; $('setsuSeason').parentElement.hidden = $('setsuNight').parentElement.hidden = gp;
  // d431 (まえ: GPは男子しか選べない。女子初のGPは本編の大目標): the 女子 option is off for the GP
  const sx = $('setsuSex'), fo = sx.querySelector('option[value="f"]'); fo.disabled = gp; if (gp && sx.value === 'f') { sx.value = 'm'; $('setsuWt').value = '53'; }
}
function setsuStart(mode = 'setsu') {
  setsuMode = mode; const gp = mode === 'gp';
  const saved = setsuLoad() && (setsuLoad().grade === 'gp') === gp ? setsuLoad() : null;
  $('setsuResume').hidden = !saved;
  $('setsuNewH').innerHTML = gp ? '<small>期間限定</small>GRAND PRIX' : '<small>節間モード</small>6日間の開催に参加';
  $('setsuNewP').textContent = gp ? '賞金上位18人によるトライアル1st・2nd、そしてグランプリ優勝戦へ。賞金順位を選んで出場します（18位は宇城 速水）。シリーズ戦も同時開催。' : '前検日（モーター抽選・整備）→ 予選4日（1日1〜2走・計6走）→ 5日目 準優勝戦 → 最終日 優勝戦。48人の中で得点率を競います。';
  $('setsuGradeL').hidden = gp; setsuSync();
  $('setsuGo').textContent = gp ? 'グランプリに出場する' : '新しい節を始める';
  if (saved) $('setsuResumeTxt').textContent = `続き：${saved.grade === 'gp' ? 'グランプリ' : saved.grade === 'sg' ? 'SG' : '一般戦'}・${saved.racers.find(q => q.player).name}・${(saved.grade === 'gp' ? GP.dayJa : SETSU.dayJa)[saved.day]}`;
  $('pmenu').hidden = true; paused = true; $('setsuNewBox').hidden = false;
}
if (typeof document !== 'undefined' && document.getElementById('setsu')) {
  $('pmSetsu').addEventListener('click', () => { if (fleet) quitFleet(); setsuStart('setsu'); });
  $('pmReplay').addEventListener('click', () => { rpWasPaused = true; rpFromMenu = true; $('pmenu').hidden = true; rpOpen(0); });
  $('setsuGo').addEventListener('click', () => { $('setsuNewBox').hidden = true; setsuNew($('setsuName').value.trim().slice(0, 12), $('setsuCls').value, setsuMode === 'gp' ? 'gp' : $('setsuGrade').value, { sex: $('setsuSex').value, weight: +$('setsuWt').value || 0, height: +$('setsuHt').value || 0, season: $('setsuSeason').value, gpRank: $('setsuGpRank') ? +$('setsuGpRank').value : 10, night: $('setsuNight') && ({ '1': true, mid: 'mid', morning: 'morning' })[$('setsuNight').value] || false }); setsuTab = 'ban'; setsuPre = null; setsuOpen(); });
  $('setsuResume').addEventListener('click', () => { $('setsuNewBox').hidden = true; setsu = setsuLoad(); setsuTab = 'ban'; setsuPre = null; setsuOpen(); });
  $('setsuSex').addEventListener('change', e => { $('setsuWt').value = e.target.value === 'f' ? '48' : '53'; });
  // d426 GPモード: 賞金順位 is asked only for it; the mode needs 大村, so it is there only where the venue is (dev for now, the pre-GP release later)
  $('pmGP').hidden = !(typeof venueAllowed === 'function' && venueAllowed('omura'));
  $('pmGP').addEventListener('click', () => { if (fleet) quitFleet(); setsuStart('gp'); });
  $('setsuGrade').addEventListener('change', setsuSync); setsuSync();
  $('setsuNewClose').addEventListener('click', () => { $('setsuNewBox').hidden = true; paused = false; last = performance.now(); });
  // a tap is a user gesture: if full screen was lost somewhere, take it back
  for (const id of ['setsuNext', 'setsuDay', 'setsuAll', 'setsuQuit', 'setsuGo', 'setsuResume']) $(id).addEventListener('click', () => { if (orient.full && !document.fullscreenElement) lockLandscape(); });
  $('setsuNext').addEventListener('click', () => {
    const done = setsu.day > 0 && setsuToday().every(r => r.result);
    if (setsu.day === 0 || (done && setsu.day < SETSU.days)) setsuNextDay();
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
  // d437 (まえ: 速水は差し屋、差しに効く回り足・出足が整備で強化される): each night his motor's 回り足/出足 climb toward
  // (and a little past) what the motor has in it; the papers' marks follow. 伸び is left alone
  seibi: { hayami: { feet: { low: 0.35, mid: 0.5 }, over: { low: 4, mid: 8 } } },
  skillUp: 5, named: { 18: { name: '宇城 速水', sex: 'm', named: 'hayami' } },
  dayJa: ['前検日', '初日（トライアル1st）', '2日目（トライアル1st）', '3日目（トライアル2nd）', '4日目（トライアル2nd）', '5日目（トライアル2nd・シリーズ準優）', '最終日（グランプリ優勝戦）'] };
const setsuIsGP = () => !!setsu && setsu.grade === 'gp';
const setsuDayJa = d => (setsuIsGP() ? GP.dayJa : SETSU.dayJa)[d] || '';
// the GPクラス: the 記念 CPU (race.js KINEN) sharpened a notch — surer start, tighter to the buoy, quicker to read
function gpProf() { const k = DRIVERS.find(d => d.kinen); return { ...k, gp: true, gap: 2.6, grip: 1.06, react: 11, stCls: { shift: -0.012, sd: 0.022, dent: 0.02 } }; }
const setsuProf = q => q.gp && !q.player ? (q.named === 'hayami' ? { ...gpProf(), hayami: true } : gpProf()) : profFor(q.cls, q.player ? null : q.skill);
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
const gpRank = (qs, kind) => qs.slice().sort((a, b) => (a.excl - b.excl) || (gpRate(b, kind) - gpRate(a, kind)) || (gpRunsOf(b, kind).filter(x => x.place === 1).length - gpRunsOf(a, kind).filter(x => x.place === 1).length) || (a.gpRank - b.gpRank));
const gpByRank = n => setsu.racers.find(q => q.gpRank === n);
function setsuNewGP(name, opt = {}) {
  const P = clamp(Math.round(+opt.gpRank || 10), 1, GP.trial - 1);
  const racers = [], used = new Set(Object.values(GP.named).map(n => n.name));
  const nm = sex => { const fi = SETSU_MEI.indexOf('美咲'), pool = sex === 'f' ? SETSU_MEI.slice(fi) : SETSU_MEI.slice(0, fi); for (;;) { const s = SETSU_SEI[setsuRand(SETSU_SEI.length)] + ' ' + pool[setsuRand(pool.length)]; if (!used.has(s)) { used.add(s); return s; } } };
  GP.cast.forEach(c => used.add(c.name)); let ci = 0;
  for (let rk = 1; rk <= GP.total; rk++) {
    const player = rk === P, nd = GP.named[rk], gp = rk <= GP.trial, cls = gp || rk <= 30 ? 'TOP' : 'A1';
    const fx = gp && !player && !nd ? GP.cast[ci++] : null;
    const sex = player ? 'm' : nd ? nd.sex : !gp && Math.random() < 0.06 ? 'f' : 'm';   // d430 (まえ: GPは女子選手いない): the 18 are men, the シリーズ戦 keeps a few women
    const q = { id: racers.length, name: player ? (name || 'あなた') : nd ? nd.name : fx ? fx.name : nm(sex), cls, player, gp, gpRank: rk, named: nd ? nd.named : null,
      sex, height: player && opt.height ? clamp(Math.round(+opt.height), 145, 185) : fx ? fx.height : heightDraw(sex), hair: fx ? fx.hair : undefined, branch: fx ? fx.branch : undefined, age: fx ? fx.age : undefined, style: fx ? fx.style : undefined,
      temper: player ? 'normal' : pickW([['calm', 3], ['normal', 5], ['aggr', 2]]), pref: player ? 'waku' : fx && fx.pref ? fx.pref : pickW([['waku', 9], ['in', 0.6], ['out', 0.6]]),
      runs: [], excl: false, tilt: -0.5, prop: 'bal' };
    q.weight = player && opt.weight ? clamp(+opt.weight, 44, 62) : weightDraw(sex, q.height);
    q.skill = setsuSkillDraw(cls, q.pref, player);
    if (gp && !player) for (const k of ['start', 'turn', 'judge']) q.skill[k] = Math.round(clamp(q.skill[k] + GP.skillUp, 5, 98));
    racers.push(q);
  }
  // 前検 (まえ 2026-12-08): the venue's 60 motors; the top 18 by 2連率 go to the GP 18 — 賞金1〜6位 draw from motors 1〜6,
  // 7〜18位 from motors 7〜18 (a plain lottery each). The player turns the ガラガラ on 前検日 to see theirs (gpGara)
  const pool = [...Array(60)].map(() => setsuMotorDraw());
  const order = pool.map((m, i) => i).sort((a, b) => pool[b].m2 - pool[a].m2); order.forEach((i, r) => pool[i].rank = r + 1);
  const hi = setsuShuffle(order.slice(0, 6)), mid = setsuShuffle(order.slice(6, GP.trial)), rest = setsuShuffle(order.slice(GP.trial));
  for (const q of racers.filter(x => x.gp)) { const m = (q.gpRank <= 6 ? hi : mid).pop(); q.motorNo = m + 11; q.motor = pool[m]; }
  racers.filter(x => !x.gp).forEach((q, i) => { q.motorNo = rest[i] + 11; q.motor = pool[rest[i]]; });
  const bnos = setsuShuffle([...Array(60).keys()].map(i => i + 11));
  racers.forEach((q, i) => { q.boatNo = bnos[i]; q.boat = setsuBoatDraw(); });
  setsu = { v: 5, day: 0, grade: 'gp', season: 'winter', venue: VENUES_GEO.omura ? 'omura' : 'standard', night: true, envs: {}, racers, races: [], champ: null, log: [], watchAll: false };
  setsuSave();
  return setsu;
}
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
const gpSeriesIds = () => setsu.racers.filter(q => !q.gp || q.gpOut === '1st').map(q => q.id);
function setsuBuildDayGP(d) {
  if (setsu.races.some(r => r.day === d)) return;
  const R = setsu.races, id = n => gpByRank(n).id, T1 = 'トライアル1st', T2 = 'トライアル2nd';
  if (d === 1) GP.p1.forEach((ranks, k) => R.push(setsuRace(1, 11 + k, T1, ranks.map(id), false)));
  if (d === 2) gpSplitAB(1, T1).forEach((ids, k) => R.push(setsuRace(2, 11 + k, T1, setsuShuffle(ids), false)));
  if (d === 3) {
    const t1 = gpRank(setsu.racers.filter(q => q.gpRank >= 7 && q.gpRank <= GP.trial), T1);
    t1.forEach((q, i) => { q.t1Rank = i + 1; if (i >= 6) q.gpOut = '1st'; });
    GP.p2.forEach(([seed, up], k) => R.push(setsuRace(3, 11 + k, T2, [...seed.map(id), ...up.map(n => t1[n - 1].id)], false)));
  }
  if (d === 4 || d === 5) gpSplitAB(d - 1, T2).forEach((ids, k) => R.push(setsuRace(d, 11 + k, T2, setsuShuffle(ids), false)));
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
    R.push(setsuRace(6, 10, '順位決定戦', t2.slice(6, 12).map(q => q.id), false));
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
  return `<p>あなたのグランプリ：賞金${me.gpRank}位で出場 ・ ${me.runs.length}走 ${wins}勝 ・ ${where}</p>`;
}

// 前検日のモーター抽選 (まえ 2026-12-08: ガラガラ回すだけのミニゲーム)
function gpGaraHtml() {
  const me = setsuMe(), from = me.gpRank <= 6 ? '上位1〜6位の6機' : '上位7〜18位の12機';
  const drum = `<svg id="garaDrum" viewBox="-60 -60 120 120" width="150" height="150" style="display:block;margin:6px auto;transition:transform 1.7s cubic-bezier(.3,.1,.2,1)">
    <polygon points="0,-50 35,-35 50,0 35,35 0,50 -35,35 -50,0 -35,-35" fill="#c8102e" stroke="#ffd34d" stroke-width="4"/>
    <polygon points="0,-30 21,-21 30,0 21,21 0,30 -21,21 -30,0 -21,-21" fill="none" stroke="#ffd34d" stroke-width="2" opacity=".7"/>
    <circle r="6" fill="#ffd34d"/><line x1="0" y1="0" x2="0" y2="-50" stroke="#ffd34d" stroke-width="2"/></svg>`;
  if (!me.gara) return `<p class="setsu-h">前検日：モーター抽選</p><p>賞金${me.gpRank}位のあなたは<b>${from}</b>から引きます。ガラガラを回してください。</p>${drum}
    <div id="garaBall" style="text-align:center;min-height:40px;font-size:22px;font-weight:700"></div><div class="row" style="justify-content:center"><button class="btn" id="sGara">ガラガラを回す</button></div>`;
  return `<p class="setsu-h">前検日：モーター・ボートの抽選</p><p>あなたは <b>${me.motorNo}号機</b>（2連率 ${me.motor.m2}%・場内${me.motor.rank}位）、<b>${me.boatNo}号艇</b>を引きました。「整備」でチルトとペラを決めて、初日へ進みます。</p>` + setsuMotorLine(me)
    + `<p>グランプリの18人は場内の上位18機だけを使います（賞金1〜6位は上位6機から、7〜18位は残りの12機から抽選）。シリーズ戦はそれ以外の42機。</p>`;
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
  if (!setsuIsGP() || setsuTab !== 'ban' || setsuPre || ![2, 4, 5].includes(setsu.day)) return null;
  const me = setsuMe(); return setsuToday().find(r => /^トライアル/.test(r.kind) && r.entries.includes(me.id) && !r.drawn && !r.result) || null;
}
function gpLot(r) {
  if (!r.lot) { r.lot = { order: gpRank(r.entries.map(id => setsu.racers[id]), r.kind).map(q => q.id), env: setsuShuffle([0, 1, 2, 3, 4, 5]), pick: {}, open: false }; setsuSave(); }
  return r.lot;
}
const gpLotNext = lot => lot.order.find(id => !(id in lot.pick));
const gpLotTaken = (lot, s) => Object.keys(lot.pick).find(id => lot.pick[id] === s);
let gpLotTimer = 0, gpLot3d = false;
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
  if (next) {
    const mine = next === me.id;
    h += `<div style="display:flex;flex-wrap:wrap;justify-content:center">${[0, 1, 2, 3, 4, 5].map(s => { const t = gpLotTaken(lot, s);
      return `<div style="text-align:center;margin:4px;width:66px"><button class="gp-env" data-env="${s}" ${t || !mine ? 'disabled' : ''} style="width:62px;height:84px;border:2px solid ${t ? '#777' : '#ffd34d'};border-radius:6px;background:linear-gradient(160deg,#e0453c,#a61e1e);color:#fff;font-weight:700;font-size:13px;opacity:${t ? .35 : 1};cursor:${mine && !t ? 'pointer' : 'default'};transition:transform .3s">枠番</button><div style="font-size:11px;min-height:15px">${t ? setsuEsc(Q(t).name) : ''}</div></div>`; }).join('')}</div>`;
    h += `<p style="text-align:center;font-size:16px">${mine ? '<b>あなたの番です。封筒を1つ選んでください。</b>' : `${setsuEsc(Q(next).name)} が選んでいます…`}</p>`;
  } else {
    // everyone has one: the six stand in a row (in the order they drew) and open together
    h += `<div style="display:flex;justify-content:center;flex-wrap:wrap">${lot.order.map(id => `<div style="text-align:center;width:70px"><div style="height:110px">${gpFigure(Q(id), lot.env[lot.pick[id]], lot.open)}</div><div style="font-size:11px;${Q(id).player ? 'color:#ffd34d;font-weight:700' : ''}">${setsuEsc(Q(id).name)}</div></div>`).join('')}</div>`;
    h += lot.open ? `<p style="text-align:center;font-size:18px">あなたは <b>${lot.env[lot.pick[me.id]] + 1}号艇</b> です</p><div class="row" style="justify-content:center"><button class="btn" id="gpLotDone">番組を見る</button></div>`
      : `<div class="row" style="justify-content:center"><button class="btn" id="gpLotOpen">一斉に開封</button></div>`;
  }
  return h;
}
function gpDrawPaint() {
  const box = $('gpDrawBox'); if (!box) return;
  box.innerHTML = gpDrawInner(); gpDrawWire();
}
function gpDrawWire() {
  const r = gpDrawRace(); if (!r) return;
  const lot = gpLot(r), me = setsuMe(), next = gpLotNext(lot);
  for (const e of document.querySelectorAll('#gpDrawBox [data-env]')) e.addEventListener('click', () => gpDrawPick(e));
  const open2d = () => {
    lot.open = true; const ent = []; for (const id of lot.order) ent[lot.env[lot.pick[id]]] = id; r.entries = ent; setsuSave();
    gpDrawPaint(); requestAnimationFrame(() => requestAnimationFrame(() => { for (const s of document.querySelectorAll('#gpDrawBox svg.gp-up')) s.style.transform = 'translateY(0)'; }));
  };
  const op = $('gpLotOpen'); if (op) op.addEventListener('click', open2d);
  // d429 (まえ: 選んだらこの画面に): once all six hold one, the 3D stage — they line up, the call, open together, hold up the 枠番
  if (!next && !lot.open && !gpLot3d) {
    gpLot3d = true;
    const ent = []; for (const id of lot.order) ent[lot.env[lot.pick[id]]] = id;
    const hash = t => [...String(t)].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
    const list = lot.order.map(id => { const q = setsu.racers[id]; return { name: q.name, lane: lot.env[lot.pick[id]], height: q.height, hair: q.hair != null ? q.hair : hash(q.regNo || q.name), me: !!q.player }; });
    import('./gpdraw3d.js').then(() => window.GPDraw3D.play({ racers: list, onDone: () => { gpLot3d = false; r.entries = ent; r.drawn = true; delete r.lot; setsuSave(); setsuRender(); } }))
      .catch(e => { console.warn('gpdraw3d', e); gpLot3d = false; open2d(); });
  }
  const dn = $('gpLotDone'); if (dn) dn.addEventListener('click', () => { r.drawn = true; delete r.lot; setsuSave(); setsuRender(); });
  // the CPU riders take theirs one after another
  clearTimeout(gpLotTimer);
  if (next && next !== me.id) gpLotTimer = setTimeout(() => {
    if (gpDrawRace() !== r || gpLotNext(lot) !== next) return;
    const free = [0, 1, 2, 3, 4, 5].filter(s => !gpLotTaken(lot, s));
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
  if (q.gp && (/トライアル|グランプリ|順位決定/.test(race.kind))) return gpRate(q, q.gpOut === '1st' || (q.gpRank >= 7 && race.day <= 2) ? 'トライアル1st' : 'トライアル2nd');
  return gpRate(q, '予選');
}
function gpMeLine(me) {
  const k = me.gpOut === '1st' ? '予選' : setsu.day >= 3 || me.gpRank <= 6 ? 'トライアル2nd' : 'トライアル1st';
  return `${k === '予選' ? 'シリーズ予選 得点率 ' + gpRate(me, k).toFixed(2) : k + ' 得点 ' + gpRate(me, k) + '点'}${me.excl ? '（賞典除外）' : ''}  `;
}
