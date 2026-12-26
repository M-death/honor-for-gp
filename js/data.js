//⁠​‌​​‌​​​​‌‌​‌‌‌‌​‌‌​‌‌‌​​‌‌​‌‌‌‌​‌‌‌​​‌​​​‌​​​​​​‌‌​​‌‌​​‌‌​‌‌‌‌​‌‌‌​​‌​​​‌​​​​​​‌​​​‌‌‌​‌​‌​​​​​​‌​​​​​‌‌‌​​‌‌​‌​‌‌​​‌‌‌​‌​​​‌​‌‌‌​​​‌‌‌​​​​​​‌‌​‌​‌‌‌​‌‌‌​​‌​‌‌​​‌​​​​‌​​‌​​​‌‌‌‌​​​‌‌‌​​​​​​‌‌​​‌​​‌‌‌‌‌​​​‌‌‌​​​​​​‌‌​​​​‌‌​‌‌‌​​​‌‌‌​​​​​​‌‌​‌​‌​‌‌​​‌​​​​​​​‌​‌‌‌‌​​‌​​​​​​​‌​‌​​​​‌‌​​​‌‌​​‌​‌​​‌​​‌​​​​​​​‌‌​​‌​​​‌‌​​​​​​‌‌​​‌​​​‌‌​‌‌​​​‌​​​​​‌‌‌​​​‌‌‌​​​​​‌​‌​‌​‌​​​‌‌‌​​​‌‌‌​​​​​‌‌‌​‌​​​​​‌‌‌​​​‌‌‌​​​​​‌‌‌​​​​‌‌‌‌‌‌​​​‌‌‌​​​​​‌​‌​‌‌‌​​‌​​‌​​​​​​​‌​‌​​​​‌​​‌‌​‌​​‌​‌‌​‌​‌​​​‌​​​‌‌​​‌​‌​‌‌​​​​‌​‌‌‌​‌​​​‌‌​‌​​​​​‌​‌​​‌​​‌​​​​​​​‌​‌‌‌‌​​‌​​​​​​‌‌​‌‌‌‌​‌‌‌​​‌​​‌‌​‌​​‌​‌‌​​‌‌‌​‌‌​‌​​‌​‌‌​‌‌‌​​‌‌​​​​‌​‌‌​‌‌​​​​‌​​​​​​‌‌​​​‌‌​‌‌​‌‌‌‌​‌‌​​‌​​​‌‌​​‌​‌​​‌​‌‌​​​​‌​​​​​​‌‌​​​​‌​‌‌​‌‌​​​‌‌​‌‌​​​​‌​​​​​​‌‌‌​​‌​​‌‌​‌​​‌​‌‌​​‌‌‌​‌‌​‌​​​​‌‌‌​‌​​​‌‌‌​​‌‌​​‌​​​​​​‌‌‌​​‌​​‌‌​​‌​‌​‌‌‌​​‌‌​‌‌​​‌​‌​‌‌‌​​‌​​‌‌‌​‌‌​​‌‌​​‌​‌​‌‌​​‌​​​​‌​​​​​​​‌​‌‌‌‌​​‌​​​​​​‌​​‌​​​​‌​​​‌‌​​‌​​​‌‌‌​‌​‌​​​​​​‌​‌‌​‌​‌​‌​​‌‌​‌​​‌​​‌​‌​​​‌‌‌​​‌​‌‌​‌​​‌‌​​​‌⁠ Honor for GP — 共通データ（選手・場・モーター・ボート・節間の表）。レース・節間・整備・ライフがここを参照する

// ---- 選手：級ごとの腕（ターン・スタート・判断）と個人パラメータ
/* ---------- CPU driver ----------
   Outputs the same four inputs a player gives (lever, rudder, lean, fore-aft),
   so boatPhysics() can't tell a person from the CPU. One driver per boat.
   Profile knobs:
     lean      how far it leans inside in a turn (0..1)
     up        how far it sits up in a turn (0..1) — sitting up is what makes the hang-on bite
     cruise    how flat it crouches on the straights (0..1) — less wind, more speed
     line      turning radius it aims for around a mark (m)
     turnThr   lever kept through the turn
     react     how quickly its body follows its intent (per second)
     leanLate  how late it starts leaning into a turn (m of travel)
     st        target start timing (s after zero), stJit = spread
     wobble    rudder noise
   Optional racing-line knobs (defaults in brackets):
     look0/lookK  how far ahead it aims: look0 + speed*lookK metres [7, 0.55]
     gain         rudder per radian of heading error [2.2]
     preLean      metres before the turn it starts leaning [4]
     exitEarly    metres before the turn ends it sits back up [4]
   SG級 was found by searching these knobs for the fastest clean laps in this physics. */
