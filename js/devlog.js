/*⁠​‌​​‌​​​​‌‌​‌‌‌‌​‌‌​‌‌‌​​‌‌​‌‌‌‌​‌‌‌​​‌​​​‌​​​​​​‌‌​​‌‌​​‌‌​‌‌‌‌​‌‌‌​​‌​​​‌​​​​​​‌​​​‌‌‌​‌​‌​​​​​​‌​​​​​‌‌‌​​‌‌​‌​‌‌​​‌‌‌​‌​​​‌​‌‌‌​​​‌‌‌​​​​​​‌‌​‌​‌‌‌​‌‌‌​​‌​‌‌​​‌​​​​‌​​‌​​​‌‌‌‌​​​‌‌‌​​​​​​‌‌​​‌​​‌‌‌‌‌​​​‌‌‌​​​​​​‌‌​​​​‌‌​‌‌‌​​​‌‌‌​​​​​​‌‌​‌​‌​‌‌​​‌​​​​​​​‌​‌‌‌‌​​‌​​​​​​​‌​‌​​​​‌‌​​​‌‌​​‌​‌​​‌​​‌​​​​​​​‌‌​​‌​​​‌‌​​​​​​‌‌​​‌​​​‌‌​‌‌​​​‌​​​​​‌‌‌​​​‌‌‌​​​​​‌​‌​‌​‌​​​‌‌‌​​​‌‌‌​​​​​‌‌‌​‌​​​​​‌‌‌​​​‌‌‌​​​​​‌‌‌​​​​‌‌‌‌‌‌​​​‌‌‌​​​​​‌​‌​‌‌‌​​‌​​‌​​​​​​​‌​‌​​​​‌​​‌‌​‌​​‌​‌‌​‌​‌​​​‌​​​‌‌​​‌​‌​‌‌​​​​‌​‌‌‌​‌​​​‌‌​‌​​​​​‌​‌​​‌​​‌​​​​​​​‌​‌‌‌‌​​‌​​​​​​‌‌​‌‌‌‌​‌‌‌​​‌​​‌‌​‌​​‌​‌‌​​‌‌‌​‌‌​‌​​‌​‌‌​‌‌‌​​‌‌​​​​‌​‌‌​‌‌​​​​‌​​​​​​‌‌​​​‌‌​‌‌​‌‌‌‌​‌‌​​‌​​​‌‌​​‌​‌​​‌​‌‌​​​​‌​​​​​​‌‌​​​​‌​‌‌​‌‌​​​‌‌​‌‌​​​​‌​​​​​​‌‌‌​​‌​​‌‌​‌​​‌​‌‌​​‌‌‌​‌‌​‌​​​​‌‌‌​‌​​​‌‌‌​​‌‌​​‌​​​​​​‌‌‌​​‌​​‌‌​​‌​‌​‌‌‌​​‌‌​‌‌​​‌​‌​‌‌‌​​‌​​‌‌‌​‌‌​​‌‌​​‌​‌​‌‌​​‌​​​​‌​​​​​​​‌​‌‌‌‌​​‌​​​​​​‌​​‌​​​​‌​​​‌‌​​‌​​​‌‌‌​‌​‌​​​​​​‌​‌‌​‌​‌​‌​​‌‌​‌​​‌​​‌​‌​​​‌‌‌​​‌​‌‌​‌​​‌‌​​​‌⁠ d508 走ったログ（開発用, まえ 2026-12-26: スマホだとログが送りにくい）
   Development copy only (venueDevOn): the trial build leaves this file out (tools/build_trial.py).
   Every race the player rides is kept on the device by itself when its result comes up (IndexedDB, the last DLOG.max races, PC and phone alike);
   the menu's 走ったログ screen sends any number of them as one text file (共有 on phones, a download elsewhere).
   The file: line 1 = "HFGP-LOGS 1 <n>", then per race one line of JSON about it and one line of base64 (the usual .json.gz replay log).
   tools/devlog_unpack.py turns it back into the .json.gz files. */
