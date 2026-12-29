//⁠​‌​​‌​​​​‌‌​‌‌‌‌​‌‌​‌‌‌​​‌‌​‌‌‌‌​‌‌‌​​‌​​​‌​​​​​​‌‌​​‌‌​​‌‌​‌‌‌‌​‌‌‌​​‌​​​‌​​​​​​‌​​​‌‌‌​‌​‌​​​​​​‌​​​​​‌‌‌​​‌‌​‌​‌‌​​‌‌‌​‌​​​‌​‌‌‌​​​‌‌‌​​​​​​‌‌​‌​‌‌‌​‌‌‌​​‌​‌‌​​‌​​​​‌​​‌​​​‌‌‌‌​​​‌‌‌​​​​​​‌‌​​‌​​‌‌‌‌‌​​​‌‌‌​​​​​​‌‌​​​​‌‌​‌‌‌​​​‌‌‌​​​​​​‌‌​‌​‌​‌‌​​‌​​​​​​​‌​‌‌‌‌​​‌​​​​​​​‌​‌​​​​‌‌​​​‌‌​​‌​‌​​‌​​‌​​​​​​​‌‌​​‌​​​‌‌​​​​​​‌‌​​‌​​​‌‌​‌‌​​​‌​​​​​‌‌‌​​​‌‌‌​​​​​‌​‌​‌​‌​​​‌‌‌​​​‌‌‌​​​​​‌‌‌​‌​​​​​‌‌‌​​​‌‌‌​​​​​‌‌‌​​​​‌‌‌‌‌‌​​​‌‌‌​​​​​‌​‌​‌‌‌​​‌​​‌​​​​​​​‌​‌​​​​‌​​‌‌​‌​​‌​‌‌​‌​‌​​​‌​​​‌‌​​‌​‌​‌‌​​​​‌​‌‌‌​‌​​​‌‌​‌​​​​​‌​‌​​‌​​‌​​​​​​​‌​‌‌‌‌​​‌​​​​​​‌‌​‌‌‌‌​‌‌‌​​‌​​‌‌​‌​​‌​‌‌​​‌‌‌​‌‌​‌​​‌​‌‌​‌‌‌​​‌‌​​​​‌​‌‌​‌‌​​​​‌​​​​​​‌‌​​​‌‌​‌‌​‌‌‌‌​‌‌​​‌​​​‌‌​​‌​‌​​‌​‌‌​​​​‌​​​​​​‌‌​​​​‌​‌‌​‌‌​​​‌‌​‌‌​​​​‌​​​​​​‌‌‌​​‌​​‌‌​‌​​‌​‌‌​​‌‌‌​‌‌​‌​​​​‌‌‌​‌​​​‌‌‌​​‌‌​​‌​​​​​​‌‌‌​​‌​​‌‌​​‌​‌​‌‌‌​​‌‌​‌‌​​‌​‌​‌‌‌​​‌​​‌‌‌​‌‌​​‌‌​​‌​‌​‌‌​​‌​​​​‌​​​​​​​‌​‌‌‌‌​​‌​​​​​​‌​​‌​​​​‌​​​‌‌​​‌​​​‌‌‌​‌​‌​​​​​​‌​‌‌​‌​‌​‌​​‌‌​‌​​‌​​‌​‌​​​‌‌‌​​‌​‌‌​‌​​‌‌​​​‌⁠ Honor for GP — レース本体：CPU・進入・スタート・水面・判定・結果・写真判定・実況・事故
// the racing line: a stadium around both marks, run anticlockwise
// The racing line: two straights joined by half-circles of radius R. Each circle is pulled toward the
// infield so that its outermost point passes `gap` metres from the mark: the boat swings round and
// brushes the buoy at the apex. gap = R (the default) centres the circle on the mark instead.
const arcX = (R, gap = R) => MK - R + Math.min(gap, R);
const loopLen = (R, gap) => 4 * arcX(R, gap) + 2 * Math.PI * R;
function loopPt(R, s, gap) {
  const M = arcX(R, gap), A = Math.PI * R, L = loopLen(R, gap);
  s = ((s % L) + L) % L;
  if (s < 2 * M) return [-M + s, R];
  s -= 2 * M;
  if (s < A) { const th = Math.PI / 2 - s / R; return [M + R * Math.cos(th), R * Math.sin(th)]; }
  s -= A;
  if (s < 2 * M) return [M - s, -R];
  s -= 2 * M;
  const th = 3 * Math.PI / 2 - s / R; return [-M + R * Math.cos(th), R * Math.sin(th)];
}
function loopS(R, x, y, gap) {
  const M = arcX(R, gap), A = Math.PI * R;
  let best = Infinity, bs = 0;
  const cand = (s, px, py) => { const d = (px - x) ** 2 + (py - y) ** 2; if (d < best) { best = d; bs = s; } };
  let t = clamp(x + M, 0, 2 * M); cand(t, -M + t, R);
  t = clamp(M - x, 0, 2 * M); cand(2 * M + A + t, M - t, -R);
  let th = clamp(Math.atan2(y, x - M), -Math.PI / 2, Math.PI / 2);
  cand(2 * M + (Math.PI / 2 - th) * R, M + R * Math.cos(th), R * Math.sin(th));
  th = Math.atan2(y, x + M); if (th < 0) th += 2 * Math.PI; th = clamp(th, Math.PI / 2, 3 * Math.PI / 2);
  cand(4 * M + A + (3 * Math.PI / 2 - th) * R, -M + R * Math.cos(th), R * Math.sin(th));
  return bs;
}
// how far along the loop until the next turn begins (0 while in a turn), and whether we're in one
function turnInfo(R, s, gap) {
  const M = arcX(R, gap), A = Math.PI * R, L = loopLen(R, gap);
  const seg = [[2 * M, 2 * M + A], [4 * M + A, L]];
  for (const [a, b] of seg) if (s >= a && s < b) return { inTurn: true, toTurn: 0, left: b - s };
  const next = s < 2 * M ? 2 * M : 4 * M + A;
  return { inTurn: false, toTurn: next - s, left: 0 };
}
// d241 (まえ): a race's start has no pull of its own — the 起こし climbs like any acceleration (thrustK + 行き足 gainK)
const RACE_START_PULL = false;
const startPullK = (v, pre, boat) => RACE_START_PULL ? startK(v, pre, boat) : 1;
const startGainK = (v, pre) => !RACE_START_PULL && pre ? gainK(v, 0) : 1;
// seconds to reach a line d metres ahead from speed v with the lever wide open
const TTL_ROUGH = { from: 8, k: 0.06 };   // d403: waves over 8 cm slow the run-up more than their average drag (hops, falling off the plane) — measured on storm days
function timeToLine(d, v, crouch = 0, pre = true, boat = null) {
  let x = 0, t = 0;
  const wk = boat && boat.weightK || 1, dk = 0.012 * (1 - 0.1 * crouch) * (boat && boat.stabilizer ? ENV.stabDrag : 1) * (boat && boat.hullDrag || 1) * (boat && boat.bodyDrag || 1), w = waterEnv ? ENV.windAir * waterEnv.wx : 0;
  // the water as the rider reads it: the chop's average drag (waves × how the hull rides them) and the wind's push (d203: a high-tilt specialist (羽美) also counts how much harder the chop holds her back)
  const wvRun = waterEnv && waterEnv.wave ? (fleet || humpSetup ? waveHere(-d / 2, boat && boat.y > 0 ? boat.y : 30) : waterEnv.wave) : 0;   // d401: the water it will run through (half-way down its run-up)
  const bump = wvRun ? wvRun * ENV.waveBump * waveHeadK(0) * (boat && boat.hullRide || 1) * (boat && boat.stabilizer ? ENV.stabBump : 1) * (boat && boat.tiltTurn != null ? 1 + TILT.rough * Math.max(0, (boat.tilt || 0) - 1) : 1) : 0, drift = waterEnv ? ENV.windDrift * waterEnv.wx + (fleet || humpSetup ? curAt(-d / 2, boat && boat.y > 0 ? boat.y : 30)[0] : 0) : 0;   // d402: the current along its run-up carries it too
  const dk0 = waterEnv ? dk / (1 - 0.1 * crouch) : 0, dkW = dk0 * (1 - ENV.airFrac), dkA = dk0 * (ENV.airFrac - 0.1 * crouch) * airRho(waterEnv);   // d398: water and air apart, as in boatPhysics
  const hump = humpOn() && HUMP.ttl;
  const wvK = h => wvRun ? h / wvRun * (wv3 ? 1 + TTL_ROUGH.k * Math.max(0, h - TTL_ROUGH.from) : 1) : 1;   // d403: big waves cost more than the average says (the hull hops and falls off the plane)
  // d403: the waves along the run-up, not just half-way down it — on a windy day the far end (where a dash boat starts) is rougher (WAVE_FIELD), and reading it short left the dash boats seconds late
  const wyR = boat && boat.y > 0 ? boat.y : 30, wv3 = wvRun && d > 20 && (fleet || humpSetup) && WAVE_FIELD.on ? [waveHere(-d, wyR), wvRun, waveHere(0, wyR)] : null;
  while (x < d && t < 20) { const vr = v - w; let acc = THRUST * thrustK(v) * startPullK(v, pre, boat) * motorK(boat, v) * wk * (hump ? humpK(v, 1, 0, crouch, boat) : 1) - (waterEnv ? dkW * v * v + dkA * vr * Math.abs(vr) : dk * vr * Math.abs(vr)) - 0.1 * v - bump * wvK(wv3 ? (x < d / 2 ? wv3[0] + (wv3[1] - wv3[0]) * x / (d / 2) : wv3[1] + (wv3[2] - wv3[1]) * (x - d / 2) / (d / 2)) : wvRun) * (0.8 + v * 0.07) * WAKE.drag; if (acc > 0) acc *= startGainK(v, pre); v += acc * 0.05; x += (v + drift) * 0.05; t += 0.05; }
  return t;
}
const RECOV = { thr: 0.45, hitT: 20 };   // d371 立て直し: lever while turning round, s after a mark/boom hit it applies
const wrapRad = a => Math.atan2(Math.sin(a), Math.cos(a));
// Aim point on the racing line, pulled back if the straight run to it would clip a turn mark
// or cut across the boom inside it (a long look-ahead otherwise shortcuts the corner).
function aimOnLine(b, R, s, look, gap) {
  for (let k = 0; k < 8; k++) {
    const [tx, ty] = loopPt(R, s + look, gap);
    if (look < 3 || clearOfMarks(b.x, b.y, tx, ty)) return [tx, ty];
    look *= 0.7;
  }
  return loopPt(R, s + look, gap);
}
function clearOfMarks(x1, y1, x2, y2) {
  for (const m of COURSE.marks) {
    const dx = x2 - x1, dy = y2 - y1, L2 = dx * dx + dy * dy || 1;
    const t = clamp(((m.x - x1) * dx + (m.y - y1) * dy) / L2, 0, 1);
    if (Math.hypot(x1 + dx * t - m.x, y1 + dy * t - m.y) < 2.8) return false;   // buoy 1.5 m + hull 0.8 m + a little
  }
  if ((y1 > 0) !== (y2 > 0)) {                       // crosses the centreline: only allowed outside the marks
    const xc = x1 + (x2 - x1) * (-y1 / ((y2 - y1) || 1e-9));
    if (Math.abs(xc) < MK + 1.8) return false;
  }
  return true;
}

// How rough the water is at a point from other boats' wake (引き波), and which way that wake runs.
// `ahead` ages the wake so the CPU can judge where it will be, not just where it is.
// d238 場の荒れる所 (住之江の2M): 0..1 by distance from the zone's centre
const roughOf = () => venueOf(VENUE.id).rough || null;
function roughAt(x, y) { const R = roughOf(); if (!R) return 0; const d = Math.hypot(x - R.x, y - R.y); return d >= R.r ? 0 : 1 - d / R.r; }
const roughWave = (x, y) => { const R = roughOf(), k = R ? roughAt(x, y) : 0; return k ? k * (R.wave + R.tail * Math.max(0, waterEnv ? waterEnv.wx : 0)) : 0; };
// d401 波を場所と向きで持つ (まえ: 3): the day's wave (waterEnv.wave, cm) is what stands in the middle of the pool. The wind builds it
// over the water it has blown across (fetch): little under the windward bank, most at the far end (∝ √fetch, WAVE_FIELD.lo–hi of
// the day's number); against the lee wall it bounces back and stands up in a jumble (refl within reflD m — and there it hits from
// every side, whichever way the bow points). The crests run with the wind, so a boat meets them fast head-on and slowly running
// with them (phase). No wind: the same everywhere.
const WAVE_FIELD = { on: true, lo: 0.3, hi: 1.5, refl: 0.35, reflD: 25, lenBase: 2, lenPerCm: 0.25 };
function waveInfo(x, y) {
  const w0 = windWave(x, y), tw = tideWave(x, y); if (!tw) return w0;
  const hw = w0.h * tw.calm, h = hw + tw.add;
  return { h, conf: h > 0 ? (w0.conf * hw + tw.swellK * (venueOf(VENUE.id).tide.swell || {}).cm || 0) / h : 0, ph: w0.ph, swellK: tw.swellK };
}
function windWave(x, y) {
  const E = waterEnv; if (!E) return { h: 0, conf: 0, ph: null };
  const H = E.wave || 0, w = Math.hypot(E.wx, E.wy);
  if (!WAVE_FIELD.on || w < 0.3 || !H) return { h: H, conf: 0, ph: null };
  const ux = E.wx / w, uy = E.wy / w, x0 = COURSE.xMin, x1 = COURSE.xMax;
  const yS = standY(x), yB = backY(x);
  const up = (px, py) => Math.min(ux > 1e-6 ? (px - x0) / ux : ux < -1e-6 ? (x1 - px) / -ux : 1e9, uy > 1e-6 ? (py - yB) / uy : uy < -1e-6 ? (yS - py) / -uy : 1e9);   // m of water upwind of the point
  const down = Math.min(ux > 1e-6 ? (x1 - x) / ux : ux < -1e-6 ? (x - x0) / -ux : 1e9, uy > 1e-6 ? (yS - y) / uy : uy < -1e-6 ? (y - yB) / -uy : 1e9);
  const f = Math.max(0, up(x, y)), f0 = Math.max(1, up(0, 0));
  const refl = WAVE_FIELD.refl * Math.exp(-Math.max(0, down) / WAVE_FIELD.reflD);
  const g = clamp(Math.sqrt(f / f0), WAVE_FIELD.lo, WAVE_FIELD.hi) + refl, h = H * g;
  const len = WAVE_FIELD.lenBase + WAVE_FIELD.lenPerCm * h, k = 2 * Math.PI / len;
  return { h, conf: clamp(refl / (WAVE_FIELD.refl || 1), 0, 1), ph: k * (x * ux + y * uy) - Math.sqrt(9.8 * k) * time };
}
// d402 潮: the current where a boat is ([m/s east, m/s south]) — the venue's flow, weaker toward the banks (tide.bankK)
function curAt(x, y) {
  const E = waterEnv; if (!E || !(E.cx || E.cy)) return [0, 0];
  const bk = venueOf(VENUE.id).tide.bankK || 0; if (!bk) return [E.cx || 0, E.cy || 0];
  const yS = standY(x), yB = backY(x), u = clamp((y - (yS + yB) / 2) / Math.max(1, (yS - yB) / 2), -1, 1), k = 1 - bk * u * u;
  return [(E.cx || 0) * k, (E.cy || 0) * k];
}
// how far up (hi) or down (lo) the tide is, 0–1 past the venue's `from` / the bottom 45%
function tideHiLo() {
  const E = waterEnv, T = venueOf(VENUE.id).tide; if (!E || E.tideLv == null || !(T.amp > 0)) return { hi: 0, lo: 0 };
  const n = clamp((E.tideLv - 100) / T.amp, -1, 1), from = T.swell ? T.swell.from : 0.55;
  return { hi: clamp((n - from) / Math.max(0.05, 1 - from), 0, 1), lo: clamp((-n - 0.55) / 0.45, 0, 1) };
}
// the tide's part of the water at (x, y): the wind's wave × calm (干潮), + cm more (wind over tide, 満潮のうねり), swellK = how much of the うねり is here
function tideWave(x, y) {
  const E = waterEnv, T = venueOf(VENUE.id).tide; if (!E || !(T.amp > 0)) return null;
  const { hi, lo } = tideHiLo(); let add = 0, swellK = 0;
  if (T.windK && (E.cx || E.cy) && (E.wx || E.wy)) { const c = curAt(x, y), cs = Math.hypot(c[0], c[1]); if (cs > 0.01) add += T.windK * Math.max(0, -(E.wx * c[0] + E.wy * c[1]) / cs) * cs; }
  if (T.swell && hi > 0) { const z = T.swell.zone; swellK = hi * (z ? clamp(1 - Math.hypot(x - z.x, y - z.y) / z.r, 0, 1) : 1); add += T.swell.cm * swellK; }
  return { calm: 1 - (T.lowCalm || 0) * lo, add, swellK };
}
const waveHere = (x, y) => waveInfo(x, y).h;
const wakeLifeMax = () => { const R = roughOf(); return R ? Math.max(1, R.wakeLife) : 1; };
function wakeAt(x, y, wakes, now, ahead = 0) {
  // d394 (まえ 2026-11-25: 2本の引き波が交差してるとこは影響が強まる): the strongest hit from each boat's wake, then the best two
  // of different boats — w/ang/line/fresh/age = the strongest (as before), w2/ang2 = the next boat's (setWake adds them up)
  let W = 0, A = 0, Ln = false, F = false, AG = 0, w2 = 0, ang2 = 0, rest = 0;
  const RZ = roughOf(), LM = wakeLifeMax();
  for (const arr of wakes) { let w = 0, ang = 0, line = false, fresh = false, hitAge = 0;
  for (let i = arr.length - 1; i >= 0; i -= 2) {
    const pt = arr[i], age = now + ahead - pt.t;
    if (age < 0.3) continue;
    if (age > WAKE.life * WAKE_TURN.lifeK * LM) break;
    // d551: the cheap tests first (too far from this point / not beside it), then how long this bit of wake lives — same answer, less work
    const spread = age * (1.4 + pt.v * 0.12), dx = x - pt.x, dy = y - pt.y, far = spread + WAKE.width + 1.3;
    if (dx * dx + dy * dy > far * far) continue;
    const c = Math.cos(pt.a), s = Math.sin(pt.a);
    const lat = Math.abs(-dx * s + dy * c), fwd = Math.abs(dx * c + dy * s);
    if (fwd >= 1.2) continue;
    const zk = LM > 1 ? roughAt(pt.x, pt.y) : 0, ps = pt.s ?? 1, life = WAKE.life * (1 + (WAKE_TURN.lifeK - 1) * clamp((ps - WAKE_TURN.straight) / (1 - WAKE_TURN.straight), 0, 1)) * (zk ? 1 + (RZ.wakeLife - 1) * zk : 1);
    if (age > life) continue;
    // the trough right behind the boat and the two spreading wave lines
    const inTrough = lat < WAKE.width;
    if (inTrough || Math.abs(lat - spread) < WAKE.width) {
      const tk = clamp((ps - WAKE_TURN.straight) / (1 - WAKE_TURN.straight), 0, 1), fd = WAKE.fade + ((WAKE_TURN.fadeTurn ?? WAKE.fade) - WAKE.fade) * tk;   // d309: a turn's wake fades slower
      const k = Math.pow(1 - age / life, fd * (zk ? 1 - (1 - RZ.wakeFade) * zk : 1)) * Math.min(1, pt.v / 15) * ps * (zk && RZ.wakeHit ? 1 + (RZ.wakeHit - 1) * zk : 1);   // fresh wake, close behind the boat, hits hardest
      if (k > w) { w = k; ang = pt.a; line = !inTrough; fresh = age < WAKE_CAV.age && ps > WAKE_CAV.ps; hitAge = age; }
    }
  }
  if (w > W) { rest += w2; w2 = W; ang2 = A; W = w; A = ang; Ln = line; F = fresh; AG = hitAge; } else if (w > w2) { rest += w2; w2 = w; ang2 = ang; } else rest += w; }
  return { w: W, ang: A, line: Ln, fresh: F, age: AG, w2, ang2, rest };   // d396 rest: the 3rd and further boats' wakes at this spot
}
// 引き波 under a hull. Riding along a neighbour's spreading wave line (same direction, side by side)
// only drags a little; the trough right behind a boat and crossing a line square hit hard.
const WAKE_LINE = { along: 0.4, bumpBase: 0.1 };
// 直線とターン: running straight, only the trough right behind a boat really bites — its spreading wave lines are
// ridden over with little more than a shudder. Going round a turn, crossing those lines is what hurts.
// d395 (まえ 2026-11-25: 引き波を弱くするとチルト跳ねた方が有利 → 前の引き波の強さに戻す。ただ引き波のないとこはちゃんと弱めて、
// 直線ならほとんど影響なし): the d394 fade with distance is gone — a wake hits as it did before d394. Riding beside a wake's spreading
// lines on a straight (かわして走る) costs next to nothing (line 0.3 → 0.08), and on a straight the left-over うねり (no wake there any
// more) all but stops counting in a race (raceStraight; タイムアタック keeps SWELL.straight, so its times and ranking stay).
// チルト−0.5 rides a wake a little better (lowTilt: ×(1 − 0.2) per tilt step below 0 → ×0.9 at −0.5), other boats' wakes only.
const WAKE_STRAIGHT = { line: 0.08, turnYaw: 0.35, bump: 0.4, raceStraight: 0.03, lowTilt: 0 };   // d486: チルトの分は WAKE_RES へ（−0.5 で +10 ＝ 前の ×0.9 と同じ）
// d394 // 交差: where two boats' wakes cross, the heights add (×add of the weaker) and the peaked water slams the hull (bump × how square
// they cross) — at any distance, straight or turning.
const WAKE_X = { add: 0.5, bump: 0.9, straight: 0.6, more: 0.8, cavX: 0.12, cavRate: 3 };
// d396 (まえ 2026-11-25: 交差の集中してるとこは走りへの影響を強めて、キャビるとか): every further boat's wake on the same spot (3本目〜)
// adds ×more to the peaked water; where it is that rough (b.wakeX > cavX) the prop can suck air — straight or turning (physics.js).
// キャビ: crossing a fresh, still-splashing wave line hard in a turn can pull air into the prop — the thrust goes for a moment
const WAKE_CAV = { age: 1.0, ps: 0.7, bump: 0.35, rate: 1.2, time: 0.45, thrust: 0.35 };
// d309 うねり (まえ: 先行艇は前の周の引き波の残りでタイムを落としていく): every boat's wake, 3 s old and older, is left on the water
// as a swell on a 3 m grid. It dies slowly round the marks (~28 s: a turn's swell is still there the next lap) and fast on the
// straights (~10 s); なにわ's 2M rough zone keeps it longer (×wakeLife). It has no direction: crossing it bumps the hull like an
// old wake — much more in a turn than running straight. d339: solo runs too (physics.js step: own swell in タイムアタック・練習)
const SWELL = { on: true, waveK: 0.08, windK: 0.03, tideK: 0.2, depWave: 0.04, cell: 3, delay: 8, dep: 3.7, tauMark: 28, tauStr: 10, markR: 60, k: 0.4, inWake: 0.3, straight: 0.1, cross: 0.6 };   // d310 (まえ: 1着の独走を弱めたい): delay 3 → 8 s — boats close behind meet the real wake, not the swell too; the swell is mostly the last lap's, which the leader meets as well; straight 0.25 → 0.1
let swellG = null;
function swellReset() { swellG = null; }
function swellInit() {
  const c = SWELL.cell, x0 = COURSE.xMin - 5, y0 = COURSE.yMin - 5, nx = Math.ceil((COURSE.xMax + 5 - x0) / c), ny = Math.ceil((COURSE.yMax + 5 - y0) / c);
  // d311 (まえ: 風、波、潮のうねりへの影響): a rough day keeps the swell longer — per cm of wave, per m/s of wind — and 満潮 longer
  // (水面の逃げ場がない), 干潮 shorter. 淡水/海水 is left to each 場's own description (なにわ: its 2M rough zone)
  const E = waterEnv || {}, TA = venueOf(VENUE.id).tide || {}, tideN = E.tideLv != null && TA.amp > 0 ? clamp((E.tideLv - 100) / TA.amp, -1, 1) : 0;
  const envK = Math.max(0.5, 1 + SWELL.waveK * (E.wave || 0) + SWELL.windK * (E.wind || 0) + SWELL.tideK * tideN);
  const tau = new Float32Array(nx * ny);
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const x = x0 + (i + .5) * c, y = y0 + (j + .5) * c, dm = Math.min(...COURSE.marks.map(m => Math.hypot(x - m.x, y - m.y)));
    const near = clamp(1 - (dm - SWELL.markR * .6) / (SWELL.markR * .4), 0, 1), z = roughOf() ? roughAt(x, y) : 0;
    tau[j * nx + i] = (SWELL.tauStr + (SWELL.tauMark - SWELL.tauStr) * near) * (z ? 1 + (roughOf().wakeLife - 1) * z : 1) * envK;
  }
  swellG = { x0, y0, nx, ny, tau, envK, depK: 1 + SWELL.depWave * (E.wave || 0), v: new Float32Array(nx * ny), tl: new Float32Array(nx * ny), q: [], venue: VENUE.id };
}
function swellCell(x, y) { const G = swellG, i = Math.floor((x - G.x0) / SWELL.cell), j = Math.floor((y - G.y0) / SWELL.cell); return i < 0 || j < 0 || i >= G.nx || j >= G.ny ? -1 : j * G.nx + i; }
function swellAdd(n, amt, now) { const G = swellG; if (n < 0) return; G.v[n] = G.v[n] * Math.exp(-(now - G.tl[n]) / G.tau[n]) + amt; G.tl[n] = now; }
function swellStep(boats, now, dt) {
  if (!SWELL.on) return;
  if (!swellG || swellG.venue !== VENUE.id) swellInit();
  const G = swellG;
  for (const b of boats) if (b.v > 3 && !(b.cap > 0)) G.q.push(b.x, b.y, now, wakeStrength(b) * Math.min(1, b.v / 15) * dt * SWELL.dep * G.depK);
  let k = 0;
  while (k < G.q.length && G.q[k + 2] <= now - SWELL.delay) {
    const x = G.q[k], y = G.q[k + 1], a = G.q[k + 3];
    for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) swellAdd(swellCell(x + di * SWELL.cell, y + dj * SWELL.cell), a * (di || dj ? (di && dj ? .05 : .1) : .4), now);
    k += 4;
  }
  if (k) G.q.splice(0, k);
}
function swellAt(x, y, now) {
  if (!SWELL.on || !swellG) return 0;
  const n = swellCell(x, y); if (n < 0) return 0;
  const v = swellG.v[n] * Math.exp(-(now - swellG.tl[n]) / swellG.tau[n]);
  return SWELL.k * (1 - Math.exp(-v));
}
function setWake(b, wa, sw = 0) {
  const cross = Math.abs(Math.sin(b.a - wa.ang));
  const turnK = clamp(Math.abs(b.yaw || 0) / WAKE_STRAIGHT.turnYaw, 0, 1);
  const lineK = (wa.line ? WAKE_STRAIGHT.line + (1 - WAKE_STRAIGHT.line) * turnK : 1) * (1 - WAKE_STRAIGHT.lowTilt * Math.max(0, -(b.tilt || 0)));   // d395 チルト−0.5
  b.inWake = wa.w * lineK;
  b.wakeLine = wa.line;
  b.wakeTurn = turnK;
  b.wakeFresh = !!wa.fresh;
  // d172 (まえ: ポンポン跳ねて減速, running straight in a boat's wake): straight, the hull rides the trough with a smaller hop
  const bumpK = WAKE_STRAIGHT.bump + (1 - WAKE_STRAIGHT.bump) * turnK;
  b.wakeBump = wa.w * lineK * bumpK * (wa.line ? WAKE_LINE.bumpBase + (1 - WAKE_LINE.bumpBase) * cross : 0.35 + 0.65 * cross);
  b.wakeX = 0;
  if (wa.w2 > 0) {   // d394 交差
    const xa = Math.abs(Math.sin((wa.ang - wa.ang2))), sk = (WAKE_X.straight + (1 - WAKE_X.straight) * turnK) * (1 - WAKE_STRAIGHT.lowTilt * Math.max(0, -(b.tilt || 0))), lo = Math.min(wa.w, wa.w2);
    const more = WAKE_X.more * (wa.rest || 0) * (0.5 + 0.5 * xa);   // d396 3本目〜
    b.wakeX = lo * xa + more;
    b.inWake += WAKE_X.add * (lo + more) * sk;
    b.wakeBump += WAKE_X.bump * (lo * xa + more) * sk;
  }
  b.swell = sw;
  if (sw > 0) { const st = wa === SOLO_NOWAKE ? SWELL.straight : WAKE_STRAIGHT.raceStraight, sk = st + (1 - st) * turnK;   // d395: a race's straights barely feel it; solo (TA) as before
    b.wakeBump = Math.max(b.wakeBump, sw * sk * SWELL.cross); b.inWake = Math.max(b.inWake, sw * SWELL.inWake * sk); }   // d309 うねり
}
const nearMarkAt = (x, y, r) => COURSE.marks.some(m => Math.hypot(x - m.x, y - m.y) < r);

// Risk by class. At a 勝負どころ (close fight going into a turn, not when comfortably clear):
//   go   chance of going for it (ムリ) at that turn      ok   chance it comes off
//   acc  chance a failed attempt ends in 転覆/落水       hit  how badly a heavy contact rattles it
//   fly  chance of misjudging the big clock (フライング)
// 差し構え: where it drops the lever before 1M (m before the turn), how far, when it grips again
// (share of the arc), how much tighter the arc, how much later the lean, how much wider past the buoy
// d397 差し・まくり差しの旋回 (まえ: まず逃げ・差し・まくり・まくり差しを理解するところから — 実際の決まり手と比べると差しが決まっていなかった):
// the 差し is its own turn, not the buoy's circle. It lets the boat inside go a length clear on the run-in (SASHI_GAP, with the lever),
// runs straight on in its lane, then turns on ONE cut read like any other turn (cutDrive) — tight to the buoy, lever on from the cut —
// and leaves inside the boat it let go. The まくり差し is the same cut made from further out, over the boats it has beaten (MS_GAP).
//   at: from this far before 1M / g: m off the buoy it aims the cut / lever, dropAt: lever on the run-in from dropAt m before the mark
//   clear: the boat in front has to be this far ahead (or already turning) before the cut / avFloor: lever kept through the cut
//   msOut: a まくり差し with no way in by this far past the buoy gives it up and goes round the outside / endX: handed back this far up the back straight
const SASHI_ARC = { on: true, ms: true, msOut: 4, at: 40, g: 4, lever: 0.7, dropAt: 30, clear: 4, avFloor: 0.75, endX: 6 };
const MS_GAP = { from: 60, to: 14, liftAt: 30, G: 4.5, k: 0.2, kv: 0.5, min: 0.25, ahead: 5.5, latK: 0.3, minLead: 0.8, inOff: 4.5, inMin: 11, inDev: 0.2 };
const NIGE_CUT = { on: true };   // d397: the 逃げ takes 1M on one cut like any other turn (its accuracy by class) — unless it is swinging out against a まくり
const SASHI_GAP = { on: true, from: 80, to: 2, G: 6.2, k: 0.2, kv: 0.6, min: 0.3, lateAt: 28, lateMin: 0.05, lat: 14, back: 9, margin: 0.1 };
const SASHI_YIELD = { course: 2, lat: 12, clear: 9.2, ahead: 6, late: 3, dropAdd: 12, leverCut: 0.12 };
const SASHI = {
  win:   { dropAt: 30, lever: 0.68, regrip: 0.2, rCut: 2,   late: 3, gapAdd: 0.5 },
  place: { dropAt: 38, lever: 0.58, regrip: 0.28, rCut: 1.5, late: 5, gapAdd: 1.5 },
};
// 立ち上がり: out of a turn the boat runs on the line it came out on and edges in toward the inside
// along a shallow straight diagonal (sideways m per m run, by class) — never a curve back in, never back out.
// upAt × top speed: from there on it is "up and running" (crouched).
const EXIT = { vTop: 22.8, upAt: 0.88, settle: 12, slope: { TOP: 0.075, A1: 0.07, A2: 0.06, B1: 0.05, B2: 0.04 },
  steerCap: 0.3, calmRun: 40 };   // coming off the turn: rudder held to this much, opening up over the first calmRun m (no swinging back in)
// 1マーク is where boats go over — CPU riders rarely gamble there (share of their usual rate)
const PUSH_AT_1M = 0.15;
// 絞り: after the start, an outside boat whose bow is `lead` m or more ahead of the boat just inside it
// may squeeze in on it (chance by course), closing to `gap` m centre-to-centre. The squeezed boat mostly
// gives way (引く: lifts and tucks in behind), and only sometimes fights it (抵抗) — which risks going over.
const SQUEEZE = { lead: 2, gap: 3.0, p: { 2: 0.4, 3: 0.85, 4: 0.6, 5: 0.45, 6: 0.35, kado: 0.9 },
                  dentSt: 0.1, dentP: 0.9, dashHitSt: 0, dashHitP: 0.85, dashHardSt: 0.04, outrunV: 1.5, hardP: { calm: 0.25, normal: 0.55, aggr: 0.85 }, dev: 0.1, hardDev: 0.16,   // 凹み (inside ST this much worse): intent, chance to 叩く; max heading off the straight (rad)
                  resist: { calm: 0.06, normal: 0.15, aggr: 0.3 }, yieldLever: 0.55, yieldTime: 1.1,
                  fightCap: 0.08 };   // chance of going over per half-second of rubbing hulls while resisting (× class)
const RISK = {
  A1: { go: 0.06, ok: 0.85, acc: 0.15, hit: 0.6, fly: 0.002 },
  A2: { go: 0.05, ok: 0.72, acc: 0.2,  hit: 0.8, fly: 0.003 },
  B1: { go: 0.04, ok: 0.58, acc: 0.27, hit: 1.0, fly: 0.004 },
  B2: { go: 0.035, ok: 0.42, acc: 0.34, hit: 1.2, fly: 0.006 },
  TOP: { go: 0.08, ok: 0.93, acc: 0.1, hit: 0.45, fly: 0.0015 },
};
// trait = { course, laneY, tactic: 'nige'|'sashi'|'makuri', lineOff, dump, care } (all optional for a lone boat)
const CARVE = { TOP: 1, A1: 0.92, A2: 0.75, B1: 0.56, B2: 0.36 };   // d270: A1 and below a little better (was 0.9 / 0.7 / 0.5 / 0.3)   // how well a class carves out of a turn (sit-up → crouch, lean held)
// nobody turns perfectly every time: each turn is rolled — how deep the lean goes, how much it sits up, when it starts
// easing out and how cleanly it hands over to the crouch. Top riders vary a little, B2 a lot.
const TURN_SD = { TOP: 0.05, A1: 0.07, A2: 0.105, B1: 0.15, B2: 0.2 };   // d270: was A1 0.08 A2 0.12 B1 0.17 B2 0.23
const gauss = () => { let u = 0, v = 0; while (!u) u = simRandom(); while (!v) v = simRandom(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
function turnRoll(prof) {
  const sd = TURN_SD[prof.name] ?? 0.12;
  return { lean: 1 - Math.min(0.5, Math.abs(gauss()) * sd * 0.8), up: 1 - Math.min(0.5, Math.abs(gauss()) * sd),
           carve: clamp(1 - Math.abs(gauss()) * sd * 2.2, 0, 1), easeAt: clamp(0.4 + gauss() * sd * 0.8, 0.15, 0.75) };
}
/* 記念クラス (d140): a CPU built from the time-attack logs (まえ's and the fastest TA CPU, tests/t_tacpu.js).
   When it has a mark to itself it turns the way the fastest solo run does: flat out and crouched to MK − ~28 m,
   then all in at once (lean, rudder, half-crouch), reading ahead which rudder still clears the buoy by `gap`,
   and coming off the lock at heading ±(180 − rel)° with some lean kept. Anyone close and it drives like an A1★. */
const KINEN = { gap: 0.2, pT: 0.35, Lmax: 0.91, kl: 3.4, rel: 42, exR: 0.47, exT: 0.62, exS: 0.88, exP: 1.5, s0: 0.5, rampT: 0.3,
  hz: 60, H: 5, from: 60,            // m before the mark it starts reading the turn
  app: 110, Ly: 26, Ly2: 21, ks: 0.04, ka: 2, sMax: 0.15,   // from `app` m out it swings wide to Ly (m off the centreline) for the run in: lean first, a touch of rudder
  near: 12, box: 25, lane: 4, ahead: 25, behind: 10,   // straight: nobody within `near` m ahead/alongside; run-in: nobody in my lane within `ahead` m
  level: 6, reachX: 15, dv: 1.5, gone: 40,       // まくり pays: within `level` m of each inner boat's position, or within reachX m and dv m/s faster
  over: 7, mkR: 9, mkY: 12, mkK: 0.5,  // over them: run in `over` m outside the widest, and clear the buoy by mkR (+mkK per m they sit beyond mkY)
  pathF: 10, pathS: 3.5,               // in the turn, give it up if anyone is within pathF m ahead and pathS m to the side
  oneCut: true };   // d142 お釣り無し (まえ): one cut, held to the release (false = the d140 read-and-correct turn: gap 0.36, hz 20)
const KINEN_NAGARE = { on: true, at: 60, p: 0.15, press: 0.15, lat: 9, behind: 3, gap: 4 };   // d425: 記念1コースが1Mで流れる (chance, + with a boat alongside; m off the buoy)
const LEAD_SAFE = { on: true, clear: 15, gap: 1.5, read: true };   // d424 kinenDrive: leader's extra room off the buoy
// d438 宇城 速水 (まえ 2026-12-11: 差しが得意、インを突く走り。舳先を入れて外を回らせ内を突く): with a boat inside him he never goes
// round it flat out (no 記念 まくり) — he 差す: dives for the water inside (turn style force, tighter arc). Once his bow is in on a
// boat's inside, that boat has to open its turn and swing out round him (rivalNeed m off the buoy, rudder eased by rivalOpen)
// on = the 差し試作 (off: CPU tuning gave no gain, waiting for まえ's own 差し logs). noNagare/holdIn work on their own — まえ 2026-12-11:
// 「1枠で確実に勝つのが速水の勝ち筋」: from the 1枠 he keeps the 1コース (no 前付け, ピット離れ or 150m線 takes it) and never 流れる at 1M
const HAYAMI = { on: true, style: 'force', rivalOpen: 0.35, rivalNeed: 4, sashiR: 0, arc: false, early: true,
  need: 1.0, lead: 1, startedA: 0.35, thr: 0.95, pastX: 5, kcut: false, offT: 0.8, G2: 4, gk: 0.12, gMin2: 0.55, pathOut: true, pivot: true, lyMin: 8, lyMax: 20, dropX: 15, regripA: 100, relA: 120, outT: 2.5, cutT: 0.3, cutLever: 0.02, pvLever: 0.3, pvPitch: -0.3, outRoll: -0.46, outPitch: 0.93, direct: true, wideKinen: true, leadIn: false, aheadDx: 4, deepIn: true, skip1Only: true, makuri: true, makFrom: 45, makDx: 5, deepCourses: [5], dStartX: 18, dCutA: 100, dMaxT: 6, dExitY: -6, dExitMax: -4, dGap: 6, dLook: 25, dK: 2.5, decideX: 20, sideY: 10, dxMin: -6, dxMax: 12, gapMin: 7, inA: 0.2,
  liftThr: 0.95, lever: 0.1, dropAt: 8, regrip: 0.3, G: 2.0, gMin: 0.75,   // d440 (まえ's 差し logs 2026-12-12): sits on the leader's inside, bow on its stern (G m), lever near 0 only at the mark (dropAt m out, back on at regrip of the turn), min ~30 km/h
  press: 0.35, grip: 1, noNagare: true, holdIn: true };   // press: the 記念1コース with 速水 alongside outside it 流れる that much more often (外を回らせる)   // his 差し on the A1★ line: lever only to `lever` (回り足), and he sits on the stern of the boat he goes under (G m, lever never below gMin) — 舳先を入れる   // the 記念 cut made as a 差し: off the buoy by `need`, in once every boat inside has begun its turn `lead` m ahead (lever `thr` while it waits)
// d438: 速水's 差し on the 記念 line — may he cut in now (every boat inside is turning in front of him, or behind him)?
function hayamiGate(b, m, lx, S) {
  let go = true, close = false, thr = 1;
  for (const { q, dx } of S.inner) {
    if (dx < -2) continue;   // behind me: no obstacle
    thr = Math.min(thr, clamp(1 - (HAYAMI.G2 - dx) * HAYAMI.gk, HAYAMI.gMin2, 1));   // let it get its nose in front: my bow on its stern by the mark
    const qa = wrapRad(q.a + (m ? Math.PI : 0));
    if (!(qa < -HAYAMI.startedA && dx > HAYAMI.lead)) go = false;   // (it turns first; I go in on its stern)
    if (dx < HAYAMI.lead + 4) close = true;
  }
  return { go, close, thr };
}
// d439 (まえ 2026-12-12: 深インになっても1コースを守るようにしよう): in GP mode a CPU 1号艇 holding the 1コース never loses it to a CPU —
// not to a 前付け, a ピット離れ or the 150m line (the boats outside square up outside it, however deep it ends up). 速水 too (d438)
const GP_IN = { hold: true };
const holdIn1 = (q, by) => !!(q && q.en.slot === 1 && !q.player && !(by && by.player) && q.prof && (HAYAMI.holdIn && q.prof.hayami || GP_IN.hold && q.prof.gp));
// d438: a 速水 boat inside me with its bow past my stern (舳先がかかっている)
function hayamiBowIn(b, env) {
  if (!HAYAMI.on || !env.others) return false;
  const fx = Math.cos(b.a), fy = Math.sin(b.a);
  for (const q of env.others) {
    if (q === b || !q.hayami || q.cap > 0) continue;
    const dx = q.x - b.x, dy = q.y - b.y, f = dx * fx + dy * fy, l = -dx * fy + dy * fx;
    if (l < -0.5 && l > -6 && f < 2 && f + BOW_TIP > -HESAKI.stern) return true;
  }
  return false;
}
const KINEN_MARKS = () => OBSTACLES.filter(o => o.kind === 'mark'), KINEN_BOOMS = () => OBSTACLES.filter(o => o.kind === 'boom');
// d308 (まえ): マークの当たり判定が実物大 (r 0.55) になっても CPU はふだん今までの大きさ (planR 1.5) で回る。
// 勝負どころ (r.battle) だけ実物を基準にギリギリを攻める。先行して安全圏なら今までの回り方
const MARK_TIGHT = { on: true };
let markPlanR = null;   // null = planR (set per boat while it drives)
function kinenGap(c, ob) {
  const fx = Math.cos(c.a), fy = Math.sin(c.a);
  const [px, py, qx, qy] = closestSegSeg(c.x - fx * PLAN_HULL.aft, c.y - fy * PLAN_HULL.aft, c.x + fx * PLAN_HULL.fwd, c.y + fy * PLAN_HULL.fwd, ob.x1, ob.y1, ob.x2, ob.y2);
  return Math.hypot(px - qx, py - qy) - PLAN_HULL.r - (ob.kind === 'mark' ? markPlanR ?? ob.planR ?? ob.r : ob.r);
}
// a flat-out, full-lean turn at rudder sv from now: the closest it comes to the mark (−1 = it would cut inside or stall).
// With the rider's current inputs `o` it also plays out how fast the hands and body get there (the ramp-in and the
// driver's react filters), so a rudder chosen once is the rudder that clears — no correcting later
function kinenPredict(b, m, sv, o, prof, body, wall, thrOff) {   // thrOff (d440 速水): lever at HAYAMI.lever for that many s, then back on
  const sg = m ? -1 : 1, c = Object.assign({}, b), was = lab.predicting, mk = KINEN_MARKS()[m], bm = KINEN_BOOMS()[m];
  const inp = o ? { thr: 1, steer: o.steer, roll: o.roll, pitch: o.pitch } : { thr: 1, steer: -sv, roll: body ? body.roll : -1, pitch: body ? body.pitch : KINEN.pT };
  const dt = 1 / 60, kS = 1 - Math.exp(-(prof ? prof.react : 10) * 1.6 * dt), kB = 1 - Math.exp(-(prof ? prof.react : 10) * dt);
  let g = Infinity, ok = false;
  lab.predicting = true;
  for (let i = 0; i < KINEN.H * 60; i++) {
    if (o) {
      const st = Math.min(sv, KINEN.s0 + (1 - KINEN.s0) * clamp(i * dt / KINEN.rampT, 0, 1));
      inp.steer += (-st - inp.steer) * kS; inp.roll += (-1 - inp.roll) * kB;
      inp.pitch += (clamp(KINEN.pT - KINEN.kl * Math.max(0, (c.load || 0) - KINEN.Lmax), -1, 1) - inp.pitch) * kB;   // sits up as the load passes Lmax, as in the turn
    }
    if (thrOff) inp.thr = i * dt < thrOff ? HAYAMI.lever : 1;
    boatPhysics(c, inp, dt);
    g = Math.min(g, kinenGap(c, mk), kinenGap(c, bm) + 0.5);
    if (wall && (c.x > COURSE.xMax - wall || c.x < COURSE.xMin + wall || wallGap(c.x, c.y) < wall)) break;   // d205: (a sweep) runs out of water before it is round
    if (sg * c.y < 0) { ok = sg * c.x > MK; break; }
    { const ha = wrapRad(c.a + (m ? Math.PI : 0)); if (ha < 0 && ha < -Math.PI * 0.9 && sg * c.x > MK) { ok = true; break; } }   // d153: from far out a tight turn comes round before it crosses the centreline
    if (c.v < 3) break;
  }
  lab.predicting = was;
  return ok ? g : -1;
}
// who is around, in the mark's frame: in my lane ahead (blocks the run), inside me toward the mark (to go round outside of),
// alongside or ahead out wide (blocks the swing out)
function kinenScan(b, env, m, lx, ly, Ly) {
  const sg = m ? -1 : 1, S = { block: false, wide: false, inner: [], innerY: -Infinity };
  for (const q of env.others) {
    if (q === b || q.cap > 0) continue;
    const qx = sg * q.x, qy = sg * q.y, dx = qx - lx, d = Math.hypot(q.x - b.x, q.y - b.y);
    if (Math.abs(qy - ly) < KINEN.lane && dx > -2 && dx < KINEN.ahead) S.block = true;
    else if (qy < ly - 1 && qy > -KINEN.box && dx > -KINEN.behind && dx < KINEN.gone && qx < MK + 10) { S.inner.push({ q, dx }); S.innerY = Math.max(S.innerY, qy); }
    else if (qy >= ly - 1 && qy < Math.max(ly, Ly) + 6 && dx > -8 && dx < 30) S.wide = true;
  }
  return S;
}
// a full-speed まくり over the boats inside pays only if I can get round them (those `gone` m ahead will be round first): level with the leading one already,
// or close behind it and clearly faster
function kinenMakuriOk(b, S) {
  for (const { q, dx } of S.inner) if (!(dx < KINEN.level || (dx < KINEN.reachX && b.v - q.v > KINEN.dv))) return false;
  return true;
}
// nobody close ahead or alongside (those behind don't matter on a straight)
function kinenClear(b, env, r) {
  const fx = Math.cos(b.a), fy = Math.sin(b.a);
  for (const q of env.others) {
    if (q === b || q.cap > 0) continue;
    const ex = q.x - b.x, ey = q.y - b.y;
    if (Math.hypot(ex, ey) < r && ex * fx + ey * fy > -3) return false;
  }
  return true;
}
// d407: is this boat the leader, clear of the next one by `clear` m of running?
function sweepLeading(b, L) {
  let me = null, best = -Infinity;
  for (const r of fleet.boats) { if (r.b === b) me = r; else if (!r.out && r.fin == null && r.prog > best) best = r.prog; }
  return !!me && me.prog - best >= L.clear;
}
// d205 羽美's sweep (from まえ's runs): the lean and the half crouch come in with the rudder — part rudder, hardly any lean, still crouched
const sweepBody = (sw, sv) => ({ roll: -clamp((sv - sw.leanFrom) * sw.leanK, 0, 1), pitch: 1 - (1 - KINEN.pT) * clamp((sv - sw.crouchFrom) / (1 - sw.crouchFrom), 0, 1) });
// the gentlest rudder (with its body) that still takes the sweep round the buoy by `need` — the least speed given up; null = none does yet
function sweepRudder(b, m, sw, need, from = 0) {
  const G = sw.grid, gp = i => kinenPredict(b, m, G[i], null, null, sweepBody(sw, G[i]), sw.wall);
  for (let i = 0; i < G.length; i++) {
    if (G[i] < from - 1e-6) continue;
    let g = gp(i);
    if (g < need) continue;
    // going round far wider than it needs to: bring the rudder in while it still clears (まえ's line comes round ~30 m out, not 40)
    while (i + 1 < G.length && g > need + sw.slack) { const g2 = gp(i + 1); if (g2 < need) break; i++; g = g2; }
    return G[i];
  }
  return null;
}
// d499 (まえ 2026-12-26: 離れた所から回り始めて、ターンマークの横を抜ける。引き波があるときは避ける): the wake lying on a sweep at rudder sv — the
// mean strength along it, from the cut until the bow has come round
function sweepWake(b, env, m, sw, sv) {
  if (!env.wakes || !env.wakes.length) return 0;
  const c = Object.assign({}, b), was = lab.predicting, bd = sweepBody(sw, sv), inp = { thr: 1, steer: -sv, roll: bd.roll, pitch: bd.pitch };
  let sum = 0, n = 0;
  lab.predicting = true;
  for (let i = 1; i <= KINEN.H * 60; i++) {
    boatPhysics(c, inp, 1 / 60);
    if (i % 12 === 0) { sum += wakeAt(c.x, c.y, env.wakes, env.now, i / 60).w; n++; }
    const ha = wrapRad(c.a + (m ? Math.PI : 0));
    if (c.v < 3 || ha < -Math.PI * 0.85 || ha > 1 && i > 60) break;
  }
  lab.predicting = was;
  return n ? sum / n : 0;
}
// d205 羽美: a boat a little ahead and inside, about to turn — it lays its wake right across the arc of a sweep started now
function kinenWakeAhead(b, env, m, lx, ly, sw) {
  const sg = m ? -1 : 1;
  for (const q of env.others) {
    if (q === b || q.cap > 0) continue;
    const dx = sg * q.x - lx, dy = sg * q.y - ly, qa = Math.abs(wrapRad(q.a + (m ? Math.PI : 0)));
    if (dx > sw.wakeDx[0] && dx < sw.wakeDx[1] && dy > sw.wakeDy[0] && dy < sw.wakeDy[1] && (qa > sw.wakeA || dx > sw.wakeDx2)) return true;   // (one running level-ish and still straight lays its wake inside my arc)
  }
  return false;
}
// d211 羽美の叩き: how far in she may go — down past every boat inside that she is clear ahead of (her stern ahead of its bow by
// tk.clear m), and no further than tk.gap m outside the first one she has not beaten; all = she is clear of every one
const STAB_TILT = 0;   // d212: the tilt a 3.0 rider comes back to when the 安定板 goes on
const stormDay = () => !!(waterEnv && waterEnv.stabilizer);   // d212 羽美: on a 安定板 day she rides it safe (no 叩き, lets go of the lever in a crowd, a safer start)
function tataki(b, env, ly, tk) {
  const sx = boatBow(b).x - 3.15 * Math.cos(b.a);
  const ins = env.others.filter(q => q !== b && q.cap <= 0 && q.y < ly - 1 && q.y > -4 && Math.abs(q.x - b.x) < 40).sort((p, q) => q.y - p.y);
  let lane = tk.minLy;
  for (const q of ins) {
    if (sx > boatBow(q).x + tk.clear) continue;           // beaten: she can cut across its bow
    return { lane: Math.min(ly, Math.max(tk.minLy, q.y + tk.gap)), all: false };
  }
  return { lane, all: true };
}
// someone in the path of the turn right now (just ahead of my bow, within a hull or so either side)
function kinenInPath(b, env) {
  const fx = Math.cos(b.a), fy = Math.sin(b.a);
  for (const q of env.others) {
    if (q === b || q.cap > 0) continue;
    const ex = q.x - b.x, ey = q.y - b.y, f = ex * fx + ey * fy, s = -ex * fy + ey * fx;
    if (f > 0 && f < KINEN.pathF && s < KINEN.pathS && s > -KINEN.pathS - 3) return s;   // more room kept on the inside, where the lock takes it (returns which side: < 0 inside)
  }
  return null;
}
// returns inputs while it is flying the line itself, else null (the A1★ driving carries on).
// d141 (まえ): turn flat out whenever it can; with boats inside, go round outside them flat out if that pays (全速まくり)
function kinenDrive(b, env, mem, dt, o, prof) {
  const kn = mem.kn || (mem.kn = { m: b.y >= 0 ? 0 : 1, ph: 'str', next: 0, sv: 1, tt: 0, t0: 0, need: KINEN.gap, pe: 0 });
  if (env.caution || env.cruise || env.retire || b.cap > 0) { kn.ph = 'str'; return null; }
  const m = kn.m, sg = m ? -1 : 1, lx = sg * b.x, ly = sg * b.y, la = wrapRad(b.a + (m ? Math.PI : 0));
  if (kn.ph === 'str') {
    if (sg * b.y < 0 && lx > MK - 40) { kn.m = m ^ 1; return null; }   // already round this one (taken by the A1★ driving)
    if (ly < 0 || !fleet.raceOn) return null;
    if (lx < MK - 60) kn.wide = false;
    const swQ = prof && prof.sweep && prof.sweep.early && !kn.wide ? prof.sweep.early : null;   // d499: 女王決定戦の羽美
    const sw = prof && prof.sweep && ly >= prof.sweep.minLy && !(prof.tataki && !m && !mem.firstDone && mem.tkAll && lx >= MK - prof.tataki.endX) ? prof.sweep : null;   // (from the inside — 1コース — she turns it like any 記念 rider; d211: in front of them all after a 叩き she turns it as the leader)
    let Ly0 = Math.max(m ? KINEN.Ly2 : KINEN.Ly, sw ? (sw.lead && sweepLeading(b, sw.lead) ? (sw.lead.ly != null ? sw.lead.ly : Math.min(ly, sw.lead.lyMax)) : Math.min(ly, sw.lyMax)) : -Infinity);   // d205 羽美: never swings in toward the others' wakes on the run in
    // d211 叩き (まえ): out of the start on the first run to 1M, a boat she is clear ahead of is one she can cut across — she works in
    // over every one she has beaten (bow to stern, with room) and turns first, before anyone's wake is down. Not clear of one: she
    // stays outside it (and goes round the outside of them all, as before)
    const tk = prof && prof.tataki;
    if (tk && !(prof.storm && stormDay()) && !m && !mem.firstDone && lx > tk.fromX && lx < MK - tk.endX) {
      const t = tataki(b, env, ly, tk); mem.tkLane = t.lane; mem.tkAll = t.all;
      if (t.lane < ly - 0.5 || mem.tkOn) {
        mem.tkOn = true;
        const want = tk.ks * (t.lane - ly) - tk.ka * la;
        return { thr: 1, steer: clamp(want * tk.kS, -tk.sMax, tk.sMax), roll: clamp(want, -STRAIGHT_LEAN.free, STRAIGHT_LEAN.free), pitch: 1 };
      }
    }
    if (mem.uk != null && !m) Ly0 = Math.max(Ly0, mem.uk);   // d502 上田
    if (tk && mem.tkOn && !m && !mem.firstDone) Ly0 = Math.min(Ly0, Math.max(mem.tkLane, sw ? 0 : -Infinity));
    if (lx < MK - KINEN.app) {   // the straight: flat out on the TA line, held by lean alone, while no one is close ahead or alongside
      if (lx < -MK + 10 || !kinenClear(b, env, KINEN.near)) return null;
      const want = KINEN.ks * ((mem.uw != null ? sg * mem.uw : Ly0) - ly) - KINEN.ka * la;
      return { thr: 1, steer: 0, roll: clamp(want, -STRAIGHT_LEAN.free, STRAIGHT_LEAN.free), pitch: 1 };
    }
    let S = kinenScan(b, env, m, lx, ly, Ly0);
    // d440 まえ's 5コース runs (logs 20/21, both won): out of the 4〜6コース with the start won — every boat inside a length or more behind —
    // he comes in to the inside line and takes the full-speed turn grazing the mark (the leader's turn, no safety margin), swinging out
    let hyLead = false;
    // d440 (まえ 2026-12-12: 一気に捲れるときはまくってね): nearing the first 1M with every boat inside him HAYAMI.makDx m or more behind,
    // he goes over the top of them — the 記念/GP full-speed まくり (none of his 差し lines)
    if (HAYAMI.on && HAYAMI.makuri && prof && prof.hayami && !m && !mem.firstDone && !kn.hyMak && lx > MK - HAYAMI.makFrom && lx < MK - 10) {
      const ins = env.others.filter(q => q !== b && !(q.cap > 0) && sg * q.y < ly - 1 && sg * q.x > lx - 40);
      if (ins.length && ins.every(q => sg * q.x - lx < -HAYAMI.makDx)) { kn.hyMak = true; kn.hyWhy = 'makuri'; }
    }
    if (kn.hyMak && (m || mem.firstDone)) kn.hyMak = false;
    if (!kn.hyMak && HAYAMI.on && (HAYAMI.leadIn || HAYAMI.deepIn) && prof && prof.hayami && !m && !mem.firstDone && !kn.deepDone && lx < MK + 5) {
      const ins = env.others.filter(q => q !== b && !(q.cap > 0) && sg * q.y < ly - 1);
      // まえ's 4〜6コース runs (logs 13–24): flat out from his own line, round the back of the boats inside and out on the inside of them as they swing wide
      if (HAYAMI.deepIn && HAYAMI.deepCourses.includes(ins.length + 1) && !(HAYAMI.leadIn && ins.every(q => sg * q.x - lx < -HAYAMI.aheadDx))) {
        kn.hyWhy = kn.hyWhy || 'deep';
        if (lx >= MK - HAYAMI.dStartX && ly > 0) { kn.ph = 'deep'; kn.dv = 'A'; kn.tt = time; kn.deepDone = true; kn.why = 'hayami'; return { thr: 1, steer: -1, roll: -1, pitch: KINEN.pT }; }
        const want = -KINEN.ka * la; return { thr: 1, steer: clamp(want * 0.5, -KINEN.sMax, KINEN.sMax), roll: clamp(want, -STRAIGHT_LEAN.free, STRAIGHT_LEAN.free), pitch: 1 };   // his own line, flat out
      }
      else if (HAYAMI.leadIn && ins.length >= 3 && ins.every(q => sg * q.x - lx < -HAYAMI.aheadDx)) { hyLead = true; S = { ...S, inner: [], innerY: -Infinity }; kn.hyWhy = kn.hyWhy || 'lead'; }
    }
    let Ly = S.inner.length ? Math.max(Ly0, S.innerY + KINEN.over) : Ly0;
    if (Ly > Ly0) S = kinenScan(b, env, m, lx, ly, Ly);
    // d438 速水: a boat inside → the 差し (never the full-speed まくり): hold his lane, wait for them to turn in front, then the 記念 cut inside them
    // d440 速水's 差し, from まえ's own runs (6 logs, 2026-12-12 — every 1周1M the same): flat out on his line, lever off and full lock
    // HAYAMI.dropX m short of the mark, lever back on as the bow comes round past regripA°, rudder straight at relA° and out on the
    // diagonal inside the boats that swung wide (min ~20–30 km/h, ahead of them 3 s later)
    // まえ's 3・4コース runs (logs 08–16): with two or more boats inside he never comes off the lever — the 記念 full-speed turn round the outside
    const hyWide = !kn.hyMak && HAYAMI.on && HAYAMI.wideKinen && prof && prof.hayami && S.inner.filter(e => e.dx >= -12).length === 2;   // 3コース only for now: the same from the 4コース tested worse (36R 4.03 → 4.39)
    if (hyWide) kn.hyWhy = kn.hyWhy || 'wide';
    else if (kn.hyMak) { }   // まくり: the plain 記念/GP turn below
    else if (HAYAMI.on && HAYAMI.pivot && prof && prof.hayami && S.inner.length) {
      if (lx < MK - HAYAMI.dropX - HAYAMI.decideX && ly > HAYAMI.lyMin) {   // still on the run in: close in to just outside the boat inside (まえ's line), decide nearer the mark
        const tgt = clamp(S.innerY + HAYAMI.sideY, HAYAMI.lyMin + 2, HAYAMI.lyMax - 2), laD = -clamp(Math.atan2(ly - tgt, MK - lx), -HAYAMI.inA, HAYAMI.inA);
        const want = KINEN.ka * (laD - la); return { thr: 1, steer: clamp(want * 0.5, -KINEN.sMax, KINEN.sMax), roll: clamp(want, -STRAIGHT_LEAN.free, STRAIGHT_LEAN.free), pitch: 1 };
      }
      // まえ's runs: the boat inside about level with me (−5…+10 m) and 9–12 m inside — it swings wide flat out, I pivot tighter beyond the mark
      const okIn = S.inner.every(({ q, dx }) => dx < -12 || dx >= HAYAMI.dxMin && dx <= HAYAMI.dxMax && ly - sg * q.y >= HAYAMI.gapMin);
      if (ly < HAYAMI.lyMin || ly > HAYAMI.lyMax || !okIn || kinenInPath(b, env) != null) { kn.hyWhy = (ly < HAYAMI.lyMin ? 'lyLo' : ly > HAYAMI.lyMax ? 'lyHi' : !okIn ? 'in' : 'path') + ':' + ly.toFixed(0) + '@' + lx.toFixed(0); kn.ph = 'skip'; kn.why = 'hayami'; return null; }   // only from where まえ's runs were made (just outside the boat inside), and with a clear path
      if (lx >= MK - HAYAMI.dropX && ly > 2) { kn.ph = 'piv'; kn.pv = 'A'; kn.tt = time; kn.why = 'hayami'; return { thr: HAYAMI.cutLever, steer: -1, roll: -1, pitch: HAYAMI.pvPitch }; }
      else { const want = -KINEN.ka * la; return { thr: 1, steer: clamp(want * 0.5, -KINEN.sMax, KINEN.sMax), roll: clamp(want, -STRAIGHT_LEAN.free, STRAIGHT_LEAN.free), pitch: 1 }; }
    }
    else if (HAYAMI.on && !HAYAMI.kcut && prof && prof.hayami && S.inner.length && (!HAYAMI.skip1Only || !m && !mem.firstDone)) { kn.ph = 'skip';   // d440: only the first 1M — later marks he turns as the 記念/GP rider he is (A1★ 'force' turns at GP pace ran him onto the buoy)
      kn.why = 'hayami'; return null; }
    const hy = HAYAMI.on && HAYAMI.kcut && prof && prof.hayami && S.inner.length ? hayamiGate(b, m, lx, S) : null;
    if (hy) {
      if (lx > MK - HAYAMI.pastX) { kn.ph = 'skip'; kn.why = 'hayami'; return null; }
      kn.need = HAYAMI.need;
      const want = -KINEN.ka * la, run = { thr: hy.go ? 1 : hy.thr, steer: clamp(want * 0.5, -KINEN.sMax, KINEN.sMax), roll: clamp(want, -STRAIGHT_LEAN.free, STRAIGHT_LEAN.free), pitch: 1 };
      if (lx < MK - KINEN.from || time < kn.next) return run;
      kn.next = time + 1 / KINEN.hz;
      if (!hy.go || kinenPredict(b, m, 1, o, prof, null, null, HAYAMI.offT) < kn.need) return run;
      kn.sv = 1; kn.ph = 'turn'; kn.tt = time; kn.next = 0; kn.mk = true; kn.sweep = false; kn.safe = false; kn.hy = true;
      return { thr: HAYAMI.lever, steer: -KINEN.s0, roll: -1, pitch: KINEN.pT };
    }
    kn.hy = false;
    if (mem.mzForce && !m && !mem.firstDone) S = { ...S, block: false, inner: [], innerY: -Infinity, wide: false };   // d494 瑞月: takes the full cut whoever is there
    if (S.block || !(prof && prof.wideOut) && !kinenMakuriOk(b, S)) { kn.ph = 'skip'; kn.why = S.block ? 'block' : 'pay'; return null; }   // d203 羽美: round the outside of them flat out, paying or not
    if (S.wide) Ly = Math.min(Ly, Math.max(ly, 0));   // someone out wide: no swing out, turn from the lane it is in
    // d407 (まえ: 先頭を走るときはターンマークに合わせた大回り＝ターン開始を早める): out in front with no one inside her, the sweep
    // starts earlier and comes round close to the buoy instead of 20 m off it
    const swL = sw && sw.lead && !S.inner.length && sweepLeading(b, sw.lead) ? sw.lead : null;
    // d424 (まえ 2026-12-03: 先頭で余裕があるときは全速だがターンマークから余裕のある回り方を): the leader clear of the next boat by
    // LEAD_SAFE.clear m, not in a 勝負どころ, keeps LEAD_SAFE.gap m more off the buoy — still flat out, one cut (羽美's sweep has its own lead line)
    const safe = !sw && !hyLead && LEAD_SAFE.on && !env.battle && sweepLeading(b, LEAD_SAFE);
    const g0 = (swL ? swL.gap : sw ? sw.gap : prof && prof.kinenGap || KINEN.gap) + (safe ? LEAD_SAFE.gap : 0);   // d203: a rider who swings it wider than the 記念 line (羽美)
    const swE = swQ && sw && !(swQ.not1M && !m && !mem.firstDone) ? swQ : null;
    if (swE) kn.need = swE.gap + Math.max(0, S.innerY - KINEN.mkY) * swE.mkK;
    else kn.need = S.inner.length ? Math.max(g0, (sw ? sw.mkR : KINEN.mkR) + Math.max(0, S.innerY - KINEN.mkY) * (sw ? sw.mkK : KINEN.mkK)) : g0;
    if (prof && prof.mak1M && !m && !mem.firstDone && mem.tkOn && mem.tkAll) kn.need = Math.min(kn.need, prof.mak1M);   // d499 羽美: across the bows of them all before 1M (叩き切った) — she takes the buoy, not the outside of boats she has beaten
    // d425 (まえ 2026-12-04: 記念の1着率が上がりすぎ、イン有利を戻す): the 記念 1コース at the first 1M sometimes 流れる — swings off the buoy
    // (more often with a boat alongside outside it), which opens the 差し. Decided once on the run in
    if (KINEN_NAGARE.on && !m && !mem.firstDone && !env.inner && !sw && !(HAYAMI.noNagare && prof && prof.hayami)) {   // d438 速水: in the 1コース he never 流れる (1枠で確実に勝つ)
      if (mem.kNagare == null && lx > MK - KINEN_NAGARE.at) {
        const along = env.others.some(q => q !== b && q.cap <= 0 && q.y > b.y && q.y - b.y < KINEN_NAGARE.lat && q.x - b.x > -KINEN_NAGARE.behind);
        const hyAlong = HAYAMI.on && env.others.some(q => q !== b && q.hayami && q.cap <= 0 && q.y > b.y && q.y - b.y < KINEN_NAGARE.lat * 2 && q.x - b.x > -KINEN_NAGARE.behind - 4);   // d438 速水 outside it, bow up
        mem.kNagare = simRandom() < KINEN_NAGARE.p + (along ? KINEN_NAGARE.press : 0) + (hyAlong ? HAYAMI.press : 0);
      }
      if (mem.kNagare) kn.need = Math.max(kn.need, KINEN_NAGARE.gap);
    }
    if (!(prof && prof.hayami) && hayamiBowIn(b, env)) kn.need = Math.max(kn.need, HAYAMI.rivalNeed);   // d438: 速水's bow is in on my inside — no shutting the door, round outside him
    if (mem.mzForce && !m && !mem.firstDone) kn.need = MITSUKI_MS.need;
    const want = KINEN.ks * (Ly - ly) - KINEN.ka * la;
    const run = { thr: 1, steer: clamp(want * 0.5, -KINEN.sMax, KINEN.sMax), roll: clamp(want, -STRAIGHT_LEAN.free, STRAIGHT_LEAN.free), pitch: 1 };
    if (lx > MK - 5) { kn.ph = 'skip'; kn.why = 'past'; return null; }   // d153: never ran past the buoy on the run in (the A1★ driving turns it)
    if (sw) {   // d205 (まえ's own 3.0 runs): a long sweep — in early, ~30 m before the buoy, on part rudder that tightens as it comes round, flat out, outside everyone
      if (lx < MK - (swE ? swE.from : swL ? swL.from : sw.from) || time < kn.next) return run;
      kn.next = time + 1 / KINEN.hz;
      if (lx < MK - sw.late && kinenWakeAhead(b, env, m, lx, ly, sw)) return run;   // a boat just ahead and inside is laying its wake across my arc: run on and go round after it
      const sv0 = sweepRudder(b, m, swE || sw, kn.need);
      if (sv0 == null) return run;
      if (swE) { kn.wk = sweepWake(b, env, m, sw, sv0); if (kn.wk > swE.wake || swE.ahead && kinenWakeAhead(b, env, m, lx, ly, { wakeDx: [3, swE.ahead], wakeDy: [-25, 6], wakeA: -1, wakeDx2: 0 })) { kn.wide = true; return run; } }   // others' wake on the short way round, or a boat ahead about to lay one: the long way, outside it
      kn.sw = swE;
      kn.ph = 'turn'; kn.tt = time; kn.next = 0; kn.mk = S.inner.length > 0; kn.sweep = true; kn.sv = sv0; kn.pe = 0; kn.lead = swL;
    } else {
    if (lx < MK - KINEN.from || time < kn.next) return run;
    kn.next = time + 1 / KINEN.hz;
    if (KINEN.oneCut) {   // お釣り無し: one full cut, held to the release, started the moment it clears (read with the hands' lag)
      if (kinenPredict(b, m, 1, o, prof) < kn.need) return run;
      kn.sv = 1;
    } else if (kinenPredict(b, m, 1) < kn.need) return run;
    kn.ph = 'turn'; kn.tt = time; kn.next = 0; kn.mk = S.inner.length > 0; kn.sweep = false; kn.safe = safe && LEAD_SAFE.read;   // d424: the safe leader keeps reading the turn — the last lap's swell at the mark pulls a blind one cut into the buoy
    }
  }
  if (kn.ph === 'skip') {
    if (ly < 0 && la < -Math.PI * 0.75) { kn.ph = 'str'; kn.m = m ^ 1; }
    return null;
  }
  if (kn.ph === 'deep') {   // d440 速水 4〜6コース (まえ's logs 13–24): full lock flat out round the back of the boats inside, then cut back to the inside of them as they swing wide
    if (time - kn.tt > HAYAMI.dMaxT) { kn.ph = 'str'; kn.m = m ^ 1; return null; }
    // B: the exit line — HAYAMI.dExitY off the mark line, or just inside the innermost boat that is on it (it has swung wide: its outside is blocked by the rest)
    let ty = HAYAMI.dExitY;
    for (const q of env.others) {
      if (q === b || q.cap > 0) continue;
      const qx = sg * q.x, qy = sg * q.y;
      if (qx < lx + 4 && qx > lx - HAYAMI.dLook && qy > ty - HAYAMI.dGap && qy < ty + HAYAMI.dGap) ty = Math.min(HAYAMI.dExitMax, qy + HAYAMI.dGap);
    }
    const tx = lx - HAYAMI.dLook, laD = Math.atan2(ty - ly, tx - lx);   // ~−π: heading back down the course
    if (kn.dv === 'A') {   // full lock until the bow points at the exit line (past dCutA)
      if ((la > -HAYAMI.dCutA * D2R && la < 0) || wrapRad(laD - la) < -0.05) return { thr: 1, steer: -1, roll: -1, pitch: KINEN.pT };
      kn.dv = 'B';
    }
    let err = wrapRad(laD - la);
    if (err > 0.6) err = 0.6; if (err < -1) err = -1;
    if (Math.abs(wrapRad(la + Math.PI)) < 0.25 && Math.abs(err) < 0.08) { kn.ph = 'str'; kn.m = m ^ 1; return null; }   // straightened on the line: the 記念 straight takes over
    const st = clamp(err * HAYAMI.dK, -1, 1);
    return { thr: 1, steer: st, roll: clamp(st, -1, 1) * 0.6, pitch: 0.9 };
  }
  if (kn.ph === 'piv') {   // d440 速水
    if (kn.pv === 'A' && la <= -HAYAMI.regripA * D2R) kn.pv = 'B';
    if (kn.pv === 'B' && la <= -HAYAMI.relA * D2R) { kn.pv = 'C'; kn.t0 = time; }
    if (kn.pv === 'C' && time - kn.t0 > HAYAMI.outT) { kn.ph = 'str'; kn.m = m ^ 1; return null; }
    if (kn.pv === 'C') return { thr: 1, steer: 0, roll: HAYAMI.outRoll, pitch: HAYAMI.outPitch };
    return { thr: kn.pv === 'A' ? (time - kn.tt < HAYAMI.cutT ? HAYAMI.cutLever : HAYAMI.pvLever) : 1, steer: -1, roll: -1, pitch: kn.pv === 'A' ? HAYAMI.pvPitch : 0.5 };
  }
  if (kn.ph === 'turn') {
    let ps = mem.mzForce ? null : kinenInPath(b, env);
    if (ps != null && kn.hy && ps > 0 && HAYAMI.pathOut) ps = null;   // d440 速水's tight cut: a boat swinging out across the front of it, outside, is not in his way
    if (ps != null) {   // d211 羽美 (まえ: 引き波を避けて外を回る作戦を徹底): one coming out of the turn inside her, in her path — she opens the arc and goes round the outside of it, flat out, instead of tucking in behind into its wake
      const pe = kn.sweep && prof.sweep.pathEase;
      if (pe && ps < pe.sIn && (kn.pe = (kn.pe || 0) + dt) < pe.T) { kn.sv = Math.max(pe.sv, kn.sv - pe.dv * dt); kn.next = time + pe.hold; kn.why = 'ease'; }
      else { kn.ph = 'skip'; kn.why = 'path'; return null; }
    }
  }
  if (kn.ph === 'turn') {
    if (kn.sweep && time >= kn.next && la > -Math.PI + 0.9) { kn.next = time + 1 / KINEN.hz; if (kn.lead && kn.lead.svMax) { const v = sweepRudder(b, m, prof.sweep, kn.need, 0); if (v != null) kn.sv = Math.min(v, kn.lead.svMax); } else { const v = sweepRudder(b, m, kn.sw || prof.sweep, kn.need, kn.sv); kn.sv = v == null ? 1 : v; } }   // d410: out in front she never goes to full lock (lead.svMax) — a little wider, still flat out   // (the rudder only ever comes in further)
    else if ((!KINEN.oneCut || kn.safe) && !kn.sweep && time >= kn.next && la > (kn.safe ? -Math.PI + KINEN.rel * D2R : -Math.PI / 2 - 0.2)) {   // d424: the safe leader keeps reading the turn to the release (swell at the mark on the last lap pulls the one cut in)
      kn.next = time + 1 / KINEN.hz;
      let lo = 0.15, hi = 1;
      if (kinenPredict(b, m, hi) >= kn.need) lo = hi;
      else for (let i = 0; i < 6; i++) { const mid = (lo + hi) / 2; if (kinenPredict(b, m, mid) >= kn.need) lo = mid; else hi = mid; }
      kn.sv = lo;
    }
    let sv = Math.min(kn.sv, KINEN.s0 + (1 - KINEN.s0) * clamp((time - kn.tt) / KINEN.rampT, 0, 1));
    if (!kn.sweep && !(prof && prof.hayami) && la > -Math.PI / 2 && hayamiBowIn(b, env)) sv = Math.min(sv, 1 - HAYAMI.rivalOpen);   // d438: 速水's bow in on my inside: the turn opens and swings out round him
    if (la <= -Math.PI / 2 && !KINEN.oneCut && !kn.safe) sv = 1;
    if (kn.sweep && la <= -Math.PI / 2) sv = Math.max(sv, prof.sweep.svEnd);   // round the back of it: the rudder comes in to close the turn
    if (la <= -Math.PI + KINEN.rel * D2R && la < 0) { kn.ph = 'exit'; kn.t0 = time; }
    else if (kn.sweep) { const bd = sweepBody(prof.sweep, sv); return { thr: 1, steer: -sv, roll: bd.roll, pitch: clamp(bd.pitch - KINEN.kl * Math.max(0, (b.load || 0) - KINEN.Lmax), -1, 1) }; }
    else return { thr: kn.hy && time - kn.tt < HAYAMI.offT ? HAYAMI.lever : 1, steer: -sv, roll: -1, pitch: clamp(KINEN.pT - KINEN.kl * Math.max(0, (b.load || 0) - KINEN.Lmax), -1, 1) };
  }
  // exit: rudder off over exS of exT, lean eased out, down into a crouch
  const k = clamp((time - kn.t0) / KINEN.exT, 0, 1);
  if (k >= 1) { kn.ph = 'str'; kn.m = m ^ 1; return null; }
  return { thr: 1, steer: -Math.max(0, 1 - k / KINEN.exS), roll: -(1 - Math.pow(k, KINEN.exP)) * (1 - KINEN.exR * k),
    pitch: clamp(KINEN.pT + (1 - KINEN.pT) * k - KINEN.kl * Math.max(0, (b.load || 0) - KINEN.Lmax), -1, 1) };
}
// d501 上田 (まえ 2026-12-26: 上田は甲斐が勝てばいい・甲斐のためなら壁になる): after the first turn, with 甲斐 ahead of her, she is not after 甲斐's
// place: on the straight she puts herself on the line of the boat coming up behind (her wake in front of it), and close behind 甲斐 she eases off.
// Never across a boat alongside. on: false = as before
const UEDA_WALL = { on: true, m1: true, kai: 70, back: [5, 45], lat: 14, side: 5, minY: 7, gap: 3.4, shift: 7, ease: 7, thr: 0.8, safe: 8 };   // m: 甲斐 at most this far ahead; the boat behind she covers; how far across; alongside; from the centre line; clear of 甲斐's own trail; most she moves over; closer than this behind 甲斐 → lever thr, with nobody within `safe` behind her
// d502 (まえ 2026-12-26: 甲斐が内側にいる時は上田が絞らずに真っ直ぐ走ってからのターン、これが壁): out of the start with 甲斐 inside her she never closes on the
// boats inside — she keeps the line she crossed the start on, and turns from there. The lane she holds, or null
function uedaLane(b, env, mem, trait) {
  if (!UEDA_WALL.on || !UEDA_WALL.m1 || !env.competitors || b.x < 0 || b.y <= 0) return null;
  if (mem.ukY == null) {
    const k = env.competitors.find(r => r.prof && r.prof.kai);
    mem.ukY = k && k.trait && k.trait.course < trait.course && !k.dq && !k.out && k.b.cap <= 0 ? b.y : false;
  }
  return mem.ukY === false ? null : mem.ukY;
}
function uedaWall(b, env, mem, prof) {
  mem.uw = null; mem.uwEase = false;
  if (!UEDA_WALL.on || !(prof && prof.ueda) || !mem.firstDone || !env.competitors || env.caution || env.cruise || env.retire || b.cap > 0) return;
  const U = UEDA_WALL, me = env.competitors.find(r => r.b === b), k = env.competitors.find(r => r.prof && r.prof.kai);
  if (!me || !k || k.dq || k.out || k.fin != null || me.dq || !(k.prog > me.prog && k.prog - me.prog < U.kai)) return;
  const live = env.competitors.filter(r => r !== me && r !== k && !r.dq && !r.out && r.fin == null && r.b.cap <= 0);
  const back = live.filter(r => r.prog < me.prog).sort((a, c) => c.prog - a.prog)[0];
  if (k.prog - me.prog < U.ease && !(back && me.prog - back.prog < U.safe)) mem.uwEase = true;
  if (!back || Math.abs(b.x) > STRAIGHT_X || Math.sign(back.b.y) !== Math.sign(b.y)) return;
  const cd = b.y > 0 ? 1 : -1, al = q => (q.x - b.x) * cd, d = -al(back.b);
  if (d < U.back[0] || d > U.back[1] || Math.abs(back.b.y - b.y) > U.lat) return;
  let y = clamp(back.b.y, b.y - U.shift, b.y + U.shift);
  if (Math.abs(y) < U.minY) y = U.minY * cd;
  const ka = al(k.b); if (ka > 0 && ka < 45 && Math.abs(y - k.b.y) < U.gap) y = k.b.y + (Math.sign(y - k.b.y) || Math.sign(b.y - k.b.y) || cd) * U.gap;   // not in 甲斐's own wake
  const dir = Math.sign(y - b.y);
  if (env.others.some(q => q !== b && !(q.cap > 0) && Math.abs(al(q)) < 9 && Math.sign(q.y - b.y) === dir && Math.abs(q.y - b.y) < Math.abs(y - b.y) + U.side)) return;   // someone alongside there: no cutting across
  mem.uw = y;
}
/* 一発切り (d143, まえ): every class turns お釣り無し — or tries to. On the run in, the rider reads ahead when a turn with
   the rudder put in once (and the body as it is) would round the buoy at the clearance its line asks for, cuts at that
   moment and holds it until the bow comes round, then lets the line-follower take it out. What separates the classes
   is how truly that is done: the clearance aimed for (g, m), how late the hands follow the eye (t, s), how deep the
   cut goes (d, short of full), how far off the release heading (r, °), and how often it checks the turn is working
   (chk, s). When the turn it is holding would miss its line by `tol` m, it cuts again: the お釣り. */
const ONECUT = { on: true, chkFix: 'buoy', from: 60, hz: 20, H: 5, goneA: 0.8, late: 6, rel: 35, relMin: 8, tol: 1.0, svMin: 0.2, dMin: 0.08, near: 16, ahead: 40, side: 8, carveK: 0, hold: 2, holdLean: 2,
  TOP: { g: 0.3, t: 0.02, d: 0.03, r: 4, chk: 0.15 }, A1: { g: 0.5, t: 0.04, d: 0.05, r: 6, chk: 0.2 }, A2: { g: 1.1, t: 0.08, d: 0.12, r: 10, chk: 0.25 },
  B1: { g: 2.0, t: 0.15, d: 0.2, r: 14, chk: 0.3 }, B2: { g: 3.0, t: 0.25, d: 0.3, r: 20, chk: 0.35 } };
// the turn held at rudder sv from now with the body at `body` (and the hands/body lag of this rider): closest hull–buoy gap, −1 = cuts inside
function cutPredict(b, m, sv, o, prof, body, hit) {
  const sg = m ? -1 : 1, c = Object.assign({}, b), was = lab.predicting, mk = KINEN_MARKS()[m], bm = KINEN_BOOMS()[m];
  const inp = { thr: body.thr, steer: o.steer, roll: o.roll, pitch: o.pitch }, dt = 1 / 60;
  const kS = 1 - Math.exp(-prof.react * 1.6 * dt), kB = 1 - Math.exp(-prof.react * dt);
  let g = Infinity, ok = false;
  lab.predicting = true;
  for (let i = 0; i < ONECUT.H * 60; i++) {
    inp.steer += (-sv - inp.steer) * kS; inp.roll += (body.roll - inp.roll) * kB; inp.pitch += (body.pitch - inp.pitch) * kB;
    boatPhysics(c, inp, dt);
    g = Math.min(g, kinenGap(c, mk), kinenGap(c, bm) + 0.5);
    if (sg * c.y < 0) { ok = sg * c.x > MK; break; }
    { const ha = wrapRad(c.a + (m ? Math.PI : 0)); if (ha < 0 && ha < -Math.PI * 0.9 && sg * c.x > MK) { ok = true; break; } }   // (from wide out a turn comes round before it crosses the centreline)
    if (c.v < 3) break;
  }
  lab.predicting = was;
  if (hit) hit.v = !ok && sg * c.y < 0 && sg * c.x <= MK || g < 0;   // d450: the line crosses the centreline short of the buoy (= through it), or touches it
  return ok ? g : -1;
}
// steer for the one cut, or null (the line-follower's rudder stands)
function cutDrive(b, mem, o, prof, gap, body, free) {
  const P = ONECUT[prof.name] || ONECUT.A1;
  const cs = mem.cut || (mem.cut = { m: b.y >= 0 ? 0 : 1, ph: 'app', next: 0 });
  if (cs.ph !== 'hold') { const s0 = cs.m ? -1 : 1, lx0 = s0 * b.x; if (s0 * b.y < -5 && lx0 < MK - 70 && lx0 > -MK + 30) { cs.m ^= 1; cs.ph = 'app'; cs.aim = null; cs.run = false; } }   // d157: already on the far straight — this mark is behind me, whatever happened at it
  const m = cs.m, sg = m ? -1 : 1, lx = sg * b.x, ly = sg * b.y, la = wrapRad(b.a + (m ? Math.PI : 0));
  if (cs.ph === 'done' || cs.ph === 'app' && sg * b.y < 0 && lx > MK - 60) {   // round this one: wait for the next
    cs.run = false;   // (no run-in hold left over: past the buoy the line-follower steers)
    if (lx < MK - 70 || ly < -5 && Math.abs(la) > 2.6 && lx < MK - 20) { cs.m = m ^ 1; cs.ph = 'app'; cs.aim = null; }
    return null;
  }
  if (!free) { if (cs.ph === 'hold') cs.ph = 'done'; cs.run = false; return null; }
  if (cs.ph === 'app') {
    if (lx < MK - ONECUT.from || lx > MK || ly < 0 || Math.abs(la) > 0.9) { cs.run = false; return null; }   // (level with the buoy and still no cut: the line-follower turns it)
    if (time < cs.next) return null;
    cs.next = time + 1 / ONECUT.hz;
    if (cs.aim == null) cs.aim = Math.max(0.1, gap - PLAN_HULL.r - 1.5 + gauss() * P.g);   // the clearance it means to take — as truly as it can judge it
    if (lx < MK - ONECUT.late && cutPredict(b, m, 1, o, prof, body) < cs.aim) { cs.run = true; return null; }   // d162: level with the buoy and the wide line it wanted never came — cut now rather than run on past it   // not yet: run on straight to the cut point (caller holds it)
    cs.run = false; cs.ph = 'hold'; cs.sv = clamp(1 - Math.abs(gauss()) * P.d, ONECUT.svMin, 1); cs.go = time + Math.abs(gauss()) * P.t;
    cs.rel = -Math.PI + Math.max(ONECUT.relMin, ONECUT.rel + gauss() * P.r) * D2R; cs.half = false;   // d205: a release past 180° could never come (B2 r 20: ~4% of turns) — the cut held on and the boat spun a full circle
    cs.chk = ONECUT.chkFix ? time + P.chk : undefined; cs.cuts = 1; mem.cutTurns = (mem.cutTurns || 0) + 1;   // d450: these had slipped into the comment above (since d205), so the turn was never re-read and a cut that was going into the buoy held on
  }
  if (time < cs.go) return null;   // the eye has it, the hands not yet
  if (b.v < 5) { cs.ph = 'done'; return null; }   // it has gone wrong (hit, stalled): the line-follower sorts it out
  if (la < -Math.PI / 2) cs.half = true;
  if (la <= cs.rel && la < 0 || cs.half && la > 0) { cs.ph = 'done'; return null; }   // round: let go, and the line takes it out (gone past 180°: let go now)
  if (time >= cs.chk && la > -Math.PI / 2 && ly > 2) {   // is it going round where it should? (read while the buoy is still ahead)
    cs.chk = time + P.chk;
    const hit = {}, gp = cutPredict(b, m, cs.sv, o, prof, body, hit);
    if (ONECUT.chkFix === 'buoy' ? hit.v : gp < 0 || gp < cs.aim - ONECUT.tol || gp > cs.aim + ONECUT.tol && cs.sv < 1 - ONECUT.dMin) {   // d450: only when the line is going into the buoy (the full re-read moved the 1コース rate)   // no — cut again (お釣り): the rudder that would still make the line
      let lo = ONECUT.svMin, hi = 1;   // the gap opens as the rudder comes off: find where it is `aim`
      if (cutPredict(b, m, 1, o, prof, body) >= cs.aim) lo = 1;
      else for (let i = 0; i < 6; i++) { const mid = (lo + hi) / 2; if (cutPredict(b, m, mid, o, prof, body) >= cs.aim) lo = mid; else hi = mid; }
      const sv = clamp(lo + gauss() * P.d * 0.5, ONECUT.svMin, 1);
      if (Math.abs(sv - cs.sv) >= ONECUT.dMin) { cs.sv = sv; cs.cuts++; mem.recuts = (mem.recuts || 0) + 1; }   // (a touch is no re-cut — the hands stay)
    }
  }
  return -cs.sv;
}
/* Shared first-mark CPU: used by applyCourse/makeDriver in demo and laboratory.
   These are game tuning values, not official racing rules or measured probabilities. */
const ROAD_FIGHT = { on: true, markR: 35, lean: { calm: 0, normal: 0.04, aggr: 0.1 } };   // d188 道中の横並び: hold the line, lean in (steer per temper)
const PRIO_ZONE = { firstOnly: true, dumpFree: true };   // d181: the planner keeps the first 1M orderly; after it, racing contact as before
const NATSU_SASHI = { p: 0.75 };
// d486 引き波耐性 (まえ 2026-12-26): 合計値 = 選手（平均25、瑞月60・甲斐75・上田40・夏水30・羽美40 = setsu.js QC_WAKE / data.js）＋ボート（モーター −10〜+10）＋ペラ（−10〜+10）＋チルト（−0.5 で +10、跳ねるほど −、3.0 で −18）＋体重（重いと +、軽いと −）。
// 効き = 1 − (合計 − 25)/100（25 で今までと同じ、75 で半分）。他艇の引き波・交差波・うねりに掛かる。d485 甲斐の KAI_WAKE はこれに置き換え。
const WAKE_RES = { base: 25, kai: 75, boat: 10, prop: 10, tiltLow: 20, tiltUp: 6, wtRef: 52, wtK: 0.8, wtMax: 10, min: 0.25, max: 1.5 };
function wakeHash(a, salt) { let h = (Math.round(a * 1e6) ^ salt) | 0; h = Math.imul(h ^ h >>> 16, 0x45d9f3b); h = Math.imul(h ^ h >>> 16, 0x45d9f3b); return ((h ^ h >>> 16) >>> 0) / 4294967296; }
function wakeResParts(r) {
  const W = WAKE_RES, m = r.motor || {}, b = r.b || {};
  const rider = r.prof && r.prof.wakeRes != null ? r.prof.wakeRes : r.prof && r.prof.kai ? W.kai : r.wakeRes != null ? r.wakeRes : W.base;
  if (m.wake == null && m.nobi != null) m.wake = Math.round((wakeHash((m.deashi || 1) + (m.nobi || 1) * 3 + (m.mawari || 1) * 7, 0x51ed) * 2 - 1) * W.boat);
  if (r.propWake == null) r.propWake = m.nobi != null ? Math.round((wakeHash((m.nobi || 1) + (m.deashi || 1) * 5, 0x7a3c ^ (r.no | 0)) * 2 - 1) * W.prop) : 0;
  const t = b.tilt || 0, tilt = t < 0 ? -t * W.tiltLow : -t * W.tiltUp;
  const wt = r.prof && r.prof.rideBody && r.prof.rideBody.weight != null ? r.prof.rideBody.weight : r.body && r.body.rideWt != null ? r.body.rideWt : W.wtRef, wtv = clamp((wt - W.wtRef) * W.wtK, -W.wtMax, W.wtMax);
  return { rider, boat: m.wake || 0, prop: r.propWake, tilt, weight: wtv, total: rider + (m.wake || 0) + r.propWake + tilt + wtv };
}
function wakeMul(r) { return clamp(1 - (wakeResParts(r).total - WAKE_RES.base) / 100, WAKE_RES.min, WAKE_RES.max); }
const UEDA_PLAY = { wallKai: 0.9, wall: 0.55, sashiWin: 0.35 };   // d484 上田（女王決定戦）   // d480 夏水（女王決定戦）: 差しを選ぶ割合
// d494 (まえ 2026-12-26 瑞月は強引なまくり差し、ダンプして回るくらいの勢い): 1周1Mで内を全部まくり切れていない時（どれかが over m 以上うしろにいない）は、
// 2コースから外は 記念クラスの全速の一発切りを、内に誰がいても引かずに差し込む（ブイから need m を狙う）。途中で前や横に艇が来てもターンをやめない。
// 横に並んだ艇には dump の割合で体を寄せて外へ押し出す
const MITSUKI_MS = { on: true, over: 2.5, need: 1.5, dump: 0.95 };
const COURSE_CPU = {
 version:'course-v1', readEvery:.20, switchMargin:2.4, holdSeconds:.65,
 predictionSeconds:1.2, attackLeadM:2.5, slotWidthM:6.0, outerMarginM:4.0,
 courses:{
  1:{base:'nige',label:'先マイ・逃げ',weights:{nige:12}},
  2:{base:'sashiWin',label:'先行艇を見て差す',weights:{sashiWin:6,makuri:0,wall:0}},
  3:{base:'makuri',label:'まくり／まくり差し',weights:{makuri:4,makurisashi:4,sashiWin:1}},
  4:{base:'makuri',label:'伸びを生かしてまくる',weights:{makuri:6,makurisashi:2,sashiWin:1}},
  5:{base:'makurisashi',label:'内の攻めに続いてまくり差し',weights:{makurisashi:6,sashiWin:3,makuri:0}},
  6:{base:'makurisashi',label:'マークから離れて回り、出足で内へ斬り込む',weights:{makurisashi:6,sashiPlace:4,makuri:-1}}   // d181 (まえ)
 },
 hane:{base:'makurisashi',attackLeadM:2.5,label:'チルト3.0：スリットで出たら一気にまくる',weights:{makuri:0,makurisashi:5,sashiPlace:4}}   // d192 (まえ): 勝つか大敗か
};
const CPU_REASON_JA={base:'コースの基本作戦',lead:'伸び・先行で外から攻める',slot:'艇間の開きを狙う',follow:'内艇の攻めに続く',wait:'内が塞がり差し構えで待つ',wall:'外の攻めに対して壁を作る',inside:'先マイを優先',hold:'旋回ラインを維持',closed:'狙った間が閉じたため待つ',forced:'指定戦法を使用'};
function cpuGroundVelocity(b){return{x:b.v*Math.cos(b.a)-b.vl*Math.sin(b.a),y:b.v*Math.sin(b.a)+b.vl*Math.cos(b.a)};}
function cpuReadWater(b,env,trait){
 const horizon=COURSE_CPU.predictionSeconds,vel=cpuGroundVelocity(b);
 const rows=(env.competitors||[]).filter(r=>r.b!==b&&!r.dq&&!r.out&&r.b.cap<=0).map(r=>{
  const v=cpuGroundVelocity(r.b),tactic=r.drv.mem.tacticNow||r.trait.tactic;
  return{no:r.no,course:r.trait.course,x:r.b.x,y:r.b.y,a:r.b.a,v:r.b.v,px:r.b.x+v.x*horizon,py:r.b.y+v.y*horizon,tactic,lineGap:r.drv.mem.cpuLine?.gap??r.prof.gap??5};
 });
 const inner=rows.filter(r=>r.course<trait.course).sort((a,b)=>a.course-b.course),near=inner.at(-1);
 const ownX=b.x+vel.x*horizon;
 const lead=near?b.x-near.x:99,projectedLead=near?ownX-near.px:99;
 const frontLead=inner.length?Math.min(...inner.map(q=>ownX-q.px)):99;
 const attack=near&&['makuri','tsuke'].includes(near.tactic)&&near.x>b.x-3;
 const outer=rows.find(r=>r.course===trait.course+1);
 const outerAttack=!!(outer&&['makuri','tsuke'].includes(outer.tactic)&&outer.x>b.x-3);
 let slot=null;
 // Openings are inferred from both fore/aft separation and available width; a lane number alone is not a gap.
 for(let i=1;i<inner.length;i++){
  const a=inner[i-1],z=inner[i];
  const width=Math.hypot(a.px-z.px,a.py-z.py);
  const stagger=a.px-z.px;
  const following=['makuri','tsuke'].includes(z.tactic)&&z.px-ownX>1.5&&z.lineGap-a.lineGap>=3;
  if(width<COURSE_CPU.slotWidthM||(!following&&stagger<3.5))continue;
  if(Math.max(a.px,z.px)-ownX>28||Math.min(a.px,z.px)-ownX < -35)continue;
  const candidate={innerBoat:a.no,outerBoat:z.no,widthM:width,staggerM:stagger,following,
   gap:clamp((a.lineGap+z.lineGap)/2,5,18),score:width-(following?0:Math.abs(stagger-8)*.3)};
  if(!slot||candidate.score>slot.score)slot=candidate;
 }
 // 1M's outside must be passed before aiming toward the back straight.
 const innerOpen=inner.some(q=>q.a<-.35&&Math.hypot(q.x-MK,q.y)>9&&q.x>b.x-12);
 return{leadM:lead,predictedLeadM:projectedLead,frontLeadM:frontLead,speedAdvMps:near?vel.x-cpuGroundVelocity(env.inner||b).x:0,
  stAdv:env.stAdv||0,innerAttack:!!attack,outerAttack,slot,innerOpen,innerCount:inner.length,
  innerMaxY:inner.length?Math.max(...inner.filter(q=>Math.abs(q.x-b.x)<35).map(q=>q.y),0):0,observedAt:env.now};
}
function cpuChooseFirstMark(b,env,trait,mem){
 const rule=(b.tilt>=HANE.tilt&&trait.course>=5&&COURSE_CPU.hane)||COURSE_CPU.courses[trait.course]||COURSE_CPU.courses[6];
 const phases=['slit','approach','turn','exit'];
 const observedPhase=b.a< -2.35?'exit':b.x>115&&b.a<-.18?'turn':b.x>=60?'approach':'slit';
 const phase=phases[Math.max(phases.indexOf(observedPhase),phases.indexOf(mem.cpuDecision?.phase))];
 if(mem.cpuDecision&&env.now<mem.cpuReadAt&&mem.cpuDecision.phase===phase)return mem.cpuDecision.tactic;
 const obs=cpuReadWater(b,env,trait);mem.cpuReadAt=env.now+COURSE_CPU.readEvery;
 const scores={...rule.weights};
 const aggressive=trait.temper==='aggr'?1.4:trait.temper==='calm'?-1:0;
 if(scores.makuri!=null){
  scores.makuri+=clamp(obs.predictedLeadM,-6,6)*1.3+aggressive+(trait.kado?1.5:0)+(obs.stAdv>.04?.6:0);
  if(obs.innerCount&&obs.frontLeadM< -3)scores.makuri-=4;
  if(obs.innerCount&&obs.predictedLeadM<(rule.attackLeadM??COURSE_CPU.attackLeadM))scores.makuri-=rule.attackLeadM?9:4;
 }
 if(mem.kuWon&&scores.makuri!=null)scores.makuri+=KADO_UKE.makuriK;
 if(mem.kuSeen&&scores.makuri!=null&&obs.predictedLeadM<KADO_UKE.abortLead){scores.makuri-=KADO_UKE.abortK;if(scores.makurisashi!=null)scores.makurisashi+=3;}   // d245 見切り: 張られて1艇身出られなければ全速まくりはやめる
 if(mem.kuResp==='lift'&&scores.makurisashi!=null)scores.makurisashi+=KADO_UKE.msK;   // d245: stopped the カド — now its own まくり
 if(scores.makurisashi!=null)scores.makurisashi+=obs.slot?(obs.slot.following?6:5):-9;
 if(scores.sashiWin!=null)scores.sashiWin+=(obs.predictedLeadM<1?2:0)+(obs.innerOpen?3:0);
 if(scores.sashiPlace!=null)scores.sashiPlace+=(obs.slot?-1:2)+(obs.innerOpen?2:0);
 if(scores.wall!=null)scores.wall+=obs.outerAttack&&obs.leadM> -3?7:-6;
 let candidate=Object.keys(scores).sort((a,z)=>scores[z]-scores[a])[0];
 // Slit is a provisional intention; attacking requires a lead or a plausible opening by the approach.
 if(phase==='slit'&&!mem.cpuDecision)candidate=rule.base;
 let reason=trait.course===1?'inside':candidate==='makuri'?'lead':candidate==='makurisashi'?(obs.slot?.following?'follow':'slot'):candidate==='wall'?'wall':'wait';
 if(phase==='slit'&&!mem.cpuDecision)reason='base';
 const prev=mem.cpuDecision;
 if(prev&&candidate!==prev.tactic){
  const committed=phase==='turn'||phase==='exit';
  const collapse=prev.tactic==='makurisashi'&&!obs.slot&&b.a> -1.25;
  if(committed){candidate=prev.tactic;reason=collapse?'closed':'hold';}
  else if(env.now-(mem.cpuChangedAt||0)<COURSE_CPU.holdSeconds||(scores[candidate]??-99)<(scores[prev.tactic]??-99)+COURSE_CPU.switchMargin){candidate=prev.tactic;reason='hold';}
 }
 if(!prev||candidate!==prev.tactic)mem.cpuChangedAt=env.now;
 const d={course:trait.course,base:rule.base,baseLabel:rule.label,tactic:candidate,reason,phase,observations:obs,scores,committed:phase==='turn'||phase==='exit'};
 mem.cpuDecision=d;return candidate;
}
function cpuFirstLine(b,env,trait,mem,tactic,R,gap,dt){
 const obs=mem.cpuDecision?.observations||cpuReadWater(b,env,trait);
 let targetR=R,targetGap=gap,stage='normal',waiting=false;
 if(tactic==='makuri'){
  // Preserve outside water and speed: do not drag the outside boat back to the buoy.
  const outside=clamp(Math.max(b.y,Math.min(obs.innerMaxY,b.y)+COURSE_CPU.outerMarginM),16,32);
  if(!mem.cpuWide||b.x<105)mem.cpuWide=outside;
  targetR=Math.max(R,mem.cpuWide);targetGap=clamp(Math.max(gap,mem.cpuWide*.55),8,21);stage='outside';
 }else if(tactic==='makurisashi'){
  if(!mem.cpuWide||b.x<100)mem.cpuWide=clamp(b.y,19,29);
  // Carry speed outside the lagging boats first, then cut into an observed opening.
  if(b.x>MK-8&&b.a<-.45)mem.cpuThreaded=true;
  const threaded=mem.cpuThreaded,exiting=b.a< -2.1;
  if(threaded&&obs.slot&&mem.cpuSlotGap==null)mem.cpuSlotGap=obs.slot.gap;
  stage=exiting?'exit':threaded?'thread':'outside_entry';
  waiting=threaded&&!exiting&&b.a> -1.4&&!obs.slot;
  targetR=threaded&&!waiting?16:mem.cpuWide;
  targetGap=threaded&&!waiting?(mem.cpuSlotGap??6):Math.max(10,mem.cpuWide*.5);
  if(waiting)stage='opening_closed';
 }else if(['sashi','sashiWin','sashiPlace'].includes(tactic)){
  stage=obs.innerOpen?'inside_open':'wait_inside';
  // Keep enough room to turn from outer courses, reducing radius only as the bow comes around.
  if(trait.course>=5&&b.a>-.5){targetR=Math.max(R,Math.min(25,b.y));targetGap=Math.max(gap,8);}
  waiting=!!env.inner&&!obs.innerOpen&&b.x>112&&b.a>-.7&&obs.leadM<2;
 }
 const prev=mem.cpuLine;
 if(!prev||b.x<55)mem.cpuLine={R:targetR,gap:targetGap};
 else {prev.R+=clamp(targetR-prev.R,-5*dt,5*dt);prev.gap+=clamp(targetGap-prev.gap,-4*dt,4*dt);}
 Object.assign(mem.cpuLine,{tactic,stage,waiting,targetR,targetGap});
 return mem.cpuLine;
}

function makeDriver(prof, trait = {}) {
  const o = { thr: 0, steer: 0, roll: 0, pitch: 0 };
  const mem = { stTarget: 0, go: false, firstDone: false, dumpT: 0, dumpQ: null, dumpSeen: new Set(), wakeT: 0, wakeOff: 0, wakeOffT: 0, wakeAhead: 0, brace: 0, emergency: 0 };
  // d181: the course-v1 safety planner (contactMode 'priority') — only through the first 1M if PRIO_ZONE.firstOnly, and never while dumping
  const prioNow = () => trait.contactMode === 'priority' && !(PRIO_ZONE.firstOnly && mem.firstDone) && !(PRIO_ZONE.dumpFree && mem.dumpT > 0);
  function reset() {
    o.thr = o.steer = o.roll = o.pitch = 0;
    // Start judgement: the further out, the harder the timing is to read (stErr, ± spread by course),
    // so outside boats aim later to leave a safety margin. The class adds a little of its own wobble.
    // the extra difficulty of an outside start (over the 1コース's) bites less on an A1 — they can win from
    // anywhere — and more the lower the class
    // スタートの狙い (A1 基準): 勝負駆け 0.05 (フライング覚悟) / ドンピシャ 0.10 / 安定 0.15 — a miss is ~0.20.
    // The class shifts the aim and widens the error; the dash courses are harder to time (but a dash that gets it
    // right comes with the speed for a 一撃まくり), the 1コース easiest.
    const mode = startModeOf(trait);
    mem.stMode = mode;
    const sc = prof.stCls || START_CLASS[prof.name] || START_CLASS.B1;
    const cf = prof.stFlat ? 1 : ((venueOf(VENUE.id).stHard || [])[trait.course - 1] ?? 1) * (prof.wideOut && !trait.slow ? START_COURSE.outSpec : (START_COURSE.by[trait.course - 1] ?? 1.5) * (trait.slow ? 1 : START_COURSE.dash));   // d422 場のスタートの難しさ, コース別 × (まえ: 大村はスタートがインほどやりやすい — 目標物が少なく風向きが変わる)
    mem.stTarget = START_MODE[mode] + START_TUNE.late + sc.shift + (trait.stShift || 0) + (prof.storm && stormDay() ? prof.storm.st : 0) + START_COURSE.margin * sc.sd * Math.max(0, cf - START_COURSE.by[0]);
    const ge = gauss() * sc.sd * cf * (trait.stSdMul || 1);
    mem.stErr = ge < 0 ? ge * (mode === 'shobu' ? START_TUNE.earlyShobu : START_TUNE.early) : ge;   // a safe start's early misses mostly get caught (放る)
    if (simRandom() < sc.dent * cf * (mode === 'antei' ? 0.5 : 1)) mem.stErr += 0.06 + simRandom() * 0.15;   // ミス／凹み
    mem.misread = false; mem.tkOn = false; mem.tkLane = null; mem.tkAll = false; mem.soft = false; mem.softNo = false; mem.hou = false; mem.houed = false;
    mem.houSure = mode !== 'shobu' || simRandom() < START_SHOBU_HOU;   // going for it, it doesn't always pull out in time
    if (simRandom() < (prof.storm && stormDay() ? prof.storm.fly : trait.flyRisk || 0)) { mem.stTarget = -0.01 - simRandom() * 0.05; mem.stErr = 0; mem.misread = true; }   // reads the clock wrong and never notices
    mem.cpuDecision=null;mem.cpuLine=null;mem.cpuWide=null;mem.cpuThreaded=false;mem.cpuSlotGap=null;mem.cpuReadAt=0;mem.cpuChangedAt=0;
    mem.push = null; mem.pushDecided = false;
    mem.go = false; mem.firstDone = false; mem.ukY = null; mem.uk = null; mem.sgArc = null; mem.sgQ = null; mem.sgOff = false; mem.msBlocked = false; mem.msClear = true; mem.dumpT = 0; mem.dumpQ = null; mem.dumpSeen.clear();
    mem.wakeOff = mem.wakeOffT = mem.wakeAhead = mem.brace = mem.emergency = 0; mem.ft = null; mem.sashiDrop = false; mem.sashiYield = false; mem.exitHold = null; mem.wasInTurn = false; mem.entryWide = 0; mem.nigeDrop = false; mem.squeeze = null; mem.commit = false; mem.follow = false; mem.followDecided = false; mem.kabe = false; mem.kuDecided = null; mem.ku = null; mem.kuWon = false; mem.kuResp = null; mem.kuLift = 0; mem.kuSeen = false; mem.guard = null; mem.kabeDecided = false; mem.commitDecided = false; mem.turnRole = null; mem.turnStyle = null; mem.sqDecided = false; mem.sqResp = null; mem.sqRespT = 0; mem.resistQ = null; mem.planDecided = false; mem.plan = null; mem.tsukeDecided = false; mem.tsukeQ = null; mem.tacticNow = trait.tactic; mem.tacticLock = null; mem.tacticNow = trait.tactic;
  }
  reset();
  const care = trait.care ?? 1;   // how early it gives way (cautious > 1, aggressive < 1)

  // Avoidance: project every nearby boat and myself 1.4 s ahead along curved paths (current
  // speed, slide and turn rate) and check the real hull shapes for the closest approach.
  // Only boats that would come within touching distance count. Who gives way:
  //   boat ahead → it has the line, I go round and lift off
  //   alongside, it's on my inside → inside has the water, I open the gap
  //   alongside, it's on my outside → I hold my line and just don't drift into it
  //   boat behind → its job, not mine
  // The one deliberate exception is a dump target.
  const PRED_T = [0.05, 0.2, 0.4, 0.6, 0.8, 1.0, 1.2, 1.4, 1.7];
  function predictPos(q, t) {
    const am = q.a + q.yaw * t * 0.5, c = Math.cos(am), s = Math.sin(am);
    return [q.x + (c * q.v - s * q.vl) * t, q.y + (s * q.v + c * q.vl) * t, q.a + q.yaw * t];
  }
  function hullGap(ax, ay, aa, bx, by, ba) {
    const ca = Math.cos(aa), sa = Math.sin(aa), cb = Math.cos(ba), sb = Math.sin(ba);
    const [px, py, qx, qy] = closestSegSeg(ax - ca * PLAN_HULL.aft, ay - sa * PLAN_HULL.aft, ax + ca * PLAN_HULL.fwd, ay + sa * PLAN_HULL.fwd,
                                           bx - cb * PLAN_HULL.aft, by - sb * PLAN_HULL.aft, bx + cb * PLAN_HULL.fwd, by + sb * PLAN_HULL.fwd);
    return Math.hypot(qx - px, qy - py) - 2 * PLAN_HULL.r;
  }
  // 回りしろ: is there water to my inside (the course runs anticlockwise) — clear of the buoy, the boom and other hulls?
  function insideRoom(b, others, except) {
    const sx = Math.sin(b.a), sy = -Math.cos(b.a);   // unit vector to the inside
    const px = b.x + sx * 2.8, py = b.y + sy * 2.8, fx = px + Math.cos(b.a) * 6, fy = py + Math.sin(b.a) * 6;
    for (const m of COURSE.marks) if (Math.hypot(px - m.x, py - m.y) < 3.5 || Math.hypot(fx - m.x, fy - m.y) < 3.5) return false;
    if (Math.abs(px) < MK + 1 && Math.abs(py) < 1.5) return false;   // the boom inside the marks
    for (const q of others) {
      if (q === b || q === except || q.cap > 0) continue;
      const dx = q.x - b.x, dy = q.y - b.y, f = dx * Math.cos(b.a) + dy * Math.sin(b.a), l = dx * sx + dy * sy;
      if (l > 0.5 && l < 5 && f > -6 && f < 8) return false;
    }
    return true;
  }
  function avoid(b, others) {
    let steerAdd = 0, thrMul = 1, giveWay = false, wallHeld = false;
    const priority=prioNow(), threats=[];
    if (!others) return { steerAdd, thrMul };
    if (WALL_HOLD.bully && WALL_HOLD.bully.includes(trait.course)) return { steerAdd, thrMul, priority, threats, giveWay };   // (tests only: a boat that never gives way, like a forceful player)
    const fx = Math.cos(b.a), fy = Math.sin(b.a);
    const inTurn = nearMarkAt(b.x, b.y, 22);
    const margin = 0.5 + 0.5 * care + (inTurn ? 0.4 : 0) + (priority ? 1.0 : 0);
    const mine = PRED_T.map(t => predictPos(b, t));
    for (const q of others) {
      if (q === b || (!priority && ((mem.dumpT > 0 && q === mem.dumpQ) || q === mem.resistQ || (q === mem.squeeze && b.x < MK - 45 && b.y > 0)))) continue;
      const dx = q.x - b.x, dy = q.y - b.y;
      if (dx * dx + dy * dy > 900) continue;
      const fwd = dx * fx + dy * fy, lat = -dx * fy + dy * fx;   // lat > 0: q is on my right (outside)
      if (fwd < (priority ? -6 : -2.5)) continue;
      let gapMin = Infinity, tc = 0, rcx = 0, rcy = 0;
      for (let k = 0; k < PRED_T.length; k++) {
        const [ax, ay, aa] = mine[k], [qx, qy, qa] = predictPos(q, PRED_T[k]);
        const g = hullGap(ax, ay, aa, qx, qy, qa);
        if (g < gapMin) { gapMin = g; tc = PRED_T[k]; rcx = qx - ax; rcy = qy - ay; }
        if (g < 0) break;
      }
      const tsukeTgt = !priority && mem.tacticNow === 'tsuke' && q === mem.tsukeQ && !mem.firstDone;
      const sashiTgt = !priority && SASHI_GAP.on && q === mem.sgQ && !mem.firstDone;   // d397: tucked in behind the boat it is going under — close is the point
      if (gapMin > (tsukeTgt ? 0.15 : sashiTgt ? SASHI_GAP.margin : margin)) continue;   // stays clear
      // d305 壁: not clear ahead of me and not just a boat I am running up behind → hold my line and my drive
      if (wallHold(b, q, priority, fwd)) {
        wallHeld = true;
        // (the ダンプ choice of the inside boat coming off a turn alongside stays as it was)
        if (lat >= 0 && nearMarkAt(b.x, b.y, 30) && fwd > -1.5 && !mem.dumpSeen.has(q) && trait.dump > 0) { mem.dumpSeen.add(q); if (simRandom() < trait.dump * 0.6) { mem.dumpT = 0.55; mem.dumpQ = q; } }
        continue;
      }
      const urg = clamp(1 - tc / 1.8, 0, 1) * (gapMin < 0 ? 1 : 1 - 0.5 * gapMin / margin);
      if(priority)threats.push({boat:fleet?.boats.find(r=>r.b===q)?.no??null,predictedGapM:gapMin,atSeconds:tc,clearanceM:margin});
      const cl = -rcx * fy + rcy * fx;                     // where it will be, across my bow
      // 側面を見せて回っている艇が優先: a boat already turning across in front of me (showing me its side) has the water;
      // running on straight-ish into it, I lift right off and steer for its stern. Only side-to-side contact is racing (ダンプ);
      // putting my bow into its side is not.
      const across = Math.abs(wrapRad(q.a - b.a));
      if (!priority && fwd > -1 && across > SIDE_ON.ang && Math.abs(q.yaw) > SIDE_ON.yaw && Math.abs(b.yaw) < Math.abs(q.yaw)) {
        const sx = q.x - Math.cos(q.a) * 3 - b.x, sy = q.y - Math.sin(q.a) * 3 - b.y;   // just behind its stern
        const sternSide = (-sx * fy + sy * fx) >= 0 ? 1 : -1;
        steerAdd += sternSide * (0.3 + 0.5 * urg);
        thrMul = Math.min(thrMul, 1 - SIDE_ON.cut * urg);
        if (urg > 0.4) mem.emergency = 0.5;
        giveWay = true;
        continue;
      }
      const sameWay = Math.abs(wrapRad(q.a - b.a)) < 0.8 && q.v > b.v - 6;
      if (fwd > 1.5 && sameWay && !priority) {
        // running up behind a boat going the same way (a 差し that couldn't get its bow in): it doesn't throw the rudder
        // over to get out. With water to the inside (回りしろ) it stays in on the inside line; without, it eases out a
        // little. The lever comes off only as much as it takes not to run into it.
        const room = insideRoom(b, others, q);
        steerAdd += room ? -0.12 * urg : (0.12 + 0.2 * urg);
        if (b.v > q.v - 1.5) thrMul = Math.min(thrMul, 1 - urg);
        if (gapMin < 0.2 && tc < 0.6) mem.emergency = 0.3;
      } else if (fwd > 1.5) {
        const side = Math.abs(cl) < 0.5 ? (inTurn ? 1 : (lat >= 0 ? -1 : 1)) : (cl >= 0 ? -1 : 1);
        steerAdd += side * (0.35 + 0.65 * urg);
        if (b.v > q.v - 1) thrMul = Math.min(thrMul, 1 - 0.95 * urg);
        if (urg > 0.5) mem.emergency = 0.4;
      } else if (ROAD_FIGHT.on && !priority && sameWay && !nearMarkAt(b.x, b.y, ROAD_FIGHT.markR) && q.cap <= 0) {
        // d188 (まえ: CPUs ran away from a bow coming alongside): on the straights (道中) side by side is racing — neither boat
        // lifts or steers off; each holds its line on full drive, and the bolder ones lean on the other (SHOVE decides who gives)
        const lean = ROAD_FIGHT.lean[trait.temper] ?? ROAD_FIGHT.lean.normal;
        if (gapMin > 0) steerAdd += Math.sign(lat || 1) * lean * (0.5 + 0.5 * urg);
      } else if (lat < 0) {
        // I'm the outside boat: open the gap and drop back
        steerAdd += (0.4 + 0.6 * urg) * Math.max(0.8, care);
        thrMul = Math.min(thrMul, 1 - CPU_TURN.outLift * urg);
      } else {
        // I'm the inside boat: keep my line and keep the drive on (I have the water); only if I'm sliding out into it,
        // lift a little to tighten up. Coming off a turn alongside, a rider with the stomach for it leans on it instead (ダンプ)
        steerAdd -= 0.2 * urg;
        thrMul = Math.min(thrMul, 1 - (b.vl > 0.5 ? 0.5 : 0.12) * urg);
        if (b.vl > 0.5) mem.tighten = 0.4;
        if (!priority && nearMarkAt(b.x, b.y, 30) && fwd > -1.5 && !mem.dumpSeen.has(q) && trait.dump > 0) {
          mem.dumpSeen.add(q);
          if (simRandom() < trait.dump * 0.6) { mem.dumpT = 0.55; mem.dumpQ = q; }
        }
      }
    }
    // near a turn mark there is no room inside: only dodge outward, otherwise lift off
    if (inTurn && steerAdd < 0 && !(mem.emergency > 0)) { thrMul = Math.min(thrMul, CPU_TURN.inDodgeThr); steerAdd = 0; }
    if (wallHeld) mem.wallT = 0.3;   // (for checks: it held its line against someone this moment)
    // d237: the wall — where it will be in a second, a boat closing on the bank turns off it (住之江: the stand side closes in toward 1M)
    { const p = { x: b.x + Math.cos(b.a) * b.v * WALL_AVOID.t, y: b.y + Math.sin(b.a) * b.v * WALL_AVOID.t }, g = wallGap(p.x, p.y);   // (straight on: cheap)
      if (g < WALL_AVOID.gap) { const away = p.y >= 0 ? -Math.PI / 2 : Math.PI / 2, s = Math.sign(Math.sin(away - b.a)) || -Math.sign(p.y || 1);
        steerAdd += s * WALL_AVOID.k * clamp((WALL_AVOID.gap - g) / WALL_AVOID.gap, 0, 1); } }
    return { steerAdd: clamp(steerAdd, -0.9, 0.9), thrMul, priority, threats, giveWay };
  }

  // Wake reading: ten times a second, try a few lines to either side and take the one
  // with the calmest water, paying a little for leaving the racing line.
  function planWake(b, env, dt) {
    mem.wakeT -= dt;
    mem.wakeOff += (mem.wakeOffT - mem.wakeOff) * (1 - Math.exp(-3 * dt));
    if (mem.wakeT > 0 || !env.wakes || !env.wakes.length) return;
    mem.wakeT = 0.1;
    const fx = Math.cos(b.a), fy = Math.sin(b.a), rx = -fy, ry = fx;
    const L1 = Math.max(6, b.v * 0.6), L2 = Math.max(10, b.v * 1.1);
    const nm = nearMarkAt(b.x, b.y, 26);
    let best = 0, bestC = Infinity;
    // on the straight: no line change that would kill the run — only a nudge either side of the line it is on
    const dirX = Math.cos(b.a) >= 0 ? 1 : -1, toMark = (dirX * MK - b.x) * dirX, straight = Math.abs(Math.cos(b.a)) > 0.9 && toMark > WAKE_PLAN.freeAt;   // heading down a straight, the next mark still well ahead
    // d253 (まえ: 2Mの引き波が残る場では、羽美はなおさら引き波の無い所を走る): prof.wakeAvoid weighs the wake more in the 2M rough zone
    const wk = prof.wakeAvoid ? 1 + (prof.wakeAvoid - 1) * (roughOf() ? roughAt(b.x, b.y) * 1.5 : 0) : 1;
    for (const off of WAKE_PLAN.offs) {
      if (straight && Math.abs(off - mem.wakeOffT) > WAKE_PLAN.nudge) continue;
      let c = wk * wakeAt(b.x + fx * L1 + rx * off * 0.6, b.y + fy * L1 + ry * off * 0.6, env.wakes, env.now, 0.35).w
            + wk * 0.8 * wakeAt(b.x + fx * L2 + rx * off, b.y + fy * L2 + ry * off, env.wakes, env.now, 0.6).w
            + Math.abs(off) * 0.04 + Math.abs(off - mem.wakeOffT) * 0.02;
      if (off < 0 && nm) c += 1;            // no going inside at the mark
      if (off === 0) mem.wakeAhead = c;
      if (c < bestC) { bestC = c; best = off; }
    }
    mem.wakeOffT = best;
    // can't get round it: brace for the hit
    if (bestC > 0.35 * wk) mem.brace = 0.5;
  }

  // ダンプ: in a turn, when a boat draws alongside on my outside, lean out and shove it wide.
  // Decided once per boat per turn; how often depends on temperament.
  function considerDump(b, others, dt) {
    mem.dumpT = Math.max(0, mem.dumpT - dt);
    if (!nearMarkAt(b.x, b.y, 30)) { mem.dumpSeen.clear(); return; }
    if (mem.dumpT > 0 || !others || !(trait.dump > 0) || b.v < 8) return;
    const fx = Math.cos(b.a), fy = Math.sin(b.a);
    for (const q of others) {
      if (q === b || q.cap > 0 || mem.dumpSeen.has(q)) continue;
      const dx = q.x - b.x, dy = q.y - b.y;
      const fwd = dx * fx + dy * fy, lat = -dx * fy + dy * fx;
      if (lat > 1.2 && lat < 4.5 && fwd > -3 && fwd < 2.5 && q.v > 8) {
        mem.dumpSeen.add(q);
        if (simRandom() < trait.dump) { mem.dumpT = 0.55; mem.dumpQ = q; return; }
      }
    }
  }

  // env = { now, clockZero (null once racing), laneY, others: boat states, wakes: other boats' trails,
  //         cruise: { ahead } once past the finish }
  function drive(b, env, dt) {
    if(lab.active)mem.labTrace={mode:env.retire?'retire':env.caution?'caution':env.cruise?'cruise':env.clockZero!=null?'start':'racing'};
    let thrT, steerT, rollT = 0, pitchT = 0;
    const k = 1 - Math.exp(-prof.react * dt);
    mem.emergency = Math.max(0, mem.emergency - dt);
    mem.brace = Math.max(0, mem.brace - dt);
    mem.tighten = Math.max(0, (mem.tighten || 0) - dt);
    const av = avoid(b, env.others);
    mem.av = av;
    o.ev = null;
    b.gripBoost = mem.push && mem.push.ok ? 1.35 : 1;
    b.gripSkill = (prof.grip ?? 1) * (trait.affGrip || 1) * (HAYAMI.on && prof.hayami ? HAYAMI.grip : 1);   // d438 速水: ターンマークの帝王
    b.hazMul = prof.hazMul ?? (RISK[prof.name] || RISK.B1).hit;
    b.pushing = !!mem.push;
    b.commitTurn = !!(mem.commit || mem.follow || mem.kabe);   // others read this: a boat going round flat out

    if (env.retire) {
      // フライング返還: past 1M, peel off to the outside edge and park against it
      const edge = wallGap(b.x, b.y) < 7;
      const [tx, ty] = edge ? [b.x - 5, backY(b.x - 5) - 10] : [b.x - 40, backY(b.x - 40) + 3];
      const err = wrapRad(Math.atan2(ty - b.y, tx - b.x) - b.a);
      steerT = clamp(err * 2 + av.steerAdd * 0.5);
      thrT = edge ? 0 : 0.2;
      o.thr += (thrT - o.thr) * (1 - Math.exp(-3 * dt));
    } else if (env.caution) {
      // 事故後: near the wreck (and everywhere once the order is fixed) no overtaking — slow right down, pass it on the outside
      // d169 (まえ: with two wrecks it cleared one and hit the other — the old 30 m cap ran the circle over a wreck lying
      // 30 m out): every wreck near a mark rules out a band clear m either side of its distance from the mark. The circle
      // takes the smallest radius outside all the bands (outside the wrecks); a wreck too far out to go round, it passes inside.
      const base = prof.line + 4, bands = [];
      for (const w of env.caution.wrecks) {
        const mk = COURSE.marks.reduce((m, c) => Math.hypot(w.x - c.x, w.y - c.y) < Math.hypot(w.x - m.x, w.y - m.y) ? c : m);
        const dw = Math.hypot(w.x - mk.x, w.y - mk.y);
        if (dw < CAUTION_TURN.reach) bands.push([dw - CAUTION_TURN.clear, dw + CAUTION_TURN.clear]);
      }
      const shift = out => { let R = base; for (let moved = true; moved;) { moved = false; for (const [lo, hi] of bands) if (R > lo && R < hi) { R = out ? hi : lo; moved = true; } } return R; };
      let R = shift(true);
      if (R > CAUTION_TURN.maxR) R = Math.max(CAUTION_TURN.minR, shift(false));   // no room outside: squeeze inside the wrecks
      const s = loopS(R, b.x, b.y);
      let [tx, ty] = aimOnLine(b, R, s, 10 + b.v * 0.5);
      let nearWreck = Infinity;
      for (const w of env.caution.wrecks) {
        const d = Math.hypot(w.x - b.x, w.y - b.y);
        nearWreck = Math.min(nearWreck, d);
        if (Math.abs(w.x) < MK && Math.sign(w.y) === Math.sign(b.y)) {
          const cd = b.y > 0 ? 1 : -1, along = (w.x - b.x) * cd;
          if (along > -10 && along < 70) {
            let wy = w.y + Math.sign(w.y || 1) * 9;              // 9 m outside the wreck
            if (wallGap(w.x, wy) < 5) wy = w.y - Math.sign(w.y || 1) * 9;
            if (Math.abs(ty) < Math.abs(wy) || Math.abs(wy) < Math.abs(w.y)) ty = wy;
          }
        }
      }
      const err = wrapRad(Math.atan2(ty - b.y, tx - b.x) - b.a);
      steerT = clamp(err * 2 + av.steerAdd * 0.6);
      let vT = clamp(CAUTION_V.near + (nearWreck - 30) * CAUTION_V.k, CAUTION_V.near - 1, CAUTION_V.far);   // 徐行 only near the wreck
      { const ti = turnInfo(R, s); vT = Math.min(vT, CAUTION_V.turn + (ti.inTurn ? 0 : ti.toTurn * CAUTION_V.turnK)); }   // d157: the boat slides now — come off the lever for the turn
      const q = env.caution.ahead;
      if (q) {
        const gap = Math.hypot(q.x - b.x, q.y - b.y);
        if (gap < 25) vT = Math.min(vT, q.v - (25 - gap) * 0.4);
        if (gap < 12) vT = Math.min(vT, q.v);
        if (gap < 6) vT = Math.min(vT, 3);
      }
      thrT = clamp(0.3 + (vT - b.v) * 0.3, 0, 1);
      // 追い抜き禁止: right behind (or alongside) the boat that goes first — lever off and sit up, let it go
      mem.cauYield = !!(q && Math.hypot(q.x - b.x, q.y - b.y) < CAUTION_ZONE.yield && b.v > q.v - 2);
      if (mem.cauYield) { thrT = 0; pitchT = -1; mem.cauYieldAt = time; }
      rollT = turnInfo(R, s).inTurn ? -0.4 : 0;
      o.thr += (thrT - o.thr) * (1 - Math.exp(-4 * dt));
    } else if (env.cruise) {
      // after the finish: ease off and run round wide in finishing order
      const R = 27;
      const s = loopS(R, b.x, b.y);
      const [tx, ty] = aimOnLine(b, R, s, 8 + b.v * 0.5);
      const err = wrapRad(Math.atan2(ty - b.y, tx - b.x) - b.a);
      steerT = clamp(err * 2 + av.steerAdd * 0.6);
      let vT = 8.5;
      const q = env.cruise.ahead;
      if (q) { const gap = Math.hypot(q.x - b.x, q.y - b.y); if (gap < 20) vT = Math.min(vT, q.v - (20 - gap) * 0.3); }
      thrT = clamp(0.3 + (vT - b.v) * 0.25, 0, 1) * av.thrMul;
      rollT = turnInfo(R, s).inTurn ? -0.25 : 0;
      o.thr += (thrT - o.thr) * (1 - Math.exp(-3 * dt));
    } else if (env.clockZero != null) {
      // flying start: idle along the waiting lane, open up when the timing works out
      const d = toSlit(boatBow(b)), rem = env.clockZero - env.now;
      const tFull = timeToLine(Math.max(0, d), b.v, prof.cruise, true, b);   // its own motor's pull, as the rider knows it
      // it goes by its own read of the clock, which is off by stErr
      // lever lag makes it arrive a touch late; from a standstill (待機水面で止まっていた) the hull has to climb onto the plane too
      let aim = rem + mem.stErr + mem.stTarget - (humpOn() ? 0.03 : 0.05) - (!trait.slow && b.v < 3 ? START_REST : 0);
      // d206 ゆるやかな起こし (prof.softGo, 羽美): open the lever part-way a little before the real 起こし and get the bow
      // ahead of the boat inside before it opens, so its wake never lands on a high-tilt hull still climbing onto the plane;
      // then go full on the clock so the slit comes at (nearly) full speed. Missed if the inside boat has already gone.
      const sg = prof.softGo;
      if (sg && !trait.slow && !mem.misread && !mem.go && !mem.soft && !mem.softNo && aim - tFull < sg.lead) {
        if (env.innerGo) mem.softNo = true;
        else { mem.soft = true; const wv = waterEnv && waterEnv.wave || 0; if (wv > sg.calm) mem.stErr += Math.abs(gauss()) * sg.roughSd * (wv - sg.calm); }
      }
      if (mem.soft) aim += sg.stAdj;   // already moving: the full run from here reads a touch long
      if (!mem.go && tFull >= aim) mem.go = true;
      if (mem.go && tFull < aim - 0.35) mem.go = false;  // would jump the clock: back off
      // 放る: close to the line the clock reads true — if flat out from here would be a certain フライング,
      // throw the lever off and let it coast until it's safe, then open up again
      const stNow = tFull - rem;
      if (mem.go && !mem.misread && mem.houSure && tFull < 1.8 && stNow < HOU_AT) { mem.hou = true; mem.houed = true; }
      if (mem.hou && stNow > HOU_AT + 0.03) mem.hou = false;
      thrT = mem.go && !mem.hou ? 1 : 0;
      // d403 アジャスト (prof.softGo, 羽美): her run-up is the longest of the six, so a small misreading of the water grows into a
      // フライング by the line (d399's hump made the run longer still) — while there is time she eases the lever a little when
      // she sees she is early, and is flat out again for the last 1.2 s (スリットはほぼ全速)
      if (sg && mem.go && !mem.hou && rem > SOFT_EASE.until && aim - tFull > SOFT_EASE.from) thrT = clamp(1 - (aim - tFull - SOFT_EASE.from) * SOFT_EASE.k, SOFT_EASE.min, 1);
      // d405: and right at the line, if she can see she would cross before the clock, a touch off the lever (not a full 放る)
      else if (sg && mem.go && !mem.hou && !mem.misread && rem <= SOFT_EASE.until && tFull - rem < SOFT_EASE.floor) thrT = SOFT_EASE.last;
      if (mem.soft && !mem.go && !mem.hou) {
        const lead = env.inner ? boatBow(b).x - boatBow(env.inner).x : 99;
        thrT = lead >= sg.ahead && !env.innerGo ? sg.hold : sg.thr;
      }
      const err = wrapRad(Math.atan2(laneYAt(env.laneY, b.x + 25) - b.y, 25) - b.a);   // d235: a course runs square to the leaning start line
      // 起こしたらスリットまでは真っ直ぐ: 舵も体の左右の傾きも入れない
      if (!mem.go) steerT = clamp(err * 2.2 + av.steerAdd * 0.3);
      else {
        // straight on, a touch of rudder only to hold the heading; a boat that is clear ahead of the boat inside it
        // (not even overlapping) near the slit may already edge in toward it (スリット前の絞り)
        let want = laneA();
        const q = env.inner;
        if (q && b.x > -60 && b.y - q.y > SQUEEZE.gap + 1.5 && clearAhead(b, q)) {
          if (mem.preSq == null) mem.preSq = simRandom() < ((trait.kado ? SQUEEZE.p.kado : SQUEEZE.p[trait.course] ?? 0) * 0.6 * Math.min(1.3, trait.pushMul ?? 1));
          if (mem.preSq) { want = laneA() - 0.05; mem.preSqOn = true; }
        }
        // d403: in a strong cross wind it holds its lane (a little bow into the wind) — the side push (d398) otherwise carried the outside boats to the edge of the course before the slit
        const sw = waterEnv ? Math.abs(waterEnv.wy || 0) : 0, swK = clamp((sw - 3) / 3, 0, 1);
        if (swK > 0 && !mem.preSqOn) want += swK * clamp((laneYAt(env.laneY, b.x) - b.y) * 0.03, -0.08, 0.08);
        steerT = clamp((want - wrapRad(b.a)) * 2, -PRE_SLIT.steer * (1 + swK), PRE_SLIT.steer * (1 + swK));
      }
      pitchT = mem.go ? prof.cruise : 0;   // 起こしたらすぐ伏せる（timeToLine と同じ前提で読む）
      o.thr += (thrT - o.thr) * (1 - Math.exp(-12 * dt));
    } else {
      if (!mem.firstDone && b.y < -4 && b.x < MK - 5) mem.firstDone = true;
      const first = !mem.firstDone && env.laneY != null;
      let R = prof.line + (first ? 0 : (trait.lineOff || 0)), tThr = prof.turnThr, late = prof.leanLate, pre = prof.preLean ?? 4;
      // ツケマイ: on the run to 1M, a まくり boat whose bow is level with (or just ahead of) the boat
      // directly inside it turns tight on that boat's side instead of going round wide, so its wake
      // lands on the inside boat. Decided once on the approach and kept through the turn.
      const courseCpu=trait.cpuMode===COURSE_CPU.version;
      mem.uk = prof.ueda && first ? uedaLane(b, env, mem, trait) : null;
      let tactic = trait.tactic;
      // 2コース・3コース read the run-in to 1M (60 m out) and pick a plan:
      //   握る   got the jump on the boat inside (better start and the bow in front) → grip and go over it
      //   壁     the boat outside is coming with a まくり → hold speed and line, and shut it out
      //   差し   otherwise: 勝ちにいく差し (drop late and light, cut in tight, grip early) or
      //          着を取る差し (drop early and deep, a safer line behind, no gambles) — by class and temper
      if (!courseCpu && first && (trait.course === 2 || trait.course === 3) && !trait.kado && env.inner) {
        if (mem.planDecided) tactic = mem.plan;
        else if (b.x > MK - 60) {
          mem.planDecided = true;
          const aggr = trait.pushMul ?? 1;
          const innerAhead = env.inner.x - b.x;                 // + = the inside boat is in front
          const outerComing = env.outer && env.outer.x - b.x > -3 && (env.outerPlan === 'makuri' || env.outerPlan === 'tsuke');
          let plan = tactic;
          if (mem.squeeze) plan = 'makuri';   // it squeezed the inside: now go over the top
          else if (mem.kuWon) plan = 'makuri';   // d245: stopped the カド — now its own まくり
          else if (innerAhead < -2.5 && env.stAdv > 0.05 && simRandom() < 0.55 * aggr) plan = 'makuri';
          // d484 (まえ 2026-12-25 上田: 着を確実に稼ぐ、甲斐のためなら壁になる): 内に甲斐がいて外からまくりが来たら ほぼ必ず壁、ふだんも壁になりやすい
          else if (outerComing && prof.ueda && env.inner && env.inner.prof && env.inner.prof.kai && simRandom() < UEDA_PLAY.wallKai) plan = 'wall';
          else if (outerComing && simRandom() < (prof.ueda ? UEDA_PLAY.wall : 0.35)) plan = 'wall';
          else if (plan === 'sashi' && prof.ueda) plan = simRandom() < UEDA_PLAY.sashiWin ? 'sashiWin' : 'sashiPlace';   // 着取りの差しが多い
          else if (plan === 'sashi') {
            const pWin = ({ TOP: 0.75, A1: 0.65, A2: 0.55, B1: 0.4, B2: 0.3 }[prof.name] ?? 0.45) + (aggr > 1.2 ? 0.15 : aggr < 0.8 ? -0.15 : 0);
            plan = simRandom() < pWin ? 'sashiWin' : 'sashiPlace';
          }
          mem.plan = plan; tactic = plan;
        }
      }
      if (!courseCpu && first && tactic === 'makuri' && !trait.kado && !mem.squeeze && env.others) {
        if (mem.tsukeDecided) tactic = mem.tacticNow;
        else if (b.x > MK - 55) {
          mem.tsukeDecided = true;
          const fx = Math.cos(b.a), fy = Math.sin(b.a);
          let tgt = null, bestL = 99, tf = 0;
          for (const q of env.others) {
            if (q === b) continue;
            const dx = q.x - b.x, dy = q.y - b.y, f = dx * fx + dy * fy, l = -dx * fy + dy * fx;
            if (l < -1 && l > -12 && Math.abs(f) < 10 && -l < bestL) { bestL = -l; tgt = q; tf = f; }
          }
          if (tgt && tf < 1.5 && tf > -6 && simRandom() < (trait.tsuke ?? 0.5)) { tactic = 'tsuke'; mem.tsukeQ = tgt; }
        }
      }
      // まくり見切り: just before 1M, a まくり that hasn't got clear of the boats inside (about a length in front)
      // doesn't force it over the top of them — it switches to まくり差し (if it is close enough and has the nerve) or drops in behind
      if (!courseCpu && first && env.others && !mem.squeeze) {
        if (mem.makuriAbort) tactic = mem.makuriAbort;
        else if (tactic === 'makuri' && b.x > MK - MAKURI_CHECK.at) {
          mem.makuriAbort = null;
          let lead = Infinity;
          for (const q of env.others) { if (q === b || q.cap > 0 || q.y < 0 || q.y >= b.y - 0.5) continue; lead = Math.min(lead, b.x - q.x); }
          if (lead < MAKURI_CHECK.lead) {
            const aggr = trait.pushMul ?? 1;
            mem.makuriAbort = lead > -MAKURI_CHECK.behind && simRandom() < MAKURI_CHECK.pMs * aggr ? 'makurisashi' : 'sashiPlace';
            tactic = mem.makuriAbort;
          } else mem.makuriAbort = 'makuri';
        }
      }
      if(courseCpu&&first){
        tactic=cpuChooseFirstMark(b,env,trait,mem);
        if(trait.preferredTactic&&trait.preferredTactic!=='auto')tactic=trait.preferredTactic;
      }
      // d480 (まえ 2026-12-25) 夏水は差しが得意: 2・3コースは差し、4コースより外は まくりを まくり差しに（1レースに1度決める）
      if (first && (prof.natsu || prof.sashiP) && (trait.course ?? 1) > 1) { if (mem.natsuSashi == null) mem.natsuSashi = simRandom() < (prof.sashiP ?? NATSU_SASHI.p);
        if (mem.natsuSashi) tactic = trait.course <= 3 ? 'sashi' : tactic === 'makuri' ? 'makurisashi' : tactic; }
      // d438 速水: 2・3コースは差し、外からは まくらずに まくり差し（内を突く）
      if (first && HAYAMI.on && prof.hayami && (trait.course ?? 1) > 1) tactic = trait.course <= 3 ? 'sashiWin' : /sashi/i.test(tactic) ? tactic : 'makurisashi';
      const mzMs = MITSUKI_MS.on && prof.mitsuki && first && (trait.course ?? 1) > 1 && !lab.active;
      if (mzMs) {   // d494 瑞月: まくり切れるなら今までどおり全速、切れないなら割って入る（ターン手前で決めたら変えない）
        if (!(mem.mzCut && b.x > MK - 45)) mem.mzCut = !(env.others || []).every(q => q === b || q.cap > 0 || q.y < 0 || q.y >= b.y - 0.5 || b.x - q.x > MITSUKI_MS.over);
        if (mem.mzCut) tactic = trait.course === 2 ? 'sashiWin' : 'makurisashi';
      }
      if(lab.active){
        const autoCandidate=tactic,forced=env.labDirective?.tactic;
        if(first && forced && forced!=='auto'){
          tactic=forced;
          if(tactic==='tsuke'){
            mem.tsukeQ=env.inner||null;
            if(!mem.tsukeQ)tactic='makuri';
          }
        }
        Object.assign(mem.labTrace,{autoCandidate,requestedTactic:forced||'auto',chosenTactic:first?tactic:'normalLap',forcedTactic:!!(first&&forced&&forced!=='auto'),fallback:forced==='tsuke'&&!env.inner?'noInnerBoat:makuri':null});
      }
      if(courseCpu&&first&&mem.cpuAppliedTactic!==tactic){mem.sashiDrop=false;mem.nigeDrop=false;mem.cpuAppliedTactic=tactic;mem.cpuThreaded=false;mem.cpuSlotGap=null;}
      if (first) mem.tacticNow = tactic;
      if(lab.active&&courseCpu&&first)mem.labTrace.courseDecision={...mem.cpuDecision,actualTactic:tactic,forced:!!(trait.preferredTactic&&trait.preferredTactic!=='auto'||env.labDirective?.tactic&&env.labDirective.tactic!=='auto')};
      // how close to the buoy the apex runs (A1 nearly scrapes it)
      let gap = (prof.gap ?? 5) + (first ? 0 : (trait.lineOff || 0) * 0.5);
      if (!first && LEAD_SAFE.on && prof.kinen && !env.battle && !prof.sweep && sweepLeading(b, LEAD_SAFE)) gap += LEAD_SAFE.gap;   // d424: 記念 out in front and clear — more room off the buoy (the other classes already leave it)
      // 逃げ: hug the mark and turn first
      if (first && tactic === 'nige') {
        R = Math.max(8, prof.line - 3.5); pre += 2; gap -= 0.5;
        // 流れる: decided once on the run-in — a 逃げ that swings wide off the buoy leaves the door open for the 差し
        if (mem.nagare == null && b.x > MK - 40 && env.others) {
          const outerAlong = env.others.some(q => q !== b && q.cap <= 0 && q.y > b.y && q.y - b.y < 9 && q.x - b.x > -3);   // (lanes are 7 m apart)
          const p = (NIGE_NAGARE.p[prof.name] ?? 0.25) + (waterEnv ? NIGE_NAGARE.tail * clamp(waterEnv.wx, 0, 8) / 4 : 0) + (outerAlong ? NIGE_NAGARE.press : 0) + (env.others.some(q => q !== b && q.cap <= 0 && q.y > b.y && q.y - b.y < 16 && q.x - b.x > 2) ? NIGE_NAGARE.late : 0);   // an outside boat already in front (beaten at the start)
          mem.nagare = simRandom() < p;
        }
        if (mem.nagare) { R += NIGE_NAGARE.R; gap += NIGE_NAGARE.gap; }
        // d246 (まえ): 外からまくりが来たら1号艇は応じる — 少し膨らんで速く回り、まくらせない（そのかわりインが少しあく＝2号艇の差し場）。
        // 来なければ今どおりインを締めて回る
        if (NIGE_GUARD.on && mem.guard == null && b.x > MK - NIGE_GUARD.at && env.competitors) {
          mem.guard = env.competitors.some(q => q.b !== b && !q.dq && q.b.cap <= 0 && q.trait.course >= 2 && (q.drv.mem.commit || q.drv.mem.squeeze) && q.b.x - b.x > -NIGE_GUARD.behind && q.b.y - b.y < NIGE_GUARD.lat);
        }
        b.guard = !!mem.guard && !mem.firstDone;
        if (mem.guard) { R += NIGE_GUARD.R; gap += NIGE_GUARD.gap; }
        // coming in hot off a 100 m run-up: blip the lever down just before the mark so it can turn tight
        // and shut the door on the 差し, then grip again as soon as it's pointing round
        const tiN = turnInfo(R, loopS(R, b.x, b.y, gap), gap);
        if (!tiN.inTurn && tiN.toTurn < NIGE_DROP.at && !mem.guard) mem.nigeDrop = true;   // (応じる時は落とさず速く回る)
        if (tiN.inTurn && (Math.PI * R - tiN.left) > Math.PI * R * NIGE_DROP.regrip) mem.nigeDrop = false;
      }
      // 差し: lift off a touch, let the inside boats turn, then cut underneath them
      const isSashi = tactic === 'sashi' || tactic === 'sashiWin' || tactic === 'sashiPlace';
      if (first && isSashi) {
        // 差し構え: drop the lever on the run-in so the inside boat turns first and the outside boats can
        // go over the top, then grip again part-way round and cut in underneath.
        // 勝ちにいく差し drops late and light and grips early, tight to the buoy; 着を取る差し drops early
        // and deep, grips later and runs a safer line a little wider.
        const k = SASHI[tactic === 'sashiPlace' ? 'place' : 'win'];
        R = Math.max(8.5, prof.line - k.rCut); late += k.late; gap += k.gapAdd;
        // d246: 1号艇が外のまくりに応じて膨らんだ → その内側（ふところ）へ小さく差し込む
        if (NIGE_GUARD.on && trait.course === 2 && env.inner && env.inner.guard) { R = Math.max(8.5, prof.line - NIGE_GUARD.sashiCut); gap = Math.min(gap, (prof.gap ?? 5)); late = Math.max(0, late - k.late); }
        // d243 (まえ: 2コースは普通は差しにいく — 少し前に出ていても1コースに先に回らせる): the 1コース boat close beside/behind
        // (not 2艇身 back) → the 2 drops earlier and deeper and turns in later, behind it
        const yq = trait.course === SASHI_YIELD.course && env.others ? env.others.find(q => q !== b && !(q.cap > 0) && q.y < b.y && b.y - q.y < SASHI_YIELD.lat && b.x - q.x < SASHI_YIELD.clear && b.x - q.x > -SASHI_YIELD.ahead) : null;
        if (yq && !mem.sashiYield && b.x > MK - 60 && b.x < MK) mem.sashiYield = true;
        const yk = mem.sashiYield && !mem.firstDone;
        if (yk) late += SASHI_YIELD.late;
        const hyS = HAYAMI.on && prof.hayami;   // d438 速水 / d440 from まえ's logs: lever off only right at the mark, back on early
        const tiA = turnInfo(R, loopS(R, b.x, b.y, gap), gap);
        if (!tiA.inTurn && tiA.toTurn < (hyS ? HAYAMI.dropAt : k.dropAt + (yk ? SASHI_YIELD.dropAdd : 0))) mem.sashiDrop = true;
        if (tiA.inTurn && (Math.PI * R - tiA.left) > Math.PI * R * (hyS ? HAYAMI.regrip : k.regrip)) mem.sashiDrop = false;
        mem.sashiLever = (hyS ? HAYAMI.lever : k.lever) - (yk && !hyS ? SASHI_YIELD.leverCut : 0);
        tThr = mem.sashiDrop ? (hyS ? HAYAMI.lever : k.lever) : 1;
        // d397 間を取る: the 差し needs the boat it goes under a clear length ahead BEFORE the mark — made on the run-in with the lever
        mem.sgThr = 1;
        if (SASHI_GAP.on && b.y > 0 && b.x > MK - SASHI_GAP.from && b.x < MK + SASHI_GAP.to && env.others) {
          let q = null;
          for (const o of env.others) { if (o === b || o.cap > 0 || o.y <= 0 || o.y >= b.y - 0.5 || b.y - o.y > SASHI_GAP.lat) continue; if (o.x - b.x > -SASHI_GAP.back && (!q || o.x < q.x)) q = o; }
          if (q) mem.sgQ = q;
          if (q) { const err = (hyS ? HAYAMI.G : SASHI_GAP.G) - (q.x - b.x) + SASHI_GAP.kv * Math.max(0, b.v - q.v); if (err > 0) mem.sgThr = clamp(1 - err * SASHI_GAP.k, hyS ? HAYAMI.gMin : b.x > MK - SASHI_GAP.lateAt ? SASHI_GAP.lateMin : SASHI_GAP.min, 1); }
        }
      }
      // 壁: stay on the gas and turn just outside the boat inside, so the まくり from outside can't get over
      // まくり・壁 don't aim at the buoy: they aim at the boat inside (the one they are going over / shutting out)
      // and run just outside its line — the turn is taken round that boat, not round the mark
      const tgt = first && (tactic === 'wall' || tactic === 'makuri') ? innerTarget(b, env) : null;
      const tgtGap = q => { const mk = COURSE.marks[0]; return q.x < mk.x ? Math.abs(q.y - mk.y) : Math.hypot(q.x - mk.x, q.y - mk.y); };   // running in: how far off the buoy's line it is; going round: its radius
      if (first && tactic === 'wall') { R = prof.line; gap = tgt ? clamp(tgtGap(tgt) + MAKURI_LINE.wall, prof.gap ?? 5, R) : Math.max(gap, (prof.gap ?? 5) + 4); tThr = 1; }
      // まくり: carry full speed and go over the top of the boats inside — just outside their line, not a wide sweep
      if (first && tactic === 'makuri') {
        R = prof.line + 1.5 + (trait.course - 2) * 1.0; tThr = 1; pre += 5;
        if (tgt) { const off = MAKURI_LINE.off - (MAKURI_LINE.off - MAKURI_LINE.offAhead) * clamp((b.x - tgt.x) / 3, 0, 1); gap = clamp(tgtGap(tgt) + off, (prof.gap ?? 5) + 1, MAKURI_LINE.maxGap); R = Math.max(R, gap); }   // the further in front, the closer over its bow
        else gap = Math.min(R, gap + 2 + trait.course * 0.5);
        mem.makuriTgt = tgt;
      }
      if(first&&tactic==='makurisashi'){R=Math.max(prof.line,21);gap=Math.max(gap,9);pre+=3;tThr=.92;}
      // d397 まくり差し: over the boats it has beaten, then one cut in behind the boats in front — the same late cut as the 差し
      if (first && tactic === 'makurisashi' && SASHI_ARC.ms) {
        mem.sgThr = 1; mem.msBlocked = false; mem.msClear = true; mem.msInY = 0; mem.msNeed = MS_GAP.G;
        if (b.y > 0 && b.x > MK - MS_GAP.from && b.x < MK + MS_GAP.to && env.others) {
          let q = null;
          for (const o of env.others) {
            if (o === b || o.cap > 0 || o.y <= 0 || o.y >= b.y - 0.5) continue;
            const d = o.x - b.x;
            const need = Math.max(MS_GAP.minLead, SASHI_ARC.clear - MS_GAP.latK * Math.max(0, b.y - o.y - 4));   // the further out it starts, the less lead the boat in front needs: it is gone by the time the bow gets there
            if (d > -1) { if (!q || o.x < q.x) { q = o; mem.msNeed = need; } if (!(d >= need || wrapRad(o.a) < -0.6 && d > 1.5)) mem.msClear = false; mem.msInY = Math.max(mem.msInY, o.y); }
            else if (d > -MS_GAP.ahead) mem.msBlocked = true;   // not clear in front of it yet: no turning in across its bow
          }
          mem.sgQ = q;
          if (q && b.x > MK - MS_GAP.liftAt) { const err = mem.msNeed + 0.5 - (q.x - b.x) + MS_GAP.kv * Math.max(0, b.v - q.v); if (err > 0) mem.sgThr = clamp(1 - err * MS_GAP.k, MS_GAP.min, 1); }
        }
      }
      // ツケマイ: ride 3 m outside the target's line, flat out, leaning in early and hard
      if (first && tactic === 'tsuke' && mem.tsukeQ && !mem.turnRole) {
        const q = mem.tsukeQ, mk = COURSE.marks[0], dq = Math.hypot(q.x - mk.x, q.y - mk.y);
        gap = clamp((dq < 30 ? dq : Math.abs(q.y)) + 3, prof.gap ?? 5, 26);
        tThr = 1; pre += 6; late = 0;
      }
      // 1Mの回り順: whoever turns first owns the buoy. Everyone else reads the boat just in front of them:
      //   an outside boat in front (crossing to the buoy) → lift and let it go, then turn tight behind it
      //   an inside boat in front, with water between it and the buoy → 差し through that gap
      //   an inside boat in front, no water inside → go round the outside of it (まくり), on the gas
      // Priorities: no contact, keep the speed, a clean exit — not scraping the buoy for its own sake.
      // Every turn, both marks: the back straight into 2M is the home straight into 1M turned round (x, y → −x, −y),
      // so the same reading works on mirrored positions.
      const tSide = b.y > 0 ? 1 : -1, tb = tSide > 0 ? b : mirrorBoat(b);
      if (env.others && !env.caution && !env.cruise && tb.y > 0 && tb.x > MK - TURN_ORDER.zone) {
        const tr0 = turnInfo(R, loopS(R, b.x, b.y, gap), gap);
        const tEnv = tSide > 0 ? env : { others: env.others.map(mirrorBoat) };
        // each rider's way of taking this turn, decided once as it comes into the zone (see TURN_STYLE)
        if (!mem.turnStyle) mem.turnStyle = first && (mem.commit || mem.kabe) ? 'commit' : first && mem.follow ? 'follow' : turnStyleOf(tb, tEnv, trait, prof, first);
        if (!tr0.inTurn || !mem.turnRole || mem.turnRole.role === 'wait') {
          const r0 = turnRoleOf(tb, tEnv, mem.turnStyle);
          if (r0.q) r0.q = r0.q.src || r0.q;
          if (r0.yieldTo) r0.yieldTo = r0.yieldTo.src || r0.yieldTo;
          r0.side = tSide; mem.turnRole = r0;
        } else {
          // the line is set once it is turning, but a boat that has since got clear in front still gets let through
          const r1 = turnRoleOf(tb, tEnv, mem.turnStyle);
          if (r1.yieldTo && !mem.turnRole.yieldTo) mem.turnRole.yieldTo = r1.yieldTo.src || r1.yieldTo;
        }
        const ro = mem.turnRole, offMark = (prof.gap ?? 5) + TURN_ORDER.others;   // only the first one round scrapes the buoy
        if (ro.role === 'mark' && !ro.yieldTo) { R = first && (tactic === 'makuri' || tactic === 'tsuke') ? Math.max(9, prof.line + TURN_ORDER.swellOut * 0.5) : Math.min(R, Math.max(prof.line, 9)); gap = Math.min(gap, prof.gap ?? 5); }   // a まくり round first still goes in flat out and swings a little
        else if (ro.role === 'mark') { R = Math.max(9, prof.line - 1); gap = Math.max(gap, offMark - 1); }   // let the outside boat go, then turn in behind it
        else if (ro.role === 'sashi') { R = Math.max(8.5, prof.line - (ro.between ? 0 : 2) - (HAYAMI.on && prof.hayami ? HAYAMI.sashiR : 0)); gap = clamp(ro.gapT ?? ro.room - TURN_ORDER.sashiIn, ro.forced ? 3.5 : TURN_ORDER.sashiMin, Math.max(R, ro.gapT ?? 0)); R = Math.max(R, gap); }
        else if (ro.role === 'wait') { gap = clamp(Math.max(gap, offMark + TURN_ORDER.outOff, gapOffMark(tb)), 0, 30); R = Math.max(R, gap); }   // hold off: keep my line (no turning in) while the inside sorts itself out
        else if (ro.role === 'waitIn') { R = Math.max(8.5, prof.line - 2.5); gap = Math.max(prof.gap ?? 5, 3) + 1; }   // then 最内差し: tight, behind the pack that has swung out
        else if (ro.role === 'out' || ro.role === 'wide') {
          const off = ro.role === 'wide' ? TURN_ORDER.wideOff : ro.over ? TURN_ORDER.overOff : TURN_ORDER.outOff;
          gap = clamp((ro.q ? ro.qGap : offMark) + off, ro.over ? (prof.gap ?? 5) : offMark, 28); R = Math.max(R, prof.line + (ro.role === 'wide' ? TURN_ORDER.swellWide : ro.over ? TURN_ORDER.swellOver : TURN_ORDER.swellOut), gap); tThr = 1;   // flat out round the outside: a bigger circle — it swings out, and that opens the inside for the 差し
        }
        if (ro.role !== 'mark' && ro.role !== 'sashi' && ro.role !== 'waitIn' && !ro.over) gap = Math.max(gap, offMark);
        // going round the outside of a boat that is right alongside and hasn't started turning yet: don't turn in on it — hold the line until it does
        if ((ro.role === 'out' || ro.role === 'wide') && ro.q && ro.q.cap <= 0) {
          const tq = tSide > 0 ? ro.q : mirrorBoat(ro.q), qHead = wrapRad(tq.a);
          if (qHead > -TURN_ORDER.startedA && Math.abs(tq.x - tb.x) < TURN_ORDER.alongX) { gap = Math.max(gap, gapOffMark(tb) + 1.5); R = Math.max(R, gap); }
        }
      } else if (!(tb.y > 0 && tb.x > MK - TURN_ORDER.zone)) { mem.turnRole = null; mem.turnStyle = null; }
      // 勝負どころ: going into a turn in a close fight (never when comfortably clear), sometimes go for it.
      // Whether it comes off is decided by class up front; the physics then plays it out.
      {
        const t0 = turnInfo(R, loopS(R, b.x, b.y, gap), gap);
        // 舳先がかかる: going into a turn, a boat on my inside whose bow is past my stern has the 差し — even a few cm in.
        //   still behind me (no overlap) → 差させない: shut the door, run tighter to the buoy
        // d172 (まえ): once it is in, the turn is a game of who moves first (HESAKI_PLAY). Decided once per turn, per rival:
        //   the outside boat — 先に回る (turn in first and leave the inside nowhere to go; the deeper the bow is in, the less
        //     it can), or let the inside go round first and then 差す behind it / まくる over it
        //   the inside boat — 先マイ (move early and turn first) or けん制 (hold the outside boat off: turn later, push it wide);
        //     an outside boat already turning in first over a shallow bow → lift and 差す behind it
        // Side-to-side contact in all this is racing (CONTACT_RULE) unless someone goes over.
        mem.hesaki = false;
        if (!t0.inTurn && t0.toTurn > 60) { mem.hz = null; mem.hzIn = null; b.hzPlan = null; }
        if (env.others && (t0.inTurn ? (Math.PI * R - t0.left) < Math.PI * R * HESAKI_PLAY.until : t0.toTurn < 40)) {   // d244: only going in — not on the way out of the turn
          const fx = Math.cos(b.a), fy = Math.sin(b.a), HP = HESAKI_PLAY;
          let shut = false, inQ = null, inD = -1, inL = 0, outQ = null, outD = -1;
          for (const q of env.others) {
            if (q === b || q.cap > 0) continue;
            const dx = q.x - b.x, dy = q.y - b.y, f = dx * fx + dy * fy, l = -dx * fy + dy * fx, qBow = f + BOW_TIP;
            if (l < -0.5 && l > -6 && f > -12 && f < 2) {                   // on my inside
              if (qBow <= -HESAKI.stern) shut = true;
              else if (qBow + HESAKI.stern > inD) { inD = qBow + HESAKI.stern; inQ = q; inL = -l; }
            }
            if (l > 0.5 && l < 6 && f > 0 && f - HESAKI.stern < BOW_TIP) {   // outside me, its stern behind my bow
              mem.hesaki = true;
              if (BOW_TIP - (f - HESAKI.stern) > outD) { outD = BOW_TIP - (f - HESAKI.stern); outQ = q; }
            }
          }
          const started = q => wrapRad((tSide > 0 ? q : mirrorBoat(q)).a) <= -TURN_ORDER.startedA;   // it has begun turning in
          const sashiBehind = q => {   // lift until it has gone in, then turn tight inside its swing-out
            if (!started(q)) tThr = Math.min(tThr, HAYAMI.on && prof.hayami ? HAYAMI.liftThr : HP.liftThr);   // d440 速水: no lifting off on the run-in — he goes in on its stern
            else { R = Math.max(8.5, prof.line - 2); gap = Math.max(3, Math.min(gap, prof.gap ?? 5)); R = Math.max(R, gap); tThr = 1; }
            mem.sashiDrop = false;
          };
          if (inQ) {
            // the outside boat
            if (!mem.hz || mem.hz.q !== inQ) {
              const pFirst = clamp(1 - inD / HP.firstMax, 0, 1) * (HP.firstK[trait.temper] ?? 1);
              const qEarly = inQ.hzPlan && inQ.hzPlan.plan === 'early';
              const plan = HAYAMI.on && prof.hayami ? 'sashi' : HAYAMI.on && inQ.hayami ? (simRandom() < (HP.sashiP[trait.temper] ?? 0.45) ? 'sashi' : 'makuri') : !qEarly && simRandom() < pFirst ? 'first' : simRandom() < (HP.sashiP[trait.temper] ?? 0.45) ? 'sashi' : 'makuri';
              mem.hz = { q: inQ, plan, d: inD }; b.hzPlan = { plan, side: 'out' };
            }
            const pl = mem.hz.plan;
            if (pl === 'first') { tThr = 1; late = 0; pre += HP.firstPre; R = Math.min(R, prof.line); mem.sashiDrop = false; }
            else if (pl === 'sashi') sashiBehind(inQ);
            else { gap = Math.max(gap, (prof.gap ?? 5) + inL + HESAKI.outOff); R = Math.max(R, gap); tThr = 1; }   // まくる: grip and go round outside it
          } else if (outQ) {
            // the inside boat with its bow in
            const oFirst = outQ.hzPlan && outQ.hzPlan.plan === 'first';
            if (!mem.hzIn || mem.hzIn.q !== outQ) mem.hzIn = { q: outQ, plan: HAYAMI.on && HAYAMI.early && prof.hayami ? 'early' : simRandom() < (HP.checkP[trait.temper] ?? 0.5) ? 'check' : 'early' };   // d438 速水: bow in → he goes first, tight inside
            if (oFirst && outD < HP.holdD && mem.hzIn.plan !== 'yield' && !t0.inTurn) mem.hzIn.plan = 'yield';   // it moved first over a shallow bow: no fighting it
            b.hzPlan = { plan: mem.hzIn.plan, side: 'in' };
            const pl = mem.hzIn.plan;
            if (pl === 'early') { tThr = 1; late = 0; pre += HP.earlyPre; R = Math.min(R, prof.line); gap = Math.min(gap, prof.gap ?? 5); mem.sashiDrop = false; }
            else if (pl === 'check') { gap = Math.max(gap, gapOffMark(tb) + HP.checkOut); R = Math.max(R, gap); pre = Math.max(0, pre - HP.checkLate); tThr = 1; mem.sashiDrop = false; }
            else sashiBehind(outQ);
          }
          if (!inQ && shut) gap = Math.max(2.8, gap - 1.2);
        }
        if (!t0.inTurn && t0.toTurn > 60) { mem.pushDecided = false; mem.push = null; }
        if (!mem.pushDecided && !t0.inTurn && t0.toTurn < 35) {
          mem.pushDecided = true;
          const rk = RISK[prof.name] || RISK.B1;
          const at1M = b.y > 0;   // on the home straight, the next mark is 1M
          if (env.battle && !(first && tactic === 'sashiPlace') && simRandom() < rk.go * (trait.pushMul ?? 1) * (env.chase ? CHASE.goMul : at1M ? PUSH_AT_1M : 1)) mem.push = { ok: simRandom() < rk.ok, applied: false, done: false };
        }
        if (mem.push) { R = Math.max(7.5, R - 2.5); gap = Math.max(2.8, gap - 1); tThr = 1; late = 0; pre += 3; }
      }
      // still out wide when the next mark comes up: don't dive back in — take the turn wider instead
      if (mem.entryWide) gap = Math.min(R, gap + mem.entryWide);
      if(lab.active&&env.labDirective){
        if(env.labDirective.R!=null)R=env.labDirective.R;
        if(env.labDirective.gap!=null)gap=env.labDirective.gap;
        gap=Math.min(gap,R);
      }
      if(first&&(courseCpu||tactic==='makurisashi'&&!mem.turnRole)){
        const line=cpuFirstLine(b,env,trait,mem,tactic,R,gap,dt);
        R=line.R;gap=Math.min(line.gap,R);
        if(lab.active&&env.labDirective){if(env.labDirective.R!=null)R=env.labDirective.R;if(env.labDirective.gap!=null)gap=Math.min(env.labDirective.gap,R);}
        if(lab.active)mem.labTrace.courseLine={...line,R,gap};
      }
      let s = loopS(R, b.x, b.y, gap);
      // d371 (まえ: 1号艇、変だった): once into a turn, how far round it is never goes back. A boat stopped on the mark
      // (乗り上げ) or a change of R/gap used to re-project it to "before the turn" → it ran back up the straight and re-ran the mark
      {
        // only after a mark/boom hit: in ordinary racing the line choice (R/gap) is left to steer as before
        const M_ = arcX(R, gap), A_ = Math.PI * R, ti_ = turnInfo(R, s, gap), hit = time - (b.markHitAt ?? -99) < RECOV.hitT;
        if (ti_.inTurn) {
          const k = s < 4 * M_ + A_ ? 0 : 1, a0 = k ? 4 * M_ + A_ : 2 * M_, f = (s - a0) / A_;
          if (!mem.tlock || mem.tlock.k !== k) mem.tlock = { k, f };
          else if (f < mem.tlock.f) { if (hit) s = a0 + mem.tlock.f * A_; }
          else mem.tlock.f = f;
        } else if (mem.tlock) {
          const k = mem.tlock.k, before = k ? (s >= 2 * M_ + A_ && s < 4 * M_ + A_) : s < 2 * M_;
          if (before && Math.sign(b.x) === (k ? -1 : 1) && Math.abs(b.x) > MK - 40) { if (hit) s = (k ? 4 * M_ + A_ : 2 * M_) + mem.tlock.f * A_; }
          else mem.tlock = null;
        }
      }
      let look = (prof.look0 ?? 7) + b.v * (prof.lookK ?? 0.55);
      // A long look-ahead cuts the chord across an outside arc. Follow the intended wide turn.
      if(first&&courseCpu&&(tactic==='makuri'||tactic==='makurisashi'&&mem.cpuLine?.stage==='outside_entry'))look=Math.min(look,R*.75+6);
      let [tx, ty] = aimOnLine(b, R, s, look, gap);
      // 立ち上がり: coming out of a turn, put the power down and run straight on the line it came out on.
      // Only once the boat is up to speed does it start drifting across to where it wants to be — slowly.
      const tiNow = turnInfo(R, s, gap);
      // finishing a turn wide of the line: aim along the straight at the width it's at, not back in at the line —
      // cutting back in here is what makes the boat over-rotate and swing round in a curve
      if (tiNow.inTurn && Math.abs(tx) < MK && Math.sign(ty) === Math.sign(b.y) && Math.abs(b.y) > Math.abs(ty)) ty = Math.sign(ty) * Math.abs(b.y);
      if (tiNow.inTurn) { mem.wasInTurn = true; mem.exitHold = null; }
      else if (mem.wasInTurn) {
        mem.wasInTurn = false; mem.entryWide = 0;
        if (Math.abs(b.x) > MK - 40) mem.exitHold = { y: Math.abs(b.y), side: Math.sign(b.y) || 1, up: false, run: 0 };
      }
      const eh = mem.exitHold;
      if (eh && !env.finalStretch && tiNow.toTurn > 55 && Math.sign(b.y) === eh.side) {
        // only ever in: a boat that came out tighter than its line keeps the tight line
        const want = Math.min(Math.abs(ty), eh.y);
        if (b.v >= EXIT.vTop * EXIT.upAt) eh.up = true;
        // a straight diagonal: sideways in proportion to the distance run, eased in over the first few metres
        eh.run += b.v * dt;
        const rate = (EXIT.slope[prof.name] ?? 0.06) * b.v * clamp(eh.run / EXIT.settle, 0, 1);
        eh.y += clamp(want - eh.y, -rate * dt, 0);
        const dir = eh.side > 0 ? 1 : -1;   // home straight runs +x, back straight −x
        look *= 1.3;
        tx = b.x + dir * look; ty = eh.side * eh.y;
      } else if (eh && tiNow.toTurn <= 55) {
        mem.entryWide = Math.max(0, eh.y - Math.abs(ty));
        mem.exitHold = null;
      }
      const accelerating = !!(mem.exitHold && !mem.exitHold.up);
      // first straight: hold the entry lane, then converge on the mark
      if (first && b.y > 0 && b.x < MK - 45) { const w = clamp(b.x / (MK - 45), 0, 1), ly = laneYAt(env.laneY, b.x); ty = ly + (ty - ly) * w; }   // d234 (まえ: 遠いけどスリットを越えればインに絞っていい): the lane holds to the slit, then closes in on the mark by 45 m before it
      // first straight: a boat right ahead on my line → ease just out of its 航跡 (a little, within my lane)
      if (first && b.y > 0 && b.x > -5 && b.x < MK - 45 && env.others) {
        let lead = null, best = 40;
        for (const q of env.others) {
          if (q === b || q.cap > 0 || q.v < 8) continue;
          const al = q.x - b.x;
          if (al > 3 && al < best && Math.abs(q.y - b.y) < TRAIL.width + 0.3) { lead = q; best = al; }
        }
        if (lead) {
          const pref = Math.sign(b.y - lead.y) || (mem.fsSide || 1);
          for (const sd of [pref, -pref]) {
            const y2 = lead.y + sd * (TRAIL.width + 0.6);
            if (Math.abs(y2 - laneYAt(env.laneY, b.x)) > 2.6 || y2 < 6) continue;
            const blocked = env.others.some(q => q !== b && q !== lead && q.cap <= 0 && q.x - b.x > -12 && q.x - b.x < 6 && Math.sign(q.y - b.y) === Math.sign(y2 - b.y) && Math.abs(q.y - y2) < 3.2);
            if (!blocked) { ty = b.y + (y2 - b.y) * TRAIL.dodgeK; mem.fsSide = sd; break; }
          }
        }
      }
      // 絞り: got the jump on the boat inside? squeeze in on it, slowly enough not to be 斜行
      let squeezing = false;
      if((lab.active||courseCpu) && trait.squeezeMode && trait.squeezeMode!=='legacy'){
        const sq=labSqueezeDecision(b,env,mem,mem.uk!=null?'never':trait.squeezeMode,first,look);
        if(lab.active)mem.labTrace.squeezeDecision=sq.detail;
        if(sq.targetY!=null){tx=b.x+look;ty=sq.targetY;}
        else if(mem.uk!=null&&b.x<MK-45){tx=b.x+look;ty=mem.uk;}
        squeezing=sq.detail.active;
        if(sq.started)o.ev='squeeze';
      } else if (!prioNow() && first && b.y > 0 && env.inner && b.x < MK - 45) {
        // スリットを越えたら一気に勝負: the intent is set at the slit, and it squeezes the moment it is clear ahead of
        // the boat inside (turning toward a boat it still overlaps would be 第19条)
        if (!mem.sqDecided && b.x > 0) {
          mem.sqDecided = true;
          const pc = trait.kado ? SQUEEZE.p.kado : SQUEEZE.p[trait.course] ?? 0;
          // 凹み: the boat inside got a poor start → most riders go for it, and some hammer straight across (叩く)
          // a dash that timed it as well as the inside (or better) comes with the speed: 一撃まくり
          const dashHit = !trait.slow && (env.stAdv ?? 0) >= SQUEEZE.dashHitSt;
          const dent = (env.stAdv ?? 0) > SQUEEZE.dentSt || (dashHit && (env.stAdv ?? 0) > SQUEEZE.dashHardSt);
          mem.sqIntent = mem.preSqOn || simRandom() < (dent ? SQUEEZE.dentP : dashHit ? SQUEEZE.dashHitP : pc) * Math.min(1.3, trait.pushMul ?? 1);
          mem.sqHard = dent && mem.sqIntent && simRandom() < (SQUEEZE.hardP[trait.temper] ?? 0.5);
          // 叩きに入る: straight after the slit, a dash that is already in front of the boat inside, or plainly
          // out-running it (伸び), goes for it there and then
        }
        // 叩きに入る: judged a little past the slit (COMMIT.at m), once the スロー boats have had a chance to 伸び返す —
        // only a dash that is really in front of the boat inside and still pulling away on it goes for it.
        // 3コース likewise against a 2 that has sat back in its 差し構え.
        if (!mem.commitDecided && b.x > COMMIT.at && env.inner.cap <= 0) {
          mem.commitDecided = true;
          const lead = b.x - env.inner.x, dv = b.v - env.inner.v;
          const ok = !trait.slow ? lead >= COMMIT.lead && dv >= COMMIT.dv : trait.course === 3 && lead >= MAKURI3.lead && dv >= 0;
          if (ok && simRandom() < (trait.slow ? MAKURI3.p : SQUEEZE.dashHitP) * Math.min(1.3, trait.pushMul ?? 1)) { mem.sqIntent = true; mem.commit = true; }
        }
        // カド受け: the 4カド comes over → the 3 stays on the gas as a wall (no giving way), then turns flat out round the outside
        if (trait.course === 3 && trait.slow && env.outerCommit && !mem.commit && !mem.kabeDecided) { mem.kabeDecided = true; mem.kabe = simRandom() < (MAKURI3.wallP[trait.temper] ?? 0.4); }
        // the moment its bow is clear of the inside boat's (舳先がかからない), it turns in
        // the moment its bow is clear of the inside boat's (舳先がかからない), it turns in. A committed dash starts closing
        // straight away, but stays SQUEEZE.gap outside the boat until it is clear of it (any contact on the straight is its fault)
        if (mem.sqIntent && !mem.squeeze && env.inner.cap <= 0 && (mem.commit || clearAhead(b, env.inner))) { mem.squeeze = env.inner; o.ev = 'squeeze'; }
        // 叩く: past one, and the next one in is also clear behind → keep going across it too
        if ((mem.sqHard || mem.commit) && mem.squeeze && env.others && clearAhead(b, mem.squeeze)) {
          // clear of this one: across its bow and on to the next boat in (held off it in turn until clear of that one too)
          let nx = null;
          for (const q of env.others) if (q !== b && q !== mem.squeeze && q.cap <= 0 && q.y > 0 && q.y < mem.squeeze.y && (!nx || q.y > nx.y)) nx = q;
          if (nx && (mem.commit || clearAhead(b, nx))) mem.squeeze = nx;
        }
        // 連動: the dash inside me has gone in to 叩く → follow it round, outside it and flat out, and まくる a little wide of the scramble at the buoy
        if (!trait.slow && !mem.commit && !mem.squeeze && env.innerCommit && !mem.followDecided && b.x > 0) { mem.followDecided = true; mem.follow = simRandom() < (FOLLOW.p[trait.temper] ?? 0.75); }
        if (mem.follow && env.inner && env.inner.cap <= 0) { ty = Math.max(ty - 8, env.inner.y + FOLLOW.off); squeezing = true; }
        if (mem.squeeze && mem.squeeze.cap <= 0) { ty = Math.max(ty - (mem.sqHard || mem.commit ? 10 : 6), mem.squeeze.y + SQUEEZE.gap); squeezing = true; }   // (an ordinary 絞り; only the 叩き decided at COMMIT.at goes round flat out)
      }
      if (first && b.y > 0 && b.x < MK - 45 && env.inner) {
      // d245 カド受け (まえ): the slow 3 with a dash boat outside it 張る at the slit — pushes out to stop the カド's 伸び —
        // and once it has it stopped, goes over the top itself
        if (KADO_UKE.on && trait.course === 3 && trait.slow && env.outer && env.outerDash && !mem.commit && mem.kuDecided == null && b.x > KADO_UKE.at) {
          const lead = env.outer.x - b.x;
          mem.kuDecided = env.outer.cap <= 0 && lead < KADO_UKE.maxLead && lead > -KADO_UKE.won && env.outer.y - b.y < KADO_UKE.lat && simRandom() < (KADO_UKE.p[trait.temper] ?? 0.65) * Math.min(1.3, trait.pushMul ?? 1);
          mem.ku = mem.kuDecided ? env.outer : null;
        }
        if (mem.ku) {
          const q = mem.ku;
          if (q.cap > 0 || q.x - b.x > KADO_UKE.lost || b.x > KADO_UKE.until) mem.ku = null;   // got clean away anyway / out of time
          else if (b.x - q.x > KADO_UKE.won) { mem.ku = null; mem.kuWon = true; }        // its 伸び is stopped: now go
          else { ty = b.y; squeezing = true; mem.kabe = true; }   // d247 (まえ): 壁は自分の進路を保って握る — 外への斜行は不良航法。並んで抵抗し、直線で負けない
        }
      }
      // d245 カドの側: the カド受け is coming out at it while it is not clear ahead (under a length in front) — mostly it
      // eases off (引く) rather than bang sides at 78 km/h, and then looks for the まくり差し; otherwise it swings wide flat out
      if (first && env.innerKu) mem.kuSeen = true;
      if (first && b.y > 0 && b.x < MK - 45 && env.innerKu && mem.kuResp == null && env.inner && env.inner.y < b.y) {
        const lead = b.x - env.inner.x;
        if (b.y - env.inner.y < KADO_UKE.touch) mem.kuResp = lead < KADO_UKE.liftLead && simRandom() < (KADO_UKE.liftP[trait.temper] ?? 0.6) ? 'lift' : 'wide';
        if (mem.kuResp === 'lift') mem.kuLift = KADO_UKE.liftT;
      }
      // being squeezed from outside: give way (引く — lift, tuck in behind) or, now and then, fight it (抵抗)
      if (mem.kabe && !mem.sqResp) { mem.sqResp = 'kabe'; mem.sqRespT = 0; }
      if (first && b.y > 0 && env.outerSqueeze && !mem.sqResp && b.x < MK - 45) {
        mem.sqResp = trait.resistP != null ? (simRandom() < trait.resistP ? 'resist' : 'yield') : prioNow() ? 'yield' : simRandom() < (SQUEEZE.resist[trait.temper] ?? 0.15) ? 'resist' : 'yield';   // d203: a named rider answers in her own way
        mem.sqRespT = SQUEEZE.yieldTime;
        if (mem.sqResp === 'resist') mem.resistQ = env.outer;
        o.ev = mem.sqResp;
        if (mem.sqResp === 'yield' && (trait.course === 2 || trait.course === 3) && !mem.planDecided) { mem.planDecided = true; mem.plan = 'sashiPlace'; }
      }
      mem.sqRespT = Math.max(0, mem.sqRespT - dt);
      if (mem.sqResp === 'yield' && mem.sqRespT > 0) ty = b.y;   // 叩かれた側: holds its line — doesn't dive in, doesn't push out
      // 張る: push out into it — only on the first straight, against a boat really outside me (it used to stay on for
      // the rest of the race and, with the 'outside' boat over on the back straight, dragged the rider across the infield)
      if (first && mem.sqResp === 'resist' && b.y > 0 && b.x < MK - 45 && env.outer && env.outer.y > b.y) ty = Math.min(env.outer.y - 1.1, b.y + 2);
      if (!(first && b.x < MK - 45)) mem.resistQ = null;
      // read the wake and shift the line toward calmer water
      planWake(b, env, dt);
      if (prof.ueda) uedaWall(b, env, mem, prof);
      if (mem.wakeOff) { const fx = Math.cos(b.a), fy = Math.sin(b.a); tx += -fy * mem.wakeOff; ty += fx * mem.wakeOff; }
      // Don't sit in a boat's wake: on a straight, if a boat ahead is on my line, move over and run
      // alongside it instead (5 m to the side, where no one is behind or alongside me). After the last
      // turn it looks further ahead and commits harder, since the run home is all straight.
      if ((Math.abs(b.x) < STRAIGHT_X + 10 || accelerating) && env.others && !first) {
        const cd = b.y > 0 ? 1 : -1, reach = env.finalStretch ? TRAIL.range : accelerating ? 45 : TRAIL.range, gapSide = env.finalStretch ? 4 : 3.5;   // just clear of its 航跡 (no need to go a whole lane over)
        let lead = null, best = reach;
        for (const q of env.others) {
          if (q === b || q.cap > 0 || Math.sign(q.y) !== Math.sign(b.y)) continue;
          const along = (q.x - b.x) * cd;
          if (along > 2 && along < best && Math.abs(q.y - b.y) < 3.5) { lead = q; best = along; }
        }
        if (lead) {
          mem.sideT = (mem.sideT || 0) - dt;
          if (mem.sideLead !== lead || mem.sideY == null || mem.sideT <= 0) {
            mem.sideT = 0.5;
            mem.sideLead = lead; mem.sideY = null;
            // try inside first, then outside — but while still accelerating out of a turn, only the side I'm
            // already on relative to it (no cutting across its bow)
            // coming off a turn behind a boat (a 差し that didn't get its bow in): stay in on the inside line if there is
            // water there; only otherwise ease out to its outside — the side it is already on, no cutting across its bow
            const sides = accelerating ? (b.y * Math.sign(b.y) <= lead.y * Math.sign(b.y) + 1 ? [-Math.sign(b.y)] : [-Math.sign(b.y), Math.sign(b.y)]) : [-Math.sign(b.y), Math.sign(b.y)];
            for (const sd of sides) {
              const y2 = lead.y + sd * gapSide;
              if (Math.abs(y2) < 5 || wallGap(b.x, y2) < 6 || Math.sign(y2) !== Math.sign(b.y)) continue;
              const blocked = env.others.some(q => {
                if (q === b || q === lead || q.cap > 0) return false;
                const al = (q.x - b.x) * cd, dy = q.y - b.y;
                // someone behind or alongside on that side: moving over would be 斜行
                if (al > -14 && al < 4 && Math.sign(dy) === Math.sign(y2 - b.y) && Math.abs(dy) < gapSide + 3) return true;
                // someone already up ahead on that line: I'd just be in their wake instead
                return al >= 4 && al < best + 8 && Math.abs(q.y - y2) < 3.2;
              });
              if (!blocked) { mem.sideY = y2; break; }
            }
          }
          if (mem.sideY != null) { ty = b.y + (mem.sideY - b.y) * TRAIL.dodgeK; if (mem.exitHold) mem.exitHold.y = Math.abs(mem.sideY); }   // aim past it: the line is read far ahead, so a plain target would take ages to reach
        } else { mem.sideLead = null; mem.sideY = null; }
      }
      if (mem.uw != null) { ty = b.y + (mem.uw - b.y) * TRAIL.dodgeK; }
      // 斜行 is not allowed: on a straight, cap how steeply it angles across the water.
      // Nearly parallel while any boat is on that side (behind or alongside); a moderate angle only when clear.
      if (Math.abs(b.x) < STRAIGHT_X && env.others) {
        const cd = b.y > 0 ? 1 : -1, courseA = cd > 0 ? 0 : Math.PI;
        let want = wrapRad(Math.atan2(ty - b.y, tx - b.x) - courseA);
        const dyDir = Math.sign(ty - b.y);
        const crowded = dyDir !== 0 && env.others.some(q => {
          if (squeezing && q === mem.squeeze) return false;
          if (q === mem.resistQ) return false;
          if (q === b) return false;
          const along = (q.x - b.x) * cd;
          return along > -14 && along < 4 && Math.sign(q.y - b.y) === dyDir && Math.abs(q.y - b.y) < 8;
        });
        const maxDev = squeezing ? ((lab.active||courseCpu)&&trait.squeezeMode==='lead'?0.12:(mem.sqHard||mem.commit||mem.follow)?SQUEEZE.hardDev:SQUEEZE.dev) : mem.resistQ ? 0.07 : crowded ? 0.03 : 0.22;
        want = clamp(want, -maxDev, maxDev);
        tx = b.x + Math.cos(courseA + want) * look; ty = b.y + Math.sin(courseA + want) * look;
      }
      if(lab.active)Object.assign(mem.labTrace,{target:{x:tx,y:ty},R,gap});
      const err = wrapRad(Math.atan2(ty - b.y, tx - b.x) - b.a);
      // d371 立て直し: facing well away from its line near a mark (乗り上げで止まった後など) — turn round slowly the outside way,
      // never sweeping across the centreline inside the mark, then pick the line up again
      if (time - (b.markHitAt ?? -99) < RECOV.hitT && Math.abs(b.x) > MK - 25 && Math.abs(b.y) < 30 && Math.abs(err) > (mem.recov ? 0.8 : 1.75)) {
        if (!mem.recov) {
          const h = b.a, aim = h + err, inw = Math.sign(b.y || 1) > 0 ? -Math.PI / 2 : Math.PI / 2, m2 = a => ((a % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
          mem.recov = { dir: m2(inw - h) < m2(aim - h) ? -1 : 1 };   // the inward heading lies on the anticlockwise way round → go clockwise
        }
      } else mem.recov = null;
      if(prioNow()&&!trait.dumpOk){mem.dumpT=0;mem.dumpQ=null;}else considerDump(b, env.others, dt);
      const dumping = mem.dumpT > 0;
      steerT = clamp(err * (prof.gain ?? 2.2) * (accelerating ? 0.75 : 1) + (dumping ? 0.65 : av.steerAdd) + (simRandom() * 2 - 1) * prof.wobble * (accelerating ? 0.5 : 1));
      // ターンから直線へ: don't crank the rudder to snap onto the straight — ease onto it
      if (mem.exitHold && !dumping && mem.exitHold.run < EXIT.calmRun) {
        const cap = Math.max(EXIT.steerCap + (1 - EXIT.steerCap) * mem.exitHold.run / EXIT.calmRun, Math.abs(av.steerAdd));
        steerT = clamp(steerT, -cap, cap);
      }
      const ti = turnInfo(R, s, gap);
      // body goes in once the turn is close enough (late drivers lean later)
      const leanIn = ti.inTurn ? (ti.left > 0 && (Math.PI * R - ti.left) >= late) : ti.toTurn < pre + b.v * 0.15 - late;
      if (leanIn && !mem.wasLean) mem.tq = turnRoll(prof);   // how this turn comes off
      mem.wasLean = leanIn;
      const tq = mem.tq || { lean: 1, up: 1, carve: 1, easeAt: 0.4 };
      const exiting = ti.inTurn && ti.left < (prof.exitEarly ?? 4);
      if (leanIn && !exiting) {
        rollT = -prof.lean * tq.lean * clamp((b.v - 4) / 4, 0, 1);   // anticlockwise course: inside is left
        const upA = prof.up * tq.up * CPU_TURN.upK;
        pitchT = -upA;
        thrT = tThr;
        // 起こして入り、傾けたまま起こしを緩めて伏せながら抜ける — the better the rider, the cleaner the hand-over
        if (ti.inTurn) {
          const prog = 1 - ti.left / (Math.PI * R), skill = (CARVE[prof.name] ?? 0.5) * tq.carve;
          const ease = clamp((prog - tq.easeAt * CPU_TURN.easeK) / 0.5, 0, 1) * skill;
          pitchT = -upA + (upA + 0.9) * ease;
        }
        if (tactic === 'tsuke' && first) { rollT = -Math.max(prof.lean, 0.9) * clamp((b.v - 4) / 4, 0, 1); pitchT = -Math.max(prof.up, 0.8); }
        if (mem.push) {
          rollT = -clamp((b.v - 4) / 4, 0, 1); pitchT = -1;
          const into = Math.PI * R - ti.left;
          if (!mem.push.ok && !mem.push.applied && ti.inTurn && into > Math.PI * R * 0.3) { mem.push.applied = true; o.ev = 'pushFail'; }
        }
        // bracing for wake mid-turn: ease the lean and the lever a touch so the hull doesn't let go
        if (mem.brace > 0) { rollT *= 0.85; thrT *= 0.9; }   // bracing mid-turn: ease the lean and the lever a touch
        if (mem.tighten > 0) { rollT = Math.min(rollT, -0.9 * clamp((b.v - 4) / 4, 0, 1)); pitchT = Math.min(pitchT, -0.8); }
      } else {
        if (mem.push && mem.push.ok && !mem.push.done && ti.inTurn) { mem.push.done = true; o.ev = 'pushOk'; }
        thrT = 1;
        pitchT = b.v > 12 || accelerating ? prof.cruise : 0;   // out of the turn: get down and let it run
        if (env.finalStretch && b.v > 12) pitchT = 1;   // flat out for the line
        // bracing on a straight: come up off the deck a touch to ride the wave out
        if (mem.brace > 0) pitchT = Math.min(pitchT, 0.3);
      }
      thrT = dumping ? Math.max(thrT, 0.9) : thrT * av.thrMul;
      const avoiding = av.thrMul < 0.8 || mem.emergency > 0 || av.giveWay;   // getting out of someone's way beats any 全速 plan
      // (and doesn't lift on the straight either: the boat coming across has to get clear itself)
      if (first && mem.kabe && b.y > 0 && !avoiding) { thrT = Math.max(thrT, 0.97); pitchT = Math.max(pitchT, -0.2); }   // 壁: flat out alongside it
      if (mem.resistQ) thrT = 1;
      if (first && mem.kuLift > 0) { thrT = Math.min(thrT, KADO_UKE.liftThr); pitchT = Math.min(pitchT, 0); mem.kuLift -= dt; }   // d245: 張られて引く
      if (first && isSashi && mem.sashiDrop) { thrT = Math.min(thrT, mem.sashiLever); pitchT = Math.min(pitchT, 0); }   // lever down, sat up
      if (first && isSashi && mem.sgThr < 1) { thrT = Math.min(thrT, mem.sgThr); pitchT = Math.min(pitchT, 0); }   // d397
      if (first && tactic === 'wall' && !(mem.emergency > 0)) thrT = Math.max(thrT, 0.95);
      if (first && tactic === 'nige' && mem.nigeDrop) thrT = Math.min(thrT, NIGE_DROP.lever[prof.name] ?? 0.7);
      if (first && tactic === 'makuri' && !(mem.emergency > 0)) thrT = 1;   // まくり: flat out all the way round
      // 回り順 on the lever: yield = lift until the outside boat has crossed in front; 差し = ease until clear behind its stern; まくり外 = flat
      const ro = mem.turnRole && !env.caution && !env.cruise ? mem.turnRole : null;
      if (ro && (ro.q ? ro.q.cap <= 0 : ro.yieldTo || ro.role === 'wait' || ro.commit)) {
        const sd = ro.side || 1, yq = ro.yieldTo;   // compare in the mirrored frame of this turn
        if (ro.commit && !avoiding) { thrT = Math.max(thrT, 0.98); pitchT = Math.max(pitchT, -0.2); }   // 全速ターン: no lifting before or into the turn
        else if (yq && yq.cap <= 0 && sd * yq.y > sd * b.y - 1.5 && sd * (yq.x - b.x) < 9) { thrT = Math.min(thrT, TURN_ORDER.yieldThr); pitchT = Math.min(pitchT, 0); }
        else if (ro.role === 'sashi' && ro.q && sd * (ro.q.x - b.x) < TURN_ORDER.sashiClear) thrT = Math.min(thrT, TURN_ORDER.sashiThr);
        else if (ro.role === 'wait' && ro.busy) { thrT = Math.min(thrT, TURN_ORDER.waitThr); pitchT = Math.min(pitchT, 0); }
        else if ((ro.role === 'wide' || ro.role === 'out') && !avoiding) thrT = Math.max(thrT, 0.97);   // the wide turn only pays if it is taken flat out
      }
      // 差し順: on a 差し or 壁 line, a boat alongside on my inside turns first. Rather than turning side by side
      // with it (and into it), lift and drop in about a length behind it — this is what strings the field out at 1M.
      if (!ro && first && SASHI_ORDER.tactics.includes(tactic) && env.others && b.y > 0 && b.x > MK - (tactic === 'wall' ? SASHI_ORDER.atWall : SASHI_ORDER.at)) {
        let q = null;
        const win = tactic === 'sashiWin', clr = win ? SASHI_ORDER.win.clear : SASHI_ORDER.clear;
        for (const o of env.others) { if (o === b || o.cap > 0 || o.y < 0 || o.y >= b.y - 0.5) continue; const d = o.x - b.x; if (d > -SASHI_ORDER.alongside && d < clr) { q = o; break; } }
        mem.sashiYield = q;
        if (q) { thrT = Math.min(thrT, win ? SASHI_ORDER.win.thr : SASHI_ORDER.thr); pitchT = Math.min(pitchT, 0); }
      }
      // 込み合うターンは落として回る (d149, まえ): with a boat close by going into or through the first half of a turn,
      // lift the lever and sit up — a smaller, calmer arc that keeps out of the others' way. A boat set on a 全速ターン
      // (まくり・壁・抵抗・回り順の commit) or with the turn to itself still goes round flat out.
      if (CROWD_DROP.on && !(prof.noLift && !(prof.storm && stormDay())) && leanIn && !exiting && !avoiding && !dumping && !mem.resistQ && !(ro && ro.commit) && !(first && (tactic === 'makuri' || tactic === 'wall' || tactic === 'tsuke' || mem.kabe))
        && (!ti.inTurn || 1 - ti.left / (Math.PI * R) < CROWD_DROP.until) && env.others
        && env.others.some(q => q !== b && !(q.cap > 0) && Math.hypot(q.x - b.x, q.y - b.y) < CROWD_DROP.r)) {
        thrT = Math.min(thrT, CROWD_DROP.lever[prof.name] ?? 0.65); pitchT = Math.min(pitchT, 0); mem.crowdDrop = time;
      }
      if(first&&(courseCpu||tactic==='makurisashi'&&!mem.turnRole)){
        if(tactic==='makurisashi'){
          thrT=Math.min(thrT,mem.cpuLine?.stage==='thread'?.90:1);
          if(mem.cpuLine?.waiting)thrT=Math.min(thrT,.45);
        }
        if(mem.cpuLine?.waiting){thrT=Math.min(thrT,.50);pitchT=Math.min(pitchT,0);}
      }
      // 外全速ターン (1周目の1マーク): how a rider goes round the outside flat out — run wide on a diagonal past the mark,
      // pivot hard in one short burst well beyond it (sat up only for that), then lean round crouched and drive out.
      // Circling the buoy on the rudder with the body up (the old way) scrubbed CPU boats down to ~25 km/h.
      {
        const tr = mem.turnRole && mem.turnRole.role, ftRole = (tr === 'out' || tr === 'wide' || mem.commit || mem.follow || FULLT.forceCourse === trait.course) && (!FULLT.onlyCourse || FULLT.onlyCourse === trait.course);
        if (FULLT.on && first && (ftRole || (mem.ft && mem.ft.phase !== 'run')) && !mem.push && !avoiding && b.cap <= 0 && !env.caution && !env.cruise && !(mem.ft && mem.ft.phase === 'done')) {
          const ft = mem.ft || (mem.ft = { phase: 'run' }), hd = wrapRad(b.a);
          if (ft.phase === 'run' && b.y > 0 && b.x > MK - FULLT.from) {
            const q = mem.turnRole && mem.turnRole.q, minY = Math.max(FULLT.minY, q && q.cap <= 0 ? q.y + FULLT.clear : 0);
            const px = MK + FULLT.over, py = clamp(b.y, minY, FULLT.maxY);
            const err = wrapRad(Math.atan2(py - b.y, px - b.x) - b.a);
            steerT = clamp(err * (prof.gain ?? 2) + av.steerAdd, -1, 1); rollT = 0; pitchT = prof.cruise; thrT = 1;
            // an inside neighbour still alongside and too close to swing with → hold on a bit wider before turning
            const tight = FULLT.stagger && env.others.some(o => o !== b && o.cap <= 0 && o.y > -2 && o.y < b.y - 0.5 && b.y - o.y < FULLT.stagger && Math.abs(o.x - b.x) < 6);
            if (b.x >= MK + FULLT.swingAt && (!tight || b.x >= MK + FULLT.swingMax)) { ft.phase = 'pivot'; ft.t = 0; }
          }
          if (ft.phase === 'swing') {   // carve in on the lean, crouched and flat out, to set the bow up for the pivot
            steerT = -FULLT.swingSteer; rollT = -FULLT.roll * clamp((b.v - 4) / 4, 0, 1); pitchT = FULLT.swingPitch; thrT = 1;
            if (hd < -FULLT.swingTo) { ft.phase = 'pivot'; ft.t = 0; }
          }
          if (ft.phase === 'pivot') {
            ft.t += dt; steerT = -1; rollT = -FULLT.roll * clamp((b.v - 4) / 4, 0, 1); pitchT = FULLT.pivotPitch; thrT = 1;
            if (hd < -FULLT.pivotTo || hd > 2.6 || ft.t > 4) ft.phase = 'arc';
          }
          if (ft.phase === 'arc') {
            steerT = -FULLT.arcSteer; rollT = -1 * clamp((b.v - 4) / 4, 0, 1); pitchT = FULLT.arcPitch; thrT = 1;
            if (Math.abs(hd) > FULLT.doneAt || b.x < MK - 25) { ft.phase = 'drive'; ft.t = 0; ft.y = Math.min(b.y, -FULLT.exitMinY); }
          }
          if (ft.phase === 'drive') {   // drive out crouched and flat out on its own line — don't cut back across the pack
            ft.t += dt; const err = wrapRad(Math.atan2(ft.y - b.y, -30) - b.a);
            steerT = clamp(err * (prof.gain ?? 2) + av.steerAdd, -1, 1); rollT = 0; pitchT = 1; thrT = 1;
            if (ft.t > FULLT.driveT || b.x < MK - 45) ft.phase = 'done';
          }
        }
      }
      // near the danger line with nobody to fight: back off a touch (no point risking it).
      // In a close fight it holds on; only a deliberate 勝負 goes past the line. Cautious riders ease earlier.
      const near1M = Math.hypot(b.x - MK, b.y) < 40;
      if (!mem.push && !(first && mem.ft && mem.ft.phase !== 'done') && !(first && (tactic === 'makuri' || mem.commit)) && (!(env.battle || env.chase) || near1M && !env.chase) && (b.load || 0) > 0.95 + 0.06 * (1 - Math.min(1, care))) { thrT *= 0.9; }
      // swerving against the lean (dodging outward mid-turn): take the body out of it too
      if (Math.abs(steerT) > 0.2 && rollT !== 0 && Math.sign(steerT) !== Math.sign(rollT)) rollT *= 0.6;
      if (mem.recov) { steerT = mem.recov.dir; thrT = Math.min(thrT, RECOV.thr); rollT = 0; pitchT = Math.min(pitchT, 0); }
      if(lab.active){const targets=labTraceInputs(mem,env,{thr:thrT,steer:steerT,roll:rollT,pitch:pitchT},b,prof,o);thrT=targets.thr;steerT=targets.steer;rollT=targets.roll;pitchT=targets.pitch;}
      const isMs = tactic === 'makurisashi' && SASHI_ARC.ms;
      if (SASHI_ARC.on && (first || mem.sgArc) && (isSashi || isMs) && (mem.sgQ || mem.sgArc) && !mem.sgOff && !lab.active && (!prof.kinen || HAYAMI.on && prof.hayami && HAYAMI.arc) && !env.caution && !env.cruise && !mem.recov && !mem.push && !dumping && b.cap <= 0) {
        let A = mem.sgArc;
        if (!A && b.y > 3 && b.x > MK - SASHI_ARC.at && b.x < MK + (isMs ? SASHI_ARC.msOut : 6) && Math.abs(wrapRad(b.a)) < 0.5 && !(isMs && mem.msBlocked)) A = mem.sgArc = { ph: 0 };
        if (A) {
          const lean = -prof.lean * clamp((b.v - 4) / 4, 0, 1), upA = prof.up * CPU_TURN.upK, G_ = prof.gain ?? 2.2, emg = mem.emergency > 0;
          const body = { thr: 1, roll: lean, pitch: clamp((CUT_PITCH[prof.name] ?? 0) - KINEN.kl * Math.max(0, (b.load || 0) - KINEN.Lmax), -1, 1) };
          if (A.ph === 0) {   // the run-in: straight on in its lane, the gap made with the lever; then one cut, read like any other turn
            const q = mem.sgQ, qThru = !q || q.cap > 0 || q.y <= 0 || q.x - b.x >= SASHI_ARC.clear || wrapRad(q.a) < -0.6 && q.x - b.x > 1.5;
            const canCut = isMs ? mem.msClear && !mem.msBlocked : qThru || b.x > MK + 10;   // the boats it goes under have to be through first
            const aDes = isMs && !mem.msBlocked ? clamp((Math.max(MS_GAP.inMin, (mem.msInY || 0) + MS_GAP.inOff) - b.y) / 20, -MS_GAP.inDev, 0) : 0;   // まくり差し: clear in front of the boats it has beaten → close in over them while it waits
            steerT = clamp(G_ * wrapRad(aDes - b.a), -0.5, 0.5); rollT = 0;
            thrT = Math.min(!isMs && b.x > MK - SASHI_ARC.dropAt ? SASHI_ARC.lever : 1, mem.sgThr) * (emg ? av.thrMul : Math.max(av.thrMul, 0.6)); if (!canCut && !isMs && b.x > MK - 12) thrT = Math.min(thrT, 0.05);
            pitchT = thrT < 0.95 ? 0 : prof.cruise;
            if (b.x <= MK) { const cut = canCut ? cutDrive(b, mem, o, prof, SASHI_ARC.g + PLAN_HULL.r + 1.5, body, true) : null; if (cut != null || mem.cut && mem.cut.ph === 'hold') A.ph = 1; }
            else if (canCut) A.ph = 3;
            else if (isMs && b.x > MK + SASHI_ARC.msOut) { mem.sgArc = null; mem.sgOff = true; A = null; }   // no way in: round the outside the usual way
          }
          if (A && A.ph === 1) {   // the cut: rudder over once, lever on, body in
            const cut = cutDrive(b, mem, o, prof, SASHI_ARC.g + PLAN_HULL.r + 1.5, body, true);
            if (cut == null && !(mem.cut && mem.cut.ph === 'hold')) A.ph = 2;
            else { steerT = cut ?? o.steer; rollT = body.roll; pitchT = body.pitch; thrT = emg ? av.thrMul : Math.max(av.thrMul, SASHI_ARC.avFloor); }
          }
          if (A && A.ph === 3) {   // past the buoy already: cut now and hold it round
            steerT = -1; rollT = body.roll; pitchT = body.pitch; thrT = emg ? av.thrMul : Math.max(av.thrMul, SASHI_ARC.avFloor);
            const la = wrapRad(b.a); if (la < -Math.PI + 35 * D2R || la > 1.5 || b.v < 4) A.ph = 2;
          }
          if (A && A.ph === 2) {   // up the back straight on the line it came out on
            steerT = clamp(wrapRad(Math.PI - b.a) * G_, -0.6, 0.6); rollT = Math.abs(wrapRad(Math.PI - b.a)) > 0.25 ? lean * 0.6 : 0; pitchT = prof.cruise; thrT = emg ? av.thrMul : Math.max(av.thrMul, SASHI_ARC.avFloor);
            if (b.x < MK - SASHI_ARC.endX || b.y > 3 && Math.abs(wrapRad(b.a)) > 2) { mem.sgArc = null; mem.wasInTurn = true; }
          }
        }
      }
      if(!lab.active&&prioNow()){
        const safe=labPriorityPlan(b,env,{thr:thrT,steer:steerT,roll:rollT,pitch:pitchT},mem,prof,o);
        ({thr:thrT,steer:steerT,roll:rollT,pitch:pitchT}=safe.inputs);mem.cpuSafety=safe.detail;
      }
      // 直線: the rudder is a brake — on a straight it stays (nearly) dead ahead. The line is moved with the body
      // (a lean slides the boat over) instead. Only an emergency or a 締め (dump, squeeze, resist) throws it.
      {
        const dirX = Math.cos(b.a) >= 0 ? 1 : -1, toMark = (dirX * MK - b.x) * dirX;
        if (mem.firstDone && !env.caution && Math.abs(Math.cos(b.a)) > 0.9 && toMark > STRAIGHT_RUN.from && !(mem.emergency > 0) && !(mem.dumpT > 0) && !mem.squeeze && !mem.resistQ && !mem.push) {
          const want = steerT; steerT = clamp(want, -STRAIGHT_RUN.steer, STRAIGHT_RUN.steer);
          const extra = want - steerT;
          if (Math.abs(extra) > 0.02) rollT = clamp(rollT + Math.sign(extra) * Math.min(STRAIGHT_LEAN.free, Math.abs(extra) * STRAIGHT_RUN.leanK), -STRAIGHT_LEAN.ok, STRAIGHT_LEAN.ok);
          if (thrT > 0.9) pitchT = Math.max(pitchT, STRAIGHT_RUN.crouch);
        }
      }
      if (ONECUT.on && !lab.active && !mem.sgArc) {   // 一発切り: the rudder for the turn itself
        const close = env.others && env.others.some(q => {   // someone right there, or on my line ahead: race them, don't read the buoy
          if (q === b || q.cap > 0) return false;
          const ex = q.x - b.x, ey = q.y - b.y, f = ex * Math.cos(b.a) + ey * Math.sin(b.a), sd = -ex * Math.sin(b.a) + ey * Math.cos(b.a);
          const gone = Math.abs(wrapRad(q.a - b.a)) > ONECUT.goneA && Math.hypot(ex, ey) > ONECUT.near;   // d162: already turning away ahead of me — not on my line any more, read the buoy
          return f > -3 && (Math.hypot(ex, ey) < ONECUT.near || f < ONECUT.ahead && Math.abs(sd) < ONECUT.side && !gone);
        });
        const free = b.cap <= 0 && !env.caution && !env.cruise && !dumping && !avoiding && !mem.push && (first ? NIGE_CUT.on && tactic === 'nige' && !mem.guard : !close) && !(mem.emergency > 0);   // (1周1M is the start battle: its entry, 逃げ・差し・まくり lines as they were)
        const upA = prof.up * CPU_TURN.upK, body = { thr: tThr, roll: -prof.lean * clamp((b.v - 4) / 4, 0, 1), pitch: clamp((CUT_PITCH[prof.name] ?? 0) - KINEN.kl * Math.max(0, (b.load || 0) - KINEN.Lmax), -1, 1) };   // the body it turns with: half crouched (CUT_PITCH), sitting up as the load nears the edge
        const cut = cutDrive(b, mem, o, prof, gap, body, free);
        if (cut == null && mem.cut && mem.cut.run && mem.cut.ph === 'app' && free) {   // the run in to the cut: straight, the line held on the lean, body up only when it cuts
          const la = wrapRad(b.a + (mem.cut.m ? Math.PI : 0));
          steerT = clamp(-ONECUT.hold * la, -STRAIGHT_RUN.steer, STRAIGHT_RUN.steer); rollT = clamp(-ONECUT.holdLean * la, -STRAIGHT_LEAN.free, STRAIGHT_LEAN.free);
          if (thrT > 0.9) pitchT = Math.max(pitchT, prof.cruise);
        }
        if (cut != null) { steerT = cut; rollT = body.roll; pitchT = body.pitch; thrT = Math.max(thrT, body.thr * av.thrMul); }   // body in with the cut, held as it was read
      }
      mem.mzForce = mzMs && mem.mzCut;
      if (prof.kinen) { const kn = kinenDrive(b, env, mem, dt, o, prof); mem.knOn = !!kn; if (kn) { thrT = kn.thr; steerT = kn.steer; rollT = kn.roll; pitchT = kn.pitch; } }
      if (mem.uwEase) { thrT = Math.min(thrT, UEDA_WALL.thr); }
      // バウンド (d155): in the air or just down, sit back and let the knees take it; a hard one, ease the lever. On rough water
      // nobody rides fully crouched — the better the rider, the more of the crouch they dare keep
      if (BOUNCE.on && b.cap <= 0 && BN_CPU.on) {
        const P = BN_CPU[prof.name] || BN_CPU.A1;
        if (b.hop > 0.02 || b.landAge < P.hold) { pitchT = Math.min(pitchT, P.up); if (b.landV > BN_CPU.hard || b.hop > BN_CPU.high) thrT = Math.min(thrT, P.lever); }
        if (waterEnv && waterEnv.wave >= BN_CPU.wave) pitchT = Math.min(pitchT, P.rough);
      }
      // ウィリーターン (d156): only the top riders, only to cut inside (差し・まくり差し), and only on a motor they know will lift it
      if (WL_CPU.on && WILLIE.on && prof.top && b.cap <= 0 && !env.caution && !env.cruise) {
        const sashiNow = (mem.turnRole && mem.turnRole.role === 'sashi') || /sashi/i.test(String(mem.tacticNow || tactic || ''));
        if (Math.abs(o.steer) < 0.1) mem.wilArm = false;
        else if (sashiNow && !mem.wilArm && Math.abs(o.steer) > 0.5 && Math.abs(b.yaw) > 0.3 && thrT > 0.9 && !(b.hop > 0.02) && !(b.cav > 0) && (b.wakeBump || 0) < 0.25 && willieOdds(b) >= (WL_CPU[prof.kinen ? 'KINEN' : 'TOP'])) { mem.wilArm = true; mem.wilGo = true; }
        if (b.wilT > 0) { pitchT = Math.min(pitchT, WL_CPU.pitch); thrT = 1; }
      }
      // 後ろ重心の跳ね上げ (d174, まえ): A1 and up, only when racing someone (env.fight), throw their weight back as a turn lets go, then get straight back down
      const TP = TRIM_CPU[prof.kinen ? 'KINEN' : prof.top ? 'TOP' : prof.name];
      if (TRIM_CPU.on && TP && b.cap <= 0) {
        const yawA = Math.abs(b.yaw || 0);
        const TC = TRIM_CLS[prof.kinen ? 'KINEN' : prof.top ? 'TOP' : prof.name] || TRIM_CLS.A2;
        if (yawA > TRIM_CPU.inYaw) { if (!mem.tpArm) mem.tpYaw = Math.max(0.2, TC.yaw + gauss() * TC.sd); mem.tpArm = true; }
        else if (mem.tpArm && yawA < (mem.tpYaw ?? TRIM_CPU.outYaw)) {
          mem.tpWait = (mem.tpWait || 0) + dt;   // wait for the stern to stop sliding (slip counts as a mistimed pop)
          if (Math.abs(b.slip || 0) > TRIM.slip0 * TRIM_CPU.slipK && mem.tpWait < TRIM_CPU.waitMax) { /* wait */ }
          else { mem.tpArm = false; mem.tpWait = 0;
          if (env.fight && Math.abs(b.slip || 0) <= TRIM.slip0 * TRIM_CPU.slipK && !env.caution && !env.cruise && !(b.wilT > 0) && !(b.hop > 0.02) && thrT > 0.9 && b.v > TRIM_CPU.vMin && b.v < TRIM_CPU.vMax && simRandom() < TP) { mem.tpGo = true; mem.tpUp = TRIM_CPU.hold; } }
        }
        if (mem.tpUp > 0) { mem.tpUp -= dt; pitchT = Math.min(pitchT, TRIM_CPU.pitch); }
      }
      if (prof.noLift && !(prof.storm && stormDay()) && fleet && fleet.raceOn && !env.caution && !env.cruise && !env.retire && !(mem.emergency > 0)) thrT = Math.max(thrT, prof.noLift);   // d203 羽美: hardly ever lets go of the lever
      if (b.cap > 0) { thrT = 0; rollT = 0; pitchT = 0; }
      // d497 失速させない (女王決定戦の選手: prof.holdV): round the mark with the speed already gone, more rudder and less lever only stops the
      // boat (then 8–20 s to get back on the plane) — she opens the lever and eases the rudder instead, and takes the wider way round
      if (prof.holdV && HOLD_V.on && b.cap <= 0 && b.v < HOLD_V.from && !env.caution && !env.cruise && (Math.abs(b.yaw) > 0.25 || Math.abs(b.x) > MK - 25)) {
        const k = clamp((HOLD_V.from - b.v) / (HOLD_V.from - HOLD_V.full), 0, 1), c = Math.cos(b.a), sn = Math.sin(b.a);
        // the bow is on the buoy or the 消波装置, or will be within 21 m: leave the turn as it was, all the rudder and an easy lever.
        // Further off (to 45 m) only the rudder is given back: she came round too far and needs all of it to clear the mark
        const hits = d => { const x = Math.abs(b.x + c * d), y = Math.abs(b.y + sn * d); return y < 1.8 && x > MK - 34 && x < MK + 2.5; };
        const buoy = [3, 6, 9, 12, 15, 18, 21].some(hits), far = [24, 27, 30, 33, 36, 39, 42, 45].some(hits);
        const shut = env.others.some(q => { if (q === b || (q.src || q) === b) return false; const dx = q.x - b.x, dy = q.y - b.y, f = dx * c + dy * sn; return f > 0 && f < HOLD_V.ahead && Math.abs(-dx * sn + dy * c) < 1.8; });
        if (!buoy) {
          thrT = Math.max(thrT, k * (shut ? HOLD_V.shut : HOLD_V.thr));
          if (!far) { const sm = 1 - k * (1 - HOLD_V.steer); steerT = clamp(steerT, -sm, sm); }
        }
      }
      // d498 マークの外を回る: coming round slowly the hull swings faster than it travels, and points at the buoy or inside it — onto the mark, the
      // 消波装置, or down the wrong side of it (then a whole loop to come back: 30 s lost). Where she will be in a moment, the way she moves must
      // still clear the mark on its outside; if not, the rudder comes back until it does
      if (prof.holdV && ROUND_OUT.on && fleet && fleet.raceOn && b.cap <= 0 && b.v < ROUND_OUT.from && !env.caution && !env.cruise) {
        const RO = ROUND_OUT, mx = b.x > 0 ? MK : -MK, w = b.yaw || 0, vl = b.vl || 0, slip = Math.atan2(vl, Math.max(4, b.v));
        let e = 0;
        for (const t of RO.t) {
          const h = b.a + w * t * 0.5, ch = Math.cos(h), sh = Math.sin(h), px = b.x + (ch * b.v - sh * vl) * t, py = b.y + (sh * b.v + ch * vl) * t, D = Math.hypot(mx - px, py);
          if (D > RO.near) continue;
          const d = b.a + w * t + slip - Math.atan2(-py, mx - px), off = Math.atan2(Math.sin(d), Math.cos(d));   // which way she moves, from the bearing of the mark (− = inside it)
          if (off > -Math.PI / 2) e = Math.max(e, Math.asin(Math.min(1, RO.r / D)) - off);
        }
        if (e > 0) steerT = Math.min(1, steerT + e * RO.k * clamp((RO.from - b.v) / (RO.from - RO.full), 0, 1));
      }
      // …and on the straight the way out of a turn can point across the centre line (内側航走, 6着扱い): kept on her own side of it
      if (prof.holdV && ROUND_OUT.on && fleet && fleet.raceOn && b.cap <= 0 && Math.abs(b.x) < MK - 12 && b.v > 5) {
        const c = Math.cos(b.a), side = Math.sign(c), y1 = side * (b.y + (Math.sin(b.a) * b.v + c * (b.vl || 0)) * ROUND_OUT.midT);
        if (Math.abs(c) > 0.5 && b.y * side > 0 && y1 < ROUND_OUT.midY) steerT = Math.min(1, Math.max(steerT, 0) + (ROUND_OUT.midY - y1) * ROUND_OUT.midK);
      }
      o.thr += (thrT - o.thr) * (1 - Math.exp(-6 * dt));
    }
    if(lab.active && mem.labTrace.mode!=='racing')Object.assign(mem.labTrace,{cpuTargets:{thr:thrT,steer:steerT,roll:rollT,pitch:pitchT},targetInputs:{thr:thrT,steer:steerT,roll:rollT,pitch:pitchT},numericOverride:false,overrideSuppressed:!!env.labDirective});
    o.steer += (steerT - o.steer) * (1 - Math.exp(-prof.react * (mem.emergency > 0 ? 3 : 1.6) * dt));
    o.roll += (rollT - o.roll) * k;
    o.pitch += (pitchT - o.pitch) * k;
    if (mem.knOn && mem.kn && mem.kn.ph === 'piv' && HAYAMI.direct) { o.thr = thrT; o.steer = steerT; o.roll = rollT; o.pitch = pitchT; }   // d440 速水's pivot: straight from まえ's trigger and stick, no CPU easing
    if (mem.wilGo) { o.willie = true; mem.wilGo = false; }
    if (mem.tpGo) { o.trimSnap = true; mem.tpGo = false; }
    return o;
  }
  return { prof, trait, drive, reset, out: o, dumping: q => mem.dumpT > 0 && mem.dumpQ === q, mem };
}

/* ---------- 6-boat demo race ----------
   Each boat: class (A1–B2 driver profile), entry preference, course, slow/dash start, first-turn tactic. */
const HOLD_V = { on: true, from: 12.5, full: 9, thr: 1, shut: 0.4, ahead: 7, steer: 0.6, wFrom: 11, wFull: 5, wMin: 0.25 };   // d497 m/s: starts to open below `from`, all of it by `full`; lever / with a boat right in front; most rudder
const ROUND_OUT = { on: true, from: 17, full: 14, t: [0.05, 0.4, 0.8], near: 30, r: 3, k: 8, touch: 0.6, midT: 0.9, midY: 1.5, midK: 0.2 };   // d498 m/s below which it looks; s ahead; m from the mark; m the hull centre clears it by; rudder per rad; touch = chance of going over in a contact, against other races
const STRAIGHT_X = MK - 23;   // |x| below this is straight water
const WALL_AVOID = { t: 1.0, gap: 4, k: 0.8 };   // d237: s ahead it looks; m of water it wants between it and the wall; how hard it turns off
const SASHI_ORDER = { tactics: ['sashi', 'sashiWin', 'sashiPlace', 'wall'], at: 30, atWall: 18, alongside: 2.5, clear: 4, thr: 0.55, win: { clear: 2.5, thr: 0.72 } };
const CAUTION_V = { near: 10, k: 0.25, far: 21, turn: 13, turnK: 0.12 };
// 着順確定: the last boat must be this far (m) past the wreck as well as round the next turn mark.
// Until then they still race, except within `near` m of a wreck: there it is 徐行, outside it, no passing.
const CAUTION_LOCK = { past: 10, near: 25, along: 4, lap: 0.5 };
// 追い抜き禁止区間: from 150 m before the turn mark the wreck lies toward (1M: the start line; 2M: the middle of the
// back straight — the riders' own agreement) to `past` m beyond the wreck. Inside it the boat ahead goes first
// (side by side: the inside one); everywhere else it is still a race.
const CAUTION_ZONE = { past: 20, yield: 10 };   // yield: closer than this (m) to the boat that goes first → lever off, sit up   // lap: the last boat runs at least this share of a lap before the pass that fixes it   // along: closer than this (m, along the course) counts as side by side
const CAUTION_TURN = { reach: 50, clear: 9, maxR: 44, minR: 12 };   // a wreck within reach (m) of a turn mark: keep clear m from it, the circle at most maxR (minR when squeezing inside)
const nearWreck = (b, d) => fleet.wrecks.some(w => Math.hypot(w.x - b.x, w.y - b.y) < d);   // m/s at the wreck, gain per m away, cap away from it
// 流れ: how often the 逃げ swings wide off 1M (by class), and how much more under pressure / after a poor start
const NIGE_GUARD = { on: true, at: 60, behind: 3, lat: 25, R: 4, gap: 2.5, sashiCut: 6 };   // d246: decided this far before 1M; a まくり boat no more than this far behind / this far out; extra radius / buoy gap; the 2's tighter 差し
const NIGE_NAGARE = { p: { TOP: 0.1, A1: 0.13, A2: 0.18, B1: 0.24, B2: 0.3 }, press: 0.15, late: 0.15, tail: 0.1, R: 3.5, gap: 2 };   // m before 1M; overlap window (m behind / ahead of the inside boat); lever while yielding
const MAKURI_LINE = { off: 4, offAhead: 2.2, wall: 3, maxGap: 26, behind: 8 };   // m outside the target boat's line (まくり / 壁); ignore inside boats this far behind
// the boat a まくり goes over: the nearest one inside me (on the home side) that isn't already well beaten
function innerTarget(b, env) {
  if (!env.others) return null;
  let best = null;
  for (const q of env.others) {
    if (q === b || q.cap > 0 || q.y < 0 || q.y >= b.y - 0.5 || b.x - q.x > MAKURI_LINE.behind) continue;
    if (!best || q.y > best.y) best = q;
  }
  return best;
}
const HESAKI_PLAY = { until: 0.5, firstMax: 3.5, firstK: { calm: 0.7, normal: 1, aggr: 1.3 }, firstPre: 5, sashiP: { calm: 0.6, normal: 0.45, aggr: 0.3 }, liftThr: 0.55,
  checkP: { calm: 0.35, normal: 0.5, aggr: 0.65 }, checkOut: 1.5, checkLate: 3, earlyPre: 4, holdD: 2.2 };   // d172 舳先がかかった時の駆け引き (see the turn code)
const TURN_ORDER = { dropSashi: true, dropLead: 2, dropRoom: 1, commitLead: 3.0, startedA: 0.3, alongX: 7, overOff: 2, swellOver: 2, slotOff: 3, swellOut: 4, swellWide: 5, others: 3, sashiMin: 4, forceRoom: 3.5, wideOff: 5, waitThr: 0.7, yieldMargin: 2.5, zone: 38, ahead: 2.0, lat: 16, room: 5, sashiIn: 3.5, outOff: 4, yieldThr: 0.65, sashiThr: 0.9, sashiClear: 4 };
// how far off the buoy a boat is: running in, its distance off the buoy's line; going round, its radius
function gapOffMark(q) { const mk = COURSE.marks[0]; return q.x < mk.x ? Math.abs(q.y - mk.y) : Math.hypot(q.x - mk.x, q.y - mk.y); }
// my part in the 1M turn order (see the driver): 'mark' (I turn first), 'yield', 'sashi' or 'out'
// a boat seen from the other straight: the course turned round about its centre
const mirrorBoat = o => ({ x: -o.x, y: -o.y, a: o.a + Math.PI, v: o.v, cap: o.cap, src: o });
const sameBoat = (o, b) => (o.src || o) === (b.src || b);
function turnRoleOf(b, env, style) {
  // no swinging out wide into a boat that is right there on my outside
  if (style === 'wide' && env.others.some(o => !sameBoat(o, b) && o.cap <= 0 && o.y > b.y + 0.5 && o.y - b.y < 7 && o.x - b.x > -4 && o.x - b.x < 8)) style = 'normal';
  // an outside boat clear in front of me (舳先もかかっていない) is crossing to the buoy → let it go
  // an inside boat in front of me, or still overlapping me → I can't have the buoy: 差し inside it if there is water, else round the outside
  let yieldTo = null, inner = null, innerD = Infinity;
  const ins = [];   // the boats inside me that I am not clearly in front of
  for (const o of env.others) {
    if (sameBoat(o, b) || o.cap > 0 || o.y < -3 || o.x < MK - 70 || Math.abs(o.y - b.y) > TURN_ORDER.lat) continue;
    // an outside boat clearly in front — or one going flat out round the outside (叩き／まくり) with its nose in front: I turn after it
    if (o.y > b.y + 0.5) { const oc = (o.src || o).commitTurn; if (((o.x - PLAN_HULL.stern) - (b.x + BOW_TIP) >= CLEAR_AHEAD + TURN_ORDER.yieldMargin || (oc && o.x - b.x > TURN_ORDER.commitLead)) && (!yieldTo || o.x > yieldTo.x)) yieldTo = o; continue; }   // clearly in front — not just a nose
    if (o.y >= b.y - 0.5) continue;
    if ((b.x - PLAN_HULL.stern) - (o.x + BOW_TIP) >= CLEAR_AHEAD + TURN_ORDER.yieldMargin) continue;
    if (wallTarget(o) && (b.x - PLAN_HULL.stern) - (o.x + BOW_TIP) >= 0) continue;   // d305 (まえ: 最内差しが簡単): the player inside me gets the buoy only with its bow in past my stern (舳先がかかる) — not from behind it
    if (style === 'commit' && b.x - o.x > TURN_ORDER.commitLead) continue;   // going flat out with my nose in front: it turns after me (the same test it uses)   // clearly in front of it (the same test it uses to give way): no obstacle
    ins.push(o);
    const d = (b.y - o.y) + Math.max(0, b.x - o.x) * 0.5;
    if (d < innerD) { innerD = d; inner = o; }
  }
  // the lever (yield to a boat crossing in front) and the line (relative to the boats inside) are separate calls
  // committed (4カドが叩きにいった): no lifting for anyone — it goes round flat out, outside the buoy
  const flat = style === 'commit' || style === 'follow';
  const y = yieldTo && !flat ? { yieldTo } : flat ? { commit: true } : {};
  if (style === 'commit' && !inner) return { role: 'out', over: true, ...y };
  if (style === 'follow') return { role: 'wide', q: inner, qGap: ins.length ? Math.max(...ins.map(gapOffMark)) : 0, ...y };   // 連動のまくり: wide of the buoy, flat out
  // 待つ: the inside is a scramble → lift, let them all swing out, then take the inside behind them
  if (style === 'wait') {
    let busy = 0;
    // still busy until every boat inside is through in front of me (stern past my bow) — only then cut in behind them
    for (const o of env.others) if (!sameBoat(o, b) && o.cap <= 0 && o.y > -6 && o.y < b.y - 0.5 && o.x - b.x > -6 && !clearAhead(o, b)) busy++;
    return busy >= 1 ? { role: 'wait', busy, ...y } : { role: 'waitIn', ...y };
  }
  if (!inner) return style === 'wide' && yieldTo ? { role: 'wide', ...y } : { role: 'mark', ...y };
  // going round the outside: outside every inside boat's arc, not just the nearest one's
  const qGap = Math.max(...ins.map(gapOffMark));
  // water inside it: once it is round the buoy, its radius; still running in, it will tighten up by a few metres yet
  const room = inner.x >= MK - 5 ? qGap : qGap - 3;
  // 差し needs the inside boat to be in front (I go through behind it); alongside it there is no way in
  if (style === 'wide') return { role: 'wide', q: inner, qGap, ...y };   // 外を全速で: never mind the gap inside
  // commit: the boat it was hammering tightened up to the buoy → 大まくり round the outside; it swung wide → まくり差し through the gap
  // 差し / まくり差し: every inside boat must be in front of me (stern past my bow) — then look for a way through.
  // Their lines round the buoy are arcs at different distances off it; the gap between the buoy and the innermost arc
  // is the 差し, a gap between two arcs (a まくり swinging the others out) is the まくり差し. Take the innermost one wide enough.
  if (ins.every(o => clearAhead(o, b))) {
    const arcs = ins.map(o => { const g = gapOffMark(o); return o.x >= MK - 5 ? g : g - 3; }).sort((p, q) => p - q);
    let prev = 0;
    for (const g of arcs) {
      const w = g - prev, need = style === 'force' ? TURN_ORDER.forceRoom : TURN_ORDER.room;
      if (w >= need) {
        const gapT = prev === 0 ? g - TURN_ORDER.sashiIn : prev + TURN_ORDER.slotOff;   // inside the arc / just outside the inner one
        return { role: 'sashi', q: inner, qGap, room: g, gapT, between: prev > 0, forced: style === 'force' && w < TURN_ORDER.room, ...y };
      }
      prev = g;
    }
  }
  // 混雑回避: alongside the inside boat(s) rather than in front — don't swing round the outside of the whole pack;
  // ease a touch, drop in behind its stern and take the water inside its arc (突けるならイン)
  if (TURN_ORDER.dropSashi && style !== 'commit' && style !== 'wide' && ins.every(o => o.x - b.x > -TURN_ORDER.dropLead)) {
    const arcs = ins.map(o => { const g = gapOffMark(o); return o.x >= MK - 5 ? g : g - 3; }).sort((p, q) => p - q);
    let prev = 0;
    for (const g of arcs) {
      if (g - prev >= TURN_ORDER.room + TURN_ORDER.dropRoom) {
        const gapT = prev === 0 ? g - TURN_ORDER.sashiIn : prev + TURN_ORDER.slotOff;
        return { role: 'sashi', q: inner, qGap, room: g, gapT, between: prev > 0, drop: true, ...y };
      }
      prev = g;
    }
  }
  // already in front of them all (just not by enough to cut across): over the top, close outside them — まくり
  return { role: 'out', q: inner, qGap, over: style === 'commit' || ins.every(o => clearAhead(b, o)), ...y };
}
// how a rider means to take 1M, picked once on the run-in: 'normal' (read the boat in front), 'wide' (round the outside
// flat out — often worth places), 'force' (dive inside even through a small gap), 'wait' (outside boats only: when the
// inside is crowded, lift and turn late and tight behind them all — the 6コース 最内差し)
const COMMIT = { at: 25, lead: 3.5, dv: 1.0 };   // 叩き: decided this far past the slit; needs this lead (m) and this much more speed (m/s) than the boat inside
const SIDE_ON = { ang: 0.6, yaw: 0.3, cut: 0.95 };
/* d305 壁 (まえ: まくりと最内差しが簡単、スタートが決まらなくてもまくれる — CPUが安全のために引いているから。完全に前に出られた
   以外は内の艇は壁として抵抗、ぶつかって転覆したら無理に絞った側の責任; 斜行はあまり取らない代わりに、沈めた・沈んだら強引に行った
   方の責任; 強引なのはプレイヤーだからCPU同士の事故はあまり増えないはず): in a race, a CPU boat no longer lifts off or steers
   out of the way of a boat coming at it from the side unless that boat is clear ahead (its stern past my bow). It keeps its
   line and its drive — the boat forcing its way in takes the contact (see FORCE). Running up behind a boat is still avoided. */
const WALL_HOLD = { on: true, vsCpu: false, vs: null, clear: 0, ahead: 0.5 };   // d306 ahead: its middle this far (m) past my bow = it is in front of me (turned in first) → slow and let it go, as before   // vsCpu false: against the player only (all CPUs walling each other: 2M/1M contact accidents 2→7 per 48R); vs: boat numbers treated like the player (tests)
const FORCE = { on: true, minClose: 1.0, ahead: 0 };
WALL_HOLD.clear = BOW_TIP + PLAN_HULL.stern + CLEAR_AHEAD;
// d305: which of two touching boats forced it — the one moving in toward the other faster, by FORCE.minClose m/s or more
function forcerOf(A, B) {
  const ux = B.b.x - A.b.x, uy = B.b.y - A.b.y, d = Math.hypot(ux, uy) || 1, nx = ux / d, ny = uy / d;
  const vel = b => [Math.cos(b.a) * b.v - Math.sin(b.a) * (b.vl || 0), Math.sin(b.a) * b.v + Math.cos(b.a) * (b.vl || 0)];
  const [ax, ay] = vel(A.b), [bx, by] = vel(B.b);
  // the part of each velocity across the two boats' common heading (so plain running side by side at speed counts for nothing)
  const hx = Math.cos(A.b.a) + Math.cos(B.b.a), hy = Math.sin(A.b.a) + Math.sin(B.b.a), hl = Math.hypot(hx, hy) || 1, px = -hy / hl, py = hx / hl;
  const side = Math.sign(nx * px + ny * py) || 1;   // B is on this side of A, across the heading
  const cA = (ax * px + ay * py) * side, cB = -(bx * px + by * py) * side;   // m/s each moves toward the other
  if (cA - cB >= FORCE.minClose && cA > 0.3) return A;
  if (cB - cA >= FORCE.minClose && cB > 0.3) return B;
  return null;
}
const wallTarget = o => { if (!WALL_HOLD.on || !fleet || !fleet.raceOn || fleet.caution) return false; const q = o.src || o, r = fleet.boats.find(x => x.b === q); return !!r && !r.dq && (WALL_HOLD.vsCpu || r.player || !!(WALL_HOLD.vs && WALL_HOLD.vs.includes(r.no))); };
function wallHold(b, q, priority, fwd) {
  if (!WALL_HOLD.on || priority || !fleet || !fleet.raceOn || fleet.caution || q.cap > 0 || b.cap > 0) return false;
  const qr = fleet.boats.find(r => r.b === q); if (!qr || qr.dq || qr.out || qr.flying) return false;
  if (!WALL_HOLD.vsCpu && !qr.player && !(WALL_HOLD.vs && WALL_HOLD.vs.includes(qr.no))) return false;
  const fx = Math.cos(b.a), fy = Math.sin(b.a), along = (q.x - b.x) * fx + (q.y - b.y) * fy;
  // its stern (along its own heading) past my bow by the clear margin: it is in front — give it the water as before
  const sAlong = along - PLAN_HULL.stern * Math.cos(wrapRad(q.a - b.a));
  if (sAlong - BOW_TIP >= CLEAR_AHEAD) return false;
  // d306 (まえ: 横っ腹にまっすぐ突っ込んでくる — 減速が間に合う距離で先にターンに入られたら内側が悪い): a boat whose middle is past my bow
  // is in front of me, not alongside — I lift and go behind it as before; the wall is only against a boat alongside (舳先がかかる程度)
  if (fwd > BOW_TIP + WALL_HOLD.ahead) return false;
  // straight up its stern, going my way: that is running into it from behind, not a side fight
  const sameWay = Math.abs(wrapRad(q.a - b.a)) < 0.5, lat = -(q.x - b.x) * fy + (q.y - b.y) * fx;
  if (sameWay && fwd > 1.5 && Math.abs(lat) < 1.6) return false;
  return true;
}   // d305: the boat closing in sideways faster (m/s more) is the one forcing — it carries the contact
const TBONE = { crossAng: 0.25 };   // d276: hit boat heading in across the other's line by more than this (rad) → it is the one that crossed   // giving way to a boat turning across: heading difference (rad), its turn rate (rad/s), how hard to lift
const KADO_UKE = { on: true, abortLead: 5, abortK: 8, makuriK: 10, msK: 8, touch: 5.5, liftLead: 4.5, liftP: { calm: 0.8, normal: 0.65, aggr: 0.45 }, liftT: 1.2, liftThr: 0.7, at: 0, maxLead: 4, lat: 9, p: { calm: 0.5, normal: 0.7, aggr: 0.85 }, lost: 6, won: 5, until: 85 };   // d245 カド受け（d247: 張らずに進路を保つ。1艇身＝5m前へ出たら外へ出てまくってよい）: from the slit; only if the dash is < this far ahead; chance by temper; m held off it; m/step out; gives up when it is this far ahead; done when this far in front of it
const MAKURI3 = { lead: 1.5, p: 0.6, wallP: { calm: 0.25, normal: 0.45, aggr: 0.65 } };   // 3コース: m in front of the 2 to go for it; chance; カド受けの壁 by temper
const FOLLOW = { p: { calm: 0.55, normal: 0.75, aggr: 0.9 }, off: 5 };   // 連動: chance to follow a 叩き from inside; how far outside it to run
// 外全速ターン: from how far before 1M it swings out; how far past the mark it pivots; the lane it keeps outside the
// boat inside; when to start the pivot (m before, at 20 m/s); lean, how far it sits up; heading to pivot to, then
// a crouched leaning arc (a little rudder) until it points down the back straight
// how hard a CPU sits up through a turn (1 = the old way). Sitting up grips but brakes hard: the player's flat carve showed
// the old CPU turn scrubbing to ~27 km/h where ~45 is there to be had.
const CPU_TURN = { upK: 0.5, easeK: 0.6, outLift: 0.3, inDodgeThr: 0.85 };
const FULLT = { on: false, from: 60, over: 0, minY: 18, maxY: 32, clear: 7, pivotPitch: 0, swingAt: -7, swingSteer: 0.15, swingPitch: 0, swingTo: 0.6, roll: 0.95, up: 0.7, pivotTo: 2.75, arcSteer: 0.1, arcPitch: 0.9, doneAt: 2.95, exitMinY: 12, driveT: 2.5, stagger: 0, swingMax: 8, forceCourse: 0, onlyCourse: 0 };
const TURN_STYLE = { waitLater: 0.1, wide: { calm: 0.3, normal: 0.25, aggr: 0.18 }, crowdWide: 0.3, force: { calm: 0.03, normal: 0.08, aggr: 0.2 }, wait: { 4: 0.08, 5: 0.15, 6: 0.3 } };
function turnStyleOf(b, env, trait, prof, first) {
  if (first && (trait.course ?? 1) === 1) return 'normal';
  if (HAYAMI.on && prof && prof.hayami && HAYAMI.style) return HAYAMI.style;   // d438 速水: in through whatever water there is
  let crowd = 0;
  for (const o of env.others) if (!sameBoat(o, b) && o.cap <= 0 && o.y > 0 && o.y < b.y && Math.abs(o.x - b.x) < 12) crowd++;
  const t = trait.temper || 'normal', r = simRandom();
  // waiting for the inside to sort itself out: on the first turn it is the outside courses' move; later, anyone with traffic inside
  // a crowd inside: going round it flat out (外を全速) usually beats sitting behind it, so most go wide rather than wait
  const pw = crowd >= 2 ? (first ? TURN_STYLE.wait[trait.course] ?? 0 : TURN_STYLE.waitLater) : 0, pwide = (TURN_STYLE.wide[t] ?? 0.25) + (crowd >= 2 ? TURN_STYLE.crowdWide : crowd ? TURN_STYLE.crowdWide / 2 : 0), pf = TURN_STYLE.force[t] ?? 0.08;
  return r < pw ? 'wait' : r < pw + pwide ? 'wide' : r < pw + pwide + pf ? 'force' : 'normal';
}
const MAKURI_CHECK = { at: 35, lead: 1.5, behind: 4, pMs: 0.5 };   // m before 1M it decides; m in front it needs; within m behind it may still まくり差し
const LREF = loopLen(13);
const FIXED_ENTRY = true;
// 起こし positions (m before the start line) by course, and the rare 3カド
const OKOSHI = { 1: [119, 129], 2: [124, 139], 3: [134, 149], 4: [170, 185], 5: [180, 195], 6: [180, 195] };   // d233 (まえ: ダッシュが強すぎ): slow +24 m (slit 64→67 km/h), dash −15 m
const KADO3_RATE = 0.03, KADO3_OKOSHI = [150, 165];   // d196: rate 0.08→0.03 (まえ: 3カド is rare)
const IDLE_V = 4.2;
// start timing: how far off each course reads the clock (± s), the share of that it adds as a safety margin,
// and the flat-out ST below which a boat near the line throws the lever off (放る) instead of going early
const ST_SPREAD = { 1: 0.05, 2: 0.11, 3: 0.11, 4: 0.08, 5: 0.10, 6: 0.10, kado: 0.08, def: 0.10 };   // 4カド (and 3カド) is the easiest start after the 1
const ST_MARGIN = 0.5, HOU_AT = 0.01;
// d195 (まえ: the slow start was worse than the dash): a dash boat starting from rest (進入あり) aimed 0.08 s early to make up for
// climbing onto the plane, but its own read already covers that — it crossed ~0.045 s earlier than it meant to. Now 0.025.
const START_REST = 0.025;
const START_MODE = { shobu: 0.05, pin: 0.10, antei: 0.15 };
// d404 (まえ: スタートは全体的に遅く、.00 が乱発されてる、.10 を基準に、A1記念とか .05 以下だらけ): every aim that much later, and the early side of the error
// tighter (a rider who sees he is early holds back) — early: 安定/ドンピシャ, earlyShobu: 勝負駆け (was 0.6 / 1)
const START_TUNE = { late: 0.035, early: 0.4, earlyShobu: 0.7 };
// how hard each spot is to time (× sd), by course: the 1コース is the easiest to read, harder the further out.
// A dash boat (any course) times it from a run-up — harder still, but it crosses with the speed on.
// margin: how much later (× its extra error) an outside boat aims to stay clear of a フライング
const START_COURSE = { by: [0.3, 0.72, 1.0, 1.25, 1.45, 1.65], dash: 1.3, margin: 0.5, outSpec: 1.7 };   // outSpec ≈ the old 6コース dash (1.5 × 1.15): 羽美 keeps her start
// d231 (まえ: 1コースはトップスタートを切りやすい — 外の艇が見えるから遅れにくい。ダッシュはスピードが乗っている分の微調整が
// しにくく、大時計を見ていると内の動きが見えない。ただし羽美のような6枠専門はスタートに強い): 1 .4→.3, outer 1.2/1.35/1.5→1.25/1.45/1.65,
// dash 1.15→1.3. A 6枠専門 (prof.wideOut) times it like it is home: outSpec (as before d231)   // d195 (まえ: the 1コース is the easiest start): 1 .6→.4, 2 .85→.75
const START_PICK = { calm: { shobu: 0.04, antei: 0.4 }, normal: { shobu: 0.12, antei: 0.25 }, aggr: { shobu: 0.25, antei: 0.1 } };
const START_SHOBU_HOU = 0.75;   // going for 0.05, the chance it still throws the lever off when it would be early
function startModeOf(trait) {
  const p = START_PICK[trait.temper] || START_PICK.normal, r = simRandom();
  const shobu = p.shobu * (trait.shobuMul ?? 1);   // 勝負駆け (e.g. needing points on the last 予選 day) makes it likelier
  return r < shobu ? 'shobu' : r < shobu + p.antei ? 'antei' : 'pin';
}
// per-start error: sd (s), a bias added to the read, and the chance of a late one (凹み, +0.08〜0.25 s)
const START_FEEL = { TOP: { sd: 0.03, bias: 0, dent: 0.02 }, A1: { sd: 0.035, bias: 0, dent: 0.035 }, A2: { sd: 0.045, bias: 0, dent: 0.05 }, B1: { sd: 0.05, bias: 0, dent: 0.07 }, B2: { sd: 0.06, bias: 0, dent: 0.1 } };
// by class: how much of that extra outside-start difficulty it actually suffers
const ST_OUT = { TOP: 0.4, A1: 0.5, A2: 0.8, B1: 1.1, B2: 1.3 };
// 1コース逃げ: how far before 1M it eases the lever, to what (by class), and when it grips again (share of the arc)
// d152 (まえ: 記念 1'45" / A1 1'47" / B2 1'58" alone): every class aims at a circle a touch bigger (TURN_LINE_K) and runs
// closer to the buoy (TURN_GAP_K × its class gap); it turns half crouched (CUT_PITCH, the 記念 way) and sits up as the load nears the edge
const TURN_LINE_K = 1.05, TURN_GAP_K = 0.6;
const CUT_PITCH = { TOP: 0.35, A1: 0.35, A2: 0.3, B1: 0.25, B2: 0.2 };
for (const d of DRIVERS) { d.line *= TURN_LINE_K; d.gap *= TURN_GAP_K; }
// 込み合うターン: how near another boat must be (m), how far into the turn the lever stays down (share of the half circle), the lever by class
const WL_CPU = { on: true, KINEN: 0.6, TOP: 0.75, pitch: -0.4 };
// 後ろ重心の跳ね上げ (d174): chance per turn exit by class (A2 and below don't), when (yaw falling from inYaw past outYaw, speed
// vMin–vMax m/s, lever in), and how long and how far back the body goes before crouching again
// d270 (まえ: A2以上はターン立ち上がりの後ろ重心を使う、クラスが上がるほど効果的): A2 joins; the better the class, the more
// often and the better timed — it waits until the boat has come out of the turn (yaw under yaw), the lower classes throw it while
// still turning (past TRIM.misYaw the push is lost and the prop may let go), each turn ± sd
const TRIM_CLS = { KINEN: { yaw: 0.25, sd: 0.02 }, TOP: { yaw: 0.26, sd: 0.03 }, A1: { yaw: 0.3, sd: 0.05 }, A2: { yaw: 0.36, sd: 0.08 } };
const CHASE = { on: true, range: 45, battle: 20, goMul: 1.5 };   // d270: m along the course to the boat ahead; × the class's chance of a 攻めのターン (also at 1M) while chasing
const TRIM_CPU = { on: true, KINEN: 0.95, TOP: 0.9, A1: 0.75, A2: 0.55, inYaw: 0.45, outYaw: 0.25, vMin: 9, vMax: 19, hold: 0.15, pitch: -0.8, slipK: 0.8, waitMax: 0.8, fight: 25 };   // odds of the bow coming up (willieOdds) they need before trying
const BN_CPU = { on: true, hard: 2.5, high: 0.25, wave: 8, TOP: { up: -0.3, hold: 0.35, lever: 0.85, rough: 0.5 }, A1: { up: -0.25, hold: 0.3, lever: 0.85, rough: 0.4 },
  A2: { up: -0.2, hold: 0.25, lever: 0.8, rough: 0.35 }, B1: { up: -0.1, hold: 0.2, lever: 0.75, rough: 0.3 }, B2: { up: 0, hold: 0.15, lever: 0.7, rough: 0.2 } };
const CROWD_DROP = { on: true, r: 10, until: 0.45, lever: { TOP: 0.75, A1: 0.7, A2: 0.66, B1: 0.6, B2: 0.56 } };
const NIGE_DROP = { at: 12,   /* d233: 22→12 m — the 逃げ eases the lever later, so a dash boat can't sweep over it as easily */ regrip: 0.2, lever: { TOP: 0.76, A1: 0.72, A2: 0.68, B1: 0.62, B2: 0.58 } };   // steady speed with the lever shut (m/s)   // demo: every boat takes its own number's course, 3 slow / 3 dash
let demoCpuMode='course-v1';   // d181 (まえ): コース別作戦 is the standard now; 'legacy' = the CPU up to d180 (設定で切替)
let fleet = null, simSpeed = 1.5, sgMode = false;   // demo playback speed; the race clock always shows real race time

function pickW(pairs) { let r = simRandom() * pairs.reduce((a, p) => a + p[1], 0); for (const [v, w] of pairs) { if ((r -= w) < 0) return v; } return pairs[0][0]; }

// d408 (まえ: モーターの伸びだけの最高速は 81.5 km/h まで): a one-off race's motor — below par as before (down to 0.95), above par
// squeezed to MOTOR_TOP.max (was 1.04 = 83 km/h)
const MOTOR_TOP = { max: 1.023 };
// d440 (まえ 2026-12-12: 伸び△で最高速75km/hは道中で追いつかれすぎ) — the worst motor's floor 0.95 → 0.975 (≈77–78 km/h, 1–2 below an average one)
const NOBI_FLOOR = 0.975;
const motorNobiDraw = u => { const x = NOBI_FLOOR + u * (1.04 - NOBI_FLOOR); return x > 1 ? 1 + (x - 1) * (MOTOR_TOP.max - 1) / 0.04 : x; };
// d172 体格 (SETSU.body): drawn for 節間 riders in setsu.js; a one-off race draws its riders' bodies from a hash of the
// motors it already drew (no simRandom — the race's own random sequence is untouched)
function weightDraw(sex, h, rnd = Math.random) { const B = SETSU.body, dh = h != null ? (h - B.hMean[sex === 'f' ? 'f' : 'm']) * B.wPerCm : 0; return Math.round(((sex === 'f' ? 45.5 + rnd() * 3 + rnd() * 2.5 : 50.5 + rnd() * 3.5 + rnd() * 3) + dh) * 2) / 2; }
// d172 身長: around the sex's mean, capped at the 養成所 limit — and a few who grew after debut
function heightDraw(sex, rnd = Math.random) {
  const B = SETSU.body, g = (rnd() + rnd() + rnd() - 1.5) * 2;   // ≈ N(0,1)
  let h = Math.min(B.hMax, B.hMean[sex === 'f' ? 'f' : 'm'] + g * B.hSd);
  if (rnd() < B.growP) h = B.hMax + 1 + rnd() * (B.growMax - 1);
  return Math.round(h);
}
// what the race engine takes from a body: grip (monkey kick, reach) and air drag (frontal area)
const bodyBand = h => { const B = SETSU.body; return h <= B.small.max ? B.small : h >= B.big.min ? B.big : null; };   // d406
const bodyRace = h => { const B = SETSU.body, k = bodyBand(h); return { bodyGrip: 1 + (h - B.ref) * B.gripPerCm + (k ? k.grip : 0), bodyDrag: 1 + (h - B.ref) * B.dragPerCm + (k ? k.drag : 0), bodyShove: k ? k.shove : 1 }; };
function bodyRows(rows) {
  for (const r of rows) {
    if (r.body) continue;
    let a = Math.floor((r.motor.deashi * 7919 + r.motor.nobi * 104729 + r.motor.mawari * 15485863) * 1000) ^ (r.no * 2654435761);
    const rnd = () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    const sex = rnd() < SETSU.body.femaleP ? 'f' : 'm', height = heightDraw(sex, rnd), weight = weightDraw(sex, height, rnd), min = SETSU.minWt[sex];
    r.body = { sex, height, weight, rideWt: Math.max(weight, min) };
    r.motor.weightK = 1 - (r.body.rideWt - min) * 0.003; r.motor.weightGrip = 1 + (r.body.rideWt - min) * 0.005;
  }
  return rows;
}
// the six riders for a race: class, entry preference, temperament, motor. SG: all A1 with a few トップクラス, one of them 記念クラス.
function newRows(fixedEntry) {
  const rows = [];
  for (let no = 1; no <= 6; no++) {
    const pi = sgMode ? 0 : pickW([[0, 2], [1, 3], [2, 3], [3, 2]]);   // SG: everyone is A1
    const pref = fixedEntry ? 'waku' : pickW([['waku', 8], ['in', 1.0], ['out', 1.2]]);
    rows.push({ no, prof: DRIVERS[pi], pref, key: no + (pref === 'in' ? -2.6 : pref === 'out' ? 2.6 : 0) + simRandom() * 0.1,
                temper: pickW([['calm', 3], ['normal', 5], ['aggr', 2]]), motor: { deashi: 0.94 + simRandom() * 0.12, nobi: motorNobiDraw(simRandom()), mawari: 0.95 + simRandom() * 0.1 }, col: LANE_COL[no - 1] });
  }
  if (sgMode) {
    const n = pickW([[1, 5], [2, 4], [3, 1]]);
    rows.slice().sort(() => simRandom() - 0.5).slice(0, n).forEach((r, i) => { r.prof = DRIVERS.find(d => d.top && !d.kinen === !!i); });   // d140: the first one is 記念クラス
  }
  return bodyRows(rows);
}
// give a boat its course for the race: lane, start style, first-turn plan, and a fresh CPU driver
function applyCourse(r, course, slow, kado, okoshi) {
  const mode=lab.active?(lab.config?.cpuMode||'legacy'):demoCpuMode;
  let tactic = course === 1 ? 'nige'
    : kado ? 'makuri'
    : course === 2 ? 'sashi'   // 2コース goes in 差し構え; on the run-in it may grip or wall instead
    : course === 4 && !slow ? pickW([['makuri', 7], ['sashi', 3]])
    : pickW([['sashi', 5], ['makuri', 5]]);
  if(mode===COURSE_CPU.version)tactic=COURSE_CPU.courses[course].base;
  const laneY = laneYOf(course);
  // コース相性: on a course it likes it rides to win (bolder), on one it doesn't it rides for a place (safer)
  const aff = r.skill && r.skill.course ? r.skill.course[course - 1] : 50, tMap = ['calm', 'normal', 'aggr'];
  const tEff = r.skill ? tMap[clamp(Math.round({ calm: 0, normal: 1, aggr: 2 }[r.temper] + (aff - 50) / 22), 0, 2)] : r.temper;
  const rT = r.temper; r.temper = tEff;
  r.trait = { cpuMode:mode,contactMode:mode===COURSE_CPU.version?'priority':'normal',dumpOk:true,squeezeMode:mode===COURSE_CPU.version?'lead':'legacy',course, laneY, tactic, slow, kado, okoshi, temper: r.temper, lineOff: simRandom() * 2.5, dump: TEMPER[r.temper].dump, care: TEMPER[r.temper].care,
              tsuke: ({ TOP: 0.8, A1: 0.7, A2: 0.55, B1: 0.35, B2: 0.2 }[r.prof.name] || 0.4) + (r.temper === 'aggr' ? 0.15 : 0) + (r.prof.mitsuki && typeof QC_MITSUKI !== 'undefined' ? QC_MITSUKI.tsuke : 0),
              pushMul: r.prof.mitsuki && typeof QC_MITSUKI !== 'undefined' ? QC_MITSUKI.pushMul : { calm: 0.5, normal: 1, aggr: 1.6 }[r.temper], flyRisk: r.prof.flyRisk ?? (RISK[r.prof.name] || RISK.B1).fly,
              aff, stSdMul: 1.25 - aff / 200, affGrip: 1 + (aff - 50) * 0.0004 };
  r.temper = rT;   // the rider's own nature stays; the race's mood is in trait.temper
  if (r.prof.mitsuki && MITSUKI_MS.on) r.trait.dump = MITSUKI_MS.dump;   // d494
  if (r.prof.trait) Object.assign(r.trait, r.prof.trait);   // d203: a named rider's own ways
  if (r.prof.slowTrait && slow) Object.assign(r.trait, r.prof.slowTrait);   // (and how she rides a slow start she doesn't like)
  r.drv = makeDriver(r.prof, r.trait);
  if (!r.player) r.inp = r.drv.out;
}
function raceFieldsInit(r) {
  r.wake = r.wake || []; r.prevY = r.b.y; r.vis = 0; r.st = null; r.laps = 0; r.past1M = false; r.fin = null; r.prog = boatBow(r.b).x - 1000; r.flying = false;
}
// チルト: CPU riders mostly sit at −0.5 inside; the dash courses go 0 / +0.5 for 伸び, and now and then a rider
// gambles on a big tilt (はね). The player picks their own in the settings. Called again once the course is known.
const MID_FX = 2;   // d248: how strongly a 6艇 motor's 回り足 shows in its 中速 band (it used to be felt ×2.5 mid-turn only)
// d509 ぶつかり耐性 (まえ 2026-12-27): 選手値 25 が基準（値は setsu.js QC_HIT、女王決定戦だけ）。ぶつけられた時に横へ飛ばされる強さと、舵が鈍る時間を割る。
// 押す側の強さと転覆のしやすさには入れない
const HIT_RES = { base: 25, k: 0.01 };
const HANE = { tilt: 3, p: 0.06, sgP: 0.03 };   // d192: share of races where the 6枠 CPU goes 3.0 (はね)
function fitMotor(r, course, again) {
  const b = r.b;
  b.deashi = r.motor.deashi; b.nobi = r.motor.nobi; b.mawari = r.motor.mawari || 0;
  b.mMid = r.motor.mid ?? (r.motor.mawari ? 1 + (r.motor.mawari - 1) * MID_FX : null);   // d248 (まえ: 回り足＝行き足): a 6艇レース motor's 回り足 is its 中速 band too (3段階, as in 節間)
  // d400: these three had slid into the comment above at d248 — the 節間's motor condition (wear, 安定性) and the temperature never reached the boat
  b.powerK = r.motor.powerK || 1; { const tf = tempFeet(waterEnv); b.tempLow = tf.tempLow; b.tempTop = tf.tempTop; }
  b.hullGrip = r.motor.hullGrip || 1; b.hullRide = r.motor.hullRide || 1; b.hullDrag = r.motor.hullDrag || 1;
  b.weightK = 1 - (1 - (r.motor.weightK || 1)) * (venueOf(VENUE.id).weightK || 1); b.weightGrip = r.motor.weightGrip || 1;
  Object.assign(b, bodyRace(r.prof && r.prof.rideBody ? r.prof.rideBody.height : r.body ? r.body.height : SETSU.body.ref));   // d511 rideBody: 上田
  b.hayami = !!(r.prof && r.prof.hayami);   // d438
  b.hitK = r.prof && r.prof.hitRes != null ? 1 + (r.prof.hitRes - HIT_RES.base) * HIT_RES.k : null;   // d509 ぶつかり耐性
  { // d409: how much the tilt gives this boat today (0–1) — from the motor it drew and the day's water, not from the race's random sequence
    const e = waterEnv || {}; let h = Math.floor((r.motor.deashi * 7919 + r.motor.nobi * 104729 + (r.motor.mawari || 1) * 15485863) * 1000) ^ (r.no * 40503) ^ Math.floor(((e.temp || 0) * 31 + (e.wind || 0) * 977 + (e.wave || 0) * 131 + (e.tideLv || 0) * 7) * 10);
    h = h + 0x6D2B79F5 | 0; let t = Math.imul(h ^ h >>> 15, 1 | h); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; b.tiltVar = ((t ^ t >>> 14) >>> 0) / 4294967296; }
  b.stabilizer = !!(waterEnv && waterEnv.stabilizer);
  const tm = venueTiltMax();   // d423 (まえ: 大村のチルトは −0.5〜1.5): the venue's tilt limit — no 3.0 (はね) there
  if (r.player) { b.tilt = Math.min(playerTilt, tm); b.tiltTurn = r.prof.tiltTurn || 0; return; }   // d489: riding as 羽美 the 3.0 turns the way hers does
  if (r.prof.tilt != null) { const pt = Math.min(r.umiIn ? UMI1.tiltIn : r.prof.tilt, tm); b.tilt = r.tilt = b.stabilizer ? Math.min(pt, STAB_TILT) : pt;   // d212 (まえ): 安定板の日に3.0は怒られる — tilt back to 0
    b.tiltTurn = r.prof.tiltTurn || 0; if (r.prof.tiltFit) b.tiltFit = clamp((b.nobi - r.prof.tiltFit[0]) / r.prof.tiltFit[1], r.prof.tiltFit[2], 1); return; }   // d203: a named rider rides her own tilt
  if (again && !r.tiltAuto) return;
  if (r.hane) { b.tilt = b.stabilizer ? STAB_TILT : Math.min(HANE.tilt, tm); return; }   // the はね boat keeps its 3.0 whatever course it ends up in
  r.tiltAuto = true;
  // d192 (まえ): a 3.0 is a 6枠 rider's gamble — it stays out in 6コース and goes for one big まくり (win or lose big)
  if (!again && !b.stabilizer && HANE.tilt <= tm && r.no === 6 && course === 6 && simRandom() < (sgMode ? HANE.sgP : HANE.p)) { r.hane = true; r.pref = 'out'; b.tilt = r.tilt = HANE.tilt; return; }
  const out = course >= 4 || (r.trait && r.trait.kado);
  b.tilt = Math.min(tm, out ? pickW([[-0.5, 2], [0, 4], [0.5, 3], [1, 1], [2, 0.3]]) : pickW([[-0.5, 8], [0, 2], [0.5, 0.4]]));
  r.tilt = b.tilt;
}
// d492 (まえ 2026-12-26): 甲斐の前付け — 1〜3枠では動かない、4枠から外の時に内へ入ろうとする、2コースまで（1コースは極稀に狙う）。
// 上田は連動して甲斐のすぐ外につける（内にいる時は甲斐を入れて隣に並ぶ）
const KAI_MAE = { from: 4, p: 0.85, one: 0.03, fixed: [[2, 5], [3, 4], [4, 2]] };   // fixed: ピット離れ省略の時に取るコースの重み
function kaiMae(rows, fixed) {
  const k = rows.find(r => r.prof && r.prof.kai && !r.player); if (!k) return null;
  const go = k.no >= KAI_MAE.from && simRandom() < KAI_MAE.p * namedDeter(rows), u = rows.find(r => r.prof && r.prof.ueda && !r.player);
  k.pref = go ? 'in' : 'waku'; k.maeFloor = go ? (simRandom() < KAI_MAE.one ? 1 : 2) : k.no;
  if (fixed) {
    k.key = k.no; if (!go) return null;
    const to = k.maeFloor === 1 ? 1 : pickW(KAI_MAE.fixed.filter(w => w[0] < k.no));
    k.key = to - 0.5; if (u) u.key = u.no >= to ? k.key + 0.01 : u.no;
  }
  return go ? { k, u } : null;
}
function setupFleet(rowsIn, runup = RUNUP) {
  humpSetup = true;
  const rows = rowsIn || newRows(FIXED_ENTRY);
  // entry: boats take courses by preference, inside first
  kaiMae(rows, true);   // d492
  rows.sort((a, b) => a.key - b.key);
  // 3カド: now and then the 3コース boat pulls back to dash from ~140 m, and then it's まくり or nothing
  const kado3 = FIXED_ENTRY && simRandom() < KADO3_RATE;
  const nSlow = FIXED_ENTRY ? (kado3 ? 2 : 3) : pickW([[3, 6], [2, 2], [4, 2]]);
  rows.forEach((r, i) => {
    const course = i + 1;
    const slow = course <= nSlow;
    const kado = demoCpuMode===COURSE_CPU.version?course===nSlow+1:kado3 && course === 3;
    // 起こし: where it opens the lever, metres before the line. It idles in from further back so that it
    // reaches that point just as the clock says go (the lever itself still goes by timing, for the ST).
    const [okLo, okHi] = kado ? KADO3_OKOSHI : OKOSHI[course] || OKOSHI[6];
    const okoshi = okLo + simRandom() * (okHi - okLo);
    const creep = Math.max(0, runup - (timeToLine(okoshi, IDLE_V, r.prof.cruise) - 0.1));
    const x0 = slitXAt(laneYOf(course)) - (okoshi + IDLE_V * creep) - BOW_TIP;   // d235: measured from the start line where this course crosses it
    applyCourse(r, course, slow, kado, okoshi);
    r.b = { x: x0, y: laneYAt(r.trait.laneY, x0), a: laneA(), v: IDLE_V, vl: 0, yaw: 0, porp: 0, cap: 0 };
    fitMotor(r, course);
    // d399: a boat that can't make its spot in the time there is (high tilt, heavy, chop — slow onto the plane) opens up from nearer in
    if (HUMP.on) { let ok = okoshi, tl; while ((tl = timeToLine(ok, IDLE_V, r.prof.cruise, true, r.b)) > runup - 0.4 && ok > 60) ok -= 5;
      if (ok < okoshi) { r.b.x = slitXAt(laneYOf(course)) - (ok + IDLE_V * Math.max(0, runup - (tl - 0.1))) - BOW_TIP; r.b.y = laneYAt(r.trait.laneY, r.b.x); } }
    raceFieldsInit(r);
  });
  rows.sort((a, b) => a.no - b.no);
  humpSetup = false;
  return rows;
}
function freshFleet(boats) {
  const f = { boats, order: [], rank: boats.slice(), focus: fleet ? fleet.focus : null, endAt: 0, raceStart: 0, rankT: 0, touchCool: {}, cutCool: {}, touches: 0, dumps: 0, rears: 0, cuts: 0, dqs: 0, finOrder: [], tsukeTry: 0, tsukeWin: 0, caution: false, lockOrder: [], wrecks: [], accidents: 0, pushTry: 0, pushFail: 0, cutsInside: 0, squeezes: 0, resists: 0, yields: 0 };
  for (const r of boats) r.wakesOthers = boats.filter(q => q !== r).map(q => q.wake);
  f.byCourse = {}; for (const r of boats) if (r.trait) f.byCourse[r.trait.course] = r;
  return f;
}

/* ---------- 進入 (pit-out and the fight for courses) ----------
   Follows the real flow of 待機行動, simplified:
     ピット離れ   boats sit in the pits; a lamp counts down and on "GO" each rider opens up. Reaction time plus
                  the motor's 出足 decides how cleanly it gets away (an early jump stalls it).
     小回り防止ブイ  out of the pits flat out, round the outside of the buoy beyond 1M, onto the back straight.
     バック側     running to 2M in lanes, inside to outside. A boat that gets ENTRY.steal m ahead of the boat inside
                  it takes its course (前付け). The inside boat may speed up to fight it off (抵抗).
     2マーク     round 2M; from passing it until the boat squares up to the start line it may 引く (pull back
                  to dash). Dash boats are placed from the outside; the rest go slow, inside first.
     回り直し     a boat still not facing the line well after the first one did goes round again: outermost.
     待機        each boat settles on its spot and sits nearly still. The big clock runs from the pit release:
                  1分40秒 to the start, as in the real thing; its hand sweeps the last 12 s and the race's own start
                  takes over (the player keeps the lever until the line).
     待機行動違反  (減点, not a DQ) 間隔不足 between the buoy and 2M, 接触 while waiting, crossing the start line
                  before the hand starts. Squaring up later than a boat outside you means
                  going outside it: no 割り込み. */
const ENTRY = {
  get pitX() { return VENUE.pitX; }, pitY: [24, 28.5, 33, 37.5, 42, 46.5], // ピット: at the back of the water past 2M on the home side (d235 住之江: 2Mの後ろ120m → x −262, was −280), bows toward 1M; 1号艇 innermost
  lamp: 3,                                          // s of lamp countdown before the release
  runR: k => 11 + 4.2 * k,                          // lane radius for slot k on the way round: outer boats swing round wide (clear of the far bank)
  vPull: 4.5,                                       // m/s backing away to the dash spot (引く: bow away from the slit)
  pullTurn: 8,                                      // s to swing round to face the line again, settle and square up
  hiku3: 0.3, hiku2: 0.03,                          // d196 (まえ: 3カド is rare, ~3%): chance a boat answers a 前付け by pulling to dash when only 2 / 1 boats would stay slow inside it (was 0.55 / 0.12)
  kado: { early4: 0.15, k3: 0.4, k2: 0.1, ample: 4, choice3: 0.06, plan3: 0.04 },   // d196: choice3 the 3 decides on its own to go カド (was KADO3_RATE 0.08); plan3 share of races where the 3 means to go カド from the pits (pulls once the 4 has)  // 4コース pulls early (by mistake) / 3カド and 2カド when that leaves time to spare
  pitRunOut: 6,                                     // m longer straight run per pit further out
  opp: { gap: 3, p: { calm: 0.12, normal: 0.3, aggr: 0.55 } },   // 隙: an outer boat this far ahead of the boat inside may go for its course (chance by temper)
  vBack: 9.5, vPush: 3, vTurn: 4.5, vBuoy: 8,                 // (fallback cruise) / extra m/s pushing for a course / rounding 2M / rounding the buoy (m/s)
  steal: 5, claimLead: 9.2,                        // コース主張: a claiming boat takes the inside course once it is 2艇身 (9.2 m) ahead of that boat
                                         // m ahead of the inside neighbour to take its course
  maeRate: 0.09,                                    // share of races where a CPU rider goes for 前付け (≈10% of races end with one; later a rider trait)
  resist: { calm: 0.35, normal: 0.55, aggr: 0.8 },  // chance an inside boat fights a 前付け off (+0.25 for the 1コース, less when many are going slow)
  fightLimit: { calm: 4, normal: 7, aggr: 11 },     // s of fighting before giving it up (+4 for the 1コース)
  fightV: 2.1,                                      // m/s two boats fighting for a course creep at in the waiting water (bows level, neither gives)
  tooDeep: 88,                                      // m: a fight projected to leave the 起こし shorter than this is given up
  hangA: 1.2,                                       // rad: bow off the line while hanging before squaring up
  faceRate: 1.5,                                    // m/s: square up once a straight idle from here would just fill the time
  total: 100,                                       // s from the pit release to the start (実際の待機行動 ≈ 1分40秒)
  rewindAfter: 16,                                  // s after the 3rd boat squares up: still not facing → 回り直し
  rewindBy: 30,                                     // s before the start: still not round 2M → 回り直し
  pitRun: [80, 100],                                // m run straight out of the pits flat out before turning for the buoy
  pitSteal: 9,                                      // m ahead of the inside boat at the end of that run: a late boat loses its course there
  swingRoom: 50,                                    // d235: m of water a boat keeps between where it rounds and the end of the course behind 2M
  dashSwing: 40,                                    // m further back than 2M a dash boat rounds (to come out ~200 m from the line)
  dashDepth: 56,                                    // m of extra run-up for a dash called the moment the boat leaves the pits (d194: 16→56, an early dash sits behind 250 m)
  gap: 6, gapT: 1.2,                                // 艇2つ分: closer than this behind a boat for this long = 間隔不足
  slowX: -141, dashX: -190,                         // d194: dash -196→-205; d233: slow -117→-141, dash -205→-190 (ダッシュが強すぎ)
  slowSwing: 22,                                    // d194 (まえ): m further back than 2M the slow boats round, so they square up behind the 150 m line                         // waiting spots (m before the line); a dash called early sits deeper
  playerDashFace: 20,                               // s before the start: the player's dash (lever automatic once 引く is pressed) squares up about now, then the lever is theirs
  react: { TOP: 0.08, A1: 0.1, A2: 0.14, B1: 0.2, B2: 0.28 },   // pit reaction (s) by class
  // d242 (まえ: ピット離れから小回り防止ブイの手前までは握りっぱなし、出遅れたらほぼ前に入られる、ブイは安全に回り、そのあとは駆け引きで速度を調整;
  // 外が牽制したらインも速度を出して抵抗 → 深めの起こし; 1コースの起こし平均 115 m (100–130)、前付けへの抵抗などで 100 を切る)
  slowEarly: 7, faceRateSlow: 1.35,                 // s earlier round 2M for the slow boats (was 3); they square up once a straight idle at this rate fills the time
  buoyLift: 30,                                     // m before the buoy the lever comes off (flat out from the pits till here)
  inShallow: 10, inJit: 7,                          // 1コース: m shallower than before (avg 129 → 115) and ± m race to race
  // 牽制: squared up and waiting, a 2・3コース slow boat may creep forward on the boat inside it (showing it might come in);
  // the boat inside keeps its bow level (抵抗, the old rule) — both end up deeper. Never past minOk m before the line.
  kensei: { p: { calm: 0.3, normal: 0.55, aggr: 0.8 }, creep: 3.5, T: [4, 8], minOk: 92, level: 1, follow: 3 },
};
// d194 (まえ: a dash called early sits behind 250 m): in a race with 進入 the boats hand over to the start this long before the
// clock hand moves, so a deep dash boat has the run-up it needs from rest (fixed-entry races keep PRE_RUN)
const ENTRY_PRE = 6, ENTRY_RUNUP = CLOCK + ENTRY_PRE;
const SMALL_TURN_BUOY = { x: -MK + 20, y: 0 };      // 小回り防止ブイ: 20 m from 2M toward the centre (its real place); boats leaving the pits go round outside it
let onEntryHandoff = null;                          // UI hook

function makeEntryFleet(playerNo, opts = {}) {
  const rows = opts.rows || newRows(false);
  const go = time + ENTRY.lamp;
  rows.forEach(r => {
    r.player = r.no === playerNo;
    if (r.player && !opts.rows) { r.body = { sex: 'm', height: SETSU.body.ref, weight: SETSU.minWt.m, rideWt: SETSU.minWt.m }; r.motor.weightK = 1; r.motor.weightGrip = 1; }   // a one-off race: the player rides a standard body
    const PB = VENUE.pit;   // d423: a venue with its own berths (大村: the inlet, bows toward 2M)
    r.b = { x: PB ? PB.pts[r.no - 1][0] : ENTRY.pitX, y: PB ? PB.pts[r.no - 1][1] : ENTRY.pitY[r.no - 1], a: PB ? PB.a : 0, v: 0, vl: 0, yaw: 0, porp: 0, cap: 0 };
    fitMotor(r, r.no);
    r.inp = { thr: 0, steer: 0, roll: 0, pitch: 0 };
    r.en = { slot: r.no, stage: 'pit', react: r.player ? null : go + Math.max(0.03, (ENTRY.react[r.prof.name] ?? 0.18) + (simRandom() - 0.5) * 0.14),
             dash: false, rewind: false, faced: false, facedAt: 0, resistVs: new Map(), runLen: ENTRY.pitRun[0] + (r.no - 1) * ENTRY.pitRunOut + simRandom() * (ENTRY.pitRun[1] - ENTRY.pitRun[0]), oppSeen: new Set(), claimLeft: 0, straightDone: false, decided: false, dashBonus: 0, gapT: 0, slowT: 0 };
    raceFieldsInit(r);
    r.en.dx0 = r.b.x - (PB ? PB.pts[0][0] : r.b.x);   // d423: how far ahead (x) this berth sits — not a lead out of the pits
    r.entryViol = [];
  });
  // 前付け race: one CPU rider (an イン志向 one if there is) goes for a course further in
  const mae = !opts.noMae && simRandom() < ENTRY.maeRate * namedDeter(rows) * (venueOf(VENUE.id).maeK ?? 1);   // d422 場の前付けの多さ (大村: 少ない)
  if (mae) {
    const cand = rows.filter(r => !r.player && r.no >= 2 && r.maeFloor == null);
    const inPref = cand.filter(r => r.pref === 'in');
    const pick = (inPref.length ? inPref : cand)[Math.floor(simRandom() * (inPref.length || cand.length))];
    if (pick) { pick.en.wantIn = true; pick.en.mae = true; pick.en.claimLeft = 2; }
  }
  const link = opts.noMae ? null : kaiMae(rows);   // d492
  if (link) { const { k, u } = link; k.en.wantIn = true; k.en.mae = true; k.en.claimLeft = k.no - k.maeFloor; if (u) u.en.follow = k; }
  if (simRandom() < ENTRY.kado.plan3) { const r3 = rows.find(r => r.no === 3 && !r.player && !r.en.wantIn); if (r3) r3.en.kado3 = true; }   // d196: 3カド by plan
  const f = freshFleet(rows);
  f.entry = { t0: time, go, zero: go + ENTRY.total, mae, lampStep: -1, faced: [], steals: 0, stealLog: [], lastFacedAt: 0, done: false, viol: [] };
  f.pitMode = true; f.playerNo = playerNo || null;
  f.focus = playerNo || null;
  return f;
}
const laneYOf = course => LANE.ys[clamp(course, 1, LANE.ys.length) - 1];   // (at the start line; d235 laneYAt gives it at any x)
// d235/d236: laneA() (core.js) is the heading square to the start line; VENUE.laneMax is how far out the outside course may sit at the slit
// d203 (まえ): with 羽美 in the 1枠 the others think twice about a 前付け — at the first hint of one she pulls right out
// to dash, and nobody wants her coming over the top of them on a 3.0
const NAMED_DETER = 0.35;
const namedDeter = rows => (rows || (fleet && fleet.boats) || []).some(q => q.named && q.named.out && !q.umiIn && !q.player && (q.en ? q.en.slot === 1 && !q.en.dash : q.no === 1)) ? NAMED_DETER : 1;
// provisional courses from the current lane order: slow boats inside first, then dash boats, then 回り直し
function entryOrder(E, boats) {
  const bySlot = boats.slice().sort((a, b) => a.en.slot - b.en.slot);
  // dash courses go by the order of pulling: the first to pull takes the outermost
  const slow = bySlot.filter(r => !r.en.dash && !r.en.rewind), dash = bySlot.filter(r => r.en.dash && !r.en.rewind).sort((a, b) => (b.en.pullSeq || 0) - (a.en.pullSeq || 0)), rew = bySlot.filter(r => r.en.rewind);
  const order = [...slow, ...dash, ...rew];
  order.forEach((r, i) => { r.en.course = i + 1; });
  return { order, nSlow: slow.length };
}
const SOFT_EASE = { from: 0, k: 6, min: 0.55, until: 1.2, floor: 0.03, last: 0.5 };   // d403: s early before she eases, lever off per s early, least lever, s before the clock she stops adjusting
const DAY_REACH = 1.0;   // d403: s of the run-up a dash boat keeps in hand when it picks its spot on a slow day
function entrySpot(r, nSlow, contested) {
  const c = r.en.course;
  if (!r.en.dash && !r.en.rewind) {
    // more boats going slow, or a course taken by force, leaves the inside less room: shallower run-up (深イン)
    const deep = Math.max(0, nSlow - 3) * 7 + (contested ? 8 : 0);
    if (r.en.inJit == null) r.en.inJit = (simRandom() * 2 - 1) * ENTRY.inJit;
    const x = slitXAt(laneYOf(c)) + ENTRY.slowX - (c - 1) * 2.5 + (c === 1 ? 5 + ENTRY.inShallow + r.en.inJit : 0) + deep * (1 - (c - 1) * 0.2);
    return { x, y: laneYAt(laneYOf(c), x) };   // イン sits 5 m deeper
  }
  // dash: the earlier the call, the deeper (longer run-up) the spot it takes
  let x = Math.max(COURSE.xMin + VENUE.spotRoom, slitXAt(laneYOf(c)) + ENTRY.dashX - Math.max(0, c - nSlow - 1) * 3 - (r.en.dashBonus || 0)) + tiltDashShift(r);
  // d403: on a day the boat can't cover its usual run-up in the clock's time (a strong head wind, the rough far end of the
  // course) it takes its spot that much shallower — else it reaches the line seconds late (d398–d402 made such days slower)
  if (waterEnv && humpOn()) {
    const sx = slitXAt(laneYOf(c)), key = Math.round(x) + ':' + c;
    if (r.en.dayKey !== key) { let d = sx - x; while (d > 80 && timeToLine(d, WAIT_V, r.prof.cruise, true, r.b) > ENTRY_RUNUP - DAY_REACH) d -= 5; r.en.dayKey = key; r.en.dayX = sx - d; }
    x = Math.max(x, r.en.dayX);
  }
  return { x, y: laneYAt(laneYOf(c), x) };
}
// d193: a tilted-up boat is heavy below planing, so from a standstill it covers less water in the clock's run-up than
// with its tilt at 0 — its rider takes the dash spot that much shallower (cached per tilt)
function tiltDashShift(r) {
  const b = r.b, t = b.tilt || 0;
  if (t <= 0 && b.tiltTurn == null) return 0;   // (d212: 羽美 on a 安定板 day rides tilt 0 but still reads the chop for her spot)
  const key = t + ':' + (waterEnv ? waterEnv.wave : 0);
  if (r.en.reachKey !== key) { r.en.reachKey = key; const hr = HUMP.reach; HUMP.reach = false;   // d403: the spot as it was tuned (no hump) — with the hump read in, 羽美 sat 10–30 m shallower and came to the line 1.5 km/h slower; a day too slow for the spot is entrySpot's DAY_REACH
    r.en.reachShift = Math.max(0, reachIn(ENTRY_RUNUP, 0.5, { ...b, tilt: 0, tiltTurn: undefined, yaw: 0 }) - reachIn(ENTRY_RUNUP, 0.5, { ...b, yaw: 0 })); HUMP.reach = hr; }
  return r.en.reachShift;
}
function reachIn(T, v, boat) {
  let x = 0, t = 0; const dk = 0.012 * 0.9 * (boat && boat.hullDrag || 1) * (boat && boat.bodyDrag || 1), wk = boat && boat.weightK || 1;
  // d206: a high-tilt specialist (羽美) also reads the day's chop here, as in timeToLine — on a rough day her 3.0 needs a much shallower spot
  const bump = boat && boat.tiltTurn != null && waterEnv && waterEnv.wave ? waterEnv.wave * ENV.waveBump * waveHeadK(0) * (boat.hullRide || 1) * (boat.stabilizer ? ENV.stabBump : 1) * (1 + TILT.rough * Math.max(0, (boat.tilt || 0) - 1)) : 0;
  while (t < T) { let acc = THRUST * thrustK(v) * startPullK(v, true, boat) * motorK(boat, v) * wk * (humpOn() && HUMP.reach ? humpK(v, 1, 0, 1, boat) : 1) - dk * v * v - 0.1 * v - bump * (0.8 + v * 0.07) * WAKE.drag; if (acc > 0) acc *= startGainK(v, true); v += acc * 0.05; x += v * 0.05; t += 0.05; }
  return x;
}
// the player's dash: from 引く until squared up the boat paces itself to its spot (the lever does nothing)
const playerDashAuto = r => r.player && r.en.dash && !r.en.rewind && !r.en.faced && r.en.stage !== 'pit';
// how far round the pre-start loop a boat is: 0 leaving the pits … 1 squared up to the line
function entryProgress(r) {
  const en = r.en, b = r.b;
  if (en.stage === 'pit') return 0;
  if (en.stage === 'out') return 0.1;
  if (en.stage === 'back') return 0.2 + 0.6 * clamp((MK - b.x) / (2 * MK - 30), 0, 1);
  if (en.stage === 'turn') return 0.85;
  return en.faced ? 1 : 0.95;
}
function callDash(r) {
  const en = r.en, E = fleet.entry;
  en.dash = true; en.decided = true; en.pullSeq = E.pullSeq = (E.pullSeq || 0) + 1;
  en.dashBonus = ENTRY.dashDepth * clamp((0.95 - entryProgress(r)) / 0.85, 0, 1);
  // already round 2M: turn the bow away from the slit and back off to the dash spot (引く)
  if (en.stage === 'approach' && !en.faced) { en.pulling = 'back'; en.dashBonus = 0; en.facing = false; en.hang = false; }
}
// 引く (CPU), decided every step while hanging after 2M. Courses outside go to whoever pulls first (6, 5, 4…),
// so a boat only pulls once every boat outside it has pulled (or is staying slow). The 6 often goes early and
// the 5 follows; the 4 waits till the last moment it can still make the dash spot, so nobody inside can follow
// (3カド — and very rarely 2カド — happen only when the boat outside left time to spare). Boats going for an
// inside course never pull.
function cpuPullDecide(r, boats, sp, T) {
  const en = r.en;
  if (en.dash || en.faced || en.pulling || r.player || (en.wantIn && !en.gaveUp) || en.slot <= 1) return;
  const staySlow = q => (q.en.wantIn && !q.en.gaveUp) || q.pref === 'in' || (q.player && !q.en.dash) || q.en.noPull;
  if (!boats.every(q => q.en.slot <= en.slot || q.en.dash || q.en.rewind || staySlow(q))) return;
  const need = Math.max(0, r.b.x - (-190)) / ENTRY.vPull + ENTRY.pullTurn;
  // an outside boat (5, 6) that has already run out ahead of the 4 stays slow — the 4 can then pull
  if (en.slot >= 5 && !en.pullAt) {
    const four = boats.find(q => q.en.slot === 4 && !q.en.dash);
    const needFour = four ? Math.max(0, four.b.x + 190) / ENTRY.vPull + ENTRY.pullTurn : 0;
    // still not pulled when the 4 is down to its last moment, and out in front of it: too late — it stays slow and the 4 can go
    if (four && !four.en.faced && T <= needFour + 4 && r.b.x > four.b.x + 3) { en.noPull = true; toast('スロー', `${r.no}号艇は引かずにスローへ`, 'info'); return; }
  }
  if (en.pullAt == null) {
    if (r.pref === 'in') { en.noPull = true; return; }
    if (en.slot >= 4) {
      const last = en.slot === 4 || !boats.some(q => q.en.slot === en.slot - 1 && !q.en.dash && q.en.slot >= 4);
      en.pullAt = en.slot >= 5 || r.pref === 'out' ? 10 + simRandom() * 12          // 6 (and 5 after it): early, with time to spare for the 4
        : simRandom() < ENTRY.kado.early4 ? 5 + simRandom() * 8 : 0.4 + simRandom() * 1.2;   // 4: at the last moment
      if (!last && en.slot === 4) en.pullAt = 0.4 + simRandom() * 1.2;
      if (en.slot === 4 && boats.some(q => q.en.kado3 && q.en.slot === 3 && !q.en.faced)) en.pullAt = 6 + simRandom() * 6;   // d196: leaves the 3 time to follow (3カド)
    } else if (en.kado3 && en.slot === 3) { en.pullAt = 1 + simRandom() * 3; en.how = 'plan3'; }
    else {
      // 3 (or 2): only if the boat outside pulled with time to spare
      const p = (en.slot === 3 ? ENTRY.kado.k3 + (en.lost ? 0.3 : 0) : ENTRY.kado.k2) * (r.pref === 'out' ? 2 : 1);
      if (T - need > ENTRY.kado.ample && simRandom() < p) { en.pullAt = 1 + simRandom() * 3; en.how = 'pull'; }
      else { en.noPull = true; return; }
    }
  }
  if (T <= need + en.pullAt) { callDash(r); en.how = en.how || 'pull' + en.slot; toast('引く', `${r.no}号艇がダッシュへ`, 'info'); }
}
// 待機行動違反: 減点 (shown, recorded), not a disqualification. Once per kind per boat.
// d167 (まえ): the 待機行動 is semi-automatic, so no 待機行動違反 is called (RULES.waitFoul).
const RULES = { waitFoul: false };
function entryFoul(r, kind) {
  if (!RULES.waitFoul) return;
  if (r.entryViol.includes(kind)) return;
  r.entryViol.push(kind); fleet.entry.viol.push({ no: r.no, kind });
  toast('待機行動違反', `${r.no}号艇 ${kind}（減点）`, 'bad');
  if (typeof buildCard === 'function' && typeof document !== 'undefined' && document.getElementById('cardBody')) buildCard();
}
const thrFor = (v, vT) => clamp(0.25 + (vT - v) * 0.35, 0, 1);
// The engine never stops: lever shut and sat up, a boat still runs on at about WAIT_V. So waiting is
// timing — the only way to kill time is to swing the bow off the line (it then moves slower toward it),
// and only so far. Arrive too early, or hold the lever too long, and the boat ends up deep (起こし short).
const WAIT_V = 1.8;   // m/s the hull settles at, lever shut and sat up (≈7 km/h)
const creepAfter = ok => { const h = HUMP.ttl; HUMP.ttl = false; const t = timeToLine(ok, WAIT_V); HUMP.ttl = h; return WAIT_V * Math.max(0, ENTRY_RUNUP - t - 0.2) + 2; };   // d399: the waiting spots stay where the 進入 was tuned (old pull); the lever itself goes by the real one   // m still crept after the hand starts (till the lever opens)
// steering for the pit-out loop: along the home side to the 小回り防止ブイ, round it (outside), back to 2M, round 2M
function entryAim(b, R, stage, look, A = -MK) {
  const Bx = SMALL_TURN_BUOY.x;
  const round = cx => { const ph = Math.atan2(b.y, b.x - cx) - look / R; return [cx + R * Math.cos(ph), R * Math.sin(ph)]; };
  if (stage === 'out') {
    if (b.y > 0 && b.x < Bx - 2) return [Math.min(b.x + look, Bx), R];
    return round(Bx);
  }
  if (stage === 'back' && b.x > A + 1) return [Math.max(b.x - look, A), -R];
  return round(A);
}
// pace from the buoy to 2M: come round 2M so that, after squaring up, the drift at idle carries the boat
// onto its 起こし mark as the hand starts. Slow boats round earlier, dash boats later (with a little spare).
const entrySwing = en => Math.min(en.dash ? ENTRY.dashSwing + (en.dashBonus || 0) * 0.8 : ENTRY.slowSwing, VENUE.behind2 - ENTRY.swingRoom);   // d235: never so deep it runs into the far end (住之江 2Mの後ろ120m)   // d194: a deep dash rounds further back still
function entryPace(r, R, nSlow, contested, leftOverride) {
  const E = fleet.entry, b = r.b, en = r.en;
  const sp = entrySpot(r, nSlow, contested), xh = sp.x - creepAfter(-sp.x);
  const drift = Math.max(0, xh - (-MK - entrySwing(en) + 2)) / 1.35;                 // s of idling from squaring up to the mark
  const tA = E.zero - ENTRY_RUNUP - Math.PI * R / ENTRY.vTurn - drift - (en.dash ? 14 : ENTRY.slowEarly);   // d242: the slow boats come round 2M with time in hand (waiting, jockeying)
  const left = leftOverride ?? Math.max(0, b.x - (-MK - entrySwing(en) + 3));
  return clamp(left / Math.max(0.5, tA - time), 1.8, 10);
}
// d293 (まえ): 枠番主張 holds until the stand-side 150m line after 2M (DIST_MARKS 150), not just up to 2M.
// Squaring up to the start line (wait) still fixes the course. d294: ... except that the 150m line order decides.
const CLAIM_END = { line: 150, rn: 18 };   // rn: common radius for comparing boats round 2M (angle × rn, so a wider line is not "ahead")
const LINE150 = { tie: 0.3, tieLen: 4.6, warn: 18, hold: 2 };   // warn: m short of the line an outside claimer starts the inside boat going; hold: m a yielding boat stops short
// an outside slow boat that is going for a course further in (claim, 牽制) — the inside boat has to beat it over the 150m line
const line150Threat = q => (q.en.claimLeft > 0 && !q.en.gaveUp) || !!q.en.kenseiOn || !!q.player;   // s: boats over the 150m line within this of each other count as side by side
function claimOpen(r) {
  const st = r.en.stage, b = r.b;
  if (st === 'pit' || st === 'out' || st === 'back' || st === 'turn') return true;
  return st === 'approach' && !r.en.faced && b.x < slitXAt(b.y) - CLAIM_END.line;
}
function laneProg(r) {
  const b = r.b, st = r.en.stage;
  if (st === 'out' && r.en.straightDone && b.y > 5 && b.x < SMALL_TURN_BUOY.x - 8) return b.x;
  if (st !== 'back' && !(claimOpen(r) && (st === 'turn' || st === 'approach'))) return null;
  // back straight → round 2M → stand side, one continuous measure (running −x, then round, then +x)
  if (st === 'back' && b.x > -MK) return -b.x;
  if (b.x <= -MK) return MK + CLAIM_END.rn * Math.atan2(-(b.x + MK), -b.y);
  return MK + CLAIM_END.rn * Math.PI + (b.x + MK);
}
const progGrp = r => r.en.stage === 'out' ? 'o' : 'b';
// d492 甲斐: as far in as she means to go. 上田: never past 甲斐
const maeStop = r => r.maeFloor != null && r.en.slot <= r.maeFloor || !!r.en.follow && r.en.slot === r.en.follow.en.slot + 1;
// d492 上田: goes for the course right outside 甲斐 for as long as there is a boat between them
function maeFollow(boats) {
  for (const r of boats) {
    const en = r.en, k = en.follow; if (!k || en.dash || en.rewind || en.faced || en.fightWith) continue;
    if (k.en.dash || k.en.rewind) { en.follow = null; en.claimLeft = 0; en.wantIn = false; continue; }
    const gap = en.slot - k.en.slot - 1;
    if (gap > 0) { en.wantIn = true; en.claimLeft = en.gaveUp ? 0 : gap; } else { en.claimLeft = 0; en.wantIn = gap === 0 ? k.en.slot < k.no || en.wantIn : k.en.claimLeft > 0 && !k.en.gaveUp; }   // beside her: stays slow with her; still inside: waits for her to come
  }
}
// ピット離れのコース取り: at the end of its straight run, a boat that is pitSteal m ahead of the boat inside it
// (late out of the pits) goes for that course. It has to really pass it first: it keeps its own line and enough
// speed to stay in front, and takes the course (turns in) only once it is a clear 8 m ahead — never behind it.
// If the late boat comes back at it, the attempt is dropped. Then it may go again for the next boat in.
// Returns the speed it must keep (0 = no constraint).
function pitOutSteal(r, boats) {
  if (fleet.noMae) return 0;
  const en = r.en, E = fleet.entry;
  let vMin = 0;
  if (en.passing) {   // turned in: keep ahead until across the passed boat's line
    const q = en.passing;
    if (en.stage === 'out' && Math.abs(r.b.y) > Math.abs(q.b.y) - 1.5) vMin = q.b.v + 1;
    else en.passing = null;
  }
  if (en.stage !== 'out' || r.b.x > SMALL_TURN_BUOY.x - 20 || (!r.player && r.pref === 'out')) { en.stealFrom = null; return vMin; }
  if (!en.stealFrom && !maeStop(r)) {
    const i = boats.find(q => q.en.slot === en.slot - 1);
    const hyHold = holdIn1(i, r);   // d438/d439: the 1コース is kept
    if (i && !hyHold && (i.en.stage === 'pit' || (i.en.stage === 'out' && !i.en.straightDone)) && (r.b.x - (en.dx0 || 0)) - (i.b.x - (i.en.dx0 || 0)) >= ENTRY.pitSteal) {
      // a CPU rider decides there and then whether to claim the late boat's course; the player has to press コース主張
      if (!r.player && en.claimLeft <= 0 && !en.oppSeen.has(i.no)) { en.oppSeen.add(i.no); if (simRandom() < ((ENTRY.opp.p[r.temper] ?? 0.4) + 0.3) * namedDeter() * (venueOf(VENUE.id).maeK ?? 1)) { en.claimLeft = 1; en.wantIn = true; } }
      if (en.claimLeft > 0) en.stealFrom = i;
    }
  }
  const i = en.stealFrom;
  if (!i) return vMin;
  // the boat being passed sees it coming: it may open up and run alongside to shut the door (ブロック)
  if (i.en.stage === 'out' && !i.player && i.en.blockVs !== r) {
    i.en.blockVs = r;
    i.en.block = simRandom() < (ENTRY.resist[i.temper] ?? 0.55) + (i.en.slot === 1 ? 0.15 : 0) ? r : null;
    if (i.en.block) toast('ブロック', `${i.no}号艇が前に出て${r.no}号艇を入れさせない`, 'warn');
  }
  if (i.en.slot !== en.slot - 1 || r.b.x - i.b.x < 0) { en.stealFrom = null; return vMin; }   // it came back at me: no
  vMin = Math.max(vMin, i.en.stage === 'pit' ? 0 : i.b.v + 1.5);
  if (en.claimLeft <= 0) { en.stealFrom = null; return vMin; }
  if (r.b.x - i.b.x >= ENTRY.claimLead) {
    en.slot--; i.en.slot++; E.pitSteals = (E.pitSteals || 0) + 1; i.en.lost = true;
    en.claimLeft--; if (!en.claimLeft && r.player) en.wantIn = false;
    en.stealFrom = null; en.passing = i;
    toast('ピット離れ', `${r.no}号艇が出遅れた${i.no}号艇を抜いて内へ`, 'warn');
  }
  return vMin;
}
function startFight(a, c) {
  if (a.en.fightWith || c.en.fightWith) return;
  a.en.fightWith = c; c.en.fightWith = a; a.en.fightT = c.en.fightT = 0;
  toast('抵抗', `${a.no}号艇が${c.no}号艇の前付けに抵抗`, 'warn');
}
// one of a fighting pair gives up
function endFight(r, why) {
  const q = r.en.fightWith; if (!q) return;
  r.en.fightWith = null; q.en.fightWith = null; r.en.gaveUp = true;
  const inner = r.en.slot < q.en.slot;
  if (!inner) { r.en.gained = 2; r.en.claimLeft = 0; toast('前付け断念', `${r.no}号艇 ${why}`, 'info'); return; }
  // the inside boat lets it in: before squaring up it may pull right back to dash instead
  if (!r.en.faced && r.en.slot >= 2 && !r.player && simRandom() < hikuP(r, 0.55)) {
    callDash(r); r.en.decided = true; r.en.how = 'fightEnd'; toast('引く', `${r.no}号艇 ${why}、ダッシュへ`, 'info'); return;
  }
  // once squared up nobody can cross over: the inside boat keeps its course, it just stops pushing forward
  toast('抵抗やめ', `${r.no}号艇 ${why}`, 'info');
}
// d196 (まえ: 3カド is rare, ~3%): pulling back to dash is normal when 3 boats stay slow inside it; leaving only 2 (3カド) or 1 (2カド) is rare
const hikuP = (r, p) => { const inner = fleet.boats.filter(q => q !== r && !q.en.dash && !q.en.rewind && q.en.slot < r.en.slot).length; return inner >= 3 ? p : inner === 2 ? ENTRY.hiku3 : ENTRY.hiku2; };
// an inside boat challenged for its course: fight it, let it in, or pull back to dash rather than be squeezed deep
function entryAnswer(r, nSlowNow, by) {
  const en = r.en;
  if (by && en.follow === by) return 'yield';   // d492 上田は甲斐を入れて、すぐ外に並ぶ
  if (r.named && r.named.out && !r.umiIn && !en.faced) { callDash(r); en.decided = true; en.how = 'named'; toast('引く', `${r.no}号艇 ${r.name}、すっと引いてダッシュへ`, 'info'); return 'hiku'; }
  const pRes = (ENTRY.resist[r.temper] ?? 0.55) + (en.slot === 1 ? 0.25 : 0) - Math.max(0, nSlowNow - 3) * 0.15;
  if (simRandom() < pRes) return 'resist';
  if (en.slot >= 2 && simRandom() < hikuP(r, 0.55 + Math.max(0, nSlowNow - 3) * 0.2)) {   // (the crowd-inside push only when 3 stay slow)
    callDash(r); en.decided = true; en.how = 'hiku'; toast('引く', `${r.no}号艇 前付けを受けずダッシュへ`, 'info'); return 'hiku';
  }
  return 'yield';
}

function entryStep(dt, playerInput) {
  time += dt;
  const E = fleet.entry, boats = fleet.boats, all = boats.map(r => r.b);
  // pit lamp
  const step = Math.floor(time - E.t0);
  if (step !== E.lampStep && time < E.go + 0.5) { E.lampStep = step; const n = ENTRY.lamp - step; toast(n > 0 ? String(n) : 'ピット離れ', n > 0 ? 'ピット離れまで' : 'GO', n > 0 ? 'info' : 'good'); }
  for (const r of boats) { setWake(r.b, wakeAt(r.b.x, r.b.y, r.wakesOthers, time)); r.b.trail = 0; }
  maeFollow(boats);   // d492
  const { order, nSlow } = entryOrder(E, boats);
  fleet.rank = order;
  const contested = E.steals > 0;

  // 前付け: on the back straight, a boat far enough ahead of the boat inside it takes its lane
  // (out to the buoy along the home side, or back from it to 2M — wherever both are running their lanes)
  const inLanes = boats.filter(r => laneProg(r) != null).sort((a, b) => a.en.slot - b.en.slot);
  // 隙があれば: an outer CPU boat that finds itself ahead of the boat inside it may go for that course
  // (once per neighbour; at most one course gained this way, so the slow group doesn't get pushed too deep)
  for (let k = 1; k < inLanes.length; k++) {
    const o = inLanes[k], i = inLanes[k - 1];
    if (fleet.noMae || o.player || maeStop(o) || o.en.wantIn || o.en.dash || o.en.gaveUp || o.pref === 'out' || (o.en.gained || 0) >= 1) continue;
    if (o.en.slot !== i.en.slot + 1 || progGrp(o) !== progGrp(i) || o.en.oppSeen.has(i.no)) continue;
    if (laneProg(o) - laneProg(i) < ENTRY.opp.gap || i.b.v > o.b.v) continue;   // a real gap: the inside boat is behind and not closing
    o.en.oppSeen.add(i.no);
    if ((o.en.slot > 3 || i.en.slot === 1) && o.pref !== 'in') continue;   // the 1コース is only gone for by イン志向; dash-minded outside boats leave the slow courses alone   // the dash-minded outside boats don't fight for the slow courses
    if (simRandom() < (ENTRY.opp.p[o.temper] ?? 0.4) * namedDeter() * (venueOf(VENUE.id).maeK ?? 1)) { o.en.wantIn = true; o.en.opp = true; o.en.claimLeft = 1; }
  }
  for (let k = 1; k < inLanes.length; k++) {
    const o = inLanes[k], i = inLanes[k - 1];
    if (o.en.slot !== i.en.slot + 1 || progGrp(o) !== progGrp(i)) continue;
    if (holdIn1(i, o)) continue;   // d438 速水 / d439 GPの1号艇: no CPU takes the 1コース off him
    // only a boat claiming the course (コース主張: the player's button, or a CPU rider going for it) ever takes it,
    // and only once it has got 2艇身 clear of the boat inside — however far ahead a boat runs, without a claim nothing changes
    if (!o.en.dash && o.en.claimLeft > 0 && !o.en.gaveUp && !maeStop(o) && laneProg(o) - laneProg(i) >= ENTRY.claimLead) {       // running −x: smaller x is further along
      o.en.slot--; i.en.slot++; E.steals++; o.en.stole = true; i.en.lost = true; o.en.gained = (o.en.gained || 0) + 1;
      o.en.claimLeft--; if (!o.en.claimLeft && o.player) o.en.wantIn = false;
      if (o.en.fightWith === i) { o.en.fightWith = null; i.en.fightWith = null; }
      toast('前付け', `${o.no}号艇が${i.no}号艇の内に入った`, 'warn');
    }
  }

  for (const r of boats) {
    const b = r.b, en = r.en;
    let vT = 0, thr = 0, tx = b.x + 10, ty = b.y, holdIt = false;
    // ---- stage changes
    if (en.stage === 'pit') {
      if (r.player && en.pressAt == null && playerInput && playerInput.thr > 0.3) {
        en.pressAt = time;
        if (time < E.go) { en.react = E.go + 0.6; toast('早すぎ', 'エンスト気味で出遅れ', 'bad'); }
        else { en.react = time; const d = time - E.go; toast(d < 0.1 ? '好ピット離れ' : d < 0.25 ? 'ピット離れ' : '出遅れ', `反応 ${d.toFixed(2)}秒`, d < 0.1 ? 'good' : d < 0.25 ? 'warn' : 'bad'); }
      }
      if (r.player && en.pressAt == null && time > E.go + 2.5) { en.pressAt = time; en.react = time; toast('大きく出遅れ', 'ピット離れの合図でアクセル', 'bad'); }
      if (en.react != null && time >= en.react) en.stage = 'out';
      else { b.v = 0; b.vl = 0; b.yaw = 0; r.inp = { thr: 0, steer: 0, roll: 0, pitch: 0 }; continue; }
    }
    // d203 羽美: out of the pits she goes straight for the dash (first to pull = 6コース); d278 (まえ): from the 1枠 she pulls
    // only when she has set her 3.0 (then right away); with her tilt down she stays in and does not give way to a 前付け
    if (r.named && r.named.out && !r.umiIn && !r.player && !en.dash && !en.faced && !en.pulling
        && (en.slot >= 2 || r.umiIn === false)) {   // d278: from the 1枠 only on a race she has set her 3.0 — then from the off
      if (en.fightWith) { en.fightWith.en.fightWith = null; en.fightWith = null; }
      callDash(r); en.decided = true; en.how = en.slot >= 2 ? 'named' : 'namedHiku';
      if (en.slot < 2 || en.stage !== 'out') toast('引く', `${r.no}号艇 ${r.name}、すっと引いてダッシュへ`, 'info');
    }
    if (en.stage === 'out' && b.y < -5 && Math.cos(b.a) < -0.3 && b.x < SMALL_TURN_BUOY.x + 3) { en.stage = 'back'; if (!r.player) cpuDashEarly(r); }
    if (en.stage === 'back' && b.x < -MK - entrySwing(en) + 3) en.stage = 'turn';
    if (en.stage === 'turn' && b.x < -MK - entrySwing(en) - 4 && b.y > 0.55 * ENTRY.runR(en.slot)) { en.stage = 'approach'; }
    if (en.stage === 'approach' && en.facing && Math.cos(b.a) > 0.97 && b.y > 2 && (Math.abs(laneYAt(laneYOf(en.course || en.slot), b.x) - b.y) < 2.5 || E.zero - ENTRY_RUNUP - time < 11)) {   // squared up only once on its course's line (it can't move across after)
      en.stage = 'wait'; en.faced = true; en.facedAt = time; E.faced.push(r); E.lastFacedAt = time;
      if (r.player && en.dash && !en.rewind) toast('ダッシュ位置', '正対した。ここからアクセルは自分で（起こしは自分のタイミング）', 'good');
      // 見透し線 priority: a slow boat squaring up after a boat outside it has already squared up
      // may not force its way inside (割り込み禁止) — it takes the course outside that boat instead
      if (r.player && !en.dash && !en.rewind) {
        const outerSet = boats.filter(q => q !== r && q.en.faced && !q.en.dash && !q.en.rewind && q.en.slot > en.slot && q.en.facedAt < time - 3 && q.b.y < b.y + 1);   // only boats it would have to cut inside of
        if (outerSet.length) {
          const to = Math.max(...outerSet.map(q => q.en.slot)), from = en.slot;
          for (const q of boats) if (q !== r && q.en.slot > from && q.en.slot <= to) q.en.slot--;
          en.slot = to;
          toast('割り込み不可', `${r.no}号艇 正対が遅れ、外へ`, 'warn');
        }
      }
    }
    // d293 (まえ) 150m見通し線: a slow boat reaching the stand-side 150m line after a boat that is already over it
    // takes the course outside that boat. Over it together (within a boat length, LINE150.tieLen): the one nearer the mark line is inside.
    // d294 (まえ): squaring up short of the line fixes nothing — whoever is over the line first has the inside,
    // and a boat that gets there later always goes outside it (semi-auto: it steers out to its new line).
    if (!en.dash && !en.rewind && en.cross150 == null && (en.stage === 'approach' || en.stage === 'wait') && Math.cos(b.a) > 0
        && b.x >= slitXAt(b.y) - CLAIM_END.line) {
      en.cross150 = time; en.crossY = b.y + VENUE.slitK * b.x;   // y read back to the start line, like a course
      const ahead = boats.filter(q => q !== r && !q.en.dash && !q.en.rewind && q.en.cross150 != null && q.en.slot > en.slot
        && (q.en.cross150 < time - Math.max(LINE150.tie, LINE150.tieLen / Math.max(1, b.v)) || q.en.crossY < en.crossY));   // 横並び: over within about a boat length
      const top = ahead.length ? Math.max(...ahead.map(q => q.en.slot)) : 0;
      const pastFloor = boats.some(q => q !== r && q.maeFloor != null && q.en.slot > en.slot && q.en.slot <= top && q.en.slot <= q.maeFloor);   // d492: a late inside boat doesn't push 甲斐 further in than she means to go
      if (ahead.length && !pastFloor && !holdIn1(r)) {   // d438/d439: the 1コース is his, however deep (the others square up outside him)
        const to = top, from = en.slot;
        for (const q of boats) if (q !== r && q.en.slot > from && q.en.slot <= to) q.en.slot--;
        en.slot = to; E.line150 = (E.line150 || 0) + 1; en.moved150 = true;
        for (const q of boats) if (q !== r && q.en.slot >= from && q.en.slot < to) q.en.moved150 = true;
        toast('150m線', `${r.no}号艇 後から、外へ`, 'warn');
      }
    }
    // 回り直し: far too late squaring up
    if (!en.faced && !en.rewind && (en.stage === 'out' || en.stage === 'back') &&
        ((E.faced.length >= 3 && time > E.faced[2].en.facedAt + ENTRY.rewindAfter) || time > E.zero - ENTRY.rewindBy)) {
      en.rewind = true; en.dash = true; toast('回り直し', `${r.no}号艇 大外から`, 'warn');
    }
    // ---- where to go and how fast
    const R = ENTRY.runR(en.slot);
    if (en.stage === 'out' || en.stage === 'back' || en.stage === 'turn') {
      // a dash boat swings wide round 2M (further back) to come out with a long run-up
      [tx, ty] = entryAim(b, R, en.stage, 5 + b.v * 0.5, -MK - entrySwing(en));
      const Bx = SMALL_TURN_BUOY.x, Aeff = -MK - entrySwing(en);
      if (en.stage === 'turn') vT = en.rewind ? 7 : ENTRY.vTurn;
      else if (en.stage === 'out' && b.y < 5) vT = ENTRY.vBuoy;   // round the buoy under control
      else {
        // pits → buoy → 2M: run along, timed to come round 2M when it's right for its course
        const left = en.stage === 'out' ? Math.max(0, Bx - b.x) + Math.PI * R + Math.max(0, Bx - (Aeff + 3)) : Math.max(0, b.x - (Aeff + 3));
        vT = entryPace(r, R, nSlow, contested, left);
        if (en.stage === 'out' && b.x > Bx - 22) vT = Math.min(vT, ENTRY.vBuoy);
        en.pace = vT;
        // wants a course further in (イン志向, or the player's own call): push
        const inner = boats.find(q => q.en.stage === en.stage && laneProg(q) != null && q.en.slot === en.slot - 1);
        if (!r.player && en.claimLeft > 0 && inner && !en.gaveUp && !en.dash) vT += ENTRY.vPush;
        // being challenged from outside: fight it off, let it in, or pull back to dash
        const outer = boats.find(q => q.en.stage === en.stage && laneProg(q) != null && q.en.slot === en.slot + 1);
        if (!r.player && !en.dash && outer && laneProg(r) != null && outer.en.claimLeft > 0 && !outer.en.gaveUp && !outer.en.dash && laneProg(outer) - laneProg(r) > -8 && outer.b.v > b.v + 0.3) {
          if (!en.resistVs.has(outer)) en.resistVs.set(outer, entryAnswer(r, nSlow, outer));
          if (en.resistVs.get(outer) === 'resist' && !en.gaveUp) { vT = Math.max(vT, outer.b.v + (laneProg(outer) - laneProg(r) > ENTRY.claimLead * 0.4 ? 2 : 0.6)); startFight(r, outer); }   // 抵抗: never let it get 2艇身 clear
        }
        if (en.fightWith && !en.gaveUp && !r.player) vT = Math.max(vT, en.fightWith.b.v + (en.fightWith.en.slot > en.slot ? 2 : 0.5));
      }
    } else {
      // after 2M. Once a boat squares up to the start line it may not use the rudder again, so all the
      // timing is done before that: it hangs with its bow off the line (rudder over, sat up, barely moving),
      // edging to its lane, and turns to face only when a straight idle from there lands it on its 起こし
      // mark as the hand starts. Face too soon (or come round 2M too early) and there's no undoing it: deep.
      const sp = entrySpot(r, nSlow, contested), ok = -sp.x, xh = sp.x - creepAfter(ok);
      const T = Math.max(0.5, E.zero - ENTRY_RUNUP - time), D = xh - b.x;
      cpuPullDecide(r, boats, sp, T);
      const dashAuto = playerDashAuto(r);
      const manual = r.player && playerInput && playerInput.thr >= 0.08 && !en.pulling && !dashAuto;
      if (en.pulling === 'back') {
        // bow round to the outside and away from the slit, then back off toward the dash spot
        if (b.x <= sp.x + 6 && Math.cos(b.a) < -0.5) en.pulling = 'round';
        // the swing always goes through the outside (+y): never across the boats inside
        if (Math.cos(b.a) > -0.5) { const ta = b.a + (Math.sin(b.a) < -0.5 ? -1.2 : 1.2); tx = b.x + Math.cos(ta) * 15; ty = b.y + Math.sin(ta) * 15; }
        else { tx = b.x - 25; ty = sp.y - 7; }
        vT = Math.cos(b.a) > -0.5 ? 2 : ENTRY.vPull;   // backing off a little inside its lane: the swing round comes out on it
      } else if (en.pulling === 'round') {
        // swing round again through the outside to face the line
        // round through the outside: while the bow still points back or inward, keep turning that way (clockwise on screen)
        if (Math.cos(b.a) < 0 && Math.sin(b.a) < 0.7) { const ta = b.a - 1.2; tx = b.x + Math.cos(ta) * 15; ty = b.y + Math.sin(ta) * 15; }
        else { tx = b.x + 12; ty = b.y + 10; }
        vT = 1.8;
        if (Math.cos(b.a) > 0.5) en.pulling = null;
      }
      if (en.pulling) { en.hang = false; en.projOk = null; }
      else {
      let rate = D > 0 ? D / T : 0;
      if (!en.faced) {
        const dy = sp.y - b.y;
        if (!en.facing) {
          const ready = dashAuto ? E.zero - time <= ENTRY.playerDashFace + 2.5 && (Math.abs(dy) < 2.5 || E.zero - time <= ENTRY.playerDashFace) : rate >= (en.dash ? ENTRY.faceRate : ENTRY.faceRateSlow) && Math.abs(dy) < 2.5;
          // an outside boat that means to pull keeps its bow off the line until it does (it can't pull once squared up)
          const willPull = !r.player && !en.dash && !en.noPull && (en.slot >= 4 || (en.kado3 && en.slot === 3)) && r.pref !== 'in' && !(en.wantIn && !en.gaveUp);
          // d294 150m見通し線: a slow boat that keeps its course has to be over the line before the slow boats outside it,
          // so when one of them nears the line it squares up and goes now (the earlier it goes, the deeper it ends up)
          const rush = !en.dash && !en.rewind && !willPull && en.cross150 == null && boats.some(q => q !== r && !q.en.dash && !q.en.rewind
            && q.en.slot > en.slot && q.en.cross150 == null && line150Threat(q) && q.b.x > slitXAt(q.b.y) - CLAIM_END.line - LINE150.warn);
          if (rush && !en.facing) en.rush150 = true;
          if (dashAuto) { if (ready) en.facing = true; }   // (the swing round to face takes ~2.5 s)
          else if (rush) en.facing = true;
          else if (!willPull && (ready || manual || T < 11 || (dy < -3 && T < 16) || (en.fightWith && !en.gaveUp))) en.facing = true;
        }
        if (en.facing) { tx = b.x + 20; ty = b.y + clamp(dy, -6, 6); vT = WAIT_V; }
        else {
          // out to the lane at a steep angle (little headway toward the line), then hang there bow-out
          if (dy > 2.5) { const aT = Math.atan2(dy, 4); tx = b.x + 12 * Math.cos(aT); ty = b.y + 12 * Math.sin(aT); vT = 3; en.hang = false; }
          else if (dy < -2.5) { const aT = Math.atan2(dy, 6); tx = b.x + 12 * Math.cos(aT); ty = b.y + 12 * Math.sin(aT); vT = 2.5; en.hang = false; }   // took a course further in: cross in front to it before squaring up
          else { tx = b.x + 12 * Math.cos(ENTRY.hangA); ty = b.y + 12 * Math.sin(ENTRY.hangA); vT = 0; en.hang = true; }
        }
        en.projOk = Math.max(0, -Math.max(xh, b.x + 0.3 * T) - creepAfter(ok));
      } else {
        en.hang = false;
        if (en.fightWith && !en.gaveUp) rate = Math.max(rate, ENTRY.fightV);   // neither gives: bows level, straight on
        // a slow boat keeps its bow level with the slow boats outside it (else they'd get inside it)
        if (!en.dash && !en.rewind) {
          let mx = -Infinity, mv = 0;
          for (const q of boats) if (q !== r && q.en.faced && !q.en.dash && !q.en.rewind && q.en.slot > en.slot && q.b.x > mx) { mx = q.b.x; mv = q.b.v * Math.cos(q.b.a); }
          if (mx > b.x - (boats.some(q => q.en.kenseiOn && q.en.slot === en.slot + 1) ? ENTRY.kensei.follow : 1) && mx < -85) { const r0 = rate; rate = Math.max(rate, Math.min(4, mv + (mx - b.x + 1) * 0.3)); if (rate > r0 + 0.3 && boats.some(q => q.en.kensei && q.en.kenseiOn && q.en.slot === en.slot + 1)) en.pressed = true; }   // but not chasing a boat gone mad toward the line
          // d242 牽制: creep forward on the boat inside for a few seconds
          if (en.kensei == null) en.kensei = !r.player && !fleet.noMae && (en.slot === 2 || en.slot === 3) && r.pref !== 'out' && simRandom() < (ENTRY.kensei.p[r.temper] ?? 0.35) * namedDeter();
          if (en.kensei && !r.player) {
            if (en.kenseiEnd == null) { const [a, c] = ENTRY.kensei.T; en.kenseiAt = time + 1 + simRandom() * 4; en.kenseiEnd = en.kenseiAt + a + simRandom() * (c - a); }
            const inB = boats.find(q => q !== r && q.en.faced && !q.en.dash && !q.en.rewind && q.en.slot === en.slot - 1);
            en.kenseiOn = time >= en.kenseiAt && time < en.kenseiEnd && toSlit(b) > ENTRY.kensei.minOk + 15 && !!inB;
            if (en.kenseiOn) rate = Math.max(rate, b.x < inB.b.x + ENTRY.kensei.level ? ENTRY.kensei.creep : inB.b.v * Math.cos(inB.b.a) + 0.3);   // up to its bow, then pressing alongside it
          }
        }
        // d294: before its 150m line, keep over it ahead of the slow boats outside (bow a little ahead, not just level)
        if (!en.dash && !en.rewind && en.cross150 == null) {
          for (const q of boats) if (q !== r && !q.en.dash && !q.en.rewind && q.en.slot > en.slot && q.en.cross150 == null && line150Threat(q) && q.b.x > slitXAt(q.b.y) - CLAIM_END.line - LINE150.warn)
            rate = Math.max(rate, Math.min(5, q.b.v * Math.cos(q.b.a) + (q.b.x - b.x + 2) * 0.4));
          // 枠なり: a CPU boat not going for a course further in lets the slow boats inside it over the line first
          // (near the line it keeps its bow a little behind theirs; it can't stop dead, so it starts holding back early)
          if (!r.player && !line150Threat(r) && slitXAt(b.y) - CLAIM_END.line - b.x < LINE150.warn + 12) {
            for (const q of boats) if (q !== r && !q.en.dash && !q.en.rewind && q.en.slot < en.slot && q.en.cross150 == null) {
              const room = Math.min(slitXAt(b.y) - CLAIM_END.line - LINE150.hold - b.x - b.v * 2, q.b.x - LINE150.hold - b.x);
              rate = Math.min(rate, Math.max(0, (q.en.faced ? q.b.v * Math.cos(q.b.a) : 0) + room * 0.4));
            }
          }
        }
        // straight at the line: the rudder only holds the heading — d294 (まえ): semi-auto, it may still edge onto a new line
        // (a boat sent outside at the 150m line slides out behind the boats now inside it)
        const dyL = en.moved150 ? sp.y - b.y : 0;
        tx = b.x + 30; ty = Math.abs(dyL) > 1.5 ? b.y + clamp(dyL, -2.5, 2.5) : b.y; vT = Math.max(rate, 0.5);
        const xProj = b.x + Math.max(rate, WAIT_V, manual ? b.v : 0) * T;
        en.projOk = Math.max(0, -xProj - creepAfter(Math.max(20, -xProj)));
      }
      en.waitRate = rate;
      }
    }
    // ピット離れ: straight out of the pit lane flat out for 80–100 m, then turn for the buoy and pace it
    if (en.stage === 'out' && !en.straightDone) {
      if (b.x >= ENTRY.pitX + en.runLen) en.straightDone = true;
      else { tx = b.x + 20; ty = ENTRY.pitY[r.no - 1]; vT = 30; }
    }
    if (en.stage === 'out' && en.straightDone && b.y > 5 && b.x < SMALL_TURN_BUOY.x - ENTRY.buoyLift) vT = Math.max(vT, 30);   // d242: still flat out toward the buoy
    if (en.straightDone || en.passing) { const vMin = pitOutSteal(r, boats); if (vMin > vT) vT = vMin; }
    // ブロック: keep level with (a little ahead of) the boat trying to get past, until it gives up or the buoy
    if (en.block) {
      const q = en.block;
      if (q.en.stealFrom !== r || en.stage !== 'out' || b.x > SMALL_TURN_BUOY.x - 20) en.block = null;
      else vT = Math.max(vT, q.b.v + (q.b.x > b.x - 2 ? 2 : 0.5));
    }
    // 6艇スタート練習: the outside CPU boats pull early, on the way to 2M (outermost first)
    if (fleet.practice6 && !r.player && !en.dash && (en.stage === 'back' || en.stage === 'turn') && en.slot >= 4 && r.pref !== 'in'
        && boats.every(q => q.en.slot <= en.slot || q.en.dash || q.player)) { callDash(r); toast('引く', `${r.no}号艇がダッシュへ`, 'info'); }
    if (en.rewind && en.stage === 'back') vT = Math.max(vT, ENTRY.vBack);
    // keep 艇2つ分 off the stern of a boat ahead in the same lane (the rule between the buoy and 2M)
    if (!r.player && en.stage !== 'wait') {
      const hx = Math.cos(b.a), hy = Math.sin(b.a);
      for (const q of boats) {
        if (q === r || q.en.stage === 'pit') continue;
        const dx = q.b.x - b.x, dy = q.b.y - b.y, along = dx * hx + dy * hy, lat = Math.abs(-dx * hy + dy * hx);
        if (along > 0 && along < ENTRY.gap + 4 && lat < 2.8) vT = Math.min(vT, q.b.v - 0.4 - (ENTRY.gap + 4 - along) * 0.35);
      }
    }
    const err = wrapRad(Math.atan2(ty - b.y, tx - b.x) - b.a);
    const steer = en.faced ? clamp(err * 2.2, -0.12, 0.12) : clamp(err * 2.2);   // squared up: no more rudder
    // the player's lever rules until 2M; after that, lever shut = the boat settles itself onto its spot
    const auto = !r.player || en.pulling || playerDashAuto(r) || ((en.stage === 'approach' || en.stage === 'wait') && !(playerInput && playerInput.thr >= 0.08));
    if (!auto) thr = playerInput ? playerInput.thr : 0;
    else thr = thrFor(b.v, vT);
    if (auto && en.hang) { holdIt = 'hang'; thr = 0; }   // rudder over, sat up: all but stopped (the engine still turns)
    // the player's own boat, once squared up: no pacing toward the line or keeping level with the boat outside —
    // lever shut means sat up and drifting (the engine never stops), the rest is the player's lever
    else if (auto && en.stage === 'wait') { if (r.player || vT < b.v + 0.1 || vT <= WAIT_V) { holdIt = true; thr = 0; } else thr = clamp(0.1 + (vT - b.v) * 0.5, 0, 0.6); }   // lever shut and sat up: it still runs on
    else if (auto && (vT <= 2 || vT < b.v - 0.8)) { holdIt = true; thr = 0; }   // settle: lever shut, sit up and let it die
    b.hold = holdIt;
    r.inp = { thr, steer, roll: 0, pitch: 0 };
    if (VR) VR.inp(b, r.inp);
    boatPhysics(b, r.inp, dt);
    boatFx(b, r.wake, dt);
  }
  // fights for a course: each side gives up after a while, or when it's being dragged too deep
  for (const r of boats) {
    const en = r.en;
    // claims and fights for a course are settled by the stand-side 150m line (or squaring up): from there on the order stands
    if (!claimOpen(r)) {
      en.claimLeft = 0;
      if (en.fightWith) { en.fightWith.en.fightWith = null; en.fightWith = null; }
    }
    if (!en.fightWith) continue;
    en.fightT += dt;
    const lim = (ENTRY.fightLimit[r.temper] ?? 7) + (en.slot === 1 ? 4 : 0);
    if (en.faced && en.projOk != null && en.projOk < ENTRY.tooDeep && simRandom() < dt * (r.player ? 0 : 0.5)) endFight(r, '深くなりすぎて');
    else if (en.fightT > lim && !r.player) endFight(r, '抵抗を諦めて');
  }
  // 待機行動違反 checks
  for (const r of boats) {
    const b = r.b, en = r.en;
    if (en.stage === 'pit') continue;
    // 間隔不足: between the buoy and 2M, sitting on another boat's stern (and closing) — 艇2つ分 apart
    if (en.stage === 'back' || en.stage === 'turn') {
      let close = false;
      for (const q of boats) {
        if (q === r || (q.en.stage !== 'back' && q.en.stage !== 'turn')) continue;
        const hx = Math.cos(q.b.a), hy = Math.sin(q.b.a), dx = b.x - q.b.x, dy = b.y - q.b.y;
        const along = dx * hx + dy * hy, lat = Math.abs(-dx * hy + dy * hx);
        if (along < -1 && along > -ENTRY.gap && lat < 2.2 && b.v > q.b.v - 0.2) { close = true; break; }
      }
      en.gapT = close ? en.gapT + dt : Math.max(0, en.gapT - dt * 0.5);
      if (en.gapT > ENTRY.gapT) entryFoul(r, '間隔不足');
    }
    // over the start line before the hand has started
    if ((en.stage === 'approach' || en.stage === 'wait') && toSlit(boatBow(b)) <= 0 && boatBow(b).y > 0) entryFoul(r, '大時計前にスタートライン越え');
  }
  for (const e of boatContacts(all)) {
    if (e.J < 0.8) continue;
    const a = boats[e.i], c = boats[e.j];
    const who = e.rear === e.i ? a : e.rear === e.j ? c : (a.b.v > c.b.v ? a : c);   // the boat that ran into the other
    // jostling on the way out of the pits isn't 待機行動 yet; from the back straight on it is
    if (who.en.stage === 'pit' || who.en.stage === 'out' || (!who.player && e.J < 1.5)) continue;
    entryFoul(who, '待機中の接触');
  }
  // the hand starts 12 s out: hand over to the race's own start
  if (time >= E.zero - ENTRY_RUNUP) entryHandoff();
}
function cpuDashEarly(r) {
  // early 引き on the back straight (it then swings wide round 2M): the 6 now and then, the 5 more likely once
  // the 6 has gone, an out-minded rider anywhere from the 3 out. The 4 doesn't — it waits.
  if (r.en.decided || r.en.wantIn || r.pref === 'in') return;
  const boats = fleet.boats, slot = r.en.slot, outerDash = boats.some(q => q.en.slot === slot + 1 && q.en.dash);
  const p = r.pref === 'out' && slot >= 3 ? 0.6 : slot === 6 ? 0.6 : slot === 5 ? (outerDash ? 0.7 : 0) : 0;
  if (p && boats.every(q => q.en.slot <= slot || q.en.dash) && simRandom() < p) {
    callDash(r); r.en.how = 'early';
    r.en.dashBonus = ENTRY.dashDepth * (0.88 + simRandom() * 0.12);
  }
}
function cpuDashChoice(r, nSlowNow) {
  const en = r.en;
  if (en.decided) return;
  en.decided = true;
  const slot = en.slot;
  if (en.wantIn && !en.gaveUp) return;   // went in for a course: stays slow
  if (slot <= 2) return;
  if (r.pref === 'out' || (slot >= 4 && simRandom() < 0.92) || (slot === 3 && (simRandom() < ENTRY.kado.choice3 || (en.lost && simRandom() < 0.5)))) { en.dash = true; en.how = 'choice'; en.dashBonus = ENTRY.dashDepth * simRandom() * 0.15; }
}
// コース主張 (button / controller A): each press asks for one course further in. Only until the stand-side 150m line.
function playerClaim() {
  const r = fleet && fleet.entry && fleet.boats.find(q => q.player);
  if (!r || fleet.noMae) return;
  const en = r.en;
  if (en.dash || !claimOpen(r)) { toast('主張できない', en.dash ? 'ダッシュに引いた後は主張できない' : en.faced ? '正対したらコースは決まり' : '150m線を過ぎたらコースは決まり', 'warn'); return; }
  const want = Math.min(en.slot - 1, en.claimLeft + 1);
  if (want <= en.claimLeft) { toast('主張できない', 'これ以上内のコースはない', 'warn'); return; }
  en.claimLeft = want; en.wantIn = true; en.gaveUp = false;
  toast('コース主張', `あと${en.claimLeft}つ内へ（内の艇より2艇身前に出れば入れ替わる）`, 'info');
}
function playerDash() {
  const r = fleet && fleet.entry && fleet.boats.find(q => q.player);
  if (!r) return;
  const en = r.en;
  if (en.dash) return;
  if (en.stage !== 'pit' && !en.faced) {
    callDash(r);
    toast('ダッシュ', (en.pulling ? 'スリットに背を向けて後ろへ引く。引いた順に外のコース' : `後ろに引く。外から配置・助走 +${Math.round(en.dashBonus)}m`) + '。正対するまでアクセルは自動', 'info');
  } else toast('今は引けない', en.stage === 'pit' ? 'ピットを出てから' : '正対したあとは引けない', 'warn');
}
function entryHandoff() {
  const E = fleet.entry;
  const { nSlow } = entryOrder(E, fleet.boats);
  // courses are counted from the inside as the boats actually lie (slow group, then dash, then 回り直し);
  // nobody can have got inside another after squaring up, so this is the order they hold
  const grp = r => r.en.rewind ? 2 : r.en.dash ? 1 : 0;
  // the courses as claimed and pulled (slow by slot, dash by pull order); each boat is then settled on its line
  const order = entryOrder(E, fleet.boats).order;
  order.forEach((r, i) => {
    r.en.course = i + 1;
    const course = i + 1, slow = !r.en.dash && !r.en.rewind, kado = !slow && course === 3;
    applyCourse(r, course, slow, kado, Math.round(toSlit(boatBow(r.b)) - creepAfter(Math.max(20, toSlit(boatBow(r.b))))));
    r.b.thrMul = 1; r.b.hold = true;
    if (!r.player && r.tiltAuto) fitMotor(r, course, true);
  });
  // each boat runs in on the line it squared up on (it can't steer across now), kept in course order
  // d194: lanes at least 4.5 m apart and inside 4–46 m; an outside boat squared up wide pushes the ones inside it in
  // (before, a clamp at 46 could put the 5 and the 6 on the same line, the 6 running in the 5's wake from the 起こし)
  // d235: lanes are counted at the start line (a course is square to it), so each boat's y is read back to the slit first
  const ys = []; let yPrev = 2;
  for (const r of order) { yPrev = Math.max(r.b.y + VENUE.slitK * r.b.x, yPrev + 4.5); ys.push(yPrev); }
  for (let i = ys.length - 1; i >= 0; i--) ys[i] = Math.max(4 + 4.5 * i, Math.min(ys[i], i === ys.length - 1 ? VENUE.laneMax : ys[i + 1] - 4.5));
  order.forEach((r, i) => { r.trait.laneY = ys[i]; r.b.y = laneYAt(ys[i], r.b.x); r.b.a = laneA() + wrapRad(r.b.a - laneA()) * 0.3; });   // settle each boat on its line, bow straight: from the 起こし on there's no rudder
  fleet.byCourse = {}; for (const r of fleet.boats) fleet.byCourse[r.trait.course] = r;
  fleet.rank = order;
  fleet.entryResult = { text: order.slice(0, nSlow).map(r => r.no).join('') + '/' + order.slice(nSlow).map(r => r.no).join(''), steals: E.steals, nSlow,
                        rewinds: fleet.boats.filter(r => r.en.rewind).length, viol: E.viol.slice() };
  fleet.entry = null;
  SS.phase = 'count'; SS.t0 = time + ENTRY_PRE; SS.hideAt = 0;
  toast('進入', fleet.entryResult.text + (E.steals ? '　前付けあり' : '') + (E.pitSteals ? '　ピット離れでコース取り' : ''), 'info');
  // the player's own boat: its (shadow) CPU must not plan attacks that other boats would react to
  for (const r of fleet.boats) if (r.player && fleet.fullControl) Object.assign(r.trait, { pushMul: 0, dump: 0, tsuke: 0 });
  // 6艇スタート練習: after the slit everyone just takes 1M in turn with room between them (no attacks, squeezes or dumps)
  if (fleet.practice6) for (const r of fleet.boats) {
    Object.assign(r.trait, { pushMul: 0, dump: 0, tsuke: 0 });
    if (r.trait.course > 1) { r.trait.tactic = 'sashiPlace'; r.trait.lineOff = (r.trait.course - 1) * 1.2; Object.assign(r.drv.mem, { planDecided: true, plan: 'sashiPlace', tacticNow: 'sashiPlace' }); }
  }
  if (onEntryHandoff) onEntryHandoff();
}

let entryMode = false;
/* ---- 場と水面: everything about the water comes from the venue (場) — 水質, 潮, the wind it gets, how rough it runs.
   One weather model for every mode: a day (wind strength, three shifts, tide phase, the day's temperature), then each
   race of it (wind gusting about the day's, tide every 2 races, temperature by the clock). Tide, temperature and waves
   are carried on the env already; their own effects and visuals hang off these fields when they come in. ---- */
const envU = (a, b) => a + Math.random() * (b - a);
const envPick = w => { let r = Math.random() * w.reduce((a, b) => a + b, 0); for (let i = 0; i < w.length; i++) if ((r -= w[i]) < 0) return i; return 0; };
function envDay(V, season, prev, force) {
  const W = V.wind, u = Math.random(), storm = force === 'storm' || u < (W.stormP || 0), strong = storm || u < (W.stormP || 0) + W.strongP;
  const base = storm ? envU(...W.storm) : strong ? envU(...W.strong) : envU(...W.base);
  const rain = Math.random() < (storm ? V.rain.storm : strong ? V.rain.strong : V.rain.calm);
  const dirW = (W.dirWS && W.dirWS[season]) || W.dirW, dirs = [ENV_DIRS[envPick(dirW)]];
  for (let i = 1; i < 3; i++) { if (Math.random() < W.keepP) { dirs.push(dirs[i - 1]); continue; } let d; do d = ENV_DIRS[envPick(dirW)]; while (d === dirs[i - 1]); dirs.push(d); }
  const tide0 = prev ? (prev.tide0 + 2 + Math.floor(Math.random() * 2)) % 12 : Math.floor(Math.random() * 12);
  const tBase = (SEASONS[season] || SEASONS.spring).t + V.temp.off + envU(-V.temp.jitter, V.temp.jitter);
  const sT = (SEASONS[season] || SEASONS.spring).t, wBase = sT * 0.75 + 5 + 0.3 * (tBase - sT);   // d400 水温: follows the season, far steadier than the air (夏 ≈27 ℃, 冬 ≈10 ℃)
  return { strong, storm, rain, base, dirs, tide0, tBase, wBase };
}
// d258 (リプレイ側の指摘): 発走時刻 follows the ナイター setting — night runs 1R 15:10 (as 6艇レース), day/夕方 the venue's day schedule
const NIGHT_START = 15 + 10 / 60, MIDNIGHT_START = 17 + 10 / 60, MORNING_START = 8 + 30 / 60;   // d290 モーニング: 1R 8:30 … 12R 14:00   // d289 ミッドナイト: 12R 22:40 (大村ミッドナイトの最終レース締切 22:40 に合わせて)
const raceHourOf = (V, R) => {   // d288: 自動 + ナイター開催 節; d289: ミッドナイト開催
  const S = typeof setsu !== 'undefined' && setsu, tm = typeof todMode !== 'undefined' ? todMode : 'day';
  const h0 = S && S.night === 'morning' ? MORNING_START : (tm === 'night' || tm === 'auto') && S && S.night === 'mid' ? MIDNIGHT_START : tm === 'night' || tm === 'auto' && S && S.night ? NIGHT_START : V.start.hour;
  return h0 + (R - 1) * V.start.per;
};
const hourTxt = h => `${Math.floor(h + 1e-9)}:${String(Math.round((h % 1) * 60) % 60).padStart(2, '0')}`;
function envRace(V, D, R) {
  const dir = D.dirs[Math.min(2, Math.floor((R - 1) / 4))], wind = Math.round(D.base * envU(...V.wind.gust) * (V.wind.lateR && R >= V.wind.lateR ? V.wind.lateK : 1) * 2) / 2;
  const hasTide = V.tide.amp > 0, ts = (D.tide0 + Math.floor((R - 1) / 2)) % 12, ph = ts / 12 * Math.PI * 2;
  const tideLv = hasTide ? Math.round(100 + V.tide.amp * Math.cos(ph)) : null, flow = hasTide ? Math.round(-Math.sin(ph) * 100) / 100 : 0;
  const wave = Math.max(0, Math.round(wind * (V.wave[dir] ?? V.wave.横風) + (hasTide && tideLv > 100 + V.tide.amp * 0.55 ? V.wave.highTide : 0) + envU(-0.5, 0.5)));
  const hour = raceHourOf(V, R), temp = Math.round((D.tBase + V.temp.swing * Math.sin(Math.PI * (hour - 8) / 12)) * 10) / 10;
  const short = wave >= V.short.wave || wind >= V.short.wind;
  const wtemp = D.wBase != null ? Math.round((D.wBase + 0.5 * Math.sin(Math.PI * (hour - 10) / 12)) * 10) / 10 : null;
  return { dir, wind, wave, tideLv, tideJa: hasTide ? TIDE_JA[ts] : null, flow, temp, wtemp, stab: short || wave >= V.stab.wave || wind >= V.stab.wind,
           laps: short ? 2 : 3, rain: !!D.rain, time: hourTxt(hour) };
}
// what the race engine takes (waterEnv): the wind as a vector (+x = toward 1M from the start = 追い風), the tide's drift,
// waves, 安定板 — plus the readings, for the screen and for effects still to come
function envPhysics(V, e) {
  const w = e.wind, wx = e.dir === '追い風' ? w : e.dir === '向かい風' ? -w : 0, wy = e.dir === '横風(外向き)' ? w : e.dir === '横風(内向き)' ? -w : 0;
  const td = V.tide.dir || [1, 0];
  return { wx, wy, cx: V.tide.flow * e.flow * td[0], cy: V.tide.flow * e.flow * td[1], wave: e.wave, stabilizer: e.stab, dir: e.dir, wind: w, temp: e.temp, wtemp: e.wtemp, tideLv: e.tideLv, tideJa: e.tideJa, water: V.water, laps: e.laps || 3, rain: !!e.rain };
}
const envText = e => `${e.time}頃 ${e.rain ? '雨 ' : ''}${e.wind ? e.dir + ' ' + e.wind.toFixed(1) + 'm' : '無風'} 波${e.wave}cm 気温${e.temp.toFixed(0)}℃${e.wtemp != null ? ` 水温${e.wtemp.toFixed(0)}℃` : ''}${e.tideJa ? ` ${e.tideJa}（${e.tideLv}cm）` : ''}${e.stab ? ' 安定板' : ''}${e.laps === 2 ? ' 周回短縮（2周）' : ''}`;
function randomWaterEnv(force) {
  const V = venueOf(VENUE.id), season = Object.keys(SEASONS)[Math.floor(Math.random() * 4)];
  return envPhysics(V, envRace(V, envDay(V, season, null, force), 1 + Math.floor(Math.random() * 12)));
}
// 周回: 3周, or 2周 when the race is shortened for rough water (周回短縮)
const raceLaps = () => (waterEnv && waterEnv.laps) || 3;
// 設定「天候」: 'auto' = the day's weather as drawn (6艇デモは無風), 'storm' = always 荒天 (to try it out)
let wxMode = 'auto';
try { wxMode = localStorage.getItem('honorGP.weather') || 'auto'; } catch (e) {}
const wxForced = () => wxMode === 'storm' && !lab.active ? Object.assign(randomWaterEnv('storm'), { forced: true }) : null;
function wxAnnounce() {
  if (!waterEnv) return;
  if (waterEnv.laps === 2) toast('周回短縮', `荒天のため2周戦${waterEnv.stabilizer ? '・安定板使用' : ''}`, 'warn');
  else if (waterEnv.stabilizer) toast('安定板使用', '水面が荒れています', 'info');
}
function startEntry(playerNo, kind = 'race', opts = {}) {
  if (runLog) runLogEnd('途中でやり直し');
  if (opts.setsu) { const sv = setsu && setsu.venue && VENUES_GEO[setsu.venue] ? setsu.venue : 'standard'; if (VENUE.id !== sv) setVenue(sv, false); }   // d236: 節間 on the 練習コース; d426: the GPモード at its own venue
  waterEnv = opts.env || wxForced() || (playerNo && !lab.active ? randomWaterEnv() : null);
  if (VR) { if (kind === 'p6') VR.discard(); else VR.begin(opts.setsu ? 'setsu' : playerNo ? 'race' : 'demo'); }
  fleet = makeEntryFleet(playerNo, { noMae: kind === 'p6', rows: opts.rows });
  fleet.setsu = opts.setsu || null;
  fleet.practice6 = kind === 'p6'; fleet.noMae = kind === 'p6'; fleet.fullControl = !!playerNo && kind === 'race';
  ptrs.clear(); steerTouch = false; sideOn('thr'); sideOn('steer');
  input.thr = input.steer = input.roll = input.pitch = 0;
  wake.length = 0; spray.length = 0;
  SS.phase = 'entry'; SS.hideAt = 0; $('clock').hidden = false;
  buildOrderStrip(); buildCard(); wxAnnounce();
  refreshFleetUi();
}
function nextRace() {
  if (fleet && fleet.setsu) return;   // 節間モード: the race decides what comes next
  if (fleet && fleet.tm) { tmOpen(); return; }   // d491 テストモード
  if (fleet && fleet.raceCfg) { openRaceSetup(true); return; }   // 6艇レース: back to the race's conditions
  if (fleet && fleet.playerNo) startEntry(fleet.playerNo);
  else if (entryMode) startEntry(null);
  else startFleet();
}
const playerRow = () => fleet && fleet.playerNo ? fleet.boats.find(r => r.player) : null;
// the player has the lever from the pits until the start line
// レース練習: the player keeps the boat for the whole race (until the finish, an accident or a フライング retirement)
// d177 (まえ): a player who is disqualified (妨害失格) hands the boat to the CPU like a flying boat — it then slows and keeps outside the wreck
const playerRacing = r => !!(r && fleet && fleet.fullControl && r.fin == null && !r.out && !(r.flying && r.passed1M) && !(r.dq && !r.flying) && !r.cauAuto);   // d178 (まえ): through the accident slow zone the CPU drives the player's boat too
function playerActive() { const r = playerRow(); return !!(r && (fleet.entry || (r.st == null && !r.lateTold) || playerRacing(r))); }
function startFleet() {
  swellReset();   // d309
  if (runLog) runLogEnd('途中で終了');
  { const fw = wxForced(); if (fw) waterEnv = fw; else if (waterEnv && waterEnv.forced) waterEnv = null; }
  if (VR) VR.begin('demo');
  fleet = freshFleet(setupFleet());
  ptrs.clear(); steerTouch = false; sideOn('thr'); sideOn('steer');
  wake.length = 0; spray.length = 0;
  SS.phase = 'count'; SS.t0 = time + PRE_RUN; SS.hideAt = 0; $('clock').hidden = false;
  buildOrderStrip(); buildCard();
  const k3 = fleet.boats.some(r => r.trait.kado&&r.trait.course===3);
  toast(k3 ? '3カド' : sgMode ? 'SG' : '6艇レース', k3 ? '3コースがカド。伸びと内艇の動きから攻め方を判断' : '枠なり進入・スロー3艇／ダッシュ3艇。出走表で各艇の特性を確認できます', 'info');
  wxAnnounce();
  refreshFleetUi();
}
function stopFleet() {
  fleet = null;
  input.thr = input.steer = input.roll = input.pitch = 0;
  $('order').hidden = true;
  beginStart();
  refreshFleetUi();
}
/* ---------- 6艇レース (d198, まえ) ----------
   The player picks the 枠, how the race starts — from the pits (進入あり) or lined up 枠なり with 20 s on the big clock —
   their own tilt, and the class of each CPU rider (an unpicked 枠 is drawn as usual). Later a 枠 can take a named rider. */
// d214 スタートアシスト (まえ: 選べる、ST .40〜.50、使っている間は勝てないのが鉄則): the CPU opens the lever on its own 起こし,
// aimed late, until the player takes the lever; no イケる／早い cut-in while it is on
const START_ASSIST = { st: 0.40, spread: 0.08 };
let startAssist = false;
try { startAssist = localStorage.getItem('honorGP.stAssist') === 'on'; } catch (e) {}
const RACE_MODE = { fixedLead: 20, dashEarly: 6 };   // d213: a dash boat's lever is the player's from 18 s out (the CPU's own 起こし from a deep dash came at 13–16 s, before the old 12 s hand-over)   // s before the start a 枠なり race begins
const RACE_CLS = [['', 'おまかせ'], ['3', 'B2'], ['2', 'B1'], ['1', 'A2'], ['0', 'A1'], ['4', 'A1★トップ'], ['5', 'A1★記念'], ...NAMED.map(n => ['n:' + n.id, `${n.name}（${n.cls}）`])];   // value = DRIVERS index, or n:<id> a named rider (d203)
// d440 (まえ 2026-12-12: 公開しない開発用に、GPモードの走りと同じ6艇レース): GPクラスのCPU と 宇城 速水（GP）— dev builds only (venueDevOn), with a top motor
const RACE_CLS_DEV = [['gp', 'GP（開発用）'], ['gp:hayami', '宇城 速水（GP・開発用）']];
const RACE_GP = { motorDraws: 3 };   // a GP motor: the best of 3 draws for each of 出足・伸び・回り足 (GPモード only hands out the top machines)
const raceGpOn = () => typeof venueDevOn === 'function' && venueDevOn() && venueAllowed('omura');   // d488: closed with the GPモード
let raceCfg = { no: 1, start: 'pit', tilt: -0.5, cls: [null, null, null, null, null, null], venue: null };   // d236 venue: null = the menu's コース
try { const c = JSON.parse(localStorage.getItem('honorGP.raceCfg') || 'null'); if (c && c.no >= 1 && c.no <= 6 && Array.isArray(c.cls)) raceCfg = Object.assign(raceCfg, c); } catch (e) {}
if (raceCfg.venue && !venueAllowed(raceCfg.venue)) raceCfg.venue = 'standard';   // d488: a closed course left over from the last race
if (!raceGpOn()) raceCfg.cls = raceCfg.cls.map(c => c === 'gp' || c === 'gp:hayami' ? null : c);
function raceModeRows(cfg, fixed) {
  const rows = newRows(fixed);
  for (const r of rows) {
    const c = cfg.cls[r.no - 1];
    if (r.no === cfg.no) {
      r.player = true; r.prof = DRIVERS[0];   // the player rides as an A1 (only its shadow CPU uses it)
      r.body = { sex: 'm', height: SETSU.body.ref, weight: SETSU.minWt.m, rideWt: SETSU.minWt.m }; r.motor.weightK = 1; r.motor.weightGrip = 1;
    } else if ((c === 'gp' || c === 'gp:hayami') && raceGpOn()) {
      r.prof = c === 'gp:hayami' ? { ...gpProf(), hayami: true } : gpProf();
      if (c === 'gp:hayami') { r.name = '宇城 速水'; r.helmet = 'hayami_shoki'; }   // d444: his own helmet
      for (let k = 1; k < RACE_GP.motorDraws; k++) { r.motor.deashi = Math.max(r.motor.deashi, 0.94 + Math.random() * 0.12); r.motor.nobi = Math.max(r.motor.nobi, motorNobiDraw(Math.random())); r.motor.mawari = Math.max(r.motor.mawari || 1, 0.95 + Math.random() * 0.1); }
    } else if (typeof c === 'string' && c.startsWith('n:') && NAMED_BY(c.slice(2))) namedRow(r, NAMED_BY(c.slice(2)), fixed);
    else if (c != null && DRIVERS[c]) r.prof = DRIVERS[c];
  }
  return rows;
}
// d203: a named rider in this row — her class table and ways, her own body, and the motor as drawn
// (a rider who never touches it: what's below par stays well below it, motorLowK times as far)
const UMI1 = { p: 0.12, pMotor: 0.4, pBig: 0.5, motorGood: 0.04, tiltIn: 0 };   // d278 羽美 in the 1枠: chance she sets 3.0 and pulls (ordinary / motor she trusts / SG), her tilt when she stays in
function namedRow(r, N, fixed) {
  r.named = N; r.prof = N.prof; r.name = N.name; r.temper = N.temper || r.temper;
  // d278 (まえ): in the 1枠 she only means to pull when she has set her 3.0 — some races (an SG, a motor she trusts) she does,
  // from the off; otherwise her tilt is down, she stays in and does not give way to a 前付け
  r.umiIn = false;
  if (N.out && r.no === 1) {
    const m = r.motor, good = (m.deashi + m.nobi + (m.mawari || 1) - 3) > UMI1.motorGood;
    r.umiIn = !(Math.random() < (sgMode ? UMI1.pBig : good ? UMI1.pMotor : UMI1.p));
  }
  if (N.out && (r.no >= 2 || !r.umiIn)) { r.pref = 'out'; r.key = 6.5 + r.no * 0.01; }   // 羽美: from any 枠 but the 1 she goes right out (in a 枠なり race too)
  else { r.pref = 'waku'; r.key = r.no; }
  const min = SETSU.minWt[N.body.sex];
  r.body = { ...N.body, rideWt: Math.max(N.body.weight, min) };
  r.motor.weightK = 1 - (r.body.rideWt - min) * 0.003; r.motor.weightGrip = 1 + (r.body.rideWt - min) * 0.005;
  if (N.motorLowK) for (const k of ['deashi', 'nobi', 'mawari']) if (r.motor[k] < 1) r.motor[k] = 1 - (1 - r.motor[k]) * N.motorLowK;
}
function startRaceMode(cfg) {
  if (cfg.tm) return tmStart(cfg.cfg);   // d491 テストモード（やり直し）
  cfg = JSON.parse(JSON.stringify(cfg));
  if (cfg.venue && VENUES_GEO[cfg.venue] && cfg.venue !== VENUE.id) setVenue(cfg.venue);   // d236: the race's コース
  cfg.venue = VENUE.id;
  playerTilt = cfg.tilt; B.tilt = playerTilt; if ($('tiltSel')) $('tiltSel').value = String(cfg.tilt);
  if (cfg.start === 'pit') startEntry(cfg.no, 'race', { rows: raceModeRows(cfg, false) });
  else startFixedRace(raceModeRows(cfg, true), cfg.no);
  fleet.raceCfg = cfg;
  refreshFleetUi();
}
// d455: opts.setsu — a 節間/GP race that skips the ピット離れ (開発用, setsuPitSkip): the courses come from the rows' own keys
function startFixedRace(rows, no, opts = {}) {
  if (runLog) runLogEnd('途中でやり直し');
  if (opts.setsu) { const sv = setsu && setsu.venue && VENUES_GEO[setsu.venue] ? setsu.venue : 'standard'; if (VENUE.id !== sv) setVenue(sv, false); swellReset(); }
  waterEnv = opts.env || wxForced() || randomWaterEnv();
  if (opts.setsu) for (const r of rows) r.player = r.no === no;   // d456: 節間 rows don't mark the player (startEntry did it in makeEntryFleet)
  if (VR) VR.begin(opts.setsu ? 'setsu' : 'race');
  fleet = freshFleet(setupFleet(rows, RACE_MODE.fixedLead));
  fleet.setsu = opts.setsu || null;
  fleet.playerNo = no; fleet.fullControl = !!no; fleet.focus = no; fleet.autoIdle = true;
  for (const r of fleet.boats) if (r.player) { r.inp = { thr: 0, steer: 0, roll: 0, pitch: 0 }; Object.assign(r.trait, { pushMul: 0, dump: 0, tsuke: 0 }); }
  ptrs.clear(); steerTouch = false; sideOn('thr'); sideOn('steer');
  input.thr = input.steer = input.roll = input.pitch = 0;
  wake.length = 0; spray.length = 0;
  SS.phase = 'count'; SS.t0 = time + RACE_MODE.fixedLead - CLOCK; SS.hideAt = 0; $('clock').hidden = false;
  buildOrderStrip(); buildCard();
  if (!opts.setsu) toast('6艇レース', '枠なりの並びから。大時計の針が動くまではCPUが待機、レバーを握れば自分で', 'info');
  wxAnnounce();
  refreshFleetUi();
}
let rsFromResult = false;
function rsDraw() {
  for (const bt of $('rsWaku').children) bt.setAttribute('aria-pressed', String(+bt.dataset.no === raceCfg.no)), bt.style.outline = +bt.dataset.no === raceCfg.no ? '3px solid var(--fg)' : '', bt.style.opacity = +bt.dataset.no === raceCfg.no ? 1 : 0.55;
  $('rsStart').value = raceCfg.start; $('rsTilt').value = String(raceCfg.tilt); if ($('rsVenue')) $('rsVenue').value = raceCfg.venue || VENUE.id;
  for (const lb of $('rsCpu').children) lb.hidden = +lb.dataset.no === raceCfg.no;
  for (const sel of $('rsCpu').querySelectorAll('select')) {
    const i = +sel.dataset.no - 1, c = raceCfg.cls[i];
    sel.value = c == null || (typeof c === 'string' && !(c.startsWith('gp') ? raceGpOn() : NAMED_BY(c.slice(2)))) ? '' : String(c);
    for (const op of sel.options) if (op.value.startsWith('n:')) op.textContent = RACE_CLS.find(x => x[0] === op.value)[1] + (raceCfg.cls.some((x, j) => j !== i && j !== raceCfg.no - 1 && x === op.value) ? '（他の枠）' : '');
  }
}
function rsSave() { try { localStorage.setItem('honorGP.raceCfg', JSON.stringify(raceCfg)); } catch (e) {} }
function openRaceSetup(fromResult) {
  rsFromResult = !!fromResult;
  for (const id of ['pmenu', 'waku']) $(id).hidden = true;
  paused = true; rsDraw(); $('raceSetup').hidden = false;
}
if ($('raceSetup')) {
  for (let no = 1; no <= 6; no++) {
    const bt = document.createElement('button');
    bt.textContent = no; bt.dataset.no = no; bt.style.background = LANE_COL[no - 1][0]; bt.style.color = LANE_COL[no - 1][1];
    bt.setAttribute('aria-label', `${no}号艇で出走`);
    bt.addEventListener('click', () => { raceCfg.no = no; rsDraw(); });
    $('rsWaku').appendChild(bt);
    const lb = document.createElement('label'); lb.dataset.no = no;
    const tag = document.createElement('b'); tag.textContent = no; Object.assign(tag.style, { background: LANE_COL[no - 1][0], color: LANE_COL[no - 1][1], borderRadius: '4px', padding: '0 6px', fontFamily: 'var(--f-num)' });
    const sel = document.createElement('select'); sel.dataset.no = no; sel.setAttribute('aria-label', `${no}号艇の相手`);
    for (const [v, t] of [...RACE_CLS, ...(raceGpOn() ? RACE_CLS_DEV : [])]) { const op = document.createElement('option'); op.value = v; op.textContent = t; sel.appendChild(op); }
    sel.addEventListener('change', () => {
      const v = sel.value === '' ? null : sel.value.startsWith('n:') || sel.value.startsWith('gp') ? sel.value : +sel.value;
      if (typeof v === 'string' && v !== 'gp') raceCfg.cls.forEach((c, i) => { if (c === v) raceCfg.cls[i] = null; });   // one of each named rider per race
      raceCfg.cls[no - 1] = v; rsDraw();
    });
    Object.assign(lb.style, { display: 'flex', alignItems: 'center', gap: '4px', minWidth: 0 }); Object.assign(sel.style, { flex: 1, minWidth: 0 });
    lb.append(tag, sel); $('rsCpu').appendChild(lb);
  }
  if (raceGpOn()) {   // d440 dev: one press puts the whole field on GP（速水 included if he was picked）
    const gb = document.createElement('button'); gb.type = 'button'; gb.className = 'btn ghost'; gb.style.justifySelf = 'start'; gb.textContent = '相手を全員GPに（開発用）';
    gb.addEventListener('click', () => { raceCfg.cls = raceCfg.cls.map(c => c === 'gp:hayami' ? c : 'gp'); rsDraw(); });
    $('rsCpu').after(gb);
  }
  $('rsStart').addEventListener('change', e => { raceCfg.start = e.target.value; });
  if ($('rsVenue')) $('rsVenue').addEventListener('change', e => { raceCfg.venue = e.target.value; });
  $('rsTilt').addEventListener('change', e => { raceCfg.tilt = +e.target.value; });
  $('rsGo').addEventListener('click', () => {
    rsSave(); $('raceSetup').hidden = true; paused = false; last = performance.now(); initAudio();
    startRaceMode(raceCfg);
  });
  $('rsClose').addEventListener('click', () => {
    rsSave(); $('raceSetup').hidden = true; paused = false; last = performance.now();
    if (rsFromResult && fleet) stopFleet();   // after a race: back to the water on your own
  });
}
function refreshFleetUi() {
  $('demoBtn').textContent = fleet ? (fleet.setsu ? (fleet.playerNo ? '棄権' : '結果へ') : fleet.playerNo ? '練習をやめる' : '自分で操作') : '6艇デモ';
  $('cardBtn').hidden = !fleet;
  $('skipBtn').hidden = true;
  $('demoTag').hidden = !fleet;
  $('again').hidden = !!fleet;
  if (typeof vlUi === 'function') vlUi();
}

const IDLE_INPUT = { thr: 0, steer: 0, roll: 0, pitch: 0 };
// d216 (まえ: フライング艇がコースの端に残り続ける): a flying boat past 1M is a ghost to the others (no contact, no wake, not avoided)
// and is taken off the water once it reaches the outside edge (r.gone: not run, not drawn, not logged — only its result stays)
const RETIRE_GONE = { edge: 7, v: 4, maxT: 30 };
const retiring = r => !!(r.flying && r.passed1M);
const GHOST_B = { x: 1e6, y: 1e6, a: 0, v: 0, cap: 0 };
function fleetStep(dt, playerInput) {
  if (fleet.tm) tmTick();   // d491 テストモードの記録
  if (fleet.entry) { entryStep(dt, playerInput); markMoStep(dt, fleet.boats.map(r => r.b)); if (VR) VR.frame(); return; }
  const timingBefore=fleet.boats.map(r=>timingPose(r.b,time));
  time += dt;
  const zero = SS.t0 + CLOCK;
  if(!lab.active && !fleet.slit)fleet.slit=slitCreate(fleet.playerNo?'レース練習':'6艇デモ');
  const all = fleet.boats.filter(r => !retiring(r)).map(r => r.b);
  const allC = fleet.boats.map(r => retiring(r) ? GHOST_B : r.b);   // contacts by fleet index; a ghost is parked far away
  // 引き波: how much wake is under each hull, and how square it is crossing it
  if (fleet.raceOn) swellStep(fleet.boats.filter(r => !r.gone).map(r => r.b), time, dt);   // d309 うねり
  for (const r of fleet.boats) {
    setWake(r.b, wakeAt(r.b.x, r.b.y, r.wakesOthers, time), r.st != null && fleet.raceOn ? swellAt(r.b.x, r.b.y, time) : 0);
    { const wm = wakeMul(r); if (wm !== 1) { r.b.inWake *= wm; r.b.wakeBump *= wm; } }   // d486 引き波耐性
    if (r.tiltLowK != null) r.b.tiltLowK = r.tiltLowK;
    if (r.holdV && HOLD_V.on && r.b.v < HOLD_V.wFrom) { const wl = Math.max(HOLD_V.wMin, (r.b.v - HOLD_V.wFull) / (HOLD_V.wFrom - HOLD_V.wFull)); r.b.inWake *= wl; r.b.wakeBump *= wl; }   // d497: ploughing along slowly the hull sits in the water and rides a wake out — it slows a fast boat, it doesn't stop a slow one
    // 波: the day's chop under every hull (a rough-riding boat feels it more; 安定板 takes the edge off it)
    const zr = r.st != null && roughOf();   // 2M の荒れ: once the boat is racing (the 待機行動 near 2M is left alone)
    const wi = waterEnv ? waveInfo(r.b.x, r.b.y) : null;
    const wvHere = (wi ? wi.h : 0) + (zr ? roughWave(r.b.x, r.b.y) : 0);
    r.b.waveH = wvHere;
    r.b.roughGrip = (zr ? 1 - roughOf().grip * roughAt(r.b.x, r.b.y) : 1) * (wi && wi.swellK && r.st != null ? 1 - ((venueOf(VENUE.id).tide.swell || {}).grip || 0) * wi.swellK : 1);   // d402 満潮のうねり: the hull can't be held on its edge
    if (waterEnv && (waterEnv.cx || waterEnv.cy)) { const c = curAt(r.b.x, r.b.y); r.b.curX = c[0]; r.b.curY = c[1]; } else { r.b.curX = r.b.curY = 0; }
    if (wvHere > 0) {
      const hk = waveHeadK(r.b.a), cf = wi ? wi.conf : 0;
      const wb = wvHere * ENV.waveBump * (hk + (0.75 - hk) * cf) * (r.b.hullRide || 1) * (r.b.stabilizer ? ENV.stabBump : 1) * (0.5 + 0.5 * Math.abs(Math.sin(wi && wi.ph != null ? wi.ph + r.no : time * 2.1 + r.b.x * 0.19 + r.no)));
      r.b.wakeBump = Math.max(r.b.wakeBump || 0, wb);
    }
    // 航跡: a boat ahead on (nearly) my line
    let tr = 0; const fx = Math.cos(r.b.a), fy = Math.sin(r.b.a);
    for (const q of fleet.boats) {
      if (q === r || q.b.cap > 0 || q.b.v < 8 || retiring(q)) continue;
      const dx = q.b.x - r.b.x, dy = q.b.y - r.b.y, f = dx * fx + dy * fy;
      if (f < 3 || f > TRAIL.range) continue;
      const l = Math.abs(-dx * fy + dy * fx);
      if (l < TRAIL.width) tr = Math.max(tr, (1 - f / TRAIL.range) * (1 - 0.5 * l / TRAIL.width));
    }
    r.b.trail = tr;
  }
  // 勝負どころ: racing boats with a rival within 12 m — except a leader already 25 m clear
  const racing = fleet.rank.filter(r => r.st != null && r.fin == null && !r.dq);
  for (const r of fleet.boats) { r.battle = false; r.fight = false; }
  racing.forEach((r, i) => {
    const near = racing.some(q => q !== r && Math.hypot(q.b.x - r.b.x, q.b.y - r.b.y) < 12);
    const clear = i === 0 && (racing.length < 2 || Math.hypot(racing[1].b.x - r.b.x, racing[1].b.y - r.b.y) > 25);
    r.battle = near && !clear;
    // d270 (まえ: 先頭が抜け出すと後ろは諦めたようになる → 少しでも着を上げる): after the 1周1M a boat with the next boat
    // ahead within CHASE.range m keeps racing it (no backing off, 後ろ重心 on the exits); within CHASE.battle m it is a 勝負どころ
    r.chase = false;
    if (CHASE.on && i > 0 && fleet.k1 && !fleet.caution) {
      const gapA = racing[i - 1].prog - r.prog;
      if (gapA < CHASE.range) r.chase = true;
      if (gapA < CHASE.battle) r.battle = true;
    }
  });
  // 跳ね上げの勝負どころ (d174, まえ): a rival within TRIM_CPU.fight m along the course, ahead or behind; clear of everyone = safe place, no pop
  racing.forEach(r => { r.fight = r.chase || racing.some(q => q !== r && Math.abs(q.prog - r.prog) < TRIM_CPU.fight); });
  for (const r of fleet.boats) {
    const b = r.b;
    if (r.gone) continue;
    let o = IDLE_INPUT;
    if (!r.out) {
      const fi = r.fin != null ? fleet.finOrder.indexOf(r) : -1;
      const occupied=lab.active?fleet.boats.filter(q=>!q.dq).sort((a,b)=>a.trait.course-b.trait.course):null;
      const inR=lab.active?occupied.filter(q=>q.trait.course<r.trait.course).at(-1):fleet.byCourse[r.trait.course-1];
      const outR=lab.active?occupied.find(q=>q.trait.course>r.trait.course):fleet.byCourse[r.trait.course+1];
    const env = { now: time, clockZero: (r.st == null && time < zero + 1.2) ? zero : null, laneY: r.trait.laneY, others: all, wakes: r.wakesOthers,
                  competitors:fleet.boats, inner: inR && !inR.dq ? inR.b : null, outer: outR && !outR.dq ? outR.b : null,
                  outerPlan: outR ? (outR.drv.mem.tacticNow || outR.trait.tactic) : null,
                  innerCommit: !!(inR && !inR.dq && inR.drv && inR.drv.mem.commit), innerGo: !!(inR && !inR.dq && inR.drv && inR.drv.mem.go),
                  outerCommit: !!(outR && !outR.dq && outR.drv && outR.drv.mem.commit), outerDash: !!(outR && !outR.dq && outR.trait && !outR.trait.slow), innerKu: !!(inR && !inR.dq && inR.drv && inR.drv.mem.ku === b),
                  outerSqueeze: fleet.boats.some(q => q !== r && !q.dq && q.drv && q.drv.mem.squeeze === r.b),
                  stAdv: inR && r.st != null ? (inR.st != null ? inR.st - r.st : Math.max(0, time - zero) - r.st) : 0,   // inside boat not across yet: at least this much behind
                    battle: r.battle, fight: !!r.fight, chase: !!r.chase, retire: r.flying && r.passed1M,
                    cruise: r.fin != null ? { ahead: fi > 0 ? fleet.finOrder[fi - 1].b : null } : null,
                    caution: fleet.caution && r.fin == null && !(r.flying && r.passed1M) && (fleet.locked || inCautionZone(r) || nearWreck(b, CAUTION_LOCK.near)) ? { ahead: r.dq ? dqAhead(r) : cautionAhead(r), wrecks: fleet.wrecks } : null };   // 失格艇も事故艇の外を徐行
      if (r.player) {
        const was = r.cauAuto; r.cauAuto = !!env.caution && !r.dq;
        if (r.cauAuto && !was && fleet.fullControl) toast('事故艇あり', '徐行区間はCPUが操縦（抜けたら自分に戻る）', 'warn');
      }
      env.finalStretch = r.laps === raceLaps() - 1 && (r.vis & 2) && b.y > 0;   // round the last mark, heading for the line
      if(lab.active)labBeforeDrive(r,env);
      markPlanR = MARK_TIGHT.on && r.battle ? OBSTACLES[0].r : null;
      o = r.drv.drive(b, env, dt);
      markPlanR = null;
      if(lab.active)labAfterDrive(r,o,env);
      if (r.player && r.st == null && time - dt > zero + 1 && !r.lateTold) { r.lateTold = true; toast('出遅れ', fleet.fullControl ? '1秒以内に越えられなかった' : '1秒以内に越えられなかった。CPUが引き継ぎ', 'bad'); }
      if (r.player && r.st == null && !r.lateTold) {
        // the player has the lever (and posture) until the start line; steering follows the lane
        const ps = playerInput ? playerInput.steer : 0;
        if (SS.phase === 'count') zigCheck(b, ps, r);
        // 6艇レース 枠なり: the CPU idles the boat in until the clock hand starts or the player takes the lever
        if (fleet.autoIdle && (time >= SS.t0 - (r.trait && r.trait.slow === false ? RACE_MODE.dashEarly : 0) || (playerInput && playerInput.thr >= 0.08))) { fleet.autoIdle = false; if (time >= SS.t0 - RACE_MODE.dashEarly) toast('大時計', 'ここからレバーは自分で', 'info'); }
        const am = r.drv.mem, pThr = playerInput ? playerInput.thr : 0;
        if (startAssist && !r.asSet) { r.asSet = true; am.stTarget = START_ASSIST.st + START_ASSIST.spread * ((r.no * 0.618 + time * 0.37) % 1); am.stErr = 0; am.misread = false; }
        const asThr = startAssist && am.go && pThr < 0.08 ? o.thr : null;   // the assist's lever whenever the player isn't squeezing (d214b まえ: 出遅れは破綻 — letting go never makes it late)
        o = { thr: asThr != null ? asThr : fleet.autoIdle ? (am.go ? 0 : o.thr) : pThr, steer: clamp(ps, -PRE_SLIT.steer, PRE_SLIT.steer), roll: 0, pitch: startAssist && am.go && !(playerInput && Math.abs(playerInput.pitch) > 0.2) ? 1 : playerInput ? playerInput.pitch : 0, ev: null };   // (the assist crouches too while it has the lever) スリットまでは舵は微調整だけ、傾きなし   // d213 (まえ: 勝手にレバーが入る): the idling CPU never makes the player's 起こし (on a deep dash its go came just before the hand-over)
        r.inp = o;
      } else if (r.player && playerRacing(r)) {
        // past the slit: rudder, lean, posture and lever are all the player's
        const pi = playerInput || IDLE_INPUT;
        o = { thr: pi.thr, steer: pi.steer, roll: pi.roll, pitch: pi.pitch, willie: !!pi.willie, trimSnap: !!pi.trimSnap, ev: null }; pi.willie = false; pi.trimSnap = false;
        r.inp = o; b.gripBoost = 1; b.pushing = false;
      } else if (r.player && r.inp !== r.drv.out) r.inp = r.drv.out;
      b.hold = fleet.pitMode && r.st == null && (r.player ? o.thr < 0.08 : !r.drv.mem.go) || (!r.player && r.drv.mem.cauYieldAt === time);
      if (o.ev === 'pushFail') pushFailed(r);
      else if (o.ev === 'squeeze') { fleet.squeezes++; toast('絞り', `${r.no}号艇が内の${inR?.no??"?"}号艇を絞りにいく`, 'info'); }
      else if (o.ev === 'resist') { fleet.resists++; toast('抵抗', `${r.no}号艇が張って抵抗`, 'warn'); }
      else if (o.ev === 'yield') fleet.yields++;
      else if (o.ev === 'pushOk') { fleet.pushTry++; toast('勝負', `${r.no}号艇が攻めのターンを決めた`, 'good'); }
    }
    if(lab.active)r.labApplied={thr:o.thr,steer:o.steer,roll:o.roll,pitch:o.pitch};
    b.slowStart = !!(r.trait && r.trait.slow);
    // d241 (まえ: 重さが抜ける距離を無しに、そこはモーター性能・ペラ・チルトに準拠で): no start-only pull in a race — 起こし climbs like any other
    // acceleration (thrustK + 行き足 gainK, the motor's 出足/伸び, the prop, the tilt). TA/展示 (B.preStart, physics.js) keep theirs (records).
    b.preStart = RACE_START_PULL ? (lab.active ? 0 : r.st == null ? (SS.phase === 'count' ? 1 : 0) : (!r.drv.mem.firstDone && b.y > 0 && r.laps === 0 ? preStartAfter(boatBow(b).x, b.slowStart) : 0)) : 0;
    if (r.player && !lab.active) {
      if (!r.logged && !runLog && r.st == null && SS.phase === 'count' && o.thr >= 0.3) { r.logged = true; runLogBegin(b, `${r.no}号艇 ${r.trait.course}コース${r.trait.slow ? 'スロー' : 'ダッシュ'}`, zero); }
      if (runLog && runLog.b === b && (r.drv.mem.firstDone || r.out || time > zero + 30)) runLogEnd(`起こし ${Math.round(r.trait.okoshi || 0)}m / ST ${r.st == null ? '—' : r.st < 0 ? 'F' + fmtST(-r.st) : fmtST(r.st)} / チルト ${b.tilt} / 出足 ${(b.deashi || 1).toFixed(3)} 伸び ${(b.nobi || 1).toFixed(3)}`);
    }
    if (VR) VR.inp(b, o);
    const ev = boatPhysics(b, o, dt);
    if (b.wilEv === 'ok' && !(time < (r.wilJkAt || -99) + 10)) { r.wilJkAt = time; jkSay('willie', r.no); if (!(r.player || r === focusRow())) sfxWillie(b.x, b.y); }   // d210: 実況 + 音 for anyone's ウィリー
    if (r.player || r === focusRow()) willieToast(b); else b.wilEv = null;
    if (r.player && !lab.active && r.st != null && !r.out && !r.dq) turnGradeStep(r.tg || (r.tg = { on: false }), b, o.thr, b.harmony || 0, dt);   // d340 ターンの名前（成功だけ）
    if (r.player && runLog && runLog.b === b) runLogStep(b, o, zero, r.st != null && !r.logSt ? (r.logSt = true, 'スリット通過') : '');
    if(lab.active&&ev)labEvent('physics',r.no,{label:ev});
    if (ev && ev.startsWith('cap:') && !r.out) accident(r, '転覆', ev.slice(4));
    else if (ev === 'graze' || ev === 'grazeBoom') { if (ev === 'graze') markMoHit(b); if (VR) VR.ev('hit', r.no, hitPayload(ev, b)); }
    else if (ev === 'buoy' || ev === 'boom') { b.markHitAt = time; if (ev === 'buoy') markMoHit(b); if (VR) VR.ev('hit', r.no, hitPayload(ev, b)); toast(ev === 'buoy' ? 'ターンマークに乗り上げ' : '消波装置に乗り上げ', `${r.no}号艇`, 'warn'); }
    // 内側航走: crossing the course centreline between the marks means a mark was cut
    if (r.st != null && !r.dq && r.fin == null && !r.relegated && r.prevY != null && Math.sign(r.prevY) !== Math.sign(b.y) && Math.abs(b.x) < MK - 1) {
      if(lab.active)labEvent('inside_course',r.no,{label:'内側航走'});
      // d267 (まえ: 側面で押し合って相手を中央線の向こうへ押し出したら、押し出した方を失格に): shoved over the line by another
      // boat in the last PUSH_OUT.window s → the pusher is 失格 (妨害) and the boat pushed over is not counted as 内側航走
      const pr = b.shoveBy && time - (b.shoveAt ?? -99) < PUSH_OUT.window ? fleet.boats.find(q => q.b === b.shoveBy && q !== r) : null;
      if (pr && !pr.dq) {
        if (VR) VR.ev('push_out', pr.no, { victim: r.no });
        disqualify(pr, `${r.no}号艇を中央線の内側へ押し出し`);
      } else if (time - (b.boomJumpAt ?? -99) < 3) {
        // d348 (まえ: 消波装置を乗り越えたら、故意なら失格。ぶつけられたりの選手責任外ならそのまま続行 — that case is the push above)
        if (VR) VR.ev('inside_course', r.no, { boom: true });
        disqualify(r, '消波装置を乗り越えて内側へ');
      } else {
        r.relegated = true; fleet.cutsInside++; if (VR) VR.ev('inside_course', r.no, null);
        toast('内側航走', `${r.no}号艇 ターンマークの内側を通過　6着扱い`, 'bad');
      }
    }
    r.prevY = b.y;
    boatFx(b, r.wake, dt);
    if (r.flying && !r.passed1M && b.y < -5 && b.x < MK - 10) { r.passed1M = true; r.retireAt = time; r.wake = []; }   // a fresh trail the others never read (theirs hold the old array)
    if (retiring(r) && (wallGap(b.x, b.y) < RETIRE_GONE.edge && b.v < RETIRE_GONE.v || time - r.retireAt > RETIRE_GONE.maxT)) {
      r.gone = true; b.v = 0; b.vl = 0; r.wake = []; if (VR) VR.ev('gone', r.no, null);
    }
    if (b.x > MK - 15) r.vis |= 1;
    if (b.x < -MK + 15) r.vis |= 2;
  }

  // d277 (まえ: 1周1マークを回るまでは斜行判定を緩く): a boat is past 1M once it reaches the back straight (sticky)
  for (const r of fleet.boats) if (!r.past1M && (r.laps > 0 || r.b.y < -4)) r.past1M = true;
  // 斜行: on a straight, a boat sliding sideways across one that is behind or alongside it
  if (time > zero + 1.5 && !fleet.caution) for (const r of fleet.boats) {
    const b = r.b;
    // judged once the boat is properly on the straight, not while it is still coming out of a turn
    if (r.st == null || r.fin != null || r.dq || b.cap > 0 || Math.abs(b.x) > STRAIGHT_X - 12) continue;
    const vy = Math.sin(b.a) * b.v + Math.cos(b.a) * b.vl;   // sideways speed across the straight
    if (Math.abs(vy) < 2.2) continue;
    const cd = b.y > 0 ? 1 : -1;
    for (const q of fleet.boats) {
      if (q === r || q.b.cap > 0 || q.dq) continue;
      const along = (q.b.x - r.b.x) * cd, gap = q.b.y - b.y;
      if (along > -10 && along < 1.5 && Math.sign(gap) === Math.sign(vy) && Math.abs(gap) < 4.5) {
        cutAcross(r, q, vy, gap, '斜行');
        break;
      }
    }
  }
  // 第19条: on a straight, moving across toward a boat it overlaps fore and aft (並走中に相手側へ転舵) is 不良航法.
  // Before the slit the same sudden 斜行 into a neighbour is a 待機行動違反 instead.
  if (!fleet.caution && !lab.active) for (const r of fleet.boats) {
    const b = r.b;
    if (r.fin != null || r.dq || r.out || b.cap > 0 || b.y <= 0 && r.st == null || Math.abs(b.x) > STRAIGHT_X - 12) continue;
    const pre = r.st == null;
    if (pre && SS.phase !== 'count') continue;
    const vy = Math.sin(b.a) * b.v + Math.cos(b.a) * b.vl;
    if (Math.abs(vy) < (pre ? 0.9 : RULE19.vy)) continue;
    const cd = b.y > 0 ? 1 : -1;
    for (const q of fleet.boats) {
      if (q === r || q.b.cap > 0 || q.dq || (pre !== (q.st == null))) continue;
      const along = (q.b.x - b.x) * cd, gap = q.b.y - b.y;
      if (Math.abs(along) >= RULE19.overlap || Math.sign(gap) !== Math.sign(vy) || Math.abs(gap) > RULE19.gap) continue;
      if (pre) {
        const key = r.no * 10 + q.no + 100;
        if ((fleet.cutCool[key] || 0) > time) continue;
        fleet.cutCool[key] = time + 3;
        startFoul(r, 'スタート前の斜行'); break;
      }
      cutAcross(r, q, vy, gap, '第19条');
      break;
    }
  }
  // ツケマイ result: once both are round 1M, is the attacker in front of its target?
  for (const r of fleet.boats) {
    const m = r.drv.mem;
    if (m.tacticNow !== 'tsuke' || !m.tsukeQ || r.tsukeJudged || r.out) continue;
    const q = m.tsukeQ;
    if (r.b.y < -5 && q.y < -5 && r.b.x < MK - 12 && q.x < MK - 12) {
      r.tsukeJudged = true; fleet.tsukeTry++;
      const t = fleet.boats.find(x => x.b === q);
      if (r.b.x < q.x - 1) { fleet.tsukeWin++; toast('ツケマイ', `${r.no}号艇が${t.no}号艇に張りついて回り、前に出た`, 'good'); }
      else toast('ツケマイ不発', `${r.no}号艇、${t.no}号艇を捉えきれず`, 'warn');
    }
  }
  // hull contact
  for (const e of boatContacts(allC)) {
    const A = fleet.boats[e.i], Bt = fleet.boats[e.j];
    if(lab.active)labEvent('contact',A.no,{label:'艇間接触',other:Bt.no,x:e.x,y:e.y,impulse:e.J});
    if (VR) VR.contact(A.no, Bt.no, e);
    // fighting a squeeze side by side (抵抗): hull rubbing on hull, even gently, can put the resisting boat over
    const fighter = A.drv.mem.resistQ === Bt.b ? A : Bt.drv.mem.resistQ === A.b ? Bt : null;
    if (fighter && !fighter.out && time > (fighter.fightRollT || 0)) {
      fighter.fightRollT = time + 0.5;
      const other = fighter === A ? Bt : A;
      if (FORCE.on && !other.dq) other.interfere = { q: fighter, t: time, force: true };   // d305: going over under a squeeze is the squeezer's doing
      if (simRandom() < SQUEEZE.fightCap * (fighter.prof.hazMul ?? (RISK[fighter.prof.name] || RISK.B1).hit)) accident(fighter, simRandom() < 0.5 ? '転覆' : '落水', `${other.no}号艇の絞りで接触`, other);
    }
    if (e.J < 1.5) continue;
    for (let n = 0; n < Math.min(14, 4 + e.J * 2); n++) {
      const an = simRandom() * Math.PI * 2, sp = 1.5 + simRandom() * e.J;
      spray.push({ x: e.x, y: e.y, vx: Math.cos(an) * sp, vy: Math.sin(an) * sp, t: time, life: 0.4 + simRandom() * 0.4 });
    }
    const key = Math.min(A.no, Bt.no) * 10 + Math.max(A.no, Bt.no);
    if ((fleet.touchCool[key] || 0) > time) continue;
    fleet.touchCool[key] = time + 2;
    fleet.touches++;
    // 頭から側面へ: the boat whose bow went into the other's side carries it — if that boat goes over, 妨害失格
    for (const [x, y] of [[A, Bt], [Bt, A]]) {
      const bw = boatBow(x.b), ang = Math.abs(wrapRad(x.b.a - y.b.a));
      if (!(ang > SIDE_ON.ang && Math.hypot(e.x - bw.x, e.y - bw.y) < 1.6)) continue;
      // d276 (まえ「大惨事」ログ: 4号艇がまくりで2号艇の前を横切り、2号艇の舳先が当たって2号艇が失格): when the boat that was hit had
      // been turning across x's path (heading in toward x's line), the crossing boat carries it, not the one whose bow met its side
      const sd = Math.sign(Math.cos(x.b.a) * (y.b.y - x.b.y) - Math.sin(x.b.a) * (y.b.x - x.b.x)), cross = sd * wrapRad(y.b.a - x.b.a) < -TBONE.crossAng;
      const by = cross ? y : x, on = cross ? x : y;
      if (!by.dq) { by.interfere = { q: on, t: time }; if (!cross) by.tbone = (by.tbone || 0) + 1; }
    }
    // d305 FORCE (まえ: 沈めたり、沈んだりしたら強引に行った方の責任): the boat that was closing in sideways on the other carries the
    // contact — if the other goes over it is 妨害失格; if it goes over itself, that is its own doing (the wall is not blamed)
    if (FORCE.on) { let f = forcerOf(A, Bt);
      // d306 (まえ): with the player in it, a bow put into the side of a boat that was already in front of it (its middle past that bow)
      // is the hitter's doing, whoever was moving across — it had the room to slow down
      if (A.player || Bt.player || wallTarget(A.b) || wallTarget(Bt.b)) for (const [x, y] of [[A, Bt], [Bt, A]]) {
        const bw = boatBow(x.b), ang = Math.abs(wrapRad(x.b.a - y.b.a)), fwdY = (y.b.x - x.b.x) * Math.cos(x.b.a) + (y.b.y - x.b.y) * Math.sin(x.b.a);
        if (ang > SIDE_ON.ang && Math.hypot(e.x - bw.x, e.y - bw.y) < 1.6 && fwdY > BOW_TIP + WALL_HOLD.ahead) { f = x; break; }
      }
      if (f) { const o = f === A ? Bt : A; if (o.interfere && o.interfere.q === f && o.interfere.t === time) o.interfere = null; if (!f.dq) f.interfere = { q: o, t: time, force: true }; fleet.forces = (fleet.forces || 0) + 1; } }
    (fleet.touchLog || (fleet.touchLog = [])).push({ t: time, a: A, b: Bt, J: e.J, x: e.x, y: e.y, ra: A.drv && A.drv.mem.turnRole && A.drv.mem.turnRole.role, rb: Bt.drv && Bt.drv.mem.turnRole && Bt.drv.mem.turnRole.role, pa: [A.b.x, A.b.y, A.b.a], pb: [Bt.b.x, Bt.b.y, Bt.b.a] });
    sfxHit(e.x, e.y, e.J);
    // contact right after cutting across the victim's path is interference
    // d168 (まえ): racing contact is not called by itself — side by side (舳先をかけた競り合い, ダンプ) it is part of racing.
    // Only a hard hit that is not side to side is 不良航法; if the boat hit goes over, it is 妨害失格 either way (interfere).
    for (const [x, y] of [[A, Bt], [Bt, A]]) if (x.lastCut && x.lastCut.q === y && time - x.lastCut.t < CUT.window && !x.dq) {
      const lc = x.lastCut; x.interfere = { q: y, t: time }; x.lastCut = null;
      const side = Math.abs(wrapRad(x.b.a - y.b.a)) < CONTACT_RULE.sideAng;
      const cutK = lc.kind === '斜行' ? '斜行' : '転舵';
      const early = EARLY_CUT.on && !x.past1M;   // d277: before 1M a side-by-side touch after a cut costs nothing
      if (lc.steep && !(early && side)) furyo(x, y, `${y.no}号艇の前へ${cutK}して接触`);   // d213: a steep cut that ends in contact
      else if (CONTACT_RULE.strict || (!side && e.J >= CONTACT_RULE.hardJ)) furyo(x, y, `${y.no}号艇に${side ? '' : '強く'}接触`);
    }
    const dumper = A.drv.dumping(Bt.b) ? A : Bt.drv.dumping(A.b) ? Bt : null;
    if (dumper) { const vic = dumper === A ? Bt : A; fleet.dumps++; if (VR) VR.ev('dump', dumper.no, { other: vic.no }); toast('ダンプ', `${dumper.no}号艇が${vic.no}号艇を外へ押し出した`, 'warn'); }
    else if (e.rear >= 0 && e.J > 3) { const hit = fleet.boats[e.rear], vic = hit === A ? Bt : A; fleet.rears++; if (VR) VR.ev('rear_hit', hit.no, { other: vic.no, J: e.J }); toast('追突', `${hit.no}号艇が${vic.no}号艇に後ろから接触`, 'bad'); }
    else if (e.J > 2.5) toast('接触', `${A.no}号艇と${Bt.no}号艇`, 'warn');
    // a heavy hit can put the boat that took the brunt of it over, or its rider in the water
    // a heavy hit can put either boat over — the one that took the brunt more likely, the one that hit it too —
    // and far more easily when the hull was already unsettled (bucking on a wake, near its grip limit, sliding)
    const vic = e.JA >= e.JC ? A : Bt, other = vic === A ? Bt : A;
    for (const [x, y, share] of [[vic, other, 1], [other, vic, CAPSIZE.hitter]]) {
      if (x.out) continue;
      const xb = x.b, vb = xb.wakeBump || 0, unst = Math.max(0, (xb.load || 0) - 0.7) + (DRIFT.on ? (xb.slideX || 0) * 0.5 : Math.max(0, Math.abs(xb.vl) - 1.5) * 0.15);   // (ドリフト: a turn always slides — only skating out past the edge counts)
      const jLim = Math.max(CAPSIZE.jMin, CAPSIZE.j0 - 6 * vb - CAPSIZE.unstJ * unst);
      if (e.J <= jLim) continue;
      const sh = x === other && e.J >= CAPSIZE.heavyJ ? 1 : share;
      const p = clamp((e.J - jLim) / CAPSIZE.span * (1 + 2 * vb + CAPSIZE.unstP * unst), 0, 0.6) * sh * (x.prof.hazMul ?? (RISK[x.prof.name] || RISK.B1).hit) * (x.holdV ? ROUND_OUT.touch : 1);
      if (simRandom() < p) { accident(x, simRandom() < 0.5 ? '転覆' : '落水', `${y.no}号艇との接触${vb > 0.3 ? '（引き波で暴れていた）' : unst > 0.2 ? '（姿勢が乱れていた）' : x === other ? '（当てた側）' : ''}`, y); if (!CAPSIZE.both) break; }
    }
  }
  fleetTimingStep(timingBefore,zero);
  if (fleet.practice6 && !fleet.p6Done && SS.phase !== 'count') {
    const live = fleet.boats.filter(r => !r.dq && !r.out);
    if (live.every(r => r.drv.mem.firstDone) || time > zero + 30) finishP6();
  }
  if(!lab.active)slitCapture(fleet.slit,time-zero,fleet.boats);
  if (SS.phase === 'count' && time > zero + 1.2) {
    SS.phase = 'done'; SS.hideAt = time + 2.5; fleet.raceStart = zero; fleet.raceOn = true;
    const started = fleet.boats.filter(r => r.st != null && r.st >= 0).sort((a, b) => a.st - b.st);
    if (started.length) toast('スタート', `トップST ${started[0].no}号艇 ${fmtST(started[0].st)}（${started[0].trait.slow ? 'スロー' : 'ダッシュ'}）`, 'info');
  }
  if (SS.phase === 'done' && SS.hideAt && time > SS.hideAt) { SS.phase = 'off'; $('clock').hidden = true; }
  rpSample(fleet, zero);
  jikkyo(zero, dt);
  fleet.rankT -= dt;
  if (fleet.rankT <= 0) { fleet.rankT = 0.25; fleet.rank = fleet.boats.slice().sort((a, b) => b.prog - a.prog); }
  const stillRacing = fleet.boats.filter(r => !r.dq && r.fin == null).length;
  if (!fleet.endAt && time > zero + 5 && (stillRacing === 0 || (fleet.order.length && time > fleet.order[0].fin + 30))) {
    fleet.endAt = time + 7;
    // d221 不完走 (まえ: a boat lost out there that won't make it home is out): 30 s after the winner, anyone still running is 失格
    if (stillRacing > 0) for (const r of fleet.boats) if (!r.dq && r.fin == null) {
      r.dq = true; r.unfinished = true; fleet.dqs++;
      if (VR) VR.ev('dq', r.no, { why: '不完走' });
      toast('不完走', `${r.no}号艇 1着から30秒以内にゴールできず　失格`, 'bad');
    }
    if (VR) { const home = stillRacing === 0, ord = fleet.order.filter(r => !r.skipped); VR.finish(home ? (ord.length ? 'finished' : 'no_race') : 'timeout', home && ord.length ? Math.max(...fleet.finOrder.map(r => r.fin)) : time); }
    if (!lab.active) rpFinish(fleet);
    if(!lab.active)slitArchive(fleet.slit,fleet.boats,resultLine());
    if(!lab.active)setTimeout(() => toast('レース結果', fleet ? resultLine() : '', 'good'), 300);
  }
  if (fleet.endAt && time > fleet.endAt && !fleet.resShown) {if(lab.active)labFinish('レース終了');else { fleet.resShown = true; resultShow(fleet.setsu ? () => setsuRaceDone() : () => nextRace()); }}
  markMoStep(dt, fleet.boats.map(r => r.b));
  if (VR) VR.frame();
}

// Judge all boats before sorting: a faster crossing within the same step wins,
// regardless of boat number, array order or render frame rate.
function fleetTimingStep(previous,zero){
  const hadWinner=fleet.order.length>0;
  let finishedNow=false;
  for(let i=0;i<fleet.boats.length;i++){
    const r=fleet.boats[i],at=gateCrossing(START_GATE,previous[i],timingPose(r.b,time));
    if(at==null || r.out)continue;
    if(r.st==null){
      r.st=startOffset(at,zero);r.vis=0;
      if(VR)VR.ev('st',r.no,{st:r.st,flying:r.st<0,late:r.st>1},at);
      if(r.st<0){r.flying=true;r.dq=true;toast('フライング',`${r.no}号艇 F${fmtST(-r.st)}　返還、1マークを過ぎたら離脱${r.player?cutinNote(r.st):''}`,'bad');}
      // d467 (まえ: 出遅れはフライングと同じ扱いでレースから除外): ST over 1 s = 出遅れ — 返還欠場, leaves after 1M like a flying boat
      else if(r.st>1&&LATE_OUT.on){r.flying=true;r.late=true;r.dq=true;toast('出遅れ',`${r.no}号艇 ST ${fmtST(r.st)}　返還、1マークを過ぎたら離脱`,'bad');}
      else if(r.player&&!r.lateTold)toast(r.st<=.15?'好スタート':r.st<=.3?'スタート':'遅れ気味',`ST ${fmtST(r.st)}${cutinNote(r.st)}${fleet.fullControl?'':'　ここからCPUが引き継ぎ'}`,r.st<=.15?'good':r.st<=.3?'warn':'bad');
    }else if(r.vis===3&&r.fin==null&&!r.flying){
      r.laps++;r.vis=0;
      if(VR)VR.ev('lap',r.no,{lap:r.laps},at);
      if(r.laps>=raceLaps()){r.fin=at;r.finY=boatBow(r.b).y;r.finV=r.b.v;finishedNow=true;fleet.finOrder.push(r);if(!r.dq)fleet.order.push(r);if(VR)VR.ev('finish',r.no,{dq:!!r.dq,place:r.dq?null:fleet.order.length},at);}
    }
  }
  fleet.finOrder.sort((a,b)=>a.fin-b.fin);fleet.order.sort((a,b)=>a.fin-b.fin);
  if(finishedNow)photoCheck();
  if(!hadWinner&&fleet.order.length){const r=fleet.order[0];toast('ゴール',`1着 ${r.no}号艇 ${fmtRT(r.fin-zero)}（${r.trait.course}コース・${TACTIC_JA[r.drv.mem.tacticNow||r.trait.tactic]}）`,'good');}
  for(const r of fleet.boats){
    const b=r.b,bow=boatBow(b),li=fleet.locked?fleet.lockOrder.indexOf(r):-1;
    const pg=r.fin!=null?1e6-fleet.order.indexOf(r):li>=0?5e5-li:r.st==null?bow.x-1000:r.laps*LREF+((loopS(13,bow.x,bow.y)-MK+LREF)%LREF);
    r.pgRaw=pg; r.prog=r.dq?-3e6+(r.out?0:1):r.relegated?-2e6+pg/1e3:pg;   // (pgRaw: where it really is — a 失格 boat still running is placed by it for the wreck zones)
  }
  if(finishedNow)fleet.rank=fleet.boats.slice().sort((a,b)=>b.prog-a.prog);
  // 決まり手の材料 (d222): who got past whom round the first 1M, and on which side — then who led on the back straight
  if(!fleet.k1)kimariteWatch(zero);
  cautionCheck();
}

// 写真判定: two boats crossing the line within PHOTO.gap s of each other (about 1.7 m at full speed) go to the photo;
// within PHOTO.tie s it is a 同着 (dead heat) and both get the same place
const PHOTO = { gap: 0.08, tie: 0.0015, wait: 2.5 };
function photoPairs() {
  const o = fleet.order.filter(r => !r.skipped), P = [];
  for (let i = 1; i < o.length; i++) { const a = o[i - 1], b = o[i], dt = b.fin - a.fin; if (dt < PHOTO.gap) P.push({ a, b, dt, place: fleet.order.indexOf(a) + 1, tie: dt < PHOTO.tie }); }
  return P;
}
function photoCheck() {
  fleet.photoSaid = fleet.photoSaid || [];
  for (const p of photoPairs()) {
    const k = p.a.no * 10 + p.b.no; if (fleet.photoSaid.includes(k)) continue; fleet.photoSaid.push(k);
    if (VR) VR.ev('photo', p.a.no, { place: p.place, other: p.b.no, dt: p.dt, tie: p.tie });
    jkSay('photo', p.place, p.a.no, p.b.no);
    toast('写真判定', `${p.place}着争い ${p.a.no}号艇と${p.b.no}号艇`, 'warn');
  }
}
// the photo: where each boat's bow was when the first of the group touched the line (along = m behind the line)
function photoDraw(cv, groups) {
  const c = cv.getContext('2d'), W = cv.width, H = cv.height; c.clearRect(0, 0, W, H);
  c.fillStyle = '#0d2633'; c.fillRect(0, 0, W, H);
  for (let x = 0; x < W; x += 7) { c.fillStyle = `rgba(255,255,255,${0.03 + 0.03 * ((x / 7) % 2)})`; c.fillRect(x, 0, 4, H); }   // the slit camera's water streaks
  const lx = W * 0.72, pxm = 34;   // finish line, px per m
  c.strokeStyle = '#ff4a3d'; c.lineWidth = 2; c.beginPath(); c.moveTo(lx, 0); c.lineTo(lx, H); c.stroke();
  const boats = groups.flat(), ys = boats.map(r => r.finY), y0 = Math.min(...ys), y1 = Math.max(...ys), span = Math.max(4, y1 - y0);
  const lane = (H - 30) / Math.max(1, boats.length);
  boats.slice().sort((a, b) => a.finY - b.finY).forEach((r, i) => {
    const first = groups.find(g => g.includes(r))[0], back = (r.fin - first.fin) * (r.finV || 20);
    const bx = lx - back * pxm, cy = 16 + lane * (i + 0.5), L = 3 * pxm, Hh = Math.min(lane * 0.7, 26);
    c.fillStyle = r.col[0]; c.strokeStyle = 'rgba(0,0,0,.5)'; c.lineWidth = 1;
    c.beginPath(); c.moveTo(bx, cy); c.lineTo(bx - L * 0.25, cy - Hh / 2); c.lineTo(bx - L, cy - Hh / 2); c.lineTo(bx - L, cy + Hh / 2); c.lineTo(bx - L * 0.25, cy + Hh / 2); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = r.col[1]; c.font = `bold ${Math.round(Hh * 0.7)}px sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(String(r.no), bx - L * 0.6, cy + 1);
  });
  c.fillStyle = '#fff'; c.font = '11px sans-serif'; c.textAlign = 'right'; c.textBaseline = 'top'; c.fillText('ゴール', lx - 4, 3);
}
const photoGapJa = p => p.tie ? '同着' : (d => d < 0.3 ? `舳先わずか（約${Math.max(1, Math.round(d * 100))}cm）` : `約${d.toFixed(1)}m`)(p.dt * (p.b.finV || 20));

// 決まり手 (d222, まえ: judge by what happened in the race, not by where boats ended up)
// Round the first 1M every pair of boats is watched on a "radial line" progress around the mark (so a wide boat level
// with an inside one is level, not ahead). When one gets past another we note the side: further from the mark = 外から, nearer = 内から.
// A boat already in front when the turn begins (叩いて先に回る) counts as 外から over the boats inside it.
// The lead is taken once the front boat is out on the back straight and clear by a boat length or so (K1_AT.clear m), or, if it is
// still close, when it reaches the 2M approach — so a まくり that only gets past on the back straight still counts as the 1M move.
//   1コースが先頭 = 逃げ / 内側の艇を全部外から = まくり / 全部内から = 差し / 混ざる = まくり差し
//   その先頭が1着でない = 抜き（先頭が転覆・失格などでいなくなった = 恵まれ）
const K1_AT = { close: 6, after: 30, front: 2, open: MK - 40, clearX: MK - 60, clear: 8, judgeX: -MK + 40, R0: 15, cap: 40 };
function turnS(b) {   // progress round 1M along radial lines, m (R0 per radian in the turn)
  const p = boatBow(b), K = K1_AT;
  if (p.x < MK && p.y >= 0 && !(b.y < 0)) return p.x - MK;   // on the way in
  if (p.x < MK && p.y < 0) return K.R0 * Math.PI + (MK - p.x);   // out on the back straight
  return K.R0 * clamp(Math.atan2(p.x - MK, p.y), 0, Math.PI);   // in the turn: 0 = level with the mark coming in, π = level going out
}
function kimariteWatch(zero) {
  const f = fleet, K = f.k1w || (f.k1w = { on: false, ahead: {}, side: {}, off: {} });
  const run = f.boats.filter(r => r.st != null && !r.out);   // a flying boat still runs the 1M, so it is still there to be passed
  const s = new Map(run.map(r => [r, turnS(r.b)]));
  const key = (a, b) => a.no * 10 + b.no;
  if (K.wait2) { /* sides are settled: only the lead is still open */ }
  else if (!K.on) {
    if (!(time > zero + 1 && run.some(r => r.b.y > 0 && boatBow(r.b).x > K1_AT.open))) return;
    K.on = true;
    // d397: only a boat clearly in front going in (K1_AT.front m) has gone over the other from outside; boats about level are judged by where each went round (K.off)
    for (const a of run) for (const b of run) if (a !== b) { const ah = s.get(a) > s.get(b); K.ahead[key(a, b)] = ah; K.side[key(a, b)] = s.get(a) - s.get(b) > K1_AT.front ? 'out' : null; }
  } else {
    for (const a of run) for (const b of run) {
      if (a === b) continue; const k = key(a, b), ah = s.get(a) > s.get(b);
      if (ah && !K.ahead[k]) K.side[k] = offLine(a.b) > offLine(b.b) ? 'out' : 'in';
      K.ahead[k] = ah;
    }
  }
  for (const r of run) if (K.off[r.no] == null && s.get(r) >= K1_AT.R0 * Math.PI / 2) K.off[r.no] = offLine(r.b);   // how far off the mark it was when half-way round
  const live = f.boats.filter(r => !r.dq && r.st != null && !r.out);
  const byS = live.slice().sort((a, b) => turnS(b.b) - turnS(a.b)), lead = byS[0], p = lead && boatBow(lead.b);
  const clear = !byS[1] || turnS(lead.b) - turnS(byS[1].b) > K1_AT.clear;
  // d397: still close at the 2M approach (a 差し tucked in on the inside) → the lead is whoever comes off 2M in front
  if (K.wait2) {
    const L2 = live.slice().sort((a, b) => b.prog - a.prog)[0], q = L2 && L2.b;
    if (L2 && (q.y > 0 && q.x > -MK + K1_AT.after && q.x < 0 || time > zero + K1_AT.cap)) f.k1 = { lead: L2, how: L2 !== K.leadB && L2.trait.course === 1 ? '抜き' : kimariteOf(L2) };   // (the 1 getting back past a まくり at 2M did not 逃げ)
    return;
  }
  if (lead && p.y < 0 && p.x < K1_AT.judgeX && byS[1] && turnS(lead.b) - turnS(byS[1].b) < K1_AT.close && offLine(byS[1].b) < offLine(lead.b) - 1 && time < zero + K1_AT.cap) { K.wait2 = true; K.leadB = lead; return; }
  if (lead && (p.y < 0 && (p.x < K1_AT.judgeX || clear && p.x < K1_AT.clearX) || time > zero + K1_AT.cap)) {
    f.k1 = { lead, how: kimariteOf(lead) };
  }
}
function kimarite() {
  const w = fleet.order[0]; if (!w) return '—';
  const L = fleet.k1 && fleet.k1.lead;
  if (L && L !== w) return L.dq || L.out ? '恵まれ' : '抜き';
  return kimariteOf(w);
}
// how a boat got to the front round the first 1M
function kimariteOf(w) {
  if (fleet.k1 && fleet.k1.lead === w && fleet.k1.how) return fleet.k1.how;
  if (w.trait.course === 1) return '逃げ';
  const K = fleet.k1w; if (!K) return 'まくり';
  const sides = fleet.boats.filter(r => r.trait.course < w.trait.course && r.st != null).map(r => K.side[w.no * 10 + r.no] || (K.off && K.off[w.no] != null && K.off[r.no] != null ? (K.off[w.no] > K.off[r.no] ? 'out' : 'in') : null)).filter(Boolean);
  if (!sides.length) return 'まくり';
  const out = sides.filter(v => v === 'out').length;
  return out === sides.length ? 'まくり' : out === 0 ? '差し' : 'まくり差し';
}
// d467 (まえ: 不良航法の減点が判りにくい → ゴール後に宣告と減点を画面に): the judges' calls of the race under the result board
function resJudgeShow(f, st) {
  let el = $('resJudge');
  if (!el) { el = document.createElement('div'); el.id = 'resJudge'; $('resInfo').after(el); }
  const qc = st && typeof setsuIsQC === 'function' && setsuIsQC();   // d564: the QG's own table (待機行動違反 −3・不良航法 −7), as setsuRecord counts it
  const pts = (k, n) => st ? `${(qc ? { foulPts: -3, furyoPts: -7 }[k] : typeof SETSU !== 'undefined' ? SETSU[k] : 0) * n}点` : '減点';
  const nm = r => `${r.player ? '★' : ''}${r.name || (r.player ? 'あなた' : '')}`;
  const rows = [];
  for (const r of f.boats) {
    if (r.fouls) rows.push(['不良航法', r, (r.foulWhy || []).join('／'), pts('furyoPts', r.fouls) + (r.fouls > 1 ? `（${r.fouls}回）` : '')]);
    if (r.entryViol && r.entryViol.length) rows.push(['待機行動違反', r, r.entryViol.join('／'), pts('foulPts', r.entryViol.length)]);
    if (r.late) rows.push(['出遅れ', r, `ST ${fmtST(r.st)}　返還欠場`, st ? '賞典除外' : '']);
  }
  rows.sort((a, b) => a[1].no - b[1].no);
  f.judge = rows.map(([k, r, why, p]) => ({ kind: k, no: r.no, name: nm(r), why, pts: p, player: !!r.player }));   // d474: kept for the log (results.judge) → the replay video's last card
  el.hidden = !rows.length;
  el.style.cssText = 'margin:6px 0 8px;padding:8px 12px;border:2px solid #ff5a5a;border-radius:8px;background:rgba(120,0,0,.35);text-align:left';
  el.innerHTML = rows.length ? `<div style="font-weight:800;color:#ff8080;letter-spacing:.1em;margin-bottom:4px">審判からのお知らせ</div>` + rows.map(([k, r, why, p]) =>
    `<div style="display:flex;gap:.6em;align-items:baseline;flex-wrap:wrap${r.player ? ';font-weight:700' : ''}"><b style="color:#ff6b6b">${k}</b><span class="no" style="display:inline-block;min-width:1.4em;text-align:center;background:${r.col[0]};color:${r.col[1]};border-radius:3px">${r.no}</span><span>${setsuEscR(nm(r))}</span><span style="opacity:.85">${setsuEscR(why)}</span>${p ? `<b style="color:#ffd34d;margin-left:auto;white-space:nowrap">${p.replace('-', '−')}</b>` : ''}</div>`).join('') : '';
}
const setsuEscR = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
// レース結果画面 (like the official result board): place, boat, rider, class, course, ST, time, 決まり手
function resultShow(after) {
  const f = fleet, box = $('resBox'), tb = $('resBody'); tb.textContent = '';
  if (f.tm) tmCollect();   // d491
  const st = f.setsu && f.setsu.race;
  $('resTitle').textContent = st ? `${(typeof setsuDayJa === 'function' && setsu && setsuDayJa(st.day) || st.day + '日目').replace(/（.*/, '')} ${st.R}R ${st.kind || ''}` : f.tm ? `テスト No.${f.tm.no}` : f.playerNo ? `${f.playerNo}号艇で出走` : '6艇デモ';
  const named = f.boats.some(r => r.name || r.player); box.querySelector('table').classList.toggle('noname', !named);
  const w = f.order[0];
  $('resInfo').textContent = w ? `決まり手：${kimarite()}　1着タイム ${w.skipped ? '—' : fmtRT(w.fin - f.raceStart)}${f.caution ? '　（事故のため着順確定）' : ''}${waterEnv ? `　${waterEnv.rain ? '雨 ' : ''}${windJa(waterEnv)} 波${waterEnv.wave}cm${waterEnv.stabilizer ? ' 安定板' : ''}${waterEnv.laps === 2 ? ' 周回短縮（2周）' : ''}` : ''}` : '';
  resJudgeShow(f, st);
  const P = photoPairs(), tieB = new Set(P.filter(p => p.tie).map(p => p.b));
  let place = 0, shown = 0;
  for (const r of f.rank) {
    const tr = document.createElement('tr');
    const pl = r.late || r.st != null && r.st > 1 ? 'L' : r.flying ? 'F' : r.out ? (r.out === '落水' ? '落' : '転') : r.dq ? '失' : (shown++, tieB.has(r) ? String(place) : String(place = shown));
    const tm = r.fin != null && !r.skipped && !r.dq ? fmtRT(r.fin - f.raceStart) : '—';
    const cells = [pl, r.no, (r.player ? '★' : '') + (r.name || (r.player ? 'あなた' : '—')), profJa(r.prof), r.trait.course, r.st == null ? '—' : r.st < 0 ? 'F' + fmtST(-r.st) : fmtST(r.st), tm + (r.relegated ? '（内側航走）' : '')];
    cells.forEach((v, i) => { const td = document.createElement('td'); td.textContent = v; if (i === 1) { td.className = 'no'; td.style.background = r.col[0]; td.style.color = r.col[1]; } if (i === 0) td.className = 'pl'; tr.appendChild(td); });
    if (r.player) tr.className = 'me';
    tb.appendChild(tr);
  }
  // 写真判定: the photo first, the board once the judges have looked at it
  const ph = $('resPhoto'), tw = box.querySelector('.tablewrap');
  ph.hidden = !P.length; tw.hidden = false; resPhotoT = 0;
  if (P.length) {
    const groups = []; for (const p of P) { const g = groups.find(g => g.includes(p.a)); if (g) g.push(p.b); else groups.push([p.a, p.b]); }
    photoDraw($('resPhotoCv'), groups);
    const txt = P.map(p => `${p.place}着争い ${p.a.no}－${p.b.no}：${photoGapJa(p)}`).join('　');
    $('resPhotoTxt').textContent = '写真判定中…'; tw.hidden = true;
    resPhotoT = setTimeout(() => { resPhotoT = 0; $('resPhotoTxt').textContent = '写真判定　' + txt; tw.hidden = false; }, PHOTO.wait * 1000);
  }
  box.hidden = false; resAfter = after;
  // the 6艇デモ moves on by itself; a race the player is in (or a 節間 race) waits for 次へ
  // (動画用ログ: 結果で待つ keeps the demo's board up so the race can be saved; without it the countdown says when it goes)
  const auto = !f.playerNo && !f.setsu && !f.tm && !(vlHold && VR && VR.has()), wait = RESULT_AUTO + (P.length ? PHOTO.wait : 0);
  clearTimeout(resTimer); resTimer = auto ? setTimeout(resNext, wait * 1000) : 0;
  clearInterval(resCountT); resCountT = 0;
  if (VR) { VR.refreshResults(); vlUi(); }
  if (typeof vlResultNote === 'function') {
    const m = $('resVidMsg'); if (m) m.textContent = '';
    if (auto && VR && VR.has()) { let n = wait; vlResultNote(n); resCountT = setInterval(() => { n--; if (n > 0) vlResultNote(n); else { clearInterval(resCountT); resCountT = 0; } }, 1000); }
    else vlResultNote(0);
  }
  if (typeof devLogWatch === 'function') devLogWatch();   // d508 開発版だけ
}
const RESULT_AUTO = 6;   // s the result board stays up in the demo
let resAfter = null, resTimer = 0, resPhotoT = 0, resCountT = 0;
function resNext() { if (resPhotoT) { clearTimeout(resPhotoT); resPhotoT = 0; const p = photoPairs(); $('resPhotoTxt').textContent = '写真判定　' + p.map(q => `${q.place}着争い ${q.a.no}－${q.b.no}：${photoGapJa(q)}`).join('　'); $('resBox').querySelector('.tablewrap').hidden = false; return; }
  clearTimeout(resTimer); clearInterval(resCountT); resCountT = 0; if ($('resBox').hidden) return; if (typeof devLogKeep === 'function') devLogKeep(); $('resBox').hidden = true; if (VR && !(fleet && fleet.setsu && (fleet.playerNo || (typeof CHAMP_SCREEN !== 'undefined' && CHAMP_SCREEN.preview)) && typeof CHAMP_SCREEN !== 'undefined' && CHAMP_SCREEN.art[fleet.setsu.race.kind])) VR.discard();   // d449: a final's log stays for the ceremony (setsuRaceDone)   // 動画用ログ: leaving the board drops it
  const a = resAfter; resAfter = null; if (a) a(); }
/* ---- 実況テキスト: at the key moments a line of commentary slides across the top of the screen.
   Styles: 標準 (plain), 熱血 (big and loud). A venue can name its own style later (VENUES[...].jikkyo). ---- */
const JK = { hold: 3.2, gap: 0.6, posEvery: 0.5, posCool: 4 };
let jkMode = 'std';
try { jkMode = localStorage.getItem('honorGP.jikkyo') || 'std'; } catch (e) {}
const JK_LINES = {
  std: {
    entry: a => `進入は ${a}`,
    wx: (sh, st) => sh ? `荒天のため周回短縮、2周戦${st ? '。安定板を使用しています' : ''}` : '安定板を使用しています',
    start: (n, st) => `スタートしました。トップスタートは${n}号艇、${st}`,
    fly: n => `${n}号艇、フライング。返還となります`,
    nige: n => `1マーク、${n}号艇が先マイ。逃げる体勢`,
    makuri: n => `1マーク、${n}号艇のまくり`,
    sashi: n => `1マーク、${n}号艇が差して出る`,
    makurizashi: n => `1マーク、${n}号艇がまくり差し`,
    order: (a, b, c) => `1周1マーク、先頭${a}号艇、2番手${b}号艇${c ? `、3番手${c}号艇` : ''}`,
    lead: n => `${n}号艇が先頭に立ちました`,
    second: (n, m) => `2番手争い、${n}号艇が${m}号艇をかわしました`,
    lap2: n => `2周目、先頭は${n}号艇`,
    last: (n, m) => `最終周回、先頭${n}号艇${m ? `、2番手${m}号艇` : ''}`,
    goal: n => `${n}号艇、1着でゴール`,
    photo: (pl, a, b) => `${pl}着争い、${a}号艇と${b}号艇はほぼ並んでゴール。写真判定です`,
    acc: (n, k) => `${n}号艇、${k}。事故艇が出ています`,
    lock: () => '着順が確定しました',
    willie: n => `${n}号艇、舳先を上げてウィリーターン` },
  hot: {
    entry: a => `さあ、進入は ${a}！`,
    wx: (sh, st) => sh ? `この荒れ水面、周回短縮の2周戦！${st ? ' 安定板装着！' : ''}` : '水面は荒れ模様、安定板装着！',
    start: (n, st) => `スタートしました！ トップスタートは${n}号艇 ${st}！`,
    fly: n => `ああっと${n}号艇フライング！ 返還です！`,
    nige: n => `${n}号艇、先マイ！ 逃げる、逃げる、そのまま！`,
    makuri: n => `${n}号艇、まくったー！ 一気に外から！`,
    sashi: n => `${n}号艇、差したー！ 内をズバッと！`,
    makurizashi: n => `${n}号艇、まくり差しー！ 間を割って出る！`,
    order: (a, b, c) => `先頭${a}号艇！ 2番手${b}号艇${c ? `、3番手${c}号艇` : ''}！`,
    lead: n => `${n}号艇、ここで先頭！ 逆転だー！`,
    second: (n, m) => `2番手争いが激しい！ ${n}号艇が${m}号艇を抜いた！`,
    lap2: n => `2周目！ 先頭は${n}号艇、逃げ切れるか！`,
    last: (n, m) => `最終周回！ 先頭${n}号艇${m ? `、追う${m}号艇` : ''}！`,
    goal: n => `${n}号艇、そのまま、そのまま、ゴールイン！`,
    photo: (pl, a, b) => `際どい！ ${pl}着争い、${a}号艇と${b}号艇、並んでゴール！ 写真判定だー！`,
    acc: (n, k) => `ああっと${n}号艇${k}！ 事故艇が出ています！`,
    lock: () => '着順確定！',
    willie: n => `${n}号艇、ウィリーだー！ 舳先が上がった、伸びる伸びる！` }
};
const jk = { q: [], t: 0 };
function jkSay(key, ...args) {
  if (lab.active || !fleet) return;
  const L = JK_LINES[jkMode] || JK_LINES.std, f = L[key];
  if (VR) VR.ev('jikkyo', null, { key, args, style: jkMode, text: jkMode !== 'off' && f ? f(...args) : null });   // 実況オフでも何が起きたかは残す（文は出たときだけ）
  if (jkMode === 'off') return;
  if (f) jk.q.push(f(...args));
  if (jk.q.length > 3) jk.q.splice(0, jk.q.length - 3);   // never run far behind the race
}
function jkShow(dt) {
  jk.t -= dt;
  if (jk.t > 0 || !jk.q.length) return;
  const el = $('jk'), txt = jk.q.shift();
  el.textContent = txt; el.hidden = false; el.classList.remove('run'); void el.offsetWidth; el.classList.add('run');
  jk.t = JK.hold + JK.gap;
}
// called every fleet step: watch the race and call the moments
function jikkyo(zero, dt) {
  const f = fleet; if (lab.active) return;
  const J = f.jk || (f.jk = { posT: 0, coolT: 0 });
  if (!J.entry && SS.phase === 'count' && time > zero - CLOCK) {
    J.entry = true;
    const bs = f.boats.slice().sort((a, b) => a.trait.course - b.trait.course);
    if (waterEnv && (waterEnv.laps === 2 || waterEnv.stabilizer)) jkSay('wx', waterEnv.laps === 2, waterEnv.stabilizer);
    jkSay('entry', bs.filter(r => r.trait.slow).map(r => r.no).join('') + '／' + bs.filter(r => !r.trait.slow).map(r => r.no).join(''));
  }
  if (!J.start && time > zero + 1.2) {
    J.start = true;
    const ok = f.boats.filter(r => r.st != null && r.st >= 0).sort((a, b) => a.st - b.st);
    if (ok.length) jkSay('start', ok[0].no, fmtST(ok[0].st));
    for (const r of f.boats) if (r.flying && !r.late) jkSay('fly', r.no);
  }
  if (f.k1 && !J.m1) {
    J.m1 = true;
    const L = f.k1.lead;
    if (L && !L.dq) {
      const k = L.trait.course === 1 ? 'nige' : { 'まくり': 'makuri', '差し': 'sashi', 'まくり差し': 'makurizashi' }[kimariteOf(L)] || 'makuri';
      jkSay(k, L.no);
      const run = f.rank.filter(r => !r.dq);
      if (run[1]) jkSay('order', run[0].no, run[1].no, run[2] && run[2].no);
      J.top = run.slice(0, 2);
    }
  }
  J.coolT -= dt; J.posT -= dt;
  if (J.m1 && !f.locked && !f.endAt && J.posT <= 0) {
    J.posT = JK.posEvery;
    const run = f.rank.filter(r => !r.dq && (r.fin == null || f.order.includes(r)));
    const [a, b] = run;
    if (a && J.top && J.coolT <= 0) {
      if (J.top[0] !== a && a.fin == null) { jkSay('lead', a.no); J.coolT = JK.posCool; }
      else if (b && J.top[1] && J.top[1] !== b && b.fin == null && J.top[0] === a) { jkSay('second', b.no, J.top[1].no); J.coolT = JK.posCool; }
    }
    J.top = run.slice(0, 2);
  }
  const lead = f.rank.find(r => !r.dq);
  if (lead && J.m1 && !f.endAt) {
    if (lead.laps === 1 && raceLaps() > 2 && !J.l2) { J.l2 = true; jkSay('lap2', lead.no); }
    if (lead.laps === raceLaps() - 1 && !J.l3) { J.l3 = true; const run = f.rank.filter(r => !r.dq); jkSay('last', lead.no, run[1] && run[1].no); }
  }
  if (f.order[0] && !J.goal && time - f.order[0].fin > PHOTO.gap) { J.goal = true; if (!(f.order[1] && f.order[1].fin - f.order[0].fin < PHOTO.gap)) jkSay('goal', f.order[0].no); }
  jkShow(dt);
}
function resultLine() {
  let place = 0;
  return fleet.rank.map(r => r.late ? `L ${r.no}` : r.flying ? `F ${r.no}` : r.out ? `${r.out} ${r.no}` : r.unfinished ? `不完走 ${r.no}` : r.dq ? `失格 ${r.no}`
    : `${++place}着 ${r.no}` + (r.relegated ? '（内側航走）' : r.fin != null && !r.skipped ? ` ${fmtRT(r.fin - fleet.raceStart)}` : '')).join('  ');
}
// the boat directly ahead in the frozen order that is still out on the course
// Before the order is fixed, near the wreck (大きく回避する区間): the boat in front goes first; two boats side by side
// (overlapping by less than CAUTION_LOCK.along m) — the inside one goes first. Returns the boat I must follow.
const offLine = b => Math.abs(b.x) < MK ? Math.abs(b.y) : Math.hypot(Math.abs(b.x) - MK, b.y);   // how far out from the inside
function cautionPrior(q, r) {   // does q go before r?
  const d = q.prog - r.prog;
  if (Math.abs(d) >= CAUTION_LOCK.along) return d > 0;
  return offLine(q.b) < offLine(r.b);
}
function cautionAhead(r) {
  if (fleet.locked) {
    const ord = fleet.lockOrder, i = ord.indexOf(r);
    for (let k = i - 1; k >= 0; k--) { const q = ord[k]; if (q.fin == null && !q.dq) return q.b; }
    return null;
  }
  let best = null, bd = Infinity;
  for (const q of fleet.boats) {
    if (q === r || q.fin != null || q.dq || q.st == null || !cautionPrior(q, r)) continue;
    const d = q.prog - r.prog;
    if (d > -CAUTION_LOCK.along && d < bd) { bd = d; best = q; }
  }
  return best ? best.b : null;
}
// a 失格 boat still running (not in the order): it goes behind whatever running boat is just in front of it — never passes near the wreck
function dqAhead(r) {
  let best = null, bd = 30;
  for (const q of fleet.boats) {
    if (q === r || q.out || q.fin != null || q.st == null || q.b.cap > 0) continue;
    const ex = q.b.x - r.b.x, ey = q.b.y - r.b.y, f = ex * Math.cos(r.b.a) + ey * Math.sin(r.b.a), sd = -ex * Math.sin(r.b.a) + ey * Math.cos(r.b.a);
    if (f > -2 && Math.abs(sd) < 10 && f < bd) { bd = f; best = q; }
  }
  return best ? best.b : null;
}
// 事故後の着順確定: the order is fixed once the last boat still running has come round the next turn mark
// (past the wreck, outside it) — until then it still counts as raced. Only then can the race be skipped.
// prog of the end of each turn (1M exit, 2M exit) within a lap, measured the same way as r.prog
const TURN_EXIT = (() => { const M = arcX(13), A = Math.PI * 13, L = loopLen(13), p = s => ((s - MK + L) % L + L) % L; return [p(2 * M + A), p(L)].sort((a, b) => a - b); })();
// the two 150 m-before-the-mark lines (x = 0 on the home and the back straight), in the same measure as r.prog
const ZONE_FROM = [loopS(13, 0, 30), loopS(13, 0, -30)].map(s => ((s - MK) % LREF + LREF) % LREF).sort((a, b) => a - b);
// where in the lap (same measure as r.prog) the no-overtaking zone for a wreck starts, and how long it is
function cautionZoneFor(w) {
  const wp = ((loopS(13, w.x, w.y) - MK) % LREF + LREF) % LREF;
  let s = -Infinity; for (const e of ZONE_FROM) if (e <= wp) s = Math.max(s, e);
  if (s === -Infinity) s = ZONE_FROM[ZONE_FROM.length - 1] - LREF;
  return { s, len: wp + CAUTION_ZONE.past - s };
}
const inCautionZone = r => (fleet.cZones || []).some(z => (((r.dq ? r.pgRaw ?? r.prog : r.prog) - z.s) % LREF + LREF) % LREF < z.len);
function nextTurnExit(pg) {
  const lap = Math.floor(pg / LREF), at = pg - lap * LREF;
  for (const e of TURN_EXIT) if (e >= at) return lap * LREF + e;
  return (lap + 1) * LREF + TURN_EXIT[0];
}
function cautionCheck() {
  if (!fleet.caution || fleet.locked || fleet.endAt) return;
  const run = fleet.boats.filter(q => !q.dq && q.fin == null);
  if (run.length && !run.every(q => q.prog >= fleet.lockAt)) return;
  fleet.locked = true;
  fleet.rank = fleet.boats.slice().sort((a, b) => b.prog - a.prog);
  fleet.lockOrder = fleet.rank.filter(q => !q.dq);
  if (VR) VR.ev('order_locked', null, { order: fleet.lockOrder.map(q => q.no) });
  if (!lab.active) { toast('着順確定', '最後尾が1周して事故艇の外を回り着順が確定', 'warn'); jkSay('lock'); skipRace(); }   // 確定したら結果へ
}
function accident(r, kind, why, by) {   // by: the boat whose contact put it over (d276: only that boat can be 妨害失格 for it)
  if (r.out) return;
  if(lab.active)labEvent('accident',r.no,{label:kind,reason:why});
  const wreckProg = r.prog > -1e6 && r.prog < 5e5 ? r.prog : 0;
  r.out = kind; r.dq = true; fleet.accidents++;
  if (VR) VR.ev(kind === '落水' ? 'fall' : 'capsize', r.no, { why, x: r.b.x, y: r.b.y });
  // the boat that cut across it and hit it just before: 妨害失格
  for (const x of fleet.boats) if (x !== r && !x.dq && (!by || x === by) && x.interfere && x.interfere.q === r && time - x.interfere.t < 3 && (!x.interfere.force || x === by)) { x.hindered = true; r.notMine = true; disqualify(x, `${r.no}号艇を${kind}させた`); }   /* d440: r's accident was not its own doing (選手責任外) */   // d305: a forced contact counts only when that contact put it over
  const b = r.b;
  b.cap = 1e9; b.fallen = kind === '落水'; b.v *= 0.4; b.vl *= 0.3;
  if (b.fallen) { b.fx = b.x - Math.cos(b.a) * 3.5 + Math.sin(b.a) * 1.5; b.fy = b.y - Math.sin(b.a) * 3.5 - Math.cos(b.a) * 1.5; }
  splash(b); sfxCapsize(b.x, b.y);
  toast(kind, `${r.no}号艇 ${why}　失格`, 'bad');
  jkSay('acc', r.no, kind);
  fleet.wrecks.push(b); (fleet.cZones = fleet.cZones || []).push(cautionZoneFor(b));
  if (!fleet.caution) {
    fleet.caution = true;
    fleet.rank = fleet.boats.slice().sort((a, b) => b.prog - a.prog);   // fresh, not the 0.25 s-old display order
    fleet.lockOrder = fleet.rank.filter(q => !q.dq); fleet.locked = false;
    // fixed once the last boat still running has come round the course again (at least one turn mark on the way, so
    // everyone gets a turn to make up places) and run wide past the wreck on its outside — not at the first pass by it
    const run = fleet.boats.filter(q => !q.dq && q.fin == null && q.st != null), last = run.length ? Math.min(...run.map(q => q.prog)) : 0;
    let lockAt = wreckProg + CAUTION_LOCK.past;
    while (lockAt < Math.max(nextTurnExit(last), last + LREF * CAUTION_LOCK.lap)) lockAt += LREF;
    fleet.lockAt = lockAt;
    if(!lab.active)setTimeout(() => toast('事故発生', '事故艇の手前のストレートから追い抜き禁止（前の艇が優先、並んだら内側）。最後尾が1周して事故艇の外を回ったら着順確定', 'warn'), 1800);
  }
}
function pushFailed(r) {
  fleet.pushTry++; fleet.pushFail++;
  const rk = RISK[r.prof.name] || RISK.B1;
  if (simRandom() < rk.acc) accident(r, simRandom() < 0.55 ? '転覆' : '落水', '無理なターン');
  else { r.b.vl += 6; r.b.v *= 0.6; toast('ターン膨らむ', `${r.no}号艇、勝負に出たが握りきれず大きく流れた`, 'warn'); }
}

// 蛇行: the rudder flicked from one side to the other zigFlips times within zigWindow s before the slit
// 入力ログ: the player's own run from the 起こし (lever opened during the start) to past 1M — inputs and what the
// physics made of them, every 0.1 s, kept for the last 5 runs to view and copy after the race
const runLogs = [];
let runLog = null;
function runLogBegin(b, label, zero) {
  runLog = { label, zero, rows: [], last: -1, b, at: new Date() };
  b.dbg = {};
}
function runLogStep(b, inp, zero, extra) {
  if (!runLog || runLog.b !== b) return;
  if (time - runLog.last < 0.1 - 1e-9 && !extra) return;
  runLog.last = time;
  const d = b.dbg || {}, f = (v, n = 2) => (v == null || !isFinite(v)) ? '' : (+v).toFixed(n);
  runLog.rows.push([f(time - zero, 2), f(b.x, 1), f(b.y, 1), f(b.v * 3.6, 1), f(d.acc, 2), f(inp.thr, 2), f(inp.steer, 2), f(inp.roll, 2), f(inp.pitch, 2),
    b.hold ? (b.hold === 'hang' ? 'hang' : 'hold') : '-', f(d.startK, 3), f(d.motorK, 3), f(d.thrustA, 2), f(d.airA, 2), f(d.holdA, 2), f(d.wakeA, 2), f(d.turnA, 2), f(d.leanA, 2),
    f(b.inWake, 2), f(b.wakeBump, 2), f(b.trail, 2), f(b.load, 2), f(b.yaw * 57.3, 1), extra || ''].join('\t'));
}
function runLogEnd(meta) {
  if (!runLog) return;
  const L = runLog; runLog = null; L.b.dbg = null;
  if (L.rows.length < 3) return;
  const head = ['時刻(合図=0)', 'x', 'y', '速度km/h', '加速度m/s2', 'アクセル', '舵', '左右傾き', '姿勢(+伏せ)', '待機減速', 'スタート補正', 'モーター', '推力', '空気抵抗', '待機抵抗', '引き波抵抗', '旋回損失', '姿勢抵抗', '引き波', '横切り', '航跡', '安定度', '旋回°/s', '備考'];
  L.text = `# Honor for GP 入力ログ ${L.label} ${L.at.toLocaleString()}\n# ${meta || ''}\n# 推力〜姿勢抵抗は m/s²（加速度 = 推力 − 各抵抗）\n` + head.join('\t') + '\n' + L.rows.join('\n');
  runLogs.unshift(L); if (runLogs.length > 5) runLogs.pop();
  $('slitLog').hidden = false;
  toast('入力ログ', '起こし〜1マークを記録（右上の「入力ログ」で見る）', 'info');
}
let logWasPaused = false;
function logOpen() {
  if (runLog) runLogEnd('記録途中');
  if (!runLogs.length) { toast('入力ログなし', '大時計が回っている間にレバーを開けると、起こし〜1マークを記録します', 'warn'); return; }
  logWasPaused = paused; paused = true;
  const sel = $('logSel'); sel.textContent = '';
  runLogs.forEach((L, i) => { const o = document.createElement('option'); o.value = i; o.textContent = `${L.at.toLocaleTimeString()} ${L.label}`; sel.appendChild(o); });
  sel.value = '0'; $('logText').value = runLogs[0].text; $('logMsg').textContent = ''; $('logView').hidden = false;
}
function zigCheck(b, steer, r) {
  const sg = Math.abs(steer) > 0.03 ? Math.sign(steer) : 0;
  if (!sg) return;
  b.zig = b.zig || { last: 0, flips: [] };
  if (b.zig.last && sg !== b.zig.last) {
    b.zig.flips.push(time); b.zig.flips = b.zig.flips.filter(t => time - t < PRE_SLIT.zigWindow);
    if (b.zig.flips.length >= PRE_SLIT.zigFlips) { b.zig.flips = []; if (r) startFoul(r, '蛇行'); else if (RULES.waitFoul && !b.zigTold) { b.zigTold = true; toast('待機行動違反', '蛇行（スリットまでは真っ直ぐ）', 'bad'); } }
  }
  b.zig.last = sg;
}
// 待機行動違反 (減点) during the run to the slit; once per kind per boat
// After the slit, moving across another boat is not in itself a foul — 絞り is part of racing. It becomes
// 不良航法 only when it actually gets in the way: the boat cut across is hit (or forced off) within a couple
// of seconds, or the cut is so steep and so close that it plainly endangers it. If the boat hit goes over: 妨害失格.
// 不良航法 costs points (節間: −10, twice in a 節 = 賞典除外) but the race result stands.
// d213 (まえ: 斜行が内側叩きに厳しい): no contact → only a reckless cut (very steep, nearly touching) costs points; a steep cut that ends in contact is 不良航法; sinking the boat is 妨害失格 as before
const CUT = { window: 2.0, steep: 4.2, steepGap: 2.6, wildV: 6.5, wildGap: 1.0 };
// d168: contact after a cut — side by side (heading within sideAng rad) is never 不良航法 by itself; a hit from another angle only at hardJ+
const CONTACT_RULE = { strict: false, sideAng: 0.6, hardJ: 6 };
const EARLY_CUT = { on: true };   // d277: until a boat has rounded 1周1M: cuts alone are not 不良航法, side-by-side contact after a cut is not either; sinking a boat stays 妨害失格
function cutAcross(r, q, vy, gap, kind) {
  const steep = Math.abs(vy) >= CUT.steep && Math.abs(gap) < CUT.steepGap;
  if (!(r.lastCut && r.lastCut.q === q && r.lastCut.steep && time - r.lastCut.t < CUT.window)) r.lastCut = { q, t: time, kind, steep };
  else r.lastCut.t = time;
  if (EARLY_CUT.on && !r.past1M) return;   // d277: before its 1M no 減点 for a cut alone (contact that sinks a boat is still 妨害失格)
  if (Math.abs(vy) >= CUT.wildV && Math.abs(gap) < CUT.wildGap) {
    const key = r.no * 10 + q.no + 200;
    if ((fleet.cutCool[key] || 0) > time) return;
    fleet.cutCool[key] = time + 3;
    furyo(r, q, `${q.no}号艇の前へ急角度で${kind === '斜行' ? '斜行' : '転舵'}`);
  }
}
const LATE_OUT = { on: true };
function furyo(r, q, why) {
  const key = r.no * 10 + q.no + 300;
  if ((fleet.cutCool[key] || 0) > time) return;
  fleet.cutCool[key] = time + 4;
  if(lab.active)labEvent('foul',r.no,{label:'不良航法',other:q.no});
  r.fouls = (r.fouls || 0) + 1; fleet.cuts++; (r.foulWhy || (r.foulWhy = [])).push(why);
  if (VR) VR.ev('foul', r.no, { kind: '不良航法', other: q.no, why });
  toast('不良航法', `${r.no}号艇 ${why}（減点）`, 'bad');
}
function startFoul(r, kind) {
  if (!RULES.waitFoul) return;
  r.entryViol = r.entryViol || [];
  if (r.entryViol.includes(kind)) return;
  r.entryViol.push(kind);
  if (VR) VR.ev('foul', r.no, { kind: '待機行動違反', why: kind });
  if(lab.active)labEvent('foul',r.no,{label:kind});
  toast('待機行動違反', `${r.no}号艇 ${kind}（減点）`, 'bad');
  if (typeof document !== 'undefined' && document.getElementById('cardBody') && fleet) buildCard();
}
const PUSH_OUT = { window: 1.5 };   // d267: s after a shove that a crossing of the centreline still counts as pushed
function disqualify(r, why) {
  if (r.dq) return;
  if(lab.active)labEvent('disqualified',r.no,{label:'妨害失格',reason:why});
  r.dq = true; fleet.dqs++;
  if (VR) VR.ev('dq', r.no, { why });
  toast('妨害失格', `${r.no}号艇（${why}）${r.player && fleet.fullControl ? '　CPUが引き継ぎ' : ''}`, 'bad');
}

function focusRow() {
  if (!fleet) return null;
  const f = fleet.boats.find(r => r.no === fleet.focus);
  return f && !f.gone ? f : fleet.rank.find(r => !r.gone) || fleet.rank[0];   // d216: a フライング boat taken off the water hands the camera on
}
function buildOrderStrip() {
  const box = $('order'); box.hidden = false; box.textContent = '';
  for (const r of fleet.boats) {
    const btn = document.createElement('button');
    btn.className = 'chip'; btn.id = 'chip' + r.no; btn.textContent = r.no;
    btn.style.background = r.col[0]; btn.style.color = r.col[1];
    btn.setAttribute('aria-label', `${r.no}号艇を追尾`);
    btn.addEventListener('click', () => { fleet.focus = fleet.focus === r.no ? null : r.no; });
    box.appendChild(btn);
  }
}
function updateOrderStrip() {
  if (!fleet) return;
  fleet.rank.forEach((r, i) => {
    const c = $('chip' + r.no); if (!c) return;
    c.style.order = i;
    c.classList.toggle('on', fleet.focus === r.no);
    c.classList.toggle('f', r.flying);
    c.classList.toggle('dq', !!r.dq && !r.flying);
    // d179 (まえ): a boat out of the race carries a mark — 転 転覆 / 落 落水 / 失 妨害失格 / F フライング
    const mk = r.late ? 'L' : r.flying ? 'F' : r.out ? (/落水/.test(r.out) ? '落' : /転覆/.test(r.out) ? '転' : '失') : r.dq ? '失' : '';
    if ((c.dataset.mark || '') !== mk) { if (mk) c.dataset.mark = mk; else delete c.dataset.mark; c.style.position = mk ? 'relative' : ''; }
    c.classList.toggle('top', !!r.prof.top);
    c.classList.toggle('foul', !r.dq && (!!r.fouls || !!(r.entryViol && r.entryViol.length)));
  });
}
function buildCard() {
  const tb = $('cardBody'); tb.textContent = '';
  for (const r of fleet.boats) {
    const tr = document.createElement('tr');
    const dsh = !r.motor ? '—' : r.motor.deashi >= 1.03 ? '◎' : r.motor.deashi > 1 ? '○' : r.motor.deashi >= 0.98 ? '－' : '△';   // d160: ○ = above an average motor (ウィリーの最低条件)
    const nb = !r.motor || r.motor.nobi == null ? '—' : r.motor.nobi >= 1.0115 ? '◎' : r.motor.nobi >= 1.003 ? '○' : r.motor.nobi >= 0.985 ? '－' : '△';   // d230: 無印（－）= an average motor
    const mw = !r.motor || r.motor.mawari == null ? '—' : r.motor.mawari >= 1.02 ? '◎' : r.motor.mawari > 1 ? '○' : r.motor.mawari >= 0.98 ? '－' : '△';
    const tl = r.b && r.b.tilt != null ? (r.b.tilt > 0 ? '+' : '') + r.b.tilt.toFixed(1) : '—';
    const cells = [r.no, (r.name ? r.name + ' ' : '') + (r.prof.tag ? r.prof.tag : r.prof.named ? r.prof.label : r.prof.kinen ? 'A1 ★記念クラス' : r.prof.top ? 'A1 ★トップ' : r.prof.name), (r.trait ? `${r.trait.course}コース` : '未定') + (r.entryViol && r.entryViol.length ? ' ⚠待機行動違反' : ''), r.trait ? (r.trait.kado ? 'カド' : r.trait.slow ? 'スロー' : 'ダッシュ') + (r.trait.okoshi ? ` ${Math.round(r.trait.okoshi)}m` : '') : '—', r.trait ? (r.trait.cpuMode===COURSE_CPU.version?`${COURSE_CPU.courses[r.trait.course].label} → ${TACTIC_JA[r.drv.mem.tacticNow||r.trait.tactic]}`:TACTIC_JA[r.trait.tactic]) : '—', PREF_JA[r.pref], TEMPER[r.temper].ja, dsh, mw, nb, tl];
    cells.forEach((v, i) => {
      const td = document.createElement('td'); td.textContent = v;
      if (i === 0) { td.className = 'no'; td.style.background = r.col[0]; td.style.color = r.col[1]; }
      if (i === 1 && r.prof.top) td.className = 'top';
      tr.appendChild(td);
    });
    tb.appendChild(tr);
  }
}
$('demoCpuMode').addEventListener('change',e=>{demoCpuMode=e.target.value;if(fleet&&!lab.active)nextRace();});
$('simSpeed').addEventListener('change', e => { simSpeed = +e.target.value; });
$('tiltSel').addEventListener('change', e => { playerTilt = +e.target.value; B.tilt = playerTilt; Object.assign(B, SOLO_MOTOR); const pr = playerRow(); if (pr) pr.b.tilt = playerTilt; });
$('sgBtn').addEventListener('click', () => {
  sgMode = !sgMode;
  $('sgBtn').textContent = sgMode ? 'SG：オン' : 'SG：オフ';
  $('sgBtn').setAttribute('aria-pressed', String(sgMode));
  $('sgBtn').classList.toggle('sg', sgMode);
  if (fleet && running && !paused) nextRace();
});
$('entryBtn').addEventListener('click', () => {
  entryMode = !entryMode;
  $('entryBtn').textContent = entryMode ? '進入：ピット離れ' : '進入：固定';
  $('entryBtn').setAttribute('aria-pressed', String(entryMode));
  $('entryBtn').classList.toggle('on', entryMode);
  toast(entryMode ? 'ピット離れモード' : '進入固定', entryMode ? 'ピット離れから進入争い。スタート練習は枠を選んで自分で操作' : '枠なり進入で固定', 'info');
  if (fleet && running && !paused && !fleet.playerNo) nextRace();
});
for (let no = 1; no <= 6; no++) {
  const bt = document.createElement('button');
  bt.textContent = no; bt.style.background = LANE_COL[no - 1][0]; bt.style.color = LANE_COL[no - 1][1];
  bt.setAttribute('aria-label', `${no}号艇で練習`);
  bt.addEventListener('click', () => { $('waku').hidden = true; paused = false; last = performance.now(); initAudio(); startEntry(no, practiceKind); });
  $('wakuBtns').appendChild(bt);
}
$('wakuClose').addEventListener('click', () => { $('waku').hidden = true; paused = false; last = performance.now(); });
$('dashBtn').addEventListener('click', () => playerDash());
if ($('stAssistOn')) { $('stAssistOn').checked = startAssist; $('stAssistOn').addEventListener('change', e => { startAssist = e.target.checked; try { localStorage.setItem('honorGP.stAssist', startAssist ? 'on' : 'off'); } catch (x) {} }); }
$('claimBtn').addEventListener('click', () => playerClaim());
onEntryHandoff = () => { $('clock').hidden = false; buildCard(); };
$('demoBtn').addEventListener('click', () => { initAudio(); if (!running || paused) return;
  if (fleet && fleet.setsu) { if (!fleet.playerNo) setsuSkipWatch(); else { const was = paused; paused = true; askConfirm('このレースを棄権しますか？（欠場扱い・0点）', () => { paused = was; setsuRaceDone(true); }, () => { paused = was; last = performance.now(); }); } return; }
  fleet ? stopFleet() : entryMode ? startEntry(null) : startFleet(); });
$('skipBtn').addEventListener('click', skipRace);
$('resNext').addEventListener('click', resNext);
$('wxMode').value = wxMode;
$('wxMode').addEventListener('change', e => { wxMode = e.target.value; try { localStorage.setItem('honorGP.weather', wxMode); } catch (x) {} });
$('jkMode').value = jkMode;
$('jkMode').addEventListener('change', e => { jkMode = e.target.value; try { localStorage.setItem('honorGP.jikkyo', jkMode); } catch (x) {} if (jkMode === 'off') { jk.q.length = 0; $('jk').hidden = true; } });
// after an accident the order is frozen anyway, so jump straight to the result
function skipRace() {
  if (!fleet || !fleet.locked || fleet.endAt) return;
  for (const r of fleet.lockOrder) if (r.fin == null && !r.dq) { r.fin = time; r.skipped = true; fleet.order.push(r); if (VR) VR.ev('result_assigned', r.no, { place: fleet.order.length }); }
  for (const r of fleet.boats) if (r.fin != null && !r.dq) r.prog = r.relegated ? -2e6 + (1e6 - fleet.order.indexOf(r)) / 1e3 : 1e6 - fleet.order.indexOf(r);
  fleet.rank = fleet.boats.slice().sort((a, b) => b.prog - a.prog);
  fleet.endAt = time + 4;
  if (VR) { VR.ev('skip', null, null); VR.finish('skipped_after_accident', time); }
  if(!lab.active)slitArchive(fleet.slit,fleet.boats,resultLine());
  toast('レース結果', resultLine(), 'good');
}
$('cardBtn').addEventListener('click', () => { if (!fleet) return; paused = true; buildCard(); $('card').hidden = false; });
$('cardClose').addEventListener('click', () => { paused = false; last = performance.now(); $('card').hidden = true; });

/* ---------- d372 ターンマークの浮き沈み (まえ: 微妙な判定だから、ぷかぷか動くだけでいい) ----------
   Looks only: the contact circle stays fixed at the mark (OBSTACLES). The marks bob with the waves, lean with the wind and
   the waves, are shoved and dipped by boats passing close, and spin (faster after a boat goes by or touches). Stepped with the
   physics (fleetStep / solo step) so the video log (vlog.js turnMarkFrames, turn-mark-motion-v1) records exactly what play3d draws. */
const MARKMO = { idle: .5, kickR: 6, kick: .9, maxW: 3, damp: .35,   // spin (as d307 MARK3)
  // d392 (まえ: 回転方向は物理的に合ってる？): signed spin. A passing boat's wake pushes the mark's near face along the boat's
  // travel, so the mark turns the way the boat goes round it: sign of (mark→boat) × v = dx*vy − dy*vx. Boats orbit both marks
  // with that sign negative (x right, y down), so idle and touches use dir −1 (turn-mark-spin-signed-v1)
  dir: -1,
  tiltK: 14, tiltC: 3, tiltMax: .22, dzK: 12, dzC: 5, hK: 3, hC: 3,   // springs: lean, heave, drift
  wavePer: 2.6, waveDz: [.004, .006], waveTilt: [.012, .006], windTilt: .004, windMax: .04,   // wave cm → heave m / lean rad
  passTilt: 1.1, passDz: .35, passH: .25, hitTilt: 2.2, hitW: 1.8,
  st: [{ id: '1M', x: MK, ph: 0.0, spin: 0.7 }, { id: '2M', x: -MK, ph: 1.9, spin: 2.9 }].map(m => Object.assign(m, { y: 0, dx: 0, dy: 0, vx: 0, vy: 0, dz: 0, vz: 0, tx: 0, ty: 0, wx: 0, wy: 0, w: -.5 })) };
function markMoStep(dt, boats) {
  const M = MARKMO, e = typeof waterEnv !== 'undefined' && waterEnv && !waterEnv.calm ? waterEnv : null, A = e ? e.wave || 0 : 0;
  const wv = e ? Math.hypot(e.wx || 0, e.wy || 0) : 0, ux = wv > .01 ? e.wx / wv : 1, uy = wv > .01 ? e.wy / wv : 0, wind = e ? e.wind || 0 : 0;
  for (const m of M.st) {
    const ph = time * 2 * Math.PI / M.wavePer + m.ph, s = Math.sin(ph), c = Math.cos(ph);
    const zT = (M.waveDz[0] + M.waveDz[1] * A) * s, lean = Math.min(M.windMax, M.windTilt * wind), wt = (M.waveTilt[0] + M.waveTilt[1] * A) * c;
    let ax = (lean + wt) * ux, ay = (lean + wt) * uy, push = 0;
    for (const b of boats) {
      if (!b || b.cap > 0) continue;
      const qx = m.x - b.x, qy = m.y - b.y, d = Math.hypot(qx, qy);
      if (d >= M.kickR || d < 1e-3) continue;
      const k = (1 - d / M.kickR) * Math.min(1, (b.v || 0) / 20), cr = -qx * Math.sin(b.a || 0) + qy * Math.cos(b.a || 0);   // (mark→boat = −q) × heading
      push += M.kick * k * (cr > 0 ? 1 : cr < 0 ? -1 : M.dir);
      m.wx += M.passTilt * k * qx / d * dt * 4; m.wy += M.passTilt * k * qy / d * dt * 4;   // the bow wave leans it away
      m.vz -= M.passDz * k * dt * 4; m.vx += M.passH * k * qx / d * dt; m.vy += M.passH * k * qy / d * dt;
    }
    m.wx += (-M.tiltK * (m.tx - ax) - M.tiltC * m.wx) * dt; m.wy += (-M.tiltK * (m.ty - ay) - M.tiltC * m.wy) * dt;
    m.tx += m.wx * dt; m.ty += m.wy * dt;
    const tl = Math.hypot(m.tx, m.ty); if (tl > M.tiltMax) { m.tx *= M.tiltMax / tl; m.ty *= M.tiltMax / tl; }
    m.vz += (-M.dzK * (m.dz - zT) - M.dzC * m.vz) * dt; m.dz += m.vz * dt;
    m.vx += (-M.hK * m.dx - M.hC * m.vx) * dt; m.vy += (-M.hK * m.dy - M.hC * m.vy) * dt; m.dx += m.vx * dt; m.dy += m.vy * dt;
    m.w = Math.max(-M.maxW, Math.min(M.maxW, m.w + push * dt * 2)); m.w += (M.idle * M.dir - m.w) * Math.min(1, dt * M.damp); m.spin += m.w * dt;
  }
}
const markIdAt = x => x >= 0 ? '1M' : '2M', boomIdAt = x => x >= 0 ? 'boom_1m' : 'boom_2m';
// a touch: knocked over away from the boat and set spinning
function markMoHit(b) { const m = MARKMO.st[b.x >= 0 ? 0 : 1], qx = m.x - b.x, qy = m.y - b.y, d = Math.hypot(qx, qy) || 1; m.wx += MARKMO.hitTilt * qx / d; m.wy += MARKMO.hitTilt * qy / d; const cr = -qx * Math.sin(b.a || 0) + qy * Math.cos(b.a || 0), sg = cr > 0 ? 1 : cr < 0 ? -1 : MARKMO.dir; m.w = Math.max(-MARKMO.maxW, Math.min(MARKMO.maxW, m.w + sg * MARKMO.hitW)); }
// the pose as the log stores it: [dx, dy, dz, qx, qy, qz, qw, spin] — q carries the mark's axis (local +z) over to the lean
function markPose(m) {
  const th = Math.hypot(m.tx, m.ty), s = th > 1e-9 ? Math.sin(th / 2) / th : .5;
  return [m.dx, m.dy, m.dz, -m.ty * s, m.tx * s, 0, Math.cos(th / 2), m.spin];
}
const hitPayload = (ev, b) => ev === 'buoy' || ev === 'graze' ? { what: ev, markId: markIdAt(b.x) } : ev === 'boom' || ev === 'grazeBoom' ? { what: ev, barrierId: boomIdAt(b.x) } : { what: ev };

/* ---------- recorded slit photographs ---------- */