// d270 (まえ: CPUの強さを底上げ、A1から下を少し強化): A1 gap 3.2→3.0 grip 1.0→1.01; A2 gap 3.8→3.5 grip .97→.98 up/cruise .95→.97;
// B1 gap 5→4.6 grip .95→.96 lean .9→.92 up/cruise .85→.88; B2 gap 6.5→6.0 grip .93→.94 lean .8→.83 up/cruise .75→.78
const DRIVERS = [
  { name: 'A1', gap: 3.0, grip: 1.01,  lean: 1.0,  up: 1.0,  cruise: 1.0,  line: 16, turnThr: 1.0,  react: 9.4, leanLate: 0,  st: 0.08, stJit: 0.03, wobble: 0.02,
    look0: 20.8, lookK: 0.99, gain: 1.58, preLean: 5.3, exitEarly: 0 },
  { name: 'A2', gap: 3.5, grip: 0.98, lean: 1.0,  up: 0.97,  cruise: 0.97,  line: 16, turnThr: 1.0,  react: 9, leanLate: 0,  st: 0.08, stJit: 0.035, wobble: 0.02 , look0: 20.8, lookK: 0.99, gain: 1.58, preLean: 5.3, exitEarly: 0 },
  { name: 'B1', gap: 4.6, grip: 0.96, lean: 0.92,  up: 0.88,  cruise: 0.88, line: 16.5, turnThr: 1.0, react: 7.5, leanLate: 2, st: 0.13, stJit: 0.07, wobble: 0.04 , look0: 19, lookK: 0.95, gain: 1.7, preLean: 4.5, exitEarly: 1 },
  { name: 'B2', gap: 6.0, grip: 0.94, lean: 0.83,  up: 0.78,  cruise: 0.78, line: 17, turnThr: 0.95,  react: 6, leanLate: 4,  st: 0.2, stJit: 0.12, wobble: 0.07 , look0: 17, lookK: 0.9,  gain: 1.85, preLean: 4, exitEarly: 2 },
  // トップクラス: A1 on the card, but a cut above — tighter to the buoy, more grip, sharper, surer at the start (SG mode only)
  { name: 'TOP', label: 'A1', top: true, gap: 2.8, grip: 1.05, lean: 1.0, up: 1.0, cruise: 1.0, line: 15.5, turnThr: 1.0, react: 10.5, leanLate: 0, st: 0.06, stJit: 0.02, wobble: 0.01, look0: 20.8, lookK: 0.99, gain: 1.58, preLean: 5.3, exitEarly: 0 },
  // 記念クラス (d140): an A1★ that, given a mark to itself, turns like the fastest time-attack run (race.js KINEN). Same tables as TOP.
  { name: 'TOP', label: 'A1', top: true, gap: 2.8, grip: 1.05, lean: 1.0, up: 1.0, cruise: 1.0, line: 15.5, turnThr: 1.0, react: 10.5, leanLate: 0, st: 0.06, stJit: 0.02, wobble: 0.01, look0: 20.8, lookK: 0.99, gain: 1.58, preLean: 5.3, exitEarly: 0 , kinen: true, stCls: { shift: -0.015, sd: 0.022, dent: 0.02 } },
];

