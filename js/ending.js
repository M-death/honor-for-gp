/*⁠​‌​​‌​​​​‌‌​‌‌‌‌​‌‌​‌‌‌​​‌‌​‌‌‌‌​‌‌‌​​‌​​​‌​​​​​​‌‌​​‌‌​​‌‌​‌‌‌‌​‌‌‌​​‌​​​‌​​​​​​‌​​​‌‌‌​‌​‌​​​​​​‌​​​​​‌‌‌​​‌‌​‌​‌‌​​‌‌‌​‌​​​‌​‌‌‌​​​‌‌‌​​​​​​‌‌​‌​‌‌‌​‌‌‌​​‌​‌‌​​‌​​​​‌​​‌​​​‌‌‌‌​​​‌‌‌​​​​​​‌‌​​‌​​‌‌‌‌‌​​​‌‌‌​​​​​​‌‌​​​​‌‌​‌‌‌​​​‌‌‌​​​​​​‌‌​‌​‌​‌‌​​‌​​​​​​​‌​‌‌‌‌​​‌​​​​​​​‌​‌​​​​‌‌​​​‌‌​​‌​‌​​‌​​‌​​​​​​​‌‌​​‌​​​‌‌​​​​​​‌‌​​‌​​​‌‌​‌‌​​​‌​​​​​‌‌‌​​​‌‌‌​​​​​‌​‌​‌​‌​​​‌‌‌​​​‌‌‌​​​​​‌‌‌​‌​​​​​‌‌‌​​​‌‌‌​​​​​‌‌‌​​​​‌‌‌‌‌‌​​​‌‌‌​​​​​‌​‌​‌‌‌​​‌​​‌​​​​​​​‌​‌​​​​‌​​‌‌​‌​​‌​‌‌​‌​‌​​​‌​​​‌‌​​‌​‌​‌‌​​​​‌​‌‌‌​‌​​​‌‌​‌​​​​​‌​‌​​‌​​‌​​​​​​​‌​‌‌‌‌​​‌​​​​​​‌‌​‌‌‌‌​‌‌‌​​‌​​‌‌​‌​​‌​‌‌​​‌‌‌​‌‌​‌​​‌​‌‌​‌‌‌​​‌‌​​​​‌​‌‌​‌‌​​​​‌​​​​​​‌‌​​​‌‌​‌‌​‌‌‌‌​‌‌​​‌​​​‌‌​​‌​‌​​‌​‌‌​​​​‌​​​​​​‌‌​​​​‌​‌‌​‌‌​​​‌‌​‌‌​​​​‌​​​​​​‌‌‌​​‌​​‌‌​‌​​‌​‌‌​​‌‌‌​‌‌​‌​​​​‌‌‌​‌​​​‌‌‌​​‌‌​​‌​​​​​​‌‌‌​​‌​​‌‌​​‌​‌​‌‌‌​​‌‌​‌‌​​‌​‌​‌‌‌​​‌​​‌‌‌​‌‌​​‌‌​​‌​‌​‌‌​​‌​​​​‌​​​​​​​‌​‌‌‌‌​​‌​​​​​​‌​​‌​​​​‌​​​‌‌​​‌​​​‌‌‌​‌​‌​​​​​​‌​‌‌​‌​‌​‌​​‌‌​‌​​‌​​‌​‌​​​‌‌‌​​‌​‌‌​‌​​‌‌​​​‌⁠ d542 QG のエンディング（まえ 2026-12-29 1:45）: 自分が優勝した時、セレモニーのあとに 優勝戦リプレイを流しながら
   スタッフロール（制作履歴は出さない）→ 乗ったキャラの漫画 → 最後の1枚「がんばって作ってるよ～」。
   絵の足し方・差し替え: ending_src/<キャラ>/ に絵を置いて python3 tools/ending_manga.py（下の pages と last.img はこの道具が書く）。
   GP のエンドロール（setsu.js champEndRoll）はそのまま。 */