const DLOG = { max: 30, part: 20e6, db: null, seen: null, timer: 0, list: [], busy: false, ready: null, warned: false };
const dlOn = () => typeof venueDevOn === 'function' && venueDevOn() && typeof indexedDB !== 'undefined';
const dlReq = rq => new Promise((res, rej) => { rq.onsuccess = () => res(rq.result); rq.onerror = () => rej(rq.error); });
async function dlStore(mode) {
  if (!DLOG.db) { const rq = indexedDB.open('honorGP.devlog', 1); rq.onupgradeneeded = () => rq.result.createObjectStore('logs', { keyPath: 'id' }); DLOG.db = await dlReq(rq); DLOG.db.onclose = () => { DLOG.db = null; }; }
  return DLOG.db.transaction('logs', mode).objectStore('logs');
}
// what the list says about a race: who was ridden, from which 枠, how it ended
function dlMeta(R) {
  const me = fleet.boats.find(r => r.no === fleet.playerNo); if (!me) return null;
  const s = fleet.setsu, q = s && me.sid != null && setsu ? setsu.racers[me.sid] : null, qg = q && setsuIsQC() ? qcWho(q.gpRank) : null;
  const mark = me.late ? 'L' : me.flying ? 'F' : me.out ? (me.out === '落水' ? '落' : '転') : me.dq ? '失' : null;
  return { id: R.id, at: R.createdAt.getTime(), ver: GAME_VER, venue: VENUE.id,
    who: fleet.tm ? tmName(me.tmWho) : qg ? qg.name : q ? q.name : me.prof && me.prof.named && me.name || '自分の選手', name: me.name || null,
    race: fleet.tm ? 'テスト' : s ? `${setsuDayJa(setsu.day).split('（')[0]} ${s.race.R}R ${s.race.kind}` : '6艇レース',
    waku: me.no, course: me.trait ? me.trait.course : null, place: mark ? null : fleet.rank.indexOf(me) + 1, mark, st: me.st == null ? null : +me.st.toFixed(3), sent: 0 };
}
// keep the race on the board. Called when its log is complete, or at the last moment as the board is left (race.js resNext)
function devLogKeep() {
  clearInterval(DLOG.timer); DLOG.timer = 0;
  try {
    if (!dlOn() || !fleet || !fleet.playerNo || !fleet.resShown || !VR || !VR.has()) return;
    const R = VR.rec; if (!R || DLOG.seen === R.id || R.state === 'EXPORTING') return;
    if (R.state === 'RECORDING') { if (R.endT == null) VR.finish('partial', time, '保存時点で未決着'); VR.coast(); }
    const m = dlMeta(R); if (!m) return;
    DLOG.seen = R.id;
    Promise.resolve(R.file || VR.build()).then(async f => {   // build() reads the race before its first pause, so the next one may begin meanwhile
      m.file = f.name; m.size = f.blob.size; m.buf = await f.blob.arrayBuffer();
      await dlReq((await dlStore('readwrite')).put(m));
      const keys = (await dlReq((await dlStore('readonly')).getAll())).sort((a, b) => a.at - b.at).map(x => x.id);
      if (keys.length > DLOG.max) { const st = await dlStore('readwrite'); for (const k of keys.slice(0, keys.length - DLOG.max)) st.delete(k); }
      dlCount();
    }).catch(e => { console.warn('devlog', e); if (!DLOG.warned) { DLOG.warned = true; toast('走ったログ', '端末に残せませんでした（空き容量かプライベートモード）', 'warn'); } });
  } catch (e) { console.warn('devlog', e); }
}
// the result board is up: wait for the seconds after the finish to be recorded, then keep it
function devLogWatch() {
  clearInterval(DLOG.timer); if (!dlOn() || !fleet || !fleet.playerNo) return;
  const t0 = performance.now();
  DLOG.timer = setInterval(() => { const R = VR && VR.rec; if (!R || R.state === 'READY' || performance.now() - t0 > 8000) devLogKeep(); }, 400);
}
async function dlCount() {
  try { const n = await dlReq((await dlStore('readonly')).count()); if ($('pmDevLog')) $('pmDevLog').textContent = `走ったログ（${n}本・開発用）`; } catch (e) {}
}
const dlSay = t => { $('dlMsg').textContent = t; };
const dlMB = n => (n / 1048576).toFixed(1) + 'MB';
const dlPicked = () => [...document.querySelectorAll('#dlList input:checked')].map(e => DLOG.list.find(x => x.id === e.value)).filter(Boolean);
function dlPick() {   // the file is made as soon as the choice settles, so the 共有 tap can hand it over at once (phones allow it only right after a tap)
  const a = dlPicked(), n = a.reduce((s, x) => s + Math.ceil(x.size / 3) * 4, 0);
  DLOG.ready = null; $('dlSend').disabled = $('dlSave').disabled = !a.length;
  $('dlSum').textContent = a.length ? `${a.length}本・約${dlMB(n)}${n > DLOG.part ? `（${Math.ceil(n / DLOG.part)}個ほどに分かれます）` : ''}` : '送るログを選んでください';
}
async function dlDraw() {
  try { DLOG.list = (await dlReq((await dlStore('readonly')).getAll())).sort((a, b) => b.at - a.at); } catch (e) { DLOG.list = []; dlSay('この画面ではログをためられません'); }
  const p2 = n => String(n).padStart(2, '0'), dt = t => { const d = new Date(t); return `${d.getMonth() + 1}/${d.getDate()} ${p2(d.getHours())}:${p2(d.getMinutes())}`; };
  $('dlList').innerHTML = DLOG.list.map(x => `<label style="display:flex;gap:10px;align-items:center;padding:8px 2px;border-bottom:1px solid #ffffff22"><input type="checkbox" value="${x.id}" ${x.sent ? '' : 'checked'} style="width:22px;height:22px;flex:none"><span style="min-width:0"><b>${setsuEscR(x.who)}</b>${x.name && x.name !== x.who ? `（${setsuEscR(x.name)}）` : ''}　${x.waku}号艇 <b>${x.mark || x.place + '着'}</b><br><small style="opacity:.8">${dt(x.at)}・${setsuEscR(x.race)}・${dlMB(x.size)}${x.sent ? '・送信済み' : ''}</small></span></label>`).join('') || '<p style="opacity:.8">まだありません。自分で走ったレースが、結果が出た時に自動で入ります。</p>';
  $('dlDel').disabled = !DLOG.list.length; dlPick(); dlCount();
}
function dlB64(buf) { const u = new Uint8Array(buf); let s = ''; for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode.apply(null, u.subarray(i, i + 32768)); return btoa(s); }
function dlFiles() {
  const a = dlPicked(), key = a.map(x => x.id).join(); if (DLOG.ready && DLOG.ready.key === key) return DLOG.ready;
  const parts = [[]]; let n = 0;
  for (const x of a) { const { buf, ...m } = x, line = JSON.stringify(m) + '\n' + dlB64(buf) + '\n'; if (n && n + line.length > DLOG.part) { parts.push([]); n = 0; } parts[parts.length - 1].push(line); n += line.length; }
  const d = new Date(), stamp = [d.getFullYear(), d.getMonth() + 1, d.getDate(), '_', d.getHours(), d.getMinutes()].map(v => typeof v === 'number' ? String(v).padStart(2, '0') : v).join('');
  const files = parts.map((p, i) => new File([`HFGP-LOGS 1 ${p.length}\n`, ...p], `hfgp_logs_${GAME_VER}_${stamp}${parts.length > 1 ? '_' + (i + 1) : ''}.txt`, { type: 'text/plain' }));
  return DLOG.ready = { key, files, ids: a.map(x => x.id) };
}
async function dlSent(ids) { try { const st = await dlStore('readwrite'); for (const x of DLOG.list) if (ids.includes(x.id)) st.put({ ...x, sent: Date.now() }); } catch (e) {} await dlDraw(); }
async function dlSend(share) {
  if (DLOG.busy) return; DLOG.busy = true;
  try {
    const R = dlFiles();
    if (share && navigator.canShare && navigator.canShare({ files: R.files })) {
      try { await navigator.share({ files: R.files }); dlSay('共有しました'); await dlSent(R.ids); }
      catch (e) { dlSay(e.name === 'AbortError' ? '共有をやめました' : e.name === 'NotAllowedError' ? 'もう一度「共有」を押してください。だめなら「ファイルに保存」で' : '共有できませんでした。「ファイルに保存」を使ってください'); }
    } else {
      for (const f of R.files) { const u = URL.createObjectURL(f), a = document.createElement('a'); a.href = u; a.download = f.name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000); await new Promise(r => setTimeout(r, 400)); }
      dlSay(`保存を始めました：${R.files.map(f => f.name).join('、')}（スマホは「ダウンロード」か「ファイル」に入ります）`); await dlSent(R.ids);
    }
  } finally { DLOG.busy = false; }
}
if (typeof document !== 'undefined' && dlOn() && $('pmTest')) {
  const box = document.createElement('div'); box.className = 'overlay'; box.id = 'dlBox'; box.hidden = true;
  box.innerHTML = `<div class="card" style="max-width:520px"><h1 style="font-size:22px"><small>開発用</small>走ったログ</h1>
    <p style="margin:2px 0 8px;font-size:13px;opacity:.8">自分で走ったレースが自動で入ります（新しい${DLOG.max}本まで、この端末だけ）。選んだものを1つのファイルにまとめて送れます。</p>
    <p id="dlSum" style="margin:4px 0"></p>
    <div class="row" style="flex-wrap:wrap"><button class="btn" id="dlSend">共有して送る</button><button class="btn ghost" id="dlSave">ファイルに保存</button></div>
    <p id="dlMsg" role="status" style="min-height:1.4em;margin:4px 0;color:#ffd34d;overflow-wrap:anywhere"></p>
    <div id="dlList"></div>
    <div class="row" style="flex-wrap:wrap"><button class="btn ghost" id="dlAll">全部選ぶ／外す</button><button class="btn ghost" id="dlDel">選んだものを消す</button><button class="btn ghost" id="dlClose">メニューへ戻る</button></div></div>`;
  document.body.appendChild(box);
  { const st = document.createElement('style'); st.textContent = 'body:has(#dlBox:not([hidden])) #rpChip{display:none!important}'; document.head.appendChild(st); }   // the older リプレイログ chip would sit on the buttons
  const bt = document.createElement('button'); bt.className = 'btn'; bt.id = 'pmDevLog'; bt.dataset.play = ''; bt.textContent = '走ったログ（開発用）'; $('pmTest').after(bt);
  bt.addEventListener('click', () => { if (fleet) quitFleet(); $('pmenu').hidden = true; paused = true; dlSay(''); box.hidden = false; dlDraw(); });
  $('dlClose').addEventListener('click', () => { box.hidden = true; DLOG.list = []; DLOG.ready = null; menuRefresh(); $('pmenu').hidden = false; });
  $('dlList').addEventListener('change', dlPick);
  $('dlSend').addEventListener('click', () => dlSend(true)); $('dlSave').addEventListener('click', () => dlSend(false));
  $('dlAll').addEventListener('click', () => { const c = [...document.querySelectorAll('#dlList input')], on = c.some(e => !e.checked); c.forEach(e => { e.checked = on; }); dlPick(); });
  $('dlDel').addEventListener('click', () => { const a = dlPicked(); if (a.length) askConfirm(`選んだ${a.length}本のログを、この端末から消しますか？`, async () => { const st = await dlStore('readwrite'); for (const x of a) st.delete(x.id); dlSay(`${a.length}本 消しました`); dlDraw(); }); });
  dlCount();
}