// ---- 個人パラメータ (仮): 0–100 per rider. The class tables above are the anchors — a rider at its class's anchor
// value drives exactly like the old class profile; in between, the profile is interpolated field by field.
const SKILL_ANCHOR = [['B2', 28], ['B1', 42], ['A2', 55], ['A1', 70], ['TOP', 82]];
const SKILL_GROUP = { turn: ['gap', 'grip', 'lean', 'up', 'cruise', 'line', 'turnThr', 'leanLate', 'wobble', 'look0', 'lookK', 'gain', 'preLean', 'exitEarly'], judge: ['react'], start: ['st', 'stJit'] };
function skillLerp(v, get) {   // value v → interpolate get(className) between the anchors
  const A = SKILL_ANCHOR; if (v <= A[0][1]) return get(A[0][0]) + (get(A[1][0]) - get(A[0][0])) * (v - A[0][1]) / (A[1][1] - A[0][1]) * 0.5;
  for (let i = 0; i < A.length - 1; i++) if (v <= A[i + 1][1]) { const t = (v - A[i][1]) / (A[i + 1][1] - A[i][1]); return get(A[i][0]) + (get(A[i + 1][0]) - get(A[i][0])) * t; }
  const n = A.length - 1; return get(A[n][0]) + (get(A[n][0]) - get(A[n - 1][0])) * (v - A[n][1]) / (A[n][1] - A[n - 1][1]) * 0.5;
}
const DRV = name => DRIVERS.find(d => d.name === name);
// ---- ネームドレーサー (d203, まえ): a named rider can be put in a 枠 of the 6艇レース (one of each per race).
// prof = the class table it drives by, plus its own ways (race.js / physics.js read the flags):
//   umi — 瀬戸内 羽美 (A2, 岡山): pulls to 6コース from any 枠 but the 1; in the 1枠 (d278) she pulls only on a race she sets her
//   3.0 (sometimes: an SG, a motor she trusts — race.js UMI1), otherwise tilt down, stays in and does not give way to a 前付け;
//   記念-level starts; A2 turns, but takes a clear mark flat out and wide like a 記念 rider (round the outside of a crowd
//   rather than into it); tilt 3.0 always — turns on it without sliding out, still hops on wake; hard to capsize;
//   all but never lets go of the lever, never gives way; leaves her motor as drawn (a bad one stays bad).
const NAMED = [
  { id: 'umi', name: '瀬戸内 羽美', kana: 'せとうち うみ', cls: 'A2', branch: '岡山', body: { sex: 'f', height: 145, weight: 41 }, helmet: 'umi',   // d411: 公式ヘルメット (hfgp3d/helmets/umi = replay 09_designs/helmets/umi)
    prof: { ...DRIVERS[1], kinen: true, named: 'umi', label: 'A2', wakeRes: 40, stCls: { shift: -0.06, sd: 0.015, dent: 0.01 }, flyRisk: 0.004,
            wideOut: true, kinenGap: 3, sweep: { from: 30, late: 8, gap: 10, mkR: 12, mkK: 0.6, svMin: 0.3, svEnd: 0, lyMax: 44, wakeDx: [3, 25], wakeDy: [-25, -3], wakeA: 0.25, wakeDx2: 99, leanFrom: 0.4, leanK: 1.6, crouchFrom: 0.5, grid: [0.45, 0.5, 0.55, 0.6, 0.65, 0.7, 0.75, 0.8, 0.85, 0.9, 0.95, 1], wall: 8, slack: 3, minLy: 15, pathEase: { sIn: -0.5, T: 1.2, sv: 0.25, dv: 1.5, hold: 0.3 }, lead: { from: 45, gap: 6, clear: 10, lyMax: 30 } }, tataki: { fromX: 5, endX: 35, minLy: 22, clear: 3, gap: 5, ks: 0.08, ka: 2, kS: 0.4, sMax: 0.12 },
                 softGo: { lead: 1.2, thr: 0.55, hold: 0.4, ahead: 2, calm: 4, roughSd: 0.012, stAdj: 0 },
                 noLift: 0.9, tilt: 3.0, tiltTurn: 1, storm: { st: 0.03, fly: 0 }, hazMul: 0.3, wakeAvoid: 3, trait: { pushMul: 2, care: 0.45, resistP: 0.9, shobuMul: 0.4, stSdMul: 0.6 },
            slowTrait: { stShift: 0.05, stSdMul: 1.6, shobuMul: 0 } },   // in the 1コース (slow) her start loses its edge — the 1枠 takes away what makes her good
    temper: 'aggr', out: true, motorLowK: 2 },
];
const NAMED_BY = id => NAMED.find(n => n.id === id);
const profJa = p => p.tag ? p.tag : p.named ? p.label : p.kinen ? 'A1★記念' : p.top ? 'A1★' : p.name;   // short class tag (result table); p.tag = what the 女王決定戦 shows instead of a class: 賞金ランキング (d506)
function profFor(cls, sk) {
  const base = DRV(cls) || DRIVERS[2], p = { ...base };
  if (!sk) return p;
  for (const [g, fields] of Object.entries(SKILL_GROUP)) for (const f of fields) p[f] = skillLerp(sk[g], c => DRV(c)[f]);
  p.stCls = {}; for (const f of ['shift', 'sd', 'dent']) p.stCls[f] = Math.max(f === 'shift' ? -0.03 : 0.005, skillLerp(sk.start, c => START_CLASS[c][f]));
  return p;
}