const QC_ENDING = {
  pages: { natsu: [8, 'cb0a65'], umi: [8, '71f43f'], kai: [8, 'ed6f0e'], ueda: [8, '5fab1f'], common: [0, ''], mitsuki: [8, '59e83f'] },   // [枚数, 目印]。0 = まだ無い → 漫画を飛ばして最後の1枚へ。common = 架空7人の共通（まだ無い）
  names: { natsu: '宇城 夏水', umi: '瀬戸内 羽美', kai: '甲斐 クリス', ueda: '上田 勝子' }, rank: { natsu: 12, umi: 9, kai: 6, ueda: 7 },
  last: { img: 'assets/champ_end_last_91d515_1.webp', text: 'がんばってつくってるよ～', pen: true },   // pen (d546): 羽美の手書き（自画像＋文字＋サイン）を1画ずつ書く。絵に文字が入っているなら text: null・pen: false
  track: 152, end: 139, page: [9, 18], crawl: [58, 110], lastHold: 13,
  dark: { umi: 2.6 },
  zoom: { natsu: { page: 8, box: [8, 487, 1656, 447], cx: 824, at: [.44, .72], wide: 2.1 } } };   // d554 (まえ: 最後は夏空): そのページの1コマ（1672幅の絵の中の x,y,幅,高さ）が後半で画面いっぱいに広がる。cx = 真ん中に置く所   // 秒: 曲の長さ、最後の1枚を出したい時、漫画1枚の長さ、スタッフロールの長さ