// ---- 選手の気性・戦法と進入志向の表示名
const TACTIC_JA = { makurisashi:'まくり差し', tsuke: 'ツケマイ', wall: '壁', sashiWin: '差し（勝負）', sashiPlace: '差し（着取り）', nige: '逃げ', sashi: '差し', makuri: 'まくり' };
const PREF_JA = { in: 'イン志向', waku: '枠なり', out: 'アウト志向' };
const TEMPER = { calm: { ja: '慎重', dump: 0.05, care: 1.25 }, normal: { ja: '普通', dump: 0.3, care: 0.9 }, aggr: { ja: '攻撃的', dump: 0.75, care: 0.55 } };

// ---- 級ごとのスタートの精度
const START_CLASS = { TOP: { shift: -0.01, sd: 0.028, dent: 0.03 }, A1: { shift: 0, sd: 0.035, dent: 0.05 }, A2: { shift: 0.02, sd: 0.045, dent: 0.07 }, B1: { shift: 0.04, sd: 0.055, dent: 0.09 }, B2: { shift: 0.06, sd: 0.065, dent: 0.12 } };

// ---- 艇番の色
const LANE_COL = [['#f4f7f6', '#0a2c38'], ['#1f2629', '#f4f7f6'], ['#e0453c', '#ffffff'], ['#2f6fe0', '#ffffff'], ['#f2cf2e', '#1c1300'], ['#2fa35a', '#ffffff']];

// ---- 場（水面）：風・潮・波・季節
const ENV_DIRS = ['追い風', '向かい風', '横風(外向き)', '横風(内向き)'];
const SEASONS = { spring: { ja: '春', t: 16 }, summer: { ja: '夏', t: 30 }, autumn: { ja: '秋', t: 20 }, winter: { ja: '冬', t: 7 } };
const TIDE_JA = ['満潮', '下げ潮', '下げ潮', '下げ潮', '下げ潮', '下げ潮', '干潮', '上げ潮', '上げ潮', '上げ潮', '上げ潮', '上げ潮'];
const VENUES = {
  // the one water we have for now; a real 場 later gets its own numbers (淡水: tide.amp 0; 荒れ水面: wave.k up; 追い風の場: dirW)
  standard: { name: '標準水面', water: '海水',
    // 潮位の振れ (cm) and the current at mid-tide (m/s). d402 (まえ: 潮の仕組みを入れておく、場ごとの形は各場を作る時に) — each 場 sets:
    //   dir    which way the 上げ潮 runs, a unit vector ([1, 0] = from 2M toward 1M); the 下げ潮 runs back
    //   bankK  how much of the flow is lost at the banks (0 = the same everywhere, 1 = still water at the wall, fastest mid-water)
    //   windK  cm of wave per (m/s of wind against the flow × m/s of flow): wind over tide stands the water up
    //   swell  満潮のうねり: comes in above `from` of the range, `cm` at the top of the tide, around zone {x, y, r} (null = everywhere);
    //          it has no direction (hits whichever way the bow points) and takes `grip` off a turn at full height
    //   lowCalm  干潮: the banks shelter the low water — this share of the wind's wave is gone at the bottom of the tide
    tide: { amp: 90, flow: 0.25, dir: [1, 0], bankK: 0.5, windK: 3, swell: { from: 0.55, cm: 3, zone: { x: 150, y: 0, r: 90 }, grip: 0.03 }, lowCalm: 0.2 },
    wind: { strongP: 0.2, base: [0.3, 3], strong: [4, 8], stormP: 0.05, storm: [8, 11], gust: [0.8, 1.2], dirW: [1, 1, 1, 1], keepP: 0.3 },
    rain: { storm: 0.8, strong: 0.25, calm: 0.08 },                      // chance the day is wet (荒天 / 風の強い日 / 穏やかな日)
    wave: { 追い風: 0.8, 向かい風: 1.6, 横風: 1.1, highTide: 1 },          // cm of wave per m/s of wind, + at high tide
    stab: { wave: 5, wind: 6 },                                          // 安定板 when the water is this rough
    short: { wave: 12, wind: 9 },                                        // 周回短縮 (3周→2周) when it is rougher still
    temp: { off: 0, swing: 4, jitter: 3 },                               // ℃ against the season, the day's swing, day to day
    start: { hour: 10 + 40 / 60, per: 0.5 } },                           // R1 at 10:40, then every 30 min
  /* d238 住之江 (まえ, boat-log.com の住之江ページ): 淡水 (工業用水＋雨水) で硬い水、浮力が少なく体重が出足に効く。潮なし。
     穏やかな水面が多く 5m 以上は約 5%。冬は北からの追い風。後半のレースは風が止みがち。
     2M: コンクリ護岸で引き波が残り、ピット離れ・スタートの引き波がぶつかって複雑な波 → rough (the zone around 2M) */
  suminoe: { name: 'なにわ競艇場', water: '淡水',
    tide: { amp: 0, flow: 0 },
    wind: { strongP: 0.06, base: [0, 2.5], strong: [4, 7], stormP: 0.02, storm: [8, 10], gust: [0.8, 1.2], dirW: [1, 1, 1, 1], dirWS: { winter: [5, 1, 1, 1] }, keepP: 0.4, lateR: 9, lateK: 0.7 },
    rain: { storm: 0.8, strong: 0.25, calm: 0.08 },
    wave: { 追い風: 0.8, 向かい風: 1.6, 横風: 1.1, highTide: 0 },
    stab: { wave: 5, wind: 6 }, short: { wave: 12, wind: 9 },
    temp: { off: 0, swing: 4, jitter: 3 }, start: { hour: 10 + 40 / 60, per: 0.5 },
    weightK: 1.3,                                                        // 淡水: 体重の差が出足に 1.3 倍効く
    rough: { x: -150, y: 0, r: 75, wave: 5, tail: 0.6, grip: 0.04, wakeLife: 1.9, wakeFade: 0.5, wakeHit: 1.35 } },   // 2M のまわり (r m で 0 まで): 波 cm + 追い風 1m ごとに tail cm, 旋回グリップ低下, 引き波の寿命×・減衰の指数×・強さ× (d253 まえ: 2Mはもっと難所 — 引き波が残りやすく効きも大きい)
  /* d421 大村（表示名は長崎競艇場）: 海水（大村湾の奥の内海）。2M側は防風ネット・1M側は吹き抜けで北風を受けやすい、
     強風時は1Mが向かい風になり1号艇が流れて差し。
     d422 (まえ 2026-12-02, 特性・潮汐): イン1着 60〜65%。防風ネットで風が弱まる。目標物が少なく風向きがよく変わってスタートが難しい
     (stHard: コース別のタイミングの読みにくさ ×、インほどやりやすい)。2Mのうねりでツケマイより差し。潮は穏やか、干満差は最大で約1m (amp 45)。
     満潮: 2Mの防波堤の下が湾とつながっていて独特のうねり → まくりが決まりにくくインが強い、2コースの差しが有利 (swell zone 2M)。
     干潮: 静かで時計の出る水面、地力とモーター (lowCalm)。下げ潮の1M差し場が広くなる件は未実装。 */
  omura: { name: '王村競艇場', realName: '王村競艇場', en: 'O-MURA', water: '海水',
    tide: { amp: 45, flow: 0.05, dir: [1, 0], bankK: 0.5, windK: 2, swell: { from: 0.4, cm: 3, zone: { x: -150, y: 0, r: 90 }, grip: 0.05 }, lowCalm: 0.4 },
    // d423 (まえ 2026-12-03 季節別基本風向き): 春 追 / 夏 追〜向 / 秋 向 / 冬 向〜追 — weights [追い, 向かい, 横(外), 横(内)]
    wind: { strongP: 0.08, base: [0, 2.5], strong: [3.5, 6.5], stormP: 0.02, storm: [7, 10], gust: [0.8, 1.2], dirW: [2, 2, 1, 1], dirWS: { spring: [4, 1, 1, 1], summer: [3, 2, 1, 1], autumn: [1, 4, 1, 1], winter: [2, 3, 1, 1] }, keepP: 0.2 },
    rain: { storm: 0.8, strong: 0.25, calm: 0.08 },
    wave: { 追い風: 0.8, 向かい風: 1.6, 横風: 1.1, highTide: 0.5 },
    stab: { wave: 5, wind: 6 }, short: { wave: 12, wind: 9 },
    // d423 (まえ: 大村基本データ — 通年ナイター、チルト −0.5〜1.5、待機行動 1分40秒): 時間帯「自動」は大村ではナイター、1R 15:10
    temp: { off: 1, swing: 4, jitter: 3 }, start: { hour: 15 + 10 / 60, per: 0.5 }, nighter: true, tiltMax: 1.5,
    stHard: [1, 1.05, 1.1, 1.15, 1.2, 1.25],
    maeK: 0.4 },                                                        // 前付け・隙を突くコース取りの起こりやすさ × (まえ: 大村は前付けが少ない → 枠なり、イン1着率の高さ)
};
const venueOf = key => VENUES[key] || VENUES.standard;