const qcEndWho = ctx => CHAMP_SCREEN.preview && CHAMP_SCREEN.preview.who || ctx.champ.named || 'common';
function qcEndPages(ctx) {
  const who = qcEndWho(ctx), [n, v] = QC_ENDING.pages[who] || [0, ''];
  if (n) return Array.from({ length: n }, (_, k) => `assets/champ_end_${who}_${v}_${k + 1}.webp`);
  return CHAMP_SCREEN.preview && CHAMP_SCREEN.preview.who ? ['manga/p1.webp', 'manga/p2.webp', 'manga/p3.webp', 'manga/p4.webp'] : [];   // 試写だけ: 仮の絵（説明書の漫画）
}
// d552 (まえ 2026-12-29): 漫画を最後まで見た人を端末に覚える（試写は数えない）。4人全員見たあとの特別な終わり方に使う
const QC_SEEN_KEY = 'honorGP.qcEndSeen';
function qcEndSeenList() { try { const a = JSON.parse(localStorage.getItem(QC_SEEN_KEY) || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
function qcEndSeen(who) { const a = qcEndSeenList(); if (!QC_ENDING.pages[who] || who === 'common' || a.includes(who)) return; try { localStorage.setItem(QC_SEEN_KEY, JSON.stringify([...a, who])); } catch (e) {} }
const qcEndAllSeen = () => { const a = qcEndSeenList(); return Object.keys(QC_ENDING.names).every(k => a.includes(k)); };
const qcEndPagesOf = who => { const [n, v] = QC_ENDING.pages[who] || [0, '']; return Array.from({ length: n }, (_, k) => `assets/champ_end_${who}_${v}_${k + 1}.webp`); };
const qcEndLoad = {};   // セレモニーの間に先読み
const qcEndImg = src => qcEndLoad[src] || (qcEndLoad[src] = new Promise(res => { const im = new Image(); im.alt = ''; im.onload = () => (im.decode ? im.decode().catch(() => {}) : Promise.resolve()).then(() => res(im)); im.onerror = () => { delete qcEndLoad[src]; res(null); }; im.src = src; }));
function qcEndPreload(ctx) { for (const s of qcEndPages(ctx)) qcEndImg(s); if (QC_ENDING.last.img) qcEndImg(QC_ENDING.last.img); }
function qcEndCredits(manga) {
  const c = CHAMP_CREDITS.slice(), a = c.findIndex(x => x[1] === '制作履歴'), b = c.findIndex(x => x[1] === 'SPECIAL THANKS'); if (a >= 0 && b > a) c.splice(a, b - a);
  if (manga) c.splice(c.findIndex(x => x[1] === '優勝画面イラスト'), 0, ['h', 'エンディングマンガ'], ['n', '原案　エムデス'], ['n', '作画　ChatGPT']);
  return c;
}
// 時間割: 最後の1枚が曲の終わり（139秒）に来るよう、スタッフロールの長さで合わせる
function qcEndPlan(n, gap = 0) {   // gap: 漫画のあと、最後の1枚までの真っ暗な間（羽美編の影のコマのあと）
  const Q = QC_ENDING, from = 2, room = Q.end - from - Q.crawl[0] - gap, page = n ? Math.max(Q.page[0], Math.min(Q.page[1], room / n)) : 0;
  const crawl = Math.max(Q.crawl[0], Math.min(Q.crawl[1], Q.end - from - n * page - gap)), manga = from + crawl, last = manga + n * page + gap;
  return { from, crawl, manga, page, gap, last, end: Math.max(last + Q.lastHold, last >= Q.end - 1 ? Q.track : 0) };
}
// 羽美の手書き（まえ 2026-12-29 10:24: ヘルメットに貼った自画像と羽美のサイン付きで）。字は 100×100 の枠の中の線、なめらかにつなぐ。'|' は角
const UMI_PEN = {
  が: '12,34 40,31 62,30 66,48 60,82 46,78;38,10 34,46 13,87;73,30 84,42 88,58;80,6 86,17;93,1 99,12', ん: '50,10 34,46 14,88|14,88 32,56 44,50 50,60 51,78 61,88 77,79 89,58',
  ば: '16,14 11,50 16,86 23,74;38,34 62,33 84,30;62,12 63,48 62,72 52,86 40,82 41,71 55,67 72,75 85,87;84,4 90,14;96,0 102,10', っ: '24,60 48,49 72,50 81,65 67,82 45,90',
  て: '12,22 50,18 88,14|88,14 60,28 47,52 55,76 77,87', つ: '10,38 42,23 74,25 88,46 74,71 40,86', く: '66,10 46,31 28,48|28,48 47,67 69,89',
  る: '26,16 50,14 72,12|72,12 45,38 18,63|18,63 44,46 72,49 82,67 69,86 47,89 38,78 49,69 62,79', よ: '53,30 68,28 86,25;50,8 53,40 52,68 42,85 25,85 20,73 34,65 57,71 86,88', '～': '4,57 22,41 42,45 58,59 78,62 98,43',
  羽: '8,22 26,20 44,17|44,17 45,50 42,84 31,77;14,36 25,46;10,70 34,55;55,20 74,18 92,14|92,14 94,50 91,86 79,78;61,34 72,44;57,69 82,53',
  美: '32,4 40,17;69,1 60,16;18,24 82,20;24,39 77,36;50,22 50,54;10,56 91,51;17,73 85,69;50,56 43,78 13,97;52,73 67,88 98,96', '♡': '50,34 38,14 16,18 14,42 32,66 52,86|52,86 74,64 90,40 84,17 64,16 50,34' };
function umiPen(str, x, y, w, sw, col, t0, dt) {   // → [svg, 書き終わる秒]
  let s = '', t = t0; const k = w / 100;
  [...str].forEach((c, i) => (UMI_PEN[c] || '').split(';').forEach(st => { let d = '', len = 0;
    st.split('|').forEach((seg, q) => { const P = seg.trim().split(' ').map(v => v.split(',').map(Number)).map(([a, b]) => [x + i * w * .97 + a * k, y + b * k]); if (!q) d += `M${P[0].map(v => v.toFixed(1))}`;
      for (let n = 0; n < P.length - 1; n++) { const a = P[Math.max(0, n - 1)], b = P[n], c2 = P[n + 1], e = P[Math.min(P.length - 1, n + 2)]; len += Math.hypot(c2[0] - b[0], c2[1] - b[1]) * 1.12;
        d += `C${[b[0] + (c2[0] - a[0]) / 6, b[1] + (c2[1] - a[1]) / 6, c2[0] - (e[0] - b[0]) / 6, c2[1] - (e[1] - b[1]) / 6, ...c2].map(v => v.toFixed(1))}`; } });
    const L = Math.ceil(len + 4), u = dt * (.35 + len / w * .5); s += `<path d="${d}" stroke="${col}" stroke-width="${sw}" stroke-dasharray="${L} ${L * 2}" stroke-dashoffset="${L + sw}" style="animation-delay:${t.toFixed(2)}s;animation-duration:${u.toFixed(2)}s"/>`; t += u + dt * .12; }));
  return [s, t];
}
function umiLast(src) {   // 自画像 → 文字 → サイン の順に書く
  const [a, t1] = umiPen('がんばってつくってるよ～', 26, 486, 97, 11, '#fff', .9, .13), [b, t2] = umiPen('羽美', 0, 0, 84, 7.5, '#fff', t1 + .35, .1), [c] = umiPen('♡', 172, 14, 58, 7.5, '#ffa3cf', t2 + .1, .3);
  return `<svg id="ceUmi" viewBox="0 0 1200 760" role="img" aria-label="${QC_ENDING.last.text}　羽美" style="width:min(90vw,142vh);height:auto;filter:drop-shadow(0 3px 5px rgba(0,0,0,.6))"><g fill="none" stroke-linecap="round" stroke-linejoin="round">${a}<g transform="translate(905 632) rotate(-7)">${b}${c}</g></g>${src ? `<image class="fc" href="${src}" x="285" y="0" width="630" height="459"/>` : ''}</svg>`;
}
// d558 (まえ 2026-12-29 17:38「漫画まで飛ぶ、そのあとはサイドタップ」): 漫画の間は画面の左右の端だけがページ送り。真ん中のタップは矢印を見せるだけ
function qcSides(e) {
  const mk = (s, side) => { const d = document.createElement('div'); d.textContent = s; d.setAttribute('aria-hidden', 'true'); d.style.cssText = `position:absolute;${side}:1.2%;top:50%;transform:translateY(-50%);z-index:3;color:#fff;font:300 min(11vh,64px)/1 system-ui,sans-serif;text-shadow:0 0 6px #000,0 0 14px #000;opacity:0;transition:opacity .5s;pointer-events:none`; e.appendChild(d); return d; };
  const a = [mk('‹', 'left'), mk('›', 'right')]; let h = 0;
  return { of: v => { const u = (v.clientX || 0) / innerWidth; return u < .33 ? -1 : u > .67 ? 1 : 0; }, hide: () => { clearTimeout(h); for (const d of a) d.style.opacity = 0; }, show: () => { clearTimeout(h); for (const d of a) d.style.opacity = .85; h = setTimeout(() => { for (const d of a) d.style.opacity = 0; }, 2600); } };
}
async function qcEndRoll(ctx, withRp, done) {
  const esc = setsuEsc, urls = qcEndPages(ctx), gold = "color:#ffe3a0;text-shadow:0 0 10px rgba(255,190,60,.45),0 2px 4px #000;font-family:'Hiragino Mincho ProN','Yu Mincho',serif";
  const e = document.createElement('div'); e.id = 'champEnd'; e.style.cssText = `position:fixed;inset:0;z-index:62;overflow:hidden;cursor:pointer;${withRp ? '' : 'background:#000;'}`;
  document.body.appendChild(e);
  const wait = (p, ms) => Promise.race([p, new Promise(r => setTimeout(() => r(null), ms))]);
  let im8 = await Promise.all(urls.map(u => wait(qcEndImg(u), 6000)));
  if (im8.includes(null)) { e.innerHTML = '<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#fff;font:600 14px/1 system-ui,sans-serif;text-shadow:0 1px 3px #000">漫画を読み込んでいます…</div>'; im8 = await Promise.all(urls.map((u, k) => im8[k] || wait(qcEndImg(u), 15000))); }   // d558: 通信が遅い時に漫画を飛ばさない
  const got = im8.filter(Boolean), art = QC_ENDING.last.img ? await wait(qcEndImg(QC_ENDING.last.img), 6000) : null;   // 読めない絵は飛ばす
  const n = got.length, R = qcEndPlan(n, n ? QC_ENDING.dark[qcEndWho(ctx)] || 0 : 0), text = QC_ENDING.last.text, pen = QC_ENDING.last.pen;
  const Z = n && QC_ENDING.zoom[qcEndWho(ctx)], zk = Z && n === QC_ENDING.pages[qcEndWho(ctx)][0] ? Z.page - 1 : -1;   // -1 = 広がるコマなし
  const line = ([k, a, b]) => k === 's' ? '<div style="height:3.2em"></div>' : k === 't' ? `<div style="font-size:1.9em;letter-spacing:.25em;font-weight:700">${esc(a)}</div>`
    : k === 'h' ? `<div style="font-size:.78em;letter-spacing:.3em;opacity:.7;margin-top:1.6em">${esc(a)}</div>` : `<div style="font-size:1.15em;letter-spacing:.12em">${esc(a)}</div>`;
  e.innerHTML = `<style>#champEnd .pg{position:absolute;overflow:hidden;background:#fff;border-radius:4px;box-shadow:0 0 0 5px #fff,0 14px 44px rgba(0,0,0,.65);opacity:0;transform:translateX(16%) rotate(1.6deg);transition:opacity .55s,transform .7s cubic-bezier(.2,.8,.2,1)}
    #champEnd .pg.on{opacity:1;transform:none}#champEnd .pg.off{opacity:0;transform:translateX(-7%) rotate(-1.2deg)}#champEnd .pg img{position:absolute;left:0;top:0;width:100%;height:auto;display:block}
    #ceUmi path{animation:cePen .3s linear both paused}#ceUmi .fc{clip-path:inset(0 100% 0 0);animation:ceFace .9s ease-out both paused}#ceUmi.go path,#ceUmi.go .fc{animation-play-state:running}@keyframes cePen{to{stroke-dashoffset:0}}@keyframes ceFace{to{clip-path:inset(0 0 0 0)}}
    #champEnd .hint{position:absolute;right:2%;bottom:2.4%;color:#fff;opacity:.6;font:600 12px/1 system-ui,sans-serif;text-shadow:0 1px 3px #000}</style>
    <div id="ceRoll" style="position:absolute;top:0;bottom:0;right:0;width:46%;background:linear-gradient(to right,transparent,rgba(0,0,0,.6) 32%);transition:opacity .8s">
      <div style="position:absolute;inset:0;overflow:hidden;-webkit-mask-image:linear-gradient(to bottom,transparent,#000 12%,#000 88%,transparent);mask-image:linear-gradient(to bottom,transparent,#000 12%,#000 88%,transparent)">
        <div id="ceCrawl" style="position:absolute;left:0;right:0;top:100%;text-align:center;${gold};font-size:min(2.1vw,3.7vh);line-height:1.55">${qcEndCredits(n > 0).map(line).join('')}</div></div></div>
    <div id="ceShade" style="position:absolute;inset:0;background:linear-gradient(to right,rgba(0,0,0,.05) 30%,rgba(0,0,0,.45));opacity:0;transition:opacity .8s"></div><div id="ceDark" style="position:absolute;inset:0;background:#000;opacity:0;transition:opacity .7s"></div><div id="cePages"></div>
    <div id="ceSky" style="position:absolute;inset:0;opacity:0;transition:opacity .8s;pointer-events:none"><div id="ceSkyB" style="position:absolute;inset:0;background:#000;opacity:0"></div><div id="ceSkyC" style="position:absolute;overflow:hidden"></div></div>
    <div id="ceLast" style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2.5vh;background:rgba(0,0,0,.5);opacity:0;transition:opacity 1.6s">
      <div id="ceArt" style="display:contents"></div>${pen ? umiLast(art && art.getAttribute('src')) : text ? `<div style="font:700 min(6.4vw,10vh)/1.2 'Klee One','YuKyokasho Yoko','YuKyokasho','Hiragino Maru Gothic ProN','Comic Sans MS',cursive;color:#fff;text-shadow:0 3px 0 rgba(0,0,0,.45),0 0 18px rgba(0,0,0,.7);transform:rotate(-3deg)">${esc(text)}</div>` : ''}</div>
    <div class="hint"></div>`;
  const $e = q => e.querySelector(q), crawl = $e('#ceCrawl'), box = $e('#cePages'), hint = $e('.hint');
  if (art && !pen) { art.style.cssText = `max-width:88vw;max-height:${text ? 70 : 92}vh;object-fit:contain;display:block`; $e('#ceArt').appendChild(art); }
  const pgs = got.map(im => { const d = document.createElement('div'); d.className = 'pg'; im.removeAttribute('style'); d.appendChild(im); box.appendChild(d); return { d, im, over: 0 }; });
  let skyIm = null; if (zk >= 0) { skyIm = got[zk].cloneNode(); skyIm.style.cssText = 'position:absolute;max-width:none;display:block'; $e('#ceSkyC').appendChild(skyIm); }
  const sky = u => {   // u: 0 = コマのまま … 1 = 画面いっぱい（横に細長い絵なので、横長の画面では上下に少し黒い帯）、1〜2 = ごくゆっくり寄る
    const p = pgs[zk], [bx, by, bw, bh] = Z.box, W = innerWidth, H = innerHeight, k = parseFloat(p.d.style.width) / 1672, v = Math.min(1, u), m = v * v * (3 - 2 * v), mix = (a, b) => a + (b - a) * m;
    const left = W - parseFloat(p.d.style.right) - parseFloat(p.d.style.width), r = Math.max(Z.wide, W / H), fw = W, fh = Math.min(H, W / r);
    const w = mix(bw * k, fw), h = mix(bh * k, fh), x = mix(left + bx * k, 0), y = mix(parseFloat(p.d.style.top) + (by * k), (H - fh) / 2), sc = h / bh * (1 + .05 * Math.max(0, u - 1)), cx = mix(bx + bw / 2, Z.cx);
    Object.assign($e('#ceSkyC').style, { left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px' }); Object.assign(skyIm.style, { width: 1672 * sc + 'px', height: 'auto', left: w / 2 - cx * sc + 'px', top: h / 2 - (by + bh / 2) * sc + 'px' }); $e('#ceSkyB').style.opacity = m; };
  // 漫画は右側（縦持ちは下）。読める幅を先に決め、はみ出す縦は上から下へゆっくり送る
  const lay = () => { const W = innerWidth, H = innerHeight, tall = H > W;
    for (const p of pgs) { const ar = p.im.naturalWidth / p.im.naturalHeight, wide = ar > 1.2, maxW = tall ? W * .96 : W * (wide ? .8 : .58), maxH = tall ? H * .7 : H * .94; let w = Math.min(maxW, Math.max(maxH * ar, Math.min(maxW, 520))); const full = w / ar, h = Math.min(full, maxH);
      p.over = Math.max(0, full - h); Object.assign(p.d.style, { width: w + 'px', height: h + 'px', right: (tall ? (W - w) / 2 : Math.max(W * .025, 14)) + 'px', top: (tall ? H - h - H * .05 : (H - h) / 2) + 'px' }); } };
  lay(); addEventListener('resize', lay);
  let t0 = performance.now(), over = false, padPrev = true, cur = null; const el = () => (performance.now() - t0) / 1000, at = k => R.manga + k * R.page;
  CHAMP_SCREEN.rpPlay = { key: CHAMP_SCREEN.bgmRp, pos: el };
  const end = () => { if (over) return; over = true; CHAMP_SCREEN.rpPlay = null; removeEventListener('resize', lay); removeEventListener('keydown', key, true); e.style.transition = 'opacity .8s'; e.style.opacity = 0; setTimeout(() => { e.remove(); done(); }, withRp ? 50 : 800); };
  const jump = s => { t0 = performance.now() - s * 1000; paint(); };
  const where = t => t >= R.last ? 'last' : R.gap && t >= R.last - R.gap ? 'dark' : t >= R.manga ? Math.min(n - 1, Math.floor((t - R.manga) / R.page + 1e-6)) : 'roll';
  // スタッフロール中のA・タップ → 漫画の1枚目。漫画の中は A・右端のタップで次、左端で前 … → 最後の1枚 → 終わり（曲も一緒に進む）
  const next = () => { if (over) return; const c = where(el()), nw = performance.now(); if (c !== 'roll' && nw - inAt < 700 || c === 'last' && nw - lastAt < 700) return; if (c === 'last') return end(); if (c === zk && el() < at(c) + R.page * Z.at[0]) return jump(at(c) + R.page * Z.at[0]); jump(c === 'roll' ? (n ? R.manga : R.last) : c + 1 < n ? at(c + 1) : c === 'dark' ? R.last : R.last - R.gap); };
  const side = qcSides(e); let inAt = 0, lastAt = 0;   // 漫画・最後の1枚に着いた直後の連打は数えない
  const back = () => { const c = where(el()); if ((c === 'last' || c === 'dark') && n) jump(at(n - 1)); else if (typeof c === 'number' && c > 0) jump(at(c - 1)); };
  const paint = () => { const t = el(), c = where(t);
    if (c === 'roll') crawl.style.transform = `translateY(${-Math.min(1, Math.max(0, (t - R.from) / R.crawl)) * (crawl.offsetHeight + crawl.parentNode.offsetHeight)}px)`;
    if (c !== cur) { if (typeof c === 'number' && (cur === 'roll' || cur === null)) { inAt = performance.now(); side.show(); } if (c === 'last') { lastAt = performance.now(); side.hide(); } cur = c; if (c === 'last' && n && !CHAMP_SCREEN.preview) qcEndSeen(qcEndWho(ctx)); $e('#ceRoll').style.opacity = c === 'roll' ? 1 : 0; $e('#ceShade').style.opacity = typeof c === 'number' ? 1 : 0; $e('#ceLast').style.opacity = c === 'last' ? 1 : 0; $e('#ceDark').style.opacity = c === 'dark' ? 1 : 0; if (pen) $e('#ceUmi').classList.toggle('go', c === 'last');
      pgs.forEach((p, k) => { p.d.classList.toggle('on', k === c); p.d.classList.toggle('off', c === 'last' || c === 'dark' || typeof c === 'number' && k < c); });
      const left = typeof c === 'number' && innerWidth > innerHeight; hint.style.left = left ? '2%' : 'auto'; hint.style.right = left ? 'auto' : '2%';   // 漫画に重ねない
      hint.textContent = c === 'roll' ? n ? 'Ⓐ／タップで漫画へ' : 'Ⓐ／タップで次へ' : c === 'last' ? 'Ⓐ／タップで終わる' : c === 'dark' ? '' : got[c].naturalWidth > got[c].naturalHeight * 1.2 ? `${c + 1} / ${n}` : `${c + 1} / ${n}　Ⓐ／右端のタップで次のページ`; }
    if (skyIm) { const q = c === zk ? (t - at(zk)) / R.page : 0, on = c === zk && q >= Z.at[0]; $e('#ceSky').style.opacity = on ? 1 : 0; if (on) { $e('#ceSky').style.transition = 'none'; sky(q < Z.at[1] ? (q - Z.at[0]) / (Z.at[1] - Z.at[0]) : 1 + (q - Z.at[1]) / (1 - Z.at[1])); hint.style.opacity = 0; } else { $e('#ceSky').style.transition = 'opacity .8s'; hint.style.opacity = ''; } }
    if (typeof c === 'number' && pgs[c].over) { const u = Math.min(1, Math.max(0, (t - at(c) - R.page * .2) / (R.page * .6))); pgs[c].im.style.transform = `translateY(${-pgs[c].over * u * u * (3 - 2 * u)}px)`; } };
  const key = v => { if (v.key === 'ArrowLeft') back(); else if (v.key === 'ArrowRight' || v.key === 'Enter' || v.key === ' ') next(); else return; v.preventDefault(); v.stopPropagation(); };
  addEventListener('keydown', key, true);
  e.addEventListener('click', v => { const c = where(el()), q = side.of(v); if (c === 'roll') next(); else if (q < 0) back(); else if (q > 0 || c === 'last') next(); else side.show(); });
  qcEndRoll.state = () => ({ t: el(), at: where(el()), n, R }); qcEndRoll.jump = jump;   // 確認用
  const tick = () => { if (over) return; if (el() >= R.end) return end(); paint();
    try { const g = [...(navigator.getGamepads() || [])].find(x => x && x.connected), b = k => !!(g && g.buttons[k] && g.buttons[k].pressed), a = b(0) || b(15) ? 1 : b(14) ? -1 : 0; if (a && !padPrev) a > 0 ? next() : back(); padPrev = !!a; } catch (x) {}
    if (!over) requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
}
// d555 (まえ 2026-12-29 17:07「全員のエンディングを見た後に瑞月が優勝したら出るように」): 瑞月編。セリフのない8枚を、画面いっぱいに瑞月の曲で。
// 曲（qcFinal、180BPM、1小節 1.333秒）: 静かな出だしに峠の3枚、バンドが入る 13.36秒で見開きの4枚目、18.69秒で水面へ。そのあと setsu.js が oniScreen を呼ぶ
const QC_MITSUKI_ROLL = { at: [0, 4.7, 9, 13.36, 18.69, 24.03, 29.36, 34.69], end: 42.7, out: 1.4, flash: [3, 4], key: 'qcFinal' };
const qcMitsukiPages = () => qcEndPagesOf('mitsuki');
const qcMitsukiOn = ctx => ctx.kind === '女王決定戦' && ctx.champ.named === 'mitsuki' && !ctx.champ.isPlayer && QC_ENDING.pages.mitsuki[0] > 0 && qcEndAllSeen();
function qcMitsukiPreload() { for (const s of qcMitsukiPages()) qcEndImg(s); try { if (typeof bgmLoad === 'function') bgmLoad(QC_MITSUKI_ROLL.key); } catch (e) {} }
async function qcMitsukiRoll(done, preview) {
  const Q = QC_MITSUKI_ROLL, e = document.createElement('div'); e.id = 'mitsukiEnd'; e.setAttribute('role', 'dialog'); e.setAttribute('aria-label', '瑞月編');
  e.style.cssText = 'position:fixed;inset:0;z-index:62;background:#000;overflow:hidden;cursor:pointer'; document.body.appendChild(e);
  CHAMP_SCREEN.rpPlay = { key: null };
  const wait = (p, ms) => Promise.race([p, new Promise(r => setTimeout(() => r(null), ms))]);
  try { if (typeof bgmLoad === 'function') bgmLoad(Q.key); } catch (x) {}
  const got = await Promise.all(qcMitsukiPages().map(u => wait(qcEndImg(u), 8000)));
  if (typeof bgm !== 'undefined' && bgm.loading && bgm.loading[Q.key]) await wait(bgm.loading[Q.key], 5000);   // 曲と絵の頭をそろえる
  const calm = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const pgs = got.map(im => { if (!im) return null; im.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:contain;opacity:0;transition:opacity .35s'; e.appendChild(im); return im; });
  const fl = document.createElement('div'); fl.style.cssText = 'position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none'; e.appendChild(fl);
  const n = Q.at.length; let t0 = performance.now(), over = false, cur = -1, padPrev = true; const el = () => (performance.now() - t0) / 1000;
  if (!pgs.some(Boolean)) { e.remove(); CHAMP_SCREEN.rpPlay = null; return done(); }
  CHAMP_SCREEN.rpPlay = { key: Q.key, pos: el };
  const end = () => { if (over) return; over = true; if (!preview) qcEndSeen('mitsuki'); CHAMP_SCREEN.rpPlay = { key: null }; removeEventListener('keydown', key, true); e.style.transition = `opacity ${Q.out}s`; for (const p of pgs) if (p) { p.style.transition = `opacity ${Q.out}s`; p.style.opacity = 0; } setTimeout(() => { CHAMP_SCREEN.rpPlay = null; done(); e.remove(); }, Q.out * 1000); };
  const jump = s => { t0 = performance.now() - s * 1000; };
  const next = () => { if (over || performance.now() - born < 700) return; cur + 1 < n ? jump(Q.at[cur + 1]) : end(); }, back = () => { if (!over && cur > 0) jump(Q.at[cur - 1]); };
  const key = v => { if (v.key === 'ArrowLeft') back(); else if (v.key === 'ArrowRight' || v.key === 'Enter' || v.key === ' ') next(); else return; v.preventDefault(); v.stopPropagation(); };
  addEventListener('keydown', key, true); const side = qcSides(e), born = performance.now(); side.show();
  e.addEventListener('click', v => { const q = side.of(v); if (q < 0) back(); else if (q > 0) next(); else side.show(); });
  qcMitsukiRoll.state = () => ({ t: el(), page: cur, over }); qcMitsukiRoll.jump = jump;   // 確認用
  const tick = () => { if (over) return; const t = el(); if (t >= Q.end) return end();
    let k = 0; while (k + 1 < n && t >= Q.at[k + 1]) k++;
    if (k !== cur) { const fwd = k > cur; cur = k; pgs.forEach((p, i) => { if (p) p.style.opacity = i === k ? 1 : 0; }); if (fwd && !calm && Q.flash.includes(k) && fl.animate) fl.animate([{ opacity: k === 3 ? .55 : .75 }, { opacity: 0 }], { duration: 420, easing: 'ease-out' }); }
    if (pgs[k] && !calm) pgs[k].style.transform = `scale(${(1 + .025 * (t - Q.at[k]) / ((Q.at[k + 1] || Q.end) - Q.at[k])).toFixed(5)})`;
    try { const g = [...(navigator.getGamepads() || [])].find(x => x && x.connected), b = i => !!(g && g.buttons[i] && g.buttons[i].pressed), a = b(0) || b(15) ? 1 : b(14) ? -1 : 0; if (a && !padPrev) a > 0 ? next() : back(); padPrev = !!a; } catch (x) {}
    requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
}
// 開発版だけの「QGエンディング試写」: 選んだキャラで優勝したことにして、セレモニーから最後まで見る（保存しない）
function qcEndPreview() {
  const d = document.createElement('div'); d.className = 'overlay'; d.id = 'qcEndPv'; d.style.zIndex = 70;
  d.innerHTML = `<div class="card" style="text-align:center"><h2>QGエンディング試写</h2><p style="font-size:13px;opacity:.8">漫画がまだ無い人は、説明書の漫画を仮に出します</p><div class="menu">${Object.entries(QC_ENDING.names).map(([k, v]) => `<button class="btn" data-w="${k}">${v}</button>`).join('')}<button class="btn" data-w="mitsuki">湖上 瑞月（漫画だけ）</button><button class="btn ghost" id="qcEndPvClose">閉じる</button></div></div>`;
  document.body.appendChild(d); d.addEventListener('click', v => { const b = v.target.closest('button'); if (!b) return; d.remove(); if (b.dataset.w === 'mitsuki') { if (fleet) quitFleet(); paused = true; initAudio(); const c = { kind: '女王決定戦', champ: { name: '湖上 瑞月', named: 'mitsuki' } }, fin = () => { $('pmenu').hidden = false; }; $('pmenu').hidden = true; qcMitsukiRoll(() => oniScreen(c, fin), true); } else if (b.dataset.w) champPreview(b.dataset.w); });
}