// ---- 節間：日程・得点・級の人数・ペラ・摩耗
const SETSU = {
  days: 6, perDay: 12, pts: [10, 8, 6, 4, 2, 1], foulPts: -7, furyoPts: -10, dqPts: -15,
  cls: { A1: 8, A2: 10, B1: 24, B2: 5 },
  skill: { TOP: 1.0, A1: 0.7, A2: 0.35, B1: 0, B2: -0.45 },
  clsSG: { TOP: 10, A1: 38 },
  courseW: [0.56, 0.14, 0.12, 0.11, 0.06, 0.04], skillK: 1.25, motorK: 17,
  fly: { TOP: 0.0015, A1: 0.002, A2: 0.003, B1: 0.004, B2: 0.006 }, acc: 0.004, omakase: -0.45,
  props: { deashi: { ja: '出足型', low: 15, mid: 5, top: -12 }, bal: { ja: '前の形のまま', low: 0, mid: 0, top: 0 }, nobi: { ja: '伸び型', low: -12, mid: 0, top: 15 } },   // d230 (まえ: ペラの効果を上げて): ×2.5
  tilts: [-0.5, 0, 0.5, 1, 1.5, 2, 3],
  key: 'hfgp-setsu-v1',
  minWt: { m: 52, f: 47 },
  // d172 体格 (まえ; the life-sim will go deeper): height in cm. 養成所 takes no one over 175 cm, but now and then a rider
  // grew after debut. Taller = the monkey kick and reach (a touch more grip in the turn) but more body in the wind and a
  // heavier natural weight to keep down (wPerCm); shorter = the reverse. Health cost of cutting weight: life-sim.
  body: { hMean: { m: 165, f: 157 }, hSd: 4.5, hMax: 175, growP: 0.02, growMax: 4, wPerCm: 0.3, ref: 165, gripPerCm: 0.002, dragPerCm: 0.0004, femaleP: 0.13,
    // d406 (まえ: 見た目と性能を合わせる、身長で区分け): 小柄 (≤145 cm) hides right behind the cowl = less air drag (伸び), but less
    // strength = the turn slides more and a bump pushes them off; 大柄 (≥170 cm) can't hide = more drag, steadier in the turn
    small: { max: 145, drag: -0.012, grip: -0.02, shove: 0.85 }, big: { min: 170, drag: 0.01, grip: 0.015, shove: 1 } },
  wear: { hi: 0.002, mid: 0.004, lo: 0.007 }, durJa: { hi: '高', mid: '並', lo: '低' }, recover: 0.6,
  get season() { return SEASONS; },
  dayJa: ['前検日', '初日', '2日目', '3日目', '4日目', '5日目（準優勝戦）', '最終日（優勝戦）'],
};
// in-page yes/no (the browser's confirm() drops full screen on phones)

// ---- 節間：選手の名前
// d443 (まえ 2026-12-14: 大村のモーター評価をGP用に参考に、モーター番号も合わせよう): 大村の場内モーター評価（2026-12-07時点、70機・42号機なし）。
// [モーター番号, 2連率, 評価(7点満点), 調子 u↗ f→ d↘, 出足, 伸び, (回り足, GPランク)]  S☆ A◎ B○ C△ — 並びは評価順位。GPで使う上位18機（2連率順）は
// 2026GP 使用モーター発表（トライアル18機＋シリーズ42機）の回り足・ランク(S/A/B/C/D)・2連率(小数2桁)付き。発表に無い10機は使わない。GPモードと GPシリーズ（大村）の前検で使う
const OMURA_GP18 = [41, 37, 44, 24, 20, 45, 81, 13, 59, 57, 38, 29, 16, 17, 61, 47, 53, 48];   // 発表の順位（1〜6位=2nd、7〜18位=1st）
const OMURA_SERIES = [70, 46, 65, 32, 74, 12, 36, 72, 62, 14, 33, 60, 26, 43, 55, 58, 73, 76, 19, 28, 34, 56, 49, 63, 68, 77, 79, 64, 22, 31, 18, 66, 23, 25, 27, 39, 54, 80, 40, 52, 78, 21];   // シリーズ戦使用モーター（発表の順位 19〜60位）
// d504 (まえ 2026-12-26「これでいこう」): 女王決定戦の12機。[番号, 2連率, 評価(7点満点), 調子, 出足, 伸び, 回り足] を 2連率順に。
// 番号と 2連率は実際の数字、評価は勝率から。足は A◎ B○ N印なし（全体のバランスが良い機は、印の無い足も B）。35・57 は評価が見つからず中くらい（B）
const SUMINOE_QC_MOTORS = [[80,45.2,7,'f','A','B','B'],[24,43.8,7,'f','B','A','B'],[64,43.7,6,'f','B','N','A'],[20,43.1,6,'f','B','B','B'],[29,43.1,5,'f','B','B','B'],[70,42.3,6,'f','N','N','B'],
  [11,41.1,5,'f','N','B','N'],[58,41.0,6,'f','B','N','B'],[22,41.0,5,'f','A','B','B'],[38,40.5,6,'f','N','N','A'],[35,40.5,5,'f','B','B','B'],[57,40.2,6,'f','B','B','B']];
const OMURA_MOTORS = [[41,51.75,7,'u','S','A','A','A'],[37,51.38,7,'f','S','A','S','S'],[59,41.51,6,'f','A','A','A','B'],[57,41.03,6,'d','A','A','S','S'],[29,39.83,6,'f','A','B','A','A'],[47,38.74,6,'f','S','A','S','A'],[66,30.47,6,'f','A','B','A','A'],[30,25.6,6,'u','S','A'],[44,45.24,5,'f','A','A','S','B'],[81,42.5,5,'f','A','A','A','A'],[38,40.83,5,'d','A','B','A','B'],[16,39.68,5,'f','B','B','S','A'],[48,37.93,5,'f','A','A','A','C'],[70,36.97,5,'f','A','A','A','A'],[32,36.0,5,'f','A','A','A','B'],[74,35.83,5,'u','A','A','A','C'],[12,34.85,5,'f','A','S','A','B'],[62,34.13,5,'f','A','B','A','A'],[76,33.33,5,'d','A','A','A','B'],[34,32.84,5,'u','B','A','C','C'],[63,32.54,5,'u','B','A','A','B'],[52,28.46,5,'u','A','S','B','C'],[20,43.24,4,'d','B','B','B','A'],[45,43.24,4,'d','A','B','A','B'],[13,41.88,4,'f','B','B','C','C'],[17,39.66,4,'u','A','B','B','C'],[61,38.94,4,'f','B','B','B','C'],[46,36.92,4,'f','B','B','B','B'],[65,36.89,4,'f','B','B','A','B'],[36,34.45,4,'f','A','B','A','C'],[72,34.35,4,'f','A','B','A','B'],[14,34.09,4,'f','B','B','B','C'],[60,33.87,4,'f','A','B','A','C'],[26,33.33,4,'d','B','A','A','B'],[43,33.33,4,'f','B','B','B','C'],[55,33.33,4,'d','B','B','A','C'],[58,33.33,4,'f','A','B','B','C'],[73,33.33,4,'d','B','B','A','C'],[19,33.08,4,'f','A','B','C','C'],[28,33.06,4,'f','B','B','A','C'],[56,32.81,4,'u','B','B','A','D'],[68,32.54,4,'u','A','B','B','C'],[77,32.28,4,'d','B','B','A','B'],[79,32.2,4,'u','A','B','B','C'],[64,31.93,4,'f','B','A','A','A'],[31,31.15,4,'u','A','B','X','D'],[18,30.65,4,'d','B','B','S','C'],[23,30.3,4,'f','B','A','B','C'],[25,29.84,4,'f','B','B','C','C'],[39,29.77,4,'f','A','B','A','C'],[80,29.31,4,'d','B','B','A','B'],[78,28.36,4,'f','B','B','C','B'],[21,27.73,4,'f','A','B','B','C'],[69,27.4,4,'u','A','B'],[15,21.8,4,'f','A','B'],[67,21.6,4,'u','A','B'],[11,16.6,4,'d','A','B'],[24,44.23,3,'f','A','B','C','C'],[53,38.6,3,'d','B','B','A','C'],[33,33.88,3,'f','B','C','B','D'],[49,32.74,3,'f','B','B','B','B'],[22,31.25,3,'f','B','B','B','C'],[27,29.77,3,'f','B','B','A','C'],[54,29.46,3,'f','B','B','A','C'],[40,29.13,3,'d','B','B','A','C'],[75,25.4,3,'f','B','B'],[51,24.7,3,'f','C','B'],[71,24.4,3,'d','B','B'],[50,23.3,3,'u','B','B'],[35,14.8,2,'f','C','C']];
const SETSU_SEI = ['佐藤','鈴木','高橋','田中','渡辺','伊藤','山本','中村','小林','加藤','吉田','山田','佐々木','山口','松本','井上','木村','林','清水','山崎','森','池田','橋本','阿部','石川','前田','藤田','小川','岡田','後藤','長谷川','村上','近藤','石井','坂本','遠藤','青木','西村','福田','太田','三浦','藤原','岡本','松田','中川','中島','原田','小野','竹内','金子','和田','中山','石田','上田','森田','柴田','酒井','宮崎','横山','宮本'];
const SETSU_MEI = ['大輔','拓也','翔太','健太','直樹','和也','達也','亮','誠','剛','哲也','雄一','隆之','浩二','慎吾','勇気','颯太','蓮','悠斗','陸','海斗','匠','航','聡','智也','学','修','純一','雅人','秀樹','大樹','祐介','俊介','武','龍之介','翼','優','光','真司','啓太','美咲','彩','愛','舞','遥','結衣','真由','千尋'];
// 読み (テロップ用, d175): same order as SETSU_SEI / SETSU_MEI
const SETSU_SEI_KANA = ['さとう','すずき','たかはし','たなか','わたなべ','いとう','やまもと','なかむら','こばやし','かとう','よしだ','やまだ','ささき','やまぐち','まつもと','いのうえ','きむら','はやし','しみず','やまざき','もり','いけだ','はしもと','あべ','いしかわ','まえだ','ふじた','おがわ','おかだ','ごとう','はせがわ','むらかみ','こんどう','いしい','さかもと','えんどう','あおき','にしむら','ふくだ','おおた','みうら','ふじわら','おかもと','まつだ','なかがわ','なかじま','はらだ','おの','たけうち','かねこ','わだ','なかやま','いしだ','うえだ','もりた','しばた','さかい','みやざき','よこやま','みやもと'];
const SETSU_MEI_KANA = ['だいすけ','たくや','しょうた','けんた','なおき','かずや','たつや','りょう','まこと','つよし','てつや','ゆういち','たかゆき','こうじ','しんご','ゆうき','そうた','れん','ゆうと','りく','かいと','たくみ','わたる','さとし','ともや','まなぶ','おさむ','じゅんいち','まさと','ひでき','だいき','ゆうすけ','しゅんすけ','たけし','りゅうのすけ','つばさ','ゆう','ひかる','しんじ','けいた','みさき','あや','あい','まい','はるか','ゆい','まゆ','ちひろ'];
// "姓 名" → "せい めい" (null for a name that isn't from the tables, e.g. the player's own)
function racerKana(name) {
  const nm = NAMED.find(n => n.name === name); if (nm) return nm.kana;   // d414: 名前付きの選手（羽美＝「瀬戸内 羽美」せとうち うみ）
  const [a, b] = String(name || '').split(' '), i = SETSU_SEI.indexOf(a), k = SETSU_MEI.indexOf(b);
  return i >= 0 && k >= 0 ? SETSU_SEI_KANA[i] + ' ' + SETSU_MEI_KANA[k] : null;
}
// a name for a one-off rider from a hash (no dice: the race is untouched); women take the names from 美咲 on
function racerNameFromHash(h, sex) {
  const fi = SETSU_MEI.indexOf('美咲'), pool = sex === 'f' ? SETSU_MEI.slice(fi) : SETSU_MEI.slice(0, fi);
  return SETSU_SEI[h % SETSU_SEI.length] + ' ' + pool[Math.floor(h / SETSU_SEI.length) % pool.length];
}
const strHash = str => { let h = 2166136261; for (const ch of String(str)) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0; return h; };

// ---- モーター：素性(0–100)→出足・回り足・伸びの倍率
// multiplier at 0 / 25 / 50 / 75 / 100: steep at the bottom (a ワースト機 is hopeless), flattening at the top
const MOTOR_K = { low: [0.90, 0.97, 1, 1.025, 1.05], mid: [0.92, 0.975, 1, 1.02, 1.04], top: [0.975, 0.99, 1, 1.012, 1.02] };   // d440 (まえ): 伸び's worst raised 0.955 → 0.975
const motorMul = (x, band) => { const k = MOTOR_K[band], f = clamp(x, 0, 110) / 25, i = Math.min(3, Math.floor(f)); return k[i] + (k[i + 1] - k[i]) * (f - i); };   // d479: 100 を超える値（瑞月の限界越えの整備）は最後の区間の傾きのまま延ばす（上限110）

// ---- ボート：素性→回り・乗り心地・抵抗の倍率
const HULL_K = { turn: [0.95, 1, 1.04], ride: [1.3, 1, 0.75], drag: [1.015, 1, 0.985] };   // multiplier at 0 / 50 / 100
const hullMul = (x, k) => { const [a, m, b] = HULL_K[k]; x = clamp(x, 0, 100); return x < 50 ? a + (m - a) * x / 50 : m + (b - m) * (x - 50) / 50; };
